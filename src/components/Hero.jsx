import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import Split from './Split.jsx'
import Icon from './Icon.jsx'
import { Crown } from './LogoAW.jsx'
import { BrushStroke } from './SvgDefs.jsx'
import { img } from '../lib/img.js'
import { parallax } from '../lib/parallax.js'
import { prefersReducedMotion, scrollToTarget } from '../lib/smooth.js'
import { waLink } from '../data/site.js'

export default function Hero({ ready }) {
  const root = useRef(null)

  // Scroll-linked parallax layers (set up once).
  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      parallax(root.current, { fromTop: true })
      gsap.to('.hero__copy', {
        opacity: 0,
        scale: 0.94,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom 20%', scrub: true },
      })
    },
    { scope: root },
  )

  // Intro once the preloader lifts.
  useGSAP(
    () => {
      if (!ready || prefersReducedMotion()) return
      gsap
        .timeline({ delay: 0.25, defaults: { ease: 'power4.out' } })
        .from('.hero__crown', { y: -80, rotate: -25, opacity: 0, duration: 1, ease: 'back.out(2.2)' })
        .from('.hero__as .ch', { yPercent: 115, rotate: 8, duration: 1.1, stagger: 0.07 }, '<0.1')
        .from('.hero__nw .ch', { yPercent: 115, duration: 0.9, stagger: 0.03 }, '<0.25')
        .from('.hero__underline', { scaleX: 0, transformOrigin: 'left center', duration: 0.9, ease: 'expo.out' }, '-=0.5')
        .from('.hero__script', { x: -30, opacity: 0, duration: 0.8 }, '-=0.6')
        .from('.hero__eyebrow, .hero__ctas > *', { y: 24, opacity: 0, duration: 0.7, stagger: 0.08 }, '-=0.6')
        .from('.hero__card', { y: 140, rotate: 14, opacity: 0, duration: 1.3, ease: 'expo.out' }, 0.3)
        .from('.hero__brush', { scaleX: 0, transformOrigin: 'right center', duration: 1.2, ease: 'expo.out', stagger: 0.15 }, 0.2)
        .from('.hero__scroll', { opacity: 0, duration: 0.6 }, '-=0.4')
    },
    { scope: root, dependencies: [ready] },
  )

  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero__bg" data-speed="0.3">
        <img src={img('store-wall')} alt="" fetchPriority="high" />
      </div>
      <div className="hero__shade" />
      <div className="hero__brush hero__brush--a" data-speed="-0.25">
        <BrushStroke />
      </div>
      <div className="hero__brush hero__brush--b" data-speed="0.15">
        <BrushStroke />
      </div>

      <div className="hero__inner container">
        <div className="hero__copy" data-speed="0.12">
          <p className="hero__eyebrow eyebrow">Nalbari · Assam — Premium Streetwear</p>
          <h1 className="hero__title" aria-label="AS14 Nalbari Wear">
            <span className="hero__as">
              <Crown className="hero__crown" />
              <span className="mask">
                <Split text="AS" />
              </span>
              <span className="mask red">
                <Split text="14" />
              </span>
            </span>
            <span className="hero__nw mask">
              <Split text="NALBARI WEAR" />
            </span>
          </h1>
          <div className="hero__underline">
            <BrushStroke />
          </div>
          <p className="hero__script">Wear Your Attitude</p>
          <div className="hero__ctas">
            <a className="btn btn--red btn--lg" href={waLink()} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={20} /> Shop on WhatsApp
            </a>
            <a
              className="btn btn--ghost btn--lg"
              href="#store"
              onClick={(e) => {
                e.preventDefault()
                scrollToTarget('#store')
              }}
            >
              <Icon name="pin" size={20} /> Visit Our Store
            </a>
          </div>
        </div>

        <figure className="hero__card" data-speed="-0.45">
          <img src={img('tee-back-from-the-dead')} alt="Acid-wash graphic oversized tee at AS14 Nalbari Wear" />
          <figcaption>
            <span className="script">New Drop</span>
            <span className="hero__card-tag">Acid-Wash Tee</span>
          </figcaption>
        </figure>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span>Scroll</span>
        <i />
      </div>
    </section>
  )
}
