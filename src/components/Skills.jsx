import TerminalWindow from './TerminalWindow'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { skills } from '../data/portfolio'

function SkillTree({ category, items }) {
  return (
    <div className="mb-4">
      {/* Category header */}
      <p className="text-yellow font-semibold text-sm">
        <span className="text-muted mr-1">├──</span>
        {category}/
      </p>
      {/* Skill items */}
      {items.map((item, i) => {
        const isLast = i === items.length - 1
        return (
          <p key={item} className="text-text text-sm pl-4">
            <span className="text-muted mr-1">{isLast ? '└──' : '├──'}</span>
            {item}
          </p>
        )
      })}
    </div>
  )
}

export default function Skills() {
  const ref = useScrollReveal()

  return (
    <section id="skills" className="py-20 px-4" aria-label="Skills" ref={ref}>
      <div className="max-w-2xl mx-auto">
        <div className="reveal">
          <TerminalWindow title="skills">
            {/* Command */}
            <p className="text-sm mb-5">
              <span className="text-green">krishna</span>
              <span className="text-muted">@</span>
              <span className="text-blue">portfolio</span>
              <span className="text-muted">:~$ </span>
              <span className="text-text">skills --list</span>
            </p>

            {/* Tree root */}
            <p className="text-blue text-sm mb-2 font-semibold">./skills</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
              {skills.map((s) => (
                <SkillTree key={s.category} category={s.category} items={s.items} />
              ))}
            </div>
          </TerminalWindow>
        </div>
      </div>
    </section>
  )
}
