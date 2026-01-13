import type { Metadata } from 'next'

interface SEOProps {
  title: string
  description: string
  keywords?: string[]
  ogImage?: string
  canonicalUrl?: string
  noIndex?: boolean
}

/**
 * Generate metadata for SEO
 * @param props - SEO properties
 */
export function generateMetadata({
  title,
  description,
  keywords,
  ogImage,
  canonicalUrl,
  noIndex = false,
}: SEOProps): Metadata {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  const defaultOgImage = `${siteUrl}/og-image.png`

  return {
    title,
    description,
    keywords: keywords?.join(', '),
    openGraph: {
      title,
      description,
      url: canonicalUrl || siteUrl,
      siteName: 'Vanaways',
      images: [
        {
          url: ogImage || defaultOgImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: 'en_GB',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage || defaultOgImage],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
        },
    alternates: canonicalUrl
      ? {
          canonical: canonicalUrl,
        }
      : undefined,
  }
}

/**
 * Generate structured data for a van (Product schema)
 * @param van - Van data
 */
export function generateVanSchema(van: {
  name: string
  description: string
  manufacturer: string
  monthlyPrice: number
  images: string[]
  slug: string
  manufacturer_slug: string
}) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${van.manufacturer} ${van.name}`,
    description: van.description,
    brand: {
      '@type': 'Brand',
      name: van.manufacturer,
    },
    offers: {
      '@type': 'Offer',
      price: van.monthlyPrice,
      priceCurrency: 'GBP',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: van.monthlyPrice,
        priceCurrency: 'GBP',
        unitText: 'MONTH',
      },
      availability: 'https://schema.org/InStock',
      url: `${siteUrl}/vans/${van.manufacturer_slug}/${van.slug}`,
    },
    image: van.images.map((img) => (img.startsWith('http') ? img : `${siteUrl}${img}`)),
    url: `${siteUrl}/vans/${van.manufacturer_slug}/${van.slug}`,
  }
}

/**
 * Generate structured data for an article (Article schema)
 * @param article - Article data
 */
export function generateArticleSchema(article: {
  title: string
  description: string
  publishedAt: string
  author: string
  image: string
  slug: string
}) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    image: article.image.startsWith('http') ? article.image : `${siteUrl}${article.image}`,
    datePublished: article.publishedAt,
    author: {
      '@type': 'Person',
      name: article.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Vanaways',
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/logo.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${siteUrl}/news/${article.slug}`,
    },
  }
}

/**
 * Generate structured data for breadcrumbs (BreadcrumbList schema)
 * @param items - Breadcrumb items
 */
export function generateBreadcrumbSchema(
  items: Array<{ name: string; url: string }>
) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${siteUrl}${item.url}`,
    })),
  }
}

/**
 * Generate FAQ schema
 * @param faqs - FAQ items
 */
export function generateFAQSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}
