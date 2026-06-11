export default function Footer() {
  return (
    <footer className="border-t border-border text-center py-4 text-xs text-muted">
      <p>
        <span className="text-green">krishna@portfolio</span>
        <span className="text-muted mx-1">—</span>
        built with React + Vite + Tailwind
        <span className="text-muted mx-1">—</span>
        <span className="text-green">{new Date().getFullYear()}</span>
      </p>
    </footer>
  )
}
