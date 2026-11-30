import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const MOTION = {
  easeOutExpo: 'power4.out',
  easeSmooth: 'power3.out',
  easeInteraction: 'power3.out',
  easeWipe: 'power3.inOut',
  durationPress: 0.1,
  durationHover: 0.3,
  durationWipe: 0.46,
  durationTransition: 0.64,
}

export function prefersReducedMotion() {
  if (typeof window === 'undefined') return true
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function createReportButtonMotion(button) {
  if (!button || prefersReducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    return () => {}
  }

  const wipe = button.querySelector('.report-entry-button__wipe')
  const label = button.querySelector('.report-entry-button__label')
  const arrow = button.querySelector('.report-entry-button__arrow')
  const arrowIcon = arrow?.querySelector('svg')
  if (!wipe || !label || !arrow || !arrowIcon) return () => {}

  const forest = getComputedStyle(button).getPropertyValue('--forest').trim()
  const amber = getComputedStyle(button).getPropertyValue('--amber').trim()
  const mist = getComputedStyle(button).getPropertyValue('--text-on-dark').trim()
  button.dataset.motionEnhanced = 'true'
  let hovered = false

  const animateState = (isHovered) => {
    hovered = isHovered
    gsap.killTweensOf([button, wipe, label, arrow, arrowIcon])
    const timeline = gsap.timeline({ defaults: { ease: MOTION.easeInteraction } })
    timeline
      .to(button, { scale: isHovered ? 1.018 : 1, y: isHovered ? -2 : 0, color: isHovered ? mist : forest, duration: MOTION.durationHover }, 0)
      .to(wipe, { clipPath: isHovered ? 'circle(155% at 100% 50%)' : 'circle(0% at 100% 50%)', duration: MOTION.durationWipe, ease: isHovered ? MOTION.easeWipe : MOTION.easeInteraction }, 0)
      .to(label, { x: isHovered ? -1 : 0, y: isHovered ? -1 : 0, duration: MOTION.durationHover }, 0)
      .to(arrow, { x: isHovered ? 3 : 0, backgroundColor: isHovered ? amber : forest, duration: MOTION.durationHover }, 0)
      .to(arrowIcon, { x: isHovered ? 1 : 0, stroke: isHovered ? forest : amber, duration: MOTION.durationHover }, 0)
  }

  const onPointerDown = (event) => {
    if (event.button !== 0) return
    gsap.to(button, { scale: 0.965, y: 0, duration: MOTION.durationPress, ease: 'power2.out', overwrite: true })
  }
  const onPointerUp = () => animateState(hovered || button.matches(':hover, :focus-visible'))
  const onHoverEnter = () => animateState(true)
  const onHoverLeave = () => animateState(button.matches(':focus-visible'))
  const onFocus = () => animateState(true)
  const onBlur = () => animateState(button.matches(':hover'))

  button.addEventListener('pointerenter', onHoverEnter)
  button.addEventListener('pointerleave', onHoverLeave)
  button.addEventListener('pointerdown', onPointerDown)
  button.addEventListener('pointerup', onPointerUp)
  button.addEventListener('pointercancel', onPointerUp)
  button.addEventListener('focus', onFocus)
  button.addEventListener('blur', onBlur)

  return () => {
    button.removeEventListener('pointerenter', onHoverEnter)
    button.removeEventListener('pointerleave', onHoverLeave)
    button.removeEventListener('pointerdown', onPointerDown)
    button.removeEventListener('pointerup', onPointerUp)
    button.removeEventListener('pointercancel', onPointerUp)
    button.removeEventListener('focus', onFocus)
    button.removeEventListener('blur', onBlur)
    gsap.killTweensOf([button, wipe, label, arrow, arrowIcon])
    delete button.dataset.motionEnhanced
  }
}

export function animateReportNotice(element) {
  if (!element || prefersReducedMotion()) return () => {}

  const context = gsap.context(() => {
    const route = element.querySelector('.sign-in-notice__route-path')
    const title = element.querySelector('h1')
    const description = element.querySelector('p')
    const action = element.querySelector('.button')
    const timeline = gsap.timeline({ defaults: { ease: MOTION.easeOutExpo } })

    if (route) timeline.fromTo(route, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: MOTION.durationTransition, ease: 'power2.out' }, 0)
    if (title) timeline.from(title, { clipPath: 'inset(0 0 100% 0)', y: 14, duration: 0.48 }, 0.12)
    if (description) timeline.from(description, { y: 12, opacity: 0, duration: 0.4 }, 0.28)
    if (action) timeline.from(action, { y: 10, scale: 0.98, opacity: 0, duration: 0.36 }, 0.36)
  }, element)

  return () => context.revert()
}

