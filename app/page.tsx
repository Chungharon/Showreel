'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import WishlistModal from '../components/WishlistModal'
import { site } from './data/site'
import { formatKsh, products } from './data/products'
import s from './home.module.css'

const SLIDE_MS = 4500
const UPCOMING = 2 // placeholder "dropping soon" cards in the grid

export default function Home() {
  const root = useRef<HTMLDivElement>(null)
  const [slide, setSlide] = useState(0)
  const [ready, setReady] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const slides = site.heroImages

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

      tl.to(counter, {
        v: 100,
        duration: 1.6,
        ease: 'power2.inOut',
        onUpdate: () => {
          if (out) out.textContent = String(Math.round(counter.v)).padStart(3, '0')
        },
      })
        .to('[data-loader]', { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, '+=0.15')
        .from('[data-bg]', { scale: 1.25, duration: 1.6, ease: 'power3.out' }, '<0.1')
        .fromTo('[data-line]', { y: 0, yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.12, ease: 'power4.out' }, '<0.35')
        .to('[data-reveal]', { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.06, ease: 'power3.out' }, '<0.2')
    }, root)
    return () => ctx.revert()
  }, [])

  // Cross-fade the hero photos once the intro is done
  useEffect(() => {
    if (!ready) return
    const id = window.setInterval(() => setSlide((i) => (i + 1) % slides.length), SLIDE_MS)
    return () => window.clearInterval(id)
  }, [ready, slides.length])

  const openModal = () => {
    setModalOpen(true)
    document.body.style.overflow = 'hidden'
  }
  const closeModal = () => {
    setModalOpen(false)
    document.body.style.overflow = 'auto'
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
      <section className={s.hero} aria-label={site.title.join(' ')}>
        <div className={s.bg} data-bg aria-hidden="true">
          {slides.map((img, i) => (
            <img
              key={img.src}
              src={img.src}
              alt=""
              className={`${s.bgImg} ${i === slide ? s.bgActive : ''}`}
            />
          ))}
        </div>
        <div className={s.shade} aria-hidden="true" />

        <header className={s.nav} data-reveal>
          <Link href="/" className={s.brand}>{site.brand}</Link>
          <nav className={s.navLinks} aria-label="Main">
            <a href="#drop">The drop</a>
            <a href="#table">The table</a>
            <a href="#event">Event</a>
          </nav>
          <button type="button" className={s.navCta} onClick={openModal}>
            Get on the list
          </button>
        </header>

        <div className={s.meta}>
          <p data-reveal>{site.series}<br />{site.edition}</p>
          <p data-reveal className={s.right}>{site.venue}<br />{site.city}</p>
          <p data-reveal>{site.date}</p>
          <p data-reveal className={s.right}>{site.time}<br />{site.entry}</p>
        </div>

        <h1 className={s.title}>
          {site.title.map((w) => (
            <span key={w} className={s.titleMask}>
              <span className={s.titleLine} data-line>{w}</span>
            </span>
          ))}
        </h1>

        <div className={s.heroFoot}>
          <p className={s.tagline} data-reveal>{site.tagline}</p>
          <a href="#drop" className={s.heroCta} data-reveal>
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
          <h2 className={s.dropTitle}>The drop</h2>
          <p className={s.dropMeta}>
            {String(products.length).padStart(2, '0')} pieces live<br />
            More dropping before the pop-up
          </p>
        </div>

        <ul className={s.grid}>
          {products.map((p) => (
            <li key={p.slug}>
              <Link href={`/drop/${p.slug}`} className={s.card}>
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
            <li key={`soon-${i}`}>
              <div className={s.soon}>
                <span className={s.soonNum}>{String(products.length + i + 1).padStart(2, '0')}</span>
                <span>Dropping soon</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Moving strip — the table */}
      <section id="table" className={s.table} aria-label="Photos from the table">
        <div className={s.tableHead}>
          <h2>Welcome to the table</h2>
          <p>Nairobi creators, models and friends — one room, one night.</p>
        </div>
        <div className={s.marquee}>
          <div className={s.marqueeTrack}>
            {[...site.gallery, ...site.gallery].map((g, i) => (
              <figure key={i} className={s.marqueeItem} aria-hidden={i >= site.gallery.length}>
                <img src={g.src} alt={i < site.gallery.length ? g.alt : ''} loading="lazy" />
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Event strip */}
      <section id="event" className={s.event}>
        <div className={s.eventGrid}>
          <p>{site.series}<br />{site.edition}</p>
          <p className={s.right}>{site.venue}<br />{site.city}</p>
          <p>{site.date}</p>
          <p className={s.right}>{site.time}<br />{site.entry}</p>
        </div>
        <h2 className={s.eventTitle}>{site.title.join(' ')}</h2>
        <button type="button" className={s.eventCta} onClick={openModal}>
          Get on the list
        </button>
      </section>

      <WishlistModal isOpen={modalOpen} onClose={closeModal} />
    </div>
  )
}
