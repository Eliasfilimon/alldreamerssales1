import React, { useState } from 'react'
import { useAuth } from '../state/auth'
import { useNavigate, Link } from 'react-router-dom'
import { FaUser, FaEnvelope, FaLock, FaEye, FaEyeSlash, FaCheckCircle } from 'react-icons/fa'
import Toast from '../components/Toast'

export default function Register(){
  const { register } = useAuth()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    role: 'customer'
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)
  const [toast, setToast] = useState('')

  async function handleSubmit(e){
    e.preventDefault()
    const newErrors = {}
    
    if(!formData.email.trim()) {
      newErrors.email = 'Barua pepe inahitajika'
    } else if(!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Barua pepe si sahihi'
    }
    
    if(!formData.password) {
      newErrors.password = 'Nenosiri linahitajika'
    } else if(formData.password.length < 8) {
      newErrors.password = 'Nenosiri liwe na herufi 8 au zaidi'
    }
    
    if(formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Nenosiri hazifanani'
    }

    if(formData.role === 'admin') {
      newErrors.general = 'Admin registration ni kwa watumiaji waliochaguliwa tu'
      setErrors(newErrors)
      return
    }
    
    if(Object.keys(newErrors).length > 0){
      setErrors(newErrors)
      return
    }

    setIsLoading(true)
    try {
      await register({ email: formData.email, password: formData.password, role: formData.role })
      setToast(`✓ Akaunti yako imetengenezwa! Karibu sana.`)
      setTimeout(() => {
        navigate('/')
      }, 1500)
    } catch(err) {
      let errorMessage = 'Kuna tatizo. Tafadhali jaribu tena'
      
      if (err.message.includes('8') || err.message.includes('Size')) {
        errorMessage = 'Nenosiri lazima liwe na herufi 8 au zaidi'
      } else if (err.message.includes('email') || err.message.includes('Email')) {
        errorMessage = 'Barua pepe hii tayari imetumika'
      } else if (err.message) {
        errorMessage = err.message
      }
      
      setErrors({ general: errorMessage })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: 'calc(100vh - 200px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }}>
      <div style={{
        maxWidth: '450px',
        width: '100%',
        background: 'white',
        borderRadius: '16px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        padding: '40px',
      }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1 style={{ 
            fontSize: '32px', 
            fontWeight: '700',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '8px'
          }}>
            Anza Safari Yako
          </h1>
          <p style={{ color: '#6b7280', fontSize: '15px' }}>
            Tengeneza akaunti yako ya bure
          </p>
        </div>

        {errors.general && (
          <div style={{
            background: '#fee2e2',
            border: '1px solid #fecaca',
            color: '#dc2626',
            padding: '12px 16px',
            borderRadius: '8px',
            marginBottom: '24px',
            fontSize: '14px'
          }}>
            {errors.general}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px',
              fontSize: '14px',
              fontWeight: '500',
              color: '#374151'
            }}>
              Barua pepe
            </label>
            <div style={{ position: 'relative' }}>
              <FaEnvelope style={{
                position: 'absolute',
                left: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#9ca3af',
                fontSize: '16px'
              }} />
              <input 
                type="email" 
                value={formData.email}
                onChange={e => setFormData(prev => ({...prev, email: e.target.value}))}
                placeholder="john@example.com"
                style={{
                  width: '100%',
                  padding: '12px 16px 12px 44px',
                  border: errors.email ? '2px solid #ef4444' : '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '15px',
                  transition: 'all 0.2s',
                  outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                onBlur={(e) => !errors.email && (e.target.style.borderColor = '#e5e7eb')}
              />
            </div>
            {errors.email && (
              <p style={{ color: '#ef4444', fontSize: '13px', marginTop: '6px' }}>
                {errors.email}
              </p>
            )}
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px',
              fontSize: '14px',
              fontWeight: '500',
              color: '#374151'
            }}>
              Nenosiri
            </label>
            <div style={{ position: 'relative' }}>
              <FaLock style={{
                position: 'absolute',
                left: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#9ca3af',
                fontSize: '16px'
              }} />
              <input 
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={e => setFormData(prev => ({...prev, password: e.target.value}))}
                placeholder="Angalau herufi 8"
                style={{
                  width: '100%',
                  padding: '12px 44px',
                  border: errors.password ? '2px solid #ef4444' : '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '15px',
                  transition: 'all 0.2s',
                  outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                onBlur={(e) => !errors.password && (e.target.style.borderColor = '#e5e7eb')}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '16px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  color: '#9ca3af',
                  cursor: 'pointer',
                  padding: '4px'
                }}
              >
                {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
              </button>
            </div>
            {errors.password && (
              <p style={{ color: '#ef4444', fontSize: '13px', marginTop: '6px' }}>
                {errors.password}
              </p>
            )}
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px',
              fontSize: '14px',
              fontWeight: '500',
              color: '#374151'
            }}>
              Thibitisha nenosiri
            </label>
            <div style={{ position: 'relative' }}>
              <FaLock style={{
                position: 'absolute',
                left: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#9ca3af',
                fontSize: '16px'
              }} />
              <input 
                type={showConfirmPassword ? 'text' : 'password'}
                value={formData.confirmPassword}
                onChange={e => setFormData(prev => ({...prev, confirmPassword: e.target.value}))}
                placeholder="Andika nenosiri tena"
                style={{
                  width: '100%',
                  padding: '12px 44px',
                  border: errors.confirmPassword ? '2px solid #ef4444' : '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '15px',
                  transition: 'all 0.2s',
                  outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                onBlur={(e) => !errors.confirmPassword && (e.target.style.borderColor = '#e5e7eb')}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                style={{
                  position: 'absolute',
                  right: '16px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  color: '#9ca3af',
                  cursor: 'pointer',
                  padding: '4px'
                }}
              >
                {showConfirmPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
              </button>
            </div>
            {errors.confirmPassword && (
              <p style={{ color: '#ef4444', fontSize: '13px', marginTop: '6px' }}>
                {errors.confirmPassword}
              </p>
            )}
          </div>

          <div style={{ marginBottom: '24px' }}>
            <p style={{ fontSize: '13px', color: '#6b7280', lineHeight: '1.6' }}>
              Kwa kujisajili, unakubali{' '}
              <Link to="/terms" style={{ color: '#667eea', textDecoration: 'none' }}>
                Masharti ya Matumizi
              </Link>
              {' '}na{' '}
              <Link to="/privacy" style={{ color: '#667eea', textDecoration: 'none' }}>
                Sera ya Faragha
              </Link>
            </p>
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            style={{
              width: '100%',
              padding: '14px',
              background: isLoading ? '#9ca3af' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              transition: 'transform 0.2s, opacity 0.2s',
              opacity: isLoading ? 0.7 : 1
            }}
            onMouseOver={(e) => !isLoading && (e.target.style.transform = 'translateY(-2px)')}
            onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
          >
            {isLoading ? 'Inapakia...' : 'Tengeneza Akaunti'}
          </button>
        </form>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          margin: '32px 0',
          gap: '12px'
        }}>
          <div style={{ flex: 1, height: '1px', background: '#e5e7eb' }} />
          <span style={{ color: '#9ca3af', fontSize: '14px' }}>AU</span>
          <div style={{ flex: 1, height: '1px', background: '#e5e7eb' }} />
        </div>

        <div style={{ textAlign: 'center' }}>
          <p style={{ color: '#6b7280', fontSize: '15px' }}>
            Tayari una akaunti?{' '}
            <Link to="/login" style={{
              color: '#667eea',
              fontWeight: '600',
              textDecoration: 'none'
            }}>
              Ingia hapa
            </Link>
          </p>
        </div>
      </div>
      <Toast text={toast} />
    </div>
  )
}
