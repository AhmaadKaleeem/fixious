import { useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import AuthLayout from './AuthLayout.jsx'
import FormMessage from './components/FormMessage.jsx'
import GoogleButton from './components/GoogleButton.jsx'
import PasswordField from './components/PasswordField.jsx'
import SubmitButton from './components/SubmitButton.jsx'
import TextField from './components/TextField.jsx'
import { describeAuthError, signIn } from './authApi.js'
import { focusFirstInvalid } from './focusFirstInvalid.js'
import { validateEmail, validateExistingPassword } from './validation.js'

const NOTICES = {
  'password-reset': 'Your password was updated. Sign in with your new password.',
  'email-verified': 'Your email is verified. Sign in to continue.',
}

export default function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const formRef = useRef(null)
  const submitting = useRef(false)
  const notice = NOTICES[location.state?.notice]

  const [email, setEmail] = useState(location.state?.email ?? '')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [failure, setFailure] = useState(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    if (submitting.current) return

    const nextErrors = {
      email: validateEmail(email),
      password: validateExistingPassword(password),
    }
    setErrors(nextErrors)
    setFailure(null)
    if (nextErrors.email || nextErrors.password) {
      focusFirstInvalid(formRef.current)
      return
    }

    submitting.current = true
    setLoading(true)
    try {
      await signIn({ email: email.trim(), password })
      // The portal is still a placeholder; it does not read any session yet.
      navigate('/portal', { replace: true })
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
      title="Sign in"
      intro="Use the email and password you registered with."
      alt={{ prompt: 'New to Fixious?', label: 'Create an account', to: '/sign-up' }}
    >
      <form ref={formRef} className="auth-form" onSubmit={handleSubmit} noValidate>
        {notice && !failure && <FormMessage tone="success">{notice}</FormMessage>}
        {failure && (
          <FormMessage tone="error" title={failure.title}>
            {failure.kind === 'invalid-credentials' && (
              <>
                Check both, or <Link to="/forgot-password">reset your password</Link>. Not confirmed yet? <Link to="/verify-email">Get a new link</Link>.
              </>
            )}
            {failure.detail}
          </FormMessage>
        )}

        <TextField
          label="Email address"
          name="email"
          type="email"
          autoComplete="username"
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
          autoComplete="current-password"
          value={password}
          onChange={setPassword}
          error={errors.password}
        />

        <p className="auth-form__aside"><Link to="/forgot-password">Forgot your password?</Link></p>

        <SubmitButton loading={loading} loadingLabel="Signing in…">Sign in</SubmitButton>
      </form>
      <GoogleButton onFailure={setFailure} />
    </AuthLayout>
  )
}
