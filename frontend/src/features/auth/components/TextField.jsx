import { useId } from 'react'

// Label above the input. Hint and error are wired in with aria-describedby.
export default function TextField({
  label,
  name,
  value,
  onChange,
  error,
  hint,
  trailing,
  type = 'text',
  ref,
  ...inputProps
}) {
  const id = useId()
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined

  return (
    <div className="auth-field" data-invalid={error ? 'true' : undefined}>
      <label className="auth-field__label" htmlFor={id}>{label}</label>
      <div className="auth-field__control">
        <input
          {...inputProps}
          ref={ref}
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describedBy}
          data-has-trailing={trailing ? 'true' : undefined}
        />
        {trailing}
      </div>
      {hint && <div id={hintId} className="auth-field__hint">{hint}</div>}
      {error && <p id={errorId} className="auth-field__error">{error}</p>}
    </div>
  )
}
