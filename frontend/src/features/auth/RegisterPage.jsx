import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import AuthLayout from './AuthLayout.jsx'
import FormMessage from './components/FormMessage.jsx'
import GoogleButton from './components/GoogleButton.jsx'
import PasswordField from './components/PasswordField.jsx'
import PasswordRequirement from './components/PasswordRequirement.jsx'
import SubmitButton from './components/SubmitButton.jsx'
import TextField from './components/TextField.jsx'
import { describeAuthError, registerAccount } from './authApi.js'
import { focusFirstInvalid } from './focusFirstInvalid.js'
import {
  validateEmail,
  validateFullName,
  validateNewPassword,
  validatePasswordConfirmation,
} from './validation.js'

export default function RegisterPage() {
  const navigate = useNavigate()
  const formRef = useRef(null)
  const submitting = useRef(false)

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [errors, setErrors] = useState({})
  const [failure, setFailure] = useState(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    if (submitting.current) return

    const nextErrors = {
      fullName: validateFullName(fullName),
      email: validateEmail(email),
      password: validateNewPassword(password),
      confirmation: validatePasswordConfirmation(password, confirmation),
    }
    setErrors(nextErrors)
    setFailure(null)
    if (Object.values(nextErrors).some(Boolean)) {
      focusFirstInvalid(formRef.current)
      return
    }

    submitting.current = true
    setLoading(true)
    try {
      await registerAccount({ fullName: fullName.trim(), email: email.trim(), password })
      navigate('/verify-email', { state: { email: email.trim() } })
    } catch (error) {
      const described = describeAuthError(error)
      setErrors(described.fieldErrors)
      setFailure(described)
      if (Object.keys(described.fieldErrors).length) focusFirstInvalid(formRef.current)
    } finally {
      submitting.current = false
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      title="Create your account"
      intro="You’ll confirm your email next. You don’t need a phone number or ID details now."
      alt={{ prompt: 'Already registered?', label: 'Sign in', to: '/sign-in' }}
    >
      <form ref={formRef} className="auth-form" onSubmit={handleSubmit} noValidate>
        {failure && <FormMessage tone="error" title={failure.title}>{failure.detail}</FormMessage>}

        <TextField
          label="Full name"
          name="fullName"
          autoComplete="name"
          value={fullName}
          onChange={setFullName}
          error={errors.fullName}
        />
        <TextField
          label="Email address"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          autoCapitalize="none"
          spellCheck={false}
          value={email}
          onChange={setEmail}
          error={errors.email}
        />
        <PasswordField
          label="Password"
          name="password"
          autoComplete="new-password"
          value={password}
          onChange={setPassword}
          error={errors.password}
          hint={<PasswordRequirement password={password} />}
        />
        <PasswordField
          label="Confirm password"
          name="confirmation"
          autoComplete="new-password"
          value={confirmation}
          onChange={setConfirmation}
          error={errors.confirmation}
        />

        <SubmitButton loading={loading} loadingLabel="Creating account…">Create account</SubmitButton>
        <p className="auth-form__aside auth-form__aside--center">
          Already registered? <Link to="/sign-in">Sign in</Link>
        </p>
      </form>
      <GoogleButton onFailure={setFailure} />
    </AuthLayout>
  )
}
