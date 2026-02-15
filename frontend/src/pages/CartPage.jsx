import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../state/cart'
import { useI18n } from '../state/i18n'

export default function CartPage(){
  const { items, dispatch } = useCart()
  const { t } = useI18n()
  const total = items.reduce((s,i) => s + i.price * i.qty, 0)

  return (
    <div>
      <h2>{t('cart.title')}</h2>
      {items.length === 0 ? <div>{t('cart.empty')}</div> : (
        <div>
          {items.map(i => (
            <div key={i.id} style={{display:'flex',justifyContent:'space-between',padding:8,alignItems:'center'}}>
              <div>
                <div style={{fontWeight:700}}>{i.title}</div>
                <div className="small-muted">Qty: {i.qty}</div>
              </div>
              <div style={{textAlign:'right'}}>
                <div>TZS { (i.price * i.qty).toLocaleString() }</div>
                <button className="button" style={{marginTop:8}} onClick={() => dispatch({type:'remove', id: i.id})}>{t('cart.remove')}</button>
              </div>
            </div>
          ))}

          <div style={{marginTop:12,fontWeight:700}}>{t('cart.total')}: TZS {total.toLocaleString()}</div>
          <div style={{marginTop:12}}>
            <Link to="/checkout">
              <button className="button">{t('cart.checkout')}</button>
            </Link>
            <button style={{marginLeft:8}} onClick={() => dispatch({type:'clear'})}>{t('cart.clear')}</button>
          </div>
        </div>
      )}
    </div>
  )
}
