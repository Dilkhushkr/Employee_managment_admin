import { useId, type ComponentProps, type ReactNode } from 'react'

interface FieldShellProps {
  id: string
  label: string
  error?: string
  hint?: string
  children: ReactNode
}

function FieldShell({ id, label, error, hint, children }: FieldShellProps) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      ) : (
        hint && <p className="field-hint">{hint}</p>
      )}
    </div>
  )
}

interface SelectFieldProps extends ComponentProps<'select'> {
  label: string
  error?: string
  hint?: string
  options: { value: string; label: string }[]
}

export function SelectField({ label, error, hint, options, id, ...props }: SelectFieldProps) {
  const autoId = useId()
  const fieldId = id ?? autoId
  return (
    <FieldShell id={fieldId} label={label} error={error} hint={hint}>
      <div className={['input-wrap', error ? 'has-error' : ''].join(' ')}>
        <select id={fieldId} aria-invalid={!!error} aria-describedby={error ? `${fieldId}-error` : undefined} {...props}>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
    </FieldShell>
  )
}

interface TextareaFieldProps extends ComponentProps<'textarea'> {
  label: string
  error?: string
  hint?: string
}

export function TextareaField({ label, error, hint, id, ...props }: TextareaFieldProps) {
  const autoId = useId()
  const fieldId = id ?? autoId
  return (
    <FieldShell id={fieldId} label={label} error={error} hint={hint}>
      <div className={['input-wrap', error ? 'has-error' : ''].join(' ')}>
        <textarea id={fieldId} rows={3} aria-invalid={!!error} aria-describedby={error ? `${fieldId}-error` : undefined} {...props} />
      </div>
    </FieldShell>
  )
}

interface CheckboxFieldProps extends Omit<ComponentProps<'input'>, 'type'> {
  label: string
  description?: string
}

export function CheckboxField({ label, description, id, ...props }: CheckboxFieldProps) {
  const autoId = useId()
  const fieldId = id ?? autoId
  return (
    <label className="check" htmlFor={fieldId}>
      <input id={fieldId} type="checkbox" {...props} />
      <span>
        <span className="check-label">{label}</span>
        {description && <span className="check-desc">{description}</span>}
      </span>
    </label>
  )
}
