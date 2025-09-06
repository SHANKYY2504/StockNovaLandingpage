import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'StockNova - Smart Investment Companion',
  description: 'Your intelligent companion for stock market insights, real-time analysis, and smart investment decisions. Free Android app with AI-powered recommendations.',
  keywords: 'stock market, investment app, AI trading, portfolio tracker, real-time stock data, investment insights',
  authors: [{ name: 'StockNova Team' }],
  openGraph: {
    title: 'StockNova - Smart Investment Companion',
    description: 'Your intelligent companion for stock market insights, real-time analysis, and smart investment decisions.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'StockNova - Smart Investment Companion',
    description: 'Your intelligent companion for stock market insights, real-time analysis, and smart investment decisions.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}