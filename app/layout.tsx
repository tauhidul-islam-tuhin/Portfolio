import type { Metadata } from 'next';
import './globals.css';
import MotionFX from '@/components/MotionFX';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.tauhid.me'),
  title: 'Md. Tauhidul Islam Tuhin | AI-Driven Marketing Expert & Automation Specialist',
  description:
    'Official portfolio of Md. Tauhidul Islam Tuhin — AI-Driven Marketing Expert & Operations Manager with 6+ years experience in full-spectrum Digital Marketing, AI Workflows, Marketing Automation, Paid Ads, and Server-Side Tracking.',
  keywords: [
    'Md. Tauhidul Islam Tuhin',
    'AI-Driven Marketing Expert',
    'Marketing Automation',
    'Performance Marketing',
    'Google Ads Specialist',
    'Meta Ads Expert',
    'Server-Side Tracking',
    'Operations Manager',
    'Digital Marketing Dhaka'
  ],
  authors: [{ name: 'Md. Tauhidul Islam Tuhin' }],
  verification: {
    google: 'aCYcLKl71uLjLMAXbcley3a7LDoWuwomYHwn1ecxetE'
  },
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1
    }
  },
  icons: { icon: '/images/tuhin-portrait-office-dark.jpg' },
  openGraph: {
    title: 'Md. Tauhidul Islam Tuhin | AI-Driven Marketing Expert & Automation Specialist',
    description:
      'Scale your business with AI-Driven Marketing, Marketing Automation, Full-Funnel Paid Ads, and enterprise Server-Side Tracking.',
    url: 'https://www.tauhid.me',
    siteName: 'tauhid.me',
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: '/images/tuhin-portrait-office-dark.jpg',
        alt: 'Md. Tauhidul Islam Tuhin — AI-Driven Marketing Expert & Automation Specialist'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Md. Tauhidul Islam Tuhin | AI-Driven Marketing Expert & Automation Specialist',
    description:
      'Scale your business with AI-Driven Marketing, Marketing Automation, Full-Funnel Paid Ads, and enterprise Server-Side Tracking.',
    images: ['/images/tuhin-portrait-office-dark.jpg']
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <head>
        {/* Google Analytics 4 */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-W70WXTJL2Q" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-W70WXTJL2Q');`
          }}
        />
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-TNR3QJ5J');`
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=Space+Grotesk:wght@500;600;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-blue-600/30 selection:text-white font-sans bg-[#030712] text-white">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-TNR3QJ5J"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <MotionFX />
        {children}
      </body>
    </html>
  );
}
