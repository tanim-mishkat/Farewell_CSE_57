import { site } from '../../data/site'

export const teams = [...site.committee.teams].sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }))

export const countOf = (team: (typeof teams)[number]) => (team.members.length === 1 ? '1 person' : `${team.members.length} people`)
