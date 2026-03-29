import type { Metadata } from 'next'
import { Noto_Serif_JP, Noto_Sans_JP, EB_Garamond, Lato } from 'next/font/google'
import './globals.css'
import HamburgerMenu from '@/components/HamburgerMenu'
import Footer from '@/components/Footer'
import Copyright from '@/components/Copyright'

const notoSerifJP = Noto_Serif_JP({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  display: 'swap',
  variable: '--font-noto-serif-jp',
})

const notoSansJP = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['300', '400'],
  display: 'swap',
  variable: '--font-noto-sans-jp',
})

const ebGaramond = EB_Garamond({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-eb-garamond',
})

const lato = Lato({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
  variable: '--font-lato',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.kosuke-matsushima.com'),
  title: {
    default: 'Kosuke Matsushima／現代芸術家',
    template: '%s｜松島 宏佑',
  },
  description: '現代芸術家 松島宏佑 のポートフォリオサイト',
  openGraph: {
    siteName: 'Kosuke Matsushima／現代芸術家',
    images: ['/images/og-image.png'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/images/og-image.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="ja"
      className={`${notoSerifJP.variable} ${notoSansJP.variable} ${ebGaramond.variable} ${lato.variable}`}
    >
      <body className="bg-white">
        <HamburgerMenu />
        <main>{children}</main>
        <Footer />
        <Copyright />
      </body>
    </html>
  )
}
