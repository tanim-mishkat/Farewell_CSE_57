import { useEffect, useState } from 'react'
import { site } from './data/site'
import { gsapScrollClock, prefersReducedMotion } from './lib/gsap'
import { useBefore } from './hooks/useBefore'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { About } from './components/About'
import { Committee } from './components/Committee'
import { Faq } from './components/Faq'
import { Footer } from './components/Footer'
import { BackToTop } from './components/BackToTop'
import { CardSection } from './components/CardSection'
import { Gallery } from './components/Gallery'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Included } from './components/Included'
import { Intro } from './components/Intro'
import { Numbers } from './components/Numbers'
import { Register } from './components/Register'
import { Schedule } from './components/Schedule'
import { SectionPhotos } from './components/SectionPhotos'
import { Ticker } from './components/Ticker'
import { Venue } from './components/Venue'

// index.html reads the same key to paint the intro's yellow before the app loads.
const INTRO_KEY = 'tlc-intro-seen'

function introSeen() {
  try {
    return sessionStorage.getItem(INTRO_KEY) === '1'
  } catch {
    return true
  }
}

// intro: the cover pops in. armed: it waits for a tap; the hero is set up underneath.
// reveal: the cover opens and the hero animates in. done: the page is free.
type Phase = 'intro' | 'armed' | 'reveal' | 'done'

export default function App() {
  const open = useBefore(site.registration.closesAt)
  const [phase, setPhase] = useState<Phase>(() => (prefersReducedMotion() || introSeen() ? 'done' : 'intro'))

  useSmoothScroll(phase === 'done', gsapScrollClock)

  useEffect(() => {
    const html = document.documentElement
    html.classList.toggle('is-intro', phase !== 'done')
    // index.html painted the page yellow for the intro; keep it (it shows in the scrollbar gap) until the cover opens.
    html.classList.toggle('intro-boot', phase === 'intro' || phase === 'armed')
  }, [phase])

  const finishIntro = () => {
    try {
      sessionStorage.setItem(INTRO_KEY, '1')
    } catch {
      // Private mode: the intro may show again next time.
    }
    setPhase('done')
  }

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      {phase !== 'done' && <Intro onArm={() => setPhase('armed')} onReveal={() => setPhase('reveal')} onDone={finishIntro} />}
      <Header open={open} />
      <main id="main">
        <Hero open={open} armed={phase !== 'intro'} ready={phase === 'reveal' || phase === 'done'} />
        <Ticker />
        <About />
        <Numbers />
        <Included />
        <Register open={open} />
        <CardSection />
        <Schedule />
        <SectionPhotos />
        <Gallery />
        <Venue />
        <Committee />
        <Faq />
      </main>
      <Footer open={open} />
      <BackToTop />
    </>
  )
}
