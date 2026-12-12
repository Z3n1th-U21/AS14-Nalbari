import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { BrushStroke } from './SvgDefs.jsx'
import { img } from '../lib/img.js'
import { parallax } from '../lib/parallax.js'
import { prefersReducedMotion } from '../lib/smooth.js'

const words = ['Style', 'Looks', 'Better']

export default function Statement() {
  const root = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      parallax(root.current)
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: 'top 65%', end: 'center 45%', scrub: true },
      })
      tl.fromTo('.statement__w', { opacity: 0.1, yPercent: 30 }, { opacity: 1, yPercent: 0, stagger: 0.3, ease: 'power2.out' })
        .from('.statement__here', { scale: 0.4, rotate: -14, opacity: 0, ease: 'back.out(2)' })
        .from('.statement__brush', { scaleX: 0, transformOrigin: 'left center' }, '<0.2')
        .from('.statement__sub', { y: 30, opacity: 0 })
      gsap.fromTo(
        '.statement__outline',
        { xPercent: 10 },
        { xPercent: -30, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } },
      )
    },
    { scope: root },
  )

  return (
    <section className="statement" ref={root}>
      <div className="statement__bg" data-speed="0.35">
        <img src={img('jeans-indigo-wide')} alt="" loading="lazy" />
      </div>
      <p className="statement__outline" aria-hidden="true">
        Wear Your Story — Wear Your Story —
      </p>
      <div className="statement__inner container">
        <h2 className="statement__title" aria-label="Style Looks Better Here…">
          <span className="statement__line">
            {words.map((w) => (
              <span className="statement__w" key={w}>
                {w}
              </span>
            ))}
          </span>
          <span className="statement__here">Here…</span>
        </h2>
        <BrushStroke className="statement__brush" />
        <p className="statement__sub">Walk in, try it on, walk out with an attitude. Chowk Bazar, Nalbari.</p>
      </div>
    </section>
  )
}
