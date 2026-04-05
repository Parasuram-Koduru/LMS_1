import { useState } from 'react'
import '../auth.css'
import LeftPanel    from '../components/LeftPanel'
import LoginForm    from '../components/LoginForm'
import RegisterForm from '../components/RegisterForm'

export default function AuthPage() {
  const [mode, setMode] = useState('login') // 'login' | 'register'

  return (
    <div className="auth-root">
      {/* ── Left branding panel ── */}
      <LeftPanel />

      {/* ── Right form panel ── */}
      <div className="auth-right">
        <div className="form-card">

          {/* Mobile brand (only visible < 900px) */}
          <div className="mobile-brand">
            <div className="mobile-brand__icon">🚀</div>
            <div className="mobile-brand__name">Rocket LMS</div>
          </div>

          {/* Login / Register toggle */}
          <div className="page-toggle">
            <button
              className={`toggle-btn${mode === 'login' ? ' toggle-btn--active' : ''}`}
              onClick={() => setMode('login')}
            >
              Sign In
            </button>
            <button
              className={`toggle-btn${mode === 'register' ? ' toggle-btn--active' : ''}`}
              onClick={() => setMode('register')}
            >
              Create Account
            </button>
          </div>

          {/* Render form by mode — key forces remount & re-animation on switch */}
          {mode === 'login'
            ? <LoginForm    key="login"    />
            : <RegisterForm key="register" />
          }

          {/* Footer switch */}
          <div className="form-footer">
            {mode === 'login' ? (
              <>
                Don&apos;t have an account?{' '}
                <button className="link-btn" onClick={() => setMode('register')}>
                  Sign up free →
                </button>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <button className="link-btn" onClick={() => setMode('login')}>
                  Sign in
                </button>
              </>
            )}
          </div>

        </div>
      </div>
    </div>
  )
}
