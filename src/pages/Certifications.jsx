import { Award } from 'lucide-react'
import styles from './Certifications.module.css'

const certs = [
  { emoji:'☁️', title:'AWS Cloud Practitioner', issuer:'Amazon Web Services', type:'Cloud', color:'orange' },
  { emoji:'⚙️', title:'AWS Cloud Operations Engineering', issuer:'Amazon Web Services', type:'Cloud', color:'orange' },
  { emoji:'🛒', title:'Flipkart GRID 6.0 – Stipend-Based Internship', issuer:'Flipkart', type:'Internship', color:'violet' },
  { emoji:'💻', title:'Frontend Development Internship', issuer:'Octanet Services Pvt. Ltd.', type:'Internship', color:'cyan' },
  { emoji:'📚', title:'Web Development Training', issuer:'Internshala', type:'Training', color:'green' },
  { emoji:'🎯', title:'Full-Stack Web Development Training', issuer:'MakeSkilled', type:'Training', color:'green' },
  { emoji:'📱', title:'Android Development – Virtual Internship', issuer:'Google', type:'Training', color:'cyan' },
  { emoji:'🔬', title:'Structural Analysis – Virtual Internship', issuer:'ANSYS', type:'Training', color:'violet' },
  { emoji:'🌐', title:'Networking Fundamentals', issuer:'Juniper Networks', type:'Technology', color:'orange' },
]

export default function Certifications() {
  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.orb}/>
        <div className="container">
          <span className="section-tag">Certifications</span>
          <h1 className="section-title">Professional Credentials</h1>
          <p className="section-subtitle">Verified certifications across cloud computing, web development, and professional training programs.</p>
        </div>
      </div>
      <div className="container">
        <div className={styles.grid}>
          {certs.map((c,i) => (
            <article key={i} className={`${styles.card} ${styles['card'+c.color]}`}>
              <div className={styles.cardTop}>
                <span className={styles.emoji}>{c.emoji}</span>
                <span className={`${styles.type} ${styles['type'+c.color]}`}>{c.type}</span>
              </div>
              <h2 className={styles.title}>{c.title}</h2>
              <p className={styles.issuer}>{c.issuer}</p>
              <div className={styles.footer}>
                <Award size={12}/>
                <span>Certificate available on request</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
