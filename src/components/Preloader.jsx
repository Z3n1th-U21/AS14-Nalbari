import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import LogoAW from './LogoAW.jsx'
import { prefersReducedMotion } from '../lib/smooth.js'

export default function Preloader({ onDone }) {
  const root = useRef(null)
  const count = useRef(null)

  useGSAP(
    () => {
      const fast = prefersReducedMotion()
      const fontsReady = Promise.race([
        document.fonts?.ready ?? Promise.resolve(),
        new Promise((r) => setTimeout(r, 2500)),
      ])
      const n = { v: 0 }
      const tl = gsap.timeline()

      tl.from('.pl__logo', { y: 40, opacity: 0, scale: 0.85, duration: fast ? 0.2 : 0.8, ease: 'back.out(1.8)' })
        .from('.pl__name', { yPercent: 110, duration: 0.6, ease: 'power3.out' }, '-=0.4')
        .to(
          n,
          {
            v: 100,
            duration: fast ? 0.3 : 1.5,
            ease: 'power2.inOut',
            onUpdate: () => {
              if (count.current) count.current.textContent = String(Math.round(n.v)).padStart(3, '0')
            },
          },
          0,
        )
        .to('.pl__bar i', { scaleX: 1, duration: fast ? 0.3 : 1.5, ease: 'power2.inOut' }, 0)
        .add(() => {
          tl.pause()
          fontsReady.then(() => tl.resume())
        })
        .add(() => onDone?.())
        .to('.pl__inner', { y: -40, opacity: 0, duration: 0.4, ease: 'power2.in' })
        .to('.pl__panel', { yPercent: -100, duration: fast ? 0.3 : 1, ease: 'expo.inOut' }, '-=0.1')
        .to('.pl__red', { yPercent: -100, duration: fast ? 0.3 : 1, ease: 'expo.inOut' }, '<0.12')
        .set(root.current, { display: 'none' })
    },
    { scope: root },
  )

  return (
    <div className="pl" ref={root} aria-hidden="true">
      <div className="pl__red" />
      <div className="pl__panel">
        <div className="pl__inner">
          <LogoAW className="pl__logo" />
          <div className="pl__mask">
            <p className="pl__name">
              AS14_NALBARI_<span>WEAR</span>
            </p>
          </div>
          <div className="pl__bar">
            <i />
          </div>
          <p className="pl__count">
            <span ref={count}>000</span>
          </p>
        </div>
      </div>
    </div>
  )
}
