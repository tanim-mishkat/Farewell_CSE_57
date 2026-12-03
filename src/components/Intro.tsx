import { useRef, type Ref, type SVGProps } from 'react'
import { site } from '../data/site'
import { gsap, useGSAP } from '../lib/gsap'
import { closeAudio, playSwish, unlockAudio } from '../lib/swish'
import { WaveField, type Split } from './fx/WaveField'

const TILT = (6 * Math.PI) / 180 // the cut falls 6 degrees to the right
const BLEED = 24 // px each piece reaches past the screen; matches .intro-piece
const ALONG = 6 // px each piece slides along the cut
const APART = 3 // px each piece moves away from the cut
const SLASH = 0.32 // s for the blade to cross
const WAIT = 1.5 // s the hint waits for a tap

/** Keep in step with the preload in index.html. */
const LOGO_SIZES = '(min-width: 66rem) 58rem, 88vw'

// Sparks along the blade: share of the track, distance from the line (px), size (px).
const SPARKS = [
  [0.1, -16, 14],
  [0.19, 11, 9],
  [0.28, -8, 18],
  [0.37, 18, 8],
  [0.46, -14, 13],
  [0.54, 9, 16],
  [0.63, -19, 9],
  [0.71, 14, 14],
  [0.8, -10, 18],
  [0.9, 12, 9],
] as const

const Star = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" {...props}>
    <path d="M12 0C12.9 8.4 15.6 11.1 24 12 15.6 12.9 12.9 15.6 12 24 11.1 15.6 8.4 12.9 0 12 8.4 11.1 11.1 8.4 12 0Z" />
  </svg>
)

/** "Farewell Programme" over the logo, exactly as wide as the logo. */
function Lockup({ logo }: { logo?: Ref<HTMLImageElement> }) {
  const image = site.images.logoInk
  return (
    <div className="intro-lockup relative w-[min(88vw,58rem,115svh)]">
      {/* At 90 units the title is a little narrower than the logo; textLength opens the spacing to match exactly. */}
      <svg viewBox="0 0 1000 92" className="absolute bottom-full left-0 mb-[3%] w-full overflow-visible fill-ink">
        <text x="0" y="70" textLength="1000" lengthAdjust="spacing" className="font-display text-[90px] font-extrabold [font-stretch:112%]">
          {site.intro.title}
        </text>
      </svg>
      <img
        ref={logo}
        src={`${image.src}-${image.widths[0]}.webp`}
        srcSet={image.widths.map((w) => `${image.src}-${w}.webp ${w}w`).join(', ')}
        sizes={LOGO_SIZES}
        width={image.width}
        height={image.height}
        alt=""
        className="block h-auto w-full"
      />
    </div>
  )
}

/**
 * The opening screen, once per visit: the lockup pops in, then waits for a tap.
 * A tap (with a swish) or 1.5 s (silent) sends a blade across; the screen splits and opens on the hero.
 */
