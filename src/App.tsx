import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Industries from './pages/Industries'
import Clients from './pages/Clients'
import Quality from './pages/Quality'
import Technology from './pages/Technology'
import Insights from './pages/Insights'
import Contact from './pages/Contact'
import Services from './pages/Services'
import ITServices from './pages/ITServices'
import SearchPage from './pages/Search'
import PrivacyPolicy from './pages/PrivacyPolicy'
import NewsAndEvents from './pages/NewsAndEvents'
import UltraTechCaseStudy from './pages/UltraTechCaseStudy'

function ScrollToTop() {
  const { pathname, hash, search } = useLocation()
  useEffect(() => {
    if (hash) {
      window.setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 100)
      return
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname, hash, search])
  return null
}

function GitHubPagesRedirect() {
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const redirectPath = params.get('redirect')
    if (redirectPath) {
      navigate(redirectPath, { replace: true })
    }
  }, [location, navigate])

  return null
}

function Layout() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0B2545' }}>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/projects/ultratech-water-reservoir-cleaning" element={<UltraTechCaseStudy />} />
          <Route path="/news-and-events" element={<NewsAndEvents />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/quality" element={<Quality />} />
          <Route path="/technology" element={<Technology />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/services" element={<Services />} />
          <Route path="/it-services" element={<ITServices />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <GitHubPagesRedirect />
      <ScrollToTop />
      <Layout />
    </BrowserRouter>
  )
}



