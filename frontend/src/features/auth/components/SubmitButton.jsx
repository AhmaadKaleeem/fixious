// aria-disabled (not disabled) keeps keyboard focus on the button while a request runs.
// The click is swallowed, so a second press cannot submit twice.
export default function SubmitButton({ children, loading, loadingLabel, variant = 'primary', type = 'submit', ...buttonProps }) {
  return (
    <button
      {...buttonProps}
      type={type}
      className={`auth-button auth-button--${variant}`}
      aria-disabled={loading || buttonProps.disabled ? 'true' : undefined}
      onClick={(event) => {
        if (loading || buttonProps.disabled) {
          event.preventDefault()
          return
        }
        buttonProps.onClick?.(event)
      }}
    >
      {loading && <span className="auth-button__spinner" aria-hidden="true" />}
      <span>{loading ? loadingLabel : children}</span>
    </button>
  )
}
