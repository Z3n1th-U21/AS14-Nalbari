import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import Icon from './Icon.jsx'
import { features } from '../data/site.js'
import { prefersReducedMotion } from '../lib/smooth.js'

export default function Features() {
  const root = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.from('.feat', {
        y: 70,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: { trigger: '.feats__grid', start: 'top 82%' },
      })
      gsap.from('.feats__head > *', {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: { trigger: '.feats__head', start: 'top 85%' },
      })
    },
    { scope: root },
  )

  return (
    <section className="feats section" ref={root}>
      <div className="container">
        <header className="feats__head">
          <p className="eyebrow">Why AS14</p>
          <h2 className="h2">
            Made to be worn <span className="red">loud.</span>
          </h2>
          <p className="lede">Every piece on our racks is hand-picked for fit, fabric and attitude — so you look good and feel even better.</p>
        </header>
        <div className="feats__grid">
          {features.map((f) => (
            <article className="feat" key={f.title}>
              <Icon name={f.icon} size={44} strokeWidth={1.4} />
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
