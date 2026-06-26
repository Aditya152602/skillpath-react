import { useState } from 'react'
import Footer from '../components/Footer.jsx'
import './ContactPage.css'

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

function ContactPage() {
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    // Clear that field's error the moment the person starts fixing it
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const validate = () => {
    const nextErrors = {}
    Object.entries(formData).forEach(([key, value]) => {
      if (!value.trim()) {
        nextErrors[key] = 'This field is required.'
      }
    })

    if (formData.email.trim() && !/^\S+@\S+\.\S+$/.test(formData.email.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }

    return nextErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = validate()
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true)
      setFormData(INITIAL_FORM)
    }
  }

  const handleSendAnother = () => {
    setSubmitted(false)
  }

  return (
    <>
      <section className="contact">
        <div className="container contact__inner">
          <div className="contact__copy">
            <span className="eyebrow">Get in touch</span>
            <h1 className="contact__title">Tell us what you're stuck on.</h1>
            <p className="contact__lede">
              Question about a trade, a bug on the app, or a partnership idea — this form reaches a
              real person on the SkillPath team, not a ticket queue.
            </p>

            <ul className="contact__facts">
              <li>
                <span className="contact__facts-label">Response time</span>
                <span>Within 24 hours, most days sooner</span>
              </li>
              <li>
                <span className="contact__facts-label">Based in</span>
                <span>Kanpur, India</span>
              </li>
              <li>
                <span className="contact__facts-label">Email</span>
                <span>hello@skillpath.app</span>
              </li>
            </ul>
          </div>

          <div className="contact__form-card">
            {submitted ? (
              <div className="contact__success" role="status">
                <span className="contact__success-icon">✓</span>
                <h2>Message sent</h2>
                <p>Thanks for reaching out — someone from the team will reply within a day.</p>
                <button type="button" className="btn btn-ghost" onClick={handleSendAnother}>
                  Send another message
                </button>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit} noValidate>
                <div className="contact__field">
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Aditya Sharma"
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && <span className="contact__error">{errors.name}</span>}
                </div>

                <div className="contact__field">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && <span className="contact__error">{errors.email}</span>}
                </div>

                <div className="contact__field">
                  <label htmlFor="subject">Subject</label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Question about a trade"
                    aria-invalid={Boolean(errors.subject)}
                  />
                  {errors.subject && <span className="contact__error">{errors.subject}</span>}
                </div>

                <div className="contact__field">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us what's going on..."
                    aria-invalid={Boolean(errors.message)}
                  />
                  {errors.message && <span className="contact__error">{errors.message}</span>}
                </div>

                <button type="submit" className="btn btn-primary btn-block">
                  Send message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default ContactPage
