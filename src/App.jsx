import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Portfolio from './pages/Portfolio'
import Contact from './pages/Contact'
import Feedback from './pages/Feedback'
import ColorPalette from './components/ColorPalette'
import ScrollToTop from './components/ScrollToTop'
import './styles/main.css'
import './styles/variables.css'
import './styles/animations.css'

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')
  const [colorPalette, setColorPalette] = useState(() => localStorage.getItem('colorPalette') || 'default')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', colorPalette)
    localStorage.setItem('colorPalette', colorPalette)
  }, [colorPalette])

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }

  return (
    <Router>
      <div className="App">
        <Header toggleTheme={toggleTheme} theme={theme} />
        <ColorPalette setColorPalette={setColorPalette} currentPalette={colorPalette} />
        <main>
          <ScrollToTop />
          <AnimatedRoutes 
            theme={theme} 
            colorPalette={colorPalette} 
            toggleTheme={toggleTheme}
          />
        </main>
        <Footer />
      </div>
    </Router>
  )
}

function AnimatedRoutes({ theme, colorPalette, toggleTheme }) {
  const location = useLocation()
  const [displayLocation, setDisplayLocation] = useState(location)
  const [transitionStage, setTransitionStage] = useState("fadeIn")

  useEffect(() => {
    if (location !== displayLocation) setTransitionStage("fadeOut")
  }, [location, displayLocation])

  return (
    <div
      className={`${transitionStage}`}
      onAnimationEnd={() => {
        if (transitionStage === "fadeOut") {
          setTransitionStage("fadeIn")
          setDisplayLocation(location)
        }
      }}
      style={{
        position: 'relative',
        minHeight: 'calc(100vh - 200px)'
      }}
    >
      <Routes location={displayLocation}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/feedback" element={<Feedback />} />
      </Routes>
    </div>
  )
}

export default App