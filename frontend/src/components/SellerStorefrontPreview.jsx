import React from 'react';
import { Link } from 'react-router-dom';

export default function SellerStorefrontPreview({ products = [], storeName = 'My Store', banner = '', description = '' }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {banner && (
        <div style={{ width: '100%', height: 160, overflow: 'hidden', borderRadius: 8 }}>
          <img src={banner} alt="store banner" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ margin: 0 }}>🏬 {storeName} — Storefront Preview</h2>
          {description && <p style={{ color: 'var(--text-secondary)', marginTop: 4 }}>{description}</p>}
        </div>
        <div>
          <Link to="/" className="button" style={{ textDecoration: 'none' }}>Visit Store Home</Link>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
        {products.length === 0 && (
          <div className="card" style={{ padding: 24, textAlign: 'center' }}>
            <p style={{ color: 'var(--text-secondary)' }}>You have no products yet. Add products to populate your storefront.</p>
          </div>
        )}

        {products.map(p => (
          <div key={p.id} className="card product-card" style={{ padding: 12 }}>
            <img src={p.images?.[0] || '/api/placeholder/400/400'} alt={p.title} style={{ width: '100%', height: 140, objectFit: 'cover', borderRadius: 8 }} />
            <div style={{ marginTop: 8 }}>
              <div style={{ fontWeight: 'bold' }}>{p.title}</div>
              <div className="small-muted">{p.brand} • {p.category}</div>
              <div style={{ marginTop: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontWeight: 'bold', color: 'var(--primary)' }}>TZS {p.price?.toLocaleString?.() ?? p.price}</div>
                <Link to={`/product/${p.id}`} className="action-btn view-btn">View</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
