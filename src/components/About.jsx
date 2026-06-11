import TerminalWindow from './TerminalWindow'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { about } from '../data/portfolio'

export default function About() {
  const ref = useScrollReveal()

  return (
    <section id="about" className="py-20 px-4" aria-label="About" ref={ref}>
      <div className="max-w-2xl mx-auto">
        <div className="reveal">
          <TerminalWindow title="about.txt">
            {/* Command line */}
            <p className="text-sm mb-4">
              <span className="text-green">krishna</span>
              <span className="text-muted">@</span>
              <span className="text-blue">portfolio</span>
              <span className="text-muted">:~$ </span>
              <span className="text-text">cat about.txt</span>
            </p>

            {/* File contents */}
            <div className="border-l-2 border-green/30 pl-4 space-y-3">
              {about.map((para, i) => (
                <p key={i} className="text-text text-sm leading-7">
                  {para}
                </p>
              ))}
            </div>

            {/* EOF marker */}
            <p className="text-muted text-xs mt-4">-- EOF --</p>
          </TerminalWindow>
        </div>
      </div>
    </section>
  )
}
