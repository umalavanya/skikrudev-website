import { Link } from 'react-router-dom'
import { FaSun, FaMoon, FaBars, FaTimes } from 'react-icons/fa'
import { useState } from 'react'

const Header = ({ toggleTheme, theme }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Contact', path: '/contact' },
    { name: 'Feedback', path: '/feedback' },
  ]

  return (
    <header style={{
      backgroundColor: 'var(--header-bg)',
      borderBottom: '1px solid var(--border-color)',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 0'
      }}>
        <Link to="/" style={{
          textDecoration: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            backgroundColor: 'var(--primary-color)',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 'bold',
            fontSize: '1.2rem'
          }}>
            SKD
          </div>
          <span style={{
            color: 'var(--text-color)',
            fontWeight: 'bold',
            fontSize: '1.5rem'
          }}>
            SkiKruDev
          </span>
        </Link>

        <nav style={{
          display: isMenuOpen ? 'flex' : 'none',
          flexDirection: 'column',
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          backgroundColor: 'var(--header-bg)',
          padding: '1rem',
          '@media (min-width: 768px)': {
            display: 'flex',
            position: 'static',
            flexDirection: 'row',
            backgroundColor: 'transparent',
            padding: 0
          }
        }}>
          {navLinks.map(link => (
            <Link
              key={link.name}
              to={link.path}
              style={{
                textDecoration: 'none',
                color: 'var(--text-color)',
                padding: '0.5rem 1rem',
                borderRadius: '6px',
                fontWeight: '500',
                transition: 'all 0.3s ease',
                margin: '0.25rem 0',
                '@media (min-width: 768px)': {
                  margin: '0'
                }
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = 'var(--primary-color)';
                e.target.style.color = 'white';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.color = 'var(--text-color)';
              }}
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button
            onClick={toggleTheme}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text-color)',
              fontSize: '1.5rem',
              display: 'flex',
              alignItems: 'center'
            }}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {theme === 'light' ? <FaMoon /> : <FaSun />}
          </button>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text-color)',
              fontSize: '1.5rem',
              '@media (min-width: 768px)': {
                display: 'none'
              }
            }}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header