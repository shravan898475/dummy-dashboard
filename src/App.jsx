import { Suspense, lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import './App.css'

const OverviewPage = lazy(() => import('./pages/OverviewPage'))
const AnalyticsPage = lazy(() => import('./pages/AnalyticsPage'))
const UsersPage = lazy(() => import('./pages/UsersPage'))
const SettingsPage = lazy(() => import('./pages/SettingsPage'))

const LoadingState = () => <div className="loading-state">Loading page...</div>

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Suspense fallback={<LoadingState />}><OverviewPage /></Suspense>} />
          <Route path="/analytics" element={<Suspense fallback={<LoadingState />}><AnalyticsPage /></Suspense>} />
          <Route path="/users" element={<Suspense fallback={<LoadingState />}><UsersPage /></Suspense>} />
          <Route path="/settings" element={<Suspense fallback={<LoadingState />}><SettingsPage /></Suspense>} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
