#!/usr/bin/env python3
"""
Generate clean, high-resolution, print-ready thesis diagrams for Chapters 3 and 4
of "An AI web-based student performance prediction system" (Northwest University Kano).
No baked-in figure captions (captions live in Markdown/DOCX below each figure).
"""

import os
import math
from PIL import Image, ImageDraw, ImageFont

OUT_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "chapters", "figures")
os.makedirs(OUT_DIR, exist_ok=True)

# Color palette — Academic Print-Ready (Crisp White Canvas, Slate Ink, NWU Emerald Accent)
BG = "#FFFFFF"
SLATE_900 = "#0F172A"
SLATE_700 = "#334155"
SLATE_500 = "#64748B"
SLATE_300 = "#CBD5E1"
SLATE_200 = "#E2E8F0"
SLATE_50 = "#F8FAFC"

EMERALD_700 = "#047857"
EMERALD_100 = "#D1FAE5"
EMERALD_50 = "#ECFDF5"

BLUE_700 = "#1D4ED8"
BLUE_50 = "#EFF6FF"
BLUE_200 = "#BFDBFE"

AMBER_700 = "#B45309"
AMBER_50 = "#FFFBEB"
AMBER_200 = "#FDE68A"

ROSE_700 = "#BE123C"
ROSE_50 = "#FFF1F2"
ROSE_200 = "#FECDD3"


def load_font(size: int, bold: bool = False):
    candidates = (
        [
            "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
            "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
        ]
        if bold
        else [
            "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
            "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
        ]
    )
    for path in candidates:
        if os.path.exists(path):
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


FONT_TITLE = load_font(28, bold=True)
FONT_SUBTITLE = load_font(17, bold=False)
FONT_H2 = load_font(20, bold=True)
FONT_H3 = load_font(16, bold=True)
FONT_BODY = load_font(15, bold=False)
FONT_SMALL = load_font(13, bold=False)
FONT_MONO = load_font(13, bold=True)


def draw_rounded_box(draw, xy, fill, outline, radius=14, width=2):
    draw.rounded_rectangle(xy, radius=radius, fill=fill, outline=outline, width=width)


