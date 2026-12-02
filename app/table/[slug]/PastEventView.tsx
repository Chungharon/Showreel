'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useScrollFx } from '../../../components/motion/useScrollFx'
import SoundToggle from '../../../components/sound/SoundToggle'
import type { PastEvent } from '../../data/events'
import { site } from '../../data/site'
import s from './event.module.css'

type Props = {
  event: PastEvent
  next: { slug: string; title: string; edition: string; cover: string }
}

export default function PastEventView({ event, next }: Props) {
  const root = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(true)
  const [muted, setMuted] = useState(true)
  const hasVideo = Boolean(event.video.src)

  useScrollFx(root, [event.slug])

  // Intro + the title drifting toward the pointer
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (!reduce) {
        gsap.from('[data-intro]', { yPercent: 110, duration: 1.2, ease: 'power4.out', stagger: 0.1, delay: 0.1 })
        gsap.from('[data-intro-fade]', { autoAlpha: 0, y: 16, duration: 0.8, delay: 0.5, stagger: 0.06 })
        gsap.from(stage.current, { clipPath: 'inset(12% 8% 12% 8%)', duration: 1.4, ease: 'power3.inOut' })
      }
    }, root)

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (reduce || !fine || !stage.current || !title.current) return () => ctx.revert()

    const tx = gsap.quickTo(title.current, 'x', { duration: 0.9, ease: 'power3.out' })
    const ty = gsap.quickTo(title.current, 'y', { duration: 0.9, ease: 'power3.out' })
    const media = stage.current.querySelector('video, img')
    const mx = media ? gsap.quickTo(media, 'x', { duration: 1.2, ease: 'power3.out' }) : null
    const my = media ? gsap.quickTo(media, 'y', { duration: 1.2, ease: 'power3.out' }) : null

    const onMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5
      const ny = e.clientY / window.innerHeight - 0.5
      tx(nx * 40)
      ty(ny * 24)
      mx?.(nx * -24)
      my?.(ny * -16)
    }
    window.addEventListener('pointermove', onMove)
    return () => {
      window.removeEventListener('pointermove', onMove)
      ctx.revert()
    }
  }, [event.slug])

  const togglePlay = () => {
    const v = video.current
    if (!v) return
    if (v.paused) {
      v.play()
      setPlaying(true)
    } else {
      v.pause()
      setPlaying(false)
    }
  }
  const toggleSound = () => {
    const v = video.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
  }

  return (
    <main ref={root} className={s.page}>
      <header className={s.bar}>
        <Link href="/" className={s.brand}>{site.brand}</Link>
        <div className={s.barRight}>
          <SoundToggle />
          <Link href="/#table" className={s.back} data-magnetic>
            <span aria-hidden="true">←</span> The table
          </Link>
        </div>
      </header>

      {/* Video hero */}
      <section className={s.hero}>
        <div className={s.meta}>
          <p data-intro-fade>{event.edition}<br />{event.venue}</p>
          <p data-intro-fade className={s.right}>{event.date}</p>
        </div>

        <div
          ref={stage}
          className={s.stage}
          data-cursor={hasVideo ? (playing ? 'Pause' : 'Play') : undefined}
          onClick={hasVideo ? togglePlay : undefined}
        >
          {hasVideo ? (
            <video
              ref={video}
              className={s.media}
              src={event.video.src}
              poster={event.video.poster}
              autoPlay
              muted
              loop
              playsInline
              aria-label={`Video from ${event.title}`}
            />
          ) : (
            <>
              <img className={s.media} src={event.video.poster} alt={`${event.title} — cover`} />
              <span className={s.soon}>Video coming soon</span>
            </>
          )}
          <div className={s.shade} aria-hidden="true" />
          <h1 ref={title} className={s.title}>
            <span className={s.mask}><span data-intro>{event.title}</span></span>
          </h1>
        </div>

        {hasVideo && (
          <div className={s.controls}>
            <button type="button" onClick={togglePlay} data-magnetic>
              {playing ? 'Pause' : 'Play'}
            </button>
            <button type="button" onClick={toggleSound} data-magnetic>
              {muted ? 'Sound on' : 'Sound off'}
            </button>
          </div>
        )}
      </section>

      {/* What it was about */}
      <section className={s.about}>
        <p className={s.kicker} data-fx="rise">What it was about</p>
        <p className={s.statement} data-fx="lines">{event.about}</p>
      </section>

      <section className={s.info}>
        <div className={s.details} data-fx="rise">
          <h2>The night</h2>
          <p>{event.details}</p>
        </div>
        <div className={s.credits} data-fx="rise">
          <h2>Credits</h2>
          <dl>
            {event.credits.map((c) => (
              <div key={c.role} className={s.credit}>
                <dt>{c.role}</dt>
                <dd>{c.name}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Covers */}
      <section className={s.gallery} aria-label={`Photos from ${event.title}`}>
        {event.images.map((img, i) => (
          <figure key={img.src + i} className={s.shot} data-fx="rise">
            <div className={s.shotFrame} data-fx="zoom">
              <img src={img.src} alt={img.alt} loading="lazy" />
            </div>
            <figcaption>{String(i + 1).padStart(2, '0')} — {img.alt}</figcaption>
          </figure>
        ))}
      </section>

      {/* Next event */}
      <Link href={`/table/${next.slug}`} className={s.next} data-cursor="Next" data-cursor-tone="dark">
        <span className={s.nextLabel}>Next — {next.edition}</span>
        <span className={s.nextTitle}>{next.title}</span>
        <img src={next.cover} alt="" className={s.nextImg} />
      </Link>
    </main>
  )
}
