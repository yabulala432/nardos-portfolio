import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Nardi',
  description: 'Learn about me.',
  generator: 'Next.js',
  applicationName: 'Nardi Portfolio',
  icons: {
    icon: '/favicon.ico',
  },
  robots: {
    index: true,
    follow: true,
  },
  // seo meta tags
  openGraph: {
    title: 'Nardi',
    description: 'Learn about me.',
    url: 'https://nardos-portfolio.vercel.app/',
    siteName: 'Nardi Portfolio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Nardi Portfolio',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Nardi',
    description: 'Learn about me.',
    images: ['/og-image.png'],
  },  
  authors: [
    {
      name: 'Nardos Zelalem',
    },
    {
      name: 'Yeabsira Yonas',
      url: "https://portfolio-yeabsira.netlify.app/"
    }
  ],
  keywords: [
    'Nardi',
    'Nardos Zelalem',
    'Portfolio',
    'Social Media Manager',
    'Content Creator',
    'Digital Marketing',
    'Brand Strategist',
    'Ethiopia',
    'Freelancer',
    'Marketing Specialist', 
    'Social Media Consultant'
  ],

}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <title>Nardi</title>
        <meta name="description" content="Learn about me." />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
