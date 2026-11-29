import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, Download } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../ui/Icons'
import styles from './Navbar.module.css'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Skills', path: '/skills' },
  { label: 'Experience', path: '/experience' },
  { label: 'Projects', path: '/projects' },
  { label: 'Certifications', path: '/certifications' },
  { label: 'Achievements', path: '/achievements' },
  { label: 'Education', path: '/education' },
  { label: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [location.pathname])

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`} role="banner">
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.logo} aria-label="Pavan - Home">
          <span className={styles.logoText}>PAVAN</span>
          <span className={styles.logoDot}>.DEV</span>
        </Link>

        <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`} role="navigation" aria-label="Main navigation">
          {navLinks.map(link => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
              end={link.path === '/'}
              aria-current={location.pathname === link.path ? 'page' : undefined}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.actions}>
          <a href="https://github.com/pokalapavan2004" target="_blank" rel="noopener noreferrer"
             className={styles.iconBtn} aria-label="GitHub Profile">
            <GithubIcon size={18} />
          </a>
          <a href="https://www.linkedin.com/in/pavan-pokala-180154306/" target="_blank" rel="noopener noreferrer"
             className={styles.iconBtn} aria-label="LinkedIn Profile">
            <LinkedinIcon size={18} />
          </a>
          <a href="/resume.pdf" download="Pokala_Pavan_Resume.pdf" className={`btn btn-primary ${styles.resumeBtn}`} aria-label="Download Resume">
            <Download size={14} /> Resume
          </a>
          <button className={styles.menuBtn} onClick={() => setMenuOpen(!menuOpen)}
                  aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className={styles.mobileMenu} role="navigation" aria-label="Mobile navigation">
          {navLinks.map(link => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) => `${styles.mobileLink} ${isActive ? styles.active : ''}`}
              end={link.path === '/'}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
          <div className={styles.mobileSocial}>
            <a href="https://github.com/pokalapavan2004" target="_blank" rel="noopener noreferrer"
               className={styles.iconBtn} aria-label="GitHub"><GithubIcon size={18} /></a>
            <a href="https://www.linkedin.com/in/pavan-pokala-180154306/" target="_blank" rel="noopener noreferrer"
               className={styles.iconBtn} aria-label="LinkedIn"><LinkedinIcon size={18} /></a>
            <a href="/resume.pdf" download="Pokala_Pavan_Resume.pdf" className="btn btn-primary">
              <Download size={14} /> Resume
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
