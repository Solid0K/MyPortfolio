import { useEffect, useState } from 'react'

const BOOT_LINES = [
  { text: 'Initializing kernel...',       delay: 0   },
  { text: 'Loading profile...',           delay: 500 },
  { text: 'Loading projects...',          delay: 1000},
  { text: 'Loading skills...',            delay: 1500},
  { text: 'Starting SSH agent...',        delay: 2000},
  { text: 'Mounting file systems...',     delay: 2350},
  { text: 'Portfolio ready.',             delay: 2700, accent: true },
]

/**
 * Full-screen boot animation shown once on first load.
 * Calls onDone() when the animation completes.
 */
export default function BootScreen({ onDone }) {
  const [visibleCount, setVisibleCount] = useState(0)
  const [fading, setFading]             = useState(false)

  useEffect(() => {
    const timers = BOOT_LINES.map((line, i) =>
      setTimeout(() => setVisibleCount(i + 1), line.delay)
    )

    // Start fade-out 400 ms after last line
    const fadeTimer = setTimeout(() => setFading(true),  BOOT_LINES.at(-1).delay + 400)
    // Remove from DOM after fade completes
    const doneTimer = setTimeout(() => onDone(),          BOOT_LINES.at(-1).delay + 900)

    return () => [...timers, fadeTimer, doneTimer].forEach(clearTimeout)
  }, [onDone])

  return (
    <div
      className={`fixed inset-0 z-50 bg-bg flex items-center justify-center transition-opacity duration-500 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="w-full max-w-lg px-6 font-mono">
        <p className="text-blue text-xs mb-4">krishna@portfolio:~$  ./boot.sh</p>
        {BOOT_LINES.slice(0, visibleCount).map((line, i) => (
          <p
            key={i}
            className={`text-sm mb-1 animate-fadeIn ${
              line.accent ? 'text-green font-semibold' : 'text-muted'
            }`}
          >
            <span className="text-green mr-2">[OK]</span>
            {line.text}
          </p>
        ))}
        {visibleCount < BOOT_LINES.length && (
          <span className="cursor mt-2" aria-hidden="true" />
        )}
      </div>
    </div>
  )
}
