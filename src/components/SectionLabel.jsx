export default function SectionLabel({ index, children }) {
  return (
    <div className="flex items-baseline gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-dim">
      <span>{index}</span>
      <span className="h-px flex-1 bg-line" aria-hidden />
      <span>{children}</span>
    </div>
  )
}
