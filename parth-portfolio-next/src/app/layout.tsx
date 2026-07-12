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
  title: 'Parth Portfolio',
  description: 'Creative and animated portfolio',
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
