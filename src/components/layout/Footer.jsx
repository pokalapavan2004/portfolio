import { Link } from 'react-router-dom'
import { Mail, ArrowUp } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../ui/Icons'
import styles from './Footer.module.css'

const footerLinks = [
  { label: 'About', path: '/about' },
  { label: 'Skills', path: '/skills' },
  { label: 'Experience', path: '/experience' },
  { label: 'Projects', path: '/projects' },
  { label: 'Certifications', path: '/certifications' },
  { label: 'Achievements', path: '/achievements' },
  { label: 'Education', path: '/education' },
  { label: 'Contact', path: '/contact' },
]

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={`container ${styles.inner}`}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <span>PAVAN</span><span className={styles.dot}>.DEV</span>
            </div>
            <p className={styles.tagline}>Full-Stack Developer | Cloud Operations Engineer</p>
            <p className={styles.desc}>Building scalable full-stack applications, resilient cloud infrastructure, and automated systems.</p>
          </div>
          <div className={styles.linksGrid}>
            {footerLinks.map(l => (
              <Link key={l.path} to={l.path} className={styles.footerLink}>{l.label}</Link>
            ))}
          </div>
          <div className={styles.connect}>
            <p className={styles.connectTitle}>Connect</p>
            <div className={styles.socialRow}>
              <a href="https://github.com/pokalapavan2004" target="_blank" rel="noopener noreferrer"
                 className={styles.socialBtn} aria-label="GitHub">
                <GithubIcon size={18} />
              </a>
              <a href="https://www.linkedin.com/in/pavan-pokala-180154306/" target="_blank" rel="noopener noreferrer"
                 className={styles.socialBtn} aria-label="LinkedIn">
                <LinkedinIcon size={18} />
              </a>
              <a href="mailto:23JR1A12G8@gmail.com" className={styles.socialBtn} aria-label="Email">
                <Mail size={18} />
              </a>
            </div>
            <a href="mailto:23JR1A12G8@gmail.com" className={styles.email}>23JR1A12G8@gmail.com</a>
          </div>
        </div>
        <div className={styles.bottom}>
          <p className={styles.copy}>© 2026 Pokala Pavan. All rights reserved.</p>
          <button className={styles.toTop} onClick={scrollTop} aria-label="Back to top">
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  )
}
