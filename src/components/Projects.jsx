import { useState } from 'react'
import TerminalWindow from './TerminalWindow'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { projects } from '../data/portfolio'

function ProjectEntry({ project }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border border-border rounded overflow-hidden mb-3">
      {/* Directory row — clickable */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full text-left px-4 py-2.5 flex items-center gap-2 hover:bg-white/5 transition-colors"
        aria-expanded={open}
        aria-controls={`project-${project.id}`}
      >
        <span className="text-yellow">{open ? '▼' : '▶'}</span>
        <span className="text-blue">drwxr-xr-x</span>
        <span className="text-muted text-xs ml-1">krishna</span>
        <span className="text-green ml-2">{project.dir}</span>
      </button>

      {/* Expanded details */}
      {open && (
        <div id={`project-${project.id}`} className="px-5 pb-4 pt-1 border-t border-border/60 space-y-2">
          {/* README line */}
          <p className="text-xs text-muted">
            <span className="text-green">$</span> cat README.md
          </p>

          <p className="text-sm font-semibold text-text mt-1">{project.name}</p>
          <p className="text-sm text-muted leading-6">{project.description}</p>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-2 pt-1">
            {project.tech.map((t) => (
              <span
                key={t}
                className="text-xs px-2 py-0.5 border border-blue/40 text-blue rounded"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Repo link */}
          <p className="text-xs mt-2">
            <span className="text-muted">repository: </span>
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue hover:underline break-all"
            >
              {project.repo}
            </a>
          </p>
        </div>
      )}
    </div>
  )
}

export default function Projects() {
  const ref = useScrollReveal()

  return (
    <section id="projects" className="py-20 px-4" aria-label="Projects" ref={ref}>
      <div className="max-w-2xl mx-auto">
        <div className="reveal">
          <TerminalWindow title="projects">
            {/* Command */}
            <p className="text-sm mb-2">
              <span className="text-green">krishna</span>
              <span className="text-muted">@</span>
              <span className="text-blue">portfolio</span>
              <span className="text-muted">:~$ </span>
              <span className="text-text">ls projects/</span>
            </p>

            {/* Directory listing */}
            <p className="text-xs text-muted mb-5 flex flex-wrap gap-4">
              {projects.map((p) => (
                <span key={p.id} className="text-blue">{p.dir}</span>
              ))}
            </p>

            <p className="text-xs text-muted mb-4">
              <span className="text-green">$</span> ls -la projects/ <span className="text-muted">// click a directory to expand</span>
            </p>

            {/* Expandable project entries */}
            {projects.map((p) => (
              <ProjectEntry key={p.id} project={p} />
            ))}
          </TerminalWindow>
        </div>
      </div>
    </section>
  )
}
