// Security utilities for frontend

// Content Security Policy check
export function checkCSP() {
  if (import.meta.env.PROD) {
    // Verify CSP headers are set (should be done server-side)
    const meta = document.querySelector('meta[http-equiv="Content-Security-Policy"]')
    if (!meta) {
      console.warn('CSP meta tag not found. Consider adding CSP headers for better security.')
    }
  }
}

// Check if running over HTTPS in production
export function enforceHTTPS() {
  if (import.meta.env.PROD && window.location.protocol !== 'https:') {
    // Redirect to HTTPS
    window.location.href = window.location.href.replace('http:', 'https:')
  }
}

// Sanitize HTML to prevent XSS
export function sanitizeHTML(html) {
  const temp = document.createElement('div')
  temp.textContent = html
  return temp.innerHTML
}

// Validate JWT token structure (basic client-side check)
export function isValidJWTStructure(token) {
  if (!token || typeof token !== 'string') return false
  
  const parts = token.split('.')
  if (parts.length !== 3) return false
  
  try {
    // Try to decode the payload
    const payload = JSON.parse(atob(parts[1]))
    
    // Check expiration
    if (payload.exp) {
      const expirationDate = new Date(payload.exp * 1000)
      if (expirationDate < new Date()) {
        return false // Token expired
      }
    }
    
    return true
  } catch (e) {
    return false
  }
}

// Secure storage wrapper with encryption (basic)
class SecureStorage {
  constructor(storage = sessionStorage) {
    this.storage = storage
  }
  
  setItem(key, value) {
    try {
      // In production, consider encrypting sensitive data
      const data = JSON.stringify({
        value,
        timestamp: Date.now()
      })
      this.storage.setItem(key, data)
    } catch (e) {
      console.error('Failed to store data:', e)
    }
  }
  
  getItem(key) {
    try {
      const data = this.storage.getItem(key)
      if (!data) return null
      
      const parsed = JSON.parse(data)
      
      // Optional: Implement expiration
      // const maxAge = 24 * 60 * 60 * 1000 // 24 hours
      // if (Date.now() - parsed.timestamp > maxAge) {
      //   this.removeItem(key)
      //   return null
      // }
      
      return parsed.value
    } catch (e) {
      console.error('Failed to retrieve data:', e)
      return null
    }
  }
  
  removeItem(key) {
    this.storage.removeItem(key)
  }
  
  clear() {
    this.storage.clear()
  }
}

export const secureSessionStorage = new SecureStorage(sessionStorage)
export const secureLocalStorage = new SecureStorage(localStorage)

// CSRF token management (if needed)
export function getCSRFToken() {
  return document.querySelector('meta[name="csrf-token"]')?.getAttribute('content')
}

// Initialize security measures
export function initSecurity() {
  if (import.meta.env.PROD) {
    // Disable right-click in production (optional)
    // document.addEventListener('contextmenu', (e) => e.preventDefault())
    
    // Disable F12 and inspect (optional - not recommended as it's easily bypassed)
    // document.addEventListener('keydown', (e) => {
    //   if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && e.key === 'I')) {
    //     e.preventDefault()
    //   }
    // })
    
    // Prevent clickjacking
    if (window.self !== window.top) {
      window.top.location = window.self.location
    }
  }
  
  checkCSP()
}

export default {
  checkCSP,
  enforceHTTPS,
  sanitizeHTML,
  isValidJWTStructure,
  secureSessionStorage,
  secureLocalStorage,
  getCSRFToken,
  initSecurity
}
