import { useState } from 'react'

function validate(fields, mode) {
  const errs = {}
  if (mode === 'register') {
    if (!fields.firstName?.trim()) errs.firstName = 'First name is required'
    if (!fields.lastName?.trim())  errs.lastName  = 'Last name is required'
  }
  if (!fields.email?.trim())
    errs.email = 'Email address is required'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email))
    errs.email = 'Enter a valid email address'

  if (!fields.password)
    errs.password = 'Password is required'
  else if (fields.password.length < 8)
    errs.password = 'At least 8 characters required'

  if (mode === 'register') {
    if (!fields.confirmPassword)
      errs.confirmPassword = 'Please confirm your password'
    else if (fields.password !== fields.confirmPassword)
      errs.confirmPassword = 'Passwords do not match'
    if (!fields.terms)
      errs.terms = 'You must accept the terms to continue'
  }
  return errs
}

export function useAuthForm(mode) {
  const [fields, setFields] = useState({
    firstName: '', lastName: '', email: '',
    password: '', confirmPassword: '', terms: false,
  })
  const [errors, setErrors]   = useState({})
  const [loading, setLoading] = useState(false)

  const setField = (key, value) => {
    setFields(f => ({ ...f, [key]: value }))
    setErrors(e => ({ ...e, [key]: '', _global: '' }))
  }

  const submit = async (onSuccess) => {
    const errs = validate(fields, mode)
    setErrors(errs)
    if (Object.keys(errs).length) return

    setLoading(true)
    // ── Replace this block with your real API call ──
    // const res = await fetch('/api/auth/login', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ email: fields.email, password: fields.password })
    // })
    // const data = await res.json()
    // if (!res.ok) { setErrors({ _global: data.message }); setLoading(false); return }
    await new Promise(r => setTimeout(r, 1600))
    setLoading(false)

    // Demo: trigger error with fail@demo.com
    if (fields.email === 'fail@demo.com') {
      setErrors({ _global: 'Invalid email or password. Please try again.' })
      return
    }
    onSuccess()
  }

  return { fields, errors, loading, setField, submit }
}
