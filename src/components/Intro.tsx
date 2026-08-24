import profileImage from '../assets/vikas-profile.jpeg'

export function Intro() {
  return (
    <header className="intro">
      <div className="identity">
        <img className="profile-photo" src={profileImage} alt="Vikas Shirsath" />
        <div>
          <h1>Vikas Shirsath</h1>
          <p className="eyebrow">Full-stack developer & IT student</p>
        </div>
      </div>

      <div className="intro-copy">
        <p>Pune, India.</p>
        <p>
          I build practical, secure software at the intersection of backend systems, real-time experiences, and thoughtful interfaces.
        </p>
        <p>
          Currently pursuing a B.Tech in Information Technology at PCCOE and leading the Webmasters team at ITSA.
        </p>
      </div>
    </header>
  )
}
