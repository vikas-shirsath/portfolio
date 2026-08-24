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
    summary: 'An end-to-end encrypted, real-time messaging platform built around privacy by default.',
    description: 'A full-stack chat product where messages are encrypted in the browser before they reach the server, balancing secure architecture with a fast, familiar chat experience.',
    stack: ['React', 'Spring Boot', 'PostgreSQL', 'WebSocket', 'Docker'],
    highlights: [
      'RSA-2048 and AES-256-GCM hybrid encryption for private one-to-one and group messaging.',
      '40+ REST endpoints plus STOMP/SockJS real-time delivery with live notifications.',
      'JWT authentication, BCrypt password hashing, role-based access control, and Supabase PostgreSQL.',
    ],
    images: [secureChatImageOne, secureChatImageTwo],
    github: 'https://github.com/vikas-shirsath/ChatApp',
    demo: 'https://chat-app-alpha-ten-85.vercel.app/',
  },
  {
    id: 'ripis',
    title: 'RIPIS',
    summary: 'A real-time, voice-driven technical interview practice system for focused preparation.',
    description: 'A desktop mock-interview environment that combines a structured AI interviewer, whiteboard workflow, and live speech interaction to make practice feel closer to a real technical screen.',
    stack: ['Electron', 'React + TypeScript', 'FastAPI', 'WebSockets', 'Deepgram'],
    highlights: [
      'Six-state interview engine keeps prompts, hints, and transitions controlled and useful.',
      'Deepgram STT/TTS pipeline supports hands-free conversation with silence detection.',
      'Whiteboard validation and guided coaching help candidates explain a structured approach.',
    ],
    images: [ripisImageOne, ripisImageTwo],
    github: 'https://github.com/vikas-shirsath/RIPIS',
  },
  {
    id: 'pii-detector',
    title: 'PII Detector',
    summary: 'A document intelligence tool that finds sensitive information before files are shared.',
    description: 'A practical upload-and-review workflow for PDFs, text files, and scanned images that extracts content, runs OCR where needed, and presents detected personal data clearly.',
    stack: ['React', 'Spring Boot', 'PDFBox', 'Tesseract OCR', 'REST'],
    highlights: [
      'Detects seven sensitive entity types including Aadhaar, PAN, email, phone, passport, DOB, and credit cards.',
      'Uses PDF text extraction and OCR to handle both digital and image-based documents.',
      'Responsive dashboard pairs drag-and-drop upload with visual analysis results.',
    ],
    images: [piiImageOne, piiImageTwo],
    github: 'https://github.com/vikas-shirsath/Null_Pointers_AB2_10',
  },
]

export const experience = [
  {
    role: 'Webmasters Team Lead',
    organisation: 'Information Technology Students’ Association, PCCOE',
    period: 'Jul 2025 — Present',
    detail: 'Leading a six-person team that designs and maintains web platforms for 1,000+ active users, including a high-traffic event website with uninterrupted uptime.',
  },
]

export const skills = [
  ['Languages', 'Java · Python · JavaScript · SQL'],
  ['Frameworks', 'Spring Boot · React · REST APIs'],
  ['Data & systems', 'PostgreSQL · MySQL · WebSockets · Docker'],
  ['Foundations', 'DSA · OOP · DBMS · System Design'],
]
