import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPastEvent, pastEvents } from '../../data/events'
import { site } from '../../data/site'
import PastEventView from './PastEventView'

export function generateStaticParams() {
  return pastEvents.map((e) => ({ slug: e.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const event = getPastEvent(params.slug)
  return event ? { title: `${event.title} — ${event.edition} | ${site.brand}`, description: event.about } : {}
}

export default function PastEventPage({ params }: { params: { slug: string } }) {
  const event = getPastEvent(params.slug)
  if (!event) notFound()

  const index = pastEvents.findIndex((e) => e.slug === event.slug)
  const next = pastEvents[(index + 1) % pastEvents.length]

  return (
    <PastEventView
      event={event}
      next={{ slug: next.slug, title: next.title, edition: next.edition, cover: next.cover }}
    />
  )
}
