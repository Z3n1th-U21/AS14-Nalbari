import { useEffect, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { initSmoothScroll, lockScroll, unlockScroll } from './lib/smooth.js'
import Preloader from './components/Preloader.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import Features from './components/Features.jsx'
import Categories from './components/Categories.jsx'
import Drop from './components/Drop.jsx'
import Statement from './components/Statement.jsx'
import Store from './components/Store.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppFab from './components/WhatsAppFab.jsx'
import SvgDefs from './components/SvgDefs.jsx'

export default function App() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const destroy = initSmoothScroll()
    lockScroll()
    return destroy
  }, [])

  useEffect(() => {
    if (!ready) return
    unlockScroll()
    // Images/fonts have settled by now: recompute every trigger position.
    const id = requestAnimationFrame(() => ScrollTrigger.refresh())
    window.addEventListener('load', ScrollTrigger.refresh)
    return () => {
      cancelAnimationFrame(id)
      window.removeEventListener('load', ScrollTrigger.refresh)
    }
  }, [ready])

  return (
    <>
      <SvgDefs />
      <Preloader onDone={() => setReady(true)} />
      <Nav />
      <main>
        <Hero ready={ready} />
        <Marquee />
        <Features />
        <Categories />
        <Drop />
        <Statement />
        <Store />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  )
}
