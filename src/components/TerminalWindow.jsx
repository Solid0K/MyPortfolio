/**
 * TerminalWindow
 * Reusable chrome that wraps terminal content.
 * Props:
 *   title    – string shown in the title bar
 *   children – panel content
 *   className – extra classes on the outer wrapper
 */
export default function TerminalWindow({ title = 'bash', children, className = '' }) {
  return (
    <div
      className={`rounded-md border border-border bg-panel overflow-hidden ${className}`}
      role="region"
      aria-label={`Terminal: ${title}`}
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border bg-[#0d1117]">
        {/* Traffic-light dots */}
        <span className="w-3 h-3 rounded-full bg-red opacity-80" aria-hidden="true" />
        <span className="w-3 h-3 rounded-full bg-yellow opacity-80" aria-hidden="true" />
        <span className="w-3 h-3 rounded-full bg-green opacity-80" aria-hidden="true" />
        <span className="ml-3 text-xs text-muted select-none">{title}</span>
      </div>

      {/* Content */}
      <div className="p-4 md:p-6 text-sm leading-relaxed">{children}</div>
    </div>
  )
}
