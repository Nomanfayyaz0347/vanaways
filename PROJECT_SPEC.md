# Vanaways Clone - Full Stack Web Application

## Project Overview

A production-ready Next.js 14+ application that clones the Vanaways.co.uk website. This is a van sales and leasing platform with a headless CMS (Strapi) for content management and a custom backend for business logic.

**Live Reference Site**: https://vanaways.co.uk

---

## Tech Stack

### Frontend
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/UI (copy-paste components)
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod validation
- **Icons**: Lucide React
- **Carousel**: Embla Carousel (via Shadcn)
- **State Management**: Zustand (for filters/search)
- **Notifications**: Sonner (toast notifications)

### Backend APIs
- **CMS**: Strapi (content, vans, manufacturers, news, guides)
- **Custom Backend**: Your existing API (analytics, bookings, inventory, CRM)

### Deployment
- **Platform**: Vercel (recommended) or any Node.js host
- **Database**: Strapi uses PostgreSQL/MySQL
- **CDN**: Vercel Edge Network for static assets

---

## Project Structure

```
vanaways-clone/
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── (main)/                   # Main layout group
│   │   │   ├── layout.tsx            # Root layout
│   │   │   ├── page.tsx              # Homepage
│   │   │   ├── vans/
│   │   │   │   ├── page.tsx          # All vans listing
│   │   │   │   ├── stock/page.tsx    # Stock offers
│   │   │   │   ├── electric/page.tsx # Electric vans
│   │   │   │   ├── special-offers/page.tsx
│   │   │   │   ├── budget/
│   │   │   │   │   ├── [budget]/page.tsx
│   │   │   │   ├── [manufacturer]/
│   │   │   │   │   ├── page.tsx      # Manufacturer listing
│   │   │   │   │   ├── [model]/
│   │   │   │   │   │   ├── [slug]/page.tsx  # Van detail
│   │   │   ├── van-types/
│   │   │   │   ├── [bodytype]/page.tsx
│   │   │   ├── finance/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── finance-lease/page.tsx
│   │   │   │   ├── hire-purchase/page.tsx
│   │   │   │   ├── contract-hire/page.tsx
│   │   │   │   ├── outright-purchase/page.tsx
│   │   │   ├── electric-vehicles/
│   │   │   │   ├── [slug]/page.tsx
│   │   │   ├── guides/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── [slug]/page.tsx
│   │   │   ├── news/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── [slug]/page.tsx
│   │   │   ├── about/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── meet-our-team/page.tsx
│   │   │   │   ├── reviews/page.tsx
│   │   │   ├── contact/page.tsx
│   │   │   ├── part-exchange/page.tsx
│   │   │   ├── van-fleet/page.tsx
│   │   │   ├── parcel-vans/page.tsx
│   │   │   └── faq/page.tsx
│   │   │
│   │   ├── api/                      # Next.js API routes
│   │   │   ├── contact/route.ts
│   │   │   ├── newsletter/route.ts
│   │   │   ├── part-exchange/route.ts
│   │   │   ├── van-enquiry/route.ts
│   │   │   └── revalidate/route.ts   # ISR revalidation webhook
│   │   │
│   │   ├── robots.ts                 # Dynamic robots.txt
│   │   ├── sitemap.ts                # Dynamic sitemap
│   │   └── manifest.ts               # PWA manifest
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── MobileNav.tsx
│   │   │   ├── MegaMenu.tsx
│   │   │   └── Breadcrumbs.tsx
│   │   ├── shared/
│   │   │   ├── VanCard.tsx
│   │   │   ├── VehicleSearch.tsx
│   │   │   ├── CTAButton.tsx
│   │   │   ├── ReviewsCarousel.tsx
│   │   │   ├── NewsCard.tsx
│   │   │   ├── StrapiImage.tsx
│   │   │   └── LoadingSpinner.tsx
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── FeaturedDeals.tsx
│   │   │   ├── FeaturedVans.tsx
│   │   │   ├── Manufacturers.tsx
│   │   │   ├── WhyUs.tsx
│   │   │   ├── LatestNews.tsx
│   │   │   └── Newsletter.tsx
│   │   ├── forms/
│   │   │   ├── ContactForm.tsx
│   │   │   ├── PartExchangeForm.tsx
│   │   │   ├── NewsletterForm.tsx
│   │   │   └── VanEnquiryForm.tsx
│   │   └── ui/                       # Shadcn/UI components
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── input.tsx
│   │       ├── select.tsx
│   │       ├── carousel.tsx
│   │       ├── dialog.tsx
│   │       ├── sheet.tsx
│   │       ├── badge.tsx
│   │       └── ...
│   │
│   ├── lib/
│   │   ├── api/
│   │   │   ├── strapi/
│   │   │   │   ├── client.ts         # Strapi SDK client
│   │   │   │   ├── queries.ts        # Strapi query functions
│   │   │   │   ├── types.ts          # Strapi TypeScript types
│   │   │   │   └── utils.ts          # Helper functions
│   │   │   │
│   │   │   ├── backend/
│   │   │   │   ├── client.ts         # Custom backend client
│   │   │   │   ├── queries.ts        # Backend query functions
│   │   │   │   ├── types.ts          # Backend TypeScript types
│   │   │   │   └── utils.ts          # Helper functions
│   │   │   │
│   │   │   └── index.ts              # Unified exports
│   │   │
│   │   ├── utils/
│   │   │   ├── formatters.ts         # Currency, date formatters
│   │   │   ├── validators.ts         # Validation helpers
│   │   │   └── seo.ts                # SEO helpers
│   │   │
│   │   ├── constants.ts              # App constants
│   │   └── cn.ts                     # Tailwind class merger
│   │
│   ├── hooks/
│   │   ├── useVanFilter.ts
│   │   ├── useSearch.ts
│   │   ├── useMediaQuery.ts
│   │   └── useDebounce.ts
│   │
│   ├── store/
│   │   ├── vanFilters.ts             # Zustand store for filters
│   │   └── userPreferences.ts        # User preferences store
│   │
│   ├── types/
│   │   ├── van.ts
│   │   ├── manufacturer.ts
│   │   ├── news.ts
│   │   ├── guide.ts
│   │   └── index.ts
│   │
│   └── styles/
│       └── globals.css               # Global styles + Tailwind
│
├── public/
│   ├── icons/
│   ├── logos/
│   └── images/
│
├── .env.local                        # Environment variables
├── .env.example                      # Example env file
├── next.config.js                    # Next.js config
├── tailwind.config.ts                # Tailwind config
├── tsconfig.json                     # TypeScript config
├── package.json                      # Dependencies
└── README.md                         # Project docs
```

