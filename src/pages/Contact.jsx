import { useState } from 'react'
import { FaPaperPlane, FaUser, FaEnvelope, FaComment, FaCheck, FaExclamationCircle } from 'react-icons/fa'
import { validateForm, validateEmail } from '../utils/validation'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    budget: '',
    timeline: '',
    description: ''
  })
  const [errors, setErrors] = useState({})
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const projectTypes = [
    'Full-Stack Application',
    'Research Portfolio Website',
    'Data Intensive Project',
    'Customer Management Tool',
    'Daily Use Web App',
    'AI/ML Integration',
    'Other'
  ]

  const budgets = [
    'Less than $5,000',
    '$5,000 - $10,000',
    '$10,000 - $25,000',
    '$25,000 - $50,000',
    '$50,000+'
  ]

  const timelines = [
    'Urgent (1-2 weeks)',
    'Standard (1-2 months)',
    'Flexible (2-3 months)',
    'Long-term (3+ months)'
  ]

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Validate form
    const formErrors = validateForm({
      name: formData.name,
      email: formData.email,
      message: formData.description
    })
    
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors)
      return
    }
    
    setIsSubmitting(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      console.log('Form submitted:', formData)
      setIsSubmitted(true)
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        projectType: '',
        budget: '',
        timeline: '',
        description: ''
      })
      setErrors({})
      
      setTimeout(() => setIsSubmitted(false), 3000)
    } catch (error) {
      console.error('Form submission error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="section">
      <div className="container">
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h1>Start Your Project</h1>
          <p style={{ fontSize: '1.1rem', marginBottom: '3rem' }}>
            Share your project details with us. We'll get back to you within 24 hours to discuss how we can help bring your vision to life.
          </p>

          {isSubmitted ? (
            <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
              <div style={{
                width: '80px',
                height: '80px',
                backgroundColor: 'var(--primary-color)',
                borderRadius: '50%',
                margin: '0 auto 2rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '2rem'
              }}>
                <FaCheck />
              </div>
              <h2>Thank You!</h2>
              <p>We've received your project details and will contact you shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="card">
              <div style={{ marginBottom: '2rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <FaUser /> Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '8px',
                    border: `1px solid ${errors.name ? '#ef4444' : 'var(--border-color)'}`,
                    backgroundColor: 'var(--bg-color)',
                    color: 'var(--text-color)'
                  }}
                />
                {errors.name && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ef4444', marginTop: '0.5rem', fontSize: '0.9rem' }}>
                    <FaExclamationCircle /> {errors.name}
                  </div>
                )}
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <FaEnvelope /> Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '8px',
                    border: `1px solid ${errors.email ? '#ef4444' : 'var(--border-color)'}`,
                    backgroundColor: 'var(--bg-color)',
                    color: 'var(--text-color)'
                  }}
                />
                {errors.email && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ef4444', marginTop: '0.5rem', fontSize: '0.9rem' }}>
                    <FaExclamationCircle /> {errors.email}
                  </div>
                )}
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <label style={{ marginBottom: '0.5rem', display: 'block' }}>Project Type</label>
                <select
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  required
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--bg-color)',
                    color: 'var(--text-color)'
                  }}
                >
                  <option value="">Select a project type</option>
                  {projectTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
                <div>
                  <label style={{ marginBottom: '0.5rem', display: 'block' }}>Budget Range</label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid var(--border-color)',
                      backgroundColor: 'var(--bg-color)',
                      color: 'var(--text-color)'
                    }}
                  >
                    <option value="">Select budget</option>
                    {budgets.map(budget => (
                      <option key={budget} value={budget}>{budget}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={{ marginBottom: '0.5rem', display: 'block' }}>Timeline</label>
                  <select
                    name="timeline"
                    value={formData.timeline}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid var(--border-color)',
                      backgroundColor: 'var(--bg-color)',
                      color: 'var(--text-color)'
                    }}
                  >
                    <option value="">Select timeline</option>
                    {timelines.map(timeline => (
                      <option key={timeline} value={timeline}>{timeline}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <FaComment /> Project Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows="6"
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '8px',
                    border: `1px solid ${errors.message ? '#ef4444' : 'var(--border-color)'}`,
                    backgroundColor: 'var(--bg-color)',
                    color: 'var(--text-color)',
                    resize: 'vertical'
                  }}
                  placeholder="Describe your project in detail..."
                />
                {errors.message && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ef4444', marginTop: '0.5rem', fontSize: '0.9rem' }}>
                    <FaExclamationCircle /> {errors.message}
                  </div>
                )}
              </div>

              <button 
                type="submit" 
                className="btn" 
                style={{ width: '100%' }}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                    <div style={{
                      width: '20px',
                      height: '20px',
                      border: '2px solid rgba(255,255,255,0.3)',
                      borderTop: '2px solid white',
                      borderRadius: '50%',
                      animation: 'spin 1s linear infinite'
                    }} />
                    Submitting...
                  </div>
                ) : (
                  <>
                    <FaPaperPlane style={{ marginRight: '0.5rem' }} />
                    Submit Project Details
                  </>
                )}
              </button>
            </form>
          )}

          <div style={{ marginTop: '4rem' }}>
            <h3>Why Choose SkiKruDev?</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
              <div className="card">
                <h4>Fast Response</h4>
                <p>We typically respond within 24 hours to discuss your project.</p>
              </div>
              <div className="card">
                <h4>Clear Communication</h4>
                <p>Regular updates and transparent communication throughout the project.</p>
              </div>
              <div className="card">
                <h4>Quality Assurance</h4>
                <p>Rigorous testing and code reviews to ensure top-quality delivery.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}

export default Contact