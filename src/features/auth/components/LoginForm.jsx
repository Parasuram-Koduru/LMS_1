import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ROLES } from '../constants'
import { useAuthForm } from '../hooks/useAuthForm'
import InputField from './InputField'
import RoleSelector from './RoleSelector'
import OAuthButtons from './OAuthButtons'
import ForgotPasswordModal from './ForgotPasswordModal'

export default function LoginForm() {
  const navigate = useNavigate()
  const [role, setRole]         = useState('student')
  const [remember, setRemember] = useState(false)
  const [showForgot, setShowForgot] = useState(false)

  const { fields, errors, loading, setField, submit } = useAuthForm('login')

  const handleSubmit = () => {
    submit(() => {
      const found = ROLES.find(r => r.id === role)
      navigate(found?.path || '/student/dashboard', {
        state: { email: fields.email, role }
      })
    })
  }

  const roleName = ROLES.find(r => r.id === role)?.name ?? 'User'

  return (
    <div className="form-anim">
      <div className="form-title">Welcome back 👋</div>
      <div className="form-subtitle">Sign in to your account to continue learning.</div>

      {errors._global && (
        <div className="global-alert global-alert--error">
          <span className="alert-icon">🚫</span>
          <span>{errors._global}</span>
        </div>
      )}

      <RoleSelector selected={role} onChange={setRole} label="Sign in as" />

      <InputField
        label="Email Address"
        id="login-email"
        icon="✉️"
        type="email"
        value={fields.email}
        onChange={v => setField('email', v)}
        error={errors.email}
        placeholder="you@university.edu"
        autoComplete="email"
      />

      <InputField
        label="Password"
        id="login-pw"
        icon="🔒"
        type="password"
        value={fields.password}
        onChange={v => setField('password', v)}
        error={errors.password}
        placeholder="••••••••"
        autoComplete="current-password"
      />

      <div className="meta-row">
        <label className="remember-label" onClick={() => setRemember(v => !v)}>
          <div className={`custom-check${remember ? ' custom-check--on' : ''}`} />
          Remember me
        </label>
        <button className="link-btn" onClick={() => setShowForgot(true)}>
          Forgot password?
        </button>
      </div>

      <button
        className="submit-btn"
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading
          ? <><div className="btn-spinner" /> Signing in…</>
          : `Sign in as ${roleName} →`}
      </button>

      <OAuthButtons label="or continue with" />

      {showForgot && (
        <ForgotPasswordModal onClose={() => setShowForgot(false)} />
      )}
    </div>
  )
}
