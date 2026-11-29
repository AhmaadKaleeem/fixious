import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const MOTION = {
  easeOutExpo: 'power4.out',
  easeSmooth: 'power3.out',
  easeInOut: 'power2.inOut',
  durFast: 0.38,
  durBase: 0.68,
  durSlow: 1.0,
  staggerWord: 0.045,
  staggerRow: 0.11,
}

export function prefersReducedMotion() {
  if (typeof window === 'undefined') return true
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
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
  const ctx = gsap.context(() => {
    const heroSection = rootElement.querySelector('.hero-section')
    const reportingSection = rootElement.querySelector('.reporting-section')
    const activitiesSection = rootElement.querySelector('.activities-section')
    const footerInner = rootElement.querySelector('.site-footer__inner')

    // 1. Hero Entrance Choreography (Header + Typography + Illustration)
    const heroTl = gsap.timeline({
      defaults: { ease: MOTION.easeSmooth },
    })

    heroTl
      .from('.site-header__inner', {
        y: -14,
        opacity: 0,
        duration: 0.52,
        clearProps: 'transform,opacity',
      })
      .from(
        '.hero-copy .word-inner',
        {
          yPercent: 112,
          duration: 0.76,
          ease: MOTION.easeOutExpo,
          stagger: MOTION.staggerWord,
          clearProps: 'transform',
        },
        0.08,
      )
      .from(
        '.hero-description',
        {
          y: 18,
          opacity: 0,
          duration: MOTION.durBase,
          clearProps: 'transform,opacity',
        },
        0.28,
      )
      .from(
        '.hero-actions .button',
        {
          y: 14,
          opacity: 0,
          duration: 0.5,
          stagger: 0.09,
          clearProps: 'transform,opacity',
        },
        0.4,
      )
      .from(
        '.hero-art__circle',
        {
          scale: 0.8,
          opacity: 0,
          duration: 0.9,
          clearProps: 'transform,opacity',
        },
        0.06,
      )
      .from(
        '.hero-art__photo',
        {
          yPercent: 8,
          scale: 0.92,
          opacity: 0,
          duration: 0.95,
          clearProps: 'transform,opacity',
        },
        0.16,
      )
      .fromTo(
        '.hero-art__ring circle',
        { strokeDashoffset: 308 },
        {
          strokeDashoffset: 0,
          duration: 1.25,
          ease: 'power2.out',
        },
        0.22,
      )
      .from(
        '.hero-art__orbiting-dot',
        {
          opacity: 0,
          duration: 0.45,
          clearProps: 'opacity',
        },
        0.55,
      )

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

    // 2. Hero-to-Reporting 3D Spatial Transition (Highest Priority)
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
            y: -32,
            z: -72,
            scale: 0.94,
            opacity: 0.34,
            ease: 'none',
          },
          0,
        )
        .to(
          '.hero-art__circle, .hero-art__ring, .hero-art__orbiting-dot',
          {
            y: -44,
            scale: 0.94,
            ease: 'none',
          },
          0,
        )
        .to(
          '.hero-art__scroll-layer',
          {
            y: -18,
            scale: 1.035,
            ease: 'none',
          },
          0,
        )

      // Reporting environment architectural portal expansion
      gsap.fromTo(
        reportingSection,
        {
          clipPath: 'inset(8% 3% 0% 3% round 36px 36px 0px 0px)',
        },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          ease: 'none',
          scrollTrigger: {
            trigger: reportingSection,
            start: 'top 100%',
            end: 'top 24%',
            scrub: 0.65,
          },
        },
      )

      gsap.from('.reporting-layout', {
        y: 36,
        ease: 'none',
        scrollTrigger: {
          trigger: reportingSection,
          start: 'top 100%',
          end: 'top 30%',
          scrub: 0.65,
        },
      })

      // 3. Reporting Section Content Choreography
      const reportingTl = gsap.timeline({
        scrollTrigger: {
          trigger: reportingSection,
          start: 'top 78%',
          once: true,
        },
      })

      reportingTl
        .from('.reporting-intro .word-inner', {
          yPercent: 112,
          duration: 0.72,
          ease: MOTION.easeOutExpo,
          stagger: MOTION.staggerWord,
          clearProps: 'transform',
        })
        .from(
          '.reporting-intro p',
          {
            y: 16,
            opacity: 0.25,
            duration: 0.6,
            ease: MOTION.easeSmooth,
            clearProps: 'transform,opacity',
          },
          0.18,
        )
        .from(
          '.reporting-steps li',
          {
            y: 22,
            opacity: 0.25,
            duration: 0.58,
            ease: MOTION.easeSmooth,
            stagger: MOTION.staggerRow,
            clearProps: 'transform,opacity',
          },
          0.22,
        )
    }

    // 4. Activities Section Choreography
    if (activitiesSection) {
      const activitiesTl = gsap.timeline({
        scrollTrigger: {
          trigger: activitiesSection,
          start: 'top 80%',
          once: true,
        },
      })

      activitiesTl
        .from('#activities-title .word-inner', {
          yPercent: 112,
          duration: 0.7,
          ease: MOTION.easeOutExpo,
          stagger: MOTION.staggerWord,
          clearProps: 'transform',
        })
        .from(
          '.activities-layout > div:first-child p',
          {
            y: 16,
            opacity: 0.25,
            duration: 0.58,
            ease: MOTION.easeSmooth,
            clearProps: 'transform,opacity',
          },
          0.16,
        )
        .from(
          '.activities-note',
          {
            y: 22,
            opacity: 0.25,
            duration: 0.64,
            ease: MOTION.easeSmooth,
            clearProps: 'transform,opacity',
          },
          0.22,
        )
    }

    // 5. Footer subtle arrival
    if (footerInner) {
      gsap.from(footerInner, {
        y: 16,
        opacity: 0.35,
        duration: 0.55,
        ease: MOTION.easeSmooth,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.site-footer',
          start: 'top 95%',
          once: true,
        },
      })
    }
  }, rootElement)

  return () => {
    if (onVisibilityChange) document.removeEventListener('visibilitychange', onVisibilityChange)
    orbitObserver?.disconnect()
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
    const nx = ((event.clientX - bounds.left) / bounds.width) * 2 - 1
    const ny = ((event.clientY - bounds.top) / bounds.height) * 2 - 1

    fgX(nx * 12)
    fgY(ny * 12)
    fgRx(ny * -5.5)
    fgRy(nx * 5.5)

    if (bgX && bgY) {
      bgX(nx * -7)
      bgY(ny * -7)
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
