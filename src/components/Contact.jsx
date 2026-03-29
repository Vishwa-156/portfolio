import { useState } from 'react'

export default function Contact() {
  const [form,    setForm]    = useState({ name: '', email: '', message: '' })
  const [success, setSuccess] = useState(false)

  const handleChange = e =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    setSuccess(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSuccess(false), 3500)
  }

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Get In <span className="accent">Touch</span>
          </h2>
          <div className="section-line" />
        </div>

        <div className="contact-wrapper">
          {/* Info */}
          <div className="contact-info">
            <p className="contact-intro">
              I'm currently open to new opportunities. Whether you have a question, a project
              idea, or just want to say hello — my inbox is always open!
            </p>
            <div className="contact-items">
              <div className="contact-item">
                <span className="contact-item-icon"><i className="fa-regular fa-envelope" /></span>
                <span>john.doe@example.com</span>
              </div>
              <div className="contact-item">
                <span className="contact-item-icon"><i className="fa-solid fa-location-dot" /></span>
                <span>Mumbai, India</span>
              </div>
              <div className="contact-item">
                <span className="contact-item-icon"><i className="fa-solid fa-briefcase" /></span>
                <span>Open to Remote &amp; Hybrid roles</span>
              </div>
            </div>
          </div>

          {/* Form */}
          <form className="contact-form" id="contactForm" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="contactName">Name</label>
              <input
                type="text" id="contactName" name="name"
                placeholder="Your name" required
                value={form.name} onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="contactEmail">Email</label>
              <input
                type="email" id="contactEmail" name="email"
                placeholder="your@email.com" required
                value={form.email} onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="contactMessage">Message</label>
              <textarea
                id="contactMessage" name="message" rows={5}
                placeholder="Tell me about your project..." required
                value={form.message} onChange={handleChange}
              />
            </div>

            <button
              type="submit"
              id="sendMsgBtn"
              className="btn btn-primary"
              style={success ? { background: '#10b981' } : {}}
            >
              {success
                ? <><i className="fa-solid fa-check" /> Message Sent!</>
                : <><i className="fa-solid fa-paper-plane" /> Send Message</>
              }
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
