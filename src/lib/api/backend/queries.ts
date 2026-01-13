// Custom Backend API Query Functions
// These functions interact with your existing backend API

import { backendClient } from './client'
import type {
  BackendResponse,
  VanAnalytics,
  Booking,
  CreateBookingRequest,
  InventoryStatus,
  Lead,
  CreateLeadRequest,
  PartExchangeValuation,
  CreatePartExchangeRequest,
  FinanceQuote,
  CalculateFinanceRequest,
  SendEmailRequest,
} from './types'

// Analytics Functions
export async function getVanAnalytics(vanId: string): Promise<VanAnalytics | null> {
  try {
    const response = await backendClient.get<BackendResponse<VanAnalytics>>(
      `/analytics/vans/${vanId}`
    )
    return response.data || null
  } catch (error) {
    console.error('Failed to fetch van analytics:', error)
    return null
  }
}

export async function trackVanView(vanId: string): Promise<void> {
  try {
    await backendClient.post('/analytics/vans/views', { vanId })
  } catch (error) {
    console.error('Failed to track van view:', error)
  }
}

// Booking Functions
export async function createBooking(
  data: CreateBookingRequest
): Promise<Booking | null> {
  try {
    const response = await backendClient.post<BackendResponse<Booking>>(
      '/bookings',
      data
    )
    return response.data || null
  } catch (error) {
    console.error('Failed to create booking:', error)
    throw error
  }
}

export async function getBooking(bookingId: string): Promise<Booking | null> {
  try {
    const response = await backendClient.get<BackendResponse<Booking>>(
      `/bookings/${bookingId}`
    )
    return response.data || null
  } catch (error) {
    console.error('Failed to fetch booking:', error)
    return null
  }
}

// Inventory Functions
export async function getInventoryStatus(vanId: string): Promise<InventoryStatus | null> {
  try {
    const response = await backendClient.get<BackendResponse<InventoryStatus>>(
      `/inventory/${vanId}`
    )
    return response.data || null
  } catch (error) {
    console.error('Failed to fetch inventory status:', error)
    return null
  }
}

// CRM Functions
export async function createLead(data: CreateLeadRequest): Promise<Lead | null> {
  try {
    const response = await backendClient.post<BackendResponse<Lead>>(
      '/leads',
      data
    )
    return response.data || null
  } catch (error) {
    console.error('Failed to create lead:', error)
    throw error
  }
}

// Part Exchange Functions
export async function createPartExchangeRequest(
  data: CreatePartExchangeRequest
): Promise<PartExchangeValuation | null> {
  try {
    const response = await backendClient.post<BackendResponse<PartExchangeValuation>>(
      '/part-exchange',
      data
    )
    return response.data || null
  } catch (error) {
    console.error('Failed to create part exchange request:', error)
    throw error
  }
}

export async function getPartExchangeValuation(
  id: string
): Promise<PartExchangeValuation | null> {
  try {
    const response = await backendClient.get<BackendResponse<PartExchangeValuation>>(
      `/part-exchange/${id}`
    )
    return response.data || null
  } catch (error) {
    console.error('Failed to fetch part exchange valuation:', error)
    return null
  }
}

// Finance Functions
export async function calculateFinance(
  data: CalculateFinanceRequest
): Promise<FinanceQuote | null> {
  try {
    const response = await backendClient.post<BackendResponse<FinanceQuote>>(
      '/finance/calculate',
      data
    )
    return response.data || null
  } catch (error) {
    console.error('Failed to calculate finance:', error)
    return null
  }
}

// Email Functions
export async function sendEmail(data: SendEmailRequest): Promise<boolean> {
  try {
    const response = await backendClient.post<BackendResponse<any>>(
      '/email/send',
      data
    )
    return response.success
  } catch (error) {
    console.error('Failed to send email:', error)
    return false
  }
}
