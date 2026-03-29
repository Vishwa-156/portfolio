import { useState, useEffect } from 'react'
import profileImg from '../assets/profile.jpg'

const roles = [
  'Software Engineer',
  'Full Stack Developer',
  'Cloud Enthusiast',
  'Open Source Contributor',
]

export default function Hero() {
  const [displayed, setDisplayed] = useState('')
  const [roleIdx, setRoleIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIdx]
    let timeout

    if (!deleting) {
      if (charIdx < current.length) {
        timeout = setTimeout(() => setCharIdx(i => i + 1), 90)
      } else {
        timeout = setTimeout(() => setDeleting(true), 1800)
      }
    } else {
      if (charIdx > 0) {
        timeout = setTimeout(() => setCharIdx(i => i - 1), 55)
      } else {
        setDeleting(false)
        setRoleIdx(i => (i + 1) % roles.length)
      }
    }

    setDisplayed(current.slice(0, charIdx))
    return () => clearTimeout(timeout)
  }, [charIdx, deleting, roleIdx])

  const scrollTo = href =>
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return (
    <section className="hero" id="hero">
      <div className="hero-content">

        {/* Avatar — entrance: pop + fade */}
        <div className="hero-avatar-wrap hero-enter-avatar">
          <div className="hero-avatar" id="heroAvatar">
            <img
              src={profileImg}
              alt="Vishwa Patel"
              className="avatar-photo"
            />
            <div className="avatar-ring" />
            <div className="avatar-ring ring2" />
            {/* Pulse rings */}
            <div className="avatar-pulse pulse1" />
            <div className="avatar-pulse pulse2" />
          </div>
        </div>

        {/* Text — staggered fade-up */}
        <div className="hero-text">
          <p className="hero-greeting hero-enter" style={{ animationDelay: '0.1s' }}>
            <span className="greeting-dot" /> Hi there, I'm
          </p>
          <h1 className="hero-name hero-enter" style={{ animationDelay: '0.22s' }}>
            Vishwa <span className="accent">Patel</span>
          </h1>
          <p className="hero-role hero-enter" style={{ animationDelay: '0.36s' }}>
            <span className="role-prefix">&lt;</span>
            <span id="typedRole">{displayed}</span>
            <span className="cursor-blink">|</span>
            <span className="role-prefix">/&gt;</span>
          </p>
          <div className="hero-buttons hero-enter" style={{ animationDelay: '0.5s' }}>
            <a href="#" className="btn btn-primary hero-btn-glow" id="downloadResume">
              <i className="fa-solid fa-download" /> Download Resume
            </a>
            <button
              className="btn btn-outline"
              onClick={() => scrollTo('#contact')}
              id="contactMeBtn"
            >
              <i className="fa-regular fa-envelope" /> Contact Me
            </button>
          </div>

          {/* Quick stats */}
          <div className="hero-stats hero-enter" style={{ animationDelay: '0.64s' }}>
            <div className="hero-stat">
              <span className="hero-stat-num">5+</span>
              <span className="hero-stat-label">Certificates</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="hero-stat-num">3+</span>
              <span className="hero-stat-label">Projects</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="hero-stat-num">1+</span>
              <span className="hero-stat-label">Years Coding</span>
            </div>
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="scroll-dot" />
      </div>
    </section>
  )
}
