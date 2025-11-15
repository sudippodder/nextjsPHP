import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'NS Tech Service - Web & Mobile Development',
  description: 'Professional web and mobile development services. We create exceptional digital solutions that drive growth and innovation.',
  keywords: 'web development, mobile development, UI/UX design, digital marketing, app development',
  openGraph: {
    title: 'NS Tech Service - Web & Mobile Development',
    description: 'Professional web and mobile development services',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
