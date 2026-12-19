import { useState } from 'react'
import { AlertTriangle, Check, Copy } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'

interface LoginCodeModalProps {
  /** "Employee created" after create, "New login code" after a reset. */
  title?: string
  /** Kept only in component state while this dialog is open; never saved anywhere. */
  employeeName: string
  loginCode: string
  onClose: () => void
}

export function LoginCodeModal({ title = 'Employee created', employeeName, loginCode, onClose }: LoginCodeModalProps) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(loginCode)
      setCopied(true)
      toast.success('Login code copied')
    } catch {
      toast.error('Could not copy. Please select the code and copy it manually.')
    }
  }

  return (
    <Modal
      open
      title={title}
      onClose={onClose}
      size="sm"
      footer={<Button onClick={onClose}>{copied ? 'Done' : 'I have saved the code'}</Button>}
    >
      <p className="modal-text">
        Login code for <strong>{employeeName}</strong>:
      </p>
      <div className="code-box">
        <code>{loginCode}</code>
        <Button variant="secondary" onClick={copy} aria-label="Copy login code">
          {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
          {copied ? 'Copied' : 'Copy'}
        </Button>
      </div>
      <p className="notice">
        <AlertTriangle size={16} aria-hidden />
        Share this code with the employee. It will not be shown again.
      </p>
    </Modal>
  )
}