export function Intro({ onArm, onReveal, onDone }: { onArm: () => void; onReveal: () => void; onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const logo = useRef<HTMLImageElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const split = useRef<Split>({ tx: 0, ty: 0, bx: 0, by: 0 })

  useGSAP(
    () => {
      const el = root.current!
      const cut = split.current
      const tops = gsap.utils.toArray<HTMLElement>('.intro-top')
      const bottoms = gsap.utils.toArray<HTMLElement>('.intro-bottom')
      // Separation after the cut: the top piece slides left along the line and lifts off it.
      const sepX = -ALONG * Math.cos(TILT) + APART * Math.sin(TILT)
      const sepY = -ALONG * Math.sin(TILT) - APART * Math.cos(TILT)
      let begun = false
      let queued = false
      let live = true

      const moveHalves = () => {
        for (const top of tops) top.style.transform = `translate3d(${cut.tx}px, ${cut.ty}px, 0)`
        for (const bottom of bottoms) bottom.style.transform = `translate3d(${cut.bx}px, ${cut.by}px, 0)`
      }
      // Until now the top piece covered everything, so no seam showed. Clip both along the cut.
      const clipHalves = () => {
        const w = el.clientWidth / 2 + BLEED
        const h = el.clientHeight / 2 + BLEED
        const k = w * Math.tan(TILT)
        for (const top of tops) top.style.clipPath = `polygon(0 0, 100% 0, 100% ${h + k}px, 0 ${h - k}px)`
        for (const bottom of bottoms) {
          bottom.style.clipPath = `polygon(0 ${h - k}px, 100% ${h + k}px, 100% 100%, 0 100%)`
          bottom.style.opacity = '1'
        }
      }

      const tl = gsap.timeline({ paused: true, onComplete: onDone })
      tl.fromTo('.intro-lockup', { scale: 0.4 }, { scale: 1, duration: 0.9, ease: 'back.out(1.7)' })
        .fromTo('.intro-lockup', { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power1.out' }, 0)
        .fromTo('.intro-hint', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 0.7)
        .addLabel('waitTap', 0.9)
        .call(
          () => {
            onArm()
            if (queued) {
              playSwish()
              tl.play('slash')
            }
          },
          [],
          'waitTap',
        )
        // Nothing may sit exactly on 'slash' except tweens: play('slash') skips calls there.
        .addLabel('slash', `waitTap+=${WAIT}`)
        .to('.intro-hint', { opacity: 0, duration: 0.15 }, 'slash')
        .fromTo('.slash-trail', { scaleX: 0 }, { scaleX: 1, duration: SLASH, ease: 'power2.in' }, 'slash')
        // .to, not .fromTo: the track width is read when the blade starts, after any rotation.
        .to('.slash-head', { opacity: 1, duration: 0.05 }, 'slash')
        .to('.slash-head', { x: () => track.current!.offsetWidth, duration: SLASH, ease: 'power2.in' }, 'slash')
      // Each spark pops as the head passes it (power2.in: position = time squared).
      gsap.utils.toArray<HTMLElement>('.slash-spark').forEach((spark, i) => {
        const at = `slash+=${(SLASH * Math.sqrt(SPARKS[i][0])).toFixed(3)}`
        tl.fromTo(spark, { scale: 0, rotate: -60 }, { scale: 1, rotate: 0, duration: 0.16, ease: 'back.out(3)' }, at).to(
          spark,
          { scale: 0, rotate: 60, duration: 0.5, ease: 'power2.in' },
          '>',
        )
      })
      tl.addLabel('cut', `slash+=${SLASH}`)
        .call(clipHalves, [], 'cut')
        .to('.intro-flash', { opacity: 0.4, duration: 0.07, ease: 'power1.out', yoyo: true, repeat: 1 }, 'cut')
        .to(cut, { tx: sepX, ty: sepY, bx: -sepX, by: -sepY, duration: 0.3, ease: 'power3.out', onUpdate: moveHalves }, 'cut')
        .to('.slash-trail, .slash-head', { opacity: 0, duration: 0.35 }, 'cut+=0.05')
        .addLabel('part', 'cut+=0.65')
        .call(onReveal, [], 'part')
        .to(
          cut,
          {
            ty: () => sepY - el.clientHeight - 2 * BLEED - 40,
            by: () => -sepY + el.clientHeight + 2 * BLEED + 40,
            duration: 1,
            ease: 'expo.inOut',
            onUpdate: moveHalves,
          },
          'part',
        )

      // Start once the logo and the title font are ready, or after 1.2 s at the latest.
      const begin = () => {
        if (!live || begun) return
        begun = true
        tl.play()
      }
      gsap.delayedCall(1.2, begin)
      Promise.all([logo.current?.decode(), document.fonts.load(`800 1em "Mona Sans Variable"`)]).then(begin, begin)

      // A tap before the hint is kept and cuts as soon as the hint shows. Once the blade moves, taps do nothing.
      const tap = () => {
        const t = tl.time()
        if (begun && t >= tl.labels.slash) return
        unlockAudio()
        if (!begun || t < tl.labels.waitTap) queued = true
        else {
          playSwish()
          tl.play('slash')
        }
      }
      // Skipping silences the intro: a queued tap never swishes, and its open context is released.
      const skip = () => {
        queued = false
        closeAudio()
        tl.progress(1)
      }
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') skip()
        else if ((e.key === 'Enter' || e.key === ' ') && e.target === document.body) {
          e.preventDefault()
          tap()
        }
      }
      // After the cut the clip is in px, so a new screen size needs a new clip.
      const onResize = () => {
        if (tl.time() >= tl.labels.cut) clipHalves()
      }
      el.addEventListener('pointerup', tap)
      window.addEventListener('keydown', onKey)
      window.addEventListener('resize', onResize)
      return () => {
        live = false
        el.removeEventListener('pointerup', tap)
        window.removeEventListener('keydown', onKey)
        window.removeEventListener('resize', onResize)
      }
    },
    { scope: root },
  )

  return (
    <div ref={root} aria-hidden="true" className="fixed inset-0 z-80 cursor-pointer touch-none overflow-hidden select-none">
      {/* Each bottom piece sits under its top piece until the cut. The bottom logo is painted from the start,
          almost transparent, so revealing it is not a new large paint (it would become the LCP). */}
      <div className="intro-piece intro-bottom bg-yellow" />
      <div className="intro-piece intro-top bg-yellow" />
      <WaveField colorA="#ffffff" colorB="#ffffff" density={16} alpha={0.55} fade={false} eager tilt={TILT} split={split} className="absolute inset-0" />
      <div className="intro-piece intro-bottom opacity-[0.001]">
        <Lockup />
      </div>
      <div className="intro-piece intro-top">
        <Lockup logo={logo} />
      </div>

      <p className="intro-hint eyebrow absolute inset-x-0 bottom-[max(2.5rem,14svh)] text-center text-sm text-ink/75 opacity-0">
        <span className="intro-hint-pulse">{site.intro.hint}</span>
      </p>

      <div ref={track} className="absolute top-1/2 left-1/2 h-0 w-[calc(100vw+10rem)]" style={{ translate: '-50% -50%', rotate: `${TILT}rad` }}>
        <div className="slash-trail absolute top-0 left-0 h-2.5 w-full origin-left -translate-y-1/2" />
        <div className="slash-head absolute top-0 left-0 -mt-16 -ml-16 size-32 opacity-0">
          <span className="slash-halo absolute inset-0 rounded-full" />
          <Star className="absolute top-[28%] left-[28%] size-[44%] fill-white" />
          <Star className="absolute top-[38%] left-[38%] size-[24%] rotate-45 fill-white" />
        </div>
        {SPARKS.map(([at, y, size], i) => (
          <Star
            key={i}
            className="slash-spark absolute fill-white"
            style={{ left: `${at * 100}%`, top: y, width: size, height: size, margin: `${-size / 2}px 0 0 ${-size / 2}px` }}
          />
        ))}
      </div>

      <div className="intro-flash absolute inset-0 bg-white opacity-0" />
    </div>
  )
}
