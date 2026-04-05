import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ROLES } from '../constants'
import { useAuthForm } from '../hooks/useAuthForm'
import InputField from './InputField'
import RoleSelector from './RoleSelector'
import PasswordStrength from './PasswordStrength'
import OAuthButtons from './OAuthButtons'

export default function RegisterForm() {
  const navigate              = useNavigate()
  const [role, setRole]       = useState('student')
  const [terms, setTerms]     = useState(false)
  const [termsError, setTermsError] = useState('')

  const { fields, errors, loading, setField, submit } = useAuthForm('register')

  const handleSubmit = () => {
    if (!terms) { setTermsError('You must accept the terms to continue'); return }
    setTermsError('')
    fields.terms = true
    submit(() => {
      const found = ROLES.find(r => r.id === role)
      navigate(found?.path || '/student/dashboard', {
        state: { email: fields.email, role }
      })
    })
  }

  return (
    <div className="form-anim">
      <div className="form-title">Create your account ✨</div>
      <div className="form-subtitle">
        Join 48,000+ learners and instructors on Rocket LMS.
      </div>

      {errors._global && (
        <div className="global-alert global-alert--error">
          <span className="alert-icon">🚫</span>
          <span>{errors._global}</span>
        </div>
      )}

      <RoleSelector selected={role} onChange={setRole} label="I am a…" />

      <div className="name-row">
        <InputField
          label="First Name" id="reg-fn" icon="👤"
          value={fields.firstName} onChange={v => setField('firstName', v)}
          error={errors.firstName} placeholder="Arjun" autoComplete="given-name"
        />
        <InputField
          label="Last Name" id="reg-ln" icon="👤"
          value={fields.lastName} onChange={v => setField('lastName', v)}
          error={errors.lastName} placeholder="Sharma" autoComplete="family-name"
        />
      </div>

      <InputField
        label="Email Address" id="reg-email" icon="✉️" type="email"
        value={fields.email} onChange={v => setField('email', v)}
        error={errors.email} placeholder="arjun@university.edu" autoComplete="email"
      />

      <InputField
        label="Password" id="reg-pw" icon="🔒" type="password"
        value={fields.password} onChange={v => setField('password', v)}
        error={errors.password} placeholder="Min. 8 characters" autoComplete="new-password"
      />
      <div style={{ marginTop: '-12px', marginBottom: '18px' }}>
        <PasswordStrength password={fields.password} />
      </div>

      <InputField
        label="Confirm Password" id="reg-cpw" icon="🔑" type="password"
        value={fields.confirmPassword} onChange={v => setField('confirmPassword', v)}
        error={errors.confirmPassword} placeholder="Re-enter your password"
        autoComplete="new-password"
      />

      <div className="terms-wrap">
        <div
          className={`custom-check${terms ? ' custom-check--on' : ''}`}
          onClick={() => { setTerms(v => !v); setTermsError('') }}
          role="checkbox" aria-checked={terms} tabIndex={0}
          onKeyDown={e => (e.key === ' ' || e.key === 'Enter') && setTerms(v => !v)}
          style={{ marginTop: 2, flexShrink: 0 }}
        />
        <span className="terms-text">
          I agree to Rocket LMS&apos;s{' '}
          <a href="#terms" onClick={e => e.preventDefault()}>Terms of Service</a>
          {' '}and{' '}
          <a href="#privacy" onClick={e => e.preventDefault()}>Privacy Policy</a>
        </span>
      </div>
      {termsError && (
        <div className="field-error" style={{ marginTop: '-14px', marginBottom: '16px' }}>
          <span>⚠</span> {termsError}
        </div>
      )}

      <button className="submit-btn" onClick={handleSubmit} disabled={loading}>
        {loading
          ? <><div className="btn-spinner" /> Creating account…</>
          : 'Create Account →'}
      </button>

      <OAuthButtons label="or sign up with" />
    </div>
  )
}