def draw_centered_text(draw, box, text, font, fill):
    x1, y1, x2, y2 = box
    bbox = draw.textbbox((0, 0), text, font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    draw.text((x1 + (x2 - x1 - tw) / 2, y1 + (y2 - y1 - th) / 2 - 1), text, font=font, fill=fill)


def draw_arrow(draw, start, end, color=SLATE_500, width=3, head_size=11):
    x1, y1 = start
    x2, y2 = end
    draw.line([start, end], fill=color, width=width)
    angle = math.atan2(y2 - y1, x2 - x1)
    p1 = (x2 - head_size * math.cos(angle - math.pi / 6), y2 - head_size * math.sin(angle - math.pi / 6))
    p2 = (x2 - head_size * math.cos(angle + math.pi / 6), y2 - head_size * math.sin(angle + math.pi / 6))
    draw.polygon([end, p1, p2], fill=color)


def draw_stick_actor(draw, cx, top_y, label):
    r = 16
    # Head
    draw.ellipse((cx - r, top_y, cx + r, top_y + 2 * r), outline=EMERALD_700, width=3, fill=EMERALD_50)
    # Body
    body_top = top_y + 2 * r
    body_bot = body_top + 42
    draw.line((cx, body_top, cx, body_bot), fill=EMERALD_700, width=3)
    # Arms
    draw.line((cx - 24, body_top + 14, cx + 24, body_top + 14), fill=EMERALD_700, width=3)
    # Legs
    draw.line((cx, body_bot, cx - 20, body_bot + 30), fill=EMERALD_700, width=3)
    draw.line((cx, body_bot, cx + 20, body_bot + 30), fill=EMERALD_700, width=3)
    # Label
    bbox = draw.textbbox((0, 0), label, font=FONT_H3)
    tw = bbox[2] - bbox[0]
    draw.text((cx - tw / 2, body_bot + 38), label, font=FONT_H3, fill=SLATE_900)


# ============================================================================
# FIGURE 3.1: Three-Layer Architecture of the Proposed System
# ============================================================================
def make_figure_3_1():
    W, H = 1600, 1020
    img = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(img)

    # Header band
    draw.text((60, 36), "Three-Layer Web & Machine Learning Architecture", font=FONT_TITLE, fill=SLATE_900)
    draw.text((60, 74), "Northwest University Kano — AI Student Performance Prediction System (NWU Predict)", font=FONT_SUBTITLE, fill=SLATE_500)

    layers = [
        (
            "PRESENTATION LAYER (Frontend — Next.js 16, React 19, Tailwind CSS v4)",
            EMERALD_50,
            EMERALD_700,
            135,
            345,
            [
                ("Student Portal", "Standing Gauge, NUC 30/70\nExam Target & What-If Simulator"),
                ("Instructor Workspace", "Risk-First Triage Queue,\nCohort Roster & Interventions"),
                ("Model Analytics", "Classifier Comparison Chart,\nPer-Class F1 & Feature Drivers"),
                ("Auth & Role Gates", "Split-Screen Sign-In/Register\n& Role-Scoped Navigation"),
            ],
        ),
        (
            "APPLICATION LAYER (Backend APIs — TypeScript, Node.js, Next.js Route Handlers)",
            BLUE_50,
            BLUE_700,
            420,
            640,
            [
                ("Auth & RBAC Service", "HTTP-Only Session Cookies,\nbcryptjs (12 rounds) & Guards"),
                ("Assessment & CSV API", "Single Entry Validation,\nBatch CSV Import & Scoring"),
                ("ML Prediction Engine", "Extra Tree (99.5%), Random\nForest (95.0%), LogReg (90.8%)"),
                ("Intervention Service", "NUC 5.0 GP Engine & Closed-\nLoop Advising Status Tracking"),
            ],
        ),
        (
            "DATA LAYER (Persistence — Prisma ORM & PostgreSQL Relational Schema)",
            AMBER_50,
            AMBER_700,
            715,
            935,
            [
                ("Users & Students", "Credentials, Role Enum,\nMatric No., Dept & Year Level"),
                ("Performance_Data", "Assignments, Tests, Quizzes,\nAttendance % & LMS Score"),
                ("Prediction_Results", "Predicted Score, Risk Tier,\n95% CI & Class Probabilities"),
                ("Model_Metadata", "Accuracy, Precision, Recall,\nF1-Score & Feature Weights"),
            ],
        ),
    ]

    for title, bg_col, border_col, y1, y2, cards in layers:
        draw_rounded_box(draw, (60, y1, W - 60, y2), fill=bg_col, outline=border_col, radius=16, width=2)
        draw.text((88, y1 + 18), title, font=FONT_H2, fill=border_col)

        card_w = 335
        gap = 28
        start_x = 88
        for idx, (ctitle, cdesc) in enumerate(cards):
            cx1 = start_x + idx * (card_w + gap)
            cy1 = y1 + 62
            cx2 = cx1 + card_w
            cy2 = y2 - 22
            draw_rounded_box(draw, (cx1, cy1, cx2, cy2), fill=BG, outline=SLATE_300, radius=12, width=2)
            draw.text((cx1 + 18, cy1 + 16), ctitle, font=FONT_H3, fill=SLATE_900)
            draw.multiline_text((cx1 + 18, cy1 + 48), cdesc, font=FONT_BODY, fill=SLATE_700, spacing=6)

    # Bidirectional vertical arrows between layers
    for ax in [350, 800, 1250]:
        draw_arrow(draw, (ax, 345), (ax, 420), color=SLATE_500, width=3)
        draw_arrow(draw, (ax + 24, 420), (ax + 24, 345), color=EMERALD_700, width=3)

        draw_arrow(draw, (ax, 640), (ax, 715), color=SLATE_500, width=3)
        draw_arrow(draw, (ax + 24, 715), (ax + 24, 640), color=BLUE_700, width=3)

    draw.text((82, 962), "HTTPS / JSON REST APIs  ·  Role-Based Access Control (STUDENT < INSTRUCTOR < ADVISOR < ADMIN)  ·  Prisma Type-Safe Queries", font=FONT_SMALL, fill=SLATE_500)

    img.save(os.path.join(OUT_DIR, "figure-3-1.png"), dpi=(300, 300))


# ============================================================================
# FIGURE 3.2: Use Case Diagram
# ============================================================================
def make_figure_3_2():
    W, H = 1600, 1020
    img = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(img)

    draw.text((60, 36), "System Use Case Diagram", font=FONT_TITLE, fill=SLATE_900)
    draw.text((60, 74), "Role-Scoped Interactions for Students, Instructors / Academic Advisors, and Administrators", font=FONT_SUBTITLE, fill=SLATE_500)

    # System boundary
    bx1, by1, bx2, by2 = 340, 130, 1260, 955
    draw_rounded_box(draw, (bx1, by1, bx2, by2), fill=SLATE_50, outline=SLATE_700, radius=18, width=3)
    draw.text((bx1 + 26, by1 + 18), "NWU Predict — AI Student Performance Prediction System", font=FONT_H2, fill=SLATE_900)

    # Actors
    draw_stick_actor(draw, 165, 250, "Student")
    draw_stick_actor(draw, 165, 620, "Instructor /\nAdvisor")
    draw_stick_actor(draw, 1435, 430, "Administrator")

    # Use case ovals (cx, cy, rx, ry, label, fill, outline)
    use_cases = [
        ("uc1", 620, 235, 195, 38, "Register & Authenticate (RBAC)", EMERALD_50, EMERALD_700),
        ("uc2", 620, 340, 195, 38, "View Academic Forecast & 5.0 GP", EMERALD_50, EMERALD_700),
        ("uc3", 1005, 340, 185, 38, "Run What-If Score Simulator", EMERALD_50, EMERALD_700),
        ("uc4", 620, 465, 195, 38, "Input CA Scores & CSV Import", BLUE_50, BLUE_700),
        ("uc5", 1005, 465, 185, 38, "Triage Flagged At-Risk Students", BLUE_50, BLUE_700),
        ("uc6", 620, 595, 195, 38, "Log & Resolve Interventions", BLUE_50, BLUE_700),
        ("uc7", 1005, 595, 185, 38, "Inspect Student Diagnostic Sheet", BLUE_50, BLUE_700),
        ("uc8", 620, 735, 195, 38, "Train & Compare ML Classifiers", AMBER_50, AMBER_700),
        ("uc9", 1005, 735, 185, 38, "Analyze Feature Importance", AMBER_50, AMBER_700),
        ("uc10", 810, 865, 215, 38, "Export Cohort Reports (CSV / JSON)", AMBER_50, AMBER_700),
    ]

    uc_map = {}
    for uid, cx, cy, rx, ry, text, fill, outline in use_cases:
        uc_map[uid] = (cx, cy, rx, ry)
        draw.ellipse((cx - rx, cy - ry, cx + rx, cy + ry), fill=fill, outline=outline, width=2)
        draw_centered_text(draw, (cx - rx, cy - ry, cx + rx, cy + ry), text, FONT_BODY, SLATE_900)

    # Student links
    s_pt = (205, 300)
    for uid in ["uc1", "uc2"]:
        cx, cy, rx, _ = uc_map[uid]
        draw.line([s_pt, (cx - rx, cy)], fill=EMERALD_700, width=2)
    # Include arrow uc2 -> uc3
    draw_arrow(draw, (uc_map["uc2"][0] + uc_map["uc2"][2], uc_map["uc2"][1]), (uc_map["uc3"][0] - uc_map["uc3"][2], uc_map["uc3"][1]), color=EMERALD_700, width=2)

    # Instructor links
    i_pt = (205, 670)
    for uid in ["uc1", "uc4", "uc6", "uc8", "uc10"]:
        cx, cy, rx, _ = uc_map[uid]
        draw.line([i_pt, (cx - rx, cy)], fill=BLUE_700, width=2)
    draw_arrow(draw, (uc_map["uc4"][0] + uc_map["uc4"][2], uc_map["uc4"][1]), (uc_map["uc5"][0] - uc_map["uc5"][2], uc_map["uc5"][1]), color=BLUE_700, width=2)
    draw_arrow(draw, (uc_map["uc6"][0] + uc_map["uc6"][2], uc_map["uc6"][1]), (uc_map["uc7"][0] - uc_map["uc7"][2], uc_map["uc7"][1]), color=BLUE_700, width=2)
    draw_arrow(draw, (uc_map["uc8"][0] + uc_map["uc8"][2], uc_map["uc8"][1]), (uc_map["uc9"][0] - uc_map["uc9"][2], uc_map["uc9"][1]), color=AMBER_700, width=2)

    # Admin links
    a_pt = (1395, 480)
    for uid in ["uc1", "uc5", "uc9", "uc10"]:
        cx, cy, rx, _ = uc_map[uid]
        draw.line([a_pt, (cx + rx, cy)], fill=SLATE_700, width=2)

    img.save(os.path.join(OUT_DIR, "figure-3-2.png"), dpi=(300, 300))


# ============================================================================
# FIGURE 3.3: Data Flow and Machine Learning Prediction Workflow
# ============================================================================
def make_figure_3_3():
    W, H = 1600, 860
    img = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(img)

    draw.text((60, 36), "Data Flow and Machine Learning Prediction Pipeline", font=FONT_TITLE, fill=SLATE_900)
    draw.text((60, 74), "From Continuous Assessment Ingestion to NUC 5.0 Risk Classification and Closed-Loop Advising", font=FONT_SUBTITLE, fill=SLATE_500)

    # Row 1 (Steps 1-3)
    steps_r1 = [
        ("1. Data Input & Import", "Instructor enters CA scores\n(Assignments, Tests, Quizzes,\nAttendance, LMS) or uploads\nCSV batch records.", EMERALD_50, EMERALD_700),
        ("2. Validation & Feature Eng.", "Server validates 0–100 ranges,\ncomputes CA averages, NUC\nCA/30 score, and normalizes\nfeature vectors.", BLUE_50, BLUE_700),
        ("3. Ensemble ML Inference", "Runs Extra Tree Classifier\n(99.5%), Random Forest (95.0%),\nor Logistic Regression (90.8%)\nto compute score & 95% CI.", AMBER_50, AMBER_700),
    ]

    # Row 2 (Steps 4-6, right to left or left to right with clean connector)
    steps_r2 = [
        ("4. NUC Risk Stratification", "Maps predicted score to tiers:\nAt Risk (<40.0%, F)\nWarning (40.0–59.9%, E–C)\nGood Standing (≥60.0%, B–A).", ROSE_50, ROSE_700),
        ("5. Role-Scoped Dashboards", "Students see own forecast &\n30/70 exam targets; Advisors\ntriage flagged cases & log\nclosed-loop interventions.", EMERALD_50, EMERALD_700),
        ("6. Export & Retraining", "Exports cohort & evaluation\nreports (CSV / JSON) and\nsupports periodic retraining\nas new semester data arrives.", BLUE_50, BLUE_700),
    ]

    box_w, box_h = 440, 230
    gap = 80
    xs = [60, 60 + box_w + gap, 60 + 2 * (box_w + gap)]

    for idx, (title, body, fill, outline) in enumerate(steps_r1):
        x1, y1 = xs[idx], 150
        x2, y2 = x1 + box_w, y1 + box_h
        draw_rounded_box(draw, (x1, y1, x2, y2), fill=fill, outline=outline, radius=14, width=2)
        draw.text((x1 + 22, y1 + 20), title, font=FONT_H2, fill=outline)
        draw.multiline_text((x1 + 22, y1 + 64), body, font=FONT_BODY, fill=SLATE_700, spacing=8)

    # Arrows across row 1
    draw_arrow(draw, (xs[0] + box_w, 265), (xs[1], 265), color=SLATE_700, width=3)
    draw_arrow(draw, (xs[1] + box_w, 265), (xs[2], 265), color=SLATE_700, width=3)

    # Connector from Step 3 down to Step 4
    mid_y = 445
    draw.line([(xs[2] + box_w // 2, 380), (xs[2] + box_w // 2, mid_y), (xs[0] + box_w // 2, mid_y)], fill=SLATE_700, width=3)
    draw_arrow(draw, (xs[0] + box_w // 2, mid_y), (xs[0] + box_w // 2, 510), color=SLATE_700, width=3)

    for idx, (title, body, fill, outline) in enumerate(steps_r2):
        x1, y1 = xs[idx], 510
        x2, y2 = x1 + box_w, y1 + box_h
        draw_rounded_box(draw, (x1, y1, x2, y2), fill=fill, outline=outline, radius=14, width=2)
        draw.text((x1 + 22, y1 + 20), title, font=FONT_H2, fill=outline)
        draw.multiline_text((x1 + 22, y1 + 64), body, font=FONT_BODY, fill=SLATE_700, spacing=8)

    # Arrows across row 2
    draw_arrow(draw, (xs[0] + box_w, 625), (xs[1], 625), color=SLATE_700, width=3)
    draw_arrow(draw, (xs[1] + box_w, 625), (xs[2], 625), color=SLATE_700, width=3)

    # Footer bar
    draw_rounded_box(draw, (60, 775, W - 60, 825), fill=SLATE_50, outline=SLATE_300, radius=10, width=1)
    draw_centered_text(
        draw,
        (60, 775, W - 60, 825),
        "All records persisted via Prisma ORM with audit timestamps, confidence intervals, and role-based session guards",
        FONT_SMALL,
        SLATE_700,
    )

    img.save(os.path.join(OUT_DIR, "figure-3-3.png"), dpi=(300, 300))


# ============================================================================
# FIGURE 3.4: Entity-Relationship Diagram (ERD) matching prisma/schema.prisma
# ============================================================================
def draw_entity_table(draw, x, y, w, name, fields, header_fill=EMERALD_700):
    row_h = 28
    header_h = 40
    h = header_h + len(fields) * row_h + 10
    draw_rounded_box(draw, (x, y, x + w, y + h), fill=BG, outline=SLATE_700, radius=10, width=2)
    draw.rounded_rectangle((x, y, x + w, y + header_h), radius=10, fill=header_fill)
    draw.rectangle((x, y + header_h - 10, x + w, y + header_h), fill=header_fill)
    draw.text((x + 14, y + 10), name, font=FONT_H3, fill=BG)

    for idx, (col, col_type, badge) in enumerate(fields):
        ry = y + header_h + 6 + idx * row_h
        if idx > 0:
            draw.line((x + 1, ry - 3, x + w - 1, ry - 3), fill=SLATE_200, width=1)
        if badge:
            b_col = AMBER_700 if badge == "PK" else BLUE_700
            draw.text((x + 12, ry + 2), badge, font=FONT_MONO, fill=b_col)
            draw.text((x + 48, ry + 2), col, font=FONT_SMALL, fill=SLATE_900)
        else:
            draw.text((x + 48, ry + 2), col, font=FONT_SMALL, fill=SLATE_700)
        tb = draw.textbbox((0, 0), col_type, font=FONT_SMALL)
        draw.text((x + w - (tb[2] - tb[0]) - 12, ry + 2), col_type, font=FONT_SMALL, fill=SLATE_500)
    return (x, y, x + w, y + h)


def make_figure_3_4():
    W, H = 1650, 1060
    img = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(img)

    draw.text((55, 32), "Database Entity-Relationship Diagram (Prisma ORM / PostgreSQL)", font=FONT_TITLE, fill=SLATE_900)
    draw.text((55, 70), "Core Tables, Primary/Foreign Keys, and Cardinality Constraints Implemented in prisma/schema.prisma", font=FONT_SUBTITLE, fill=SLATE_500)

    e_users = draw_entity_table(
        draw, 55, 130, 355, "users",
        [
            ("user_id", "Int (auto)", "PK"),
            ("name", "VarChar(100)", ""),
            ("email", "VarChar(100)", "UQ"),
            ("password_hash", "VarChar(255)", ""),
            ("role", "UserRole", ""),
            ("created_at", "DateTime", ""),
            ("last_login", "DateTime?", ""),
        ],
        header_fill=SLATE_900,
    )

    e_students = draw_entity_table(
        draw, 540, 130, 380, "students",
        [
            ("student_id", "Int (auto)", "PK"),
            ("user_id", "Int (unique)", "FK"),
            ("matric_number", "VarChar(20)", "UQ"),
            ("department", "VarChar(50)", ""),
            ("year_level", "YearLevel", ""),
            ("enrollment_status", "Enum", ""),
            ("phone_number", "VarChar(20)?", ""),
        ],
        header_fill=EMERALD_700,
    )

    e_interventions = draw_entity_table(
        draw, 1080, 130, 495, "advisor_interventions",
        [
            ("intervention_id", "Int (auto)", "PK"),
            ("student_id", "Int", "FK"),
            ("advisor_name", "VarChar(100)", ""),
            ("action_type", "ActionEnum", ""),
            ("status", "StatusEnum", ""),
            ("note", "Text", ""),
            ("created_at / updated_at", "DateTime", ""),
        ],
        header_fill=ROSE_700,
    )

    e_perf = draw_entity_table(
        draw, 55, 565, 440, "performance_data",
        [
            ("data_id", "Int (auto)", "PK"),
            ("student_id", "Int (indexed)", "FK"),
            ("assignment_scores", "Json (number[])", ""),
            ("test_results", "Json (number[])", ""),
            ("quiz_grades", "Json (number[])", ""),
            ("attendance_percentage", "Decimal(5,2)", ""),
            ("lms_engagement_score", "Decimal(5,2)", ""),
            ("last_updated", "DateTime", ""),
        ],
        header_fill=BLUE_700,
    )

    e_pred = draw_entity_table(
        draw, 565, 565, 470, "prediction_results",
        [
            ("result_id", "Int (auto)", "PK"),
            ("student_id", "Int (indexed)", "FK"),
            ("model_type", "ModelType", ""),
            ("predicted_score", "Decimal(5,2)", ""),
            ("risk_category", "RiskCategory", ""),
            ("confidence_interval_lower", "Decimal(5,2)", ""),
            ("confidence_interval_upper", "Decimal(5,2)", ""),
            ("prediction_probability", "Json", ""),
            ("predicted_at", "DateTime", ""),
        ],
        header_fill=EMERALD_700,
    )

    e_models = draw_entity_table(
        draw, 1110, 565, 465, "model_metadata",
        [
            ("model_id", "Int (auto)", "PK"),
            ("model_type", "ModelType", ""),
            ("training_date", "DateTime", ""),
            ("accuracy", "Decimal(5,2)", ""),
            ("precision", "Decimal(5,2)", ""),
            ("recall", "Decimal(5,2)", ""),
            ("f1_score", "Decimal(5,2)", ""),
            ("training_data_size", "Int", ""),
            ("feature_set / status", "Json / String", ""),
        ],
        header_fill=AMBER_700,
    )

    # Relationships
    # users 1 -- 0..1 students
    draw.line([(e_users[2], 240), (e_students[0], 240)], fill=SLATE_700, width=3)
    draw.text((e_users[2] + 16, 214), "1", font=FONT_MONO, fill=SLATE_900)
    draw.text((e_students[0] - 42, 214), "0..1", font=FONT_MONO, fill=SLATE_900)

    # students 1 -- N advisor_interventions
    draw.line([(e_students[2], 240), (e_interventions[0], 240)], fill=ROSE_700, width=3)
    draw.text((e_students[2] + 16, 214), "1", font=FONT_MONO, fill=ROSE_700)
    draw.text((e_interventions[0] - 32, 214), "0..N", font=FONT_MONO, fill=ROSE_700)

    # students 1 -- N performance_data
    draw.line([(620, e_students[3]), (620, 465), (275, 465), (275, e_perf[1])], fill=BLUE_700, width=3)
    draw.text((628, e_students[3] + 8), "1", font=FONT_MONO, fill=BLUE_700)
    draw.text((285, e_perf[1] - 26), "1..N", font=FONT_MONO, fill=BLUE_700)

    # students 1 -- N prediction_results
    draw.line([(760, e_students[3]), (760, e_pred[1])], fill=EMERALD_700, width=3)
    draw.text((770, e_students[3] + 8), "1", font=FONT_MONO, fill=EMERALD_700)
    draw.text((770, e_pred[1] - 26), "1..N", font=FONT_MONO, fill=EMERALD_700)

    # model_metadata -- prediction_results (model_type reference)
    draw.line([(e_pred[2], 700), (e_models[0], 700)], fill=AMBER_700, width=2)
    draw.text((e_pred[2] + 12, 674), "model_type", font=FONT_SMALL, fill=AMBER_700)

    # Legend
    draw.text((55, 995), "Legend:  PK = Primary Key   ·   FK = Foreign Key (Cascade Delete)   ·   UQ = Unique Constraint   ·   Enums: UserRole, YearLevel, RiskCategory, ModelType", font=FONT_SMALL, fill=SLATE_500)

    img.save(os.path.join(OUT_DIR, "figure-3-4.png"), dpi=(300, 300))


# ============================================================================
# FIGURE 4.1: Implemented Application Architecture (Next.js 16 App Router)
# ============================================================================
def make_figure_4_1():
    W, H = 1600, 960
    img = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(img)

    draw.text((60, 36), "Implemented Full-Stack Application Architecture", font=FONT_TITLE, fill=SLATE_900)
    draw.text((60, 74), "Next.js 16 App Router · TypeScript · Tailwind CSS v4 · Self-Hosted Fonts · Prisma Data Store", font=FONT_SUBTITLE, fill=SLATE_500)

    # Column 1: Client Pages
    draw_rounded_box(draw, (60, 140, 510, 870), fill=EMERALD_50, outline=EMERALD_700, radius=16, width=2)
    draw.text((84, 160), "App Router Pages (React 19)", font=FONT_H2, fill=EMERALD_700)
    pages = [
        ("/  (Overview)", "Editorial Hero & NUC 3-Tier Guide"),
        ("/login & /register", "Split-Screen Auth & Demo Access"),
        ("/student  (3-Step Flow)", "Gauge, 30/70 Target, Sparklines, What-If"),
        ("/instructor  (3-Step Flow)", "Triage Queue, Cohort Roster, CSV Import"),
        ("/dashboard  (3-Step Flow)", "Grouped Chart, Per-Class F1, Features"),
        ("Shared UI & Charts", "Navbar, ThemeToggle, Base Dialog, 5 SVGs"),
    ]
    for i, (p, d) in enumerate(pages):
        py = 215 + i * 104
        draw_rounded_box(draw, (84, py, 486, py + 86), fill=BG, outline=SLATE_300, radius=10, width=2)
        draw.text((100, py + 14), p, font=FONT_H3, fill=SLATE_900)
        draw.text((100, py + 46), d, font=FONT_SMALL, fill=SLATE_700)

    # Column 2: Route Handlers & Auth
    draw_rounded_box(draw, (575, 140, 1045, 870), fill=BLUE_50, outline=BLUE_700, radius=16, width=2)
    draw.text((599, 160), "API Route Handlers & Domain Logic", font=FONT_H2, fill=BLUE_700)
    apis = [
        ("/api/auth/session", "GET/POST/DELETE HTTP-Only Cookie"),
        ("/api/auth/register", "POST Registration + bcryptjs (12 rounds)"),
        ("/api/performance/data", "Role-Scoped GET + Single/CSV POST"),
        ("/api/interventions", "GET/POST/PATCH Closed-Loop Advising"),
        ("/api/predictions/train", "GET Models + Staff-Only POST Retrain"),
        ("src/lib/nuc-grading.ts", "NUC 30/70 Exam Targets & 5.0 GP Engine"),
    ]
    for i, (a, d) in enumerate(apis):
        ay = 215 + i * 104
        draw_rounded_box(draw, (599, ay, 1021, ay + 86), fill=BG, outline=SLATE_300, radius=10, width=2)
        draw.text((615, ay + 14), a, font=FONT_MONO, fill=BLUE_700)
        draw.text((615, ay + 46), d, font=FONT_SMALL, fill=SLATE_700)

    # Column 3: Data & Constants
    draw_rounded_box(draw, (1110, 140, 1540, 870), fill=AMBER_50, outline=AMBER_700, radius=16, width=2)
    draw.text((1134, 160), "Data Layer & Configuration", font=FONT_H2, fill=AMBER_700)
    data_blocks = [
        ("prisma/schema.prisma", "PostgreSQL Relational Schema\n(5 Entities, 5 Enums, Indexes)"),
        ("prisma.ts", "Stateful Data Store & Live ML\nPrediction Scoring Engine"),
        ("src/constants/index.ts", "Centralized NUC Thresholds,\nWeights, Models & Seed Cohort"),
        ("AuthContext & Theme", "Client Session Guards (AuthGate)\n& Light/Dark Theme Persistence"),
    ]
    for i, (t, d) in enumerate(data_blocks):
        dy = 215 + i * 155
        draw_rounded_box(draw, (1134, dy, 1516, dy + 130), fill=BG, outline=SLATE_300, radius=10, width=2)
        draw.text((1150, dy + 16), t, font=FONT_H3, fill=SLATE_900)
        draw.multiline_text((1150, dy + 50), d, font=FONT_SMALL, fill=SLATE_700, spacing=6)

    # Arrows between columns
    for ay in [260, 465, 670]:
        draw_arrow(draw, (510, ay), (575, ay), color=SLATE_700, width=3)
        draw_arrow(draw, (1045, ay), (1110, ay), color=SLATE_700, width=3)

    img.save(os.path.join(OUT_DIR, "figure-4-1.png"), dpi=(300, 300))


if __name__ == "__main__":
    make_figure_3_1()
    make_figure_3_2()
    make_figure_3_3()
    make_figure_3_4()
    make_figure_4_1()
    print("Generated 5 print-ready diagrams in", OUT_DIR)
