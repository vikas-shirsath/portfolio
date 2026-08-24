import { useEffect } from 'react'
import type { Project } from '../data/portfolio'

type ProjectDialogProps = {
  project: Project | null
  onClose: () => void
}

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  useEffect(() => {
    if (!project) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={onClose}>
      <section className="project-dialog" role="dialog" aria-modal="true" aria-labelledby="project-dialog-title" onMouseDown={(event) => event.stopPropagation()}>
        <button className="dialog-close" type="button" onClick={onClose} aria-label="Close project details">×</button>
        <p className="dialog-kicker">Selected work</p>
        <h2 id="project-dialog-title">{project.title}</h2>
        <p className="dialog-description">{project.description}</p>

        <div className="dialog-links">
          <a href={project.github} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
          {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo <span aria-hidden="true">↗</span></a>}
        </div>

        <div className="tag-list" aria-label="Technology stack">
          {project.stack.map((item) => <span key={item}>{item}</span>)}
        </div>

        <ul className="highlights">
          {project.highlights.map((item) => <li key={item}>{item}</li>)}
        </ul>

        <div className="dialog-gallery">
          {project.images.map((image, index) => <img key={image} src={image} alt={`${project.title} screenshot ${index + 1}`} />)}
        </div>
      </section>
    </div>
  )
}
