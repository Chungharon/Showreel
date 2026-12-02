'use client'

import { useEffect, useState } from 'react'
import { useSound } from './SoundProvider'
import s from './sound.module.css'

/** Speaker button for the top-right of each header, with a short status note. */
export default function SoundToggle({ className = '' }: { className?: string }) {
  const { status, playing, title, toggle } = useSound()
  const [note, setNote] = useState<string | null>(null)

  // Show what is happening for a moment after each change
  useEffect(() => {
    const text =
      status === 'loading'
        ? 'Loading…'
        : status === 'playing'
          ? `Now playing · ${title}`
          : status === 'error'
            ? 'Couldn’t play the music — tap to retry'
            : null
    setNote(text)
    if (status === 'playing' || status === 'idle') {
      const id = window.setTimeout(() => setNote(null), 2600)
      return () => window.clearTimeout(id)
    }
  }, [status, title])

  const label =
    status === 'error'
      ? 'Music could not play. Tap to try again'
      : playing
        ? `Pause music: ${title}`
        : `Play music: ${title}`

  return (
    <span className={s.wrap}>
      <button
        type="button"
        className={`${s.toggle} ${status === 'playing' ? s.on : ''} ${status === 'loading' ? s.loading : ''} ${className}`}
        onClick={toggle}
        aria-pressed={playing}
        aria-label={label}
        title={label}
        data-magnetic
      >
        <svg viewBox="0 0 24 24" className={s.speaker} aria-hidden="true">
          <path d="M4 9h4l5-4v14l-5-4H4z" />
          {playing ? (
            <>
              <path className={s.wave} d="M16 9.5a3.5 3.5 0 0 1 0 5" />
              <path className={`${s.wave} ${s.wave2}`} d="M18.5 7a7 7 0 0 1 0 10" />
            </>
          ) : (
            <path d="M16.5 9.5l5 5M21.5 9.5l-5 5" />
          )}
        </svg>
        <span className={s.bars} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </button>
      <span className={`${s.note} ${note ? s.noteShow : ''} ${status === 'error' ? s.noteError : ''}`} role="status">
        {note}
      </span>
    </span>
  )
}
