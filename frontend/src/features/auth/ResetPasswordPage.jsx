import { useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import AuthLayout from './AuthLayout.jsx'
import FormMessage from './components/FormMessage.jsx'
import PasswordField from './components/PasswordField.jsx'
import PasswordRequirement from './components/PasswordRequirement.jsx'
import SubmitButton from './components/SubmitButton.jsx'
import { RESET_LINK_MINUTES, classifyTokenError, describeAuthError, resetPassword } from './authApi.js'
import { focusFirstInvalid } from './focusFirstInvalid.js'
import { validateNewPassword, validatePasswordConfirmation } from './validation.js'

const LINK_STATES = {
  expired: {
    title: 'This reset link has expired',
    body: `Reset links last ${RESET_LINK_MINUTES} minutes. Request a new one to continue.`,
  },
  invalid: {
    title: 'This reset link can’t be used',
    body: 'It was already used, or a newer link replaced it. Request a new one to continue.',
  },
}

export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token') ?? ''
  const navigate = useNavigate()
  const formRef = useRef(null)
  const submitting = useRef(false)

  const [password, setPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [errors, setErrors] = useState({})
  const [failure, setFailure] = useState(null)
  const [loading, setLoading] = useState(false)
  const [linkProblem, setLinkProblem] = useState(token ? '' : 'invalid')
  const [done, setDone] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    if (submitting.current) return

    const nextErrors = {
      password: validateNewPassword(password),
      confirmation: validatePasswordConfirmation(password, confirmation),
    }
    setErrors(nextErrors)
    setFailure(null)
    if (nextErrors.password || nextErrors.confirmation) {
      focusFirstInvalid(formRef.current)
      return
    }

    submitting.current = true
    setLoading(true)
    try {
      await resetPassword({ token, password })
      setDone(true)
    } catch (error) {
      const kind = classifyTokenError(error)
      if (kind === 'expired' || kind === 'invalid') {
        setLinkProblem(kind)
      } else {
        const described = describeAuthError(error)
        setErrors(described.fieldErrors)
        setFailure(described)
        if (Object.keys(described.fieldErrors).length) focusFirstInvalid(formRef.current)
      }
    } finally {
      submitting.current = false
      setLoading(false)
    }
  }

  if (done) {
    return (
      <AuthLayout title="Password updated">
        <div className="auth-form">
          <FormMessage tone="success">Password changed. Use it next time you sign in.</FormMessage>
          <SubmitButton type="button" onClick={() => navigate('/sign-in', { state: { notice: 'password-reset' } })}>
            Continue to sign in
          </SubmitButton>
        </div>
      </AuthLayout>
    )
  }

  if (linkProblem) {
    const state = LINK_STATES[linkProblem]
    return (
      <AuthLayout title={state.title}>
        <div className="auth-form">
          <FormMessage tone="error">{state.body}</FormMessage>
          <SubmitButton type="button" onClick={() => navigate('/forgot-password')}>Request a new link</SubmitButton>
          <p className="auth-form__aside auth-form__aside--center"><Link to="/sign-in">Back to sign in</Link></p>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout
      title="Choose a new password"
      intro="Pick a password you don’t use anywhere else."
      alt={{ prompt: 'Remembered it?', label: 'Sign in', to: '/sign-in' }}
    >
      <form ref={formRef} className="auth-form" onSubmit={handleSubmit} noValidate>
        {failure && <FormMessage tone="error" title={failure.title}>{failure.detail}</FormMessage>}
        <PasswordField
          label="New password"
          name="password"
          autoComplete="new-password"
          value={password}
          onChange={setPassword}
          error={errors.password}
          hint={<PasswordRequirement password={password} />}
        />
        <PasswordField
          label="Confirm new password"
          name="confirmation"
          autoComplete="new-password"
          value={confirmation}
          onChange={setConfirmation}
          error={errors.confirmation}
        />
        <SubmitButton loading={loading} loadingLabel="Saving password…">Save new password</SubmitButton>
      </form>
    </AuthLayout>
  )
}
