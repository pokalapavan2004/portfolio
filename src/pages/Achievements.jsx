import styles from './Achievements.module.css'

const achievements = [
  {
    place: '3rd', color: 'gold',
    event: 'Gen AI Hackathon 2025',
    organizer: 'Gen AI Hackathon · 2025',
    emoji: '🏆',
    desc: 'Developed an AI-powered Nutrition Meal Generator that generates personalized daily and weekly meal plans using the OpenAI API and advanced prompt engineering based on individual dietary preferences and health goals.',
    highlights: [
      'Built using Python and the OpenAI API',
      'Advanced prompt engineering for nutritional recommendations',
      'Generated personalized meal plans based on dietary restrictions',
      'Earned a stipend-based internship opportunity as prize',
    ],
    tech: ['Python', 'OpenAI API', 'Prompt Engineering'],
  },
  {
    place: '2nd', color: 'silver',
    event: 'E-Quest — E-Cell Club',
    organizer: 'E-Cell Entrepreneurship Club · 2024',
    emoji: '🥈',
    desc: 'Competed in the E-Quest entrepreneurship competition, presenting an innovative business model and product concept to a panel of judges and earning second place for quality and viability.',
    highlights: [
      'Developed a comprehensive business model and product concept',
      'Delivered a compelling presentation to judges',
      'Demonstrated entrepreneurial thinking and market analysis',
    ],
    tech: ['Business Strategy', 'Product Design', 'Presentation'],
  },
]

export default function Achievements() {
  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.orb}/>
        <div className="container">
          <span className="section-tag">Achievements</span>
          <h1 className="section-title">Recognition & Awards</h1>
          <p className="section-subtitle">Competing, building, and delivering — recognized for technical innovation and entrepreneurial thinking.</p>
        </div>
      </div>
      <div className="container">
        <div className={styles.list}>
          {achievements.map(a => (
            <article key={a.event} className={`${styles.card} ${styles['card'+a.color]}`}>
              <div className={styles.left}>
                <div className={styles.rankEmoji}>{a.emoji}</div>
                <div className={`${styles.rankNum} ${styles['rank'+a.color]}`}>{a.place}<sup>rd</sup></div>
                <div className={styles.rankLabel}>Place</div>
              </div>
              <div className={styles.right}>
                <div className={styles.cardHeader}>
                  <div>
                    <h2 className={styles.event}>{a.event}</h2>
                    <p className={styles.organizer}>{a.organizer}</p>
                  </div>
                  <span className={`${styles.badge} ${styles['badge'+a.color]}`}>{a.place} Place</span>
                </div>
                <p className={styles.desc}>{a.desc}</p>
                <div className={styles.highlights}>
                  {a.highlights.map(h => (
                    <div key={h} className={styles.highlight}>
                      <span className={styles.hdot}/>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
                <div className={styles.tech}>
                  {a.tech.map(t => <span key={t} className="tag">{t}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
