import type { Metadata, Viewport } from 'next';
import './globals.css';

const SITE_URL = 'https://cocktails-xmas-2026.j-keisuke.workers.dev';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: '2026 Xmas Party Cocktails Recipe',
  description: '2026 Xmas Party Cocktails Recipe - カクテルレシピWikiアプリ',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    title: '2026 Xmas Party Cocktails Recipe',
    statusBarStyle: 'black-translucent',
  },
  openGraph: {
    title: '2026 Xmas Party Cocktails Recipe',
    description: '2026 Xmas Party Cocktails Recipe - カクテルレシピWikiアプリ',
    url: SITE_URL,
    siteName: '2026 Xmas Party Cocktails Recipe',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: '2026 Xmas Party Cocktails Recipe',
      },
    ],
    locale: 'ja_JP',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '2026 Xmas Party Cocktails Recipe',
    description: '2026 Xmas Party Cocktails Recipe - カクテルレシピWikiアプリ',
    images: ['/og-image.png'],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#0a0a0a',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}

