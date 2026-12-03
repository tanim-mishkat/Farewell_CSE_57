import { useEffect, useState } from 'react'
import { site } from './data/site'
import { isRegistrationOpen } from './lib/event'
import { prefersReducedMotion } from './lib/gsap'
import { useNow } from './hooks/useNow'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { About } from './components/About'
import { Committee } from './components/Committee'
import { Faq } from './components/Faq'
import { Footer } from './components/Footer'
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

const INTRO_KEY = 'tlc-intro-seen'

function introSeen() {
  try {
    return sessionStorage.getItem(INTRO_KEY) === '1'
  } catch {
    return true
  }
}

// intro: overlay showing; reveal: overlay lifting, hero animates in; done: page is free.
type Phase = 'intro' | 'reveal' | 'done'

export default function App() {
  const now = useNow(60_000)
  const open = isRegistrationOpen(now, site.registration.closesAt)
  const [phase, setPhase] = useState<Phase>(() => (prefersReducedMotion() || introSeen() ? 'done' : 'intro'))

  useSmoothScroll(phase === 'done')

  useEffect(() => {
    document.documentElement.classList.toggle('is-intro', phase !== 'done')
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
      {phase !== 'done' && <Intro onReveal={() => setPhase('reveal')} onDone={finishIntro} />}
      <Header open={open} />
      <main id="main">
        <Hero open={open} ready={phase !== 'intro'} />
        <Ticker />
        <About />
        <Numbers />
        <Included />
        <Register open={open} />
        <Schedule />
        <SectionPhotos />
        <Gallery />
        <Venue />
        <Committee />
        <Faq />
      </main>
      <Footer open={open} />
    </>
  )
}
