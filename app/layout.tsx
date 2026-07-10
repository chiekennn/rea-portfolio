import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Poppins, Dancing_Script } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-poppins',
})

const dancing = Dancing_Script({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-dancing',
})

export const metadata: Metadata = {
  title: 'Rea — Virtual Assistant, Social Media & AI Automation',
  description:
    'Rea is a Virtual Assistant, Social Media Manager, and AI Automation Specialist helping brands work smarter and shine brighter.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#171334',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`dark bg-background ${cormorant.variable} ${poppins.variable} ${dancing.variable}`}
    >
      <body className="antialiased font-sans">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
