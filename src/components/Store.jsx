import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import Icon from './Icon.jsx'
import { address, contact, maps, waLink } from '../data/site.js'
import { img } from '../lib/img.js'
import { parallax } from '../lib/parallax.js'
import { prefersReducedMotion } from '../lib/smooth.js'

const fmt = (n) => `${n.slice(0, 5)} ${n.slice(5)}`

const rows = [
  ['Name', address.name],
  ['Address', address.address],
  ['Landmark', address.landmark],
  ['Street', address.street],
  ['City', address.city],
  ['State', address.state],
  ['Pincode', address.pincode],
]

export default function Store() {
  const root = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      parallax(root.current)
      gsap.from('.store__info > *', {
        y: 50,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.store__info', start: 'top 80%' },
      })
      gsap.from('.store__map', {
        clipPath: 'inset(0 0 100% 0)',
        duration: 1.4,
        ease: 'expo.inOut',
        scrollTrigger: { trigger: '.store__map', start: 'top 80%' },
      })
    },
    { scope: root },
  )

  return (
    <section className="store section" id="store" ref={root}>
      <div className="container store__grid">
        <div className="store__info">
          <p className="eyebrow">Visit Our Store</p>
          <h2 className="h2">
            Come try it <span className="red">on.</span>
          </h2>
          <p className="script store__script">Style looks better here…</p>

          <dl className="store__addr" id="contact">
            {rows.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={`tel:+91${contact.phone}`}>+91 {fmt(contact.phone)}</a>
              </dd>
            </div>
            <div>
              <dt>Alternative</dt>
              <dd>
                <a href={`tel:+91${contact.altPhone}`}>+91 {fmt(contact.altPhone)}</a>
              </dd>
            </div>
          </dl>

          <div className="store__btns">
            <a className="btn btn--red" href={waLink()} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={18} /> WhatsApp Us
            </a>
            <a className="btn btn--ghost" href={`tel:+91${contact.phone}`}>
              <Icon name="phone" size={18} /> Call Now
            </a>
            <a className="btn btn--ghost" href={maps.directions} target="_blank" rel="noopener noreferrer">
              <Icon name="pin" size={18} /> Get Directions
            </a>
          </div>
        </div>

        <div className="store__visual">
          <div className="store__map">
            <iframe
              title="AS14 Nalbari Wear on Google Maps"
              src={maps.embed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <figure className="store__photo" data-speed="-0.25">
            <img src={img('trousers-black')} alt="Inside the AS14 Nalbari Wear store" loading="lazy" />
            <figcaption className="script">Chowk Bazar, Nalbari</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
