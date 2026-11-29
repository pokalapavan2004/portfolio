import { Link } from 'react-router-dom'
import { Home, FolderOpen } from 'lucide-react'
import styles from './NotFound.module.css'

export default function NotFound() {
  return (
    <div className={styles.page}>
      <div className={styles.orb}/>
      <div className={styles.inner}>
        <div className={styles.code}>404</div>
        <h1 className={styles.title}>Page not found.</h1>
        <p className={styles.desc}>This page doesn't exist or has been moved.</p>
        <div className={styles.btns}>
          <Link to="/" className="btn btn-primary"><Home size={15}/> Back Home</Link>
          <Link to="/projects" className="btn btn-outline"><FolderOpen size={15}/> View Projects</Link>
        </div>
      </div>
    </div>
  )
}
