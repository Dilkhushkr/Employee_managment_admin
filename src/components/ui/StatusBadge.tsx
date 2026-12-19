export type Tone = 'green' | 'amber' | 'red' | 'blue' | 'gray'

export function StatusBadge({ tone, children }: { tone: Tone; children: string }) {
  return <span className={`status status-${tone}`}>{children}</span>
}
