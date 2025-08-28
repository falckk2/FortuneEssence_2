import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Fortune Essence - Affordable Luxury Essential Oils',
  description: 'Premium essential oils and aromatherapy products at affordable prices. Experience nature\'s best with Fortune Essence.',
  keywords: 'essential oils, aromatherapy, lavender oil, natural products, wellness',
  authors: [{ name: 'Fortune Essence' }],
  viewport: 'width=device-width, initial-scale=1',
  robots: 'index, follow',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#f4f2ed" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={`${inter.className} bg-beige-50 text-gray-900`}>
        {children}
      </body>
    </html>
  )
}
