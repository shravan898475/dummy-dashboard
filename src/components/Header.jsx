import { useState, useEffect } from 'react'

const Header = ({ title, subtitle }) => {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuOpen && !event.target.closest('.topbar-actions')) {
        setMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [menuOpen])

  const dropdownStyle = {
    opacity: menuOpen ? 1 : 0,
    transform: menuOpen ? 'translateY(0)' : 'translateY(-10px)',
    pointerEvents: menuOpen ? 'auto' : 'none',
    transition: 'opacity 180ms ease, transform 180ms ease',
    position: 'absolute',
    right: 0,
    top: '100%',
    marginTop: '8px',
    minWidth: '140px',
    background: '#fff',
    border: '1px solid rgba(0,0,0,0.12)',
    borderRadius: '12px',
    boxShadow: '0 12px 24px rgba(0,0,0,0.08)',
    padding: '6px 0',
    zIndex: 20,
  }

  const optionStyle = {
    width: '100%',
    textAlign: 'left',
    padding: '10px 16px',
    border: 'none',
    background: 'transparent',
    cursor: 'pointer',
    color: '#212121',
    fontSize: '0.95rem',
  }

  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Operations dashboard</p>
        {/* <h1>{title}</h1> */}
      </div>
      <div className="topbar-actions" style={{ position: 'relative' }}>
        <div className="chip">Live sync</div>
        <button
          type="button"
          className="avatar"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-haspopup="menu"
          style={{ cursor: 'pointer' }}
        >
          JD
        </button>
        <div className="dropdown-menu" style={dropdownStyle}>
          <button type="button" style={optionStyle} className="dropdown-item">
            Profile
          </button>
          <button type="button" style={optionStyle} className="dropdown-item">
            Logout
          </button>
        </div>
      </div>
      {/* <p className="topbar-subtitle">{subtitle}</p> */}
    </header>
  )
}

export default Header
