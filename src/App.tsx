import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { About } from './pages/About'
import { Blog } from './pages/Blog'
import { Contact } from './pages/Contact'
import { Events } from './pages/Events'
import { Faqs } from './pages/Faqs'
import { Home } from './pages/Home'
import { Jobs } from './pages/Jobs'
import { NotFound } from './pages/NotFound'
import { Products } from './pages/Products'
import { ServicePage } from './pages/ServicePage'
import { Services } from './pages/Services'
import { Trainings } from './pages/Trainings'

function ScrollToTarget() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

// Paths match the existing WordPress site so links and search rankings carry over.
export function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <ScrollToTarget />
      <Header />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/our-services" element={<Services />} />
          <Route path="/service/:slug" element={<ServicePage />} />
          <Route path="/about-us" element={<About />} />
          <Route path="/mission-vision-and-value" element={<Navigate to="/about-us#mission" replace />} />
          <Route path="/trainings" element={<Trainings />} />
          <Route path="/events" element={<Events />} />
          <Route path="/digital-products" element={<Products />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/submit-cv" element={<Navigate to="/jobs#submit-cv" replace />} />
          <Route path="/faqs" element={<Faqs />} />
          <Route path="/contact-us" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
