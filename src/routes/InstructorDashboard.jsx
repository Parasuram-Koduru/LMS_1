import { useNavigate, useLocation } from 'react-router-dom'
import '../features/auth/auth.css'

export default function InstructorDashboard() {
  const navigate = useNavigate()
  const location = useLocation()
  const email    = location.state?.email || 'instructor@rocketlms.com'

  return (
    <div className="dash-root">
      <div className="dash-badge">🎓</div>
      <div className="dash-title">Instructor Dashboard</div>
      <div className="dash-sub">Logged in as <strong>{email}</strong></div>
      <div className="dash-sub" style={{ fontSize: 13, color: '#9999AA', marginTop: 4 }}>
        Create and manage your courses, track student progress, and more.
      </div>
      <button className="dash-back" onClick={() => navigate('/auth')}>
        ← Back to Login
      </button>
    </div>
  )
}
