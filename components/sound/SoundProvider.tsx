'use client'

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

type SoundState = {
  playing: boolean
  unavailable: boolean
  title: string
  toggle: () => void
}

const SoundContext = createContext<SoundState | null>(null)

const VOLUME = 0.6

/**
 * One audio element for the whole site, so the music keeps playing while
 * visitors move between pages. It only ever starts when someone taps the
 * speaker button (browsers block sound that starts by itself anyway).
 */
export function SoundProvider({ src, title, children }: { src: string; title: string; children: React.ReactNode }) {
  const audio = useRef<HTMLAudioElement | null>(null)
  const [playing, setPlaying] = useState(false)
  const [unavailable, setUnavailable] = useState(false)

  useEffect(() => {
    const el = new Audio()
    el.src = src
    el.loop = true
    el.preload = 'none'
    el.volume = 0
    el.addEventListener('error', () => {
      setUnavailable(true)
      setPlaying(false)
    })
    audio.current = el
    return () => {
      el.pause()
      audio.current = null
    }
  }, [src])

  const toggle = useCallback(() => {
    const el = audio.current
    if (!el) return
    gsap.killTweensOf(el)
    if (playing) {
      setPlaying(false)
      gsap.to(el, { volume: 0, duration: 0.6, ease: 'power2.out', onComplete: () => el.pause() })
      return
    }
    setUnavailable(false)
    setPlaying(true)
    el.play()
      .then(() => gsap.to(el, { volume: VOLUME, duration: 1.2, ease: 'power2.in' }))
      .catch(() => {
        setPlaying(false)
        setUnavailable(true)
      })
  }, [playing])

  return (
    <SoundContext.Provider value={{ playing, unavailable, title, toggle }}>{children}</SoundContext.Provider>
  )
}

export function useSound() {
  const ctx = useContext(SoundContext)
  if (!ctx) throw new Error('useSound must be used inside <SoundProvider>')
  return ctx
}
