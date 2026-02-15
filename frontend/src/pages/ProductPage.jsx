import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { fetchProductById } from '../services/api'
import { useCart } from '../state/cart'
import { formatTZS } from '../utils/format'
import { useI18n } from '../state/i18n'

export default function ProductPage(){
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const { dispatch } = useCart()
  const { t } = useI18n()

  useEffect(() => { fetchProductById(id).then(setProduct) }, [id])

  if(!product) return <div>Inapakia...</div>

  return (
    <div className="card" style={{display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 16}}>
      <div>
        {product.images?.length ? (
          <img src={product.images[0]} alt={product.title} style={{width: '100%', borderRadius: 8, border: '1px solid #eee'}} />
        ) : (
          <div style={{height: 280, background: '#fafafa', border: '1px solid #eee', borderRadius: 8}} />
        )}
      </div>
      <div>
        <h2>{product.title}</h2>
        <div className="small-muted" style={{marginBottom: 8}}>{product.brand} {product.category ? `• ${product.category}` : ''}</div>
        <div className="price" style={{marginBottom: 8}}>{formatTZS(product.price)}</div>
        <div style={{marginBottom: 12}}>
          <span style={{
            padding: '4px 8px',
            borderRadius: 6,
            background: product.stock > 0 ? '#e8f5e8' : '#ffeaa7',
            color: product.stock > 0 ? '#2d7d2d' : '#8a6d3b',
            fontSize: 12
          }}>
            {product.stock > 0 ? t('product.inStock') : t('product.outOfStock')}
          </span>
        </div>
        <div className="small-muted" style={{marginBottom: 12}}>{product.description}</div>
        <div style={{marginTop:12}}>
          <button className="button" onClick={() => dispatch({type:'add', item:product})} disabled={product.stock <= 0}>{t('product.addToCart')}</button>
        </div>
      </div>
    </div>
  )
}