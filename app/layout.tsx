import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
});

const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"],
  variable: '--font-space-grotesk'
});

export const metadata: Metadata = {
  title: 'IJATECH - Services Numériques & IA | Digital Services & AI',
  description: 'IJATECH - Votre partenaire de services numériques et intelligence artificielle à Casablanca et Paris. Expertise en développement web, mobile, cloud, cybersécurité et IA.',
  keywords: ['ESN', 'services numériques', 'intelligence artificielle', 'IA', 'développement web', 'nearshoring', 'Casablanca', 'Paris'],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className="bg-background">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
