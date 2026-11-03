import piiImageOne from '../../project_info/PII_image1.png'
import piiImageTwo from '../../project_info/PII_image2.png'
import ripisImageOne from '../../project_info/RIPIS_image1.png'
import ripisImageTwo from '../../project_info/RIPIS_image2.png'
import secureChatImageOne from '../../project_info/SecureChat_image1.png'
import secureChatImageTwo from '../../project_info/SecureChat_image2.png'

export type Project = {
  id: string
  title: string
  summary: string
  description: string
  stack: string[]
  highlights: string[]
  images: string[]
  github: string
  demo?: string
}

export const resume = "https://drive.google.com/file/d/1HA1blqHx9tgZD5YHOlTeTDV20TaUMWTq/view?usp=sharing"

export const projects: Project[] = [
  {
    id: 'securechat',
    title: 'SecureChat',
    summary: 'A private messaging app for chatting in real time while keeping message content readable only by you and the people you message.',
    description: 'SecureChat feels like a familiar modern messenger, with one-to-one and group conversations, online status, and delivery updates. The difference is what happens to each message: it is encrypted on the sender’s device before it is sent, and only the recipient can decrypt it. The server passes along and stores the encrypted message without seeing its contents, helping keep private conversations private.',
    stack: ['React', 'Spring Boot', 'PostgreSQL', 'WebSocket', 'Docker'],
    highlights: [],
    images: [secureChatImageOne, secureChatImageTwo],
    github: 'https://github.com/vikas-shirsath/ChatApp',
    demo: 'https://chat-app-alpha-ten-85.vercel.app/',
  },
  {
    id: 'ripis',
    title: 'RIPIS',
    summary: 'A desktop interview practice app where you can talk through a problem, sketch your approach, and get gentle guidance along the way.',
    description: 'RIPIS gives you a place to rehearse a technical interview at your own pace. It introduces a question, listens while you explain your thinking, and gives you a whiteboard to work through an approach. An AI interviewer keeps the session moving with follow-up questions or a hint when you need one, then wraps up with a summary. It is designed to help you practice explaining how you solve problems, not simply hand you an answer.',
    stack: ['Electron', 'React + TypeScript', 'FastAPI', 'WebSockets', 'Deepgram'],
    highlights: [],
    images: [ripisImageOne, ripisImageTwo],
    github: 'https://github.com/vikas-shirsath/RIPIS',
  },
  {
    id: 'pii-detector',
    title: 'PII Detector',
    summary: 'Check a document for private details before sharing it, with a simple upload and results view.',
    description: 'PII Detector helps you review PDFs, text files, and images for personal information that could be easy to overlook. Upload a file and the app reads its text, using OCR for scanned images, then looks for details such as Aadhaar and PAN numbers, phone numbers, and email addresses. The results are shown in a clear dashboard so you can see what may need attention before sharing the document.',
    stack: ['React', 'Spring Boot', 'PDFBox', 'Tesseract OCR', 'REST'],
    highlights: [],
    images: [piiImageOne, piiImageTwo],
    github: 'https://github.com/vikas-shirsath/Null_Pointers_AB2_10',
  },
]

export const experience = [
  {
    role: 'Webmasters Team Lead',
    organisation: 'Information Technology Students’ Association, PCCOE',
    period: 'Jul 2025 — Present',
    detail: 'Leading a six-person team building and maintaining web platforms for the PCCOE IT community. As team lead, I helped build the PRAXIS 2026 event websites, bringing the event experience online for attendees and supporting the team through delivery.',
    websites: [
      { label: 'PRAXIS 2026 · Vercel', url: 'https://praxis-2026.vercel.app/' },
      { label: 'ITSA Official website', url: 'https://praxis2026.online/' },
    ],
  },
]

export const skills = [
  ['Languages', 'Java · Python · JavaScript · SQL'],
  ['Frameworks', 'Spring Boot · React · REST APIs'],
  ['Data & systems', 'PostgreSQL · MySQL · WebSockets · Docker'],
  ['Foundations', 'DSA · OOP · DBMS · System Design'],
]
