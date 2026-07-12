import type { Metadata } from 'next'
import { Inter, Instrument_Serif, Fragment_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const instrumentSerif = Instrument_Serif({ 
  weight: '400', 
  subsets: ['latin'],
  variable: '--font-instrument'
})
const fragmentMono = Fragment_Mono({ 
  weight: '400', 
  subsets: ['latin'],
  variable: '--font-fragment'
})

export const metadata: Metadata = {
  title: 'Parth Goel | Founder & Ad Creative Expert',
  description: 'Portfolio of Parth Goel, Founder of LeadsClosr and Loopsocial. Specializing in AI-driven client acquisition, SaaS sales, and ad creative strategy.',
  keywords: ['Parth Goel', 'LeadsClosr', 'Loopsocial', 'Ad Creative', 'SaaS Founder', 'AI Tools', 'Client Acquisition', 'Vibe Coding', 'AI Video Generation'],
  authors: [{ name: 'Parth Goel' }],
  creator: 'Parth Goel',
  openGraph: {
    title: 'Parth Goel | Founder & Ad Creative Expert',
    description: 'Portfolio of Parth Goel, Founder of LeadsClosr and Loopsocial. Specializing in AI-driven client acquisition, SaaS sales, and ad creative strategy.',
    url: 'https://uptoparth.vercel.app',
    siteName: 'Parth Goel Portfolio',
    images: [
      {
        url: '/hero-pill-image.png',
        width: 800,
        height: 600,
        alt: 'Parth Goel Portfolio',
      }
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Parth Goel | Founder & Ad Creative Expert',
    description: 'Portfolio of Parth Goel, Founder of LeadsClosr and Loopsocial. Specializing in AI-driven client acquisition, SaaS sales, and ad creative strategy.',
    creator: '@uptoparth',
    images: ['/hero-pill-image.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${instrumentSerif.variable} ${fragmentMono.variable} font-sans bg-[#f4f4f4] text-[#111111] antialiased`}>
        {children}
      </body>
    </html>
  )
}
