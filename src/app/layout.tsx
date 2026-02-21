import type { Metadata } from 'next';
import { Geist, DM_Sans, Playfair_Display } from 'next/font/google';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const playfairDisplay = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  weight: ['600', '700', '800'],
});

export const metadata: Metadata = {
  title: 'Honest Cow - Pure Organic Dairy, Delivered Daily',
  description: 'Farm-fresh organic dairy from heritage Indian cow breeds (Gir, Sahiwal, Red Sindhi). Herbal feeding, daily quality testing, same-day delivery. No preservatives.',
  keywords: ['organic milk', 'A2 milk', 'Gir cow milk', 'farm fresh dairy', 'milk delivery', 'heritage breeds', 'organic dairy'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${dmSans.variable} ${playfairDisplay.variable} antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
