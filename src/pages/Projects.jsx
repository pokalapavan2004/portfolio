import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { GithubIcon } from '../components/ui/Icons'
import { projects } from '../data/projects'
import styles from './Projects.module.css'

const filters = ['All', 'Full Stack', 'Backend', 'AI', 'Real-Time']

export default function Projects() {
  const [active, setActive] = useState('All')

  const filtered = active === 'All'
    ? projects
    : projects.filter(p => p.category.includes(active))

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.orb}/>
        <div className="container">
          <span className="section-tag">Portfolio</span>
          <h1 className="section-title">What I've Built</h1>
          <p className="section-subtitle">Full-stack applications, real-time systems, and AI-powered tools — each solving a real problem.</p>
        </div>
      </div>

      <div className="container">
        <div className={styles.filterRow} role="group">
          {filters.map(f => (
            <button key={f}
              className={`${styles.filterBtn} ${active === f ? styles.filterActive : ''}`}
              onClick={() => setActive(f)} aria-pressed={active === f}>
              {f}
            </button>
          ))}
          <span className={styles.count}>{filtered.length} project{filtered.length !== 1 ? 's' : ''}</span>
        </div>

        <div className={styles.grid}>
          {filtered.map(p => (
            <article key={p.id} className={`${styles.card} ${p.featured ? styles.featured : ''}`}>
              {p.featured && <div className={styles.featBadge}>⭐ Featured</div>}
              {p.achievement && <div className={styles.achBadge}>🏆 {p.achievement}</div>}

              <div className={styles.cardTop}>
                {p.category.map(c => <span key={c} className={styles.cat}>{c}</span>)}
              </div>

              <h2 className={styles.title}>{p.title}</h2>
              <p className={styles.desc}>{p.shortDescription}</p>

              <div className={styles.features}>
                {p.features.slice(0,3).map((f,i) => (
                  <div key={i} className={styles.feat}>
                    <span className={styles.featDot}/>
                    <span>{f}</span>
                  </div>
                ))}
              </div>

              <div className={styles.tech}>
                {Object.values(p.technologies).flat().slice(0,5).map(t => (
                  <span key={t} className="tag">{t}</span>
                ))}
                {Object.values(p.technologies).flat().length > 5 && (
                  <span className="tag">+{Object.values(p.technologies).flat().length - 5}</span>
                )}
              </div>

              <div className={styles.actions}>
                <Link to={`/projects/${p.slug}`} className="btn btn-primary" style={{flex:1,justifyContent:'center'}}>
                  Case Study <ArrowRight size={14}/>
                </Link>
                <a href={p.githubUrl} target="_blank" rel="noopener noreferrer"
                   className={styles.iconBtn} aria-label="GitHub"><GithubIcon size={16}/></a>
                {p.liveUrl && (
                  <a href={p.liveUrl} target="_blank" rel="noopener noreferrer"
                     className={`${styles.iconBtn} ${styles.liveBtn}`} aria-label="Live"><ExternalLink size={16}/></a>
                )}
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className={styles.empty}>
            <p>No projects match this filter.</p>
            <button className="btn btn-outline" onClick={() => setActive('All')}>Clear Filter</button>
          </div>
        )}
      </div>
    </div>
  )
}
