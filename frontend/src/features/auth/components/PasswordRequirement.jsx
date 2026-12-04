import { PASSWORD_MIN_LENGTH } from '../validation.js'

// One requirement, not a rules checklist. Met state is text plus a circle shape, never colour alone.
export default function PasswordRequirement({ password }) {
  const met = password.length >= PASSWORD_MIN_LENGTH
  return (
    <span className="auth-requirement" data-met={met ? 'true' : 'false'}>
      <span className="auth-requirement__shape" aria-hidden="true" />
      <span>
        {PASSWORD_MIN_LENGTH} or more characters. A short phrase of several words works well.
        <span className="visually-hidden">{met ? ' Requirement met.' : ' Requirement not met yet.'}</span>
      </span>
    </span>
  )
}
