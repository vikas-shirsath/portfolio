import { useEffect, useState } from 'react'
import { Intro } from './components/Intro'
import { ProjectCard } from './components/ProjectCard'
import { ProjectDialog } from './components/ProjectDialog'
import { SiteFooter } from './components/SiteFooter'
import { experience, projects, resume, skills, type Project } from './data/portfolio'

type Section = 'Projects' | 'Experience' | 'Skills'

function App() {
  const [activeSection, setActiveSection] = useState<Section>('Projects')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const savedTheme = window.localStorage.getItem('portfolio-theme')
    if (savedTheme === 'dark' || savedTheme === 'light') return savedTheme
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  const sections: Section[] = ['Projects', 'Experience', 'Skills']

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])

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
      <Intro />

      <section className="content-section" aria-labelledby="section-tabs-label">
        <div className="tabs" role="tablist" aria-label="Portfolio sections" id="section-tabs-label">
          {sections.map((section) => (
            <button
              key={section}
              className={activeSection === section ? 'tab is-active' : 'tab'}
              type="button"
              role="tab"
              aria-selected={activeSection === section}
              onClick={() => setActiveSection(section)}
            >
              {section}
            </button>
          ))}
        </div>

        {activeSection === 'Projects' && (
          <div className="project-list section-panel" role="tabpanel" key="projects">
            {projects.map((project) => <ProjectCard key={project.id} project={project} onOpen={setSelectedProject} />)}
          </div>
        )}

        {activeSection === 'Experience' && (
          <div className="editorial-list section-panel" role="tabpanel" key="experience">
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
        )}

        {activeSection === 'Skills' && (
          <dl className="skill-list section-panel" role="tabpanel" key="skills">
            {skills.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
        )}
      </section>

      <SiteFooter />
      <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />
    </main>
  )
}

export default App
