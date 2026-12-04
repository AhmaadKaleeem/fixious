import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router'
import AuthLayout from './AuthLayout.jsx'
import FormMessage from './components/FormMessage.jsx'
import ResendVerification from './components/ResendVerification.jsx'
import SubmitButton from './components/SubmitButton.jsx'
import { VERIFICATION_LINK_MINUTES, classifyTokenError, confirmEmail } from './authApi.js'
import { maskEmail } from './validation.js'

const ALT_SIGN_IN = { prompt: 'Already verified?', label: 'Sign in', to: '/sign-in' }

export default function VerifyEmailPage() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token')
  return token ? <ConfirmLink token={token} /> : <AwaitingVerification />
}

// Shown right after registering, or when someone opens /verify-email with no link.
function AwaitingVerification() {
  const location = useLocation()
  const email = location.state?.email
  const arrivedFromSignUp = Boolean(email)

  return (
    <AuthLayout title="Check your email" alt={ALT_SIGN_IN}>
      {email ? (
        <>
          <p className="auth-main__intro auth-main__intro--flush">
            We sent a verification link to <strong>{maskEmail(email)}</strong>. Open it to finish setting up your account. The link works for {VERIFICATION_LINK_MINUTES} minutes.
          </p>
          <p className="auth-form__aside">Nothing arrived? Check your spam folder, then resend the link.</p>
          <ResendVerification email={email} startCoolingDown={arrivedFromSignUp} />
        </>
      ) : (
        <>
          <p className="auth-main__intro auth-main__intro--flush">
            Open the link in your verification email to confirm your address. Can’t find it? Enter your email and we’ll send a new one.
          </p>
          <ResendVerification />
        </>
      )}
    </AuthLayout>
  )
}

const LINK_STATES = {
  expired: {
    title: 'This link has expired',
    body: `Verification links last ${VERIFICATION_LINK_MINUTES} minutes. Request a new one below.`,
  },
  invalid: {
    title: 'This link can’t be used',
    body: 'It was already used, or a newer link replaced it. Request a new one below, or sign in if you’ve already verified.',
  },
}

function ConfirmLink({ token }) {
  const navigate = useNavigate()
  const started = useRef(false)
  const [status, setStatus] = useState('verifying')

  const confirm = useCallback(async () => {
    setStatus('verifying')
    try {
      await confirmEmail(token)
      setStatus('verified')
    } catch (error) {
      setStatus(classifyTokenError(error))
    }
  }, [token])

  // The token is single-use, so guard against React StrictMode running this twice in development.
  useEffect(() => {
    if (started.current) return
    started.current = true
    confirm()
  }, [confirm])

  if (status === 'verifying') {
    return (
      <AuthLayout title="Verifying your email">
        <FormMessage tone="info">Checking your link.</FormMessage>
      </AuthLayout>
    )
  }

  if (status === 'verified') {
    return (
      <AuthLayout title="Email verified">
        <div className="auth-form">
          <FormMessage tone="success">Your email is confirmed.</FormMessage>
          <SubmitButton type="button" onClick={() => navigate('/sign-in', { state: { notice: 'email-verified' } })}>
            Continue to sign in
          </SubmitButton>
        </div>
      </AuthLayout>
    )
  }

  if (status === 'retry') {
    return (
      <AuthLayout title="We couldn’t check this link" alt={ALT_SIGN_IN}>
        <div className="auth-form">
          <FormMessage tone="error">
            We couldn’t check the link, so it’s still valid. Try again.
          </FormMessage>
          <SubmitButton type="button" onClick={confirm}>Try again</SubmitButton>
        </div>
      </AuthLayout>
    )
  }

  const state = LINK_STATES[status]
  return (
    <AuthLayout title={state.title} alt={ALT_SIGN_IN}>
      <p className="auth-main__intro auth-main__intro--flush">{state.body}</p>
      <ResendVerification />
      <p className="auth-form__aside auth-form__aside--center"><Link to="/sign-in">Back to sign in</Link></p>
    </AuthLayout>
  )
}
