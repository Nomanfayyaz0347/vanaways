// Strapi API Response Types
// These types match the Strapi v4 API structure

export interface StrapiResponse<T> {
  data: T
  meta: {
    pagination?: {
      page: number
      pageSize: number
      pageCount: number
      total: number
    }
  }
}

export interface StrapiEntity<T> {
  id: number
  attributes: T & {
    createdAt: string
    updatedAt: string
    publishedAt?: string
  }
}

export interface StrapiMedia {
  id: number
  attributes: {
    name: string
    alternativeText: string | null
    caption: string | null
    width: number
    height: number
    formats: {
      thumbnail?: StrapiMediaFormat
      small?: StrapiMediaFormat
      medium?: StrapiMediaFormat
      large?: StrapiMediaFormat
    }
    hash: string
    ext: string
    mime: string
    size: number
    url: string
    previewUrl: string | null
    provider: string
    provider_metadata: any
    createdAt: string
    updatedAt: string
  }
}

export interface StrapiMediaFormat {
  name: string
  hash: string
  ext: string
  mime: string
  width: number
  height: number
  size: number
  path: string | null
  url: string
}

export interface StrapiRelation<T> {
  data: StrapiEntity<T> | StrapiEntity<T>[] | null
}

// Van Types
export interface VanAttributes {
  name: string
  slug: string
  description: string
  monthlyPrice: number
  fuelType: 'Diesel' | 'Petrol' | 'Electric' | 'Hybrid'
  transmission: 'Manual' | 'Automatic'
  bodyType: string
  loadLength: number
  loadHeight: number
  loadWidth: number
  payload: number
  badges: string[]
  images: StrapiRelation<StrapiMedia['attributes']>
  manufacturer: StrapiRelation<ManufacturerAttributes>
  model: StrapiRelation<ModelAttributes>
  specifications: Array<{ label: string; value: string }>
}

export type Van = StrapiEntity<VanAttributes>

// Manufacturer Types
export interface ManufacturerAttributes {
  name: string
  slug: string
  logo: StrapiRelation<StrapiMedia['attributes']>
  description: string
}

export type Manufacturer = StrapiEntity<ManufacturerAttributes>

// Model Types
export interface ModelAttributes {
  name: string
  slug: string
  manufacturer: StrapiRelation<ManufacturerAttributes>
}

export type Model = StrapiEntity<ModelAttributes>

// News/Blog Types
export interface NewsAttributes {
  title: string
  slug: string
  content: string
  excerpt: string
  publishedAt: string
  featuredImage: StrapiRelation<StrapiMedia['attributes']>
  author: StrapiRelation<AuthorAttributes>
  category: 'News' | 'Guides' | 'Updates'
}

export type News = StrapiEntity<NewsAttributes>

// Author Types
export interface AuthorAttributes {
  name: string
  bio: string
  avatar: StrapiRelation<StrapiMedia['attributes']>
}

export type Author = StrapiEntity<AuthorAttributes>

// Guide Types
export interface GuideAttributes {
  title: string
  slug: string
  content: string
  thumbnail: StrapiRelation<StrapiMedia['attributes']>
  category: string
}

export type Guide = StrapiEntity<GuideAttributes>

// Contact Submission Types
export interface ContactSubmissionAttributes {
  name: string
  email: string
  phone: string
  message: string
  vanInterest: StrapiRelation<VanAttributes> | null
  status: 'New' | 'Contacted' | 'Closed'
}

export type ContactSubmission = StrapiEntity<ContactSubmissionAttributes>

// Newsletter Subscription Types
export interface NewsletterSubscriptionAttributes {
  email: string
  subscribedAt: string
}

export type NewsletterSubscription = StrapiEntity<NewsletterSubscriptionAttributes>

// Part Exchange Request Types
export interface PartExchangeRequestAttributes {
  name: string
  email: string
  phone: string
  vehicleMake: string
  vehicleModel: string
  vehicleYear: number
  mileage: number
  condition: 'Excellent' | 'Good' | 'Fair' | 'Poor'
  photos: StrapiRelation<StrapiMedia['attributes']>
  status: 'New' | 'Reviewed' | 'Valued' | 'Closed'
}

export type PartExchangeRequest = StrapiEntity<PartExchangeRequestAttributes>

// Query Parameters
export interface StrapiQueryParams {
  filters?: Record<string, any>
  sort?: string | string[]
  populate?: string | string[] | Record<string, any>
  fields?: string[]
  pagination?: {
    page?: number
    pageSize?: number
    start?: number
    limit?: number
  }
  publicationState?: 'live' | 'preview'
  locale?: string
}
