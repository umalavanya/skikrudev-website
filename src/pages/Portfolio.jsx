import { useState } from 'react'
import { FaExternalLinkAlt, FaGithub, FaFilter } from 'react-icons/fa'

const Portfolio = () => {
  const [filter, setFilter] = useState('all')

  const projects = [
    {
      id: 1,
      title: 'Research Portfolio Platform',
      description: 'A comprehensive platform for research students to showcase their work',
      category: 'web',
      technologies: ['React', 'JavaScript', 'GitHub Pages'],
      imageColor: '#4f46e5'
    },
    {
      id: 2,
      title: 'E-Commerce Management System',
      description: 'Full-stack e-commerce solution with inventory and order management',
      category: 'fullstack',
      technologies: ['Java', 'SpringBoot', 'MySQL', 'React'],
      imageColor: '#059669'
    },
    {
      id: 3,
      title: 'Data Analytics Dashboard',
      description: 'Real-time analytics dashboard for business intelligence',
      category: 'data',
      technologies: ['React', 'Chart.js', 'Python', 'MySQL'],
      imageColor: '#dc2626'
    },
    {
      id: 4,
      title: 'CRM Solution',
      description: 'Customer relationship management tool for small businesses',
      category: 'tools',
      technologies: ['Java', 'SpringBoot', 'React', 'AWS'],
      imageColor: '#7c3aed'
    },
    {
      id: 5,
      title: 'Task Management App',
      description: 'Daily productivity application with team collaboration',
      category: 'web',
      technologies: ['React', 'Node.js', 'MongoDB'],
      imageColor: '#0ea5e9'
    },
    {
      id: 6,
      title: 'API Gateway Service',
      description: 'Microservices API gateway with authentication and rate limiting',
      category: 'fullstack',
      technologies: ['Java', 'SpringCloud', 'Redis', 'Docker'],
      imageColor: '#f59e0b'
    }
  ]

  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'web', name: 'Web Applications' },
    { id: 'fullstack', name: 'Full-Stack Solutions' },
    { id: 'data', name: 'Data Intensive' },
    { id: 'tools', name: 'Management Tools' }
  ]

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter)

  return (
    <div className="section">
      <div className="container">
        <h1>Our Portfolio</h1>
        <p style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>
          Explore our completed projects and see how we've helped clients achieve their goals
        </p>

        <div style={{ marginBottom: '3rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <FaFilter />
            <span style={{ fontWeight: 'bold' }}>Filter by Category:</span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setFilter(category.id)}
                style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: filter === category.id ? 'var(--primary-color)' : 'var(--card-bg)',
                  color: filter === category.id ? 'white' : 'var(--text-color)',
                  border: 'none',
                  borderRadius: '20px',
                  cursor: 'pointer',
                  fontWeight: '500'
                }}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
          {filteredProjects.map(project => (
            <div key={project.id} className="card" style={{ height: '100%' }}>
              <div style={{
                height: '200px',
                backgroundColor: project.imageColor,
                borderRadius: '8px',
                marginBottom: '1.5rem',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  color: 'white',
                  fontSize: '3rem',
                  fontWeight: 'bold',
                  opacity: 0.8
                }}>
                  {project.title.charAt(0)}
                </div>
              </div>
              <h3>{project.title}</h3>
              <p style={{ marginBottom: '1.5rem' }}>{project.description}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                {project.technologies.map((tech, index) => (
                  <span key={index} style={{
                    backgroundColor: 'var(--primary-color)',
                    color: 'white',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '20px',
                    fontSize: '0.8rem'
                  }}>
                    {tech}
                  </span>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: 'auto' }}>
                <button style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.5rem 1rem',
                  backgroundColor: 'transparent',
                  border: '1px solid var(--primary-color)',
                  color: 'var(--primary-color)',
                  borderRadius: '6px',
                  cursor: 'pointer'
                }}>
                  <FaExternalLinkAlt /> Live Demo
                </button>
                <button style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.5rem 1rem',
                  backgroundColor: 'transparent',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-color)',
                  borderRadius: '6px',
                  cursor: 'pointer'
                }}>
                  <FaGithub /> Code
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Portfolio