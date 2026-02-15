import React, { useState } from 'react'
import { useAuth } from '../state/auth'
import { useNavigate } from 'react-router-dom'
import { FaStore, FaBriefcase, FaUser } from 'react-icons/fa'
import Toast from '../components/Toast'

export default function SellerApplication(){
  const { user, applyToBeSeller } = useAuth()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    businessName: '',
    businessType: '',
    experience: '',
    reason: ''
  })
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)
  const [toast, setToast] = useState('')

  if(user.role === 'guest') {
    return (
      <div style={{ textAlign: 'center', padding: '40px 20px' }}>
        <h2>Karibu kuwa Muuzaji</h2>
        <p>Tafadhali <a href="/login">ingia</a> au <a href="/register">jisajili</a> ili kuomba kuwa muuzaji.</p>
      </div>
    )
  }

  if(user.status === 'pending_seller') {
    return (
      <div style={{ textAlign: 'center', padding: '40px 20px' }}>
        <h2>Akaunti yako ya Muuzaji</h2>
        <p style={{ fontSize: '18px', color: '#f59e0b' }}>
          ✋ Ombi lako linasubiri kupitishwa na msimamizi. Tutakuomba haraka!
        </p>
      </div>
    )
  }

  if(user.role === 'seller') {
    return (
      <div style={{ textAlign: 'center', padding: '40px 20px' }}>
        <h2>Akaunti yako ya Muuzaji</h2>
        <p style={{ fontSize: '18px', color: '#10b981' }}>
          🎉 Umefaulu kuwa Muuzaji! Nenda kwenye <a href="/seller" style={{ color: '#667eea', textDecoration: 'none' }}>dashboard yako</a>.
        </p>
      </div>
    )
  }

  function handleSubmit(e) {
    e.preventDefault()
    const newErrors = {}

    if(!formData.businessName.trim()) newErrors.businessName = 'Jina la biashara linahitajika'
    if(!formData.businessType.trim()) newErrors.businessType = 'Aina ya biashara inahitajika'
    if(!formData.experience.trim()) newErrors.experience = 'Ujumbe wa uzamili unahitajika'
    if(!formData.reason.trim()) newErrors.reason = 'Sababu inahitajika'

    if(Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setIsLoading(true)
    try {
      applyToBeSeller(formData)
      setToast('✓ Ombi lako limepokelewa! Tutakuomba haraka.')
      setTimeout(() => {
        navigate('/')
      }, 2000)
    } catch(err) {
      setErrors({ general: 'Kuna tatizo. Tafadhali jaribu tena' })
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
        maxWidth: '600px',
        width: '100%',
        background: 'white',
        borderRadius: '16px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        padding: '40px',
      }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <FaStore style={{
            fontSize: '48px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '16px'
          }} />
          <h1 style={{ 
            fontSize: '32px', 
            fontWeight: '700',
            color: '#1f2937',
            marginBottom: '8px'
          }}>
            Kuwa Muuzaji
          </h1>
          <p style={{ color: '#6b7280', fontSize: '15px' }}>
            Omba kusambaza bidhaa zako na kueneza biashara yako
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
          {/* Business Name */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px',
              fontSize: '14px',
              fontWeight: '500',
              color: '#374151'
            }}>
              Jina la Biashara
            </label>
            <div style={{ position: 'relative' }}>
              <FaStore style={{
                position: 'absolute',
                left: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#9ca3af',
                fontSize: '16px'
              }} />
              <input 
                type="text" 
                value={formData.businessName}
                onChange={e => setFormData(prev => ({...prev, businessName: e.target.value}))}
                placeholder="Mfano: Temba Electronics"
                style={{
                  width: '100%',
                  padding: '12px 16px 12px 44px',
                  border: errors.businessName ? '2px solid #ef4444' : '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '15px',
                  transition: 'all 0.2s',
                  outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                onBlur={(e) => !errors.businessName && (e.target.style.borderColor = '#e5e7eb')}
              />
            </div>
            {errors.businessName && (
              <p style={{ color: '#ef4444', fontSize: '13px', marginTop: '6px' }}>
                {errors.businessName}
              </p>
            )}
          </div>

          {/* Business Type */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px',
              fontSize: '14px',
              fontWeight: '500',
              color: '#374151'
            }}>
              Aina ya Biashara
            </label>
            <div style={{ position: 'relative' }}>
              <FaBriefcase style={{
                position: 'absolute',
                left: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#9ca3af',
                fontSize: '16px'
              }} />
              <input 
                type="text" 
                value={formData.businessType}
                onChange={e => setFormData(prev => ({...prev, businessType: e.target.value}))}
                placeholder="Mfano: Vifaa vya Elektroniki"
                style={{
                  width: '100%',
                  padding: '12px 16px 12px 44px',
                  border: errors.businessType ? '2px solid #ef4444' : '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '15px',
                  transition: 'all 0.2s',
                  outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                onBlur={(e) => !errors.businessType && (e.target.style.borderColor = '#e5e7eb')}
              />
            </div>
            {errors.businessType && (
              <p style={{ color: '#ef4444', fontSize: '13px', marginTop: '6px' }}>
                {errors.businessType}
              </p>
            )}
          </div>

          {/* Experience */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px',
              fontSize: '14px',
              fontWeight: '500',
              color: '#374151'
            }}>
              Ujumbe wa Uzamili
            </label>
            <div style={{ position: 'relative' }}>
              <FaUser style={{
                position: 'absolute',
                left: '16px',
                top: '16px',
                color: '#9ca3af',
                fontSize: '16px'
              }} />
              <textarea 
                value={formData.experience}
                onChange={e => setFormData(prev => ({...prev, experience: e.target.value}))}
                placeholder="Andika kuhusu uzamili na muundo wa biashara yako..."
                style={{
                  width: '100%',
                  padding: '12px 16px 12px 44px',
                  border: errors.experience ? '2px solid #ef4444' : '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '15px',
                  fontFamily: 'inherit',
                  transition: 'all 0.2s',
                  outline: 'none',
                  minHeight: '100px',
                  resize: 'vertical'
                }}
                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                onBlur={(e) => !errors.experience && (e.target.style.borderColor = '#e5e7eb')}
              />
            </div>
            {errors.experience && (
              <p style={{ color: '#ef4444', fontSize: '13px', marginTop: '6px' }}>
                {errors.experience}
              </p>
            )}
          </div>

          {/* Reason */}
          <div style={{ marginBottom: '24px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px',
              fontSize: '14px',
              fontWeight: '500',
              color: '#374151'
            }}>
              Kwa nini unataka kuwa Muuzaji?
            </label>
            <textarea 
              value={formData.reason}
              onChange={e => setFormData(prev => ({...prev, reason: e.target.value}))}
              placeholder="Andika sababu ya kwa nini unataka kuuza bidhaa kwenye Alldreamers..."
              style={{
                width: '100%',
                padding: '12px 16px',
                border: errors.reason ? '2px solid #ef4444' : '2px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '15px',
                fontFamily: 'inherit',
                transition: 'all 0.2s',
                outline: 'none',
                minHeight: '100px',
                resize: 'vertical'
              }}
              onFocus={(e) => e.target.style.borderColor = '#667eea'}
              onBlur={(e) => !errors.reason && (e.target.style.borderColor = '#e5e7eb')}
            />
            {errors.reason && (
              <p style={{ color: '#ef4444', fontSize: '13px', marginTop: '6px' }}>
                {errors.reason}
              </p>
            )}
          </div>

          {/* Submit Button */}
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
            {isLoading ? 'Inapakia...' : 'Wasiliana'}
          </button>
        </form>

        <p style={{ 
          textAlign: 'center', 
          marginTop: '24px', 
          fontSize: '13px', 
          color: '#6b7280' 
        }}>
          ⏱️ Ombi lako litapitishwa ndani ya 24 saa
        </p>
      </div>
      <Toast text={toast} />
    </div>
  )
}
