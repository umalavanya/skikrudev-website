import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer style={{
      backgroundColor: 'var(--footer-bg)',
      color: 'var(--footer-text)',
      padding: '60px 0 20px'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '40px',
          marginBottom: '40px'
        }}>
          <div>
            <h3 style={{ color: 'white', marginBottom: '1rem' }}>SkiKruDev</h3>
            <p style={{ marginBottom: '1rem' }}>
              Building innovative software solutions with cutting-edge technologies.
              Specializing in full-stack development and research portfolio websites.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="https://github.com" aria-label="GitHub" style={{ color: 'inherit', fontSize: '1.2rem' }}>
                <FaGithub />
              </a>
              <a href="https://linkedin.com" aria-label="LinkedIn" style={{ color: 'inherit', fontSize: '1.2rem' }}>
                <FaLinkedin />
              </a>
              <a href="mailto:contact@skikrudev.com" aria-label="Email" style={{ color: 'inherit', fontSize: '1.2rem' }}>
                <FaEnvelope />
              </a>
            </div>
          </div>

          <div>
            <h4 style={{ color: 'white', marginBottom: '1rem' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none' }}>
              {['Home', 'About', 'Services', 'Portfolio', 'Contact'].map(item => (
                <li key={item} style={{ marginBottom: '0.5rem' }}>
                  <a href={`/${item.toLowerCase()}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ color: 'white', marginBottom: '1rem' }}>Technologies</h4>
            <ul style={{ listStyle: 'none' }}>
              {['Java & SpringBoot', 'React & JavaScript', 'MySQL & AWS', 'Git & GitHub'].map(tech => (
                <li key={tech} style={{ marginBottom: '0.5rem' }}>{tech}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ color: 'white', marginBottom: '1rem' }}>Contact Info</h4>
            <p style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FaEnvelope /> contact@skikrudev.com
            </p>
            <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FaPhone /> +1 (555) 123-4567
            </p>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid #334155',
          paddingTop: '20px',
          textAlign: 'center'
        }}>
          <p>© {currentYear} SkiKruDev. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer