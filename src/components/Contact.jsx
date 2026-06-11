import TerminalWindow from './TerminalWindow'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { contact } from '../data/portfolio'

const LINKS = [
  { key: 'github',   label: 'github',   icon: '⌥', href: contact.github,                      display: 'github.com/Solid0K'                   },
  { key: 'linkedin', label: 'linkedin', icon: '⌥', href: contact.linkedin,                     display: 'linkedin.com/in/krishna-singh-arya...' },
  { key: 'email',    label: 'email',    icon: '⌥', href: `mailto:${contact.email}`,             display: contact.email                          },
]

export default function Contact() {
  const ref = useScrollReveal()

  return (
    <section id="contact" className="py-20 px-4 pb-32" aria-label="Contact" ref={ref}>
      <div className="max-w-2xl mx-auto">
        <div className="reveal">
          <TerminalWindow title="contact">
            {/* Command */}
            <p className="text-sm mb-5">
              <span className="text-green">krishna</span>
              <span className="text-muted">@</span>
              <span className="text-blue">portfolio</span>
              <span className="text-muted">:~$ </span>
              <span className="text-text">contact --info</span>
            </p>

            {/* Contact rows */}
            <div className="space-y-3">
              {LINKS.map(({ key, label, href, display }) => (
                <div key={key} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
                  <span className="text-yellow text-xs w-20 shrink-0">{label}:</span>
                  <a
                    href={href}
                    target={key !== 'email' ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="text-blue text-sm hover:underline break-all"
                  >
                    {key !== 'email' ? href : display}
                  </a>
                </div>
              ))}
            </div>

            {/* Availability note */}
            <div className="mt-6 p-3 border border-green/20 rounded bg-green/5 text-xs text-green">
              <span className="text-muted">status: </span>open to backend engineering opportunities
            </div>

            {/* Sign-off */}
            <p className="text-muted text-xs mt-6">
              <span className="text-green">krishna</span>
              <span className="text-muted">@portfolio</span>
              <span className="text-muted">:~$ exit</span>
            </p>
            <p className="text-muted text-xs mt-1">logout</p>
          </TerminalWindow>
        </div>
      </div>
    </section>
  )
}
