'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { site } from '../app/data/site'
import s from './wishlist.module.css'

interface WishlistModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmitSuccess?: () => void
}

export default function WishlistModal({ isOpen, onClose, onSubmitSuccess }: WishlistModalProps) {
  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const input = useRef<HTMLInputElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const titleId = useId()

  const handleClose = () => {
    setEmail('')
    setIsSubmitted(false)
    setError(null)
    onClose()
  }

  // Escape closes; focus the email field when the dialog opens
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && handleClose()
    window.addEventListener('keydown', onKey)
    const id = window.setTimeout(() => input.current?.focus(), 50)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.clearTimeout(id)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen])

  useEffect(() => {
    if (isSubmitted) closeBtn.current?.focus()
  }, [isSubmitted])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    if (!email) {
      setError('Enter your email address.')
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch('/api/subscribe-newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      if (!response.ok) {
        const data = await response.json().catch(() => ({}))
        throw new Error(data.message || 'Something went wrong. Please try again.')
      }
      setIsSubmitted(true)
      onSubmitSuccess?.()
    } catch (err: any) {
      console.error('Newsletter subscription error:', err)
      setError(err.message || 'Could not sign you up. Please try again later.')
    } finally {
      setIsLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className={s.backdrop} onClick={handleClose}>
      <div
        className={s.panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
      >
        <div className={s.top}>
          <span>{site.brand} · {site.edition}</span>
          <button type="button" className={s.close} onClick={handleClose} aria-label="Close">
            Close <span aria-hidden="true">×</span>
          </button>
        </div>

        {!isSubmitted ? (
          <>
            <h2 id={titleId} className={s.title}>Get on the list</h2>
            <p className={s.lede}>
              Be first to hear the date, the venue and which Nairobi creators are bringing what to the table.
            </p>
            <form className={s.form} onSubmit={handleSubmit} noValidate>
              <label className={s.label} htmlFor={`${titleId}-email`}>Email</label>
              <input
                ref={input}
                id={`${titleId}-email`}
                className={s.input}
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `${titleId}-error` : undefined}
                required
              />
              {error && (
                <p id={`${titleId}-error`} className={s.error} role="alert">{error}</p>
              )}
              <button type="submit" className={s.submit} disabled={isLoading}>
                {isLoading ? 'Joining…' : <>Join the table <span aria-hidden="true">→</span></>}
              </button>
              <p className={s.note}>One email per drop. No spam, ever.</p>
            </form>
          </>
        ) : (
          <>
            <h2 id={titleId} className={s.title}>{site.title.join(' ')}</h2>
            <p className={s.lede} role="status">
              You’re on the list. We’ll email you the date, the venue and the first look at the drop.
            </p>
            <button ref={closeBtn} type="button" className={s.submit} onClick={handleClose}>
              Back to the site
            </button>
          </>
        )}
      </div>
    </div>
  )
}