/**
 * Orchestrates the landing page entrance, pointer depth,
 * 3D-inspired hero-to-reporting ScrollTrigger transition,
 * and section choreography with automatic cleanup.
 */
export function initLandingMotion(rootElement) {
  if (!rootElement || prefersReducedMotion()) {
    return () => {}
  }

  let orbitObserver = null
  let onVisibilityChange = null
  let heroImageElement = null
  let onHeroImageLoad = null
  let heroImageTween = null
  const ctx = gsap.context(() => {
    const heroSection = rootElement.querySelector('.hero-section')
    const reportingSection = rootElement.querySelector('.reporting-section')
    heroImageElement = rootElement.querySelector('.hero-art__photo')

    // 1. Hero Entrance Choreography (Header + Typography + Illustration)
    const heroTl = gsap.timeline({
      defaults: { ease: MOTION.easeSmooth },
    })

    heroTl
      .from('.site-header__inner', {
        y: -22,
        duration: 0.62,
        clearProps: 'transform',
      })
      .from(
        '.hero-copy .word-inner',
        {
          y: 18,
          rotationX: -10,
          transformOrigin: '50% 100%',
          duration: 0.62,
          ease: MOTION.easeOutExpo,
          stagger: 0.046,
          clearProps: 'transform',
        },
        0.04,
      )
      .from(
        '.hero-copy .word-inner__marker',
        {
          scaleX: 0,
          duration: 0.44,
          ease: MOTION.easeOutExpo,
          clearProps: 'transform',
        },
        0.58,
      )
      .from(
        '.hero-description',
        {
          y: 18,
          duration: 0.58,
          clearProps: 'transform',
        },
        0.34,
      )
      .from(
        '.hero-actions .button',
        {
          y: 14,
          scale: 0.96,
          duration: 0.5,
          stagger: 0.11,
          clearProps: 'transform',
        },
        0.52,
      )

    // Establish the Amber civic marker, then trace its route while the photo loads.
    gsap.from('.hero-art__circle', {
      scale: 0.62,
      rotation: -12,
      opacity: 0,
      duration: 1.2,
      ease: MOTION.easeOutExpo,
      clearProps: 'transform,opacity',
    })

    gsap.fromTo(
      '.hero-art__ring circle',
      { strokeDashoffset: 308, rotation: -32, transformOrigin: '50% 50%' },
      {
        strokeDashoffset: 0,
        rotation: 0,
        duration: 1.6,
        ease: 'power3.out',
        clearProps: 'transform',
        delay: 0.12,
      },
    )

    onHeroImageLoad = () => {
      if (!heroImageElement || heroImageTween) return
      heroImageTween = gsap.fromTo(
        heroImageElement,
        {
          yPercent: 16,
          z: -72,
          rotationY: 9,
          rotationX: 4,
          scale: 1.1,
          opacity: 0,
          clipPath: 'inset(24% 0% 76% 0%)',
          transformOrigin: '50% 56%',
        },
        {
          yPercent: 0,
          z: 0,
          rotationY: 0,
          rotationX: 0,
          scale: 1,
          opacity: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.35,
          ease: MOTION.easeOutExpo,
          clearProps: 'transform,opacity,clipPath',
          onComplete: () => { heroImageTween = null },
        },
      )
    }

    if (heroImageElement?.complete && heroImageElement.naturalWidth > 0) {
      onHeroImageLoad()
    } else {
      heroImageElement?.addEventListener('load', onHeroImageLoad, { once: true })
    }

    gsap.from('.hero-art__orbiting-dot', {
      opacity: 0,
      scale: 0.72,
      duration: 0.72,
      delay: 0.48,
      ease: MOTION.easeSmooth,
      clearProps: 'opacity,transform',
    })

    // Restrained continuous orbital accent
    const orbit = gsap.to('.hero-art__orbiting-dot', {
      rotation: 360,
      duration: 28,
      ease: 'none',
      repeat: -1,
      paused: true,
    })

    orbitObserver = typeof IntersectionObserver === 'undefined'
      ? null
      : new IntersectionObserver(([entry]) => {
          if (document.hidden || !entry.isIntersecting) orbit.pause()
          else orbit.resume()
        }, { threshold: 0.1 })
    const orbitElement = rootElement.querySelector('.hero-art__orbiting-dot')
    if (orbitObserver && orbitElement) orbitObserver.observe(orbitElement)
    else if (!document.hidden) orbit.resume()
    onVisibilityChange = () => {
      if (document.hidden) orbit.pause()
      else if (orbitElement?.getBoundingClientRect().bottom > 0 && orbitElement.getBoundingClientRect().top < window.innerHeight) orbit.resume()
    }
    document.addEventListener('visibilitychange', onVisibilityChange)

    // 2. Hero-to-Reporting portal transition, carried by the shared Amber circle.
    if (heroSection && reportingSection) {
      // Layer separation as hero recedes in 3D space
      gsap
        .timeline({
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.75,
          },
        })
        .to(
          '.hero-copy',
          {
            y: -58,
            z: -110,
            rotationX: -5,
            scale: 0.9,
            opacity: 0.04,
            ease: 'none',
          },
          0,
        )
        .to(
          '.hero-art__circle',
          {
            y: -58,
            z: -24,
            scale: 1.1,
            rotation: 10,
            ease: 'none',
          },
          0,
        )
        .to(
          '.hero-art__scroll-layer',
          {
            y: -72,
            z: 56,
            scale: 1.12,
            ease: 'none',
          },
          0,
        )
        .to('.hero-art__ring', {
          y: -82,
          scale: 1.14,
          rotation: 22,
          ease: 'none',
        }, 0)

    }

  }, rootElement)

  const storyMatchMedia = gsap.matchMedia()
  storyMatchMedia.add(
    {
      desktop: '(min-width: 640px)',
      mobile: '(max-width: 639px)',
    },
    ({ conditions }) => {
      const reportingSection = rootElement.querySelector('.reporting-section')
      if (!reportingSection) return
      const sectionEdge = rootElement.querySelector('.reporting-section__edge-shape')
      const reportingRoute = conditions.desktop
        ? rootElement.querySelector('.reporting-route__progress')
        : null
      const reportingJourney = rootElement.querySelector('.reporting-journey')
      const reportingSteps = gsap.utils.toArray('.reporting-steps li', rootElement)
      const reportingImages = gsap.utils.toArray('.reporting-step__photo img', rootElement)
      const reportingCopies = gsap.utils.toArray('.reporting-step__copy', rootElement)
      const reportingHeadingWords = gsap.utils.toArray('#reporting-title .word-inner', rootElement)
      const routeTrack = reportingRoute
      const routeTrackLength = routeTrack?.getTotalLength() ?? 0
      const routeTraveller = conditions.desktop
        ? rootElement.querySelector('.reporting-route__traveller')
        : null
      const checkpointStops = [0.166, 0.5, 0.834]
      const routeDrawStart = 0.16
      const routeDrawLength = 0.82
      let scrollProgress = 0
      let pointerStep = null
      let travellerTween = null
      const pointerListeners = []

      const setActiveStep = (progress) => {
        const activeIndex = progress >= 0.99
          ? reportingSteps.length - 1
          : Math.min(reportingSteps.length - 1, Math.floor(progress * reportingSteps.length))

        reportingSteps.forEach((step, index) => {
          step.dataset.routeState = index < activeIndex
            ? 'completed'
            : index === activeIndex ? 'active' : 'upcoming'
        })
      }

      const moveTraveller = (progress, animated = false) => {
        if (!routeTrack || !routeTraveller || !routeTrackLength) return
        const point = routeTrack.getPointAtLength(routeTrackLength * gsap.utils.clamp(0, 1, progress))
        const vars = { attr: { cx: point.x, cy: point.y } }
        travellerTween?.kill()
        if (animated) {
          travellerTween = gsap.to(routeTraveller, { ...vars, duration: 0.24, ease: 'power2.out', overwrite: true })
        } else {
          gsap.set(routeTraveller, vars)
        }
      }

      setActiveStep(0)

      const onPointerEnterStep = (index) => {
        pointerStep = index
        setActiveStep(checkpointStops[index])
        moveTraveller(checkpointStops[index], true)
      }
      const onPointerLeaveJourney = () => {
        pointerStep = null
        setActiveStep(scrollProgress)
        moveTraveller(scrollProgress, true)
      }

      const canUseCursor = conditions.desktop
        && window.matchMedia('(hover: hover) and (pointer: fine)').matches
      if (canUseCursor && reportingJourney) {
        reportingSteps.forEach((step, index) => {
          const handler = () => onPointerEnterStep(index)
          step.addEventListener('pointerenter', handler)
          pointerListeners.push([step, handler])
        })
        reportingJourney.addEventListener('pointerleave', onPointerLeaveJourney)
      }

      const storyTl = gsap.timeline({
        scrollTrigger: {
          id: 'hero-to-reporting-story',
          trigger: reportingSection,
          start: 'top 96%',
          end: 'top 22%',
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            scrollProgress = gsap.utils.clamp(0, 1, (self.progress - routeDrawStart) / routeDrawLength)
            if (pointerStep === null) {
              setActiveStep(scrollProgress)
              moveTraveller(scrollProgress)
            }
          },
          onRefresh: (self) => {
            scrollProgress = gsap.utils.clamp(0, 1, (self.progress - routeDrawStart) / routeDrawLength)
            if (pointerStep === null) {
              setActiveStep(scrollProgress)
              moveTraveller(scrollProgress)
            }
          },
        },
      })

      if (sectionEdge) {
        storyTl.fromTo(
          sectionEdge,
          { attr: { d: sectionEdge.dataset.closed } },
          { attr: { d: sectionEdge.getAttribute('d') }, duration: 1, ease: 'none' },
          0,
        )
      }

      storyTl.fromTo(
        reportingHeadingWords,
        { yPercent: 70, opacity: 0.25 },
        { yPercent: 0, opacity: 1, duration: 0.32, stagger: 0.035, ease: 'power2.out' },
        0.08,
      )

      if (reportingRoute) {
        storyTl.fromTo(reportingRoute, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: routeDrawLength, ease: 'none' }, routeDrawStart)
      }

      reportingImages.forEach((image, index) => {
        const imageRevealStart = routeDrawStart + routeDrawLength * checkpointStops[index]
        storyTl.fromTo(
          image,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.12, ease: 'none' },
          imageRevealStart,
        )
        storyTl.fromTo(
          reportingCopies[index],
          { clipPath: 'inset(0 0 100% 0)', yPercent: 8 },
          { clipPath: 'inset(0 0 0% 0)', yPercent: 0, duration: 0.14, ease: 'none' },
          imageRevealStart + 0.09,
        )
      })

      if (conditions.mobile) {
        const mobileConnectors = gsap.utils.toArray('.reporting-step__connector path', rootElement)
        storyTl.fromTo(mobileConnectors, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.72, stagger: 0.14, ease: 'none' }, 0.18)
      }

      const reportSheet = rootElement.querySelector('.report-callout-sheet')
      const reportCallout = rootElement.querySelector('.report-callout-section')
      if (reportSheet) {
        gsap.fromTo(
          reportSheet,
          { rotationX: conditions.desktop ? 5 : 0, y: 12 },
          {
            rotationX: 0,
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: reportSheet,
              start: 'top bottom',
              end: 'top 38%',
              scrub: 0.55,
              invalidateOnRefresh: true,
            },
          },
        )
      }

      const reportCalloutRoute = gsap.utils.toArray('.report-callout-route__path', rootElement)
      if (reportCallout && reportCalloutRoute.length) {
        gsap.fromTo(
          reportCalloutRoute,
          { strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: reportCallout,
              start: 'top 92%',
              end: 'top 48%',
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          },
        )
      }

      const calloutEdge = rootElement.querySelector('.report-callout-sheet__edge-shape')
      const civicRoles = rootElement.querySelector('.civic-roles-section')
      if (calloutEdge && civicRoles) {
        gsap.fromTo(
          calloutEdge,
          { attr: { d: calloutEdge.dataset.closed } },
          {
            attr: { d: calloutEdge.getAttribute('d') },
            ease: 'none',
            scrollTrigger: {
              trigger: civicRoles,
              start: 'top bottom',
              end: 'top 58%',
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          },
        )
      }

      const civicRoleRows = gsap.utils.toArray('.civic-roles-list li', rootElement)
      const civicRoleWords = gsap.utils.toArray('#civic-roles-title .word-inner', rootElement)
      if (civicRoles && civicRoleRows.length) {
        const rolesTl = gsap.timeline({
          scrollTrigger: {
            trigger: civicRoles,
            start: 'top 82%',
            end: 'top 32%',
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        })
        rolesTl.fromTo(
          civicRoleWords,
          { rotationX: -48, yPercent: 42, transformOrigin: '50% 100%' },
          { rotationX: 0, yPercent: 0, duration: 0.35, stagger: 0.04, ease: 'power2.out' },
          0,
        )
        rolesTl.fromTo(
          civicRoleRows,
          { clipPath: 'inset(0 100% 0 0)', rotationY: conditions.desktop ? -8 : 0, transformOrigin: '0% 50%' },
          { clipPath: 'inset(0 0% 0 0)', rotationY: 0, duration: 0.56, stagger: 0.12, ease: 'power2.out' },
          0.14,
        )
      }

      const activitySection = rootElement.querySelector('.activities-section')
      const activityNote = rootElement.querySelector('.activities-note')
      const activityWords = gsap.utils.toArray('#activities-title .word-inner', rootElement)
      if (activitySection && activityWords.length) {
        gsap.fromTo(
          activityWords,
          { rotationX: -72, yPercent: 38, transformOrigin: '50% 100%' },
          {
            rotationX: 0,
            yPercent: 0,
            duration: 0.72,
            stagger: 0.055,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: activitySection,
              start: 'top 78%',
              toggleActions: 'play none none reverse',
            },
          },
        )
        gsap.fromTo(
          activityNote,
          { clipPath: 'inset(0 0 0 100%)', rotationY: conditions.desktop ? 5 : 0, transformOrigin: '100% 50%' },
          {
            clipPath: 'inset(0 0 0 0%)',
            rotationY: 0,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: activitySection,
              start: 'top 72%',
              toggleActions: 'play none none reverse',
            },
          },
        )
      }

      const activityRoute = rootElement.querySelector('.activities-route__path')
      const activityMarkers = gsap.utils.toArray('.activities-route__marker', rootElement)
      if (activitySection && activityRoute) {
        const routeTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: activitySection,
            start: 'top 78%',
            end: 'top 18%',
            scrub: 0.55,
            invalidateOnRefresh: true,
          },
        })
        routeTimeline.fromTo(activityRoute, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1, ease: 'none' }, 0)
        activityMarkers.forEach((marker, index) => {
          routeTimeline.fromTo(
            marker,
            { scale: 0.5, transformOrigin: '50% 50%' },
            { scale: 1, duration: 0.08, ease: 'none' },
            [0.02, 0.58, 0.94][index],
          )
        })
      }

      const activitiesEdge = rootElement.querySelector('.activities-section__edge-shape')
      const footer = rootElement.querySelector('.site-footer')
      if (activitiesEdge && footer) {
        gsap.fromTo(
          activitiesEdge,
          { attr: { d: activitiesEdge.dataset.closed } },
          {
            attr: { d: activitiesEdge.getAttribute('d') },
            ease: 'none',
            scrollTrigger: {
              trigger: footer,
              start: 'top bottom',
              end: 'top 58%',
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          },
        )
      }

      return () => {
        pointerListeners.forEach(([step, handler]) => step.removeEventListener('pointerenter', handler))
        reportingJourney?.removeEventListener('pointerleave', onPointerLeaveJourney)
        travellerTween?.kill()
      }
    },
  )

  return () => {
    if (onVisibilityChange) document.removeEventListener('visibilitychange', onVisibilityChange)
    orbitObserver?.disconnect()
    heroImageElement?.removeEventListener('load', onHeroImageLoad)
    heroImageTween?.kill()
    storyMatchMedia.revert()
    ctx.revert()
  }
}

