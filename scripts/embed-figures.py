#!/usr/bin/env python3
"""
Embed Markdown image references (![alt](figures/...)) in compiled CSC4600
chapters/chapter-*.docx files as centered inline Word drawings (<w:drawing>)
with <w:keepNext/> so figures never split from their captions, then re-export
each updated .docx to .pdf via headless LibreOffice.
"""
from __future__ import annotations

import glob
import os
import re
import shutil
import subprocess
import sys
import tempfile
import xml.etree.ElementTree as ET
import zipfile
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
CHAPTERS_DIR = ROOT / "chapters"

IMG_MD_RE = re.compile(r"^!\[([^\]]*)\]\(([^)\s]+)\)$")

EMU_PER_INCH = 914400
MAX_W_EMU = int(6.0 * EMU_PER_INCH)
MAX_H_EMU = int(7.0 * EMU_PER_INCH)

W_NS = "http://schemas.openxmlformats.org/wordprocessingml/2006/main"
R_NS = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
WP_NS = "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"
A_NS = "http://schemas.openxmlformats.org/drawingml/2006/main"
PIC_NS = "http://schemas.openxmlformats.org/drawingml/2006/picture"
REL_NS = "http://schemas.openxmlformats.org/package/2006/relationships"
CT_NS = "http://schemas.openxmlformats.org/package/2006/content-types"

IMAGE_REL_TYPE = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image"


def qn(ns: str, tag: str) -> str:
    return f"{{{ns}}}{tag}"


def paragraph_text(p_elem: ET.Element) -> str:
    return "".join(t.text or "" for t in p_elem.iter(qn(W_NS, "t"))).strip()


def compute_emu_size(img_path: Path) -> tuple[int, int]:
    with Image.open(img_path) as im:
        px_w, px_h = im.size
    if px_w <= 0 or px_h <= 0:
        return MAX_W_EMU, int(3.75 * EMU_PER_INCH)
    scale = min(MAX_W_EMU / px_w, MAX_H_EMU / px_h)
    return int(round(px_w * scale)), int(round(px_h * scale))


def build_image_paragraph(r_id: str, doc_pr_id: int, alt_text: str, filename: str, cx: int, cy: int) -> ET.Element:
    p = ET.Element(qn(W_NS, "p"))
    p_pr = ET.SubElement(p, qn(W_NS, "pPr"))
    ET.SubElement(p_pr, qn(W_NS, "keepNext"))
    ET.SubElement(p_pr, qn(W_NS, "spacing"), {
        qn(W_NS, "before"): "160",
        qn(W_NS, "after"): "80",
        qn(W_NS, "line"): "240",
        qn(W_NS, "lineRule"): "auto",
    })
    ET.SubElement(p_pr, qn(W_NS, "jc"), {qn(W_NS, "val"): "center"})

    r = ET.SubElement(p, qn(W_NS, "r"))
    drawing = ET.SubElement(r, qn(W_NS, "drawing"))

    inline = ET.SubElement(drawing, qn(WP_NS, "inline"), {
        "distT": "0",
        "distB": "0",
        "distL": "0",
        "distR": "0",
    })
    ET.SubElement(inline, qn(WP_NS, "extent"), {"cx": str(cx), "cy": str(cy)})
    ET.SubElement(inline, qn(WP_NS, "effectExtent"), {"l": "0", "t": "0", "r": "0", "b": "0"})
    ET.SubElement(inline, qn(WP_NS, "docPr"), {
        "id": str(doc_pr_id),
        "name": filename,
        "descr": alt_text,
    })
    c_nv_graphic = ET.SubElement(inline, qn(WP_NS, "cNvGraphicFramePr"))
    ET.SubElement(c_nv_graphic, qn(A_NS, "graphicFrameLocks"), {"noChangeAspect": "1"})

    graphic = ET.SubElement(inline, qn(A_NS, "graphic"))
    graphic_data = ET.SubElement(graphic, qn(A_NS, "graphicData"), {"uri": PIC_NS})

    pic = ET.SubElement(graphic_data, qn(PIC_NS, "pic"))
    nv_pic_pr = ET.SubElement(pic, qn(PIC_NS, "nvPicPr"))
    ET.SubElement(nv_pic_pr, qn(PIC_NS, "cNvPr"), {
        "id": str(doc_pr_id),
        "name": filename,
        "descr": alt_text,
    })
    ET.SubElement(nv_pic_pr, qn(PIC_NS, "cNvPicPr"))

    blip_fill = ET.SubElement(pic, qn(PIC_NS, "blipFill"))
    ET.SubElement(blip_fill, qn(A_NS, "blip"), {qn(R_NS, "embed"): r_id})
    stretch = ET.SubElement(blip_fill, qn(A_NS, "stretch"))
    ET.SubElement(stretch, qn(A_NS, "fillRect"))

    sp_pr = ET.SubElement(pic, qn(PIC_NS, "spPr"))
    xfrm = ET.SubElement(sp_pr, qn(A_NS, "xfrm"))
    ET.SubElement(xfrm, qn(A_NS, "off"), {"x": "0", "y": "0"})
    ET.SubElement(xfrm, qn(A_NS, "ext"), {"cx": str(cx), "cy": str(cy)})
    prst_geom = ET.SubElement(sp_pr, qn(A_NS, "prstGeom"), {"prst": "rect"})
    ET.SubElement(prst_geom, qn(A_NS, "avLst"))

    return p


def next_rid(rels_root: ET.Element) -> int:
    max_id = 0
    for rel in rels_root.findall(qn(REL_NS, "Relationship")):
        rid = rel.attrib.get("Id", "")
        m = re.match(r"^rId(\d+)$", rid)
        if m:
            max_id = max(max_id, int(m.group(1)))
    return max_id + 1


