import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../state/auth';
import { useProduct } from '../state/ProductState';
import { useOrder } from '../state/OrderState';
import { useI18n } from '../state/i18n';
import { formatTZS } from '../utils/format';

export default function SellerDashboard(){
  const { user } = useAuth();
  const { products, deleteProduct, updateProduct } = useProduct();
  const { orders } = useOrder();
  const { t } = useI18n();

  const [activeTab, setActiveTab] = useState('overview');
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const sellerProducts = useMemo(() => {
    return products.filter(p => (p.sellerId ?? user?.id) === user?.id);
  }, [products, user]);

  const totalProducts = sellerProducts.length;
  const activeProducts = sellerProducts.filter(p => p.stock > 0).length;
  const outOfStockProducts = sellerProducts.filter(p => p.stock === 0).length;
  const lowStockProducts = sellerProducts.filter(p => p.stock > 0 && p.stock <= 3).length;
  const avgRating = sellerProducts.length ? (sellerProducts.reduce((sum, p) => sum + (p.rating || 0), 0) / sellerProducts.length).toFixed(1) : 0;
  const totalReviews = sellerProducts.reduce((sum, p) => sum + (p.reviewCount || 0), 0);

  const sellerOrders = useMemo(() => {
    return orders.filter(o => o.items.some(it => {
      const prod = products.find(p => p.id === it.productId);
      return prod?.sellerId === user?.id;
    }));
  }, [orders, products, user]);

  const totalOrders = sellerOrders.length;
  const pendingOrders = sellerOrders.filter(o => o.status === 'pending' || o.status === 'processing').length;
  const totalRevenue = sellerOrders.reduce((sum, o) => {
    const sellerItems = o.items.filter(it => {
      const prod = products.find(p => p.id === it.productId);
      return prod?.sellerId === user?.id;
    });
    return sum + sellerItems.reduce((s, it) => s + (it.price * it.quantity), 0);
  }, 0);

  const filteredProducts = useMemo(() => {
    return sellerProducts.filter(p => {
      const matchesSearch = searchTerm.trim().length === 0 || p.title.toLowerCase().includes(searchTerm.toLowerCase());
      if(filterStatus === 'active') return matchesSearch && p.stock > 0;
      if(filterStatus === 'lowstock') return matchesSearch && p.stock > 0 && p.stock <= 3;
      if(filterStatus === 'outofstock') return matchesSearch && p.stock === 0;
      return matchesSearch;
    });
  }, [sellerProducts, searchTerm, filterStatus]);

  function handleDeleteProduct(id){
    deleteProduct(id);
  }
  function handleToggleProductStatus(product){
    updateProduct(product.id, { stock: product.stock > 0 ? 0 : 5 });
  }

  return (
    <div className="seller-container">
      <div className="seller-header">
        <div className="seller-title">
          <h1>{t('seller.dashboard.title') || 'Seller Dashboard'}</h1>
          <div className="small-muted">{t('seller.dashboard.welcome') || 'Welcome back'}, {user?.name}</div>
        </div>
        <div className="seller-cta">
          <Link to="/seller/products/new" style={{ textDecoration: 'none' }}>
            <button className="button">+ {t('seller.addNewProduct') || 'Add Product'}</button>
          </Link>
        </div>
      </div>

      <div className="tabs">
        {['overview','products','orders','analytics','settings'].map(tab => (
          <button key={tab} className={`tab-button ${activeTab===tab?'active':''}`} onClick={() => setActiveTab(tab)}>
            {t(`seller.tabs.${tab}`) || tab[0].toUpperCase()+tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div>
          <div className="grid" style={{ marginBottom: 20 }}>
            <div className="card admin-card">
              <div style={{ marginBottom: 8 }}>
                <h4>Total Products</h4>
              </div>
              <div style={{ fontSize: 28, fontWeight: 'bold', color: 'var(--accent)' }}>{totalProducts}</div>
              <div className="card-subtitle">{activeProducts} active • {outOfStockProducts} out of stock</div>
            </div>

            <div className="card admin-card">
              <div style={{ marginBottom: 8 }}>
                <h4>Total Orders</h4>
              </div>
              <div style={{ fontSize: 28, fontWeight: 'bold', color: 'var(--accent)' }}>{totalOrders}</div>
              <div className="card-subtitle">{pendingOrders} pending</div>
            </div>

            <div className="card admin-card">
              <div style={{ marginBottom: 8 }}>
                <h4>Total Revenue</h4>
              </div>
              <div style={{ fontSize: 28, fontWeight: 'bold', color: 'var(--success)' }}>{formatTZS(totalRevenue)}</div>
              <div className="card-subtitle">Avg {formatTZS(totalOrders > 0 ? totalRevenue / totalOrders : 0)}/order</div>
            </div>

            <div className="card admin-card">
              <div style={{ marginBottom: 8 }}>
                <h4>Average Rating</h4>
              </div>
              <div style={{ fontSize: 28, fontWeight: 'bold', color: 'var(--accent)' }}>⭐ {avgRating}</div>
              <div className="card-subtitle">{totalReviews} reviews</div>
            </div>
          </div>

          {pendingOrders > 0 && (
            <div className="card alert-card info" style={{ marginBottom: 20 }}>
              <div className="alert-header">
                <h4>{pendingOrders} pending order(s)</h4>
              </div>
              <p>Some orders need your attention.</p>
              <button className="button" onClick={() => setActiveTab('orders')} style={{ marginTop: 8 }}>View Orders</button>
            </div>
          )}

          {(lowStockProducts > 0 || outOfStockProducts > 0) && (
            <div className="card alert-card warning" style={{ marginBottom: 20 }}>
              <div className="alert-header">
                <h4>Stock Alerts</h4>
              </div>
              <p>{lowStockProducts} low stock • {outOfStockProducts} out of stock</p>
              <button className="button" onClick={() => { setFilterStatus('lowstock'); setActiveTab('products'); }} style={{ marginTop: 8 }}>Manage Products</button>
            </div>
          )}

        </div>
      )}

      {/* Products Tab */}
      {activeTab === 'products' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: 12 }}>
            <h2>{t('seller.products.title') || 'My Products'}</h2>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <input
                type="text"
                placeholder={t('seller.products.searchPlaceholder') || 'Search products...'}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
              <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="filter-select">
                <option value="all">{t('seller.products.allStatus') || 'All Products'}</option>
                <option value="active">{t('seller.products.active') || 'Active'}</option>
                <option value="lowstock">{t('seller.products.lowStock') || 'Low Stock'}</option>
                <option value="outofstock">{t('seller.products.outOfStock') || 'Out of Stock'}</option>
              </select>
              <Link to="/seller/products/new" style={{ textDecoration: 'none' }}>
                <button className="button">+ {t('seller.addNewProduct') || 'Add New'}</button>
              </Link>
            </div>
          </div>

          <div className="card products-card">
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <th style={{ textAlign: 'left', padding: 8 }}>Image</th>
                  <th style={{ textAlign: 'left', padding: 8 }}>Title</th>
                  <th style={{ textAlign: 'left', padding: 8 }}>Price</th>
                  <th style={{ textAlign: 'left', padding: 8 }}>Stock</th>
                  <th style={{ textAlign: 'left', padding: 8 }}>Rating</th>
                  <th style={{ textAlign: 'left', padding: 8 }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map(product => (
                  <tr key={product.id} style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: 8 }}><img className="product-thumb" src={(product.images && product.images.length>0) ? product.images[0] : '/api/placeholder/400/400'} alt={product.title} /></td>
                    <td style={{ padding: 8 }}>{product.title}<div className="small-muted">{product.brand} • {product.category}</div></td>
                    <td style={{ padding: 8 }}>{formatTZS(product.price)}</td>
                    <td style={{ padding: 8 }}>{product.stock}</td>
                    <td style={{ padding: 8 }}>⭐ {product.rating.toFixed(1)} ({product.reviewCount})</td>
                    <td style={{ padding: 8 }}>
                      <div className="action-buttons">
                        <Link to={`/product/${product.id}`}><button className="action-btn view-btn">View</button></Link>
                        <Link to={`/seller/products/${product.id}/edit`}><button className="action-btn edit-btn">Edit</button></Link>
                        <button className="action-btn" onClick={() => handleToggleProductStatus(product)} title="Toggle stock" style={{ color: 'white' }}>{product.stock > 0 ? 'Disable' : 'Enable'}</button>
                        <button className="action-btn delete-btn" onClick={() => handleDeleteProduct(product.id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Bulk Upload Tab */}
      {activeTab === 'bulk' && (
        <div>
          <SellerBulkUpload />
        </div>
      )}

      {/* Storefront Preview Tab */}
      {activeTab === 'storefront' && (
        <div>
          <SellerStorefrontPreview products={sellerProducts} storeName={user?.name || 'My Store'} />
        </div>
      )}

      {/* Orders Tab */}
      {activeTab === 'orders' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <h2>{t('seller.orders.title') || 'My Orders'}</h2>

          {sellerOrders.length === 0 ? (
            <div style={{ background: 'var(--card-bg)', padding: '3rem', borderRadius: '12px', textAlign: 'center' }}>
              <span style={{ fontSize: '4rem' }}>🛒</span>
              <p style={{ color: 'var(--text-secondary)', marginTop: '1rem' }}>
                {t('seller.orders.empty') || 'No orders for your products yet'}
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {sellerOrders.slice().reverse().map(order => {
                const sellerItems = order.items.filter(item => {
                  const product = products.find(p => p.id === item.productId);
                  return product?.sellerId === user?.id;
                });
                const orderTotal = sellerItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

                return (
                  <div key={order.id} style={{ 
                    background: 'var(--card-bg)', 
                    padding: '1.5rem', 
                    borderRadius: '12px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem', flexWrap: 'wrap', gap: '1rem' }}>
                      <div>
                        <h3>{t('orders.orderNumber') || 'Order'} #{order.id}</h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                          {formatDate(order.createdAt)}
                        </p>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>
                          {formatTZS(orderTotal)}
                        </div>
                        <span style={{
                          padding: '0.5rem 1rem',
                          borderRadius: '12px',
                          fontSize: '0.875rem',
                          background: order.status === 'delivered' ? '#d4edda' : order.status === 'processing' ? '#fff3cd' : '#cce5ff',
                          color: order.status === 'delivered' ? '#155724' : order.status === 'processing' ? '#856404' : '#004085',
                          display: 'inline-block',
                          marginTop: '0.5rem'
                        }}>
                          {order.status}
                        </span>
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
                      <div>
                        <h4 style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                          {t('checkout.customerDetails') || 'Customer'}
                        </h4>
                        <p style={{ fontWeight: 'bold' }}>{order.customerName}</p>
                        <p style={{ fontSize: '0.875rem' }}>{order.customerPhone}</p>
                      </div>

                      <div>
                        <h4 style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                          {t('checkout.deliveryAddress') || 'Delivery Address'}
                        </h4>
                        <p>{order.deliveryAddress?.address}</p>
                        <p style={{ fontSize: '0.875rem' }}>
                          {order.deliveryAddress?.city}, {order.deliveryAddress?.region}
                        </p>
                      </div>
                    </div>

                    <div>
                      <h4 style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                        {t('seller.orders.yourItems') || 'Your Items'} ({sellerItems.length})
                      </h4>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {sellerItems.map(item => {
                          const product = products.find(p => p.id === item.productId);
                          return (
                            <div key={item.productId} style={{ 
                              display: 'flex',
                              gap: '1rem',
                              alignItems: 'center',
                              padding: '0.75rem',
                              background: 'var(--bg)',
                              borderRadius: '8px'
                            }}>
                              {product && (
                                <img 
                                  src={product.images[0]} 
                                  alt={product.title}
                                  style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }}
                                />
                              )}
                              <div style={{ flex: 1 }}>
                                <div style={{ fontWeight: 'bold' }}>{product?.title || 'Unknown Product'}</div>
                                <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                                  {t('seller.orders.quantity') || 'Qty'}: {item.qty} × {formatTZS(item.price)}
                                </div>
                              </div>
                              <div style={{ fontWeight: 'bold', color: 'var(--primary)' }}>
                                {formatTZS(item.price * item.qty)}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Analytics Tab */}
      {activeTab === 'analytics' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <h2>{t('seller.analytics.title') || 'Analytics & Insights'}</h2>

          {/* Sales Overview (modern cards with icons) */}
          <div className="card" style={{ padding: '2rem' }}>
            <div className="metrics-grid">
              <div className="metric-card" style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)' }}>
                <div className="metric-title">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path d="M5 12l4 4 10-10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <div className="small-muted">{t('seller.analytics.totalRevenue') || 'Total Revenue'}</div>
                </div>
                <div className="metric-value">{formatTZS(totalRevenue)}</div>
              </div>
              <div className="metric-card" style={{ background: 'linear-gradient(135deg, #be185d 0%, #f43f5e 100%)' }}>
                <div className="metric-title">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path d="M3 3h18v4H3V3zm0 7h18v11H3V10z" fill="white"/>
                  </svg>
                  <div className="small-muted">{t('seller.analytics.totalOrders') || 'Total Orders'}</div>
                </div>
                <div className="metric-value">{totalOrders}</div>
              </div>
              <div className="metric-card" style={{ background: 'linear-gradient(135deg, #0ea5e9 0%, #22d3ee 100%)' }}>
                <div className="metric-title">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path d="M12 1v22M1 12h22" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  <div className="small-muted">{t('seller.analytics.avgOrderValue') || 'Avg Order Value'}</div>
                </div>
                <div className="metric-value">{formatTZS(totalOrders > 0 ? totalRevenue / totalOrders : 0)}</div>
              </div>
              <div className="metric-card" style={{ background: 'linear-gradient(135deg, #16a34a 0%, #22c55e 100%)' }}>
                <div className="metric-title">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path d="M3 17l6-6 4 4 8-8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <div className="small-muted">{t('seller.analytics.conversionRate') || 'Conversion Rate'}</div>
                </div>
                <div className="metric-value">{totalProducts > 0 ? Math.round((totalOrders / totalProducts) * 100) : 0}%</div>
              </div>
            </div>
          </div>

          {/* Product Performance (clean metrics) */}
          <div className="card" style={{ padding: '2rem' }}>
            <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: 10 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M21 16V8a2 2 0 0 0-1.106-1.79l-7-3.5a2 2 0 0 0-1.788 0l-7 3.5A2 2 0 0 0 3 8v8a2 2 0 0 0 1.106 1.79l7 3.5a2 2 0 0 0 1.788 0l7-3.5A2 2 0 0 0 21 16Z" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
              {t('seller.analytics.productPerformance') || 'Product Performance'}
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
              <div className="card flat">
                <div className="small-muted">{t('seller.analytics.totalProducts') || 'Total Products'}</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{totalProducts}</div>
                <div className="small-muted">{activeProducts} active • {outOfStockProducts} out</div>
              </div>
              <div className="card flat">
                <div className="small-muted">{t('seller.analytics.avgProductPrice') || 'Avg Product Price'}</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{formatTZS(totalProducts > 0 ? sellerProducts.reduce((sum, p) => sum + p.price, 0) / totalProducts : 0)}</div>
              </div>
              <div className="card flat">
                <div className="small-muted">{t('seller.analytics.totalStockValue') || 'Total Stock Value'}</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{formatTZS(sellerProducts.reduce((sum, p) => sum + (p.price * p.stock), 0))}</div>
              </div>
              <div className="card flat">
                <div className="small-muted">{t('seller.analytics.avgRating') || 'Avg Rating'}</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>⭐ {avgRating}</div>
                <div className="small-muted">{totalReviews} reviews</div>
              </div>
            </div>
          </div>

          {/* Category Breakdown (progress bars) */}
          <div className="card" style={{ padding: '2rem' }}>
            <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: 10 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M12 3v18M3 12h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              {t('seller.analytics.categoryBreakdown') || 'Category Breakdown'}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {Object.entries(
                sellerProducts.reduce((acc, product) => {
                  acc[product.category] = (acc[product.category] || 0) + 1;
                  return acc;
                }, {})
              ).map(([category, count]) => {
                const percentage = totalProducts ? (count / totalProducts) * 100 : 0;
                return (
                  <div key={category}>
                    <div className="progress-row">
                      <span style={{ fontWeight: 600 }}>{category}</span>
                      <span className="small-muted">{count} ({percentage.toFixed(1)}%)</span>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill" style={{ width: `${percentage}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Stock Status (responsive tiles) */}
          <div className="card" style={{ padding: '2rem' }}>
            <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: 10 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M4 16l4-4 3 3 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              {t('seller.analytics.stockStatus') || 'Stock Status'}
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
              <div className="card" style={{ background: '#dcfce7' }}>
                <div style={{ fontSize: '1.25rem' }}>✅</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#166534' }}>{activeProducts}</div>
                <div className="small-muted">{t('seller.analytics.inStock') || 'In Stock'}</div>
              </div>
              <div className="card" style={{ background: '#fef3c7' }}>
                <div style={{ fontSize: '1.25rem' }}>⚠️</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#92400e' }}>{lowStockProducts}</div>
                <div className="small-muted">{t('seller.analytics.lowStock') || 'Low Stock'}</div>
              </div>
              <div className="card" style={{ background: '#fee2e2' }}>
                <div style={{ fontSize: '1.25rem' }}>🚫</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#991b1b' }}>{outOfStockProducts}</div>
                <div className="small-muted">{t('seller.analytics.outOfStock') || 'Out of Stock'}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Settings Tab */}
      {activeTab === 'settings' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <h2>{t('seller.settings.title') || 'Settings'}</h2>

          <div style={{ background: 'var(--card-bg)', padding: '2rem', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>
              👤 {t('seller.settings.profile') || 'Profile Information'}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <strong>{t('seller.settings.name') || 'Name'}:</strong>
                <p style={{ marginTop: '0.25rem' }}>{user?.name}</p>
              </div>
              <div>
                <strong>{t('seller.settings.email') || 'Email'}:</strong>
                <p style={{ marginTop: '0.25rem' }}>{user?.email}</p>
              </div>
              <div>
                <strong>{t('seller.settings.role') || 'Role'}:</strong>
                <p style={{ marginTop: '0.25rem', textTransform: 'capitalize' }}>{user?.role}</p>
              </div>
            </div>
          </div>

          <div style={{ background: 'var(--card-bg)', padding: '2rem', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>
              📊 {t('seller.settings.statistics') || 'Your Statistics'}
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              <div style={{ padding: '1rem', background: 'var(--bg)', borderRadius: '8px' }}>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                  {t('seller.settings.totalProducts') || 'Total Products'}
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)', marginTop: '0.5rem' }}>
                  {totalProducts}
                </div>
              </div>
              <div style={{ padding: '1rem', background: 'var(--bg)', borderRadius: '8px' }}>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                  {t('seller.settings.totalRevenue') || 'Total Revenue'}
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)', marginTop: '0.5rem' }}>
                  {formatTZS(totalRevenue)}
                </div>
              </div>
              <div style={{ padding: '1rem', background: 'var(--bg)', borderRadius: '8px' }}>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                  {t('seller.settings.avgRating') || 'Average Rating'}
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)', marginTop: '0.5rem' }}>
                  ⭐ {avgRating}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}