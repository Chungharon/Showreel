'use client'

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'

export type SoundStatus = 'idle' | 'loading' | 'playing' | 'error'

type SoundState = {
  status: SoundStatus
  playing: boolean
  title: string
  toggle: () => void
}

const SoundContext = createContext<SoundState | null>(null)

const VOLUME = 0.7
const START_VOLUME = 0.25

/**
 * One audio element for the whole site, so the music keeps playing while
 * visitors move between pages. The element is created inside the first tap
 * (what iPhones require), and music only ever starts from a tap.
 * Note: iPhones ignore volume set by websites, so there it plays at the
 * phone's own volume; the fade only happens on other devices.
 */
export function SoundProvider({ src, title, children }: { src: string; title: string; children: React.ReactNode }) {
  const audio = useRef<HTMLAudioElement | null>(null)
  const fade = useRef<number>(0)
  const [status, setStatus] = useState<SoundStatus>('idle')

  // Stop everything if the provider unmounts
  useEffect(
    () => () => {
      cancelAnimationFrame(fade.current)
      audio.current?.pause()
    },
    []
  )

  const fadeTo = (el: HTMLAudioElement, target: number, ms: number, done?: () => void) => {
    cancelAnimationFrame(fade.current)
    const from = el.volume
    const start = performance.now()
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / ms)
      try {
        el.volume = from + (target - from) * t
      } catch {
        /* some browsers do not allow changing volume */
      }
      if (t < 1) fade.current = requestAnimationFrame(step)
      else done?.()
    }
    fade.current = requestAnimationFrame(step)
  }

  const getAudio = () => {
    if (audio.current) return audio.current
    const el = new Audio(src)
    el.loop = true
    el.preload = 'auto'
    el.addEventListener('playing', () => setStatus('playing'))
    el.addEventListener('waiting', () => setStatus((s) => (s === 'playing' ? 'loading' : s)))
    el.addEventListener('error', () => setStatus('error'))
    audio.current = el
    return el
  }

  const toggle = useCallback(() => {
    const el = getAudio()

    if (status === 'playing' || status === 'loading') {
      setStatus('idle')
      fadeTo(el, 0, 500, () => el.pause())
      return
    }

    // A failed load needs a fresh request
    if (el.error) el.load()

    setStatus('loading')
    cancelAnimationFrame(fade.current)
    try {
      el.volume = START_VOLUME
    } catch {}
    // play() must be called right here, inside the tap
    el.play()
      .then(() => fadeTo(el, VOLUME, 1200))
      .catch((err) => {
        console.error('Music could not start:', err)
        setStatus('error')
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, src])

  return (
    <SoundContext.Provider value={{ status, playing: status === 'playing' || status === 'loading', title, toggle }}>
      {children}
    </SoundContext.Provider>
  )
}

export function useSound() {
  const ctx = useContext(SoundContext)
  if (!ctx) throw new Error('useSound must be used inside <SoundProvider>')
  return ctx
}
