import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Overview', icon: '◉' },
  { to: '/analytics', label: 'Analytics', icon: '◌' },
  { to: '/users', label: 'Users', icon: '◍' },
  { to: '/settings', label: 'Settings', icon: '◎' },
]

const Sidebar = ({ collapsed, onToggle }) => {
  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <div>
          <p className="sidebar-brand">Northstar</p>
          <span className="sidebar-caption">Admin panel</span>
        </div>
        <button className="toggle-btn" onClick={onToggle} aria-label="Toggle sidebar">
          {collapsed ? '›' : '‹'}
        </button>
      </div>

      <nav className="nav-links" aria-label="Sidebar navigation">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
