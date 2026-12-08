import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Intro } from './components/Intro'
import { ProjectCard } from './components/ProjectCard'
import { SiteFooter } from './components/SiteFooter'
import { experience, projects, resume, skills } from './data/portfolio'
import waterQualityArchitecture from './assets/water-quality-architecture.png'
import senateImage from '../project_info/RIPIS_image1.png'
import senateImageTwo from '../project_info/RIPIS_image2.png'
import remotefsTerminalOne from './assets/remotefs-terminal-1.png'
import remotefsTerminalTwo from './assets/remotefs-terminal-2.png'
import remotefsTerminalThree from './assets/remotefs-terminal-3.png'
import remotefsSequence from './assets/remotefs-sequence.png'
import dnsDashboard from './assets/dns-shield-dashboard.png'
import dnsSettings from './assets/dns-shield-settings.png'
import dnsOverview from './assets/dns-spoofing-overview.png'

const sections = ['Intro', 'Projects', 'Experience', 'Skills'] as const
type Section = (typeof sections)[number]
const themeQuery = '(prefers-color-scheme: dark)'
const waterQualityImage = '/images/vikas-shirsath.png'

function subscribeToTheme(onChange: () => void) {
  const preference = window.matchMedia(themeQuery)
  preference.addEventListener('change', onChange)
  window.addEventListener('portfolio-theme-change', onChange)
  return () => {
    preference.removeEventListener('change', onChange)
    window.removeEventListener('portfolio-theme-change', onChange)
  }
}

function getTheme() {
  const saved = window.localStorage.getItem('portfolio-theme')
  if (saved === 'light' || saved === 'dark') return saved
  return window.matchMedia(themeQuery).matches ? 'dark' : 'light'
}