/**
 * Attaches restrained pointer parallax to hero foreground & background layers
 * on desktop fine-pointer devices only.
 */
export function createHeroPointerParallax(heroArtElement) {
  if (
    !heroArtElement ||
    typeof window === 'undefined' ||
    prefersReducedMotion() ||
    !window.matchMedia('(hover: hover) and (pointer: fine)').matches
  ) {
    return { onPointerMove: undefined, onPointerLeave: undefined }
  }

  const mouseLayer = heroArtElement.querySelector('.hero-art__mouse-layer')
  const bgCircle = heroArtElement.querySelector('.hero-art__circle')
  const bgRing = heroArtElement.querySelector('.hero-art__ring')

  if (!mouseLayer) {
    return { onPointerMove: undefined, onPointerLeave: undefined }
  }

  const fgX = gsap.quickTo(mouseLayer, 'x', { duration: 0.45, ease: 'power3.out' })
  const fgY = gsap.quickTo(mouseLayer, 'y', { duration: 0.45, ease: 'power3.out' })
  const fgRx = gsap.quickTo(mouseLayer, 'rotationX', { duration: 0.45, ease: 'power3.out' })
  const fgRy = gsap.quickTo(mouseLayer, 'rotationY', { duration: 0.45, ease: 'power3.out' })

  const bgLayers = [bgCircle, bgRing].filter(Boolean)
  const bgX = bgLayers.length ? gsap.quickTo(bgLayers, 'x', { duration: 0.6, ease: 'power3.out' }) : null
  const bgY = bgLayers.length ? gsap.quickTo(bgLayers, 'y', { duration: 0.6, ease: 'power3.out' }) : null

  const onPointerMove = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    const nx = gsap.utils.clamp(-1, 1, ((event.clientX - bounds.left) / bounds.width) * 2 - 1)
    const ny = gsap.utils.clamp(-1, 1, ((event.clientY - bounds.top) / bounds.height) * 2 - 1)

    fgX(nx * 18)
    fgY(ny * 16)
    fgRx(ny * -7)
    fgRy(nx * 8)

    if (bgX && bgY) {
      bgX(nx * -9)
      bgY(ny * -9)
    }
  }

  const onPointerLeave = () => {
    fgX(0)
    fgY(0)
    fgRx(0)
    fgRy(0)
    if (bgX && bgY) {
      bgX(0)
      bgY(0)
    }
  }

  return { onPointerMove, onPointerLeave }
}
