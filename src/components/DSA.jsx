import { useEffect, useRef } from 'react'
import TerminalWindow from './TerminalWindow'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { dsaStats } from '../data/portfolio'

function ProgressBar({ label, pct, index }) {
  const barRef = useRef(null)

  useEffect(() => {
    // Only animate once bar is visible
    const el = barRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.setProperty('--fill', `${pct}%`)
          el.style.setProperty('--delay', `${index * 0.12}s`)
          obs.unobserve(el)
        }
      },
      { threshold: 0.5 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [pct, index])

  // Colour based on proficiency
  const colour = pct >= 75 ? '#3fb950' : pct >= 55 ? '#58a6ff' : '#e3b341'

  return (
    <div className="mb-3">
      <div className="flex justify-between text-xs mb-1">
        <span className="text-text">{label}</span>
        <span style={{ color: colour }}>{pct}%</span>
      </div>
      <div className="h-2 bg-border rounded-full overflow-hidden">
        <div
          ref={barRef}
          className="h-full rounded-full bar-fill"
          style={{ backgroundColor: colour, '--fill': '0%' }}
        />
      </div>
    </div>
  )
}

export default function DSA() {
  const ref = useScrollReveal()

  return (
    <section id="dsa" className="py-20 px-4" aria-label="DSA Statistics" ref={ref}>
      <div className="max-w-2xl mx-auto">
        <div className="reveal">
          <TerminalWindow title="dsa-stats">
            {/* Command */}
            <p className="text-sm mb-5">
              <span className="text-green">krishna</span>
              <span className="text-muted">@</span>
              <span className="text-blue">portfolio</span>
              <span className="text-muted">:~$ </span>
              <span className="text-text">dsa --stats</span>
            </p>

            {/* Summary */}
            <div className="flex items-center gap-4 mb-6 p-3 border border-green/20 rounded bg-green/5">
              <div>
                <p className="text-xs text-muted">problems_solved</p>
                <p className="text-3xl font-bold text-green">{dsaStats.solved}</p>
              </div>
              <div className="text-xs text-muted leading-6">
                <p>platform: LeetCode + GFG</p>
                <p>focus: DSA &amp; system design</p>
              </div>
            </div>

            {/* Topic breakdown */}
            <p className="text-xs text-muted mb-3">
              <span className="text-green">$</span> dsa --topics
            </p>
            {dsaStats.topics.map((t, i) => (
              <ProgressBar key={t.label} label={t.label} pct={t.pct} index={i} />
            ))}
          </TerminalWindow>
        </div>
      </div>
    </section>
  )
}
