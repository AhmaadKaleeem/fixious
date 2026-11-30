import { Link } from 'react-router'
import fixiousLogo from '../../../../Assets/fixious-logo-primary.png'
import fixiousReverseLogo from '../../../../Assets/fixious-logo-reverse.png'
import './PortalPlaceholder.css'

export default function PortalPlaceholder() {
  return (
    <div className="portal-placeholder">
      <a className="skip-link" href="#portal-main">Skip to content</a>
      <header className="portal-placeholder__header">
        <Link className="portal-placeholder__brand" to="/" aria-label="Fixious home">
          <img src={fixiousLogo} alt="Fixious" width="2472" height="558" />
        </Link>
        <span className="portal-placeholder__label">Account</span>
      </header>

      <main id="portal-main" className="portal-placeholder__main">
        <div className="portal-placeholder__content">
          <p className="portal-placeholder__eyebrow">Your Fixious account</p>
          <h1>Your account is not available yet.</h1>
          <p>
            You cannot sign in or open your account yet. Return to the public site for now.
          </p>
          <Link className="button button--primary" to="/">Back to home</Link>
        </div>
      </main>

      <footer className="portal-placeholder__footer">
        <img src={fixiousReverseLogo} alt="Fixious" width="2472" height="558" />
        <p>Report local problems and find volunteer activities in Islamabad and Rawalpindi.</p>
      </footer>
    </div>
  )
}
