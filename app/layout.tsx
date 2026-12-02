import type { Metadata } from 'next'
import { Anton, Inter_Tight, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import SmoothScroll from '../components/motion/SmoothScroll'
import Cursor from '../components/motion/Cursor'
import { SoundProvider } from '../components/sound/SoundProvider'
import { site } from './data/site'

const display = Anton({ weight: '400', subsets: ['latin'], variable: '--font-display' })
const grotesk = Inter_Tight({ subsets: ['latin'], weight: ['400', '500', '600', '800'], variable: '--font-grotesk' })
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono' })

export const metadata: Metadata = {
  title: 'Breaking Bread KE | Swahili art pop-up, Nairobi',
  description: 'Nairobi creators, Swahili art clothing and objects — a pop-up shop and event.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${grotesk.variable} ${mono.variable}`}>
      <body>
        <SmoothScroll />
        <SoundProvider src={site.music.src} title={site.music.title}>
          {children}
        </SoundProvider>
        <Cursor />
      </body>
    </html>
  )
}
