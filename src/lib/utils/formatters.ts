// Utility functions for formatting data

/**
 * Format a number as GBP currency
 * @param amount - The amount to format
 * @param showPence - Whether to show pence (default: false)
 */
export function formatCurrency(amount: number, showPence: boolean = false): string {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    minimumFractionDigits: showPence ? 2 : 0,
    maximumFractionDigits: showPence ? 2 : 0,
  }).format(amount)
}

/**
 * Format a date in a human-readable format
 * @param date - The date to format (string or Date object)
 * @param format - The format style (default: 'long')
 */
export function formatDate(
  date: string | Date,
  format: 'short' | 'medium' | 'long' = 'long'
): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date

  const formats: Record<string, Intl.DateTimeFormatOptions> = {
    short: { day: 'numeric', month: 'short', year: 'numeric' },
    medium: { day: 'numeric', month: 'long', year: 'numeric' },
    long: {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    },
  }

  return new Intl.DateTimeFormat('en-GB', formats[format]).format(dateObj)
}

/**
 * Format a relative time (e.g., "2 days ago", "3 weeks ago")
 * @param date - The date to format
 */
export function formatRelativeTime(date: string | Date): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  const now = new Date()
  const diffInMs = now.getTime() - dateObj.getTime()
  const diffInSecs = Math.floor(diffInMs / 1000)
  const diffInMins = Math.floor(diffInSecs / 60)
  const diffInHours = Math.floor(diffInMins / 60)
  const diffInDays = Math.floor(diffInHours / 24)
  const diffInWeeks = Math.floor(diffInDays / 7)
  const diffInMonths = Math.floor(diffInDays / 30)
  const diffInYears = Math.floor(diffInDays / 365)

  if (diffInYears > 0) {
    return `${diffInYears} year${diffInYears > 1 ? 's' : ''} ago`
  } else if (diffInMonths > 0) {
    return `${diffInMonths} month${diffInMonths > 1 ? 's' : ''} ago`
  } else if (diffInWeeks > 0) {
    return `${diffInWeeks} week${diffInWeeks > 1 ? 's' : ''} ago`
  } else if (diffInDays > 0) {
    return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`
  } else if (diffInHours > 0) {
    return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`
  } else if (diffInMins > 0) {
    return `${diffInMins} minute${diffInMins > 1 ? 's' : ''} ago`
  } else {
    return 'Just now'
  }
}

/**
 * Format a phone number in UK format
 * @param phone - The phone number to format
 */
export function formatPhoneNumber(phone: string): string {
  // Remove all non-numeric characters
  const cleaned = phone.replace(/\D/g, '')

  // Format as UK phone number
  if (cleaned.startsWith('44')) {
    // International format
    return `+44 ${cleaned.slice(2, 5)} ${cleaned.slice(5, 8)} ${cleaned.slice(8)}`
  } else if (cleaned.startsWith('0')) {
    // National format
    return `${cleaned.slice(0, 4)} ${cleaned.slice(4, 7)} ${cleaned.slice(7)}`
  }

  return phone
}

/**
 * Format a number with thousands separators
 * @param num - The number to format
 */
export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-GB').format(num)
}

/**
 * Format dimensions (e.g., "2512mm x 1397mm x 1580mm")
 * @param length - Length in mm
 * @param width - Width in mm
 * @param height - Height in mm
 */
export function formatDimensions(
  length: number,
  width: number,
  height: number
): string {
  return `${formatNumber(length)}mm × ${formatNumber(width)}mm × ${formatNumber(height)}mm`
}

/**
 * Format weight in kg
 * @param weight - Weight in kg
 */
export function formatWeight(weight: number): string {
  return `${formatNumber(weight)}kg`
}

/**
 * Truncate text to a specific length with ellipsis
 * @param text - The text to truncate
 * @param maxLength - Maximum length (default: 100)
 */
export function truncateText(text: string, maxLength: number = 100): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength).trim() + '...'
}

/**
 * Convert a string to a URL-friendly slug
 * @param text - The text to slugify
 */
export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '')
}
