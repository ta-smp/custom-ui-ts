import { useEffect } from "react"
import { createPortal } from "react-dom"
import type { ModalProps } from "./Modal.types"
import { cn } from "../../lib/utils"

export default function Modal({ open, onClose, children }: ModalProps) {
  if (!open) return null

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }

    document.addEventListener("keydown", handleEscape)

    return () => {
      document.removeEventListener("keydown", handleEscape)
    }
  }, [onClose])

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
    >
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div
        className={cn(
          "relative z-10 w-full max-w-lg",
          "bg-white rounded-xl shadow-lg p-6"
        )}
      >
        {children}
      </div>
    </div>,
    document.body
  )
}