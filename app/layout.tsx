import type { Metadata } from 'next';
import Script from 'next/script';
import { Manrope, Hanken_Grotesk } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MobileTabBar from '@/components/layout/MobileTabBar';
import AdSlot from '@/components/monetization/AdSlot';
const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

const hanken = Hanken_Grotesk({
  subsets: ['latin'],
  variable: '--font-hanken',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://calcbucket.com'),
  title: {
    default: 'CalcBucket — Free Scientific Calculator Online',
    template: '%s | CalcBucket',
  },
  description: 'Free scientific calculator with step-by-step solutions. Trusted by US university students, professors, and STEM professionals.',
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico',
    apple: '/assets/icon-192.png',
  },
  openGraph: {
    siteName: 'CalcBucket',
    type: 'website',
    locale: 'en_US',
  },
  robots: { index: true, follow: true },
};
const GA_ID = process.env.NEXT_PUBLIC_GA_ID; 
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${hanken.variable}`}>
      <body className="bg-surface font-sans text-on-surface antialiased">
        {GA_ID && (
  <>
    <Script
      src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
      strategy="afterInteractive"
    />
    <Script id="google-analytics" strategy="afterInteractive">
      {`
        window.dataLayer = window.dataLayer || [];
        function gtag(){window.dataLayer.push(arguments);}
        window.gtag = gtag;
        gtag('js', new Date());
        gtag('config', '${GA_ID}');
      `}
    </Script>
  </>
)}

        <Navbar />
        <div className="bg-surface-container-lowest border-b border-outline-variant/20 py-2 px-4">
          <AdSlot variant="leaderboard" />
        </div>
        <main id="main-content" className="min-h-screen pb-16 md:pb-0">
          {children}
        </main>
        <Footer />
        <MobileTabBar />
        <Script
          id="sw-register"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js').catch(function() {});
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}
