// Strapi API Client
// This client will be used once Strapi is set up
// For now, it's configured to work with placeholder data

const STRAPI_CONFIG = {
  baseURL: process.env.STRAPI_URL || 'http://localhost:1337',
  apiToken: process.env.STRAPI_API_TOKEN || '',
} as const

/**
 * Strapi API client for making requests
 * Note: This is a simple fetch-based client. When Strapi is ready,
 * you can replace this with @strapi/sdk-plugin-rest
 */
class StrapiClient {
  private baseURL: string
  private apiToken: string

  constructor(config: typeof STRAPI_CONFIG) {
    this.baseURL = `${config.baseURL}/api`
    this.apiToken = config.apiToken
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
        ...(this.apiToken && { Authorization: `Bearer ${this.apiToken}` }),
        ...options.headers,
      },
    }

    try {
      const response = await fetch(url, config)

      if (!response.ok) {
        const error = await response.json().catch(() => ({}))
        throw new Error(error.message || `Strapi API Error: ${response.statusText}`)
      }

      return response.json()
    } catch (error) {
      console.error('Strapi API request failed:', error)
      throw error
    }
  }

  async get<T>(endpoint: string, params?: Record<string, any>): Promise<T> {
    const searchParams = params ? `?${new URLSearchParams(params)}` : ''
    return this.request<T>(`${endpoint}${searchParams}`, { method: 'GET' })
  }

  async post<T>(endpoint: string, data?: unknown): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    })
  }

  async put<T>(endpoint: string, data?: unknown): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    })
  }

  async delete<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'DELETE' })
  }
}

export const strapiClient = new StrapiClient(STRAPI_CONFIG)
export const STRAPI_MEDIA_URL = STRAPI_CONFIG.baseURL
export { STRAPI_CONFIG }
