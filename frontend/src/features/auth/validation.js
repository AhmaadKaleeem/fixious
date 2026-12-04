// Client-side checks only. The API stays the authority; these catch typos early.
// Password rule comes from SYSTEM_DESIGN.md §13.1: minimum 12, maximum 128, passphrases allowed.

export const PASSWORD_MIN_LENGTH = 12
export const PASSWORD_MAX_LENGTH = 128

const NAME_MIN_LENGTH = 2
const NAME_MAX_LENGTH = 80
const EMAIL_MAX_LENGTH = 254
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateFullName(value) {
  const name = value.trim()
  if (!name) return 'Enter your full name.'
  if (name.length < NAME_MIN_LENGTH) return 'Enter your full name, at least 2 characters.'
  if (name.length > NAME_MAX_LENGTH) return `Use ${NAME_MAX_LENGTH} characters or fewer.`
  return ''
}

export function validateEmail(value) {
  const email = value.trim()
  if (!email) return 'Enter your email address.'
  if (email.length > EMAIL_MAX_LENGTH || !EMAIL_PATTERN.test(email)) {
    return 'Enter an email address like name@example.com.'
  }
  return ''
}

// Signing in only needs a value. Never apply the new-password rule to an existing password.
export function validateExistingPassword(value) {
  return value ? '' : 'Enter your password.'
}

export function validateNewPassword(value) {
  if (!value) return 'Create a password.'
  if (value.length < PASSWORD_MIN_LENGTH) {
    return `Use at least ${PASSWORD_MIN_LENGTH} characters. You have ${value.length}.`
  }
  if (value.length > PASSWORD_MAX_LENGTH) return `Use ${PASSWORD_MAX_LENGTH} characters or fewer.`
  return ''
}

export function validatePasswordConfirmation(password, confirmation) {
  if (!confirmation) return 'Enter your password again to confirm it.'
  if (password !== confirmation) return 'The passwords do not match.'
  return ''
}

export function maskEmail(value) {
  const email = value.trim()
  const at = email.lastIndexOf('@')
  if (at < 1) return email
  const local = email.slice(0, at)
  const domain = email.slice(at + 1)
  return `${local[0]}${'*'.repeat(Math.min(Math.max(local.length - 1, 2), 6))}@${domain}`
}

// Returns the first field name (in the given order) that has an error, or undefined.
export function firstInvalidField(errors, order) {
  return order.find((name) => errors[name])
}
