import type { Project } from '../data/portfolio'

type ProjectCardProps = {
  project: Project
  onOpen: (project: Project) => void
}

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  return (
    <article className="project-card">
      <button className="project-image-button" type="button" onClick={() => onOpen(project)} aria-label={`View ${project.title} project details`}>
        <img src={project.images[0]} alt={`${project.title} application screenshot`} />
        <span className="view-project">View project <span aria-hidden="true">↗</span></span>
      </button>
      <div className="project-copy">
        <h2>{project.title}</h2>
        <p>{project.summary}</p>
        <button className="text-link" type="button" onClick={() => onOpen(project)}>Read project notes <span aria-hidden="true">→</span></button>
      </div>
    </article>
  )
}
