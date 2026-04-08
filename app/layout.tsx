import type { Metadata } from 'next'
import { Nunito_Sans, Geist_Mono } from 'next/font/google'
import { Lato } from 'next/font/google'
import { Manrope } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

// Main font - Nunito Sans (closest to Avenir)
const nunitoSans = Nunito_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '500', '600', '700'], // Common weights for Avenir feel
  display: 'swap',
});

const lato = Lato({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '700'],  
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '500', '600', '700'], // Good range for UI
  display: 'swap',
});

// Mono font (kept as before)
const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'Smart.R | AI-Powered Applicant Tracking System',
  description: 'The all-in-one AI-powered ATS. From candidate sourcing to hire in one powerful platform. Built by recruiters, for recruiters.',
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}