def ensure_png_content_type(ct_root: ET.Element) -> None:
    for default in ct_root.findall(qn(CT_NS, "Default")):
        if default.attrib.get("Extension", "").lower() == "png":
            return
    ET.SubElement(ct_root, qn(CT_NS, "Default"), {
        "Extension": "png",
        "ContentType": "image/png",
    })


def process_docx(docx_path: Path) -> int:
    # Register common OOXML prefixes so serialization stays clean
    ET.register_namespace("w", W_NS)
    ET.register_namespace("r", R_NS)
    ET.register_namespace("wp", WP_NS)
    ET.register_namespace("a", A_NS)
    ET.register_namespace("pic", PIC_NS)

    with zipfile.ZipFile(docx_path, "r") as zin:
        doc_xml = zin.read("word/document.xml")
        rels_xml = zin.read("word/_rels/document.xml.rels")
        ct_xml = zin.read("[Content_Types].xml")
        entries = {name: zin.read(name) for name in zin.namelist()}

    doc_root = ET.fromstring(doc_xml)
    rels_root = ET.fromstring(rels_xml)
    ct_root = ET.fromstring(ct_xml)

    body = doc_root.find(qn(W_NS, "body"))
    if body is None:
        return 0

    rid_counter = next_rid(rels_root)
    doc_pr_counter = 100
    media_map: dict[Path, tuple[str, str]] = {}  # img_path -> (media_zip_path, r_id)
    embedded_count = 0

    # Walk direct children of <w:body>
    children = list(body)
    for idx, elem in enumerate(children):
        if elem.tag != qn(W_NS, "p"):
            continue
        text = paragraph_text(elem)
        match = IMG_MD_RE.match(text)
        if not match:
            continue

        alt_text, rel_path = match.group(1).strip(), match.group(2).strip()
        img_path = (CHAPTERS_DIR / rel_path).resolve()
        if not img_path.exists():
            print(f"  [WARN] Missing figure file referenced in {docx_path.name}: {rel_path}", file=sys.stderr)
            continue

        if img_path not in media_map:
            media_name = img_path.name
            media_zip_path = f"word/media/{media_name}"
            # Avoid filename collision
            suffix_i = 1
            while media_zip_path in entries and entries[media_zip_path] != img_path.read_bytes():
                media_name = f"{img_path.stem}_{suffix_i}{img_path.suffix}"
                media_zip_path = f"word/media/{media_name}"
                suffix_i += 1
            entries[media_zip_path] = img_path.read_bytes()

            r_id = f"rId{rid_counter}"
            rid_counter += 1
            ET.SubElement(rels_root, qn(REL_NS, "Relationship"), {
                "Id": r_id,
                "Type": IMAGE_REL_TYPE,
                "Target": f"media/{media_name}",
            })
            media_map[img_path] = (media_zip_path, r_id)

        _, r_id = media_map[img_path]
        cx, cy = compute_emu_size(img_path)
        doc_pr_counter += 1
        new_p = build_image_paragraph(
            r_id=r_id,
            doc_pr_id=doc_pr_counter,
            alt_text=alt_text or img_path.stem,
            filename=img_path.name,
            cx=cx,
            cy=cy,
        )

        # Replace element in body
        body_index = list(body).index(elem)
        body.remove(elem)
        body.insert(body_index, new_p)
        embedded_count += 1

    if embedded_count == 0:
        return 0

    ensure_png_content_type(ct_root)

    # Serialize updated XML files
    entries["word/document.xml"] = ET.tostring(doc_root, encoding="utf-8", xml_declaration=True)
    ET.register_namespace("", REL_NS)
    entries["word/_rels/document.xml.rels"] = ET.tostring(rels_root, encoding="utf-8", xml_declaration=True)
    ET.register_namespace("", CT_NS)
    entries["[Content_Types].xml"] = ET.tostring(ct_root, encoding="utf-8", xml_declaration=True)

    # Atomically rewrite the .docx archive
    tmp_path = docx_path.with_suffix(".docx.tmp")
    with zipfile.ZipFile(tmp_path, "w", compression=zipfile.ZIP_DEFLATED) as zout:
        for name, data in entries.items():
            zout.writestr(name, data)
    shutil.move(str(tmp_path), str(docx_path))
    return embedded_count


def export_pdf(docx_path: Path) -> None:
    soffice = shutil.which("soffice") or shutil.which("libreoffice")
    if not soffice:
        print("  [WARN] LibreOffice (soffice) not found; skipping PDF export.", file=sys.stderr)
        return
    with tempfile.TemporaryDirectory(prefix="lo-profile-") as profile_dir:
        cmd = [
            soffice,
            f"-env:UserInstallation=file://{profile_dir}",
            "--headless",
            "--convert-to",
            "pdf",
            "--outdir",
            str(docx_path.parent),
            str(docx_path),
        ]
        res = subprocess.run(cmd, capture_output=True, text=True)
        if res.returncode != 0:
            print(f"  [ERROR] LibreOffice failed on {docx_path.name}: {res.stderr}", file=sys.stderr)
            sys.exit(1)


def main() -> None:
    docx_files = sorted(Path(p) for p in glob.glob(str(CHAPTERS_DIR / "chapter-*.docx")))
    if not docx_files:
        print("No chapters/chapter-*.docx files found.")
        return

    for docx_path in docx_files:
        count = process_docx(docx_path)
        if count > 0:
            print(f"[embed-figures] {docx_path.name}: embedded {count} figure(s) -> re-exporting PDF...")
            export_pdf(docx_path)
            print(f"[embed-figures] {docx_path.with_suffix('.pdf').name}: updated.")
        else:
            print(f"[embed-figures] {docx_path.name}: 0 figure references found.")


if __name__ == "__main__":
    main()
