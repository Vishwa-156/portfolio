const projects = [
  {
    id: 'proj1',
    icon: 'fa-solid fa-cart-shopping',
    iconColor: '#00d4ff',
    title: 'E-Commerce Platform',
    desc: 'Full-stack e-commerce app with cart, auth, Stripe payments, and an admin dashboard built with React and Node.js.',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    github: '#',
    live: '#',
  },
  {
    id: 'proj2',
    icon: 'fa-solid fa-chart-line',
    iconColor: '#7c3aed',
    title: 'AI Analytics Dashboard',
    desc: 'Real-time analytics dashboard powered by ML insights, interactive charts, and dark-mode design with WebSocket updates.',
    tags: ['Next.js', 'Python', 'PostgreSQL', 'Chart.js'],
    github: '#',
    live: '#',
  },
  {
    id: 'proj3',
    icon: 'fa-solid fa-comments',
    iconColor: '#10b981',
    title: 'DevChat – Real-Time Messenger',
    desc: 'A feature-rich real-time chat app with rooms, file sharing, and end-to-end encryption using Socket.IO.',
    tags: ['React', 'Socket.IO', 'Express', 'Redis'],
    github: '#',
    live: '#',
  },
]

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Featured <span className="accent">Projects</span>
          </h2>
          <div className="section-line" />
        </div>

        <div className="projects-grid">
          {projects.map(p => (
            <div className="project-card" key={p.id} id={p.id}>
              <div className="project-top">
                <div className="project-icon-wrap">
                  <i className={`${p.icon} project-icon`} style={{ color: p.iconColor }} />
                </div>
                <div className="project-links">
                  <a href={p.github} className="project-link" title="GitHub" id={`${p.id}Github`} target="_blank" rel="noopener noreferrer">
                    <i className="fa-brands fa-github" />
                  </a>
                  <a href={p.live} className="project-link" title="Live Demo" id={`${p.id}Live`} target="_blank" rel="noopener noreferrer">
                    <i className="fa-solid fa-arrow-up-right-from-square" />
                  </a>
                </div>
              </div>

              <h3 className="project-title">{p.title}</h3>
              <p className="project-desc">{p.desc}</p>

              <div className="project-tags">
                {p.tags.map(tag => (
                  <span className="tag" key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