function App({ pathname }: { pathname: string }) {
  const [activeSection, setActiveSection] = useState<Section>('Intro')
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const mobileMenuToggle = useRef<HTMLButtonElement>(null)
  const theme = useSyncExternalStore(subscribeToTheme, getTheme, () => 'light')
  const path = pathname.replace(/\/+$/, '') || '/'
  const projectId = /^\/projects\/([^/]+)$/.exec(path)?.[1]
  const selectedProject = projects.find((project) => project.id === projectId)
  const isExperiencePage = path === '/experience/webmasters-team-lead'
  const isMoreProjects = path === '/more-projects'
  const isWaterQualityPage = path === '/projects/water-quality-monitor'
  const isGandivaPage = path === '/projects/gandiva'
  const isSenatePage = path === '/projects/senate-bot'
  const isRemoteFsPage = path === '/projects/remotefs'
  const isDnsPage = path === '/projects/dns-spoofing-detector'

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const toggleTheme = () => {
    window.localStorage.setItem('portfolio-theme', theme === 'light' ? 'dark' : 'light')
    window.dispatchEvent(new Event('portfolio-theme-change'))
  }

  useEffect(() => {
    if (selectedProject) return
    const updateActiveSection = () => {
      const panels = sections
        .map((section) => ({ section, element: document.getElementById(`section-${section.toLowerCase()}`) }))
        .filter((item): item is { section: Section; element: HTMLElement } => item.element !== null)
      if (!panels.length) return

      const pageHeight = document.documentElement.scrollHeight
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= pageHeight - 2) {
        setActiveSection(panels[panels.length - 1].section)
        return
      }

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
  }, [selectedProject])

  useEffect(() => {
    const skillsPanel = document.querySelector('#section-skills .skill-list')
    if (!skillsPanel) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        skillsPanel.classList.add('skills-visible')
        observer.disconnect()
      }
    }, { threshold: 0.2 })
    observer.observe(skillsPanel)
    return () => observer.disconnect()
  }, [isMoreProjects, isExperiencePage, isWaterQualityPage, isGandivaPage, isSenatePage, isRemoteFsPage])

  const scrollToSection = (section: Section) => {
    if (mobileNavOpen) mobileMenuToggle.current?.focus({ preventScroll: true })
    setMobileNavOpen(false)
    document.getElementById(`section-${section.toLowerCase()}`)?.scrollIntoView({ block: 'start' })
  }

  return (
    <main className="page-shell" id="main-content">
      <div className="top-bar">
        <span className="top-bar-label">Portfolio / 2026</span>
        <div className="top-actions">
          <a className="resume-button" href="https://github.com/vikas-shirsath" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a className="resume-button" href={resume} download="Vikas-Shirsath-Resume.pdf">resume ↓</a>
          <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
            <span aria-hidden="true">{theme === 'light' ? '◐' : '☼'}</span>
            {theme === 'light' ? 'dark' : 'light'}
          </button>
        </div>
      </div>
      {isMoreProjects ? (
        <section className="more-projects-page section-panel">
          <a className="back-link" href="/#section-projects">← Back to portfolio</a>
          <p className="dialog-kicker">More work</p>
          <h2>More projects</h2>
          <div className="project-list more-project-list">
            <a className="more-project-card" href="/projects/water-quality-monitor">
              <img src={waterQualityImage} alt="Vikas Shirsath building the Smart Water Quality Monitoring system" />
              <h3>Smart Water Quality Monitoring</h3>
              <p>An IoT prototype that brings sensor readings, a live dashboard, and alerts together for water quality monitoring.</p>
            </a>
            <a className="more-project-card gandiva-card" href="/projects/gandiva">
              <div className="gandiva-cover" aria-hidden="true">Gandiva <span>स्थिरता · अभ्यास · प्रगति</span></div>
              <h3>Gandiva</h3>
              <p>A local-first study companion for technical interviews and GATE preparation, with notes, practice, and progress tracking.</p>
            </a>
            <a className="more-project-card" href="/projects/senate-bot">
              <img src={senateImage} alt="Senate Bot Administrator project preview" />
              <h3>Senate Bot Administrator</h3>
              <p>A multilingual AI assistant that helps people explore public services through natural conversation.</p>
            </a>
            <a className="more-project-card" href="/projects/remotefs">
              <div className="remote-cover" aria-hidden="true">RemoteFS <span>Java RMI · Distributed Systems</span></div>
              <h3>RemoteFS</h3>
              <p>A remote file manager designed for safe concurrent access, data integrity, and secure file operations.</p>
            </a>
            <a className="more-project-card" href="/projects/dns-spoofing-detector">
              <img src={dnsOverview} alt="Diagram showing how DNS spoofing redirects a user from a real website to a fake website." />
              <h3>DNS Spoofing Detector</h3>
              <p>A cybersecurity tool that checks DNS responses for signs of spoofing and suspicious redirection.</p>
            </a>
          </div>
        </section>
      ) : isWaterQualityPage ? (
        <article className="project-page section-panel water-quality-page">
          <a className="back-link" href="/more-projects">← Back to more projects</a>
          <p className="dialog-kicker">IoT · Data dashboard</p>
          <h2>Smart Water Quality Monitoring and Alert System</h2>
          <p className="dialog-description">This prototype gathers pH, total dissolved solids, turbidity, and temperature readings from an ESP32, then sends them to a cloud backend. A dashboard brings together recent readings, history, device status, and alerts, so the system can be explored as a complete sensor-to-dashboard workflow.</p>
          <div className="tag-list"><span>ESP32</span><span>FastAPI</span><span>React + TypeScript</span><span>Supabase PostgreSQL</span><span>Random Forest</span><span>WebSockets</span></div>
          <p className="experience-page-copy">The ESP32 sends readings every 30 seconds. FastAPI validates and stores them, evaluates configurable thresholds, and passes the latest data to the dashboard through REST and WebSocket updates. A Random Forest model classifies readings as Good, Moderate, or Poor using the supplied dataset; a Poor prediction can create a dashboard alert and trigger an email request.</p>
          <div className="dialog-links"><a href="https://github.com/vikas-shirsath/water-quality-monitor" target="_blank" rel="noreferrer">GitHub repository ↗</a></div>
          <div className="water-demo"><div className="experience-embed-heading"><h3>Live dashboard</h3><a href="https://hydroliq.vercel.app/" target="_blank" rel="noreferrer">Open demo ↗</a></div><iframe src="https://hydroliq.vercel.app/" title="Smart Water Quality Monitoring live dashboard" loading="lazy" /></div>
          <div className="architecture">
            <h3>System architecture</h3>
            <img className="architecture-image" src={waterQualityArchitecture} alt="Water sensors send readings through ESP32 firmware to a FastAPI backend on Render. The backend connects to Supabase PostgreSQL, a React and TypeScript dashboard on Vercel, and Brevo for email alerts. A Random Forest model is trained from a CSV dataset and loaded by the backend." />
          </div>
          <img className="water-project-photo" src={waterQualityImage} alt="Vikas Shirsath working on the ESP32 water quality monitoring project" />
          <p className="water-note">This is an educational prototype, not a drinking-water safety test. Its model uses a limited, imbalanced dataset, and the turbidity value is currently a configured fallback because the sensor is not working. Water safety requires appropriate laboratory testing.</p>
        </article>
      ) : isDnsPage ? (
        <article className="project-page section-panel dns-page">
          <a className="back-link" href="/more-projects">← Back to more projects</a>
          <p className="dialog-kicker">Cybersecurity · DNS</p>
          <h2>DNS Spoofing Detector</h2>
          <p className="dialog-description">This project checks whether a domain may be resolving to a suspicious or manipulated address. It compares DNS answers against Google, Cloudflare, and Quad9, checks trusted records, and looks for unusual patterns such as private IPs or very low TTL values.</p>
          <p className="experience-page-copy">The checks combine into an explainable risk score, with plain-language reasons behind SAFE, SUSPICIOUS, or SPOOFED results. It is available as a Python command-line tool, a Streamlit dashboard for single and batch scans, and DNS Shield, a Chrome extension that checks pages as they load.</p>
          <p className="experience-page-copy">The extension uses DNS-over-HTTPS for public resolver comparisons and checks the IP the browser connected to. A local attack simulator demonstrates how a forged DNS answer can redirect a visit, while keeping the exercise on the local machine.</p>
          <div className="tag-list"><span>Python</span><span>Streamlit</span><span>Chrome Extension</span><span>DNS-over-HTTPS</span><span>SHA-256</span><span>Cybersecurity</span></div>
          <div className="dialog-links"><a href="https://github.com/vikas-shirsath/DNS-Snoofing-detector" target="_blank" rel="noreferrer">GitHub repository ↗</a></div>
          <div className="remotefs-gallery"><h3>DNS Shield dashboard</h3><img src={dnsDashboard} alt="DNS Shield popup showing a safe verdict, resolver comparison, observed IP, and TTL." /><h3>Detection settings</h3><img src={dnsSettings} alt="DNS Shield settings for notifications, detection sensitivity, trusted domains, and scan data." /></div>
        </article>
      ) : isRemoteFsPage ? (
        <article className="project-page section-panel remotefs-page">
          <a className="back-link" href="/more-projects">← Back to more projects</a>
          <p className="dialog-kicker">Distributed systems · Java</p>
          <h2>RemoteFS</h2>
          <p className="dialog-description">RemoteFS lets multiple clients on a local network work with files stored on a central server as if they were local. A command-line client supports everyday tasks like listing, reading, writing, appending, renaming, and deleting files.</p>
          <p className="experience-page-copy">The project focuses on what can go wrong when several people use the same files at once. Fair read/write locks coordinate access, while version checks catch stale edits before they overwrite someone else’s work. Writes are staged and moved into place atomically, so readers never see a half-written file. Renames acquire locks in a consistent order to avoid deadlocks.</p>
          <p className="experience-page-copy">Authentication, session expiry, path validation, and an audit log add safeguards around file access. The Java 17 Maven project uses RMI and includes JUnit tests for concurrent writes, version conflicts, rename deadlocks, authentication, and path traversal.</p>
          <div className="tag-list"><span>Java 17</span><span>Java RMI</span><span>Maven</span><span>Concurrency</span><span>JUnit 5</span></div>
          <div className="dialog-links"><a href="https://github.com/vikas-shirsath/RemoteFS" target="_blank" rel="noreferrer">GitHub repository ↗</a></div>
          <div className="remotefs-flow"><span>CLI client</span><b>RMI</b><span>File service</span><b>locks · versions · validation</b><span>Server files</span></div>
          <div className="remotefs-gallery">
            <h3>Sequence diagram</h3>
            <img src={remotefsSequence} alt="RemoteFS write sequence from client through RMI, authentication, path validation, version checking, file locking, and atomic filesystem write." />
            <h3>Remote file operations</h3>
            <img src={remotefsTerminalOne} alt="RemoteFS terminal showing login, directory creation, append, read, and file metadata commands." />
            <img src={remotefsTerminalTwo} alt="RemoteFS terminal showing file listing and reading a remote Maven project file." />
            <img src={remotefsTerminalThree} alt="RemoteFS terminal showing file rename, delete behavior, and successful Maven build." />
          </div>
        </article>
      ) : isGandivaPage ? (
        <article className="project-page section-panel gandiva-page">
          <a className="back-link" href="/more-projects">← Back to more projects</a>
          <p className="dialog-kicker">Study · Practice · Progress</p>
          <h2>Gandiva</h2>
          <p className="dialog-description">Gandiva is a local-first study companion for computer science students preparing for technical placements and GATE. It brings structured notes, interactive practice, and a simple progress tracker together in one distraction-free place.</p>
          <p className="experience-page-copy">You can move between core topics like Java, operating systems, databases, algorithms, networks, and system design. Short quizzes and workplace scenarios make it easy to check your understanding, while interview questions help you practice explaining what you know.</p>
          <p className="experience-page-copy">Your progress stays in your browser, so there is no account or backend to set up. You can track topics, switch between light and dark themes, and export or import your progress when you want to back it up or move devices.</p>
          <div className="tag-list"><span>React</span><span>TypeScript</span><span>Vite</span><span>localStorage</span><span>Markdown</span></div>
          <div className="dialog-links"><a href="https://github.com/vikas-shirsath/placement_prep" target="_blank" rel="noreferrer">GitHub repository ↗</a></div>
          <div className="water-demo"><div className="experience-embed-heading"><h3>Live app</h3><a href="https://gandivandtunir.vercel.app/" target="_blank" rel="noreferrer">Open demo ↗</a></div><iframe src="https://gandivandtunir.vercel.app/" title="Gandiva study application" loading="lazy" /></div>
        </article>
      ) : isSenatePage ? (
        <article className="project-page section-panel senate-page">
          <a className="back-link" href="/more-projects">← Back to more projects</a>
          <p className="dialog-kicker">Civic technology · ChatOps</p>
          <h2>Senate Bot Administrator</h2>
          <p className="dialog-description">Senate Bot is a conversational guide to government services. People can ask questions in English, Hindi, Marathi, or Telugu and get help finding service information, understanding schemes, and following application requests.</p>
          <p className="experience-page-copy">The chat experience is backed by a FastAPI service and Llama 3.1, with Supabase handling sign-in and saved conversations. When a request needs more detail, the assistant asks follow-up questions and routes it to the relevant service flow. The interface also includes service request tracking and persistent chat history, so users can return to previous conversations.</p>
          <div className="tag-list"><span>React</span><span>FastAPI</span><span>Supabase</span><span>Ollama · Llama 3.1</span><span>Multilingual</span></div>
          <div className="senate-gallery"><img src={senateImage} alt="Senate Bot Administrator project image" /><img src={senateImageTwo} alt="Senate Bot Administrator project image" /></div>
          <p className="water-note">This project demonstrates service flows and integrations; some government records and grievance actions use sample or mock data rather than live government systems.</p>
        </article>
      ) : isExperiencePage ? (
        <article className="project-page section-panel">
          <a className="back-link" href="/#section-experience">← Back to experience</a>
          <p className="dialog-kicker">Experience · Jul 2025 — Present</p>
          <h2>Webmasters Team Lead</h2>
          <p className="dialog-description">At the Information Technology Students’ Association (ITSA) at PCCOE, I lead a six-member Webmasters team responsible for building and maintaining web experiences for the college’s IT community.</p>
          <p className="experience-page-copy">A major part of this work has been leading the build of the PRAXIS 2026 websites. I worked with the team to bring the event online, coordinate implementation, and deliver the sites for attendees. The official ITSA website is also available below.</p>
          <div className="dialog-links"><a href="https://github.com/vikas-shirsath/PRAXIS-2026" target="_blank" rel="noreferrer">PRAXIS GitHub repository ↗</a></div>
          <div className="experience-embeds">
            <h3>Websites I helped build</h3>
            <article className="experience-embed">
              <div className="experience-embed-heading"><h4>PRAXIS 2026</h4><a href="https://praxis-2026.vercel.app/" target="_blank" rel="noreferrer">Open site ↗</a></div>
              <iframe src="https://praxis-2026.vercel.app/" title="PRAXIS 2026 website" loading="lazy" />
            </article>
            <article className="experience-embed">
              <div className="experience-embed-heading"><h4>ITSA Official website</h4><a href="https://praxis2026.online/" target="_blank" rel="noreferrer">Open site ↗</a></div>
              <iframe src="https://praxis2026.online/" title="ITSA official website" loading="lazy" />
            </article>
          </div>
        </article>
      ) : selectedProject ? (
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
          <nav
            className={mobileNavOpen ? 'tabs mobile-open' : 'tabs'}
            aria-label="Jump to section"
            onKeyDown={(event) => {
              if (event.key === 'Escape' && mobileNavOpen) {
                setMobileNavOpen(false)
                mobileMenuToggle.current?.focus({ preventScroll: true })
              }
            }}
          >
            <button
              ref={mobileMenuToggle}
              className="mobile-menu-toggle"
              type="button"
              aria-controls="portfolio-navigation"
              aria-expanded={mobileNavOpen}
              aria-label={`Section menu, current section: ${activeSection}`}
              onClick={() => setMobileNavOpen((open) => !open)}
            >
              <span className="burger-icon" aria-hidden="true"><i /><i /><i /></span>
              <span>{activeSection}</span>
            </button>
            <div className="tab-links" id="portfolio-navigation">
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
              <a className="tab more-projects-tab" href="/more-projects">
                More projects <span aria-hidden="true">→</span>
              </a>
            </div>
          </nav>

          <div className="section-content">
            <section className="content-section" id="section-intro" aria-label="Introduction">
                <Intro />
                <article className="experience-item education intro-education">
                  <div><h2>B.Tech, Information Technology</h2><p className="muted">Pimpri-Chinchwad College of Engineering</p></div>
                  <p className="period">2023 — 2027</p>
                  <p>Coursework includes Object-Oriented Programming, Data Structures & Algorithms, DBMS, and Computer Networks.</p>
                </article>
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
                    <a className="text-link" href="/experience/webmasters-team-lead">More about this experience →</a>
                    <div className="experience-links" aria-label="PRAXIS 2026 websites">
                      {item.websites?.map((site) => <a key={site.url} href={site.url} target="_blank" rel="noreferrer">{site.label} ↗</a>)}
                    </div>
                  </article>
                ))}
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
      </>}
    </main>
  )
}

export default App
