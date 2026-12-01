import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import fixiousLogo from '../../../../Assets/fixious-logo-primary.png'
import fixiousReverseLogo from '../../../../Assets/fixious-logo-reverse.png'
import heroPhoto from '../../../../Assets/hero_img.webp'
import './DesignExploration.css'

const destinations = [
  { id: 'home', label: 'Home' },
  { id: 'reporting', label: 'Reporting' },
  { id: 'community', label: 'Community activities' },
]

function Logo({ reverse = false }) {
  return (
    <Link className="explore-logo" to="/" aria-label="Fixious home">
      <img src={reverse ? fixiousReverseLogo : fixiousLogo} alt="Fixious" />
    </Link>
  )
}

function ReportAction({ dark = false }) {
  return (
    <Link className={dark ? 'explore-action explore-action--dark' : 'explore-action'} to="/sign-in">
      Report an issue <span aria-hidden="true">→</span>
    </Link>
  )
}

function AccountActions({ dark = false }) {
  return (
    <div className={dark ? 'account-actions account-actions--dark' : 'account-actions'}>
      <Link to="/sign-in" className="explore-sign-in">Sign in</Link>
      <ReportAction dark={dark} />
    </div>
  )
}

function DestinationChoices({ active, onChange, className = '' }) {
  return (
    <div className={`destination-choices ${className}`} role="group" aria-label="Select preview destination">
      {destinations.map((destination) => (
        <button
          key={destination.id}
          type="button"
          aria-pressed={active === destination.id}
          onPointerEnter={() => onChange(destination.id)}
          onFocus={() => onChange(destination.id)}
          onClick={() => onChange(destination.id)}
        >
          {destination.label}
        </button>
      ))}
    </div>
  )
}

