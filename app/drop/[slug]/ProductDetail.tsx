'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import WishlistModal from '../../../components/WishlistModal'
import { lockScroll } from '../../../components/motion/SmoothScroll'
import SoundToggle from '../../../components/sound/SoundToggle'
import { formatKsh, type Product } from '../../data/products'
import { site } from '../../data/site'
import s from './product.module.css'

type Props = {
  product: Product
  next: { slug: string; name: string }
}

export default function ProductDetail({ product, next }: Props) {
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState<string | null>(product.sections[0]?.title ?? null)
  const [size, setSize] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const dragX = useRef<number | null>(null)
  const count = product.media.length

  const go = useCallback((i: number) => setActive(((i % count) + count) % count), [count])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (modalOpen) return
      if (e.key === 'ArrowRight') go(active + 1)
      if (e.key === 'ArrowLeft') go(active - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, go, modalOpen])

  // Swipe / drag on the stage
  const onPointerDown = (e: React.PointerEvent) => {
    dragX.current = e.clientX
  }
  const onPointerUp = (e: React.PointerEvent) => {
    if (dragX.current === null) return
    const dx = e.clientX - dragX.current
    dragX.current = null
    if (Math.abs(dx) > 50) go(active + (dx < 0 ? 1 : -1))
  }

  const reserve = () => {
    if (!size) {
      setNotice('Pick a size first.')
      return
    }
    // TODO(backend): send { slug: product.slug, size } to the reservation endpoint.
    setNotice(`Size ${size} selected — reservations open soon.`)
  }

  const openModal = () => {
    setModalOpen(true)
    lockScroll(true)
  }
  const closeModal = () => {
    setModalOpen(false)
    lockScroll(false)
  }

  return (
    <main className={s.page}>
      {/* Media stage */}
      <section
        className={s.stage}
        aria-label={`${product.name} photos`}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (dragX.current = null)}
      >
        <Link href="/#drop" className={s.back} aria-label="Back to the drop" data-magnetic>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20 12H5M11 5l-7 7 7 7" />
          </svg>
        </Link>

        <div
          className={s.track}
          style={{
            transform: `translateX(calc((100% - var(--slide-w)) / 2 - ${active} * var(--slide-w)))`,
          }}
        >
          {product.media.map((m, i) => (
            <button
              key={i}
              type="button"
              className={`${s.slide} ${i === active ? s.slideActive : ''}`}
              data-cursor={i === active ? 'Drag' : 'View'}
              onClick={() => go(i)}
              aria-label={i === active ? m.alt : `Show photo ${i + 1}`}
              aria-current={i === active}
              tabIndex={i === active ? -1 : 0}
            >
              <img src={m.src} alt={m.alt} draggable={false} />
            </button>
          ))}
        </div>

        <div className={s.stageControls}>
          <button type="button" onClick={() => go(active - 1)} aria-label="Previous photo">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <span className={s.counter}>
            {String(active + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>
          <button type="button" onClick={() => go(active + 1)} aria-label="Next photo">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </section>

      {/* Info panel */}
      <aside className={s.panel}>
        <header className={s.bar}>
          <Link href="/" className={s.brand}>{site.brand}</Link>
          <nav className={s.barLinks} aria-label="Main">
            <Link href="/#drop">The drop</Link>
            <span aria-hidden="true">/</span>
            <Link href="/#event">Event</Link>
            <SoundToggle className={s.sound} />
          </nav>
        </header>

        <Link href="/#drop" className={s.backMobile}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5M11 5l-7 7 7 7" /></svg>
          Back to the drop
        </Link>

        <div className={s.titleBlock}>
          <p className={s.kicker}>{product.category} · {site.edition}</p>
          <h1 className={s.title}>{product.name}</h1>
          <p className={s.subtitle}>by {product.creator}</p>
        </div>

        <div className={s.metaRow}>
          <span className={s.price}>{formatKsh(product.price)}</span>
          <span>{site.date}</span>
        </div>

        <div className={s.thumbs} role="tablist" aria-label="Choose photo">
          {product.media.map((m, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={m.alt}
              className={`${s.thumb} ${i === active ? s.thumbActive : ''}`}
              onClick={() => go(i)}
            >
              <img src={m.src} alt="" />
            </button>
          ))}
        </div>

        <p className={s.description}>{product.summary}</p>

        <fieldset className={s.sizes}>
          <legend>Size</legend>
          <div className={s.sizeList}>
            {product.sizes.map((sz) => (
              <button
                key={sz}
                type="button"
                aria-pressed={size === sz}
                className={`${s.size} ${size === sz ? s.sizeActive : ''}`}
                onClick={() => {
                  setSize(sz)
                  setNotice(null)
                }}
              >
                {sz}
              </button>
            ))}
          </div>
        </fieldset>

        <div className={s.sections}>
          {product.sections.map((sec) => {
            const isOpen = open === sec.title
            const id = `sec-${sec.title.toLowerCase().replace(/\W+/g, '-')}`
            return (
              <div key={sec.title} className={`${s.section} ${isOpen ? s.sectionOpen : ''}`}>
                <button
                  type="button"
                  className={s.sectionHead}
                  aria-expanded={isOpen}
                  aria-controls={id}
                  onClick={() => setOpen(isOpen ? null : sec.title)}
                >
                  <span>{sec.title}</span>
                  <span className={s.plus} aria-hidden="true" />
                </button>
                <div id={id} className={s.sectionBody} role="region" aria-label={sec.title}>
                  <div>
                    {sec.body && <p className={s.sectionText}>{sec.body}</p>}
                    {sec.items && (
                      <dl>
                        {sec.items.map((it) => (
                          <div key={it.label} className={s.item}>
                            <dt>{it.label}</dt>
                            <dd>{it.value}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className={s.actions}>
          <button type="button" className={s.cta} onClick={reserve} data-magnetic>
            Reserve at the pop-up
          </button>
          <p className={s.notice} role="status">{notice}</p>
          <button type="button" className={s.secondary} onClick={openModal}>
            Get on the list for the next drop
          </button>
          <Link href={`/drop/${next.slug}`} className={s.next}>
            <span>Next piece</span>
            <span>{next.name} →</span>
          </Link>
        </div>
      </aside>

      <WishlistModal isOpen={modalOpen} onClose={closeModal} />
    </main>
  )
}
