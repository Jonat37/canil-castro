import { Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import TutorForm from './components/TutorForm.jsx'
import SuccessPage from './components/SuccessPage.jsx'
import AdminLogin from './components/AdminLogin.jsx'
import AdminDashboard from './components/AdminDashboard.jsx'
import ClientDetail from './components/ClientDetail.jsx'

export default function App() {
  const [adminAuth, setAdminAuth] = useState(false)
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme')
    if (saved) return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  function toggleTheme() {
    setTheme(t => t === 'dark' ? 'light' : 'dark')
  }

  return (
    <>
      <Navbar adminAuth={adminAuth} onAdminLogout={() => setAdminAuth(false)} theme={theme} onThemeToggle={toggleTheme} />
      <Routes>
        <Route path="/" element={<TutorForm />} />
        <Route path="/sucesso" element={<SuccessPage />} />
        <Route
          path="/admin"
          element={
            adminAuth
              ? <AdminDashboard onLogout={() => setAdminAuth(false)} />
              : <AdminLogin onLogin={() => setAdminAuth(true)} />
          }
        />
        <Route
          path="/admin/cliente/:id"
          element={
            adminAuth
              ? <ClientDetail />
              : <Navigate to="/admin" replace />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
