interface SwitchProps {
  checked: boolean
  onChange: (checked: boolean) => void
  /** Read out by screen readers, e.g. "Leave module". */
  label: string
  disabled?: boolean
  /** Shows a saving state (dimmed, not clickable). */
  busy?: boolean
}

/** On/off toggle. A <button role="switch"> so keyboard (Space/Enter) and screen readers work. */
export function Switch({ checked, onChange, label, disabled, busy }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      aria-busy={busy || undefined}
      className={`switch${checked ? ' switch-on' : ''}${busy ? ' switch-busy' : ''}`}
      disabled={disabled || busy}
      onClick={() => onChange(!checked)}
    >
      <span className="switch-thumb" aria-hidden />
      <span className="switch-text" aria-hidden>
        {checked ? 'ON' : 'OFF'}
      </span>
    </button>
  )
}