function CivicSign() {
  return (
    <svg viewBox="0 0 52 52" aria-hidden="true">
      <path d="M25 27v19M18 46h14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M12 8h27l-5 10 5 9H12z" fill="var(--amber)" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M18 17h13m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function CivicGlyph({ destination }) {
  if (destination === 'reporting') {
    return <path d="M24 4 39 12v12c0 9-6 15-15 20C15 39 9 33 9 24V12L24 4Zm0 10v12m0 7v.5" />
  }

  if (destination === 'community') {
    return <path d="M16 20a6 6 0 1 0 0-12 6 6 0 0 0 0 12Zm16 0a6 6 0 1 0 0-12 6 6 0 0 0 0 12ZM4 39c0-7 5-11 12-11s12 4 12 11v3H4v-3Zm20 3v-3c0-5-2-8-6-10 2-1 5-1 8-1 7 0 12 4 12 11v3H24Z" />
  }

  return <path d="M7 40V19L24 7l17 12v21H7Zm8 0V27h18v13M18 20h.1M30 20h.1" />
}

function ConceptHeading({ id, number, title, description }) {
  return (
    <div className="concept-heading">
      <p className="concept-heading__number">{number}</p>
      <div>
        <h2 id={id}>{title}</h2>
        <p>{description}</p>
      </div>
    </div>
  )
}

function CinematicConcept() {
  const [active, setActive] = useState('home')

  return (
    <section className="concept-row" aria-labelledby="cinematic-title">
      <ConceptHeading
        id="cinematic-title"
        number="01"
        title="Cinematic Floating"
        description="A light floating bar with a quiet entrance and a little depth."
      />
      <div className="concept-preview concept-preview--cinematic">
        <nav className="cinematic-bar" aria-label="Cinematic navigation preview">
          <Logo />
          <DestinationChoices active={active} onChange={setActive} />
          <AccountActions />
        </nav>
      </div>
    </section>
  )
}

function EditorialConcept() {
  const [active, setActive] = useState('home')
  const activeIndex = destinations.findIndex((destination) => destination.id === active)

  return (
    <section className="concept-row" aria-labelledby="editorial-title">
      <ConceptHeading
        id="editorial-title"
        number="02"
        title="Editorial Flow"
        description="A small civic wayfinding sign travels between the real Fixious destinations."
      />
      <div className="concept-preview concept-preview--editorial">
        <nav className="editorial-bar" aria-label="Editorial navigation preview">
          <Logo />
          <span className="editorial-divider" aria-hidden="true" />
          <div className="editorial-destinations" style={{ '--active-offset': `${(activeIndex * 100) / 3}%` }}>
            <span className="editorial-marker" aria-hidden="true"><CivicSign /></span>
            <DestinationChoices active={active} onChange={setActive} />
          </div>
          <AccountActions />
        </nav>
      </div>
    </section>
  )
}

function MagneticConcept() {
  const [active, setActive] = useState('home')
  const activeIndex = destinations.findIndex((destination) => destination.id === active)

  const moveWithPointer = (event) => {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const bounds = event.currentTarget.getBoundingClientRect()
    const offsetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 5
    const offsetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 4
    event.currentTarget.style.setProperty('--magnetic-x', `${offsetX}px`)
    event.currentTarget.style.setProperty('--magnetic-y', `${offsetY}px`)
  }

  const resetPointer = (event) => {
    event.currentTarget.style.removeProperty('--magnetic-x')
    event.currentTarget.style.removeProperty('--magnetic-y')
  }

  return (
    <section className="concept-row" aria-labelledby="magnetic-title">
      <ConceptHeading
        id="magnetic-title"
        number="03"
        title="Magnetic Interactive"
        description="A Forest navigation bar with a moving Amber state and restrained cursor response."
      />
      <div className="concept-preview concept-preview--magnetic">
        <nav className="magnetic-bar" aria-label="Magnetic navigation preview">
          <Logo reverse />
          <div className="magnetic-destinations" style={{ '--active-offset': `${(activeIndex * 100) / 3}%` }}>
            <span className="magnetic-indicator" aria-hidden="true" />
            {destinations.map((destination) => (
              <button
                key={destination.id}
                className="magnetic-choice"
                type="button"
                aria-pressed={active === destination.id}
                onPointerEnter={() => setActive(destination.id)}
                onPointerMove={moveWithPointer}
                onPointerLeave={resetPointer}
                onFocus={() => setActive(destination.id)}
                onClick={() => setActive(destination.id)}
              >
                {destination.label}
              </button>
            ))}
          </div>
          <AccountActions dark />
        </nav>
      </div>
    </section>
  )
}

function FullScreenConcept() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  const closeMenu = () => setOpen(false)

  return (
    <section className="concept-row" aria-labelledby="fullscreen-title">
      <ConceptHeading
        id="fullscreen-title"
        number="04"
        title="Full-Screen Navigation"
        description="An immersive menu that gives civic routes room to breathe. Open it to compare."
      />
      <div className="concept-preview concept-preview--fullscreen">
        <nav className="fullscreen-bar" aria-label="Full-screen navigation preview">
          <Logo />
          <span className="fullscreen-bar__note">Public navigation</span>
          <Link className="fullscreen-sign-in" to="/sign-in">Sign in</Link>
          <button
            className="fullscreen-menu-button"
            type="button"
            aria-expanded={open}
            aria-controls="exploration-fullscreen-menu"
            onClick={() => setOpen(true)}
          >
            Open menu <span aria-hidden="true">↗</span>
          </button>
        </nav>
      </div>

      <dialog
        id="exploration-fullscreen-menu"
        ref={dialogRef}
        className="fullscreen-dialog"
        aria-labelledby="fullscreen-menu-title"
        onClose={closeMenu}
        onCancel={(event) => {
          event.preventDefault()
          closeMenu()
        }}
      >
        <div className="fullscreen-dialog__top">
          <Logo />
          <button className="fullscreen-menu-button fullscreen-menu-button--close" type="button" onClick={closeMenu}>
            Close <span aria-hidden="true">×</span>
          </button>
        </div>
        <div className="fullscreen-dialog__body">
          <div className="fullscreen-dialog__content">
            <h3 id="fullscreen-menu-title">Where would you like to begin?</h3>
            <DestinationChoices active={active} onChange={(destination) => {
              setActive(destination)
              closeMenu()
            }} className="fullscreen-dialog__choices" />
            <ReportAction />
          </div>
          <div className="fullscreen-photo">
            <div className="fullscreen-photo__circle" aria-hidden="true" />
            <img src={heroPhoto} alt="Illustrative photograph of a woman with Faisal Mosque and Margalla Hills behind her." />
          </div>
        </div>
      </dialog>
    </section>
  )
}

function ExperimentalConcept() {
  const [active, setActive] = useState('home')
  const activeIndex = destinations.findIndex((destination) => destination.id === active)

  return (
    <section className="concept-row" aria-labelledby="experimental-title">
      <ConceptHeading
        id="experimental-title"
        number="05"
        title="Experimental Motion"
        description="An Amber civic marker moves and changes form with the selected destination."
      />
      <div className="concept-preview concept-preview--experimental">
        <nav className="experimental-bar" aria-label="Experimental navigation preview">
          <Logo />
        <div className="experimental-destinations" style={{ '--active-offset': `${(activeIndex * 100) / 3}%` }}>
            <span className={`experimental-marker experimental-marker--${active}`} aria-hidden="true">
              <svg viewBox="0 0 48 48" focusable="false">
                <CivicGlyph destination={active} />
              </svg>
            </span>
            <DestinationChoices active={active} onChange={setActive} />
          </div>
          <AccountActions />
        </nav>
      </div>
    </section>
  )
}

export default function DesignExploration() {
  return (
    <main className="design-exploration">
      <header className="exploration-header">
        <Logo />
        <Link to="/" className="exploration-back">Back to landing page</Link>
      </header>
      <div className="exploration-intro">
        <p className="exploration-kicker">Navigation study</p>
        <h1>Five ways to move through Fixious.</h1>
        <p>
          Compare five motion directions using the real public destinations. Select a label to preview its active state;
          the Amber report action opens the current sign-in placeholder.
        </p>
      </div>
      <div className="concept-list">
        <CinematicConcept />
        <EditorialConcept />
        <MagneticConcept />
        <FullScreenConcept />
        <ExperimentalConcept />
      </div>
      <footer className="exploration-footer">
        <Logo reverse />
        <p>These are navigation prototypes. None is selected as the production design yet.</p>
      </footer>
    </main>
  )
}
