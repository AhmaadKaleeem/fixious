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
  let heroImageElement = null
  let onHeroImageLoad = null
  let heroImageTween = null
  const ctx = gsap.context(() => {
    const heroSection = rootElement.querySelector('.hero-section')
    const reportingSection = rootElement.querySelector('.reporting-section')
    const activitiesSection = rootElement.querySelector('.activities-section')
    const footerInner = rootElement.querySelector('.site-footer__inner')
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

      // The Forest section opens from the hero art's upper-right horizon. The
      // content enters on the same timeline after the mask has started to open.
      const portalTl = gsap.timeline({
        scrollTrigger: {
          id: 'hero-to-reporting-portal',
          trigger: reportingSection,
          start: 'top 100%',
          end: 'top 32%',
          scrub: 0.65,
        },
      })

      portalTl
        .fromTo(
          reportingSection,
          { clipPath: 'ellipse(0% 0% at 72% 0%)' },
          { clipPath: 'ellipse(150% 170% at 72% 0%)', duration: 1, ease: 'none' },
          0,
        )
        .fromTo(
          '.reporting-layout',
          { y: 52, z: -36, scale: 0.97 },
          { y: 0, z: 0, scale: 1, duration: 0.82, ease: 'none' },
          0.12,
        )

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
          y: 16,
          rotationX: -8,
          transformOrigin: '50% 100%',
          duration: 0.64,
          ease: MOTION.easeOutExpo,
          stagger: MOTION.staggerWord,
          clearProps: 'transform',
        })
        .from(
          '.reporting-intro p',
          {
            y: 16,
            duration: 0.6,
            ease: MOTION.easeSmooth,
            clearProps: 'transform',
          },
          0.18,
        )
        .from(
          '.reporting-steps li',
          {
            x: -28,
            y: 10,
            duration: 0.64,
            ease: MOTION.easeSmooth,
            stagger: MOTION.staggerRow,
            clearProps: 'transform',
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
          y: 16,
          rotationX: -8,
          transformOrigin: '50% 100%',
          duration: 0.64,
          ease: MOTION.easeOutExpo,
          stagger: MOTION.staggerWord,
          clearProps: 'transform',
        })
        .from(
          '.activities-layout > div:first-child p',
          {
            y: 16,
            duration: 0.58,
            ease: MOTION.easeSmooth,
            clearProps: 'transform',
          },
          0.16,
        )
        .from(
          '.activities-note',
          {
            x: 36,
            y: 8,
            duration: 0.72,
            ease: MOTION.easeSmooth,
            clearProps: 'transform',
          },
          0.22,
        )
    }

    // 5. Footer subtle arrival
    if (footerInner) {
      gsap.from(footerInner, {
        y: 16,
        duration: 0.55,
        ease: MOTION.easeSmooth,
        clearProps: 'transform',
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
    heroImageElement?.removeEventListener('load', onHeroImageLoad)
    heroImageTween?.kill()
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
