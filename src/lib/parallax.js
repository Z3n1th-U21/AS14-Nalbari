import { gsap } from 'gsap'

/**
 * Moves every [data-speed] element inside `scope` while its section scrolls past.
 * Positive speed drifts down (feels slower/further away), negative drifts up (closer).
 */
export function parallax(scope, { fromTop = false } = {}) {
  gsap.utils.toArray('[data-speed]', scope).forEach((el) => {
    const s = parseFloat(el.dataset.speed) || 0
    const dist = () => s * window.innerHeight * 0.5
    gsap.fromTo(
      el,
      { y: () => (fromTop ? 0 : -dist()) },
      {
        y: () => (fromTop ? dist() * 2 : dist()),
        ease: 'none',
        scrollTrigger: {
          trigger: scope,
          start: fromTop ? 'top top' : 'top bottom',
          end: 'bottom top',
          scrub: true,
          invalidateOnRefresh: true,
        },
      },
    )
  })
}
