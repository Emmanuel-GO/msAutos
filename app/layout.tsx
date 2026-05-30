import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { WishlistProvider } from '@/lib/wishlist-context'
import ScrollIndicator from '@/components/scroll-indicator'
import './globals.css'

const _geist = Geist({ subsets: ["latin"], display: 'swap', variable: '--font-sans' });
const _geistMono = Geist_Mono({ subsets: ["latin"], display: 'swap', variable: '--font-mono' });

export const metadata: Metadata = {
  title: 'Mikayp Shopify Autos - Premium Luxury Cars Nigeria',
  description: 'Discover premium luxury vehicles. Fast RC transfer, best prices, instant payment. Sell or buy cars with ease on Mikayp Shopify Autos.',
  keywords: 'luxury cars, car dealer Nigeria, premium vehicles, auto financing, RC transfer, buy sell cars',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'Mikayp Shopify Autos - Premium Luxury Cars',
    description: 'Best prices. Fast RC transfer. Premium vehicles guaranteed.',
    url: 'https://mikaypautos.com',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <head>
        {/* Google Analytics */}
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
                `,
              }}
            />
          </>
        )}

        {/* Meta Pixel */}
        {process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID && (
          <script
            dangerouslySetInnerHTML={{
              __html: `
                !function(f,b,e,v,n,t,s)
                {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                n.queue=[];t=b.createElement(e);t.async=!0;
                t.src=v;s=b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t,s)}(window, document,'script',
                'https://connect.facebook.net/en_US/fbevents.js');
                fbq('init', '${process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID}');
                fbq('track', 'PageView');
              `,
            }}
          />
        )}
      </head>
      <body className={`${_geist.variable} ${_geistMono.variable} font-sans antialiased`}>
        <WishlistProvider>
          {children}
          <ScrollIndicator />
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </WishlistProvider>
      </body>
    </html>
  )
}
