const educationData = [
  {
    id: 'edu1',
    icon: 'fa-solid fa-graduation-cap',
    status: 'Present',
    statusColor: '#34d399',
    degree: 'Bachelor of Technology',
    school: 'Swaminarayan University',
    location: 'Kalol, Gujarat',
    year: '2025 — 2029',
    detail:
      'Currently pursuing detailed studies in Computer Science and Engineering, focusing on advanced software development and system architecture.',
    badges: ['Current Student', 'Computer Science', 'Software Engineering'],
    accentColor: 'var(--accent)',
    gradientFrom: 'rgba(56,189,248,0.12)',
    gradientTo: 'rgba(129,140,248,0.06)',
  },
  {
    id: 'edu2',
    icon: 'fa-solid fa-school',
    status: 'Completed 2025',
    statusColor: '#818cf8',
    degree: 'Higher Secondary Education',
    school: 'H B Kapadia New High School',
    location: 'Ahmedabad, Gujarat',
    year: '2023 — 2025',
    detail:
      'Completed schooling with a strong foundation in core subjects, building the path towards an engineering career.',
    badges: ['Schooling', 'Science Stream', 'Mathematics'],
    accentColor: 'var(--accent2)',
    gradientFrom: 'rgba(129,140,248,0.12)',
    gradientTo: 'rgba(56,189,248,0.06)',
  },
]

export default function Education() {
  return (
    <section className="section edu-section" id="education">
      <div className="container">

        {/* Header */}
        <div className="section-header edu-header">
          <h2 className="section-title">Education</h2>
          <div className="section-line" />
          <p className="edu-subtitle">
            My academic journey and the foundation of knowledge that drives my professional work.
          </p>
        </div>

        {/* Timeline */}
        <div className="timeline">
          {educationData.map((item) => (
            <div className="timeline-item" key={item.id} id={item.id}>
              <div
                className="timeline-dot"
                style={{ background: item.accentColor, boxShadow: `0 0 18px ${item.accentColor}` }}
              />

              <div className="edu-card">

                {/* Status badge */}
                <span className="edu-status-badge" style={{ color: item.statusColor, borderColor: `${item.statusColor}44`, background: `${item.statusColor}12` }}>
                  <span className="edu-status-dot" style={{ background: item.statusColor }} />
                  {item.status}
                </span>

                {/* Card body */}
                <div className="edu-card-body">
                  <div className="edu-icon-wrap" style={{ background: item.gradientFrom, borderColor: `${item.statusColor}44` }}>
                    <i className={`${item.icon} edu-icon`} style={{ color: item.accentColor }} />
                  </div>

                  <div className="edu-info">
                    <div className="edu-top-row">
                      <div>
                        <h3 className="edu-degree">{item.degree}</h3>
                        <p className="edu-school">{item.school}</p>
                        <p className="edu-location">
                          <i className="fa-solid fa-location-dot" /> {item.location}
                        </p>
                      </div>
                      <span className="edu-year">{item.year}</span>
                    </div>

                    <p className="edu-detail">{item.detail}</p>

                    <div className="edu-badges">
                      {item.badges.map((b) => (
                        <span
                          key={b}
                          className="edu-badge"
                          style={{ color: item.accentColor, borderColor: `${item.accentColor}30`, background: `${item.accentColor}0e` }}
                        >
                          {b}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
