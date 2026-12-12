import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import LogoAW from './LogoAW.jsx'
import Icon from './Icon.jsx'
import { address, contact, socials, waLink } from '../data/site.js'
import { prefersReducedMotion, scrollToTarget } from '../lib/smooth.js'

export default function Footer() {
  const root = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.from('.footer__word', {
        yPercent: 60,
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top 30%', scrub: true },
      })
    },
    { scope: root },
  )

  return (
    <footer className="footer" ref={root}>
      <div className="container">
        <div className="footer__top">
          <LogoAW className="footer__logo" />
          <p className="script footer__script">Upgrade Your Wardrobe Today…</p>
        </div>

        <h2 className="footer__word" aria-label="AS14 Nalbari Wear">
          AS14_NALBARI_<span>WEAR</span>
        </h2>
        <p className="footer__rule">
          <span>Clothing</span>|<span>Style</span>|<span>You</span>
        </p>

        <div className="footer__cols">
          <div>
            <h4>Store</h4>
            <p>
              {address.landmark}
              <br />
              {address.city}, {address.state} {address.pincode}
            </p>
          </div>
          <div>
            <h4>Contact</h4>
            <p>
              <a href={`tel:+91${contact.phone}`}>+91 {contact.phone}</a>
              <br />
              <a href={`tel:+91${contact.altPhone}`}>+91 {contact.altPhone}</a>
              <br />
              <a href={waLink()} target="_blank" rel="noopener noreferrer">
                WhatsApp us
              </a>
            </p>
          </div>
          <div>
            <h4>Follow Us On</h4>
            <div className="footer__social">
              <a href={socials.instagram} aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                <Icon name="instagram" size={22} />
              </a>
              <a href={socials.facebook} aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                <Icon name="facebook" size={22} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {new Date().getFullYear()} AS14 Nalbari Wear · Premium Streetwear | Casuals | Everyday Style
          </p>
          <button className="footer__top-btn" onClick={() => scrollToTarget(0)}>
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  )
}
