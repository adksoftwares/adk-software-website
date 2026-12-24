import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import { headers } from 'next/headers';
import Script from 'next/script';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppWidget from '@/components/WhatsAppWidget';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://adksoftwares.com'),
  title: {
    default: 'AK Software Solutions | Custom Software, Mobile Apps & Smart POS Systems',
    template: '%s | AK Software Solutions',
  },
  description:
    'AK Software Solutions designs and engineers SmartPOS retail systems, native Android applications, full-stack web platforms, and custom workflow automation from Batticaloa, Sri Lanka.',
  icons: {
    icon: '/logo.png?v=3',
    shortcut: '/favicon-32x32.png',
    apple: '/favicon.png',
  },
  openGraph: {
    title: 'AK Software Solutions',
    description:
      'Custom Software, Native Mobile Apps & Smart POS Systems Built for Real-World Operations.',
    url: 'https://adksoftwares.com',
    siteName: 'AK Software Solutions',
    images: [
      {
        url: 'https://adksoftwares.com/og-image.jpg',
        width: 1024,
        height: 1024,
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://adksoftwares.com/og-image.jpg'],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const nonce = (await headers()).get('x-nonce') ?? undefined;

  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-slate-900 antialiased selection:bg-blue-100 selection:text-blue-900">
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-THC42YJP3Q"
          strategy="afterInteractive"
          nonce={nonce}
        />
        <Script id="google-analytics" strategy="afterInteractive" nonce={nonce}>
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-THC42YJP3Q', {
              allow_google_signals: false,
              allow_ad_personalization_signals: false,
            });
          `}
        </Script>

        <Navbar />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
        <WhatsAppWidget />
      </body>
    </html>
  );
}