---

## Environment Variables

Create a `.env.local` file with the following:

```bash
# Strapi CMS
STRAPI_URL=http://localhost:1337
STRAPI_API_TOKEN=your-strapi-api-token

# Custom Backend
BACKEND_URL=http://localhost:3001
BACKEND_API_KEY=your-backend-api-key

# Next.js
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Revalidation
REVALIDATION_SECRET=your-secret-for-webhooks

# Analytics (optional)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

---

## Dependencies

### Core Dependencies

```json
{
  "dependencies": {
    "next": "^14.2.0",
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "@strapi/sdk-plugin-rest": "latest",
    "@hookform/resolvers": "^3.3.4",
    "axios": "^1.6.8",
    "date-fns": "^3.6.0",
    "embla-carousel-react": "^8.0.0",
    "framer-motion": "^11.0.0",
    "lucide-react": "^0.363.0",
    "react-hook-form": "^7.51.0",
    "sonner": "^1.4.0",
    "zod": "^3.22.4",
    "zustand": "^4.5.2",
    "qs": "^6.11.0",
    "@vercel/analytics": "^1.2.0",
    "@vercel/speed-insights": "^1.0.0",
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.2.0"
  },
  "devDependencies": {
    "@types/node": "^20",
    "@types/react": "^18",
    "@types/react-dom": "^18",
    "@types/qs": "^6.9.11",
    "autoprefixer": "^10.4.18",
    "postcss": "^8.4.35",
    "tailwindcss": "^3.4.1",
    "tailwindcss-animate": "^1.0.7",
    "typescript": "^5.3.0"
  }
}
```

---

## Key Files Implementation

### 1. Tailwind Configuration

```typescript
// tailwind.config.ts
import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "#E31E24", // Vanaways Red
          foreground: "#FFFFFF",
        },
        secondary: {
          DEFAULT: "#1A1A1A",
          foreground: "#FFFFFF",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "#F5F5F5",
          foreground: "#1A1A1A",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ['var(--font-inter)'],
        heading: ['var(--font-poppins)'],
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}

