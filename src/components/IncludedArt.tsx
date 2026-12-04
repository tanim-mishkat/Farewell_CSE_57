import type { CSSProperties } from 'react'
import { site } from '../data/site'
import { Picture } from './Picture'

// Small drawings for the kit and the Included cards, in the site colours.
// The .art-* classes move only while the section is on screen and never under reduced motion (index.css).

const INK = '#16164A'
const BLUE = '#014EB8'
const PERI = '#4B6DCE'
const PERI_LIGHT = '#A9B9F2'
const YELLOW = '#FECD06'
const PAPER = '#F6F3EC'
const WHITE = '#FFFFFF'

const delay = (s: number): CSSProperties => ({ animationDelay: `${s}s` })

interface ArtProps {
  className?: string
}

/** Food: a two-tier farewell cake with candles. */
export function CakeArt({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 240 200" className={className} aria-hidden="true">
      <ellipse cx="120" cy="182" rx="104" ry="11" fill={PERI} opacity="0.55" />
      <g className="art-float">
        <rect x="38" y="112" width="164" height="66" rx="12" fill={PAPER} />
        <rect x="38" y="112" width="164" height="16" rx="8" fill={YELLOW} />
        {[54, 80, 106, 134, 160, 186].map((x, i) => (
          <rect key={x} x={x - 5} y="118" width="10" height={[18, 12, 22, 14, 20, 11][i]} rx="5" fill={YELLOW} />
        ))}
        <text x="120" y="166" textAnchor="middle" fontFamily="Mona Sans Variable, sans-serif" fontWeight="800" fontSize="26" fill={INK}>
          57
        </text>
        <rect x="66" y="66" width="108" height="50" rx="10" fill={BLUE} />
        <rect x="66" y="66" width="108" height="12" rx="6" fill={PAPER} />
        {[80, 104, 128, 152].map((x, i) => (
          <rect key={x} x={x - 4} y="72" width="8" height={[12, 18, 10, 15][i]} rx="4" fill={PAPER} />
        ))}
        {[98, 120, 142].map((x, i) => (
          <g key={x}>
            <rect x={x - 3} y="38" width="6" height="30" rx="3" fill={PERI_LIGHT} />
            <ellipse className="art-flicker" style={delay(i * 0.3)} cx={x} cy="30" rx="5" ry="9" fill={YELLOW} />
          </g>
        ))}
      </g>
    </svg>
  )
}

function Note({ x, y, scale = 1, style }: { x: number; y: number; scale?: number; style?: CSSProperties }) {
  return (
    <g className="art-drift" style={style}>
      <g transform={`translate(${x} ${y}) scale(${scale})`} fill={WHITE}>
        <ellipse cx="0" cy="34" rx="11" ry="8" transform="rotate(-20 0 34)" />
        <rect x="8" y="-6" width="4" height="40" rx="2" />
        <path d="M10 -6 c10 4 20 10 18 26 c-2 -8 -8 -12 -18 -14 Z" />
      </g>
    </g>
  )
}

/** Celebration: music notes and confetti. */
export function ConfettiArt({ className }: ArtProps) {
  const bits: [number, number, string, 'rect' | 'circle' | 'tri', number][] = [
    [24, 40, YELLOW, 'rect', 0],
    [64, 116, PERI_LIGHT, 'circle', 0.8],
    [104, 30, WHITE, 'tri', 1.6],
    [150, 120, YELLOW, 'circle', 0.4],
    [196, 36, PERI_LIGHT, 'rect', 1.2],
    [222, 100, YELLOW, 'tri', 2],
    [128, 82, YELLOW, 'rect', 2.4],
    [40, 132, WHITE, 'rect', 1],
    [184, 140, WHITE, 'circle', 2.8],
  ]
  return (
    <svg viewBox="0 0 240 160" className={className} aria-hidden="true">
      {bits.map(([x, y, fill, shape, d]) => (
        <g key={`${x}-${y}`} className="art-drift" style={delay(d)}>
          {shape === 'rect' && <rect x={x - 7} y={y - 3} width="14" height="6" rx="2" fill={fill} transform={`rotate(${(x % 60) - 30} ${x} ${y})`} />}
          {shape === 'circle' && <circle cx={x} cy={y} r="5" fill={fill} />}
          {shape === 'tri' && <path d={`M${x} ${y - 7} L${x + 7} ${y + 5} L${x - 7} ${y + 5} Z`} fill={fill} />}
        </g>
      ))}
      <Note x={70} y={44} style={delay(0.5)} />
      <Note x={160} y={58} scale={0.8} style={delay(1.7)} />
    </svg>
  )
}

/** Kit extras: a gift box, a chocolate bar and a sweet. */
export function TreatsArt({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 240 180" className={className} aria-hidden="true">
      <g className="art-float">
        <rect x="22" y="70" width="96" height="84" rx="8" fill={BLUE} />
        <rect x="14" y="56" width="112" height="24" rx="6" fill={PERI} />
        <rect x="62" y="56" width="16" height="98" fill={PAPER} />
        <path d="M70 56 C50 30 30 40 44 54 Z M70 56 C90 30 110 40 96 54 Z" fill={PAPER} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      </g>
      <g className="art-float" style={delay(1.2)}>
        <g transform="rotate(-12 178 110)">
          <rect x="138" y="62" width="80" height="104" rx="6" fill={INK} />
          <path d="M138 62 h80 v26 l-10 -6 l-10 8 l-10 -8 l-10 8 l-10 -8 l-10 8 l-10 -8 l-10 6 Z" fill={PAPER} />
          {[0, 1].map((col) =>
            [0, 1, 2].map((row) => <rect key={`${col}${row}`} x={150 + col * 30} y={98 + row * 22} width="24" height="16" rx="3" fill="#2B2B6B" />),
          )}
        </g>
      </g>
      <g className="art-float" style={delay(2.2)}>
        <path d="M108 22 l-14 -8 v20 Z M152 22 l14 -8 v20 Z" fill={WHITE} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <ellipse cx="130" cy="22" rx="24" ry="14" fill={WHITE} stroke={INK} strokeWidth="3" />
        <path d="M116 14 q14 16 28 0" fill="none" stroke={PERI} strokeWidth="4" strokeLinecap="round" />
      </g>
    </svg>
  )
}

/** Photography: the Batch 57 group collage. */
export function PhotoArt({ className }: ArtProps) {
  return <Picture image={{ ...site.sectionPhotos.items[0].image, alt: '' }} sizes="(min-width: 64rem) 22rem, 90vw" className={className} />
}

/** Transport: the campus drawing with a university bus. */
export function BusArt({ className }: ArtProps) {
  return <Picture image={{ ...site.images.campus, alt: '' }} sizes="(min-width: 64rem) 22rem, 90vw" className={className} />
}
