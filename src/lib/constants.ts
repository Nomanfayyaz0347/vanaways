// App-wide constants

export const SITE_NAME = 'Vanaways'
export const SITE_DESCRIPTION =
  'Brand new vans for sale and lease with free UK delivery. We offer new van sales and leasing with competitive finance rates.'

export const CONTACT_EMAIL = 'leads@vanaways.co.uk'
export const CONTACT_PHONE = '0117 428 7721'
export const CONTACT_PHONE_FORMATTED = '0117 428 7721'

export const SOCIAL_LINKS = {
  facebook: 'https://facebook.com/vanaways',
  twitter: 'https://twitter.com/vanaways',
  instagram: 'https://instagram.com/vanaways',
  linkedin: 'https://linkedin.com/company/vanaways',
}

export const COMPANY_INFO = {
  name: 'Vanaways Ltd',
  address: {
    street: '68 Macrae Road, Eden Office Park, Ham Green',
    city: 'Bristol',
    postcode: 'BS20 0DD',
    country: 'United Kingdom',
  },
  registrationNumber: '12345678',
  vatNumber: 'GB123456789',
}

export const OPENING_HOURS = {
  weekdays: 'Mon-Fri: 9am - 6pm',
  saturday: 'Sat: 9am - 5pm',
  sunday: 'Sun: Closed',
}

// Van-related constants
export const BODY_TYPES = [
  'Panel Van Small',
  'Panel Van Medium',
  'Panel Van Large',
  'Chassis Cab',
  'Tipper',
  'Dropside',
  'Crew Van',
  'Window Van',
  'Refrigerated Van',
] as const

export const FUEL_TYPES = ['Diesel', 'Petrol', 'Electric', 'Hybrid'] as const

export const TRANSMISSION_TYPES = ['Manual', 'Automatic'] as const

export const BUDGET_RANGES = [
  { label: 'Under £200/month', value: 'under-200', min: 0, max: 200 },
  { label: '£200 - £300/month', value: '200-300', min: 200, max: 300 },
  { label: '£300 - £400/month', value: '300-400', min: 300, max: 400 },
  { label: '£400 - £500/month', value: '400-500', min: 400, max: 500 },
  { label: 'Over £500/month', value: 'over-500', min: 500, max: Infinity },
] as const

// Finance-related constants
export const FINANCE_TYPES = {
  'contract-hire': {
    name: 'Contract Hire',
    description: 'Fixed monthly payments with option to return at end of term',
    icon: 'file-text',
  },
  'finance-lease': {
    name: 'Finance Lease',
    description: 'Lease with option to purchase at end of term',
    icon: 'credit-card',
  },
  'hire-purchase': {
    name: 'Hire Purchase',
    description: 'Own the van after final payment',
    icon: 'shopping-cart',
  },
  'outright-purchase': {
    name: 'Outright Purchase',
    description: 'Buy the van outright with no monthly payments',
    icon: 'pound-sterling',
  },
} as const

// Navigation items
export const NAV_ITEMS = [
  { label: 'Vans', href: '/vans' },
  { label: 'Electric', href: '/electric' },
  { label: 'Van Fleet', href: '/van-fleet' },
  { label: 'Parcel Vans', href: '/parcel-vans' },
  { label: 'Finance', href: '/finance' },
  { label: 'Part Exchange', href: '/part-exchange' },
  { label: 'Guides', href: '/guides' },
  { label: 'News', href: '/news' },
  { label: 'About Us', href: '/about' },
] as const

// API endpoints
export const API_ENDPOINTS = {
  contact: '/api/contact',
  newsletter: '/api/newsletter',
  partExchange: '/api/part-exchange',
  vanEnquiry: '/api/van-enquiry',
  revalidate: '/api/revalidate',
} as const

// Cache revalidation times (in seconds)
export const REVALIDATE_TIMES = {
  vans: 3600, // 1 hour
  news: 1800, // 30 minutes
  guides: 3600, // 1 hour
  manufacturers: 86400, // 24 hours
  static: 86400, // 24 hours
} as const

// Pagination
export const DEFAULT_PAGE_SIZE = 12
export const MAX_PAGE_SIZE = 50

// Image sizes
export const IMAGE_SIZES = {
  thumbnail: { width: 400, height: 300 },
  card: { width: 800, height: 600 },
  hero: { width: 1920, height: 1080 },
  og: { width: 1200, height: 630 },
} as const

export type BodyType = (typeof BODY_TYPES)[number]
export type FuelType = (typeof FUEL_TYPES)[number]
export type TransmissionType = (typeof TRANSMISSION_TYPES)[number]
export type FinanceType = keyof typeof FINANCE_TYPES
