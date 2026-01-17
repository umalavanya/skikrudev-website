import { FaMicrochip, FaDatabase, FaCloud, FaUsers, FaCode, FaLayerGroup } from 'react-icons/fa'

const Services = () => {
  const services = [
    {
      icon: <FaMicrochip />,
      title: 'Full-Stack Development',
      description: 'End-to-end development with Java, SpringBoot, React, and modern frameworks',
      technologies: ['Java', 'SpringBoot', 'React', 'MySQL']
    },
    {
      icon: <FaDatabase />,
      title: 'Data Intensive Projects',
      description: 'Build applications that handle large datasets with efficiency and reliability',
      technologies: ['MySQL', 'AWS', 'Data Processing']
    },
    {
      icon: <FaCloud />,
      title: 'Cloud Deployment',
      description: 'Deploy and manage applications on AWS with best practices',
      technologies: ['AWS', 'Docker', 'CI/CD']
    },
    {
      icon: <FaUsers />,
      title: 'Customer Management Tools',
      description: 'Custom CRM solutions tailored to your business needs',
      technologies: ['React', 'Node.js', 'MySQL']
    },
    {
      icon: <FaCode />,
      title: 'Research Portfolios',
      description: 'Beautiful portfolio websites for research students with GitHub deployment',
      technologies: ['React', 'GitHub Pages', 'Responsive Design']
    },
    {
      icon: <FaLayerGroup />,
      title: 'Daily Use Web Apps',
      description: 'Practical applications for everyday productivity and management',
      technologies: ['JavaScript', 'APIs', 'UI/UX']
    }
  ]

  const futureServices = [
    'AI/ML Model Integration',
    'Generative AI Applications',
    'Advanced Analytics Dashboards',
    'IoT Solutions',
    'Blockchain Applications'
  ]

  return (
    <div className="section">
      <div className="container">
        <h1>Our Services</h1>
        <p style={{ fontSize: '1.1rem', marginBottom: '3rem' }}>
          We offer comprehensive software development services using cutting-edge technologies
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
          {services.map((service, index) => (
            <div key={index} className="card" style={{ position: 'relative' }}>
              <div style={{ fontSize: '2.5rem', color: 'var(--primary-color)', marginBottom: '1rem' }}>
                {service.icon}
              </div>
              <h3>{service.title}</h3>
              <p style={{ marginBottom: '1rem' }}>{service.description}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {service.technologies.map((tech, i) => (
                  <span key={i} style={{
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
            </div>
          ))}
        </div>

        <div className="card">
          <h2>Future Integrations</h2>
          <p style={{ marginBottom: '2rem' }}>
            We're constantly expanding our capabilities. Here's what we're working on next:
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            {futureServices.map((service, index) => (
              <div key={index} style={{
                padding: '1rem',
                backgroundColor: 'var(--bg-color)',
                borderRadius: '8px',
                textAlign: 'center'
              }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                  backgroundColor: 'var(--secondary-color)',
                  borderRadius: '50%',
                  margin: '0 auto 1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '1.5rem'
                }}>
                  {index + 1}
                </div>
                <h4 style={{ margin: 0 }}>{service}</h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Services