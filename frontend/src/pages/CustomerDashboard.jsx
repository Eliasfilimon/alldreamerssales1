import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../state/auth'
import { useCart } from '../state/cart'

export default function CustomerDashboard(){
  const { user } = useAuth()
  const { items } = useCart()
  
  return (
    <div>
      <h2>Karibu, {user.name}!</h2>
      <p className="small-muted">Hii ni dashboard yako ya mteja</p>
      
      <div className="grid">
        <div className="card">
          <h3>Kikapu changu</h3>
          <p>{items.length} bidhaa kikapuni</p>
          <Link to="/cart"><button className="button">Tazama Kikapu</button></Link>
        </div>
        
        <div className="card">
          <h3>Maagizo yangu</h3>
          <p>Bado hakuna maagizo</p>
          <Link to="/orders"><button className="button">Tazama Maagizo</button></Link>
        </div>
        
        <div className="card">
          <h3>Profaili yangu</h3>
          <p>{user.email}</p>
          <p>{user.phone}</p>
          <button className="button" disabled>Hariri Profaili</button>
        </div>
        
        {user.status !== 'pending_seller' && (
          <div className="card" style={{background: '#f0f8f0'}}>
            <h3>🏪 Kuwa Muuzaji</h3>
            <p>Je, una bidhaa za kuuza? Jiunge na wauzaji wetu!</p>
            <p className="small-muted">
              Uza electronics, power tools na bidhaa zingine kwa wateja wa Tanzania.
            </p>
            <Link to="/apply-seller">
              <button className="button">Omba Kuwa Muuzaji</button>
            </Link>
          </div>
        )}
        
        {user.status === 'pending_seller' && (
          <div className="card" style={{background: '#fff8e1'}}>
            <h3>⏳ Ombi lako</h3>
            <p>Ombi lako la kuwa muuzaji linakagua na msimamizi.</p>
            <p className="small-muted">
              Utapokea barua pepe baada ya kukaguliwa.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}