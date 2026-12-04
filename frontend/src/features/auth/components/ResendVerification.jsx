import { useEffect, useRef, useState } from 'react'
import FormMessage from './FormMessage.jsx'
import SubmitButton from './SubmitButton.jsx'
import TextField from './TextField.jsx'
import { VERIFICATION_LINK_MINUTES, describeAuthError, requestVerificationEmail } from '../authApi.js'
import { validateEmail } from '../validation.js'

// Courtesy delay in the UI. The API's own rate limit (3 per account per hour) still applies.
const COOLDOWN_SECONDS = 60

// Resends the verification link. Pass `email` when it is known; otherwise the person types it.
export default function ResendVerification({ email: knownEmail, startCoolingDown = false }) {
  const [typedEmail, setTypedEmail] = useState('')
  const [fieldError, setFieldError] = useState('')
  const [failure, setFailure] = useState(null)
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [cooldownEnd, setCooldownEnd] = useState(() => (startCoolingDown ? Date.now() + COOLDOWN_SECONDS * 1000 : 0))
  const [secondsLeft, setSecondsLeft] = useState(() => (startCoolingDown ? COOLDOWN_SECONDS : 0))
  const submitting = useRef(false)

  useEffect(() => {
    if (!cooldownEnd) return undefined
    const tick = () => {
      const remaining = Math.max(0, Math.ceil((cooldownEnd - Date.now()) / 1000))
      setSecondsLeft(remaining)
      if (remaining === 0) setCooldownEnd(0)
    }
    tick()
    const timer = setInterval(tick, 1000)
    return () => clearInterval(timer)
  }, [cooldownEnd])

  const cooling = secondsLeft > 0
  const email = knownEmail ?? typedEmail

  async function handleSubmit(event) {
    event.preventDefault()
    if (submitting.current || cooling) return

    const emailError = knownEmail ? '' : validateEmail(typedEmail)
    setFieldError(emailError)
    setFailure(null)
    if (emailError) return

    submitting.current = true
    setLoading(true)
    setSent(false)
    try {
      await requestVerificationEmail(email.trim())
      setSent(true)
      setCooldownEnd(Date.now() + COOLDOWN_SECONDS * 1000)
    } catch (error) {
      setFailure(describeAuthError(error))
    } finally {
      submitting.current = false
      setLoading(false)
    }
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit} noValidate>
      {sent && (
        <FormMessage tone="success">
          If this address is waiting to be confirmed, we’ve sent a new link. Only the newest one works, for {VERIFICATION_LINK_MINUTES} minutes.
        </FormMessage>
      )}
      {failure && <FormMessage tone="error" title={failure.title}>{failure.detail}</FormMessage>}

      {!knownEmail && (
        <TextField
          label="Email address"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          autoCapitalize="none"
          spellCheck={false}
          value={typedEmail}
          onChange={setTypedEmail}
          error={fieldError}
        />
      )}

      <SubmitButton
        variant={knownEmail ? 'secondary' : 'primary'}
        loading={loading}
        loadingLabel="Sending link…"
        disabled={cooling}
      >
        {cooling ? `Resend available in ${secondsLeft}s` : sent || failure ? 'Resend link' : knownEmail ? 'Resend link' : 'Send a new link'}
      </SubmitButton>
    </form>
  )
}
