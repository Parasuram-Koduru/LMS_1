import { Routes, Route, Navigate } from 'react-router-dom'
import AuthPage from './features/auth/pages/AuthPage'
import AdminDashboard from './routes/AdminDashboard'
import InstructorDashboard from './routes/InstructorDashboard'
import StudentDashboard from './routes/StudentDashboard'

export default function App() {
  return (
    <Routes>
      <Route path="/"                      element={<Navigate to="/auth" replace />} />
      <Route path="/auth"                  element={<AuthPage />} />
      <Route path="/admin/dashboard"       element={<AdminDashboard />} />
      <Route path="/instructor/dashboard"  element={<InstructorDashboard />} />
      <Route path="/student/dashboard"     element={<StudentDashboard />} />
      <Route path="*"                      element={<Navigate to="/auth" replace />} />
    </Routes>
  )
}
