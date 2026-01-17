const About = () => {
  const team = [
    { name: 'Alex Chen', role: 'Full-Stack Developer', expertise: 'Java, SpringBoot, React' },
    { name: 'Maria Rodriguez', role: 'Frontend Specialist', expertise: 'React, JavaScript, UI/UX' },
    { name: 'David Kim', role: 'DevOps Engineer', expertise: 'AWS, Docker, CI/CD' },
    { name: 'Sarah Johnson', role: 'Database Architect', expertise: 'MySQL, PostgreSQL, NoSQL' },
  ]

  return (
    <div className="section">
      <div className="container">
        <h1>About SkiKruDev</h1>
        <p style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>
          SkiKruDev is a premier software development company specializing in building full-stack applications 
          with modern technologies. We combine technical excellence with creative problem-solving to deliver 
          solutions that drive business success.
        </p>

        <div className="card" style={{ marginBottom: '3rem' }}>
          <h2>Our Mission</h2>
          <p>
            To empower businesses and individuals with cutting-edge software solutions that are scalable, 
            maintainable, and user-friendly. We believe in creating technology that makes a difference.
          </p>
        </div>

        <h2>Meet Our Team</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
          {team.map((member, index) => (
            <div key={index} className="card" style={{ textAlign: 'center' }}>
              <div style={{
                width: '80px',
                height: '80px',
                backgroundColor: 'var(--primary-color)',
                borderRadius: '50%',
                margin: '0 auto 1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '1.5rem',
                fontWeight: 'bold'
              }}>
                {member.name.split(' ').map(n => n[0]).join('')}
              </div>
              <h3>{member.name}</h3>
              <p style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>{member.role}</p>
              <p style={{ fontSize: '0.9rem' }}>{member.expertise}</p>
            </div>
          ))}
        </div>

        <div className="card" style={{ marginTop: '3rem' }}>
          <h2>Future Vision</h2>
          <p>
            We are continuously evolving with technology. Our roadmap includes deep integration of 
            AI and ML capabilities, advanced data analytics platforms, and pioneering work in 
            Generative AI applications. We're committed to staying at the forefront of 
            technological innovation.
          </p>
        </div>
      </div>
    </div>
  )
}

export default About