import { Download, MapPin, Mail, GraduationCap, Code2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { GithubIcon, LinkedinIcon } from '../components/ui/Icons'
import styles from './About.module.css'

const interests = [
  { emoji: '⚡', title: 'Full-Stack Development', desc: 'Building end-to-end MERN & Flask applications with clean architecture.' },
  { emoji: '📡', title: 'Real-Time Systems', desc: 'WebSocket-driven live dashboards and industrial monitoring solutions.' },
  { emoji: '🤖', title: 'AI & OpenAI API', desc: 'Leveraging prompt engineering to build practical AI-powered applications.' },
  { emoji: '☁️', title: 'AWS Cloud Operations', desc: 'Provisioning, automating, and monitoring infrastructure with EC2, S3, IAM, CloudWatch & VPC.' },
  { emoji: '🗄️', title: 'Database Design', desc: 'Working with MongoDB, PostgreSQL & SQLite with efficient schemas.' },
  { emoji: '🧩', title: 'Problem Solving', desc: 'Tackling complex challenges through structured engineering thinking.' },
]

export default function About() {
  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.orb} />
        <div className="container">
          <span className="section-tag">About Me</span>
          <h1 className="section-title">
            Passionate developer.<br/>
            <span style={{color:'var(--v-light)'}}>Practical builder.</span>
          </h1>
          <p className="section-subtitle">
            4th-year B.Tech CS student engineering real-world full-stack applications with modern web, cloud, and AI technologies.
          </p>
        </div>
      </div>

      <div className="container">
        <div className={styles.introGrid}>
          <aside className={styles.profileCard}>
            <div className={styles.avatar}>
              <img src="/profile.jpg" alt="Pokala Pavan" />
              <div className={styles.avatarRing}/>
            </div>
            <h2 className={styles.profileName}>Pokala Pavan Naga Manikanta</h2>
            <p className={styles.profileRole}>Full-Stack Developer · Cloud Operations Engineer</p>
            <div className={styles.infoList}>
              <div className={styles.infoItem}><GraduationCap size={14}/><span>B.Tech CS · 4th Year · 2023–2027</span></div>
              <div className={styles.infoItem}><MapPin size={14}/><span>Guntur, Andhra Pradesh, India</span></div>
              <div className={styles.infoItem}><Mail size={14}/><a href="mailto:23JR1A12G8@gmail.com">23JR1A12G8@gmail.com</a></div>
              <div className={styles.infoItem}><Code2 size={14}/><span>CGPA: 8.26 / 10.0</span></div>
            </div>
            <div className={styles.socialRow}>
              <a href="https://github.com/pokalapavan2004" target="_blank" rel="noopener noreferrer"
                 className={styles.socialBtn}><GithubIcon size={16}/></a>
              <a href="https://www.linkedin.com/in/pavan-pokala-180154306/" target="_blank" rel="noopener noreferrer"
                 className={styles.socialBtn}><LinkedinIcon size={16}/></a>
            </div>
            <a href="/resume.pdf" download="Pokala_Pavan_Resume.pdf"
               className="btn btn-primary" style={{width:'100%',justifyContent:'center'}}>
              <Download size={15}/> Download Resume
            </a>
          </aside>

          <div className={styles.story}>
            <h2 className={styles.storyTitle}>My Story</h2>
            {[
              `I'm Pokala Pavan Naga Manikanta — a 4th-year B.Tech Computer Science student at KKR & KSR Institute of Technology & Sciences, Guntur. My journey started with curiosity about how web applications work and evolved rapidly into a passion for building complete, production-ready solutions.`,
              `Over the past two years, I shipped five significant projects: a multi-role recruitment portal deployed live on Render, a real-time WebSocket industrial monitoring dashboard, a Flask/PostgreSQL ticketing system, a Google OAuth-integrated productivity tracker, and an AI nutrition meal generator that secured 3rd place at Gen AI Hackathon 2025.`,
              `Professionally, I interned at Flipkart GRID 6.0 as a full-stack web developer (6-month, stipend-based) and at Octanet Services Pvt. Ltd. as a frontend developer. These experiences sharpened my skills in production code, team collaboration, and shipping features under deadlines.`,
              `I'm AWS Cloud Practitioner and Cloud Operations certified, and I actively follow best practices in clean architecture, RESTful API design, and responsive UI development. I'm now seeking full-stack internships where I can contribute meaningfully and grow as an engineer.`
            ].map((p, i) => <p key={i} className={styles.storyPara}>{p}</p>)}
          </div>
        </div>

        <section className={styles.interestsSection}>
          <h2 className={styles.sectionTitle}>What drives me</h2>
          <div className="grid-3">
            {interests.map(i => (
              <div key={i.title} className={styles.interestCard}>
                <div className={styles.iEmoji}>{i.emoji}</div>
                <h3 className={styles.iTitle}>{i.title}</h3>
                <p className={styles.iDesc}>{i.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <div className={styles.ctaRow}>
          <Link to="/projects" className="btn btn-primary">View Projects</Link>
          <Link to="/contact" className="btn btn-outline">Get In Touch</Link>
          <a href="/resume.pdf" download="Pokala_Pavan_Resume.pdf" className="btn btn-ghost">
            <Download size={14}/> Resume
          </a>
        </div>
      </div>
    </div>
  )
}
