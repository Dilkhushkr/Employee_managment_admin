import { useId, type ComponentProps, type ReactNode } from 'react'

interface TextFieldProps extends ComponentProps<'input'> {
  label: string
  error?: string
  /** Element shown inside the input on the right, e.g. a show/hide button. */
  endAdornment?: ReactNode
}

export function TextField({ label, error, endAdornment, id, className, ...props }: TextFieldProps) {
  const autoId = useId()
  const inputId = id ?? autoId
  const errorId = `${inputId}-error`

  return (
    <div className={['field', className].filter(Boolean).join(' ')}>
      <label htmlFor={inputId}>{label}</label>
      <div className={['input-wrap', error ? 'has-error' : ''].join(' ')}>
        <input id={inputId} aria-invalid={!!error} aria-describedby={error ? errorId : undefined} {...props} />
        {endAdornment}
      </div>
      {error && (
        <p id={errorId} className="field-error">
          {error}
        </p>
      )}
    </div>
  )
}
