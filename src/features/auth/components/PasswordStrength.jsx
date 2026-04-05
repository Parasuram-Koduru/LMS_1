import { usePasswordStrength } from '../hooks/usePasswordStrength'

export default function PasswordStrength({ password }) {
  const { score, meta } = usePasswordStrength(password)
  if (!password) return null

  return (
    <div>
      <div className="pw-strength-bar">
        {[1, 2, 3, 4].map(i => (
          <div
            key={i}
            className={`pw-seg${i <= score ? ` pw-seg--${score}` : ''}`}
          />
        ))}
      </div>
      {meta.label && (
        <div className={`pw-strength-lbl ${meta.cls}`}>{meta.label}</div>
      )}
    </div>
  )
}
