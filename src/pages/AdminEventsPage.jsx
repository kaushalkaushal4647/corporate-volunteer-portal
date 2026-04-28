import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PageHeader } from '../components/PageHeader.jsx'
import { addEvent, getEvents } from '../data/eventsStore.js'
import { useToast } from '../hooks/useToast.js'

function makeId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return `evt-${crypto.randomUUID()}`
  }
  return `evt-${Date.now()}`
}

function splitTags(value) {
  return value
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean)
}

export function AdminEventsPage() {
  const navigate = useNavigate()
  const { showToast } = useToast()

  const [title, setTitle] = useState('')
  const [date, setDate] = useState('')
  const [location, setLocation] = useState('')
  const [description, setDescription] = useState('')
  const [tags, setTags] = useState('')

  const currentCount = useMemo(() => getEvents().length, [])

  function onSubmit(e) {
    e.preventDefault()

    const next = {
      id: makeId(),
      title: title.trim(),
      date: date.trim(),
      location: location.trim(),
      description: description.trim(),
      tags: splitTags(tags),
    }

    addEvent(next)

    showToast({
      type: 'success',
      title: 'Event added',
      message: `“${next.title}” is now live in Events.`,
    })

    navigate('/events')
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Admin · Add Event"
        subtitle={`Create new events for volunteers (persists in this browser). Current events: ${currentCount}.`}
      />

      <div className="card p-6 sm:p-8">
        <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-2">
          <label className="block md:col-span-2">
            <span className="text-sm font-semibold text-slate-700">Title</span>
            <input
              className="input mt-2"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Blood Donation Camp"
              required
            />
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-slate-700">Date</span>
            <input
              className="input mt-2"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              placeholder="e.g., Jun 25, 2026"
              required
            />
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-slate-700">Location</span>
            <input
              className="input mt-2"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g., College Campus Auditorium"
              required
            />
          </label>

          <label className="block md:col-span-2">
            <span className="text-sm font-semibold text-slate-700">Description</span>
            <textarea
              className="input mt-2 min-h-28 py-3"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short description of what volunteers will do..."
              required
            />
          </label>

          <label className="block md:col-span-2">
            <span className="text-sm font-semibold text-slate-700">Tags (comma-separated)</span>
            <input
              className="input mt-2"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="e.g., Health, On-site"
            />
          </label>

          <div className="flex items-center justify-end gap-2 md:col-span-2">
            <button type="button" className="btn-secondary" onClick={() => navigate('/events')}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Add Event
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

