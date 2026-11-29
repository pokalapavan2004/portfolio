import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Mail, ArrowRight, Download, ExternalLink, MapPin, BookOpen } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../components/ui/Icons'
import { projects } from '../data/projects'
import styles from './Home.module.css'

const stats = [
  { num: '5+',   label: 'Projects' },
  { num: '2x',   label: 'AWS Certified' },
  { num: '8.26', label: 'CGPA' },
  { num: '3',    label: 'Internships' },
]

const techStack = [
  'AWS Cloud Ops', 'AWS EC2 / S3', 'Docker', 'React.js',
  'Node.js', 'MongoDB', 'PostgreSQL', 'CloudWatch & IAM', 'Flask',
]

export default function Home() {
  const featured = projects.find(p => p.featured)
  const recent = projects.slice(0, 3)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className={styles.page}>

      <div className={styles.layout}>

        {/* ===== LEFT PANEL (sticky) ===== */}
        <aside className={`${styles.leftPanel} ${scrolled ? styles.leftScrolled : ''}`}>
          {/* Photo */}
          <div className={styles.photoWrap}>
            <div className={styles.photoInner}>
              <img
                src="/profile.jpg"
                alt="Pokala Pavan"
                className={styles.avatarPhoto}
              />
              <div className={styles.avatarRing} />
            </div>
          </div>

          {/* Identity */}
          <div className={styles.identity}>
            <h1 className={styles.name}>Pokala Pavan</h1>
            <p className={styles.titleBadge}>Full-Stack Developer · Cloud Operations Engineer</p>
          </div>

          {/* Intro — full when at top, collapses on scroll */}
          <div className={styles.introWrap}>
            <p className={styles.introFull}>
              4th-year B.Tech CS student building scalable full-stack apps,
              cloud infrastructure, and high-availability systems — Certified in AWS Cloud Operations Engineering.
            </p>
            <p className={styles.introCompact}>
              <MapPin size={11} /> Guntur, AP &nbsp;·&nbsp; <BookOpen size={11} /> KKR &amp; KSR &nbsp;·&nbsp; AWS Cloud Ops
            </p>
          </div>

          {/* Meta always visible */}
          <div className={styles.metaRow}>
            <span className={styles.metaItem}><MapPin size={12} /> Guntur, Andhra Pradesh</span>
            <span className={styles.metaItem}><BookOpen size={12} /> 4th Year B.Tech CS</span>
          </div>

          {/* Socials */}
          <div className={styles.socials}>
            <a href="https://github.com/pokalapavan2004" target="_blank" rel="noopener noreferrer"
               className={styles.socialBtn} aria-label="GitHub">
              <GithubIcon size={15} /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/pavan-pokala-180154306/" target="_blank" rel="noopener noreferrer"
               className={styles.socialBtn} aria-label="LinkedIn">
              <LinkedinIcon size={15} /> LinkedIn
            </a>
            <a href="mailto:23JR1A12G8@gmail.com" className={styles.socialBtn} aria-label="Email">
              <Mail size={15} /> Email
            </a>
          </div>

          {/* CTA buttons */}
          <div className={styles.leftCta}>
            <Link to="/projects" className={styles.btnPrimary}>
              View Projects <ArrowRight size={14} />
            </Link>
            <a href="/resume.pdf" download="Pokala_Pavan_Resume.pdf" className={styles.btnOutline}>
              <Download size={14} /> Resume
            </a>
          </div>

          {/* Status pill */}
          <div className={styles.statusPill}>
            <span className={styles.statusDot} />
            Open to internships &amp; opportunities
          </div>
        </aside>

        {/* ===== RIGHT PANEL (scrollable) ===== */}
        <main className={styles.rightPanel}>

          {/* ── Stats row ── */}
          <section className={styles.statsRow} aria-label="Quick stats">
            {stats.map(s => (
              <div key={s.label} className={styles.statBox}>
                <span className={styles.statNum}>{s.num}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </section>

          {/* ── Tech stack chips ── */}
          <section className={styles.stackRow} aria-label="Technologies">
            <p className={styles.stackLabel}>Tech Stack</p>
            <div className={styles.stackChips}>
              {techStack.map(t => (
                <span key={t} className={styles.chip}>{t}</span>
              ))}
            </div>
          </section>

          {/* ── About card ── */}
          <section className={styles.card} aria-label="About">
            <p className={styles.cardEyebrow}>About</p>
            <h2 className={styles.cardTitle}>Engineering ideas into products</h2>
            <p className={styles.cardBody}>
              I've shipped 5 full-stack applications — from a multi-role recruitment portal deployed live on Render,
              to a real-time WebSocket industrial monitor and an AI nutrition meal generator that won
              <strong> 3rd place at Gen AI Hackathon 2025</strong>.
            </p>
            <p className={styles.cardBody}>
              Interned at <strong>Flipkart GRID 6.0</strong> (6 months, stipend-based) and{' '}
              <strong>Octanet Services Pvt. Ltd.</strong> Certified in AWS Cloud Practitioner and Cloud Operations Engineering.
            </p>
            <Link to="/about" className={styles.cardLink}>
              Full story <ArrowRight size={13} />
            </Link>
          </section>

          {/* ── AWS Cloud Operations & Services Showcase ── */}
          <section className={`${styles.card} ${styles.cloudCard}`} aria-label="AWS Cloud Operations & Services">
            <div className={styles.cloudBadge}>
              <span className={styles.cloudDot} /> AWS Cloud Operations Engineering
            </div>
            <h2 className={styles.cardTitle}>Cloud Operations &amp; Infrastructure Services</h2>
            <p className={styles.cardBody}>
              Trained and certified in AWS Cloud Operations. Proficient in automating deployments, provisioning reliable cloud architecture, implementing least-privilege security, and maintaining continuous observability.
            </p>

            <div className={styles.cloudServicesGrid}>
              <div className={styles.cloudServiceItem}>
                <span className={styles.cloudServiceIcon}>⚡</span>
                <div>
                  <h4 className={styles.cloudServiceTitle}>Compute &amp; Provisioning</h4>
                  <p className={styles.cloudServiceDesc}>AWS EC2 instances, AMI creation, Auto Scaling groups, Lambda serverless, and Docker containerization.</p>
                </div>
              </div>
              <div className={styles.cloudServiceItem}>
                <span className={styles.cloudServiceIcon}>🗄️</span>
                <div>
                  <h4 className={styles.cloudServiceTitle}>Storage &amp; Data Operations</h4>
                  <p className={styles.cloudServiceDesc}>Amazon S3 bucket policies, lifecycle management, static asset delivery, and database operations (RDS, MongoDB Atlas).</p>
                </div>
              </div>
              <div className={styles.cloudServiceItem}>
                <span className={styles.cloudServiceIcon}>🛡️</span>
                <div>
                  <h4 className={styles.cloudServiceTitle}>IAM &amp; Cloud Security</h4>
                  <p className={styles.cloudServiceDesc}>AWS IAM users, roles, least-privilege policies, VPC security groups, and encryption compliance.</p>
                </div>
              </div>
              <div className={styles.cloudServiceItem}>
                <span className={styles.cloudServiceIcon}>📈</span>
                <div>
                  <h4 className={styles.cloudServiceTitle}>Monitoring &amp; Observability</h4>
                  <p className={styles.cloudServiceDesc}>Amazon CloudWatch metrics, alarms, logs dashboarding, system health checks, and performance troubleshooting.</p>
                </div>
              </div>
            </div>

            <div className={styles.cloudFooter}>
              <span className={styles.cloudCertBadge}>
                📜 Official Credentials: AWS Cloud Operations &amp; AWS Cloud Practitioner
              </span>
              <Link to="/certifications" className={styles.cardLink}>
                View Credentials <ArrowRight size={13} />
              </Link>
            </div>
          </section>

          {/* ── Featured project card ── */}
          {featured && (
            <section className={`${styles.card} ${styles.featuredCard}`} aria-label="Featured project">
              <p className={styles.cardEyebrow}>⚡ Featured — Live in Production</p>
              <h2 className={styles.cardTitle}>{featured.title}</h2>
              <p className={styles.cardBody}>{featured.fullDescription}</p>

              <div className={styles.techChips}>
                {Object.values(featured.technologies).flat().slice(0, 6).map(t => (
                  <span key={t} className={styles.chip}>{t}</span>
                ))}
              </div>

              {/* Feature highlights */}
              <div className={styles.featureGrid}>
                {featured.features.slice(0, 4).map((f, i) => (
                  <div key={i} className={styles.featureItem}>
                    <span className={styles.featureNum}>0{i + 1}</span>
                    <span className={styles.featureText}>{f}</span>
                  </div>
                ))}
              </div>

              <div className={styles.cardActions}>
                <Link to={`/projects/${featured.slug}`} className={styles.btnPrimary}>
                  Case Study <ArrowRight size={14} />
                </Link>
                <a href={featured.liveUrl} target="_blank" rel="noopener noreferrer" className={styles.btnOutline}>
                  <ExternalLink size={14} /> Live Demo
                </a>
                <a href={featured.githubUrl} target="_blank" rel="noopener noreferrer" className={styles.btnGhost}>
                  <GithubIcon size={14} /> Source
                </a>
              </div>
            </section>
          )}

          {/* ── Projects grid ── */}
          <section aria-label="Recent projects">
            <div className={styles.sectionHeader}>
              <div>
                <p className={styles.cardEyebrow}>Work</p>
                <h2 className={styles.sectionTitle}>What I've Built</h2>
              </div>
              <Link to="/projects" className={styles.btnGhost}>
                View All <ArrowRight size={13} />
              </Link>
            </div>

            <div className={styles.projectsGrid}>
              {recent.map((p, i) => (
                <article key={p.id} className={`${styles.pCard} ${i === 0 ? styles.pCardWide : ''}`}>
                  <div className={styles.pCardTop}>
                    <div className={styles.pCats}>
                      {p.category.map(c => <span key={c} className={styles.pCat}>{c}</span>)}
                    </div>
                    {p.achievement && <span className={styles.pAward}>🏆</span>}
                  </div>
                  <div className={styles.pCardContent}>
                    <h3 className={styles.pTitle}>{p.title}</h3>
                    <p className={styles.pDesc}>{p.shortDescription}</p>
                  </div>
                  <div className={styles.pTech}>
                    {Object.values(p.technologies).flat().slice(0, 4).map(t => (
                      <span key={t} className={styles.chip}>{t}</span>
                    ))}
                  </div>
                  <div className={styles.pActions}>
                    <Link to={`/projects/${p.slug}`} className={styles.btnPrimary} style={{ flex: 1, justifyContent: 'center' }}>
                      View Project
                    </Link>
                    <a href={p.githubUrl} target="_blank" rel="noopener noreferrer"
                       className={styles.iconBtn} aria-label="GitHub">
                      <GithubIcon size={14} />
                    </a>
                    {p.liveUrl && (
                      <a href={p.liveUrl} target="_blank" rel="noopener noreferrer"
                         className={`${styles.iconBtn} ${styles.iconBtnLive}`} aria-label="Live">
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* ── Achievements ── */}
          <section aria-label="Achievements">
            <div className={styles.sectionHeader}>
              <div>
                <p className={styles.cardEyebrow}>Recognition</p>
                <h2 className={styles.sectionTitle}>Achievements</h2>
              </div>
              <Link to="/achievements" className={styles.btnGhost}>All <ArrowRight size={13} /></Link>
            </div>

            <div className={styles.achieveGrid}>
              <div className={styles.aCard}>
                <div className={styles.aRank}>3<sup>rd</sup></div>
                <div>
                  <p className={styles.aTitle}>Gen AI Hackathon 2025</p>
                  <p className={styles.aDesc}>
                    Built an AI Nutrition Meal Generator using OpenAI API — earned a stipend-based internship opportunity.
                  </p>
                  <div className={styles.stackChips} style={{ marginTop: '10px' }}>
                    {['Python', 'OpenAI API', 'Prompt Engineering'].map(t => (
                      <span key={t} className={styles.chip}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className={styles.aCard}>
                <div className={styles.aRank2}>2<sup>nd</sup></div>
                <div>
                  <p className={styles.aTitle}>E-Quest · E-Cell Club 2024</p>
                  <p className={styles.aDesc}>
                    Presented an innovative business model and product concept at the E-Cell entrepreneurship competition.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ── CTA card ── */}
          <section className={styles.ctaCard} aria-label="Contact CTA">
            <div className={styles.ctaGlow} />
            <div className={styles.ctaContent}>
              <span className={styles.ctaDot} />
              <p className={styles.ctaEye}>Available for opportunities</p>
              <h2 className={styles.ctaTitle}>Let's build something remarkable together.</h2>
              <p className={styles.ctaBody}>
                Open to full-stack development internships, collaborative projects, and new challenges.
              </p>
              <div className={styles.ctaActions}>
                <Link to="/contact" className={styles.btnPrimary}>
                  Start a Conversation <ArrowRight size={14} />
                </Link>
                <a href="mailto:23JR1A12G8@gmail.com" className={styles.btnOutline}>
                  <Mail size={14} /> 23JR1A12G8@gmail.com
                </a>
              </div>
            </div>
          </section>

        </main>
      </div>
    </div>
  )
}
