// Inline status message: plain text, no box. The wording carries the meaning; errors also take the error colour on the title.
export default function FormMessage({ tone = 'info', title, children }) {
  return (
    <div
      className="auth-message"
      data-tone={tone}
      role={tone === 'error' ? 'alert' : 'status'}
    >
      {title && <p className="auth-message__title">{title}</p>}
      {children && <div className="auth-message__text">{children}</div>}
    </div>
  )
}
