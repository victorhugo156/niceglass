import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import LeafProjection from '@/components/LeafProjection'
import { ETSY_SHOP_URL } from '@/lib/site'
import '../styles/globals.css'

export const metadata: Metadata = {
    title: 'Nice Glass',
    description: 'Handmade stained-glass suncatchers from Nice Glass, made and sold one piece at a time.',
  }

  const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
  });
  
  const playfair = Playfair_Display({
    subsets: ["latin"],
    variable: "--font-playfair",
  });

export default function RootLayout({ children,}: {children: React.ReactNode}) {
    return (
      <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
        <body className='antialiased'>
          <LeafProjection />
          <div className="page">
            <Header />
            {children}
            <Footer etsyShopUrl={ETSY_SHOP_URL} />
          </div>
        </body>
      </html>
    )
  }