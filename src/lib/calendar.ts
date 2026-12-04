// Calendar entry for the programme: a Google Calendar link and an .ics file (Apple, Outlook, others).
// Used by the Schedule section and, at build time, by vite.config.ts to write the .ics file.
import { site } from '../data/site.ts'

export interface CalendarEvent {
  title: string
  startsAt: string
  endsAt: string
  location: string
  details: string
  url: string
}

export const ICS_FILE = 'the-last-commit.ics'

/** The programme, from site.ts. */
export const programme: CalendarEvent = {
  ...site.schedule.calendar,
  startsAt: site.event.startsAt,
  endsAt: site.event.endsAt,
  url: `${site.meta.url}/`,
}

/** 2027-01-09T11:00:00+06:00 -> 20270109T050000Z */
const utc = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')

export function googleCalendarUrl(e: CalendarEvent) {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: e.title,
    dates: `${utc(e.startsAt)}/${utc(e.endsAt)}`,
    details: `${e.details} ${e.url}`,
    location: e.location,
    ctz: 'Asia/Dhaka',
  })
  return `https://calendar.google.com/calendar/render?${params}`
}

const escape = (text: string) => text.replace(/[\\;,]/g, (c) => `\\${c}`).replace(/\n/g, '\\n')

// Lines longer than 75 bytes continue on the next line after a space (RFC 5545).
function fold(line: string) {
  const parts: string[] = []
  let rest = line
  while (new TextEncoder().encode(rest).length > 75) {
    let cut = 74
    while (new TextEncoder().encode(rest.slice(0, cut)).length > 74) cut--
    parts.push(rest.slice(0, cut))
    rest = ' ' + rest.slice(cut)
  }
  return [...parts, rest].join('\r\n')
}

export function icsFile(e: CalendarEvent, stamp = new Date().toISOString()) {
  const host = new URL(e.url).host
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//CSE 57//The Last Commit//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${utc(e.startsAt)}-farewell@${host}`,
    `DTSTAMP:${utc(stamp)}`,
    `DTSTART:${utc(e.startsAt)}`,
    `DTEND:${utc(e.endsAt)}`,
    `SUMMARY:${escape(e.title)}`,
    `LOCATION:${escape(e.location)}`,
    `DESCRIPTION:${escape(`${e.details} ${e.url}`)}`,
    `URL:${e.url}`,
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escape(e.title)}`,
    'TRIGGER:-P1D',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ]
    .map(fold)
    .join('\r\n')
}
