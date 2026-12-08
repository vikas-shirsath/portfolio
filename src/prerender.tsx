import { renderToString } from 'react-dom/server'
import App from './App'
import { projects } from './data/portfolio'

export const origin = 'https://vikasshirsath.vercel.app'
const name = 'Vikas Shirsath'
const fullName = 'Vikas Pandharinath Shirsath'
const profileUrl = `${origin}/`
export const shareImage = `${origin}/images/vikas-shirsath.jpeg`
const homeDescription = `Portfolio of ${fullName}, a full-stack developer and IT student in Pune, India. Explore his software projects and work leading the ITSA Webmasters team.`

export const profileSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': `${origin}/#website`, url: profileUrl, name: `${name} Portfolio` },
    {
      '@type': 'ProfilePage',
      '@id': `${origin}/#profile`,
      url: profileUrl,
      name: `${name} | Full-Stack Developer`,
      isPartOf: { '@id': `${origin}/#website` },
      mainEntity: {
        '@type': 'Person',
        '@id': `${origin}/#person`,
        name,
        alternateName: fullName,
        givenName: 'Vikas',
        familyName: 'Shirsath',
        url: profileUrl,
        image: shareImage,
        jobTitle: 'Full-stack developer',
        sameAs: [
          'https://github.com/vikas-shirsath',
          'https://www.linkedin.com/in/vikas-shirsath-464453290',
          'https://leetcode.com/u/vikas-shirsath/',
        ],
      },
    },
  ],
}

export const pages = [
  { path: '/', title: `${name} | Full-Stack Developer`, description: homeDescription },
  {
    path: '/more-projects',
    title: `More Projects | ${name}`,
    description: `Explore more of ${name}’s work, including RemoteFS, Gandiva, DNS Shield, a water quality monitor, and Senate Bot Administrator.`,
  },
  {
    path: '/experience/webmasters-team-lead',
    title: `Webmasters Team Lead at ITSA | ${name}`,
    description: `How ${name} led the ITSA Webmasters team at PCCOE and helped deliver the PRAXIS 2026 and official ITSA websites.`,
  },
  ...projects.map((project) => ({
    path: `/projects/${project.id}`,
    title: `${project.title} | ${name}`,
    description: project.summary,
  })),
  {
    path: '/projects/water-quality-monitor',
    title: `Smart Water Quality Monitoring | ${name}`,
    description: 'An ESP32 water monitoring prototype with a live dashboard, a classification model, and email alerts.',
  },
  {
    path: '/projects/gandiva',
    title: `Gandiva | ${name}`,
    description: 'A local-first study app for technical interviews and GATE preparation, with notes, quizzes, and progress tracking.',
  },
  {
    path: '/projects/senate-bot',
    title: `Senate Bot Administrator | ${name}`,
    description: 'A multilingual civic technology prototype that helps users explore public services through conversation.',
  },
  {
    path: '/projects/remotefs',
    title: `RemoteFS | ${name}`,
    description: 'A Java RMI file server project that explores concurrent access, version checks, and atomic writes.',
  },
  {
    path: '/projects/dns-spoofing-detector',
    title: `DNS Spoofing Detector | ${name}`,
    description: 'A defensive DNS monitoring project with a Chrome extension, resolver comparisons, and explainable risk scores.',
  },
]

export function render(path: string) {
  return renderToString(<App pathname={path} />)
}
