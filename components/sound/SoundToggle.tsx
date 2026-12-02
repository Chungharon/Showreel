'use client'

import { useSound } from './SoundProvider'
import s from './sound.module.css'

/** Speaker button for the top-right of each header. */
export default function SoundToggle({ className = '' }: { className?: string }) {
  const { playing, unavailable, title, toggle } = useSound()
  const label = unavailable ? 'Music unavailable' : playing ? `Pause music: ${title}` : `Play music: ${title}`

  return (
    <button
      type="button"
      className={`${s.toggle} ${playing ? s.on : ''} ${className}`}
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
  )
}
