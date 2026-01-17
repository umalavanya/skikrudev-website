import { Link } from 'react-router-dom'
import { FaCode, FaDatabase, FaCloud, FaUsers, FaGitAlt, FaServer } from 'react-icons/fa'
import AnimatedBackground from '../components/AnimatedBackground'

const Home = () => {
  const technologies = [
    { icon: <FaCode />, name: 'Java & SpringBoot', color: '#ff6b6b' },
    { icon: <FaDatabase />, name: 'MySQL', color: '#4ecdc4' },
    { icon: <FaServer />, name: 'REST APIs', color: '#45b7d1' },
    { icon: <FaGitAlt />, name: 'React', color: '#96ceb4' },
    { icon: <FaCloud />, name: 'AWS', color: '#feca57' },
    { icon: <FaUsers />, name: 'Git & GitHub', color: '#ff9ff3' },
  ]

  return (
    <>
      <AnimatedBackground />
      <section className="section" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>
            Building Digital
            <span style={{ color: 'var(--primary-color)' }}> Excellence</span>
          </h1>
          <p style={{ fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto 2rem', color: 'var(--text-color)' }}>
            SkiKruDev specializes in full-stack software development, creating robust applications with Java, SpringBoot, React, and cloud technologies. We also craft beautiful portfolio websites for research students.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginBottom: '3rem' }}>
            <Link to="/contact" className="btn">Start a Project</Link>
            <Link to="/portfolio" className="btn btn-secondary">View Our Work</Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ backgroundColor: 'var(--card-bg)' }}>
        <div className="container">
          <h2>Our Tech Stack</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '2rem',
            marginTop: '3rem'
          }}>
            {technologies.map((tech, index) => (
              <div
                key={index}
                className="card"
                style={{
                  textAlign: 'center',
                  transform: `translateY(${index % 2 === 0 ? '20px' : '0px'})`,
                  animation: `float ${20 + index}s infinite ease-in-out`
                }}
              >
                <div style={{
                  fontSize: '3rem',
                  marginBottom: '1rem',
                  color: tech.color
                }}>
                  {tech.icon}
                </div>
                <h3>{tech.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Specialized Services</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div className="card">
              <h3>Research Portfolio Websites</h3>
              <p>Beautiful, responsive websites for research students with GitHub deployment included.</p>
            </div>
            <div className="card">
              <h3>Data Intensive Applications</h3>
              <p>Build scalable applications that handle large datasets efficiently and reliably.</p>
            </div>
            <div className="card">
              <h3>AI/ML Integration</h3>
              <p>Future-proof your applications with AI, ML, and Generative AI capabilities.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home