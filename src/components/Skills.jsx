// All icons use devicon WITHOUT 'colored' class so they render as
// white/monochrome — matching the dark cyan theme.
// Per-card color is applied via CSS nth-child rules (accent / purple / green).

const stacks = [
  {
    id: 'skillFrontend',
    comment: '// Frontend',
    items: [
      { icon: 'devicon-react-original',        label: 'React' },
      { icon: 'devicon-typescript-plain',      label: 'TypeScript' },
      { icon: 'devicon-nextjs-plain',          label: 'Next.js' },
      { icon: 'devicon-tailwindcss-plain',     label: 'Tailwind CSS' },
      { icon: 'devicon-html5-plain',           label: 'HTML / CSS' },
      { icon: 'devicon-javascript-plain',      label: 'JavaScript' },
    ],
  },
  {
    id: 'skillBackend',
    comment: '// Backend',
    items: [
      { icon: 'devicon-nodejs-plain',          label: 'Node.js' },
      { icon: 'devicon-python-plain',          label: 'Python' },
      { icon: 'devicon-express-original',      label: 'Express' },
      { icon: 'devicon-mongodb-plain',         label: 'MongoDB' },
      { icon: 'devicon-postgresql-plain',      label: 'PostgreSQL' },
      { icon: 'devicon-fastapi-plain',         label: 'REST APIs' },
    ],
  },
  {
    id: 'skillTools',
    comment: '// Tools & DevOps',
    items: [
      { icon: 'devicon-git-plain',                        label: 'Git' },
      { icon: 'devicon-docker-plain',                     label: 'Docker' },
      { icon: 'devicon-amazonwebservices-plain-wordmark', label: 'AWS' },
      { icon: 'devicon-linux-plain',                      label: 'Linux' },
      { icon: 'devicon-github-original',                  label: 'CI/CD' },
      { icon: 'devicon-figma-plain',                      label: 'Figma' },
    ],
  },
]

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Tech <span className="accent">Stack</span>
          </h2>
          <div className="section-line" />
        </div>

        <div className="skills-grid">
          {stacks.map(card => (
            <div className="skill-card" key={card.id} id={card.id}>
              <span className="card-comment">{card.comment}</span>
              <div className="skill-items">
                {card.items.map(item => (
                  <div className="skill-item" key={item.label}>
                    <i className={`${item.icon} skill-icon`} />
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
