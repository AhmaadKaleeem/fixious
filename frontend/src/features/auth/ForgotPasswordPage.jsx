import { useRef, useState } from 'react'
import { Link } from 'react-router'
import AuthLayout from './AuthLayout.jsx'
import FormMessage from './components/FormMessage.jsx'
import SubmitButton from './components/SubmitButton.jsx'
import TextField from './components/TextField.jsx'
import { RESET_LINK_MINUTES, describeAuthError, requestPasswordReset } from './authApi.js'
import { focusFirstInvalid } from './focusFirstInvalid.js'
import { maskEmail, validateEmail } from './validation.js'

export default function ForgotPasswordPage() {
  const formRef = useRef(null)
  const submitting = useRef(false)

  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [failure, setFailure] = useState(null)
  const [loading, setLoading] = useState(false)
  const [sentTo, setSentTo] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    if (submitting.current) return

    const emailError = validateEmail(email)
    setError(emailError)
    setFailure(null)
    if (emailError) {
      focusFirstInvalid(formRef.current)
      return
    }

    submitting.current = true
    setLoading(true)
    try {
      await requestPasswordReset(email.trim())
      setSentTo(email.trim())
    } catch (caught) {
      const described = describeAuthError(caught)
      setError(described.fieldErrors.email ?? '')
      setFailure(described)
    } finally {
      submitting.current = false
      setLoading(false)
    }
  }

  if (sentTo) {
    // Same wording whether or not an account exists for this address.
    return (
      <AuthLayout
        title="Check your email"
        alt={{ prompt: 'Remembered it?', label: 'Sign in', to: '/sign-in' }}
      >
        <div className="auth-form">
          <FormMessage tone="success">
            If an account exists for {maskEmail(sentTo)}, we’ve sent a reset link. It works for {RESET_LINK_MINUTES} minutes.
          </FormMessage>
          <p className="auth-form__aside">
            Nothing arrived? Check your spam folder, or use a different address.
          </p>
          <SubmitButton type="button" variant="secondary" onClick={() => { setSentTo(''); setEmail('') }}>
            Use a different email
          </SubmitButton>
          <p className="auth-form__aside auth-form__aside--center"><Link to="/sign-in">Back to sign in</Link></p>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout
      title="Reset your password"
      intro="Enter your email address and we’ll send you a link to choose a new password."
      alt={{ prompt: 'Remembered it?', label: 'Sign in', to: '/sign-in' }}
    >
      <form ref={formRef} className="auth-form" onSubmit={handleSubmit} noValidate>
        {failure && <FormMessage tone="error" title={failure.title}>{failure.detail}</FormMessage>}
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
          error={error}
        />
        <SubmitButton loading={loading} loadingLabel="Sending link…">
          {failure ? 'Try again' : 'Send reset link'}
        </SubmitButton>
        <p className="auth-form__aside auth-form__aside--center"><Link to="/sign-in">Back to sign in</Link></p>
      </form>
    </AuthLayout>
  )
}
