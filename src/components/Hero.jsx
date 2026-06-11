import { useEffect, useState } from 'react'
import TerminalWindow from './TerminalWindow'
import Cursor from './Cursor'
import { profile } from '../data/portfolio'

// Lines that type out one-by-one in the hero terminal
const HERO_LINES = [
  { prompt: true,  text: 'whoami' },
  { prompt: false, text: profile.name,   color: 'text-green' },
  { prompt: true,  text: 'role' },
  { prompt: false, text: profile.role,   color: 'text-yellow' },
  { prompt: true,  text: 'status' },
  { prompt: false, text: profile.status, color: 'text-text' },
]

export default function Hero() {
  const [visible, setVisible] = useState(0)

  useEffect(() => {
    // Stagger lines appearing after page load
    const timers = HERO_LINES.map((_, i) =>
      setTimeout(() => setVisible(i + 1), 200 + i * 350)
    )
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center items-center px-4 pt-16"
      aria-label="Introduction"
    >
      <div className="w-full max-w-2xl">
        {/* System info line above terminal */}
        <p className="text-xs text-muted mb-3 text-center">
          Last login: {new Date().toDateString()} on ttys001
        </p>

        <TerminalWindow title="krishna@portfolio: ~">
          <div className="space-y-1 min-h-[160px]">
            {HERO_LINES.slice(0, visible).map((line, i) => (
              <p key={i} className="text-sm leading-6">
                {line.prompt ? (
                  <>
                    <span className="text-green">krishna</span>
                    <span className="text-muted">@</span>
                    <span className="text-blue">portfolio</span>
                    <span className="text-muted">:~$ </span>
                    <span className="text-text">{line.text}</span>
                  </>
                ) : (
                  <span className={line.color}>{line.text}</span>
                )}
              </p>
            ))}

            {/* Idle prompt with blinking cursor */}
            {visible >= HERO_LINES.length && (
              <p className="text-sm leading-6 mt-2">
                <span className="text-green">krishna</span>
                <span className="text-muted">@</span>
                <span className="text-blue">portfolio</span>
                <span className="text-muted">:~$ </span>
                <Cursor />
              </p>
            )}
          </div>
        </TerminalWindow>

        {/* Scroll hint */}
        <p className="text-xs text-muted text-center mt-6 animate-fadeIn">
          scroll down to explore ↓
        </p>
      </div>
    </section>
  )
}
