import { useState } from 'react'

const ALL_CERTS = [
  {
    id: 'cert-sololearn',
    platform: 'Sololearn',
    platformColor: '#1CCF6E',
    icon: 'fa-solid fa-code',
    title: 'Introduction to C',
    desc: 'Demonstrated theoretical and practical understanding of the C programming language through course-based certification.',
    date: 'Dec 19, 2025',
    certId: 'CC-ENDOFMGD',
    image: '/certs/sololearn.png',
    link: '#',
  },
  {
    id: 'cert-outskill',
    platform: 'Outskill',
    platformColor: '#C8FF00',
    icon: 'fa-solid fa-brain',
    title: 'Generative AI Mastermind',
    desc: 'Successfully completed the Generative AI Mastermind program covering modern AI tools, prompt engineering, and practical applications.',
    date: '2025',
    certId: null,
    image: '/certs/outskill.png',
    link: '#',
  },
  {
    id: 'cert-hackerrank',
    platform: 'HackerRank',
    platformColor: '#2EC866',
    icon: 'fa-brands fa-hackerrank',
    title: 'CSS (Basic)',
    desc: 'Passed the HackerRank CSS skill certification test, demonstrating proficiency in core CSS concepts and styling techniques.',
    date: 'Dec 20, 2025',
    certId: 'OF7FA1D3C96E',
    image: '/certs/hackerrank.png',
    link: '#',
  },
  {
    id: 'cert-ghcopilot',
    platform: 'Microsoft × Simplilearn',
    platformColor: '#00A4EF',
    icon: 'fa-brands fa-microsoft',
    title: 'GitHub Copilot Fundamentals',
    desc: 'Completed the Microsoft-powered GitHub Copilot Fundamentals course, demonstrating proficiency in AI-assisted development.',
    date: 'Dec 20, 2025',
    certId: '9614248',
    image: '/certs/github_copilot.png',
    link: '#',
  },
  {
    id: 'cert-cybersec',
    platform: 'Simplilearn SkillUP',
    platformColor: '#F4A900',
    icon: 'fa-solid fa-shield-halved',
    title: 'Introduction to Cyber Security',
    desc: 'Completed the Simplilearn Cyber Security fundamentals course, covering threat landscapes, network security, and risk management.',
    date: 'Jul 1, 2025',
    certId: '8552479',
    image: '/certs/cybersec.png',
    link: '#',
  },
]

/* ─── Modal ───────────────────────────────────────────────── */
function CertModal({ cert, onClose }) {
  if (!cert) return null
  return (
    <div className="cert-modal-overlay" onClick={onClose}>
      <div className="cert-modal-box" onClick={e => e.stopPropagation()}>
        <button className="cert-modal-close" onClick={onClose} aria-label="Close">
          <i className="fa-solid fa-xmark" />
        </button>
        <div className="cert-modal-header">
          <span
            className="cert-platform-label"
            style={{ color: cert.platformColor, background: `${cert.platformColor}14`, borderColor: `${cert.platformColor}30` }}
          >
            <i className={cert.icon} style={{ color: cert.platformColor }} /> {cert.platform}
          </span>
          <h3 className="cert-modal-title">{cert.title}</h3>
        </div>
        <div className="cert-modal-img-wrap">
          <img src={cert.image} alt={cert.title} className="cert-modal-img" />
        </div>
        <div className="cert-modal-footer">
          {cert.date && <span className="cert-date"><i className="fa-regular fa-calendar-check" /> {cert.date}</span>}
          {cert.certId && <span className="cert-id"><i className="fa-solid fa-fingerprint" /> {cert.certId}</span>}
          <a href={cert.link} className="btn-cert cert-modal-btn" target="_blank" rel="noopener noreferrer">
            <i className="fa-solid fa-arrow-up-right-from-square" /> Open Certificate
          </a>
        </div>
      </div>
    </div>
  )
}

/* ─── Card ────────────────────────────────────────────────── */
function CertCard({ cert, hidden, visible, onPreview }) {
  const [imgError, setImgError] = useState(false)

  let extraClass = ''
  if (hidden && !visible) extraClass = 'cert-hidden'
  if (hidden && visible) extraClass = 'cert-visible'

  return (
    <div id={cert.id} className={`cert-card ${extraClass}`}>

      {/* Certificate Image Preview */}
      <div className="cert-preview-wrap" onClick={() => onPreview(cert)} title="Click to preview">
        {!imgError ? (
          <img
            src={cert.image}
            alt={cert.title}
            className="cert-preview-img"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="cert-preview-fallback" style={{ borderColor: `${cert.platformColor}30` }}>
            <i className={`${cert.icon} cert-preview-icon`} style={{ color: cert.platformColor }} />
            <span style={{ color: cert.platformColor }}>Certificate Preview</span>
          </div>
        )}
        <div className="cert-preview-overlay">
          <i className="fa-solid fa-up-right-and-down-left-from-center" />
          <span>Preview</span>
        </div>
      </div>

      {/* Platform + Icon */}
      <div className="cert-platform-row">
        <div
          className="cert-icon-wrap"
          style={{ background: `${cert.platformColor}14`, borderColor: `${cert.platformColor}30` }}
        >
          <i className={`${cert.icon} cert-icon`} style={{ color: cert.platformColor }} />
        </div>
        <span
          className="cert-platform-label"
          style={{ color: cert.platformColor, background: `${cert.platformColor}10`, borderColor: `${cert.platformColor}28` }}
        >
          {cert.platform}
        </span>
      </div>

      {/* Title & Desc */}
      <h3 className="cert-title">{cert.title}</h3>
      <p className="cert-desc">{cert.desc}</p>

      {/* Footer */}
      <div className="cert-footer">
        <div className="cert-meta">
          <span className="cert-date"><i className="fa-regular fa-calendar-check" /> {cert.date}</span>
          {cert.certId && <span className="cert-id"><i className="fa-solid fa-fingerprint" /> {cert.certId}</span>}
        </div>
        <a href={cert.link} className="btn-cert" target="_blank" rel="noopener noreferrer">
          <i className="fa-solid fa-arrow-up-right-from-square" /> View
        </a>
      </div>
    </div>
  )
}

/* ─── Section ─────────────────────────────────────────────── */
export default function Certificates() {
  const [expanded,  setExpanded]  = useState(false)
  const [previewCert, setPreviewCert] = useState(null)

  const VISIBLE_COUNT = 3
  const visible = ALL_CERTS.slice(0, VISIBLE_COUNT)
  const hidden  = ALL_CERTS.slice(VISIBLE_COUNT)
  const hasMore = hidden.length > 0

  return (
    <section className="section" id="certificates">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Certificates</h2>
          <div className="section-line" />
        </div>

        <div className="certs-grid" id="certsGrid">
          {visible.map(cert => (
            <CertCard key={cert.id} cert={cert} hidden={false} visible={true} onPreview={setPreviewCert} />
          ))}
          {hidden.map(cert => (
            <CertCard key={cert.id} cert={cert} hidden={true} visible={expanded} onPreview={setPreviewCert} />
          ))}
        </div>

        {hasMore && (
          <div className="certs-action">
            <button
              className={`btn-view-more${expanded ? ' expanded' : ''}`}
              id="viewMoreBtn"
              onClick={() => setExpanded(e => !e)}
            >
              <i className={`fa-solid fa-chevron-${expanded ? 'up' : 'down'}`} />
              {expanded ? 'Show Less' : `View More Certificates (${hidden.length})`}
            </button>
          </div>
        )}
      </div>

      {/* Modal */}
      <CertModal cert={previewCert} onClose={() => setPreviewCert(null)} />
    </section>
  )
}
