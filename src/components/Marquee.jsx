import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { Crown } from './LogoAW.jsx'
import { prefersReducedMotion } from '../lib/smooth.js'

const words = ['Clothing', 'Style', 'You', 'Premium Streetwear', 'Casuals', 'Everyday Style', 'Wear Your Story']

function Row({ className }) {
  // Two identical halves → translating by -50% loops seamlessly.
  const half = [...words, ...words]
  return (
    <div className={`marquee__row ${className}`}>
      <div className="marquee__track">
        {[0, 1].map((h) => (
          <div className="marquee__half" key={h} aria-hidden={h === 1}>
            {half.map((w, i) => (
              <span key={i} className="marquee__item">
                {w}
                <Crown className="marquee__crown" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Marquee() {
  const root = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const tracks = gsap.utils.toArray('.marquee__track')
      const tweens = tracks.map((t, i) =>
        gsap.fromTo(t, { xPercent: i ? -50 : 0 }, { xPercent: i ? 0 : -50, duration: 32, ease: 'none', repeat: -1 }),
      )
      // Scrolling speeds the marquee up and flips its direction with the scroll.
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate(self) {
          const boost = gsap.utils.clamp(1, 7, 1 + Math.abs(self.getVelocity()) / 250) * self.direction
          tweens.forEach((tw) =>
            gsap.to(tw, {
              timeScale: boost,
              duration: 0.2,
              overwrite: true,
              onComplete: () => gsap.to(tw, { timeScale: self.direction, duration: 1.2, overwrite: true }),
            }),
          )
        },
      })
    },
    { scope: root },
  )

  return (
    <section className="marquee" ref={root} aria-label="Clothing, Style, You">
      <Row className="marquee__row--red" />
      <Row className="marquee__row--dark" />
    </section>
  )
}
