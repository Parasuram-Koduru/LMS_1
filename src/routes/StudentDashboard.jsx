import { useNavigate, useLocation } from 'react-router-dom'
import '../features/auth/auth.css'

export default function StudentDashboard() {
  const navigate = useNavigate()
  const location = useLocation()
  const email    = location.state?.email || 'student@rocketlms.com'

  return (
    <div className="dash-root">
      <div className="dash-badge">📚</div>
      <div className="dash-title">Student Dashboard</div>
      <div className="dash-sub">Logged in as <strong>{email}</strong></div>
      <div className="dash-sub" style={{ fontSize: 13, color: '#9999AA', marginTop: 4 }}>
        Browse your enrolled courses, track progress, and earn certificates.
      </div>
      <button className="dash-back" onClick={() => navigate('/auth')}>
        ← Back to Login
      </button>
    </div>
  )
}
