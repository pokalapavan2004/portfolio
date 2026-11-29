import { useParams, Link } from 'react-router-dom'
import { useEffect } from 'react'
import { ExternalLink, ArrowLeft, ArrowRight, ChevronLeft } from 'lucide-react'
import { GithubIcon } from '../../components/ui/Icons'
import { getProjectBySlug, getAdjacentProjects } from '../../data/projects'
import styles from './ProjectDetail.module.css'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = getProjectBySlug(slug)
  const { prev, next } = getAdjacentProjects(slug)

  useEffect(() => {
    if (project) document.title = `${project.title} | Pokala Pavan`
  }, [project])

  if (!project) return (
    <div className={styles.notFound}>
      <div className="container">
        <h1>Project Not Found</h1>
        <Link to="/projects" className="btn btn-primary">Back to Projects</Link>
      </div>
    </div>
  )

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.orb}/>
        <div className="container">
          <Link to="/projects" className={styles.backLink}>
            <ChevronLeft size={15}/> All Projects
          </Link>
          <div className={styles.cats}>
            {project.category.map(c => <span key={c} className={styles.cat}>{c}</span>)}
          </div>
          {project.featured   && <div className={styles.featBadge}>⭐ Featured Project</div>}
          {project.achievement && <div className={styles.achBadge}>🏆 {project.achievement}</div>}
          <h1 className={styles.title}>{project.title}</h1>
          <p className={styles.shortDesc}>{project.shortDescription}</p>
          <div className={styles.allTech}>
            {Object.values(project.technologies).flat().map(t => <span key={t} className="tag">{t}</span>)}
          </div>
          <div className={styles.headerBtns}>
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <ExternalLink size={15}/> Live Demo
              </a>
            )}
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <GithubIcon size={15}/> GitHub
            </a>
          </div>
        </div>
      </div>

      <div className="container">
        <div className={styles.content}>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Overview</h2>
            <p className={styles.overviewText}>{project.fullDescription}</p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Key Features</h2>
            <div className={styles.featuresGrid}>
              {project.features.map((f,i) => (
                <div key={i} className={styles.featureCard}>
                  <span className={styles.featureNum}>{String(i+1).padStart(2,'0')}</span>
                  <p>{f}</p>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Technology Stack</h2>
            <div className={styles.stackGrid}>
              {Object.entries(project.technologies).map(([layer, techs]) => (
                <div key={layer} className={styles.stackCard}>
                  <h3 className={styles.stackLayer}>{layer.charAt(0).toUpperCase()+layer.slice(1)}</h3>
                  <div className={styles.stackTechs}>
                    {techs.map(t => <span key={t} className={styles.stackTech}>{t}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {project.challenges && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Implementation Highlights</h2>
              <div className={styles.challengesList}>
                {project.challenges.map((c,i) => (
                  <div key={i} className={styles.challengeItem}>
                    <div className={styles.challengeNum}>{i+1}</div>
                    <p>{c}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Links</h2>
            <div className={styles.linksRow}>
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={styles.linkCard}>
                <GithubIcon size={22}/>
                <div><p className={styles.linkTitle}>GitHub Repository</p><p className={styles.linkUrl}>{project.githubUrl}</p></div>
                <ExternalLink size={14}/>
              </a>
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={`${styles.linkCard} ${styles.liveCard}`}>
                  <ExternalLink size={22}/>
                  <div><p className={styles.linkTitle}>Live Demo</p><p className={styles.linkUrl}>{project.liveUrl}</p></div>
                  <ExternalLink size={14}/>
                </a>
              )}
            </div>
          </section>
        </div>

        <nav className={styles.navRow}>
          {prev ? (
            <Link to={`/projects/${prev.slug}`} className={styles.navCard}>
              <ArrowLeft size={15}/>
              <div><span className={styles.navLabel}>Previous</span><span className={styles.navTitle}>{prev.title}</span></div>
            </Link>
          ) : <div/>}
          <Link to="/projects" className="btn btn-ghost">All Projects</Link>
          {next ? (
            <Link to={`/projects/${next.slug}`} className={`${styles.navCard} ${styles.navRight}`}>
              <div><span className={styles.navLabel}>Next</span><span className={styles.navTitle}>{next.title}</span></div>
              <ArrowRight size={15}/>
            </Link>
          ) : <div/>}
        </nav>
      </div>
    </div>
  )
}
