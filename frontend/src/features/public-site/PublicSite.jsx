import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import fixiousLogo from '../../../../assets/fixious-logo-primary.png'
import fixiousReverseLogo from '../../../../assets/fixious-logo-reverse.png'
import heroPhoto from '../../../../assets/hero_img.png'
import navBarPerson from '../../../../assets/nav_bar (4).png'
import cleanupTruck from '../../../../assets/recycling-van.svg'
import { createHeroPointerParallax, initLandingMotion } from './motion.js'
import './PublicSite.css'

function SplitWords({ text, accentWords = [] }) {
  const words = text.split(' ')
  const accentWordSet = new Set(accentWords)
  return words.map((word, index) => (
    <Fragment key={`${word}-${index}`}>
      <span className="word-mask">
        <span className={`word-inner${accentWordSet.has(word) ? ' word-inner--accent' : ''}`}>
          {accentWordSet.has(word) && <span className="word-inner__marker" aria-hidden="true" />}
          {word}
        </span>
      </span>
      {index < words.length - 1 ? ' ' : ''}
    </Fragment>
  ))
}

function SiteHeader({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(() => window.matchMedia('(min-width: 1200px)').matches)
  const [hoveredDestination, setHoveredDestination] = useState(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const menuToggle = useRef(null)
  const searchToggle = useRef(null)
  const searchInput = useRef(null)
  const navLinks = useRef(null)
  const linkRefs = useRef(new Map())
  const destinations = [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'report', label: 'Report a problem', to: '/sign-in' },
    { id: 'community', label: 'Activities', href: '#activities' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'resources', label: 'How it works', href: '#resources' },
  ]
  const destinationBySection = {
    home: 'home',
    activities: 'community',
    about: 'about',
    reporting: 'resources',
    privacy: 'resources',
  }
  const selectedDestination = destinationBySection[activeSection] ?? 'home'
  const currentDestination = hoveredDestination ?? selectedDestination
  const searchResults = destinations.filter(({ label }) => label.toLowerCase().includes(searchQuery.trim().toLowerCase()))

  const positionIndicator = (id) => {
    const link = linkRefs.current.get(id)
    const nav = navLinks.current
    if (!link || !nav) return
    const linkBounds = link.getBoundingClientRect()
    const navBounds = nav.getBoundingClientRect()
    const center = linkBounds.left - navBounds.left + linkBounds.width / 2
    nav.style.setProperty('--indicator-center', `${center}px`)
  }

  useLayoutEffect(() => {
    positionIndicator(currentDestination)
    const nav = navLinks.current
    if (!nav || typeof ResizeObserver === 'undefined') return undefined
    const observer = new ResizeObserver(() => positionIndicator(currentDestination))
    observer.observe(nav)
    return () => observer.disconnect()
  }, [currentDestination, menuOpen])

  useEffect(() => {
    if (searchOpen) searchInput.current?.focus()
  }, [searchOpen])

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 1200px)')
    const syncMenuToViewport = () => setMenuOpen(desktopQuery.matches)
    desktopQuery.addEventListener('change', syncMenuToViewport)
    return () => desktopQuery.removeEventListener('change', syncMenuToViewport)
  }, [])

  const selectDestination = () => {
    setSearchOpen(false)
    setHoveredDestination(null)
    if (window.matchMedia('(max-width: 1199px)').matches) {
      setMenuOpen(false)
      window.requestAnimationFrame(() => menuToggle.current?.focus())
    }
  }

  const toggleSectionSearch = () => {
    const nextSearchState = !searchOpen
    setSearchOpen(nextSearchState)
    if (nextSearchState && window.matchMedia('(max-width: 1199px)').matches) {
      setMenuOpen(true)
    }
  }

  const renderDestination = ({ id, label, href, to }) => {
    const props = {
      className: 'site-nav__link' + (currentDestination === id ? ' is-current' : ''),
      'aria-current': selectedDestination === id ? 'location' : undefined,
      ref: (element) => {
        if (element) linkRefs.current.set(id, element)
        else linkRefs.current.delete(id)
      },
      onPointerEnter: () => {
        setHoveredDestination(id)
        positionIndicator(id)
      },
      onFocus: () => {
        setHoveredDestination(id)
        positionIndicator(id)
      },
    }

    return to
      ? <Link key={id} {...props} to={to} onClick={selectDestination}>{label}</Link>
      : <a key={id} {...props} href={href} onClick={selectDestination}>{label}</a>
  }

  return (
    <header className="site-header">
      <div className="site-header__inner" data-menu-open={menuOpen} data-searching={searchOpen}>
        <Link className="brand-link" to="/" aria-label="Fixious home" onClick={() => selectDestination('home')}>
          <img src={fixiousLogo} alt="Fixious" width="2472" height="558" />
        </Link>

        <span className="site-header__figure" aria-hidden="true">
          <svg className="site-header__figure-svg" viewBox="270 320 330 205" role="presentation">
            <defs>
              <clipPath id="site-header-dome-clip">
                <path d="M280 413 A171 171 0 0 1 590 427 C560 462 505 497 440 512 C400 520 360 515 340 492 C322 470 305 428 280 413 Z" />
              </clipPath>
            </defs>
            <g clipPath="url(#site-header-dome-clip)">
              <path
                className="site-header__figure-fill"
                d="M280 413 A171 171 0 0 1 590 427 C560 462 505 497 440 512 C400 520 360 515 340 492 C322 470 305 428 280 413 Z"
              />
              <image
                className="site-header__figure-photo"
                href={navBarPerson}
                x="305"
                y="362"
                width="290"
                height="149"
                preserveAspectRatio="xMidYMax meet"
              />
            </g>
            <path
              className="site-header__figure-edge"
              d="M280 413 A171 171 0 0 1 590 427 C560 462 505 497 440 512 C400 520 360 515 340 492 C322 470 305 428 280 413 Z"
            />
          </svg>
        </span>

        <span className="site-header__divider" aria-hidden="true" />

        <nav
          className="site-nav"
          aria-label="Main navigation"
          onPointerLeave={() => setHoveredDestination(null)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setHoveredDestination(null)
          }}
        >
          <svg className="site-nav__road" viewBox="0 0 600 44" preserveAspectRatio="none" aria-hidden="true">
            <path fill="var(--amber)" d="M 20 42 Q 300 4 580 42 Q 300 8.5 20 42 Z" />
          </svg>
          <div
            id="site-navigation-links"
            ref={navLinks}
            className="site-nav__links"
            data-open={menuOpen}
          >
            <span className="site-nav__indicator" aria-hidden="true">
              <img src={cleanupTruck} alt="" width="112" height="37" />
            </span>
            {destinations.map(renderDestination)}
          </div>
          <div id="site-section-search" className="site-search-field" role="search">
            <label className="site-search__label" htmlFor="site-search-input">Search sections</label>
            <input
              ref={searchInput}
              id="site-search-input"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Escape') {
                  setSearchOpen(false)
                  searchToggle.current?.focus()
                }
              }}
              placeholder="Search pages and sections"
            />
            {searchOpen && searchQuery.trim() !== '' && (
              <div className="site-search__results" role="group" aria-label="Matching sections">
                {searchResults.map(({ id, label, href, to }) => to
                  ? <Link key={id} to={to} onClick={selectDestination}>{label}</Link>
                  : <a key={id} href={href} onClick={selectDestination}>{label}</a>)}
                {searchResults.length === 0 && <p role="status">No matching sections.</p>}
              </div>
            )}
          </div>
        </nav>

        <span className="site-header__divider site-header__divider--actions" aria-hidden="true" />

        <div className="site-header__actions">
          <button
            ref={searchToggle}
            className="site-search__toggle"
            type="button"
            aria-label={searchOpen ? 'Close section search' : 'Search sections'}
            aria-expanded={searchOpen}
            aria-controls="site-section-search"
            onClick={toggleSectionSearch}
          >
            {searchOpen ? (
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.3" /><path d="m15.5 15.5 4.1 4.1" /></svg>
            )}
          </button>
          <Link className="site-header__cta" to="/sign-in">Sign in</Link>
        </div>

        <button
          ref={menuToggle}
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="site-navigation-links"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          <span className="menu-toggle__lines" aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </div>
    </header>
  )
}
function BrandFooter({ showSectionLinks = true }) {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__main">
          <div className="site-footer__brand">
            <Link className="brand-link brand-link--footer" to="/" aria-label="Fixious home">
              <img src={fixiousReverseLogo} alt="Fixious" width="2472" height="558" />
            </Link>
            <p>Report local problems and find volunteer activities in Islamabad and Rawalpindi.</p>
          </div>
          {showSectionLinks && (
            <nav className="footer-nav" aria-label="Footer navigation">
              <div className="footer-nav__group">
                <h2>Explore</h2>
                <a href="#reporting">How it works</a>
                <a href="#activities">Volunteer activities</a>
              </div>
              <div className="footer-nav__group">
                <h2>Your Fixious</h2>
                <Link to="/sign-in">Sign in</Link>
                <Link to="/sign-in">Report a problem</Link>
              </div>
            </nav>
          )}
        </div>
        <div className="site-footer__bottom">
          <span>Fixious in Islamabad and Rawalpindi</span>
          {showSectionLinks && (
            <a className="footer-top-link" href="#home">
              Back to top
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M10 16V4m0 0L5 9m5-5 5 5" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </footer>
  )
}

export function LandingPage() {
  const [activeSection, setActiveSection] = useState('')
  const pageRef = useRef(null)
  const heroArtRef = useRef(null)
  const pageScrollbarRef = useRef(null)
  const pageScrollbarTrackRef = useRef(null)
  const pageScrollbarThumbRef = useRef(null)
  const scrollbarDragRef = useRef(null)
  const pointerHandlersRef = useRef({ onPointerMove: undefined, onPointerLeave: undefined })

  useEffect(() => {
    const sections = ['home', 'about', 'reporting', 'activities', 'privacy']
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    const updateActiveSection = () => {
      const scrollRoot = document.scrollingElement ?? document.documentElement
      const scrollRange = scrollRoot.scrollHeight - scrollRoot.clientHeight
      const scrollProgress = scrollRange > 0 ? Math.min(1, Math.max(0, scrollRoot.scrollTop / scrollRange)) : 0
      document.documentElement.style.setProperty('--page-scroll-progress', String(scrollProgress))

      const scrollbar = pageScrollbarRef.current
      const track = pageScrollbarTrackRef.current
      const thumb = pageScrollbarThumbRef.current
      if (scrollbar && track && thumb) {
        const trackHeight = track.clientHeight
        const thumbHeight = Math.min(trackHeight, Math.max(44, trackHeight * scrollRoot.clientHeight / scrollRoot.scrollHeight))
        const thumbTravel = Math.max(0, trackHeight - thumbHeight)
        const thumbScale = trackHeight > 0 ? thumbHeight / trackHeight : 1
        thumb.style.transform = `translateY(${thumbTravel * scrollProgress}px) scaleY(${thumbScale})`
        scrollbar.hidden = scrollRange <= 0
        scrollbar.setAttribute('aria-disabled', String(scrollRange <= 0))
        scrollbar.setAttribute('aria-valuenow', String(Math.round(scrollProgress * 100)))
        scrollbar.setAttribute('aria-valuetext', `${Math.round(scrollProgress * 100)}% of page`)
      }

      const atPageEnd = scrollRoot.scrollTop + scrollRoot.clientHeight >= scrollRoot.scrollHeight - 2
      const currentSection = atPageEnd
        ? sections.at(-1)
        : sections.filter((section) => section.getBoundingClientRect().top <= 140).at(-1)

      setActiveSection(currentSection?.id ?? '')
    }

    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)
    updateActiveSection()

    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [])

  const scrollFromPointer = (event, grabOffset) => {
    const track = pageScrollbarTrackRef.current
    const scrollRoot = document.scrollingElement ?? document.documentElement
    if (!track) return

    const trackRect = track.getBoundingClientRect()
    const thumbHeight = pageScrollbarThumbRef.current?.getBoundingClientRect().height ?? 0
    const thumbTravel = trackRect.height - thumbHeight
    const scrollRange = scrollRoot.scrollHeight - scrollRoot.clientHeight
    if (thumbTravel <= 0 || scrollRange <= 0) return

    const thumbOffset = Math.min(thumbTravel, Math.max(0, event.clientY - trackRect.top - grabOffset))
    scrollRoot.scrollTop = (thumbOffset / thumbTravel) * scrollRange
  }

  const handleScrollbarPointerDown = (event) => {
    if (event.button !== 0) return
    const thumb = pageScrollbarThumbRef.current
    const thumbRect = thumb?.getBoundingClientRect()
    const startedOnThumb = thumbRect && event.clientY >= thumbRect.top && event.clientY <= thumbRect.bottom
    const grabOffset = startedOnThumb ? event.clientY - thumbRect.top : (thumbRect?.height ?? 44) / 2

    scrollbarDragRef.current = { pointerId: event.pointerId, grabOffset }
    event.currentTarget.dataset.dragging = 'true'
    event.currentTarget.focus({ preventScroll: true })
    event.currentTarget.setPointerCapture(event.pointerId)
    scrollFromPointer(event, grabOffset)
    event.preventDefault()
  }

  const handleScrollbarPointerMove = (event) => {
    const drag = scrollbarDragRef.current
    if (drag?.pointerId === event.pointerId) scrollFromPointer(event, drag.grabOffset)
  }

  const handleScrollbarPointerEnd = (event) => {
    if (scrollbarDragRef.current?.pointerId !== event.pointerId) return
    scrollbarDragRef.current = null
    event.currentTarget.dataset.dragging = 'false'
  }

  const handleScrollbarKeyDown = (event) => {
    const scrollRoot = document.scrollingElement ?? document.documentElement
    const pageStep = scrollRoot.clientHeight * 0.85
    let nextScrollTop

    switch (event.key) {
      case 'ArrowDown': nextScrollTop = scrollRoot.scrollTop + 48; break
      case 'ArrowUp': nextScrollTop = scrollRoot.scrollTop - 48; break
      case 'PageDown': nextScrollTop = scrollRoot.scrollTop + pageStep; break
      case 'PageUp': nextScrollTop = scrollRoot.scrollTop - pageStep; break
      case 'Home': nextScrollTop = 0; break
      case 'End': nextScrollTop = scrollRoot.scrollHeight; break
      default: return
    }

    event.preventDefault()
    scrollRoot.scrollTop = nextScrollTop
  }

  useLayoutEffect(() => {
    document.documentElement.classList.add('fixious-custom-scrollbar')
    const cleanupMotion = initLandingMotion(pageRef.current)
    pointerHandlersRef.current = createHeroPointerParallax(heroArtRef.current)
    return () => {
      cleanupMotion()
      pointerHandlersRef.current = { onPointerMove: undefined, onPointerLeave: undefined }
      document.documentElement.classList.remove('fixious-custom-scrollbar')
    }
  }, [])

  return (
    <div ref={pageRef} className="landing-page">
      <div className="page-scroll-indicator" aria-hidden="true">
        <span className="page-scroll-indicator__fill" />
      </div>
      <div
        ref={pageScrollbarRef}
        className="page-scrollbar"
        role="scrollbar"
        aria-label="Page scroll position"
        aria-controls="main-content"
        aria-orientation="vertical"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow="0"
        aria-valuetext="0% of page"
        tabIndex={0}
        onKeyDown={handleScrollbarKeyDown}
        onPointerDown={handleScrollbarPointerDown}
        onPointerMove={handleScrollbarPointerMove}
        onPointerUp={handleScrollbarPointerEnd}
        onPointerCancel={handleScrollbarPointerEnd}
        onLostPointerCapture={handleScrollbarPointerEnd}
      >
        <span ref={pageScrollbarTrackRef} className="page-scrollbar__track" aria-hidden="true">
          <span ref={pageScrollbarThumbRef} className="page-scrollbar__thumb" />
        </span>
      </div>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader activeSection={activeSection} />

      <main id="main-content">
        <section id="home" className="hero-section" aria-labelledby="hero-title">
          <div className="hero-layout page-wrap">
            <div className="hero-copy">
              <h1 id="hero-title">
                <SplitWords text="See a problem? Report it and check for updates." accentWords={['Report']} />
              </h1>
              <p id="about" className="hero-description">
                Report local problems in Islamabad and Rawalpindi. Check for updates when responsible teams add them. Find volunteer activities posted by organizations approved by Fixious.
              </p>
              <div className="hero-actions">
                <Link className="button button--primary" to="/sign-in">
                  <span>Report a problem</span>
                </Link>
                <a className="button button--text" href="#activities">Find volunteer activities</a>
              </div>
            </div>

            <div
              ref={heroArtRef}
              className="hero-art"
              onPointerMove={(event) => pointerHandlersRef.current.onPointerMove?.(event)}
              onPointerLeave={() => pointerHandlersRef.current.onPointerLeave?.()}
            >
              <div className="hero-art__circle" aria-hidden="true" />
              <svg className="hero-art__ring" viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="50" r="49" pathLength="308" />
              </svg>
              <span className="hero-art__orbiting-dot" aria-hidden="true"><i /></span>
              <div className="hero-art__scroll-layer">
                <div className="hero-art__mouse-layer">
                  <div className="hero-art__float-layer">
                    <img
                      className="hero-art__photo"
                      src={heroPhoto}
                      alt="Illustrative photograph of a woman in traditional Pakistani clothing with Faisal Mosque and Margalla Hills behind her."
                      width="1230"
                      height="1278"
                      fetchPriority="high"
                      decoding="async"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="reporting" className="reporting-section" aria-labelledby="reporting-title">
          <div className="page-wrap reporting-layout">
            <div className="reporting-intro">
              <h2 id="reporting-title">
                <SplitWords text="Know what has happened to your report." />
              </h2>
              <p>
                Responsible teams can review reports and add updates. Fixious shows the latest status recorded for each report.
              </p>
            </div>
            <ol id="resources" className="reporting-steps">
              <li>
                <span className="reporting-step__number" aria-hidden="true">01</span>
                <div>
                  <h3>Describe the problem</h3>
                  <p>Tell Fixious what you saw and where it happened.</p>
                </div>
              </li>
              <li>
                <span className="reporting-step__number" aria-hidden="true">02</span>
                <div>
                  <h3>Review and next steps</h3>
                  <p>When a report is reviewed, the team records what happens next.</p>
                </div>
              </li>
              <li>
                <span className="reporting-step__number" aria-hidden="true">03</span>
                <div>
                  <h3>Follow updates</h3>
                  <p>Check the latest status and notes recorded for the report.</p>
                </div>
              </li>
            </ol>
          </div>
        </section>
        <section id="activities" className="activities-section" aria-labelledby="activities-title">
          <div className="page-wrap activities-layout">
            <div>
              <h2 id="activities-title">
                <SplitWords text="Find local ways to help." />
              </h2>
              <p>
                Organizations approved by Fixious share volunteer activities. Choose one and send a request to join.
              </p>
            </div>
            <div className="activities-note">
              <p className="activities-note__lead">A request does not reserve a place.</p>
              <p>
                The organization reviews each request. Your place is confirmed only after it is approved and space is available.
              </p>
            </div>
          </div>
        </section>

        <section id="privacy" className="privacy-section" aria-labelledby="privacy-title">
          <div className="page-wrap privacy-layout">
            <h2 id="privacy-title">Public reports keep personal details private.</h2>
            <p>Report views never show a reporter’s identity or contact details. Updates stay focused on the issue and information recorded by responsible teams.</p>
          </div>
        </section>
      </main>

      <BrandFooter />
    </div>
  )
}

export function SignInPlaceholder() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header site-header--simple">
        <div className="site-header__inner">
          <Link className="brand-link" to="/" aria-label="Fixious home">
            <img src={fixiousLogo} alt="Fixious" width="2472" height="558" />
          </Link>
          <Link className="sign-in-return" to="/">Back to home</Link>
        </div>
      </header>
      <main id="main-content" className="sign-in-notice">
        <div className="sign-in-notice__content">
          <h1>Sign-in is not available yet.</h1>
          <p>
            You cannot sign in or submit a report yet. Return to the Fixious home page for now.
          </p>
          <Link className="button button--primary" to="/">Back to home</Link>
        </div>
      </main>
      <BrandFooter showSectionLinks={false} />
    </>
  )
}
