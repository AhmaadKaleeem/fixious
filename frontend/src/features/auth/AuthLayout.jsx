import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import heroPhoto from '../../../../Assets/auth-hero-optimized.webp'
import './auth.css'

const primaryLogo = '/fixious-logo-primary.webp'

// Shared frame for every auth screen: full-bleed Forest half beside a Mist form panel on desktop, single Mist column on mobile.
// `alt` is the link to the neighbouring auth screen shown top-right.
export default function AuthLayout({ title, intro, alt, children }) {
  const headingRef = useRef(null)

  useEffect(() => {
    const previousTitle = document.title
    document.title = `${title} | Fixious`
    return () => { document.title = previousTitle }
  }, [title])

  // Move focus to the new heading when the screen or its state changes.
  useEffect(() => headingRef.current?.focus({ preventScroll: true }), [title])

  return (
    <div className="auth-shell">
      <a className="skip-link" href="#auth-main">Skip to form</a>

      <div className="auth-card">
      <aside className="auth-aside">
        <p className="auth-aside__title">
          <span>Report problems.</span>
          <span>Follow what’s recorded.</span>
        </p>
        <img className="auth-aside__photo" src={heroPhoto} alt="" width="1100" height="602" decoding="async" />
      </aside>

      <div className="auth-panel">
        <header className="auth-panel__bar">
          <Link className="auth-panel__brand" to="/" aria-label="Fixious home">
            <img src={primaryLogo} alt="Fixious" width="744" height="168" />
          </Link>
          {alt && (
            <p className="auth-panel__alt">
              {alt.prompt} <Link to={alt.to}>{alt.label}</Link>
            </p>
          )}
        </header>

        <main id="auth-main" className="auth-main">
          <div className="auth-main__inner">
            <h1 ref={headingRef} tabIndex={-1}>{title}</h1>
            {intro && <p className="auth-main__intro">{intro}</p>}
            {children}
          </div>
        </main>

        <footer className="auth-panel__footer">
          <Link to="/">Back to home</Link>
          <span>© 2026 Fixious</span>
        </footer>
      </div>
      </div>
    </div>
  )
}


