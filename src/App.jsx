import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import ScrollToTop from './components/ui/ScrollToTop'
import Home from './pages/Home'
import About from './pages/About'
import Skills from './pages/Skills'
import Experience from './pages/Experience'
import Projects from './pages/Projects'
import ProjectDetail from './pages/projects/ProjectDetail'
import Certifications from './pages/Certifications'
import Achievements from './pages/Achievements'
import Education from './pages/Education'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

function PageTitle({ title }) {
  useEffect(() => { document.title = title }, [title])
  return null
}

export default function App() {
  const location = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [location.pathname])
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<><PageTitle title="Pokala Pavan | Full-Stack Developer" /><Home /></>} />
          <Route path="/about" element={<><PageTitle title="About | Pokala Pavan" /><About /></>} />
          <Route path="/skills" element={<><PageTitle title="Skills | Pokala Pavan" /><Skills /></>} />
          <Route path="/experience" element={<><PageTitle title="Experience | Pokala Pavan" /><Experience /></>} />
          <Route path="/projects" element={<><PageTitle title="Projects | Pokala Pavan" /><Projects /></>} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/certifications" element={<><PageTitle title="Certifications | Pokala Pavan" /><Certifications /></>} />
          <Route path="/achievements" element={<><PageTitle title="Achievements | Pokala Pavan" /><Achievements /></>} />
          <Route path="/education" element={<><PageTitle title="Education | Pokala Pavan" /><Education /></>} />
          <Route path="/contact" element={<><PageTitle title="Contact | Pokala Pavan" /><Contact /></>} />
          <Route path="*" element={<><PageTitle title="404 | Pokala Pavan" /><NotFound /></>} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
