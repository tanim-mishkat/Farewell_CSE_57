import { site } from '../data/site'
import type { CardPhase, Site } from '../data/types'
import { formatDate } from '../lib/format'
import { cardPhase } from '../lib/cardPhase'
import type { CardContent } from './draw'

const STICKER = '/images/sticker-the-last-commit-720.webp'

/** The words on the card at this moment (or for the given phase): badge, band line, footer. */
export function cardWords(now: number, override?: CardPhase | null) {
  const { card, event, registration, meta } = site
  const { phase: datePhase, days } = cardPhase(now, { closesAt: registration.closesAt, startsAt: event.startsAt, endsAt: event.endsAt })
  const phase = override ?? datePhase
  const phases: Site['card']['phases'] = card.phases
  const { badge, line } = phases[phase]
  const count = Math.max(days, 1)
  return {
    phase,
    words: {
      badge: {
        above: badge.above,
        big: badge.big.replace('{days}', String(count)),
        below: count === 1 && badge.belowOne ? badge.belowOne : badge.below,
      },
      line,
      site: new URL(meta.url).host,
      date: formatDate(event.startsAt),
    } satisfies Pick<CardContent, 'badge' | 'line' | 'site' | 'date'>,
  }
}

/** Loads the sticker drawn at the top of every card. */
export function loadSticker() {
  return new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => resolve(null)
    img.src = STICKER
  })
}
