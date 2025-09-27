import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import QueryClientWrapper from '../components/QueryClientWrapper'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata = {
  title: 'Property Consultants - Turning Properties into Opportunities',
  description: 'Premium real estate consultancy services in Lahore, Pakistan. Expert property solutions for buyers, investors, and overseas clients.',
  keywords: 'real estate, property consultants, Lahore, Pakistan, property investment, overseas clients',
  authors: [{ name: 'Property Consultants' }],
  openGraph: {
    title: 'Property Consultants - Turning Properties into Opportunities',
    description: 'Premium real estate consultancy services in Lahore, Pakistan',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Property Consultants - Turning Properties into Opportunities',
    description: 'Premium real estate consultancy services in Lahore, Pakistan',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
      </head>
      <body className={`${inter.className} antialiased`}>
        <QueryClientWrapper>
          <Navbar />
          <main className="relative overflow-hidden">
            {children}
          </main>
          <Footer />
        </QueryClientWrapper>
      </body>
    </html>
  )
}
