import { useState } from 'react'
import TextField from './TextField.jsx'

// Text "Show / Hide" toggle: the icon library is still deferred in DESIGN.md.
export default function PasswordField({ label, ...fieldProps }) {
  const [visible, setVisible] = useState(false)

  return (
    <TextField
      {...fieldProps}
      label={label}
      type={visible ? 'text' : 'password'}
      autoCapitalize="none"
      autoCorrect="off"
      spellCheck={false}
      trailing={(
        <button
          type="button"
          className="auth-field__toggle"
          aria-pressed={visible}
          aria-label={`${visible ? 'Hide' : 'Show'} ${label.toLowerCase()}`}
          onClick={() => setVisible((current) => !current)}
        >
          {visible ? 'Hide' : 'Show'}
        </button>
      )}
    />
  )
}
