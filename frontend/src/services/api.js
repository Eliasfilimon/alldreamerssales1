import axios from 'axios'

const baseURL = import.meta.env.VITE_API_BASE_URL || '/api/v1'
const api = axios.create({ 
  baseURL,
  timeout: 10000, // 10 second timeout
  headers: {
    'Content-Type': 'application/json'
  }
})

// Request interceptor to add JWT token
api.interceptors.request.use(
  (config) => {
    // Get token from sessionStorage (more secure than localStorage for sensitive tokens)
    const token = sessionStorage.getItem('alldreamers:token') || localStorage.getItem('alldreamers:token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Handle 401 Unauthorized - token expired or invalid
      if (error.response.status === 401) {
        sessionStorage.removeItem('alldreamers:token')
        localStorage.removeItem('alldreamers:token')
        localStorage.removeItem('alldreamers:user')
        
        // Redirect to login if not already there
        if (!window.location.pathname.includes('/login')) {
          window.location.href = '/login'
        }
      }
      
      // Handle 403 Forbidden
      if (error.response.status === 403) {
        console.error('Access denied')
      }
      
      // Handle 500 Server Error
      if (error.response.status >= 500) {
        console.error('Server error occurred')
      }
    } else if (error.request) {
      // Network error - no response received
      console.error('Network error - please check your connection')
    }
    
    return Promise.reject(error)
  }
)

export async function fetchProducts(){
  try{
    const res = await api.get('/products')
    return res.data
  }catch(e){ 
    // Only fallback to sample data in development
    if (import.meta.env.DEV) {
      console.warn('Failed to fetch products from API, using sample data')
      const { default: sample } = await import('../data/sampleProducts')
      return sample
    }
    throw e
  }
}

export async function fetchProductById(id){
  try{
    const res = await api.get(`/products/${id}`)
    return res.data
  }catch(e){ 
    // Only fallback to sample data in development
    if (import.meta.env.DEV) {
      console.warn('Failed to fetch product from API, using sample data')
      const samples = (await import('../data/sampleProducts')).default
      return samples.find(p => p.id === id)
    }
    throw e
  }
}

// Auth endpoints
export async function registerUser(email, password, role) {
  try {
    const res = await api.post('/auth/register', { email, password, role })
    return res.data
  } catch (error) {
    const errorMsg = error.response?.data?.message || error.response?.data || error.message || 'Registration failed'
    throw new Error(typeof errorMsg === 'string' ? errorMsg : JSON.stringify(errorMsg))
  }
}

export async function loginUser(email, password) {
  try {
    const res = await api.post('/auth/login', { email, password })
    return res.data
  } catch (error) {
    throw error.response?.data || { message: 'Login failed' }
  }
}

// Utility to check if user is authenticated
export function isAuthenticated() {
  const token = sessionStorage.getItem('alldreamers:token') || localStorage.getItem('alldreamers:token')
  return !!token
}

// Utility to clear auth data
export function clearAuth() {
  sessionStorage.removeItem('alldreamers:token')
  localStorage.removeItem('alldreamers:token')
  localStorage.removeItem('alldreamers:user')
}

export default api
