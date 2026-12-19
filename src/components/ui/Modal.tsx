import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'

interface ModalProps {
  open: boolean
  title: string
  onClose: () => void
  children: ReactNode
  /** Buttons shown at the bottom. */
  footer?: ReactNode
  /** Block closing by Esc / backdrop click, e.g. while saving. */
  dismissible?: boolean
  size?: 'sm' | 'md' | 'lg'
}

/** Accessible dialog built on the native <dialog> element (focus trap and Esc come free). */
export function Modal({ open, title, onClose, children, footer, dismissible = true, size = 'md' }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      className={`modal modal-${size}`}
      aria-labelledby="modal-title"
      onCancel={(e) => {
        // Esc key
        e.preventDefault()
        if (dismissible) onClose()
      }}
      onClick={(e) => {
        // Click on the backdrop (outside the panel)
        if (e.target === e.currentTarget && dismissible) onClose()
      }}
    >
      {open && (
        <div className="modal-panel">
          <div className="modal-header">
            <h2 id="modal-title">{title}</h2>
            <button type="button" className="icon-btn" onClick={onClose} disabled={!dismissible} aria-label="Close">
              <X size={18} />
            </button>
          </div>
          <div className="modal-body">{children}</div>
          {footer && <div className="modal-footer">{footer}</div>}
        </div>
      )}
    </dialog>
  )
}