export default config
```

### 2. Global Styles

```css
/* src/styles/globals.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 0 0% 3.9%;
    --card: 0 0% 100%;
    --card-foreground: 0 0% 3.9%;
    --popover: 0 0% 100%;
    --popover-foreground: 0 0% 3.9%;
    --primary: 0 72.2% 50.6%;
    --primary-foreground: 0 0% 98%;
    --secondary: 0 0% 10%;
    --secondary-foreground: 0 0% 98%;
    --muted: 0 0% 96.1%;
    --muted-foreground: 0 0% 45.1%;
    --accent: 0 0% 96.1%;
    --accent-foreground: 0 0% 9%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 0 0% 98%;
    --border: 0 0% 89.8%;
    --input: 0 0% 89.8%;
    --ring: 0 72.2% 50.6%;
    --radius: 0.5rem;
  }

  .dark {
    --background: 0 0% 3.9%;
    --foreground: 0 0% 98%;
    --card: 0 0% 3.9%;
    --card-foreground: 0 0% 98%;
    --popover: 0 0% 3.9%;
    --popover-foreground: 0 0% 98%;
    --primary: 0 72.2% 50.6%;
    --primary-foreground: 0 0% 98%;
    --secondary: 0 0% 14.9%;
    --secondary-foreground: 0 0% 98%;
    --muted: 0 0% 14.9%;
    --muted-foreground: 0 0% 63.9%;
    --accent: 0 0% 14.9%;
    --accent-foreground: 0 0% 98%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 0 0% 98%;
    --border: 0 0% 14.9%;
    --input: 0 0% 14.9%;
    --ring: 0 72.2% 50.6%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
    font-feature-settings: "rlig" 1, "calt" 1;
  }
}
```

### 3. Root Layout

```typescript
// src/app/layout.tsx
import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { Toaster } from 'sonner'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const poppins = Poppins({ 
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: 'Vanaways - New Van Sales & Leasing UK',
    template: '%s | Vanaways'
  },
  description: 'Brand new vans for sale and lease with free UK delivery. We offer new van sales and leasing with competitive finance rates.',
  keywords: ['van sales', 'van leasing', 'commercial vehicles', 'van hire', 'UK vans'],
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
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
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
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="font-sans antialiased">
        {children}
        <Toaster position="top-right" />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
```

### 4. Strapi Client

```typescript
// src/lib/api/strapi/client.ts
import { strapiRest } from '@strapi/sdk-plugin-rest'

const STRAPI_CONFIG = {
  baseURL: process.env.STRAPI_URL || 'http://localhost:1337',
  apiToken: process.env.STRAPI_API_TOKEN || '',
} as const

export const strapiClient = strapiRest({
  baseURL: `${STRAPI_CONFIG.baseURL}/api`,
  auth: {
    token: STRAPI_CONFIG.apiToken,
  },
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
})

export const STRAPI_MEDIA_URL = STRAPI_CONFIG.baseURL
export { STRAPI_CONFIG }
```

### 5. Custom Backend Client

```typescript
// src/lib/api/backend/client.ts
const BACKEND_CONFIG = {
  baseURL: process.env.BACKEND_URL || 'http://localhost:3001',
  apiKey: process.env.BACKEND_API_KEY || '',
} as const

class BackendClient {
  private baseURL: string
  private apiKey: string
  
  constructor(config: typeof BACKEND_CONFIG) {
    this.baseURL = config.baseURL
    this.apiKey = config.apiKey
  }
  
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`
    
    const config: RequestInit = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': this.apiKey,
        ...options.headers,
      },
    }
    
    const response = await fetch(url, config)
    
    if (!response.ok) {
      const error = await response.json().catch(() => ({}))
      throw new Error(error.message || `API Error: ${response.statusText}`)
    }
    
    return response.json()
  }
  
  async get<T>(endpoint: string, options?: RequestInit): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: 'GET' })
  }
  
  async post<T>(endpoint: string, data?: unknown, options?: RequestInit): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    })
  }
  
  async put<T>(endpoint: string, data?: unknown, options?: RequestInit): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    })
  }
  
  async delete<T>(endpoint: string, options?: RequestInit): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: 'DELETE' })
  }
  
  async patch<T>(endpoint: string, data?: unknown, options?: RequestInit): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'PATCH',
      body: data ? JSON.stringify(data) : undefined,
    })
  }
}

export const backendClient = new BackendClient(BACKEND_CONFIG)
export { BACKEND_CONFIG }
```

### 6. Dynamic Sitemap

```typescript
// src/app/sitemap.ts
import { MetadataRoute } from 'next'
import { getStrapiVans, getStrapiManufacturers, getStrapiNews, getStrapiGuides } from '@/lib/api/strapi/queries'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

  const [manufacturers, vans, news, guides] = await Promise.all([
    getStrapiManufacturers(),
    getStrapiVans(),
    getStrapiNews(),
    getStrapiGuides(),
  ])

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/vans`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
  ]

  const manufacturerPages: MetadataRoute.Sitemap = manufacturers.map((mfr: any) => ({
    url: `${baseUrl}/vans/${mfr.attributes.slug}`,
    lastModified: new Date(mfr.attributes.updatedAt),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  const vanPages: MetadataRoute.Sitemap = vans.map((van: any) => ({
    url: `${baseUrl}/vans/${van.attributes.manufacturer.data.attributes.slug}/${van.attributes.slug}`,
    lastModified: new Date(van.attributes.updatedAt),
    changeFrequency: 'daily' as const,
    priority: 0.9,
  }))

  return [...staticPages, ...manufacturerPages, ...vanPages]
}
```

### 7. robots.txt

```typescript
// src/app/robots.ts
import { MetadataRoute } from 'next'
 
export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/admin/', '/_next/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
```

---

## Page Implementations

### Homepage

**Features:**
- Hero section with search
- Featured van deals carousel
- Manufacturer logos grid
- Why choose us section
- Latest news (3 articles)
- Reviews carousel
- Newsletter signup

**Data Sources:**
- Featured vans: Strapi
- Manufacturers: Strapi
- News: Strapi
- Reviews: Strapi or hardcoded

### Van Listing Pages

**URL Structure:**
- `/vans` - All vans
- `/vans/stock` - Stock offers
- `/vans/electric` - Electric vans only
- `/vans/special-offers` - Top offers
- `/vans/budget/[budget]` - Budget filtered
- `/vans/[manufacturer]` - By manufacturer
- `/van-types/[bodytype]` - By body type

**Features:**
- Vehicle search/filter component
- Grid of van cards
- Sorting options
- Pagination
- Filter by: manufacturer, body type, fuel type, transmission, price range

**Data Sources:**
- Vans: Strapi
- Inventory status: Custom Backend (optional)

### Van Detail Page

**URL:** `/vans/[manufacturer]/[model]/[slug]`

**Features:**
- Image gallery with zoom
- Van specifications table
- Monthly price calculator
- Finance options
- Enquiry form
- Similar vans recommendation
- Breadcrumbs

**Data Sources:**
- Van details: Strapi
- Inventory status: Custom Backend
- Analytics (views): Custom Backend

### Finance Pages

**URLs:**
- `/finance` - Overview
- `/finance/finance-lease`
- `/finance/hire-purchase`
- `/finance/contract-hire`
- `/finance/outright-purchase`

**Features:**
- Finance type explanation
- Calculator widget
- CTA to contact
- FAQ section

**Data Sources:**
- Content: Strapi

### Blog/News

**URLs:**
- `/news` - Listing
- `/news/[slug]` - Article detail

**Features:**
- Article cards with featured image
- Category filter
- Related articles
- Author info
- Social share buttons

**Data Sources:**
- Articles: Strapi

### Contact Page

**URL:** `/contact`

**Features:**
- Contact form (name, email, phone, message, van interest)
- Map embed
- Office address
- Opening hours
- Phone numbers

**API Flow:**
- Form → Next.js API route → Strapi (save) + Custom Backend (create lead) + Email notification

### Part Exchange

**URL:** `/part-exchange`

**Features:**
- Part exchange form
- Vehicle details input
- Photo upload
- Valuation estimate

**API Flow:**
- Form → Next.js API route → Custom Backend

---

## Component Examples

### VanCard Component

```typescript
// src/components/shared/VanCard.tsx
'use client'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatCurrency } from '@/lib/utils/formatters'
import { getStrapiImageUrl } from '@/lib/api/strapi/utils'

interface VanCardProps {
  van: {
    id: number
    attributes: {
      name: string
      slug: string
      monthlyPrice: number
      fuelType: string
      transmission: string
      bodyType: string
      badges: string[]
      images: {
        data: Array<{
          attributes: {
            url: string
          }
        }>
      }
      manufacturer: {
        data: {
          attributes: {
            name: string
            slug: string
          }
        }
      }
    }
  }
}

export function VanCard({ van }: VanCardProps) {
  const { attributes } = van
  const manufacturer = attributes.manufacturer.data.attributes
  const imageUrl = getStrapiImageUrl(attributes.images.data[0]?.attributes.url)
  
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group relative bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
    >
      {/* Badges */}
      {attributes.badges && attributes.badges.length > 0 && (
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
          {attributes.badges.map((badge) => (
            <Badge key={badge} variant="default">
              {badge}
            </Badge>
          ))}
        </div>
      )}

      {/* Image */}
      <Link href={`/vans/${manufacturer.slug}/${attributes.slug}`}>
        <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
          <Image
            src={imageUrl}
            alt={`${manufacturer.name} ${attributes.name}`}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      </Link>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-heading font-semibold text-xl mb-2">
          {manufacturer.name} {attributes.name}
        </h3>

        {/* Specs */}
        <div className="flex gap-4 text-sm text-gray-600 mb-4">
          <span>{attributes.transmission}</span>
          <span>•</span>
          <span>{attributes.fuelType}</span>
          <span>•</span>
          <span>{attributes.bodyType}</span>
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">Monthly from</p>
            <p className="text-2xl font-bold text-primary">
              {formatCurrency(attributes.monthlyPrice)}
              <span className="text-sm font-normal text-gray-500"> +VAT</span>
            </p>
          </div>
          <Button asChild>
            <Link href={`/vans/${manufacturer.slug}/${attributes.slug}`}>
              View Deal
            </Link>
          </Button>
        </div>
      </div>
    </motion.div>
  )
}
```

---

## SEO Requirements

1. **Meta Tags**: All pages must have unique title, description, OG tags
2. **Structured Data**: Product schema for vans, Organization schema, BreadcrumbList
3. **Sitemap**: Dynamic sitemap updated from Strapi
4. **Robots.txt**: Configured properly
5. **Image Alt Tags**: All images must have descriptive alt text
6. **Canonical URLs**: Set on all pages
7. **Mobile Responsive**: Must pass Core Web Vitals

---

## Performance Requirements

1. **Core Web Vitals:**
   - LCP < 2.5s
   - FID < 100ms
   - CLS < 0.1

2. **Optimization:**
   - Server-side rendering for SEO pages
   - Static generation where possible
   - Image optimization (next/image)
   - Code splitting
   - ISR for dynamic content

3. **Caching:**
   - Strapi queries: 1 hour revalidation
   - News: 30 minutes revalidation
   - Static pages: 24 hours revalidation

---

## Testing Requirements

1. **Responsive Design**: Test on mobile, tablet, desktop
2. **Browser Compatibility**: Chrome, Firefox, Safari, Edge
3. **Accessibility**: WCAG 2.1 AA compliance
4. **Forms**: Validation, error handling, success states
5. **SEO**: Meta tags, structured data validation
6. **Performance**: Lighthouse scores > 90

---

## Deployment

### Vercel Deployment

1. Connect GitHub repository
2. Set environment variables in Vercel dashboard
3. Configure build settings:
   - Build Command: `npm run build`
   - Output Directory: `.next`
4. Deploy

### Environment Variables to Set:
- `STRAPI_URL`
- `STRAPI_API_TOKEN`
- `BACKEND_URL`
- `BACKEND_API_KEY`
- `NEXT_PUBLIC_SITE_URL`
- `REVALIDATION_SECRET`

---

## Strapi Content Types Required

### 1. Van
```
- name (Text)
- slug (UID)
- description (Rich Text)
- monthlyPrice (Number)
- fuelType (Enumeration: Diesel, Petrol, Electric, Hybrid)
- transmission (Enumeration: Manual, Automatic)
- bodyType (Enumeration: Panel Van Small, Panel Van Medium, etc.)
- loadLength (Number)
- loadHeight (Number)
- loadWidth (Number)
- payload (Number)
- badges (JSON: array of strings)
- images (Media - Multiple)
- manufacturer (Relation: Many-to-One with Manufacturer)
- model (Relation: Many-to-One with Model)
- specifications (Component - Repeatable)
```

### 2. Manufacturer
```
- name (Text)
- slug (UID)
- logo (Media - Single)
- description (Rich Text)
```

### 3. Model
```
- name (Text)
- slug (UID)
- manufacturer (Relation: Many-to-One with Manufacturer)
```

### 4. News/Blog
```
- title (Text)
- slug (UID)
- content (Rich Text)
- excerpt (Text)
- publishedAt (Date)
- featuredImage (Media - Single)
- author (Relation: Many-to-One with Author)
- category (Enumeration: News, Guides, Updates)
```

### 5. Guide
```
- title (Text)
- slug (UID)
- content (Rich Text)
- thumbnail (Media - Single)
- category (Text)
```

### 6. Contact Submission
```
- name (Text)
- email (Email)
- phone (Text)
- message (Text)
- vanInterest (Relation: Many-to-One with Van - Optional)
- status (Enumeration: New, Contacted, Closed)
```

### 7. Newsletter Subscription
```
- email (Email - Unique)
- subscribedAt (Date)
```

### 8. Part Exchange Request
```
- name (Text)
- email (Email)
- phone (Text)
- vehicleMake (Text)
- vehicleModel (Text)
- vehicleYear (Number)
- mileage (Number)
- condition (Enumeration: Excellent, Good, Fair, Poor)
- photos (Media - Multiple)
- status (Enumeration: New, Reviewed, Valued, Closed)
```

---

## Development Workflow

1. **Setup:**
   ```bash
   npm install
   cp .env.example .env.local
   # Configure environment variables
   npm run dev
   ```

2. **Shadcn/UI Setup:**
   ```bash
   npx shadcn-ui@latest init
   npx shadcn-ui@latest add button card input select carousel dialog sheet badge
   ```

3. **Development:**
   - Build pages in order: Layout → Homepage → Listing → Detail
   - Test each page on mobile/desktop
   - Validate forms before moving to next feature

4. **Testing:**
   ```bash
   npm run build
   npm run start
   # Test production build locally
   ```

5. **Deploy:**
   - Push to GitHub
   - Vercel auto-deploys
   - Test production URL

---

## Key Features Summary

✅ Server-side rendering for SEO
✅ Static generation for performance
✅ Dynamic sitemap from Strapi
✅ Multi-backend API architecture
✅ Responsive design (mobile-first)
✅ Image optimization
✅ Form validation
✅ Toast notifications
✅ Loading states
✅ Error handling
✅ Accessibility compliant
✅ Analytics integration
✅ PWA manifest
✅ Structured data for SEO
✅ ISR for dynamic content

---

## Notes for Claude Code

- Follow the file structure exactly
- Use TypeScript for all files
- Implement proper error handling
- Add loading states to all async operations
- Follow Next.js 14+ App Router conventions
- Use Server Components by default, Client Components only when needed
- Implement proper SEO for all pages
- Test responsive design
- Add proper TypeScript types for all Strapi responses
- Use Tailwind utility classes consistently
- Follow accessibility best practices

---

## Reference URLs

- Vanaways Original: https://vanaways.co.uk
- Next.js Docs: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs
- Shadcn/UI: https://ui.shadcn.com
- Strapi Docs: https://docs.strapi.io
