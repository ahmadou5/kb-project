"use client"

import * as React from "react"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "./button"

export interface ModalProps {
  open?: boolean
  onClose?: () => void
  title: React.ReactNode
  description?: React.ReactNode
  variant?: "center" | "sheet"
  className?: string
  children?: React.ReactNode
}

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  const selector = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])',
  ].join(",")
  return Array.from(container.querySelectorAll<HTMLElement>(selector))
}

export const Modal = React.memo(function Modal(props: ModalProps) {
  const {
    open = false,
    onClose,
    title,
    description,
    variant = "center",
    className,
    children,
  } = props

  const titleId = React.useId()
  const descriptionId = React.useId()
  const panelRef = React.useRef<HTMLDivElement>(null)
  const previousFocusRef = React.useRef<HTMLElement | null>(null)

  React.useEffect(() => {
    if (!open) return

    previousFocusRef.current = document.activeElement as HTMLElement | null
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    // Move initial focus inside dialog
    const frame = window.requestAnimationFrame(() => {
      if (panelRef.current) {
        const focusables = getFocusableElements(panelRef.current)
        if (focusables.length > 0) {
          focusables[0].focus()
        } else {
          panelRef.current.focus()
        }
      }
    })

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault()
        onClose?.()
        return
      }

      if (e.key === "Tab" && panelRef.current) {
        const focusables = getFocusableElements(panelRef.current)
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]

        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault()
            last.focus()
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault()
            first.focus()
          }
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = originalOverflow
      previousFocusRef.current?.focus?.()
    }
  }, [open, onClose])

  if (!open) return null

  const isSheet = variant === "sheet"

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      className={cn(
        "fixed inset-0 z-40 flex bg-slate-950/50 backdrop-blur-xs",
        isSheet
          ? "justify-end items-stretch"
          : "items-center justify-center p-4"
      )}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.()
      }}
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        role="document"
        className={cn(
          "relative z-50 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg outline-none flex flex-col",
          isSheet
            ? "w-full max-w-xl h-dvh overflow-y-auto p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]"
            : "w-full max-w-lg max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-xl p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]",
          className
        )}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="min-w-0">
            <h2
              id={titleId}
              className="text-lg font-semibold text-slate-900 dark:text-slate-100 text-balance"
            >
              {title}
            </h2>
            {description && (
              <p
                id={descriptionId}
                className="text-sm text-slate-600 dark:text-slate-400 mt-1 text-pretty"
              >
                {description}
              </p>
            )}
          </div>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 dark:focus-visible:ring-emerald-400"
              aria-label="Close dialog"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex-1">{children}</div>
      </div>
    </div>
  )
})
Modal.displayName = "Modal"

export interface AlertDialogProps {
  open: boolean
  onClose: () => void
  onConfirm: () => void
  title: React.ReactNode
  description: React.ReactNode
  confirmLabel?: string
  cancelLabel?: string
  loading?: boolean
}

export const AlertDialog = React.memo(function AlertDialog({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  loading = false,
}: AlertDialogProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      description={description}
      className="max-w-md"
    >
      <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-slate-200 dark:border-slate-800">
        <Button variant="outline" onClick={onClose} disabled={loading}>
          {cancelLabel}
        </Button>
        <Button variant="primary" onClick={onConfirm} disabled={loading}>
          {loading ? "Processing…" : confirmLabel}
        </Button>
      </div>
    </Modal>
  )
})
AlertDialog.displayName = "AlertDialog"
