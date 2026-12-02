import { Fragment, useEffect, useRef, useState } from 'react'
import { preload } from 'react-dom'
import { Link } from 'react-router'
const fixiousLogo = '/fixious-logo-primary.webp'
const fixiousReverseLogo = '/fixious-logo-reverse.webp'
import heroPhoto from '../../../../Assets/hero_img-optimized.webp'
import navBarPerson from '../../../../Assets/nav_bar (4).webp'
import blockedDrainPhoto from '../../../../Assets/05_waste_blocked_storm_drain-optimized.webp'
import sanitationWorkerPhoto from '../../../../Assets/01_sanitation_worker_clearing_blocked_drain-optimized.webp'
import collectionTruckPhoto from '../../../../Assets/04_waste_collection_truck_and_dumping-optimized.webp'
import './PublicSite.css'

function useImageLoadingState() {
  const imageRef = useRef(null)
  const [imageState, setImageState] = useState('loading')

  useEffect(() => {
    const image = imageRef.current
    if (!image?.complete) return
    setImageState(image.naturalWidth > 0 ? 'ready' : 'error')
  }, [])

  return {
    imageRef,
    imageState,
    markImageReady: () => setImageState('ready'),
    markImageFailed: () => setImageState('error'),
  }
}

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

function ReportProblemLink({ className = '', status }) {
  return (
    <Link className={`button button--primary report-entry-button ${className}`.trim()} to="/sign-in">
      <span className="report-entry-button__copy">
        <span className="report-entry-button__label">Report a problem</span>
        {status && <span className="report-entry-button__status">{status}</span>}
      </span>
      <span className="report-entry-button__arrow" aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d="M5 12h13m-5-6 6 6-6 6" /></svg>
      </span>
    </Link>
  )
}

