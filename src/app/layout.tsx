import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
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
        {children}
        </body>
      </html>
    )
 }