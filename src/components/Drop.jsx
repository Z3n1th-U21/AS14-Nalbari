import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import Icon from './Icon.jsx'
import { BrushStroke } from './SvgDefs.jsx'
import { products, orderLink } from '../data/site.js'
import { img } from '../lib/img.js'
import { prefersReducedMotion } from '../lib/smooth.js'

const colsFor = (w) => (w < 560 ? 1 : w < 960 ? 2 : 3)

function useColumns() {
  const [cols, setCols] = useState(() => colsFor(window.innerWidth))
  useEffect(() => {
    const onResize = () => setCols(colsFor(window.innerWidth))
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return cols
}

// Middle column drifts up, outer columns drift down: staggered parallax wall.
const colSpeed = { 1: [0], 2: [0.12, -0.12], 3: [0.14, -0.18, 0.08] }

export default function Drop() {
  const root = useRef(null)
  const cols = useColumns()
  const columns = Array.from({ length: cols }, (_, c) => products.filter((_, i) => i % cols === c))

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.from('.drop__head > *', {
        y: 50,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.drop__head', start: 'top 85%' },
      })
      if (cols > 1)
        gsap.utils.toArray('.drop__col').forEach((col, i) => {
          const s = colSpeed[cols][i] * window.innerHeight
          gsap.fromTo(
            col,
            { y: -s },
            {
              y: s,
              ease: 'none',
              scrollTrigger: { trigger: '.drop__grid', start: 'top bottom', end: 'bottom top', scrub: true },
            },
          )
        })
      gsap.utils.toArray('.card').forEach((card) => {
        gsap.from(card, {
          y: 90,
          opacity: 0,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 92%' },
        })
        gsap.fromTo(
          card.querySelector('img'),
          { yPercent: -9 },
          {
            yPercent: 9,
            ease: 'none',
            scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      })
    },
    { scope: root, dependencies: [cols], revertOnUpdate: true },
  )

  return (
    <section className="drop section" id="drop" ref={root}>
      <div className="container">
        <header className="drop__head">
          <p className="eyebrow">Fresh in store</p>
          <h2 className="h2 h2--xl">
            The <span className="red">Drop</span>
          </h2>
          <div className="drop__script">
            <span className="script">Wear Your Story</span>
            <BrushStroke />
          </div>
          <p className="lede">Tap any piece to check sizes and availability with us on WhatsApp — we reply fast.</p>
        </header>

        <div className={`drop__grid cols-${cols}`}>
          {columns.map((list, c) => (
            <div className="drop__col" key={c}>
              {list.map((p) => (
                <article className="card" key={p.name}>
                  <a
                    className="card__media"
                    href={orderLink(p.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Order ${p.name} on WhatsApp`}
                  >
                    <img src={img(p.img)} alt={p.name} loading="lazy" />
                    <span className="card__tag">{p.tag}</span>
                  </a>
                  <div className="card__body">
                    <h3>{p.name}</h3>
                    <a className="card__cta" href={orderLink(p.name)} target="_blank" rel="noopener noreferrer">
                      <Icon name="whatsapp" size={18} /> Order on WhatsApp
                    </a>
                  </div>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
