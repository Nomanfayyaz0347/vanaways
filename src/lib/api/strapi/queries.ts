// Strapi Query Functions
// These functions will be used to fetch data from Strapi once it's set up
// For now, they return placeholder data

import { strapiClient } from './client'
import type {
  StrapiResponse,
  StrapiQueryParams,
  Van,
  Manufacturer,
  News,
  Guide,
} from './types'
import {
  PLACEHOLDER_VANS,
  PLACEHOLDER_MANUFACTURERS,
  PLACEHOLDER_NEWS,
  type Van as PlaceholderVan,
  type Manufacturer as PlaceholderManufacturer,
  type NewsArticle,
} from '@/lib/data/placeholders'

/**
 * Fetch vans from Strapi
 * @param params - Query parameters
 * @returns Promise with vans data
 */
export async function getStrapiVans(
  params?: StrapiQueryParams
): Promise<PlaceholderVan[]> {
  // TODO: Replace with actual Strapi API call
  // const response = await strapiClient.get<StrapiResponse<Van[]>>('/vans', params)
  // return response.data

  // For now, return placeholder data
  return PLACEHOLDER_VANS
}

/**
 * Fetch a single van from Strapi by slug
 * @param slug - Van slug
 * @returns Promise with van data
 */
export async function getStrapiVanBySlug(
  slug: string
): Promise<PlaceholderVan | null> {
  // TODO: Replace with actual Strapi API call
  // const response = await strapiClient.get<StrapiResponse<Van[]>>('/vans', {
  //   filters: { slug: { $eq: slug } },
  //   populate: '*',
  // })
  // return response.data[0] || null

  // For now, return placeholder data
  return PLACEHOLDER_VANS.find((van) => van.slug === slug) || null
}

/**
 * Fetch manufacturers from Strapi
 * @param params - Query parameters
 * @returns Promise with manufacturers data
 */
export async function getStrapiManufacturers(
  params?: StrapiQueryParams
): Promise<PlaceholderManufacturer[]> {
  // TODO: Replace with actual Strapi API call
  // const response = await strapiClient.get<StrapiResponse<Manufacturer[]>>('/manufacturers', params)
  // return response.data

  // For now, return placeholder data
  return PLACEHOLDER_MANUFACTURERS
}

/**
 * Fetch a single manufacturer from Strapi by slug
 * @param slug - Manufacturer slug
 * @returns Promise with manufacturer data
 */
export async function getStrapiManufacturerBySlug(
  slug: string
): Promise<PlaceholderManufacturer | null> {
  // TODO: Replace with actual Strapi API call
  // const response = await strapiClient.get<StrapiResponse<Manufacturer[]>>('/manufacturers', {
  //   filters: { slug: { $eq: slug } },
  // })
  // return response.data[0] || null

  // For now, return placeholder data
  return PLACEHOLDER_MANUFACTURERS.find((mfr) => mfr.slug === slug) || null
}

/**
 * Fetch news articles from Strapi
 * @param params - Query parameters
 * @returns Promise with news data
 */
export async function getStrapiNews(
  params?: StrapiQueryParams
): Promise<NewsArticle[]> {
  // TODO: Replace with actual Strapi API call
  // const response = await strapiClient.get<StrapiResponse<News[]>>('/news', params)
  // return response.data

  // For now, return placeholder data
  return PLACEHOLDER_NEWS
}

/**
 * Fetch a single news article from Strapi by slug
 * @param slug - News slug
 * @returns Promise with news data
 */
export async function getStrapiNewsBySlug(
  slug: string
): Promise<NewsArticle | null> {
  // TODO: Replace with actual Strapi API call
  // const response = await strapiClient.get<StrapiResponse<News[]>>('/news', {
  //   filters: { slug: { $eq: slug } },
  //   populate: '*',
  // })
  // return response.data[0] || null

  // For now, return placeholder data
  return PLACEHOLDER_NEWS.find((article) => article.slug === slug) || null
}

/**
 * Fetch guides from Strapi
 * @param params - Query parameters
 * @returns Promise with guides data
 */
export async function getStrapiGuides(params?: StrapiQueryParams): Promise<any[]> {
  // TODO: Replace with actual Strapi API call
  // const response = await strapiClient.get<StrapiResponse<Guide[]>>('/guides', params)
  // return response.data

  // For now, return empty array or placeholder guides
  return []
}

/**
 * Fetch a single guide from Strapi by slug
 * @param slug - Guide slug
 * @returns Promise with guide data
 */
export async function getStrapiGuideBySlug(slug: string): Promise<any | null> {
  // TODO: Replace with actual Strapi API call
  // const response = await strapiClient.get<StrapiResponse<Guide[]>>('/guides', {
  //   filters: { slug: { $eq: slug } },
  //   populate: '*',
  // })
  // return response.data[0] || null

  // For now, return null
  return null
}

/**
 * Submit a contact form to Strapi
 * @param data - Contact form data
 * @returns Promise with submission result
 */
export async function submitContactForm(data: {
  name: string
  email: string
  phone: string
  message: string
  vanInterest?: string
}): Promise<any> {
  // TODO: Replace with actual Strapi API call
  // return await strapiClient.post('/contact-submissions', { data })

  // For now, simulate success
  console.log('Contact form submitted:', data)
  return { success: true, message: 'Form submitted successfully' }
}

/**
 * Submit a newsletter subscription to Strapi
 * @param email - Email address
 * @returns Promise with subscription result
 */
export async function submitNewsletterSubscription(
  email: string
): Promise<any> {
  // TODO: Replace with actual Strapi API call
  // return await strapiClient.post('/newsletter-subscriptions', { data: { email } })

  // For now, simulate success
  console.log('Newsletter subscription:', email)
  return { success: true, message: 'Subscribed successfully' }
}

/**
 * Submit a part exchange request to Strapi
 * @param data - Part exchange form data
 * @returns Promise with submission result
 */
export async function submitPartExchangeRequest(data: any): Promise<any> {
  // TODO: Replace with actual Strapi API call
  // return await strapiClient.post('/part-exchange-requests', { data })

  // For now, simulate success
  console.log('Part exchange request submitted:', data)
  return { success: true, message: 'Request submitted successfully' }
}
