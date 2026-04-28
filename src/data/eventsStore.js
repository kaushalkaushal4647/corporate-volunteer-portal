import { events as seedEvents } from './mockData.js'

const EVENTS_KEY = 'cvp_events_v1'

function safeParse(json) {
  try {
    return JSON.parse(json)
  } catch {
    return null
  }
}

export function getEvents() {
  if (typeof window === 'undefined') return seedEvents

  const raw = window.localStorage.getItem(EVENTS_KEY)
  if (!raw) return seedEvents

  const parsed = safeParse(raw)
  if (!Array.isArray(parsed)) return seedEvents

  return parsed
}

export function saveEvents(nextEvents) {
  window.localStorage.setItem(EVENTS_KEY, JSON.stringify(nextEvents))
}

export function addEvent(event) {
  const current = getEvents()
  const next = [event, ...current]
  saveEvents(next)
  return next
}

