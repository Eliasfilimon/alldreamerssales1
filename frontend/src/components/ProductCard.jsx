import React from 'react'
import { Link } from 'react-router-dom'
import { formatTZS } from '../utils/format'
import RatingStars from './RatingStars'
import { useI18n } from '../state/i18n'

export default function ProductCard({ product, onAdd }){
  const { t } = useI18n()
  return (
    <div className="card" style={{display:'flex',flexDirection:'column', height:'100%'}}>
      <div style={{position:'relative', marginBottom:'16px'}}>
        {product.images?.length ? (
          <img
            src={product.images[0]}
            alt={product.title}
            style={{
              width:'100%',
              height:'200px',
              objectFit:'cover',
              borderRadius:'8px',
              border:'1px solid var(--border-light)',
              transition:'var(--transition)'
            }}
            onError={(e) => {
              e.target.style.display = 'none'
              e.target.nextSibling.style.display = 'flex'
            }}
          />
        ) : null}
        <div
          style={{
            height:'200px',
            background:'linear-gradient(135deg, var(--border-light) 0%, var(--border) 100%)',
            border:'1px solid var(--border-light)',
            borderRadius:'8px',
            display: product.images?.length ? 'none' : 'flex',
            alignItems:'center',
            justifyContent:'center',
            color:'var(--muted)',
            fontSize:'14px'
          }}
        >
          No Image
        </div>
        <div style={{
          position:'absolute',
          top:'12px',
          right:'12px',
          zIndex:1
        }}>
          {product.stock > 0 ? (
            <span className="badge success">{t('product.inStock')}</span>
          ) : (
            <span className="badge error">{t('product.outOfStock')}</span>
          )}
        </div>
      </div>

      <div style={{flex:1, display:'flex', flexDirection:'column'}}>
        <h3 style={{
          margin:'0 0 8px 0',
          fontSize:'16px',
          fontWeight:'600',
          lineHeight:'1.4',
          color:'var(--text)',
          display:'-webkit-box',
          WebkitLineClamp:2,
          WebkitBoxOrient:'vertical',
          overflow:'hidden'
        }}>
          {product.title}
        </h3>

        <div className="small-muted" style={{marginBottom:'8px', fontSize:'13px'}}>
          {product.brand}{product.category ? ` • ${product.category}` : ''}
        </div>

        {product.rating ? (
          <div style={{marginBottom:'12px'}}>
            <RatingStars value={product.rating} count={product.reviewCount || 0} />
          </div>
        ) : null}

        <div className="price" style={{
          marginTop:'auto',
          marginBottom:'16px',
          fontSize:'18px',
          fontWeight:'700'
        }}>
          {formatTZS(product.price)}
        </div>

        <div style={{display:'flex',gap:'8px', marginTop:'auto'}}>
          <Link to={`/product/${product.id}`} style={{textDecoration:'none', flex:1}}>
            <button className="button ghost" style={{width:'100%', padding:'10px 16px'}}>
              {t('product.view')}
            </button>
          </Link>
          <button
            className="button"
            onClick={() => onAdd(product)}
            disabled={product.stock <= 0}
            style={{
              flex:1,
              opacity: product.stock > 0 ? 1 : 0.6,
              cursor: product.stock > 0 ? 'pointer' : 'not-allowed'
            }}
          >
            {t('product.addToCart')}
          </button>
        </div>
      </div>
    </div>
  )
}
