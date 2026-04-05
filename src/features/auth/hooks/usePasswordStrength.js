import { useMemo } from 'react'

const META = [
  { label: '',           cls: '' },
  { label: 'Too weak',   cls: 'sl-weak' },
  { label: 'Weak',       cls: 'sl-weak' },
  { label: 'Fair',       cls: 'sl-fair' },
  { label: 'Good',       cls: 'sl-good' },
  { label: 'Strong 🔒',  cls: 'sl-strong' },
]

export function usePasswordStrength(password) {
  return useMemo(() => {
    if (!password) return { score: 0, meta: META[0] }
    let score = 0
    if (password.length >= 8)           score++
    if (/[A-Z]/.test(password))         score++
    if (/[0-9]/.test(password))         score++
    if (/[^A-Za-z0-9]/.test(password))  score++
    return { score, meta: META[score] }
  }, [password])
}
