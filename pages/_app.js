import { Outfit, Syne, IBM_Plex_Mono } from 'next/font/google'
import '../styles/globals.css'

const sans = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-sans',
})

const display = Syne({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-display',
})

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
})

export default function App({ Component, pageProps }) {
  return (
    <div className={`${sans.className} ${sans.variable} ${display.variable} ${mono.variable}`}>
      <Component {...pageProps} />
    </div>
  )
}
