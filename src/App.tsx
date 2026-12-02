import { site } from './data/site'
import { isRegistrationOpen } from './lib/event'
import { useNow } from './hooks/useNow'
import { About } from './components/About'
import { Committee } from './components/Committee'
import { Faq } from './components/Faq'
import { Footer } from './components/Footer'
import { Gallery } from './components/Gallery'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Included } from './components/Included'
import { Register } from './components/Register'
import { Schedule } from './components/Schedule'
import { Ticker } from './components/Ticker'
import { Venue } from './components/Venue'

export default function App() {
  const now = useNow(60_000)
  const open = isRegistrationOpen(now, site.registration.closesAt)

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header open={open} />
      <main id="main">
        <Hero open={open} />
        <Ticker open={open} />
        <About />
        <Included />
        <Register open={open} />
        <Schedule />
        <Gallery />
        <Venue />
        <Committee />
        <Faq />
      </main>
      <Footer open={open} />
    </>
  )
}
