import { useMemo, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Sidebar from './Sidebar'
import Footer from './Footer'

const routeMeta = {
  '/': { title: 'Welcome back', subtitle: 'A concise overview of the team performance' },
  '/analytics': { title: 'Analytics', subtitle: 'Explore growth insights and audience activity' },
  '/users': { title: 'Users', subtitle: 'Review team members and their access levels' },
  '/settings': { title: 'Settings', subtitle: 'Tune your workspace experiences and preferences' },
}

const Layout = () => {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()

  const headerContent = useMemo(() => routeMeta[location.pathname] ?? routeMeta['/'], [location.pathname])

  return (
    <div className={`dashboard-shell ${collapsed ? 'sidebar-collapsed' : ''}`}>
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((value) => !value)} />

      <div className="main-panel">
        <Header title={headerContent.title} subtitle={headerContent.subtitle} />
        <main className="content-area">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default Layout
