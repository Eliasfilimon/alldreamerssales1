import React, { createContext, useContext, useState, useEffect } from 'react'
import { registerUser as apiRegister, loginUser as apiLogin, clearAuth } from '../services/api'

const AuthContext = createContext()

// Helper to get initial user state
function getInitialUser() {
  try {
    const raw = localStorage.getItem('alldreamers:user')
    if (raw) {
      const user = JSON.parse(raw)
      // Validate token exists
      const token = sessionStorage.getItem('alldreamers:token') || localStorage.getItem('alldreamers:token')
      if (!token) {
        // Token missing, clear user data
        localStorage.removeItem('alldreamers:user')
        return getGuestUser()
      }
      return user
    }
  } catch (error) {
    console.error('Error parsing user data:', error)
    localStorage.removeItem('alldreamers:user')
  }
  return getGuestUser()
}

function getGuestUser() {
  return {
    role: 'guest', 
    name: 'Mgeni',
    id: null,
    email: '',
    phone: '',
    status: 'active',
    registrationDate: null
  }
}

export function AuthProvider({ children }){
  const [user, setUser] = useState(getInitialUser)
  const [users, setUsers] = useState([])

  const [sellerApplications, setSellerApplications] = useState([
    { 
      id: 'app1', 
      userId: 'u4', 
      businessName: 'Temba Electronics', 
      businessType: 'Electronics & Gadgets',
      experience: '5 years',
      reason: 'I want to sell quality electronics to Tanzanian customers',
      status: 'pending',
      applicationDate: new Date().toISOString()
    }
  ])

  function loginAs(role, userData = {}){
    const names = {
      customer: 'Mteja',
      seller: 'Muuzaji', 
      admin: 'Msimamizi'
    }
    const next = { 
      role, 
      name: names[role] || 'Mgeni',
      id: userData.id || `${role}_demo`,
      email: userData.email || `${role}@demo.com`,
      phone: userData.phone || '+255700000000',
      status: userData.status || 'active',
      registrationDate: userData.registrationDate || new Date().toISOString()
    }
    setUser(next)
    localStorage.setItem('alldreamers:user', JSON.stringify(next))
  }

  async function register(userData){
    try {
      // Call backend API
      const response = await apiRegister(userData.email, userData.password, userData.role)
      
      const newUser = {
        id: userData.email,
        email: userData.email,
        role: userData.role || 'customer',
        status: userData.role === 'seller' ? 'pending_seller' : 'active',
        registrationDate: new Date().toISOString(),
        name: userData.email.split('@')[0],
        phone: userData.phone || ''
      }
      
      setUsers(prev => [...prev, newUser])
      setUser(newUser)
      localStorage.setItem('alldreamers:user', JSON.stringify(newUser))
      // Store token in sessionStorage (more secure)
      sessionStorage.setItem('alldreamers:token', response.token)
      localStorage.setItem('alldreamers:token', response.token)
      return newUser
    } catch (error) {
      throw error
    }
  }

  async function login(email, password) {
    try {
      // Call backend API
      const response = await apiLogin(email, password)
      
      const foundUser = users.find(u => u.email === email)
      const loginUser = foundUser || {
        id: email,
        email,
        role: 'customer',
        status: 'active',
        name: email.split('@')[0],
        phone: '',
        registrationDate: new Date().toISOString()
      }
      
      const userData = {
        ...loginUser,
        id: loginUser.id || email
      }
      
      setUser(userData)
      localStorage.setItem('alldreamers:user', JSON.stringify(userData))
      // Store token in sessionStorage (more secure, cleared on tab close)
      sessionStorage.setItem('alldreamers:token', response.token)
      // Fallback to localStorage for "remember me" functionality
      localStorage.setItem('alldreamers:token', response.token)
      return userData
    } catch (error) {
      throw error
    }
  }

  function applyToBeSeller(applicationData){
    const application = {
      id: `app${Date.now()}`,
      userId: user.id,
      ...applicationData,
      status: 'pending',
      applicationDate: new Date().toISOString()
    }
    setSellerApplications(prev => [...prev, application])
    setUser(prev => {
      const next = { ...prev, status: 'pending_seller' }
      localStorage.setItem('alldreamers:user', JSON.stringify(next))
      return next
    })
    return application
  }

  function approveSellerApplication(applicationId){
    const application = sellerApplications.find(app => app.id === applicationId)
    if(application){
      setUsers(prev => prev.map(u => 
        u.id === application.userId 
          ? { ...u, role: 'seller', status: 'active' }
          : u
      ))
      setSellerApplications(prev => prev.map(app => 
        app.id === applicationId 
          ? { ...app, status: 'approved' }
          : app
      ))
      
      // If current user is the one being approved, update their role
      if(user.id === application.userId){
        setUser(prev => {
          const next = { ...prev, role: 'seller', status: 'active' }
          localStorage.setItem('alldreamers:user', JSON.stringify(next))
          return next
        })
      }
    }
  }

  function rejectSellerApplication(applicationId){
    setSellerApplications(prev => prev.map(app => 
      app.id === applicationId 
        ? { ...app, status: 'rejected' }
        : app
    ))
  }

  function logout(){ 
    setUser(getGuestUser())
    clearAuth() // Clear all auth data from both storage types
  }

  return (
    <AuthContext.Provider value={{ 
      user, 
      users,
      sellerApplications,
      loginAs, 
      register,
      applyToBeSeller,
      approveSellerApplication,
      rejectSellerApplication,
      logout 
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
