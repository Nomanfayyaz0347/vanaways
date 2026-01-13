import { z } from 'zod'

// Email validation schema
export const emailSchema = z.string().email('Please enter a valid email address')

// UK phone number validation schema
export const ukPhoneSchema = z
  .string()
  .regex(
    /^(\+44\s?7\d{3}|\(?07\d{3}\)?)\s?\d{3}\s?\d{3}$/,
    'Please enter a valid UK phone number'
  )
  .or(
    z.string().regex(
      /^(\+44\s?1\d{3}|\(?01\d{3}\)?)\s?\d{3}\s?\d{3}$/,
      'Please enter a valid UK phone number'
    )
  )

// Postcode validation schema
export const postcodeSchema = z
  .string()
  .regex(
    /^[A-Z]{1,2}\d{1,2}[A-Z]?\s?\d[A-Z]{2}$/i,
    'Please enter a valid UK postcode'
  )

// Contact form validation schema
export const contactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: emailSchema,
  phone: z.string().min(10, 'Please enter a valid phone number'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  vanInterest: z.string().optional(),
})

export type ContactFormData = z.infer<typeof contactFormSchema>

// Newsletter subscription validation schema
export const newsletterSchema = z.object({
  email: emailSchema,
})

export type NewsletterData = z.infer<typeof newsletterSchema>

// Part exchange form validation schema
export const partExchangeSchema = z.object({
  // Personal details
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: emailSchema,
  phone: z.string().min(10, 'Please enter a valid phone number'),
  postcode: postcodeSchema,

  // Vehicle details
  vehicleMake: z.string().min(2, 'Please enter the vehicle make'),
  vehicleModel: z.string().min(2, 'Please enter the vehicle model'),
  vehicleYear: z
    .number()
    .min(1990, 'Year must be 1990 or later')
    .max(new Date().getFullYear() + 1, 'Invalid year'),
  mileage: z.number().min(0, 'Mileage must be a positive number'),
  vehicleReg: z.string().regex(/^[A-Z]{2}\d{2}\s?[A-Z]{3}$/i, 'Please enter a valid UK registration').optional(),
  condition: z.enum(['excellent', 'good', 'fair', 'poor']),

  // Additional info
  additionalInfo: z.string().optional(),
})

export type PartExchangeData = z.infer<typeof partExchangeSchema>

// Van enquiry form validation schema
export const vanEnquirySchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: emailSchema,
  phone: z.string().min(10, 'Please enter a valid phone number'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  vanId: z.string(),
  financingRequired: z.boolean().optional(),
})

export type VanEnquiryData = z.infer<typeof vanEnquirySchema>

// Helper function to validate email
export function isValidEmail(email: string): boolean {
  try {
    emailSchema.parse(email)
    return true
  } catch {
    return false
  }
}

// Helper function to validate UK phone number
export function isValidUKPhone(phone: string): boolean {
  try {
    ukPhoneSchema.parse(phone)
    return true
  } catch {
    return false
  }
}

// Helper function to validate UK postcode
export function isValidPostcode(postcode: string): boolean {
  try {
    postcodeSchema.parse(postcode)
    return true
  } catch {
    return false
  }
}
