import { useSyncExternalStore } from 'react'
import { resume } from '../data/portfolio'

function puneTime() {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date())
}

function subscribeToClock(update: () => void) {
  const interval = window.setInterval(update, 30_000)
  return () => window.clearInterval(interval)
}

export function SiteFooter() {
  const time = useSyncExternalStore(subscribeToClock, puneTime, () => '--:--')

  return (
    <footer className="site-footer">
      <span>{time} in Pune</span>
      <nav aria-label="Contact links">
        <a href="mailto:vikasshirsath04@gmail.com">email</a>
        <a href={resume} download="Vikas-Shirsath-Resume.pdf">resume</a>
        <a href="https://www.linkedin.com/in/vikas-shirsath-464453290" target="_blank" rel="noreferrer">linkedin</a>
        <a href="https://github.com/vikas-shirsath" target="_blank" rel="noreferrer">github</a>
        <a href="https://leetcode.com/u/vikas-shirsath/" target="_blank" rel="noreferrer">leetcode</a>
      </nav>
    </footer>
  )
}
