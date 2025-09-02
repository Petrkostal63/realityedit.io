import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Real Estate Photo Editor | AI-Powered Property Image Enhancement',
  description: 'Transform your property photos with AI-powered editing. Professional real estate photography enhancement with before/after preview.',
  keywords: 'real estate, photo editing, AI, property photography, image enhancement',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 min-h-screen`}>
        {children}
      </body>
    </html>
  )
}
