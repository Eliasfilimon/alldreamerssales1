import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../state/auth';

function storageKey(userId) {
  return `store_settings_${userId}`;
}

export default function SellerStoreHeader() {
  const { user } = useAuth();
  const [storeName, setStoreName] = useState(user?.name || 'My Store');
  const [description, setDescription] = useState('Welcome to my store');
  const [banner, setBanner] = useState('');

  useEffect(() => {
    if (!user) return;
    const saved = localStorage.getItem(storageKey(user.id));
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setStoreName(parsed.name || 'My Store');
        setDescription(parsed.description || 'Welcome to my store');
        setBanner(parsed.banner || '');
      } catch (e) {}
    }
  }, [user]);

  const save = (next) => {
    if (!user) return;
    const current = {
      name: next?.name ?? storeName,
      description: next?.description ?? description,
      banner: next?.banner ?? banner,
    };
    localStorage.setItem(storageKey(user.id), JSON.stringify(current));
    if (next?.name !== undefined) setStoreName(next.name);
    if (next?.description !== undefined) setDescription(next.description);
    if (next?.banner !== undefined) setBanner(next.banner);
  };

  const handleBanner = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      save({ banner: reader.result });
    };
    reader.readAsDataURL(file);
  };

  return (
    <section className="seller-store-header" style={{ maxWidth: 1200, margin: '0 auto', padding: 24 }}>
      <div className="store-header-content" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div className="store-banner-container" style={{ position: 'relative', borderRadius: 12, overflow: 'hidden', minHeight: 160, height: 'clamp(160px, 28vw, 260px)', backgroundColor: '#f5f5f7' }}>
          {banner ? (
            <img src={banner} alt="Store Banner" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#777', fontWeight: 500 }}>
              Add a banner image to personalize your store
            </div>
          )}
          <input
            type="file"
            accept="image/*"
            onChange={handleBanner}
            id="store-banner-upload"
            style={{ position: 'absolute', top: 16, right: 16, opacity: 0, width: 44, height: 44, cursor: 'pointer', zIndex: 10 }}
            aria-label="Upload store banner"
          />
          <label
            htmlFor="store-banner-upload"
            style={{ position: 'absolute', top: 16, right: 16, backgroundColor: 'rgba(0,0,0,0.6)', color: 'white', padding: 10, borderRadius: 8, cursor: 'pointer', zIndex: 9, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', userSelect: 'none' }}
            title="Change Banner"
          >
            📷 Upload
          </label>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 16 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <label htmlFor="store-name" style={{ fontWeight: 600, fontSize: 16 }}>Store Name</label>
            <input
              id="store-name"
              type="text"
              value={storeName}
              onChange={(e) => save({ name: e.target.value })}
              style={{ padding: 12, fontSize: 16, borderRadius: 8, border: '1px solid #d0d0d4', outline: 'none', width: '100%', boxSizing: 'border-box', backgroundColor: 'white' }}
              placeholder="My Store"
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <label htmlFor="store-description" style={{ fontWeight: 600, fontSize: 16 }}>Store Description</label>
            <textarea
              id="store-description"
              value={description}
              onChange={(e) => save({ description: e.target.value })}
              rows={4}
              style={{ padding: 12, fontSize: 16, borderRadius: 8, border: '1px solid #d0d0d4', outline: 'none', width: '100%', resize: 'vertical', boxSizing: 'border-box', backgroundColor: 'white' }}
              placeholder="Welcome to my store"
            aria-label="Store description"
            />
          </div>
        </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
          <div style={{ color: '#555', fontSize: 14 }}>Preview your storefront changes instantly.</div>
          <Link
            to="/"
            className="button"
            style={{ backgroundColor: '#0a84ff', color: 'white', padding: '10px 16px', borderRadius: 8, textDecoration: 'none', fontWeight: 600, transition: 'background-color 0.2s ease', cursor: 'pointer' }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#0066cc')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#0a84ff')}
          >
            Visit Store Home
          </Link>
        </div>
      </div>
    </section>
  );
}
