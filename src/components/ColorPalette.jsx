import { useState } from 'react'
import { FaPalette, FaPlus, FaTimes } from 'react-icons/fa'

const ColorPalette = ({ setColorPalette, currentPalette }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [customPalettes, setCustomPalettes] = useState([])
  const [showCustomForm, setShowCustomForm] = useState(false)
  const [newPalette, setNewPalette] = useState({
    name: '',
    primary: '#ff6b6b',
    secondary: '#4ecdc4',
    accent: '#45b7d1'
  })

  const defaultPalettes = [
    { id: 'default', name: 'Default', primary: '#2563eb', secondary: '#7c3aed', accent: '#06b6d4' },
    { id: 'blue', name: 'Ocean', primary: '#3b82f6', secondary: '#1d4ed8', accent: '#0ea5e9' },
    { id: 'green', name: 'Forest', primary: '#10b981', secondary: '#059669', accent: '#34d399' },
    { id: 'purple', name: 'Royal', primary: '#8b5cf6', secondary: '#7c3aed', accent: '#a78bfa' },
    { id: 'orange', name: 'Sunset', primary: '#f97316', secondary: '#ea580c', accent: '#fb923c' },
  ]

  const allPalettes = [...defaultPalettes, ...customPalettes]

  const handleAddCustomPalette = () => {
    if (newPalette.name) {
      const palette = {
        id: `custom-${Date.now()}`,
        ...newPalette
      }
      setCustomPalettes([...customPalettes, palette])
      setNewPalette({ name: '', primary: '#ff6b6b', secondary: '#4ecdc4', accent: '#45b7d1' })
      setShowCustomForm(false)
    }
  }

  const addCustomPaletteStyle = (id, palette) => {
    const styleId = `palette-${id}`
    let style = document.getElementById(styleId)
    
    if (!style) {
      style = document.createElement('style')
      style.id = styleId
      document.head.appendChild(style)
    }
    
    style.textContent = `
      [data-theme="${id}"] {
        --primary-color: ${palette.primary};
        --secondary-color: ${palette.secondary};
        --accent-color: ${palette.accent};
      }
    `
  }

  // Add styles for custom palettes
  customPalettes.forEach(palette => {
    addCustomPaletteStyle(palette.id, palette)
  })

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'fixed',
          right: '20px',
          bottom: '80px',
          backgroundColor: 'var(--primary-color)',
          color: 'white',
          border: 'none',
          borderRadius: '50%',
          width: '50px',
          height: '50px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.2rem',
          zIndex: 1000,
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
        }}
        aria-label="Color palette"
      >
        <FaPalette />
      </button>

      {isOpen && (
        <div style={{
          position: 'fixed',
          right: '20px',
          bottom: '140px',
          backgroundColor: 'var(--card-bg)',
          borderRadius: '12px',
          padding: '20px',
          width: '300px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
          zIndex: 1000,
          border: '1px solid var(--border-color)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
            <h3 style={{ margin: 0 }}>Color Palette</h3>
            <button
              onClick={() => setIsOpen(false)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-color)' }}
            >
              <FaTimes />
            </button>
          </div>

          <div style={{ marginBottom: '15px' }}>
            <p style={{ marginBottom: '10px', fontSize: '0.9rem' }}>Choose a color theme:</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
              {allPalettes.map(palette => (
                <button
                  key={palette.id}
                  onClick={() => {
                    setColorPalette(palette.id)
                    setIsOpen(false)
                  }}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    padding: '10px',
                    borderRadius: '8px',
                    border: `2px solid ${currentPalette === palette.id ? 'var(--primary-color)' : 'transparent'}`,
                    background: 'var(--card-bg)',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <div style={{
                    display: 'flex',
                    width: '100%',
                    height: '20px',
                    borderRadius: '4px',
                    overflow: 'hidden',
                    marginBottom: '5px'
                  }}>
                    <div style={{ flex: 1, backgroundColor: palette.primary }} />
                    <div style={{ flex: 1, backgroundColor: palette.secondary }} />
                    <div style={{ flex: 1, backgroundColor: palette.accent }} />
                  </div>
                  <span style={{ fontSize: '0.8rem' }}>{palette.name}</span>
                </button>
              ))}
            </div>
          </div>

          {!showCustomForm ? (
            <button
              onClick={() => setShowCustomForm(true)}
              style={{
                width: '100%',
                padding: '10px',
                backgroundColor: 'transparent',
                border: '2px dashed var(--border-color)',
                borderRadius: '8px',
                cursor: 'pointer',
                color: 'var(--text-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}
            >
              <FaPlus /> Add Custom Palette
            </button>
          ) : (
            <div style={{ padding: '15px', backgroundColor: 'var(--bg-color)', borderRadius: '8px' }}>
              <h4 style={{ marginBottom: '10px' }}>Custom Palette</h4>
              <input
                type="text"
                placeholder="Palette Name"
                value={newPalette.name}
                onChange={(e) => setNewPalette({ ...newPalette, name: e.target.value })}
                style={{
                  width: '100%',
                  padding: '8px',
                  marginBottom: '10px',
                  borderRadius: '4px',
                  border: '1px solid var(--border-color)',
                  backgroundColor: 'var(--card-bg)',
                  color: 'var(--text-color)'
                }}
              />
              <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
                <input
                  type="color"
                  value={newPalette.primary}
                  onChange={(e) => setNewPalette({ ...newPalette, primary: e.target.value })}
                  style={{ flex: 1, height: '40px', cursor: 'pointer' }}
                />
                <input
                  type="color"
                  value={newPalette.secondary}
                  onChange={(e) => setNewPalette({ ...newPalette, secondary: e.target.value })}
                  style={{ flex: 1, height: '40px', cursor: 'pointer' }}
                />
                <input
                  type="color"
                  value={newPalette.accent}
                  onChange={(e) => setNewPalette({ ...newPalette, accent: e.target.value })}
                  style={{ flex: 1, height: '40px', cursor: 'pointer' }}
                />
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  onClick={handleAddCustomPalette}
                  style={{
                    flex: 1,
                    padding: '8px',
                    backgroundColor: 'var(--primary-color)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  Add
                </button>
                <button
                  onClick={() => setShowCustomForm(false)}
                  style={{
                    flex: 1,
                    padding: '8px',
                    backgroundColor: 'var(--border-color)',
                    color: 'var(--text-color)',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  )
}

export default ColorPalette