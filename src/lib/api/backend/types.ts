// Custom Backend API Types
// These types are for your existing backend API

export interface BackendResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

// Analytics Types
export interface VanAnalytics {
  vanId: string
  views: number
  enquiries: number
  lastViewed: string
}

// Booking Types
export interface Booking {
  id: string
  vanId: string
  customerName: string
  customerEmail: string
  customerPhone: string
  bookingDate: string
  status: 'pending' | 'confirmed' | 'cancelled'
  createdAt: string
  updatedAt: string
}

export interface CreateBookingRequest {
  vanId: string
  customerName: string
  customerEmail: string
  customerPhone: string
  bookingDate: string
  additionalNotes?: string
}

// Inventory Types
export interface InventoryStatus {
  vanId: string
  status: 'available' | 'reserved' | 'sold' | 'pending'
  quantity: number
  estimatedDelivery?: string
  location?: string
}

// CRM Types
export interface Lead {
  id: string
  name: string
  email: string
  phone: string
  source: 'website' | 'phone' | 'email' | 'referral'
  vanInterest?: string
  status: 'new' | 'contacted' | 'qualified' | 'converted' | 'lost'
  notes?: string
  createdAt: string
  updatedAt: string
}

export interface CreateLeadRequest {
  name: string
  email: string
  phone: string
  source: 'website' | 'phone' | 'email' | 'referral'
  vanInterest?: string
  message?: string
}

// Part Exchange Types
export interface PartExchangeValuation {
  id: string
  vehicleMake: string
  vehicleModel: string
  vehicleYear: number
  mileage: number
  condition: 'excellent' | 'good' | 'fair' | 'poor'
  estimatedValue: number
  status: 'pending' | 'valued' | 'accepted' | 'rejected'
  createdAt: string
}

export interface CreatePartExchangeRequest {
  customerName: string
  customerEmail: string
  customerPhone: string
  postcode: string
  vehicleMake: string
  vehicleModel: string
  vehicleYear: number
  mileage: number
  vehicleReg?: string
  condition: 'excellent' | 'good' | 'fair' | 'poor'
  additionalInfo?: string
}

// Finance Calculator Types
export interface FinanceQuote {
  vanId: string
  financeType: 'contract-hire' | 'finance-lease' | 'hire-purchase' | 'outright-purchase'
  deposit: number
  term: number // months
  monthlyPayment: number
  totalAmount: number
  interestRate: number
  createdAt: string
}

export interface CalculateFinanceRequest {
  vanId: string
  vanPrice: number
  financeType: 'contract-hire' | 'finance-lease' | 'hire-purchase' | 'outright-purchase'
  deposit: number
  term: number // months
  annualMileage?: number
}

// Email Types
export interface SendEmailRequest {
  to: string
  subject: string
  template: string
  data: Record<string, any>
}
