import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { TextareaField } from '@/components/ui/FormFields'
import { Modal } from '@/components/ui/Modal'

interface RejectLeaveModalProps {
  employeeName: string
  saving: boolean
  onClose: () => void
  onReject: (reason: string) => void
}

export function RejectLeaveModal({ employeeName, saving, onClose, onReject }: RejectLeaveModalProps) {
  const [reason, setReason] = useState('')
  const [touched, setTouched] = useState(false)
  const error = touched && !reason.trim() ? 'Please give a reason so the employee knows why' : undefined

  return (
    <Modal
      open
      size="sm"
      title="Reject leave request"
      onClose={onClose}
      dismissible={!saving}
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={saving}>
            Cancel
          </Button>
          <Button type="submit" form="reject-form" variant="danger" loading={saving}>
            Reject
          </Button>
        </>
      }
    >
      <form
        id="reject-form"
        className="stack-form"
        noValidate
        onSubmit={(e) => {
          e.preventDefault()
          setTouched(true)
          if (reason.trim()) onReject(reason.trim())
        }}
      >
        <p className="modal-text">
          Rejecting the request from <strong>{employeeName}</strong>. They will see this reason.
        </p>
        <TextareaField
          label="Reason"
          placeholder="Project deadline that week"
          autoFocus
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          onBlur={() => setTouched(true)}
          error={error}
          disabled={saving}
        />
      </form>
    </Modal>
  )
}
