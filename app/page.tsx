'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import WishlistModal from '../components/WishlistModal'
import { lockScroll } from '../components/motion/SmoothScroll'
import SoundToggle from '../components/sound/SoundToggle'
import { useScrollFx } from '../components/motion/useScrollFx'
import { site } from './data/site'
import { formatKsh, products } from './data/products'
import { pastEvents } from './data/events'
import s from './home.module.css'

gsap.registerPlugin(ScrollTrigger)

const SLIDE_MS = 4500
// "Dropping soon" cards fill out the last row of the 4-column grid
const UPCOMING = (4 - (products.length % 4)) % 4

// The strip loops by sliding half its width, so each half must be wider than
// the screen: repeat the events until there are at least 6 cards per half.
const stripHalf = Array.from({ length: Math.ceil(6 / pastEvents.length) }, () => pastEvents).flat()
const strip = [...stripHalf, ...stripHalf]

export default function Home() {
  const root = useRef<HTMLDivElement>(null)
  const heroTitle = useRef<HTMLHeadingElement>(null)
  const heroBg = useRef<HTMLDivElement>(null)
  const marquee = useRef<HTMLDivElement>(null)
  const [slide, setSlide] = useState(0)
  const [ready, setReady] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const slides = site.heroImages

  useScrollFx(root)

  // Intro: count 000 → 100, lift the loader, then reveal the poster
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      const counter = { v: 0 }
      const out = root.current?.querySelector<HTMLElement>('[data-count]')
      const tl = gsap.timeline({ onComplete: () => setReady(true) })

      if (reduce) {
        gsap.set('[data-loader]', { autoAlpha: 0 })
        gsap.set('[data-line]', { y: 0, yPercent: 0 })
        gsap.set('[data-reveal]', { y: 0, autoAlpha: 1 })
        setReady(true)
        return
      }

      lockScroll(true)
      tl.to(counter, {
        v: 100,
        duration: 1.6,
        ease: 'power2.inOut',
        onUpdate: () => {
          if (out) out.textContent = String(Math.round(counter.v)).padStart(3, '0')
        },
      })
        .to('[data-loader]', { yPercent: -100, duration: 0.9, ease: 'power4.inOut', onComplete: () => lockScroll(false) }, '+=0.15')
        .from('[data-bg]', { scale: 1.25, duration: 1.6, ease: 'power3.out' }, '<0.1')
        .fromTo('[data-line]', { y: 0, yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.12, ease: 'power4.out' }, '<0.35')
        .to('[data-reveal]', { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.06, ease: 'power3.out' }, '<0.2')

      // Scrolling away from the hero: title lifts and fades, photos sink
      gsap.to(heroTitle.current, {
        yPercent: -35,
        autoAlpha: 0.15,
        ease: 'none',
        scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('[data-bg-inner]', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom top', scrub: true },
      })

      // The photo strip leans with the speed of the scroll
      if (marquee.current) {
        const skewTo = gsap.quickTo(marquee.current, 'skewX', { duration: 0.5, ease: 'power3.out' })
        let settle: number | undefined
        ScrollTrigger.create({
          trigger: marquee.current,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            skewTo(gsap.utils.clamp(-10, 10, self.getVelocity() / -300))
            window.clearTimeout(settle)
            settle = window.setTimeout(() => skewTo(0), 120)
          },
        })
      }
    }, root)
    return () => {
      lockScroll(false)
      ctx.revert()
    }
  }, [])

  // The poster leans toward the pointer: title follows, photos drift the other way
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce || !heroTitle.current || !heroBg.current) return

    const tx = gsap.quickTo(heroTitle.current, 'x', { duration: 1, ease: 'power3.out' })
    const ty = gsap.quickTo(heroTitle.current, 'y', { duration: 1, ease: 'power3.out' })
    const rot = gsap.quickTo(heroTitle.current, 'rotation', { duration: 1, ease: 'power3.out' })
    const bx = gsap.quickTo(heroBg.current, 'x', { duration: 1.4, ease: 'power3.out' })
    const by = gsap.quickTo(heroBg.current, 'y', { duration: 1.4, ease: 'power3.out' })

    const onMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5
      const ny = e.clientY / window.innerHeight - 0.5
      tx(nx * 60)
      ty(ny * 36)
      rot(nx * 3)
      bx(nx * -30)
      by(ny * -20)
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  // Cross-fade the hero photos once the intro is done
  useEffect(() => {
    if (!ready) return
    const id = window.setInterval(() => setSlide((i) => (i + 1) % slides.length), SLIDE_MS)
    return () => window.clearInterval(id)
  }, [ready, slides.length])

  const openModal = () => {
    setModalOpen(true)
    lockScroll(true)
  }
  const closeModal = () => {
    setModalOpen(false)
    lockScroll(false)
  }

  return (
    <div ref={root}>
      {/* Loader */}
      <div className={s.loader} data-loader aria-hidden="true">
        <span className={s.loaderLabel}>{site.series}</span>
        <span className={s.loaderCount} data-count>000</span>
        <span className={s.loaderLabel}>{site.edition}</span>
      </div>

      {/* Hero — the poster */}
      <section className={s.hero} aria-label={site.title.join(' ')} data-hero>
        <div className={s.bg} ref={heroBg} aria-hidden="true">
          <div className={s.bgInner} data-bg data-bg-inner>
            {slides.map((img, i) => (
              <img
                key={img.src}
                src={img.src}
                alt=""
                className={`${s.bgImg} ${i === slide ? s.bgActive : ''}`}
              />
            ))}
          </div>
        </div>
        <div className={s.shade} aria-hidden="true" />

        <header className={s.nav} data-reveal>
          <Link href="/" className={s.brand}>{site.brand}</Link>
          <nav className={s.navLinks} aria-label="Main">
            <a href="#drop">The drop</a>
            <a href="#table">The table</a>
            <a href="#event">Event</a>
          </nav>
          <div className={s.navRight}>
            <SoundToggle />
            <button type="button" className={s.navCta} onClick={openModal} data-magnetic>
              Get on the list
            </button>
          </div>
        </header>

        <div className={s.meta}>
          <p data-reveal>{site.series}<br />{site.edition}</p>
          <p data-reveal className={s.right}>{site.venue}<br />{site.city}</p>
          <p data-reveal>{site.date}</p>
          <p data-reveal className={s.right}>{site.time}<br />{site.entry}</p>
        </div>

        <h1 className={s.title} ref={heroTitle}>
          {site.title.map((w) => (
            <span key={w} className={s.titleMask}>
              <span className={s.titleLine} data-line>{w}</span>
            </span>
          ))}
        </h1>

        <div className={s.heroFoot}>
          <p className={s.tagline} data-reveal>{site.tagline}</p>
          <a href="#drop" className={s.heroCta} data-reveal data-magnetic>
            {site.cta} <span aria-hidden="true">↓</span>
          </a>
          <p className={s.caption} data-reveal aria-live="polite">
            <span>{String(slide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}</span>
            <span>{slides[slide].caption}</span>
          </p>
        </div>
      </section>

      {/* The drop */}
      <section id="drop" className={s.drop}>
        <div className={s.dropHead}>
          <h2 className={s.dropTitle} data-fx="lines">The drop</h2>
          <p className={s.dropMeta} data-fx="rise">
            {String(products.length).padStart(2, '0')} pieces live<br />
            More dropping before the pop-up
          </p>
        </div>

        <ul className={s.grid}>
          {products.map((p) => (
            <li key={p.slug} data-fx="rise">
              <Link href={`/drop/${p.slug}`} className={s.card} data-cursor="Shop">
                <div className={s.cardMedia}>
                  <img src={p.media[0].src} alt={p.media[0].alt} />
                  {p.media[1] && <img src={p.media[1].src} alt="" className={s.cardAlt} />}
                  <span className={s.cardTag}>{p.category}</span>
                </div>
                <div className={s.cardInfo}>
                  <span className={s.cardName}>{p.name}</span>
                  <span className={s.cardPrice}>{formatKsh(p.price)}</span>
                  <span className={s.cardCreator}>by {p.creator}</span>
                </div>
              </Link>
            </li>
          ))}
          {Array.from({ length: UPCOMING }, (_, i) => (
            <li key={`soon-${i}`} data-fx="rise">
              <div className={s.soon}>
                <span className={s.soonNum}>{String(products.length + i + 1).padStart(2, '0')}</span>
                <span>Dropping soon</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* The table — past events, each card opens its page */}
      <section id="table" className={s.table} aria-label="Past events">
        <div className={s.tableHead}>
          <h2 data-fx="lines">Welcome to the table</h2>
          <p data-fx="rise">Past nights, shoots and pop-ups. Tap a card to watch it back.</p>
        </div>
        <div className={s.marquee} ref={marquee}>
          <ul className={s.marqueeTrack}>
            {strip.map((ev, i) => {
              const copy = i >= pastEvents.length
              return (
                <li key={i} className={s.marqueeItem} aria-hidden={copy || undefined}>
                  <Link
                    href={`/table/${ev.slug}`}
                    className={s.eventCard}
                    data-cursor="View"
                    tabIndex={copy ? -1 : undefined}
                  >
                    <img src={ev.cover} alt={copy ? '' : `${ev.title} — ${ev.edition}`} loading="lazy" />
                    <span className={s.eventCardShade} aria-hidden="true" />
                    <span className={s.eventCardMeta}>{ev.edition}</span>
                    <span className={s.eventCardTitle}>{ev.title}</span>
                    <span className={s.eventCardPlay} aria-hidden="true">▶ Watch</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* Event strip */}
      <section id="event" className={s.event}>
        <div className={s.eventGrid} data-fx="rise">
          <p>{site.series}<br />{site.edition}</p>
          <p className={s.right}>{site.venue}<br />{site.city}</p>
          <p>{site.date}</p>
          <p className={s.right}>{site.time}<br />{site.entry}</p>
        </div>
        <h2 className={s.eventTitle} data-fx="lines">{site.title.join(' ')}</h2>
        <button type="button" className={s.eventCta} onClick={openModal} data-magnetic>
          Get on the list
        </button>
      </section>

      <WishlistModal isOpen={modalOpen} onClose={closeModal} />
    </div>
  )
}
