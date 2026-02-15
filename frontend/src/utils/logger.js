// Environment-aware logging utility
// In production, logs are minimized to reduce bundle size and prevent information leakage

const isDev = import.meta.env.DEV
const isProd = import.meta.env.PROD

const logger = {
  log: (...args) => {
    if (isDev) {
      console.log(...args)
    }
  },
  
  warn: (...args) => {
    if (isDev) {
      console.warn(...args)
    }
  },
  
  error: (...args) => {
    // Always log errors, but in production send to error tracking service
    if (isProd) {
      // TODO: Send to error tracking service (Sentry, Rollbar, etc.)
      console.error(...args)
    } else {
      console.error(...args)
    }
  },
  
  info: (...args) => {
    if (isDev) {
      console.info(...args)
    }
  },
  
  debug: (...args) => {
    if (isDev) {
      console.debug(...args)
    }
  }
}

// Utility to sanitize user input (prevent XSS)
export function sanitizeInput(input) {
  if (typeof input !== 'string') return input
  
  return input
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;')
}

// Utility to validate email format
export function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Utility to validate password strength
export function validatePasswordStrength(password) {
  const minLength = 8
  const hasUpperCase = /[A-Z]/.test(password)
  const hasLowerCase = /[a-z]/.test(password)
  const hasNumbers = /\d/.test(password)
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password)
  
  const issues = []
  
  if (password.length < minLength) {
    issues.push(`Lazima liwe na herufi ${minLength} au zaidi`)
  }
  
  // Optional: Enforce stronger password requirements
  // if (!hasUpperCase) issues.push('Lazima liwe na herufi kubwa moja')
  // if (!hasNumbers) issues.push('Lazima liwe na namba moja')
  
  return {
    isValid: issues.length === 0,
    issues,
    strength: issues.length === 0 ? 'strong' : issues.length <= 2 ? 'medium' : 'weak'
  }
}

// Utility to format currency
export function formatCurrency(amount, currency = 'TZS') {
  return new Intl.NumberFormat('sw-TZ', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount)
}

// Utility to check if app should use secure contexts
export function requiresSecureContext() {
  if (isProd && window.location.protocol !== 'https:') {
    logger.warn('Application should be served over HTTPS in production')
    return false
  }
  return true
}

// Rate limiting utility for client-side
class RateLimiter {
  constructor(maxRequests, timeWindow) {
    this.maxRequests = maxRequests
    this.timeWindow = timeWindow
    this.requests = []
  }
  
  canMakeRequest() {
    const now = Date.now()
    this.requests = this.requests.filter(time => now - time < this.timeWindow)
    
    if (this.requests.length < this.maxRequests) {
      this.requests.push(now)
      return true
    }
    
    return false
  }
  
  reset() {
    this.requests = []
  }
}

// Create rate limiter for login attempts (5 attempts per minute)
export const loginRateLimiter = new RateLimiter(5, 60000)

export default logger
