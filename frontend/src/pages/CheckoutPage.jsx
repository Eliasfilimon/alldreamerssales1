import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../state/cart';
import { useOrder } from '../state/OrderState';
import { useAuth } from '../state/auth';
import { useI18n } from '../state/i18n';
import { formatTZS } from '../utils/format';

export default function CheckoutPage(){
  const { items, dispatch } = useCart()
  const { addOrder } = useOrder()
  const { user } = useAuth()
  const { t } = useI18n()
  const navigate = useNavigate()
  
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    fullName: user.name || '',
    email: user.email || '',
    phone: user.phone || '',
    region: '',
    city: '',
    area: '',
    street: '',
    landmark: '',
    paymentMethod: 'mobile_money',
    mobileMoneyProvider: 'mpesa',
    mobileNumber: '',
    notes: ''
  })
  
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0)
  const deliveryFee = subtotal > 100000 ? 0 : 5000
  const total = subtotal + deliveryFee
  
  const regions = [
    'Dar es Salaam', 'Mwanza', 'Arusha', 'Dodoma', 'Mbeya',
    'Morogoro', 'Tanga', 'Tabora', 'Iringa', 'Mtwara',
    'Ruvuma', 'Rukwa', 'Lindi', 'Manyara', 'Singida',
    'Shinyanga', 'Kagera', 'Pemba', 'Unguja'
  ]
  
  if(items.length === 0){
    return (
      <div className="card">
        <h2>Checkout</h2>
        <p>Your cart is empty. <a href="/">Continue shopping</a></p>
      </div>
    )
  }
  
  function validateStep(stepNum){
    const newErrors = {}
    
    if(stepNum === 1){
      if(!formData.fullName.trim()) newErrors.fullName = 'Full name required'
      if(!formData.email.trim()) newErrors.email = 'Email required'
      if(!formData.phone.trim()) newErrors.phone = 'Phone number required'
    }
    
    if(stepNum === 2){
      if(!formData.region) newErrors.region = 'Region required'
      if(!formData.city.trim()) newErrors.city = 'City required'
      if(!formData.area.trim()) newErrors.area = 'Area/Ward required'
      if(!formData.street.trim()) newErrors.street = 'Street address required'
    }
    
    if(stepNum === 3){
      if(formData.paymentMethod === 'mobile_money'){
        if(!formData.mobileNumber.trim()) newErrors.mobileNumber = 'Mobile number required'
      }
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }
  
  function nextStep(){
    if(validateStep(step)){
      setStep(s => s + 1)
    }
  }
  
  function prevStep(){
    setStep(s => s - 1)
  }
  
  async function submitOrder(){
    if(!validateStep(3)) return
    
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const orderData = {
      items,
      total,
      customerInfo: {
        userId: user?.id,
        name: formData.fullName,
        email: formData.email,
        phone: formData.phone
      },
      deliveryAddress: {
        region: formData.region,
        city: formData.city,
        area: formData.area,
        street: formData.street,
        landmark: formData.landmark
      },
      paymentMethod: {
        method: formData.paymentMethod,
        provider: formData.mobileMoneyProvider,
        number: formData.mobileNumber
      }
    }
    
    // Add order to state
    addOrder(orderData)
    
    // Clear cart
    dispatch({ type: 'clear' })
    
    setIsSubmitting(false)
    setStep(4)
  }
  
  function renderStepIndicator(){
    return (
      <div style={{display: 'flex', justifyContent: 'center', marginBottom: 24}}>
        {[1, 2, 3, 4].map(num => (
          <div key={num} style={{display: 'flex', alignItems: 'center'}}>
            <div style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              background: step >= num ? 'var(--accent)' : '#ddd',
              color: step >= num ? 'white' : '#666',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 14,
              fontWeight: 'bold'
            }}>
              {num}
            </div>
            {num < 4 && (
              <div style={{
                width: 40,
                height: 2,
                background: step > num ? 'var(--accent)' : '#ddd',
                margin: '0 8px'
              }} />
            )}
          </div>
        ))}
      </div>
    )
  }
  
  function renderStep1(){
    return (
      <div>
        <h3>Customer Details</h3>
        <div style={{display: 'grid', gap: 16}}>
          <div>
            <label style={{display: 'block', marginBottom: 4}}>Full Name *</label>
            <input 
              type="text"
              value={formData.fullName}
              onChange={e => setFormData(prev => ({...prev, fullName: e.target.value}))}
              style={{width: '100%', padding: 10, borderRadius: 6, border: '1px solid var(--border)'}}
            />
            {errors.fullName && <div style={{color: 'red', fontSize: 12}}>{errors.fullName}</div>}
          </div>
          
          <div>
            <label style={{display: 'block', marginBottom: 4}}>Email *</label>
            <input 
              type="email"
              value={formData.email}
              onChange={e => setFormData(prev => ({...prev, email: e.target.value}))}
              style={{width: '100%', padding: 10, borderRadius: 6, border: '1px solid var(--border)'}}
            />
            {errors.email && <div style={{color: 'red', fontSize: 12}}>{errors.email}</div>}
          </div>
          
          <div>
            <label style={{display: 'block', marginBottom: 4}}>Phone Number *</label>
            <input 
              type="tel"
              value={formData.phone}
              onChange={e => setFormData(prev => ({...prev, phone: e.target.value}))}
              placeholder="+255700123456"
              style={{width: '100%', padding: 10, borderRadius: 6, border: '1px solid var(--border)'}}
            />
            {errors.phone && <div style={{color: 'red', fontSize: 12}}>{errors.phone}</div>}
          </div>
        </div>
      </div>
    )
  }
  
  function renderStep2(){
    return (
      <div>
        <h3>Delivery Address</h3>
        <div style={{display: 'grid', gap: 16}}>
          <div>
            <label style={{display: 'block', marginBottom: 4}}>Region *</label>
            <select 
              value={formData.region}
              onChange={e => setFormData(prev => ({...prev, region: e.target.value}))}
              style={{width: '100%', padding: 10, borderRadius: 6, border: '1px solid var(--border)'}}
            >
              <option value="">Select region</option>
              {regions.map(region => (
                <option key={region} value={region}>{region}</option>
              ))}
            </select>
            {errors.region && <div style={{color: 'red', fontSize: 12}}>{errors.region}</div>}
          </div>
          
          <div>
            <label style={{display: 'block', marginBottom: 4}}>City/District *</label>
            <input 
              type="text"
              value={formData.city}
              onChange={e => setFormData(prev => ({...prev, city: e.target.value}))}
              placeholder="e.g., Kinondoni"
              style={{width: '100%', padding: 10, borderRadius: 6, border: '1px solid var(--border)'}}
            />
            {errors.city && <div style={{color: 'red', fontSize: 12}}>{errors.city}</div>}
          </div>
          
          <div>
            <label style={{display: 'block', marginBottom: 4}}>Area/Ward *</label>
            <input 
              type="text"
              value={formData.area}
              onChange={e => setFormData(prev => ({...prev, area: e.target.value}))}
              placeholder="e.g., Msasani"
              style={{width: '100%', padding: 10, borderRadius: 6, border: '1px solid var(--border)'}}
            />
            {errors.area && <div style={{color: 'red', fontSize: 12}}>{errors.area}</div>}
          </div>
          
          <div>
            <label style={{display: 'block', marginBottom: 4}}>Street Address *</label>
            <input 
              type="text"
              value={formData.street}
              onChange={e => setFormData(prev => ({...prev, street: e.target.value}))}
              placeholder="Street name and house number"
              style={{width: '100%', padding: 10, borderRadius: 6, border: '1px solid var(--border)'}}
            />
            {errors.street && <div style={{color: 'red', fontSize: 12}}>{errors.street}</div>}
          </div>
          
          <div>
            <label style={{display: 'block', marginBottom: 4}}>Landmark (optional)</label>
            <input 
              type="text"
              value={formData.landmark}
              onChange={e => setFormData(prev => ({...prev, landmark: e.target.value}))}
              placeholder="e.g., Near Shoppers Plaza"
              style={{width: '100%', padding: 10, borderRadius: 6, border: '1px solid var(--border)'}}
            />
          </div>
        </div>
      </div>
    )
  }
  
  function renderStep3(){
    return (
      <div>
        <h3>Payment Method</h3>
        <div style={{display: 'grid', gap: 16}}>
          <div>
            <label style={{display: 'flex', alignItems: 'center', gap: 8, padding: 12, border: '1px solid var(--border)', borderRadius: 6}}>
              <input 
                type="radio"
                name="paymentMethod"
                value="mobile_money"
                checked={formData.paymentMethod === 'mobile_money'}
                onChange={e => setFormData(prev => ({...prev, paymentMethod: e.target.value}))}
              />
              <div>
                <div style={{fontWeight: 'bold'}}>Mobile Money</div>
                <div className="small-muted">M-Pesa, Tigo Pesa, Airtel Money</div>
              </div>
            </label>
          </div>
          
          <div>
            <label style={{display: 'flex', alignItems: 'center', gap: 8, padding: 12, border: '1px solid var(--border)', borderRadius: 6}}>
              <input 
                type="radio"
                name="paymentMethod"
                value="bank_transfer"
                checked={formData.paymentMethod === 'bank_transfer'}
                onChange={e => setFormData(prev => ({...prev, paymentMethod: e.target.value}))}
              />
              <div>
                <div style={{fontWeight: 'bold'}}>Bank Transfer</div>
                <div className="small-muted">Direct bank payment</div>
              </div>
            </label>
          </div>
          
          <div>
            <label style={{display: 'flex', alignItems: 'center', gap: 8, padding: 12, border: '1px solid var(--border)', borderRadius: 6}}>
              <input 
                type="radio"
                name="paymentMethod"
                value="cash_on_delivery"
                checked={formData.paymentMethod === 'cash_on_delivery'}
                onChange={e => setFormData(prev => ({...prev, paymentMethod: e.target.value}))}
              />
              <div>
                <div style={{fontWeight: 'bold'}}>Cash on Delivery</div>
                <div className="small-muted">Pay when you receive the item</div>
              </div>
            </label>
          </div>
          
          {formData.paymentMethod === 'mobile_money' && (
            <div style={{marginTop: 16}}>
              <div style={{marginBottom: 12}}>
                <label style={{display: 'block', marginBottom: 4}}>Mobile Money Provider</label>
                <select 
                  value={formData.mobileMoneyProvider}
                  onChange={e => setFormData(prev => ({...prev, mobileMoneyProvider: e.target.value}))}
                  style={{width: '100%', padding: 10, borderRadius: 6, border: '1px solid var(--border)'}}
                >
                  <option value="mpesa">M-Pesa (Vodacom)</option>
                  <option value="tigo_pesa">Tigo Pesa</option>
                  <option value="airtel_money">Airtel Money</option>
                  <option value="halopesa">HaloPesa</option>
                </select>
              </div>
              
              <div>
                <label style={{display: 'block', marginBottom: 4}}>Mobile Number *</label>
                <input 
                  type="tel"
                  value={formData.mobileNumber}
                  onChange={e => setFormData(prev => ({...prev, mobileNumber: e.target.value}))}
                  placeholder="+255700123456"
                  style={{width: '100%', padding: 10, borderRadius: 6, border: '1px solid var(--border)'}}
                />
                {errors.mobileNumber && <div style={{color: 'red', fontSize: 12}}>{errors.mobileNumber}</div>}
              </div>
            </div>
          )}
          
          <div>
            <label style={{display: 'block', marginBottom: 4}}>Order Notes (optional)</label>
            <textarea 
              value={formData.notes}
              onChange={e => setFormData(prev => ({...prev, notes: e.target.value}))}
              placeholder="Special instructions for delivery..."
              style={{width: '100%', padding: 10, borderRadius: 6, border: '1px solid var(--border)', minHeight: 80}}
            />
          </div>
        </div>
      </div>
    )
  }
  
  function renderStep4(){
    return (
      <div style={{textAlign: 'center'}}>
        <div style={{fontSize: 48, marginBottom: 16}}>✅</div>
        <h3>{t('checkout.orderConfirmed')}</h3>
        <p>{t('checkout.thankYou')}</p>
        <div style={{margin: '24px 0'}}>
          <button className="button" onClick={() => navigate('/')}>
            Continue Shopping
          </button>
          <button className="button outline" style={{marginLeft: 8}} onClick={() => navigate('/orders')}>
            View Orders
          </button>
        </div>
      </div>
    )
  }
  
  return (
    <div style={{display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24}}>
      <div className="card">
        <h2>{t('checkout.title')}</h2>
        
        {renderStepIndicator()}
        
        {step === 1 && renderStep1()}
        {step === 2 && renderStep2()}
        {step === 3 && renderStep3()}
        {step === 4 && renderStep4()}
        
        {step < 4 && (
          <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 24}}>
            <button 
              className="button outline" 
              onClick={prevStep}
              disabled={step === 1}
            >
              Previous
            </button>
            
            {step < 3 ? (
              <button className="button" onClick={nextStep}>
                Next
              </button>
            ) : (
              <button 
                className="button" 
                onClick={submitOrder}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Processing...' : `Place Order (${formatTZS(total)})`}
              </button>
            )}
          </div>
        )}
      </div>
      
      {/* Order Summary */}
      <div className="card">
        <h3>Order Summary</h3>
        
        {items.map(item => (
          <div key={item.id} style={{display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border)'}}>
            <div>
              <div style={{fontWeight: 'bold', fontSize: 14}}>{item.title}</div>
              <div className="small-muted">Qty: {item.qty}</div>
            </div>
            <div style={{fontWeight: 'bold'}}>{formatTZS(item.price * item.qty)}</div>
          </div>
        ))}
        
        <div style={{marginTop: 16}}>
          <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 8}}>
            <span>Subtotal:</span>
            <span>{formatTZS(subtotal)}</span>
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 8}}>
            <span>Delivery:</span>
            <span>{deliveryFee === 0 ? 'FREE' : formatTZS(deliveryFee)}</span>
          </div>
          <hr style={{margin: '12px 0'}} />
          <div style={{display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: 18}}>
            <span>Total:</span>
            <span>{formatTZS(total)}</span>
          </div>
        </div>
        
        {subtotal > 100000 && (
          <div className="badge success" style={{marginTop: 12, width: '100%', textAlign: 'center'}}>
            🚚 Free delivery included!
          </div>
        )}
      </div>
    </div>
  )
}