function SiteHeader({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(() => window.matchMedia('(min-width: 1200px)').matches)
  const [isScrolled, setIsScrolled] = useState(() => window.scrollY > 72)
  const [hoveredDestination, setHoveredDestination] = useState(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const menuToggle = useRef(null)
  const searchToggle = useRef(null)
  const searchInput = useRef(null)
  const headerPortrait = useImageLoadingState()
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
    'report-callout': 'report',
    'civic-roles': 'community',
  }
  const selectedDestination = destinationBySection[activeSection] ?? 'home'
  const currentDestination = hoveredDestination ?? selectedDestination
  const searchResults = destinations.filter(({ label }) => label.toLowerCase().includes(searchQuery.trim().toLowerCase()))

  useEffect(() => {
    if (searchOpen) searchInput.current?.focus()
  }, [searchOpen])

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 1200px)')
    const syncMenuToViewport = () => setMenuOpen(desktopQuery.matches)
    desktopQuery.addEventListener('change', syncMenuToViewport)
    return () => desktopQuery.removeEventListener('change', syncMenuToViewport)
  }, [])

  useEffect(() => {
    let scheduled = false
    const updateScrollState = () => {
      if (scheduled) return
      scheduled = true
      window.requestAnimationFrame(() => {
        const scrollY = window.scrollY
        setIsScrolled((wasScrolled) => wasScrolled ? scrollY > 24 : scrollY > 72)
        scheduled = false
      })
    }

    window.addEventListener('scroll', updateScrollState, { passive: true })
    return () => window.removeEventListener('scroll', updateScrollState)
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
      onPointerEnter: () => setHoveredDestination(id),
      onFocus: () => setHoveredDestination(id),
    }

    return to
      ? <Link key={id} {...props} to={to} onClick={selectDestination}>{label}</Link>
      : <a key={id} {...props} href={href} onClick={selectDestination}>{label}</a>
  }

  return (
    <header className="site-header" data-scrolled={isScrolled}>
      <div className="site-header__inner" data-menu-open={menuOpen} data-searching={searchOpen}>
        <Link className="brand-link" to="/" aria-label="Fixious home" onClick={() => selectDestination('home')}>
          <img src={fixiousLogo} alt="Fixious" width="744" height="168" />
        </Link>

        <span className="site-header__figure" data-image-state={headerPortrait.imageState} aria-hidden="true">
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
              <path
                className="site-header__figure-placeholder"
                d="M280 413 A171 171 0 0 1 590 427 C560 462 505 497 440 512 C400 520 360 515 340 492 C322 470 305 428 280 413 Z"
              />
              <image
                className="site-header__figure-photo"
                href={navBarPerson}
                ref={headerPortrait.imageRef}
                onLoad={headerPortrait.markImageReady}
                onError={headerPortrait.markImageFailed}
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
          <div
            id="site-navigation-links"
            className="site-nav__links"
            data-open={menuOpen}
          >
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
              <img src={fixiousReverseLogo} alt="Fixious" width="744" height="168" />
            </Link>
            <p>Civic reporting and volunteer activities for Islamabad and Rawalpindi.</p>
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
  preload(heroPhoto, { as: 'image', fetchPriority: 'high' })
  const heroImage = useImageLoadingState()
  const firstReportImage = useImageLoadingState()
  const secondReportImage = useImageLoadingState()
  const thirdReportImage = useImageLoadingState()
  const pageScrollbarRef = useRef(null)
  const pageScrollbarTrackRef = useRef(null)
  const pageScrollbarThumbRef = useRef(null)
  const scrollbarDragRef = useRef(null)

  useEffect(() => {
    const sections = ['home', 'about', 'reporting', 'report-callout', 'civic-roles', 'activities']
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    let frame = 0
    const updateActiveSection = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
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
          thumb.style.transform = `translateY(${thumbTravel * scrollProgress}px) scaleY(${trackHeight ? thumbHeight / trackHeight : 1})`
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
      })
    }

    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)
    updateActiveSection()

    return () => {
      window.cancelAnimationFrame(frame)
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
    const thumbRect = pageScrollbarThumbRef.current?.getBoundingClientRect()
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
    const movements = {
      ArrowDown: scrollRoot.scrollTop + 48,
      ArrowUp: scrollRoot.scrollTop - 48,
      PageDown: scrollRoot.scrollTop + pageStep,
      PageUp: scrollRoot.scrollTop - pageStep,
      Home: 0,
      End: scrollRoot.scrollHeight,
    }
    if (!(event.key in movements)) return
    event.preventDefault()
    scrollRoot.scrollTop = movements[event.key]
  }

  useEffect(() => {
    document.documentElement.classList.add('fixious-custom-scrollbar')
    return () => document.documentElement.classList.remove('fixious-custom-scrollbar')
  }, [])

  return (
    <div className="landing-page">
      <div className="page-scroll-indicator" aria-hidden="true"><span className="page-scroll-indicator__fill" /></div>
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
        <span ref={pageScrollbarTrackRef} className="page-scrollbar__track" aria-hidden="true"><span ref={pageScrollbarThumbRef} className="page-scrollbar__thumb" /></span>
      </div>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader activeSection={activeSection} />

      <main id="main-content">
        <section id="home" className="hero-section" aria-labelledby="hero-title">
          <div className="hero-layout page-wrap">
            <div className="hero-copy">
              <h1 id="hero-title">
                <SplitWords text="Report a local issue. Check for updates." accentWords={['Report']} />
              </h1>
              <p id="about" className="hero-description">
                Fixious is preparing to open in Islamabad and Rawalpindi. Reporting is not open yet. When it opens, residents can report an issue and check the status or notes a responsible team records.
              </p>
              <div className="hero-actions">
                <ReportProblemLink />
                <a className="button button--text" href="#activities">Explore volunteer activities</a>
              </div>
            </div>

              <div className="hero-art" data-image-state={heroImage.imageState}>
              <div className="hero-art__circle" aria-hidden="true" />
              <svg className="hero-art__ring" viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="50" r="49" pathLength="308" />
              </svg>
              <span className="hero-art__orbiting-dot" aria-hidden="true"><i /></span>
              <img
                className="hero-art__photo"
                src={heroPhoto}
                ref={heroImage.imageRef}
                onLoad={heroImage.markImageReady}
                onError={heroImage.markImageFailed}
                alt="Illustrative photograph of a woman in traditional Pakistani clothing with Faisal Mosque and Margalla Hills behind her."
                width="1230"
                height="1278"
                fetchPriority="high"
                decoding="async"
              />
            </div>
          </div>
        </section>

        <svg className="reporting-open-defs" aria-hidden="true" focusable="false">
          <defs>
            <clipPath id="reporting-photo-mask-1" clipPathUnits="objectBoundingBox">
              <path d="M .08 .13 C .22 -.01 .4 .03 .53 .09 C .69 .01 .88 .04 .96 .2 C 1 .37 .95 .65 .89 .81 C .82 .98 .63 .96 .5 .91 C .36 1 .18 .92 .09 .82 C -.01 .68 .02 .37 .08 .13 Z" />
            </clipPath>
            <clipPath id="reporting-photo-mask-2" clipPathUnits="objectBoundingBox">
              <path d="M .06 .18 C .12 .04 .29 0 .45 .06 C .61 .12 .75 .02 .88 .12 C 1 .22 .96 .48 .9 .63 C .97 .8 .83 .98 .67 .94 C .51 .9 .42 1 .27 .9 C .11 .83 .02 .65 .06 .47 C .08 .35 .02 .29 .06 .18 Z" />
            </clipPath>
            <clipPath id="reporting-photo-mask-3" clipPathUnits="objectBoundingBox">
              <path d="M .1 .1 C .25 .02 .36 .09 .5 .07 C .66 .03 .82 .06 .92 .17 C 1 .3 .97 .53 .91 .69 C .94 .86 .8 .98 .64 .92 C .49 .87 .36 1 .22 .9 C .06 .82 0 .64 .06 .47 C .01 .32 .03 .19 .1 .1 Z" />
            </clipPath>
          </defs>
        </svg>

        <section id="reporting" className="reporting-section" aria-labelledby="reporting-title">
          <svg className="reporting-section__edge" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
            <path
              className="reporting-section__edge-shape"
              data-closed="M0 90 C168 90 252 90 428 90 S676 90 856 90 S1162 90 1440 90 L1440 90 L0 90 Z"
              d="M0 58 C168 84 252 16 428 26 S676 88 856 62 S1162 13 1440 45 L1440 90 L0 90 Z"
            />
          </svg>
          <div className="page-wrap reporting-layout">
            <div className="reporting-intro" id="resources">
              <h2 id="reporting-title">
                <SplitWords text="What happens after you report?" accentWords={['report?']} />
              </h2>
              <p className="reporting-intro__body">
                Residents add the issue and its location. A responsible team may record a review, status, or next step.
              </p>
            </div>

            <div className="reporting-journey">
              <svg className="reporting-route reporting-route--desktop" viewBox="0 0 1000 36" preserveAspectRatio="none" aria-hidden="true">
                <path className="reporting-route__progress" d="M 0 18 C 78 18 104 18 150 18 C 220 18 250 44 334 18 S 420 -8 500 18 S 585 44 666 18 S 750 -8 834 18 S 920 18 1000 18" pathLength="1" />
                <circle className="reporting-route__traveller" cx="0" cy="18" r="4.5" />
              </svg>
              <ol className="reporting-steps">
                <li>
                  <figure className="reporting-step__photo reporting-step__photo--one" data-image-state={firstReportImage.imageState}>
                    <img ref={firstReportImage.imageRef} onLoad={firstReportImage.markImageReady} onError={firstReportImage.markImageFailed} src={blockedDrainPhoto} alt="Water and debris flowing through a blocked storm drain." width="894" height="894" loading="lazy" decoding="async" draggable="false" />
                  </figure>
                  <span className="reporting-step__number" aria-hidden="true">1</span>
                  <svg className="reporting-step__connector" viewBox="0 0 36 100" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M18 0 C30 32 7 68 18 100" pathLength="1" />
                  </svg>
                  <div className="reporting-step__copy">
                    <h3>Describe the problem</h3>
                    <p>Add what happened and where.</p>
                  </div>
                </li>
                <li>
                  <figure className="reporting-step__photo reporting-step__photo--two" data-image-state={secondReportImage.imageState}>
                    <img ref={secondReportImage.imageRef} onLoad={secondReportImage.markImageReady} onError={secondReportImage.markImageFailed} src={sanitationWorkerPhoto} alt="A sanitation worker clearing debris from a roadside drain." width="1456" height="816" loading="lazy" decoding="async" draggable="false" />
                  </figure>
                  <span className="reporting-step__number" aria-hidden="true">2</span>
                  <svg className="reporting-step__connector" viewBox="0 0 36 100" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M18 0 C30 32 7 68 18 100" pathLength="1" />
                  </svg>
                  <div className="reporting-step__copy">
                    <h3>Review and next steps</h3>
                    <p>A responsible team may record a review, status, or next step.</p>
                  </div>
                </li>
                <li>
                  <figure className="reporting-step__photo reporting-step__photo--three" data-image-state={thirdReportImage.imageState}>
                    <img ref={thirdReportImage.imageRef} onLoad={thirdReportImage.markImageReady} onError={thirdReportImage.markImageFailed} src={collectionTruckPhoto} alt="A municipal waste collection truck at a collection site." width="894" height="894" loading="lazy" decoding="async" draggable="false" />
                  </figure>
                  <span className="reporting-step__number" aria-hidden="true">3</span>
                  <div className="reporting-step__copy">
                    <h3>Follow updates</h3>
                    <p>See any status or notes recorded for your report.</p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </section>

        <section id="report-callout" className="report-callout-section" aria-labelledby="report-callout-title">
          <div className="report-callout-sheet">
            <svg className="report-callout-route" viewBox="0 0 1440 300" preserveAspectRatio="none" aria-hidden="true">
              <path className="report-callout-route__path report-callout-route__path--desktop" d="M1438 0 C1418 76 1344 72 1308 118 C1276 158 1308 190 1252 232" pathLength="1" />
              <path className="report-callout-route__path report-callout-route__path--mobile" d="M1438 0 C1330 48 1240 72 1205 108 C1175 142 1250 152 1360 168" pathLength="1" />
            </svg>
            <div className="page-wrap report-callout-layout">
              <div className="report-callout-copy">
                <h2 id="report-callout-title">Noticed an issue on your street?</h2>
                <p>Add what happened and where. Check the report for status or notes a responsible team records.</p>
              </div>
              <div className="report-callout-action">
                <ReportProblemLink className="report-callout-button" status="Reporting is not open yet." />
              </div>
            </div>
            <svg className="report-callout-sheet__edge" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
              <path
                className="report-callout-sheet__edge-shape"
                data-closed="M0 90 C192 90 336 90 536 90 S864 90 1068 90 S1288 90 1440 90 L1440 90 L0 90 Z"
                d="M0 50 C192 12 336 74 536 47 S864 20 1068 49 S1288 70 1440 34 L1440 90 L0 90 Z"
              />
            </svg>
          </div>
        </section>

        <section id="civic-roles" className="civic-roles-section" aria-labelledby="civic-roles-title">
          <div className="page-wrap civic-roles-layout">
            <div className="civic-roles-intro">
              <h2 id="civic-roles-title"><SplitWords text="Who adds what to a report?" /></h2>
              <p>Residents submit the report. Responsible teams can add updates. Community organizations post volunteer activities.</p>
            </div>
            <ol className="civic-roles-list">
              <li>
                <h3>Residents</h3>
                <p>Add what happened and where.</p>
              </li>
              <li>
                <h3>Responsible teams</h3>
                <p>Record a review, status, or next step when available.</p>
              </li>
              <li>
                <h3>Community organizations</h3>
                <p>Post activities residents can explore and request to join.</p>
              </li>
            </ol>
          </div>
        </section>

        <section id="activities" className="activities-section" aria-labelledby="activities-title">
          <div className="page-wrap activities-layout">
            <div>
              <h2 id="activities-title">
                <SplitWords text="Explore volunteer activities in Islamabad and Rawalpindi." />
              </h2>
              <p>
                See activities posted by organizations. Read the details, then request to join.
              </p>
            </div>
            <div className="activities-note">
              <p className="activities-note__lead">Beyond Islamabad and Rawalpindi</p>
              <p>
                We plan to work with NGOs and public organizations in more Pakistani cities, then adapt Fixious with local partners in other countries.
              </p>
            </div>
          </div>
          <div className="page-wrap activities-route">
            <svg className="activities-route__drawing" viewBox="0 0 1000 110" preserveAspectRatio="none" aria-hidden="true">
              <path className="activities-route__path" d="M18 72 C142 72 174 34 304 40 S476 96 598 64 S802 20 982 38" pathLength="1" />
              <circle className="activities-route__marker" cx="18" cy="72" r="5" />
              <circle className="activities-route__marker" cx="598" cy="64" r="5" />
              <circle className="activities-route__marker" cx="982" cy="38" r="5" />
            </svg>
            <ol className="activities-route__places" aria-label="Planned geographic growth">
              <li>Islamabad</li>
              <li>Rawalpindi</li>
              <li>More of Pakistan, then abroad</li>
            </ol>
          </div>
        </section>

      </main>

      <BrandFooter />
    </div>
  )
}

export function SignInPlaceholder() {
  const titleRef = useRef(null)

  useEffect(() => titleRef.current?.focus({ preventScroll: true }), [])

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header site-header--simple">
        <div className="site-header__inner">
          <Link className="brand-link" to="/" aria-label="Fixious home">
            <img src={fixiousLogo} alt="Fixious" width="744" height="168" />
          </Link>
          <Link className="sign-in-return" to="/">Back to home</Link>
        </div>
      </header>
      <main id="main-content" className="sign-in-notice">
        <div className="sign-in-notice__content">
          <h1 id="report-notice-title" ref={titleRef} tabIndex={-1}>Reporting isn’t open yet.</h1>
          <p>
            Report submission and sign-in aren’t available yet. Visit the home page for the reporting steps and volunteer information.
          </p>
          <Link className="button button--primary" to="/">Back to home</Link>
        </div>
      </main>
      <BrandFooter showSectionLinks={false} />
    </>
  )
}
