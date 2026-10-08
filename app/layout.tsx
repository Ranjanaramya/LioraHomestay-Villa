import type { Metadata, Viewport } from 'next';
import './globals.css';
import { SanithuNavbar } from '@/components/navbar/SanithuNavbar';
import { SanithuFooter } from '@/components/footer/SanithuFooter';
import { SanithuWhatsApp } from '@/components/concierge/SanithuWhatsApp';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Liora Homestay & Villa Galle | Tropical Island Getaway Sri Lanka',
    template: '%s | Liora Homestay & Villa Galle',
  },
  description: 'A peaceful tropical stay in Galle, just 700m from Pitiwella Beach. Enjoy comfortable accommodation, lush garden pergola, fresh daily breakfast, and warm Sri Lankan hospitality.',
  keywords: ['Liora', 'Liora Villa Galle', 'Liora Homestay Galle', 'Pitiwella Beach hotel', 'Villa in Galle Sri Lanka', 'Southern Sri Lanka boutique guest house'],
  authors: [{ name: 'Liora Homestay & Villa' }],
  creator: 'Liora',
  publisher: 'Liora Homestay & Villa Galle',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    title: 'Liora Homestay & Villa Galle | Tropical Island Getaway Sri Lanka',
    description: 'A peaceful tropical stay in Galle, just 700m from Pitiwella Beach. Enjoy comfortable accommodation, lush garden pergola, and warm Sri Lankan hospitality.',
    siteName: 'Liora Homestay & Villa',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'Liora Homestay & Villa Galle',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Liora Homestay & Villa Galle | Tropical Island Getaway Sri Lanka',
    description: 'A peaceful tropical stay in Galle, just 700m from Pitiwella Beach.',
    images: ['https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#0E4D64',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#FAF6EE] text-[#1E3A45] antialiased min-h-screen flex flex-col justify-between selection:bg-[#BAE6FD] selection:text-[#0E4D64]">
        <SanithuNavbar />
        <main className="flex-grow">{children}</main>
        <SanithuFooter />
        <SanithuWhatsApp />
      </body>
    </html>
  );
}
