import styles from './Skills.module.css'

const categories = [
  {
    label: 'Frontend', emoji: '🎨', color: 'cyan',
    skills: [
      { name: 'React.js', level: 90 }, { name: 'HTML5', level: 95 },
      { name: 'CSS3', level: 92 }, { name: 'JavaScript (ES6+)', level: 88 },
      { name: 'Context API', level: 82 }, { name: 'Chart.js', level: 75 },
      { name: 'Bootstrap', level: 80 }, { name: 'Axios', level: 85 },
    ],
  },
  {
    label: 'Backend', emoji: '⚙️', color: 'violet',
    skills: [
      { name: 'Node.js', level: 88 }, { name: 'Express.js', level: 86 },
      { name: 'Flask', level: 84 }, { name: 'REST APIs', level: 90 },
      { name: 'WebSockets', level: 78 }, { name: 'Python', level: 82 },
      { name: 'Multer', level: 75 }, { name: 'CORS', level: 80 },
    ],
  },
  {
    label: 'Databases', emoji: '🗄️', color: 'green',
    skills: [
      { name: 'MongoDB', level: 86 }, { name: 'PostgreSQL', level: 80 },
      { name: 'SQLite', level: 78 }, { name: 'SQLAlchemy', level: 76 },
      { name: 'Flask-Migrate', level: 72 }, { name: 'Mongoose', level: 82 },
    ],
  },
  {
    label: 'Cloud & DevOps', emoji: '☁️', color: 'orange',
    skills: [
      { name: 'AWS EC2', level: 78 }, { name: 'AWS S3', level: 80 },
      { name: 'AWS Lambda', level: 70 }, { name: 'AWS IAM', level: 72 },
      { name: 'Docker', level: 70 }, { name: 'Render', level: 82 },
    ],
  },
  {
    label: 'Auth & Security', emoji: '🔒', color: 'violet',
    skills: [
      { name: 'JWT', level: 88 }, { name: 'RBAC', level: 82 },
      { name: 'Google OAuth 2.0', level: 78 }, { name: 'Flask-Bcrypt', level: 80 },
      { name: 'Session Management', level: 76 },
    ],
  },
  {
    label: 'AI & Tools', emoji: '🤖', color: 'cyan',
    skills: [
      { name: 'OpenAI API', level: 82 }, { name: 'Prompt Engineering', level: 80 },
      { name: 'Pandas', level: 75 }, { name: 'jsPDF', level: 72 },
      { name: 'Git / GitHub', level: 88 }, { name: 'VS Code', level: 92 },
    ],
  },
]

export default function Skills() {
  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.orb}/>
        <div className="container">
          <span className="section-tag">Technical Skills</span>
          <h1 className="section-title">What I work with</h1>
          <p className="section-subtitle">Full-stack proficiency across modern frontend, backend, databases, cloud, and AI technologies.</p>
        </div>
      </div>

      <div className="container">
        <div className={styles.grid}>
          {categories.map(cat => (
            <div key={cat.label} className={`${styles.catCard} ${styles[cat.color]}`}>
              <div className={styles.catHeader}>
                <span className={styles.catEmoji}>{cat.emoji}</span>
                <h2 className={styles.catLabel}>{cat.label}</h2>
              </div>
              <div className={styles.skillList}>
                {cat.skills.map(s => (
                  <div key={s.name} className={styles.skillRow}>
                    <div className={styles.skillTop}>
                      <span className={styles.skillName}>{s.name}</span>
                      <span className={styles.skillPct}>{s.level}%</span>
                    </div>
                    <div className={styles.barBg}>
                      <div className={`${styles.bar} ${styles['bar'+cat.color]}`}
                           style={{width: s.level+'%'}}/>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
