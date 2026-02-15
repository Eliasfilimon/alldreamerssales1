import React, { useState } from 'react'
import { useOrder } from '../state/OrderState'
import { useAuth } from '../state/auth'
import { useI18n } from '../state/i18n'
import { formatTZS } from '../utils/format'

export default function OrdersPage(){
  const { getUserOrders } = useOrder()
  const { user } = useAuth()
  const { t } = useI18n()
  
  const orders = getUserOrders(user?.id || '').sort((a, b) => new Date(b.date) - new Date(a.date))

  const getStatusBadge = (status) => {
    const styles = {
      pending: { bg: '#fff7e5', color: '#8a6d3b', text: 'Pending' },
      confirmed: { bg: '#eef6ff', color: '#0b5cab', text: 'Confirmed' },
      shipped: { bg: '#f0f8f0', color: '#2d7d2d', text: 'Shipped' },
      delivered: { bg: '#e8f5e8', color: '#2d7d2d', text: 'Delivered' },
      cancelled: { bg: '#fee', color: '#d63031', text: 'Cancelled' }
    }
    const style = styles[status] || styles.pending
    return (
      <span style={{
        padding: '4px 8px',
        borderRadius: 4,
        fontSize: 12,
        background: style.bg,
        color: style.color
      }}>
        {style.text}
      </span>
    )
  }

  if(orders.length === 0){
    return (
      <div className="card">
        <h2>My Orders</h2>
        <p>You haven't placed any orders yet.</p>
        <a href="/">Start shopping</a>
      </div>
    )
  }

  return (
    <div>
      <h2>{t('orders.title')}</h2>
      
      {orders.length === 0 ? (
        <div className="card" style={{textAlign: 'center', padding: 40}}>
          <p>{t('orders.empty')}</p>
        </div>
      ) : (
        <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
        {orders.map(order => (
          <div key={order.id} className="card">
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 12}}>
              <div>
                <h4>Order #{order.id}</h4>
                <div className="small-muted">
                  Placed on {new Date(order.date).toLocaleDateString()}
                </div>
              </div>
              {getStatusBadge(order.status)}
            </div>
            
            <div style={{marginBottom: 12}}>
              <strong>Items:</strong>
              {order.items.map(item => (
                <div key={item.id} style={{display: 'flex', justifyContent: 'space-between', padding: '4px 0'}}>
                  <span>{item.title} × {item.qty}</span>
                  <span>{formatTZS(item.price * item.qty)}</span>
                </div>
              ))}
            </div>
            
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 12}}>
              <div>
                <strong>Delivery Address:</strong>
                <div className="small-muted">
                  {order.deliveryAddress.street}, {order.deliveryAddress.area}<br/>
                  {order.deliveryAddress.city}, {order.deliveryAddress.region}
                  {order.deliveryAddress.landmark && <><br/>Near: {order.deliveryAddress.landmark}</>}
                </div>
              </div>
              <div>
                <strong>Payment Method:</strong>
                <div className="small-muted">
                  {order.payment.method === 'mobile_money' && `Mobile Money (${order.payment.provider})`}
                  {order.payment.method === 'bank_transfer' && 'Bank Transfer'}
                  {order.payment.method === 'cash_on_delivery' && 'Cash on Delivery'}
                </div>
              </div>
            </div>
            
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border)', paddingTop: 12}}>
              <div>
                <strong>Total: {formatTZS(order.total)}</strong>
                {order.deliveryFee === 0 && <span className="badge success" style={{marginLeft: 8}}>Free Delivery</span>}
              </div>
              <div style={{display: 'flex', gap: 8}}>
                <button className="button outline" style={{fontSize: 12}}>Track Order</button>
                {order.status === 'pending' && (
                  <button className="button" style={{fontSize: 12, background: '#d63031'}}>Cancel</button>
                )}
              </div>
            </div>
          </div>
        ))}
        </div>
      )}
    </div>
  )
}