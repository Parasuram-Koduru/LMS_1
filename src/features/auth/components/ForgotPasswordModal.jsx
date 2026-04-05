import { useState } from 'react'
import InputField from './InputField'

export default function ForgotPasswordModal({ onClose }) {
  const [email,   setEmail]   = useState('')
  const [sent,    setSent]    = useState(false)
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState('')

  const handleSend = async () => {
    if (!email.trim()) { setError('Please enter your email address'); return }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('Enter a valid email address'); return }
    setError('')
    setLoading(true)
    // Replace with: await fetch('/api/auth/forgot-password', { method:'POST', body: JSON.stringify({ email }) })
    await new Promise(r => setTimeout(r, 1500))
    setLoading(false)
    setSent(true)
  }

  return (
    <div
      className="modal-backdrop"
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div className="modal-card">
        <button className="modal-close" onClick={onClose} aria-label="Close modal">✕</button>

        {!sent ? (
          <>
            <div className="modal-icon">🔑</div>
            <div className="modal-title">Reset your password</div>
            <div className="modal-sub">
              Enter your registered email and we'll send a secure link — it expires in 15 minutes.
            </div>
            <InputField
              label="Email Address"
              id="reset-email"
              icon="✉️"
              type="email"
              value={email}
              onChange={v => { setEmail(v); setError('') }}
              error={error}
              placeholder="you@university.edu"
              autoComplete="email"
            />
            <button
              className="submit-btn"
              onClick={handleSend}
              disabled={!email || loading}
            >
              {loading
                ? <><div className="btn-spinner" /> Sending link…</>
                : 'Send Reset Link'}
            </button>
          </>
        ) : (
          <div style={{ textAlign: 'center', padding: '10px 0' }}>
            <div style={{ fontSize: 52, marginBottom: 16 }}>📬</div>
            <div className="modal-title">Check your inbox!</div>
            <div className="modal-sub">
              We sent a password reset link to <strong>{email}</strong>.<br />
              It expires in 15 minutes. Check your spam folder if needed.
            </div>
            <button className="submit-btn" onClick={onClose}>
              Back to Sign In
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
