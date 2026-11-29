import { Calendar, MapPin } from 'lucide-react'
import styles from './Education.module.css'

const education = [
  {
    icon: '🎓', level: 'B.Tech — Computer Science',
    institution: 'KKR & KSR Institute of Technology & Sciences',
    location: 'Guntur, Andhra Pradesh', period: '2023 – 2027',
    grade: '8.26 CGPA', gradeLabel: 'CGPA',
    status: 'Current', color: 'violet',
    desc: 'Pursuing B.Tech CS with focus on software engineering, data structures, algorithms, web development, databases, and cloud computing. Maintaining 8.26 CGPA while building real projects and participating in internships and hackathons.',
    highlights: ['Core: Data Structures, Algorithms, DBMS, OS, Computer Networks','Active participation in hackathons and technical clubs','AWS Cloud certified alongside coursework','Shipped 5 production-ready full-stack projects'],
  },
  {
    icon: '📚', level: 'Intermediate — MPC Stream',
    institution: 'Sri Bhavishaya Junior College',
    location: 'Andhra Pradesh', period: '2021 – 2023',
    grade: '93%', gradeLabel: 'Score',
    status: 'Completed', color: 'cyan',
    desc: 'Completed MPC (Mathematics, Physics, Chemistry) stream with 93% — building strong analytical and problem-solving foundations.',
    highlights: ['Mathematics, Physics, Chemistry (MPC)', 'Strong quantitative foundation'],
  },
  {
    icon: '🏫', level: 'SSC — Secondary School Certificate',
    institution: 'Sri Veda High School',
    location: 'Andhra Pradesh', period: '2021',
    grade: '10 / 10 GPA', gradeLabel: 'GPA',
    status: 'Completed', color: 'green',
    desc: 'Completed SSC with a perfect GPA of 10/10, demonstrating consistent academic discipline across all subjects.',
    highlights: ['Perfect GPA of 10/10', 'Consistent performance across all subjects'],
  },
]

export default function Education() {
  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.orb}/>
        <div className="container">
          <span className="section-tag">Education</span>
          <h1 className="section-title">Academic Background</h1>
          <p className="section-subtitle">A strong academic foundation across secondary, intermediate, and engineering education.</p>
        </div>
      </div>
      <div className="container">
        <div className={styles.list}>
          {education.map(e => (
            <article key={e.level} className={`${styles.card} ${e.status === 'Current' ? styles.current : ''}`}>
              {e.status === 'Current' && <div className={styles.currentChip}>Currently Enrolled</div>}
              <div className={styles.cardBody}>
                <div className={styles.left}>
                  <div className={styles.iconBox}>{e.icon}</div>
                  <div className={styles.gradeBox}>
                    <span className={styles.gradeLabel}>{e.gradeLabel}</span>
                    <span className={`${styles.gradeVal} ${styles['gv'+e.color]}`}>{e.grade}</span>
                  </div>
                </div>
                <div className={styles.right}>
                  <div className={styles.header}>
                    <div>
                      <h2 className={styles.level}>{e.level}</h2>
                      <p className={styles.institution}>{e.institution}</p>
                    </div>
                    <span className={`${styles.statusBadge} ${e.status === 'Current' ? styles.sbCurrent : styles.sbDone}`}>{e.status}</span>
                  </div>
                  <div className={styles.metaRow}>
                    <span className={styles.meta}><Calendar size={12}/>{e.period}</span>
                    <span className={styles.meta}><MapPin size={12}/>{e.location}</span>
                  </div>
                  <p className={styles.desc}>{e.desc}</p>
                  <div className={styles.highlights}>
                    {e.highlights.map(h => (
                      <div key={h} className={styles.hl}>
                        <span className={styles.hldot}/>
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
