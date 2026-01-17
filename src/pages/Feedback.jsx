import { useState } from 'react'
import { FaStar, FaThumbsUp, FaComment } from 'react-icons/fa'

const Feedback = () => {
  const [feedback, setFeedback] = useState({
    name: '',
    email: '',
    rating: 0,
    message: '',
    projectType: ''
  })
  const [submittedFeedback, setSubmittedFeedback] = useState([])
  const [hoverRating, setHoverRating] = useState(0)

  const projectTypes = [
    'Full-Stack Development',
    'Research Portfolio',
    'Data Project',
    'Management Tool',
    'Web Application',
    'Other'
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    if (feedback.rating === 0) {
      alert('Please select a rating')
      return
    }
    
    const newFeedback = {
      ...feedback,
      id: Date.now(),
      date: new Date().toLocaleDateString()
    }
    
    setSubmittedFeedback([newFeedback, ...submittedFeedback])
    setFeedback({
      name: '',
      email: '',
      rating: 0,
      message: '',
      projectType: ''
    })
    setHoverRating(0)
  }

  const handleRatingClick = (rating) => {
    setFeedback({ ...feedback, rating })
  }

  const handleRatingHover = (rating) => {
    setHoverRating(rating)
  }

  const handleRatingLeave = () => {
    setHoverRating(0)
  }

  return (
    <div className="section">
      <div className="container">
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <h1>Client Feedback</h1>
          <p style={{ fontSize: '1.1rem', marginBottom: '3rem' }}>
            Share your experience working with us. Your feedback helps us improve and serve you better.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
            <div>
              <h2>Share Your Feedback</h2>
              <form onSubmit={handleSubmit} className="card">
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem' }}>Name</label>
                  <input
                    type="text"
                    value={feedback.name}
                    onChange={(e) => setFeedback({ ...feedback, name: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px',
                      borderRadius: '6px',
                      border: '1px solid var(--border-color)',
                      backgroundColor: 'var(--bg-color)',
                      color: 'var(--text-color)'
                    }}
                  />
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem' }}>Email</label>
                  <input
                    type="email"
                    value={feedback.email}
                    onChange={(e) => setFeedback({ ...feedback, email: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px',
                      borderRadius: '6px',
                      border: '1px solid var(--border-color)',
                      backgroundColor: 'var(--bg-color)',
                      color: 'var(--text-color)'
                    }}
                  />
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem' }}>Project Type</label>
                  <select
                    value={feedback.projectType}
                    onChange={(e) => setFeedback({ ...feedback, projectType: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px',
                      borderRadius: '6px',
                      border: '1px solid var(--border-color)',
                      backgroundColor: 'var(--bg-color)',
                      color: 'var(--text-color)'
                    }}
                  >
                    <option value="">Select project type</option>
                    {projectTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem' }}>Rating</label>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {[1, 2, 3, 4, 5].map(star => (
                      <FaStar
                        key={star}
                        onClick={() => handleRatingClick(star)}
                        onMouseEnter={() => handleRatingHover(star)}
                        onMouseLeave={handleRatingLeave}
                        style={{
                          fontSize: '2rem',
                          cursor: 'pointer',
                          color: star <= (hoverRating || feedback.rating) ? '#fbbf24' : '#d1d5db'
                        }}
                      />
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem' }}>Your Feedback</label>
                  <textarea
                    value={feedback.message}
                    onChange={(e) => setFeedback({ ...feedback, message: e.target.value })}
                    rows="4"
                    style={{
                      width: '100%',
                      padding: '10px',
                      borderRadius: '6px',
                      border: '1px solid var(--border-color)',
                      backgroundColor: 'var(--bg-color)',
                      color: 'var(--text-color)',
                      resize: 'vertical'
                    }}
                    placeholder="Share your experience..."
                  />
                </div>

                <button type="submit" className="btn" style={{ width: '100%' }}>
                  <FaComment style={{ marginRight: '0.5rem' }} />
                  Submit Feedback
                </button>
              </form>
            </div>

            <div>
              <h2>Recent Feedback</h2>
              {submittedFeedback.length === 0 ? (
                <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                  <FaThumbsUp style={{ fontSize: '3rem', color: 'var(--primary-color)', marginBottom: '1rem' }} />
                  <p>No feedback yet. Be the first to share your experience!</p>
                </div>
              ) : (
                <div style={{ maxHeight: '600px', overflowY: 'auto', paddingRight: '1rem' }}>
                  {submittedFeedback.map(item => (
                    <div key={item.id} className="card" style={{ marginBottom: '1rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                        <div>
                          <h4 style={{ margin: 0 }}>{item.name}</h4>
                          <p style={{ fontSize: '0.9rem', color: 'var(--text-color)', opacity: 0.7, margin: '0.25rem 0' }}>
                            {item.projectType} • {item.date}
                          </p>
                        </div>
                        <div style={{ display: 'flex', gap: '0.25rem' }}>
                          {[1, 2, 3, 4, 5].map(star => (
                            <FaStar
                              key={star}
                              style={{
                                fontSize: '1rem',
                                color: star <= item.rating ? '#fbbf24' : '#d1d5db'
                              }}
                            />
                          ))}
                        </div>
                      </div>
                      <p style={{ margin: 0 }}>{item.message}</p>
                    </div>
                  ))}
                </div>
              )}

              <div className="card" style={{ marginTop: '2rem' }}>
                <h3>Feedback Statistics</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', textAlign: 'center' }}>
                  <div>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary-color)' }}>
                      {submittedFeedback.length}
                    </div>
                    <div>Total Feedback</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary-color)' }}>
                      {submittedFeedback.length > 0 
                        ? Math.round(submittedFeedback.reduce((acc, item) => acc + item.rating, 0) / submittedFeedback.length * 10) / 10
                        : '0'}
                    </div>
                    <div>Average Rating</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary-color)' }}>
                      {submittedFeedback.filter(item => item.rating >= 4).length}
                    </div>
                    <div>Positive Reviews</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Feedback