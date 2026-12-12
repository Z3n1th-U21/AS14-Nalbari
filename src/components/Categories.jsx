import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import Icon from './Icon.jsx'
import { categories, orderLink, waLink } from '../data/site.js'
import { img } from '../lib/img.js'
import { prefersReducedMotion } from '../lib/smooth.js'

export default function Categories() {
  const root = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        root.current.classList.add('is-static')
        return
      }
      const track = root.current.querySelector('.cats__track')
      const distance = () => track.scrollWidth - window.innerWidth

      // Pin the section and turn vertical scroll into horizontal travel.
      const travel = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: '.cats__pin',
          pin: true,
          start: 'top top',
          end: () => `+=${distance()}`,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      })

      // Each photo slides inside its frame as its card crosses the screen.
      gsap.utils.toArray('.cat').forEach((card) => {
        const pic = card.querySelector('.cat__media img')
        if (pic)
          gsap.fromTo(
            pic,
            { xPercent: -10 },
            {
              xPercent: 10,
              ease: 'none',
              scrollTrigger: { trigger: card, containerAnimation: travel, start: 'left right', end: 'right left', scrub: true },
            },
          )
        gsap.from(card.querySelectorAll('.cat__num, .cat__info > *'), {
          y: 40,
          opacity: 0,
          stagger: 0.06,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: card, containerAnimation: travel, start: 'left 75%' },
        })
      })

      gsap.to('.cats__progress i', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: '.cats__pin', start: 'top top', end: () => `+=${distance()}`, scrub: true, invalidateOnRefresh: true },
      })
    },
    { scope: root },
  )

  return (
    <section className="cats" id="collection" ref={root}>
      <div className="cats__pin">
        <header className="cats__head container">
          <div>
            <p className="eyebrow">The Collection</p>
            <h2 className="h2">
              Shop by <span className="brushy">Category</span>
            </h2>
          </div>
          <p className="cats__rule">Clothing &nbsp;|&nbsp; Style &nbsp;|&nbsp; You</p>
        </header>

        <div className="cats__track">
          {categories.map((c, i) => (
            <article className="cat" key={c.key}>
              <div className="cat__media">
                <img src={img(c.img)} alt={`${c.name} at AS14 Nalbari Wear`} decoding="async" />
              </div>
              <span className="cat__num">0{i + 1}</span>
              <div className="cat__info">
                <Icon name={c.icon} size={40} strokeWidth={1.4} />
                <h3>{c.name}</h3>
                <p>{c.blurb}</p>
                <a href={orderLink(c.name)} target="_blank" rel="noopener noreferrer" className="link-arrow">
                  Ask on WhatsApp <Icon name="arrow" size={18} strokeWidth={2} />
                </a>
              </div>
            </article>
          ))}
          <article className="cat cat--end">
            <p className="script">Can&apos;t find your size?</p>
            <h3>We&apos;ve got more in store.</h3>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn--red btn--lg">
              <Icon name="whatsapp" size={20} /> Chat with us
            </a>
          </article>
        </div>

        <div className="cats__progress container" aria-hidden="true">
          <i />
        </div>
      </div>
    </section>
  )
}
