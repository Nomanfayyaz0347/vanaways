// Strapi utility functions

import { STRAPI_MEDIA_URL } from './client'

/**
 * Get the full URL for a Strapi media item
 * @param url - The media URL from Strapi (can be relative or absolute)
 * @returns Full URL to the media item
 */
export function getStrapiImageUrl(url: string | undefined): string {
  if (!url) {
    return 'https://placehold.co/800x600/e5e5e5/666666?text=No+Image'
  }

  // If the URL is already absolute, return it as is
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url
  }

  // Otherwise, prepend the Strapi media URL
  return `${STRAPI_MEDIA_URL}${url}`
}

/**
 * Extract plain text from Strapi rich text content
 * @param richText - Rich text content from Strapi
 * @param maxLength - Maximum length of the excerpt
 * @returns Plain text excerpt
 */
export function extractTextFromRichText(
  richText: any,
  maxLength?: number
): string {
  if (!richText) return ''

  // If it's already a string, return it
  if (typeof richText === 'string') {
    return maxLength ? richText.slice(0, maxLength) + '...' : richText
  }

  // Handle Strapi's rich text format (array of blocks)
  if (Array.isArray(richText)) {
    const text = richText
      .map((block: any) => {
        if (block.type === 'paragraph' && block.children) {
          return block.children
            .map((child: any) => child.text || '')
            .join('')
        }
        return ''
      })
      .join(' ')

    return maxLength ? text.slice(0, maxLength) + '...' : text
  }

  return ''
}

/**
 * Format Strapi query parameters
 * This is useful when you need to build complex queries
 */
export function formatStrapiQuery(params: {
  filters?: Record<string, any>
  populate?: string | string[]
  sort?: string | string[]
  pagination?: {
    page?: number
    pageSize?: number
  }
}): Record<string, string> {
  const query: Record<string, string> = {}

  if (params.filters) {
    Object.entries(params.filters).forEach(([key, value]) => {
      query[`filters[${key}]`] = String(value)
    })
  }

  if (params.populate) {
    if (Array.isArray(params.populate)) {
      params.populate.forEach((field) => {
        query[`populate[${field}]`] = 'true'
      })
    } else {
      query.populate = params.populate
    }
  }

  if (params.sort) {
    query.sort = Array.isArray(params.sort) ? params.sort.join(',') : params.sort
  }

  if (params.pagination) {
    if (params.pagination.page) {
      query['pagination[page]'] = String(params.pagination.page)
    }
    if (params.pagination.pageSize) {
      query['pagination[pageSize]'] = String(params.pagination.pageSize)
    }
  }

  return query
}
