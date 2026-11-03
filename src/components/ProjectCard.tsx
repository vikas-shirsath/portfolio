import type { Project } from '../data/portfolio'

type ProjectCardProps = {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card">
      <a className="project-image-button" href={`/projects/${project.id}`} aria-label={`View ${project.title} project details`}>
        <img src={project.images[0]} alt={`${project.title} application screenshot`} />
        <span className="view-project">View project <span aria-hidden="true">↗</span></span>
      </a>
      <div className="project-copy">
        <h2>{project.title}</h2>
        <p>{project.summary}</p>
        <a className="text-link" href={`/projects/${project.id}`}>Read project notes <span aria-hidden="true">→</span></a>
      </div>
    </article>
  )
}
