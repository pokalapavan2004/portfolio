import { Calendar, MapPin, ExternalLink } from 'lucide-react'
import styles from './Experience.module.css'

const experiences = [
  {
    id: 1,
    company: 'Flipkart',
    role: 'Full-Stack Web Developer Intern',
    program: 'GRID 6.0',
    type: 'Stipend-Based',
    period: '2024 – 2025',
    duration: '6 Months',
    location: 'Remote',
    color: 'violet',
    logo: '🛒',
    points: [
      'Developed and maintained full-stack web modules as part of Flipkart GRID 6.0.',
      'Applied MERN stack best practices in a production-grade development environment.',
      'Collaborated with team members to deliver features on schedule.',
      'Earned certification and stipend upon successful program completion.',
    ],
    tags: ['Full-Stack', 'MERN Stack', 'GRID 6.0'],
  },
  {
    id: 2,
    company: 'Octanet Services Pvt. Ltd.',
    role: 'Frontend Developer Intern',
    program: null,
    type: 'Internship',
    period: '2024',
    duration: 'Project-based',
    location: 'Remote',
    color: 'cyan',
    logo: '💻',
    points: [
      'Built responsive frontend interfaces using HTML5, CSS3 and JavaScript.',
      'Implemented pixel-perfect UI designs with cross-browser compatibility.',
      'Gained hands-on experience in real-world frontend development workflows.',
    ],
    tags: ['Frontend', 'HTML5', 'CSS3', 'JavaScript'],
  },
  {
    id: 3,
    company: 'Internshala',
    role: 'Web Development Trainee',
    program: 'Certified Training',
    type: 'Training',
    period: '2024',
    duration: 'Training Program',
    location: 'Online',
    color: 'green',
    logo: '📚',
    points: [
      'Completed certified web development training covering React, PHP, DBMS and MongoDB.',
      'Built projects applying REST APIs, frontend development and database integration.',
    ],
    tags: ['React', 'PHP', 'MongoDB', 'DBMS'],
  },
  {
    id: 4,
    company: 'MakeSkilled',
    role: 'Full-Stack Development Trainee',
    program: 'Certified Training',
    type: 'Training',
    period: '2024',
    duration: 'Training Program',
    location: 'Online',
    color: 'green',
    logo: '🎯',
    points: [
      'Completed comprehensive full-stack web development training program.',
      'Covered both frontend (React, HTML, CSS) and backend (Node.js, Express) technologies.',
    ],
    tags: ['React', 'Node.js', 'Express.js', 'Full-Stack'],
  },
]

export default function Experience() {
  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.orb}/>
        <div className="container">
          <span className="section-tag">Experience</span>
          <h1 className="section-title">Work & Training</h1>
          <p className="section-subtitle">Professional internships and certified training that shaped my engineering approach.</p>
        </div>
      </div>

      <div className="container">
        <div className={styles.timeline}>
          {experiences.map((exp, i) => (
            <article key={exp.id} className={styles.entry}>
              <div className={`${styles.dot} ${styles['dot'+exp.color]}`}/>
              {i < experiences.length - 1 && <div className={styles.line}/>}
              <div className={`${styles.card} ${styles['card'+exp.color]}`}>
                <div className={styles.cardTop}>
                  <div className={styles.logoBox}>{exp.logo}</div>
                  <div className={styles.cardMeta}>
                    <h2 className={styles.role}>{exp.role}</h2>
                    <p className={styles.company}>
                      {exp.company}
                      {exp.program && <span className={styles.program}> · {exp.program}</span>}
                    </p>
                  </div>
                  <span className={`${styles.typeBadge} ${styles['tb'+exp.color]}`}>{exp.type}</span>
                </div>

                <div className={styles.metaRow}>
                  <span className={styles.metaItem}><Calendar size={12}/>{exp.period}</span>
                  <span className={styles.metaItem}><MapPin size={12}/>{exp.location}</span>
                  <span className={styles.metaDuration}>{exp.duration}</span>
                </div>

                <div className={styles.points}>
                  {exp.points.map((p, pi) => (
                    <div key={pi} className={styles.point}>
                      <span className={styles.pointDot}/>
                      <span>{p}</span>
                    </div>
                  ))}
                </div>

                <div className={styles.tags}>
                  {exp.tags.map(t => <span key={t} className="tag">{t}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
