import { useEffect, useState } from 'react'
import { Intro } from './components/Intro'
import { ProjectCard } from './components/ProjectCard'
import { SiteFooter } from './components/SiteFooter'
import { experience, projects, resume, skills } from './data/portfolio'

type Section = 'Intro' | 'Projects' | 'Experience' | 'Skills'

function App() {
  const [activeSection, setActiveSection] = useState<Section>('Intro')
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const savedTheme = window.localStorage.getItem('portfolio-theme')
    if (savedTheme === 'dark' || savedTheme === 'light') return savedTheme
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  const sections: Section[] = ['Intro', 'Projects', 'Experience', 'Skills']
  const projectId = window.location.pathname.split('/').filter(Boolean)[1]
  const selectedProject = projects.find((project) => project.id === projectId)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  useEffect(() => {
    if (selectedProject) return
    const updateActiveSection = () => {
      const panels = sections
        .map((section) => ({ section, element: document.getElementById(`section-${section.toLowerCase()}`) }))
        .filter((item): item is { section: Section; element: HTMLElement } => item.element !== null)
      if (!panels.length) return

      const marker = window.innerHeight * 0.34
      const current = [...panels].reverse().find(({ element }) => element.getBoundingClientRect().top <= marker)
      setActiveSection(current?.section ?? panels[0].section)
    }

    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)
    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [selectedProject, sections])

  const scrollToSection = (section: Section) => {
    document.getElementById(`section-${section.toLowerCase()}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <main className="page-shell" id="main-content">
      <div className="top-bar">
        <span className="top-bar-label">Portfolio / 2026</span>
        <div className="top-actions">
          <a className="resume-button" href={resume} download="Vikas-Shirsath-Resume.pdf">resume ↓</a>
          <button className="theme-toggle" type="button" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
            <span aria-hidden="true">{theme === 'light' ? '◐' : '☼'}</span>
            {theme === 'light' ? 'dark' : 'light'}
          </button>
        </div>
      </div>
      {selectedProject ? (
        <article className="project-page section-panel">
          <a className="back-link" href="/">← Back to portfolio</a>
          <p className="dialog-kicker">Selected work</p>
          <h2>{selectedProject.title}</h2>
          <p className="dialog-description">{selectedProject.description}</p>
          <div className="dialog-links">
            <a href={selectedProject.github} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
            {selectedProject.demo && <a href={selectedProject.demo} target="_blank" rel="noreferrer">Live demo <span aria-hidden="true">↗</span></a>}
          </div>
          <div className="tag-list" aria-label="Technology stack">
            {selectedProject.stack.map((item) => <span key={item}>{item}</span>)}
          </div>
          {selectedProject.highlights.length > 0 && (
            <ul className="highlights">
              {selectedProject.highlights.map((item) => <li key={item}>{item}</li>)}
            </ul>
          )}
          <div className="dialog-gallery">
            {selectedProject.images.map((image, index) => <img key={image} src={image} alt={`${selectedProject.title} screenshot ${index + 1}`} />)}
          </div>
        </article>
      ) : projectId ? (
        <section className="project-page"><a className="back-link" href="/">← Back to portfolio</a><h2>Project not found</h2></section>
      ) : <>
      <div className="section-layout">
          <nav className="tabs" aria-label="Jump to section">
            {sections.map((section) => (
              <button
                key={section}
                className={activeSection === section ? 'tab is-active' : 'tab'}
                type="button"
                aria-current={activeSection === section ? 'location' : undefined}
                onClick={() => scrollToSection(section)}
              >
                {section}
              </button>
            ))}
          </nav>

          <div className="section-content">
            <section className="content-section" id="section-intro" aria-label="Introduction">
                <Intro />
            </section>

            <section className="content-section" id="section-projects" aria-label="Projects">
              <h2 className="section-heading">Selected projects</h2>
              <div className="project-list section-panel">
                {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
              </div>
            </section>

            <section className="content-section" id="section-experience" aria-label="Experience">
              <h2 className="section-heading">Experience</h2>
              <div className="editorial-list section-panel">
                {experience.map((item) => (
                  <article key={item.role} className="experience-item">
                    <div><h2>{item.role}</h2><p className="muted">{item.organisation}</p></div>
                    <p className="period">{item.period}</p>
                    <p>{item.detail}</p>
                  </article>
                ))}
                <article className="experience-item education">
                  <div><h2>B.Tech, Information Technology</h2><p className="muted">Pimpri-Chinchwad College of Engineering</p></div>
                  <p className="period">2023 — 2027</p>
                  <p>Coursework includes Object-Oriented Programming, Data Structures & Algorithms, DBMS, and Computer Networks.</p>
                </article>
              </div>
            </section>

            <section className="content-section" id="section-skills" aria-label="Skills">
              <h2 className="section-heading">Skills</h2>
              <dl className="skill-list section-panel">
                {skills.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
              </dl>
            </section>
            <SiteFooter />
          </div>
        </div>
      </>}
    </main>
  )
}

export default App
