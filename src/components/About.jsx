const aboutText = [
  `I'm a passionate Computer Science student at Swaminarayan University, driven by a love
  for building elegant, high-performance web applications. I thrive at the intersection
  of design and engineering — turning complex problems into clean, user-friendly solutions.`,
  `When I'm not coding, I'm exploring new technologies, contributing to open-source, or
  deepening my understanding of system architecture and cloud infrastructure.`,
]

const socials = [
  { icon: 'fab fa-github',   href: '#', label: 'GitHub',   id: 'socialGithub' },
  { icon: 'fab fa-linkedin', href: '#', label: 'LinkedIn', id: 'socialLinkedin' },
  { icon: 'fab fa-twitter',  href: '#', label: 'Twitter',  id: 'socialTwitter' },
  { icon: 'fab fa-instagram',href: '#', label: 'Instagram',id: 'socialInsta' },
  { icon: 'fas fa-envelope', href: '#', label: 'Email',    id: 'socialEmail' },
]

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-header" data-reveal data-delay="0">
          <h2 className="section-title">
            About <span className="accent">Me</span>
          </h2>
          <div className="section-line" />
        </div>

        <div className="about-body" data-reveal data-delay="100">
          {aboutText.map((t, i) => (
            <p className="about-text" key={i}>{t}</p>
          ))}

          <div className="social-icons">
            {socials.map(s => (
              <a key={s.id} id={s.id} href={s.href}
                className="social-icon" aria-label={s.label}
                target="_blank" rel="noopener noreferrer"
              >
                <i className={s.icon} />
                <span className="social-tooltip">{s.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
