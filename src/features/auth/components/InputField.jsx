import { useState } from 'react'

function EyeIcon({ visible }) {
  return visible ? (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
      <line x1="1" y1="1" x2="23" y2="23"/>
    </svg>
  ) : (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>
  )
}

export default function InputField({
  label, id, icon, type = 'text',
  value, onChange, error, hint, placeholder, autoComplete,
  noIcon = false
}) {
  const [showPw, setShowPw] = useState(false)
  const isPassword = type === 'password'
  const inputType  = isPassword ? (showPw ? 'text' : 'password') : type

  return (
    <div className="field">
      {label && <label className="field-label" htmlFor={id}>{label}</label>}
      <div className="field-wrap">
        {icon && <span className="field-icon">{icon}</span>}
        <input
          id={id}
          type={inputType}
          className={[
            'field-input',
            error      ? 'field-input--error' : '',
            isPassword ? 'field-input--pw'    : '',
          ].join(' ').trim()}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          style={!icon ? { paddingLeft: '14px' } : {}}
        />
        {isPassword && (
          <button
            type="button"
            className="field-toggle"
            onClick={() => setShowPw(v => !v)}
            tabIndex={-1}
            aria-label={showPw ? 'Hide password' : 'Show password'}
          >
            <EyeIcon visible={showPw} />
          </button>
        )}
      </div>
      {error && <div className="field-error"><span>⚠</span> {error}</div>}
      {hint && !error && <div className="field-hint">{hint}</div>}
    </div>
  )
}
