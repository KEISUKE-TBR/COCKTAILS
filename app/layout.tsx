import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond } from 'next/font/google';
import './globals.css';

// 英字の表題と装飾用。メニュー表と同じ書体
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500'],
  variable: '--font-cormorant',
  display: 'swap',
});

// 保存済みのテーマを描画前に当てる（切り替えた人だけ）
const themeScript = "try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light')document.documentElement.classList.add(t)}catch(e){}";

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
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f4f1ea' },
    { media: '(prefers-color-scheme: dark)', color: '#0d1f17' },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" className={cormorant.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

