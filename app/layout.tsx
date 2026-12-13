import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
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
    siteName: '2026 Xmas Party Cocktails Recipe',
    locale: 'ja_JP',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '2026 Xmas Party Cocktails Recipe',
    description: '2026 Xmas Party Cocktails Recipe - カクテルレシピWikiアプリ',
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
      <head>
        <link rel="apple-touch-icon" href="/icon-192.png" />
      </head>
      <body>{children}</body>
    </html>
  );
}

