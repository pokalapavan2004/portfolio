import { useState } from 'react'
import { Mail, Phone, MapPin, Send, ExternalLink, CheckCircle, AlertCircle, Loader } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../components/ui/Icons'
import styles from './Contact.module.css'

// ← Paste your Web3Forms access key here (get it free at web3forms.com)
const WEB3FORMS_KEY = '30bf76ce-40fd-4415-a668-0899693794cd'

export default function Contact() {
  const [form, setForm]       = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus]   = useState('idle') // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('')

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('loading')
    setErrorMsg('')

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name:    form.name,
          email:   form.email,
          subject: form.subject || 'Portfolio Contact',
          message: form.message,
          // Optional: customize the email you receive
          from_name: 'Portfolio Contact Form',
        }),
      })

      const data = await res.json()

      if (data.success) {
        setStatus('success')
        setForm({ name: '', email: '', subject: '', message: '' })
      } else {
        setStatus('error')
        setErrorMsg(data.message || 'Something went wrong. Please try again.')
      }
    } catch {
      setStatus('error')
      setErrorMsg('Network error. Please check your connection and try again.')
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.orb}/>
        <div className="container">
          <span className="section-tag">Contact</span>
          <h1 className="section-title">Let's build something<br/><span style={{color:'var(--v-light)'}}>remarkable.</span></h1>
          <p className="section-subtitle">Open to full-stack internships, collaborations, and new opportunities. Reach out through any channel.</p>
        </div>
      </div>

      <div className="container">
        <div className={styles.grid}>

          {/* LEFT INFO */}
          <div className={styles.infoCol}>
            <h2 className={styles.infoTitle}>Get in touch</h2>
            <div className={styles.contactCards}>
              <a href="mailto:23JR1A12G8@gmail.com" className={styles.contactCard}>
                <div className={styles.cIcon}><Mail size={18}/></div>
                <div><p className={styles.cLabel}>Email</p><p className={styles.cVal}>23JR1A12G8@gmail.com</p></div>
              </a>
              <a href="tel:+918790311976" className={styles.contactCard}>
                <div className={styles.cIcon}><Phone size={18}/></div>
                <div><p className={styles.cLabel}>Phone</p><p className={styles.cVal}>+91-8790311976</p></div>
              </a>
              <div className={styles.contactCard} style={{cursor:'default'}}>
                <div className={styles.cIcon}><MapPin size={18}/></div>
                <div><p className={styles.cLabel}>Location</p><p className={styles.cVal}>Guntur, Andhra Pradesh, India</p></div>
              </div>
            </div>

            <div className={styles.socialSection}>
              <p className={styles.socialLabel}>Connect online</p>
              <div className={styles.socialBtns}>
                <a href="https://github.com/pokalapavan2004" target="_blank" rel="noopener noreferrer"
                   className={styles.socialBtn} id="contact-github">
                  <GithubIcon size={16}/><span>GitHub</span><ExternalLink size={12}/>
                </a>
                <a href="https://www.linkedin.com/in/pavan-pokala-180154306/" target="_blank" rel="noopener noreferrer"
                   className={styles.socialBtn} id="contact-linkedin">
                  <LinkedinIcon size={16}/><span>LinkedIn</span><ExternalLink size={12}/>
                </a>
              </div>
            </div>

            <div className={styles.statusCard}>
              <span className={styles.statusDot}/>
              <div>
                <p className={styles.statusTitle}>Available for opportunities</p>
                <p className={styles.statusDesc}>Open to full-stack internship roles starting immediately.</p>
              </div>
            </div>
          </div>

          {/* RIGHT FORM */}
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <h2 className={styles.formTitle}>Send a message</h2>
            <p className={styles.formNote}>Fill in the form and I'll get back to you within 24 hours.</p>

            {/* Success banner */}
            {status === 'success' && (
              <div className={styles.successBanner}>
                <CheckCircle size={18}/>
                <span>Message sent! I'll get back to you soon.</span>
              </div>
            )}

            {/* Error banner */}
            {status === 'error' && (
              <div className={styles.errorBanner}>
                <AlertCircle size={18}/>
                <span>{errorMsg}</span>
              </div>
            )}

            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="name" className={styles.label}>Name *</label>
                <input id="name" name="name" type="text" required
                       placeholder="Your full name"
                       className={styles.input}
                       value={form.name} onChange={handleChange}
                       disabled={status === 'loading'}/>
              </div>
              <div className={styles.field}>
                <label htmlFor="email" className={styles.label}>Email *</label>
                <input id="email" name="email" type="email" required
                       placeholder="your@email.com"
                       className={styles.input}
                       value={form.email} onChange={handleChange}
                       disabled={status === 'loading'}/>
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="subject" className={styles.label}>Subject</label>
              <input id="subject" name="subject" type="text"
                     placeholder="e.g. Internship Opportunity"
                     className={styles.input}
                     value={form.subject} onChange={handleChange}
                     disabled={status === 'loading'}/>
            </div>

            <div className={styles.field}>
              <label htmlFor="message" className={styles.label}>Message *</label>
              <textarea id="message" name="message" required rows={6}
                        placeholder="Tell me about the opportunity or project..."
                        className={styles.textarea}
                        value={form.message} onChange={handleChange}
                        disabled={status === 'loading'}/>
            </div>

            <button
              type="submit"
              className={`btn btn-primary ${styles.sendBtn}`}
              id="contact-submit"
              disabled={status === 'loading'}
            >
              {status === 'loading'
                ? <><Loader size={15} className={styles.spinner}/> Sending…</>
                : <><Send size={15}/> Send Message</>
              }
            </button>
          </form>

        </div>
      </div>
    </div>
  )
}
