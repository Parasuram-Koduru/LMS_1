import { ROLES } from '../constants'

export default function RoleSelector({ selected, onChange, label = 'Sign in as' }) {
  return (
    <>
      <div className="role-label">{label}</div>
      <div className="role-grid">
        {ROLES.map(r => (
          <div
            key={r.id}
            className={`role-card${selected === r.id ? ' role-card--selected' : ''}`}
            onClick={() => onChange(r.id)}
            role="radio"
            aria-checked={selected === r.id}
            tabIndex={0}
            onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && onChange(r.id)}
          >
            <div className="role-card__check">✓</div>
            <div className="role-card__icon">{r.icon}</div>
            <div className="role-card__name">{r.name}</div>
            <div className="role-card__desc">{r.desc}</div>
          </div>
        ))}
      </div>
    </>
  )
}
