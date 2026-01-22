import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { Toaster } from 'sonner'
import Script from 'next/script'
import "./mega-menu.css";
import "@/components/home/blog/blog-section.css";
import "@/components/home/manufacturer/manufacturer-section.css";


import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageLoader } from "@/components/shared/PageLoader";
import { getCloudinaryUrl } from '@/lib/cloudinary';

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: 'swap',
});

const poppins = Poppins({
  weight: ['400', '500', '600', '700'],
  variable: "--font-poppins",
  subsets: ["latin"],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: "Vanaways - New Van Sales & Leasing UK",
    template: "%s | Vanaways"
  },
  description: "Brand new vans for sale and lease with free UK delivery. We offer new van sales and leasing with competitive finance rates.",
  keywords: ['van sales', 'van leasing', 'commercial vehicles', 'van hire', 'UK vans', 'new vans', 'van finance'],
  authors: [{ name: 'Vanaways' }],
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: process.env.NEXT_PUBLIC_SITE_URL,
    siteName: 'Vanaways',
    title: 'Vanaways - New Van Sales & Leasing UK',
    description: 'Brand new vans for sale and lease with free UK delivery',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vanaways - New Van Sales & Leasing UK',
    description: 'Brand new vans for sale and lease with free UK delivery',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: getCloudinaryUrl('/themes/vanaways/img/favicon/favicon-32x32.png'), sizes: '32x32', type: 'image/png' },
      { url: getCloudinaryUrl('/themes/vanaways/img/favicon/favicon-16x16.png'), sizes: '16x16', type: 'image/png' },
    ],
    shortcut: getCloudinaryUrl('/themes/vanaways/img/favicon/favicon.ico'),
    apple: [
      { url: getCloudinaryUrl('/themes/vanaways/img/favicon/apple-touch-icon.png'), sizes: '180x180', type: 'image/png' },
    ],
    other: [
      {
        rel: 'mask-icon',
        url: getCloudinaryUrl('/themes/vanaways/img/favicon/safari-pinned-tab.svg'),
        color: '#e92a3e',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Organization schema for SEO
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'AutoDealer',
    name: 'Vanaways',
    url: process.env.NEXT_PUBLIC_SITE_URL,
    logo: `${process.env.NEXT_PUBLIC_SITE_URL}/logo.png`,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+44-117-428-7721',
      contactType: 'Sales',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: '68 Macrae Road, Eden Office Park, Ham Green',
      addressLocality: 'Bristol',
      postalCode: 'BS20 0DD',
      addressCountry: 'GB',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      reviewCount: '473',
    },
  }

  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <link rel="stylesheet" href="/themes/vanaways/css/app.min0611.css" />
        <link rel="stylesheet" href="/themes/vanaways/css/alertify.min.css" />
      </head>
      <body className={`font-sans antialiased page-home loaded`}>
        <PageLoader />
        <Header />
        {children}
        <Footer />
        <Toaster position="top-right" />
        <Analytics />
        <SpeedInsights />
        <Script src="/themes/vanaways/scripts/plugins.min0b2d.js" strategy="afterInteractive" />
        <Script src="/themes/vanaways/scripts/tingle.min.js" strategy="afterInteractive" />
        <Script src="/themes/vanaways/scripts/main.min0611.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
