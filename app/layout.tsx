import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Cycle Partner Guide',
  description: 'A practical guide to understanding her hormonal rhythm',
  manifest: '/manifest.json',
  themeColor: '#1a1a1a',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Partner Guide',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
