import React, { useState } from 'react';
import { useProduct } from '../state/ProductState';
import { useAuth } from '../state/auth';
import { useI18n } from '../state/i18n';
import { formatTZS } from '../utils/format';
import {
  FaBox,
  FaSearch,
  FaFilter,
  FaEdit,
  FaTrash,
  FaEye,
  FaCheckCircle,
  FaTimesCircle,
  FaExclamationTriangle,
  FaShoppingCart
} from 'react-icons/fa';

export default function AdminProductManagement() {
  const { products, updateProductStatus, deleteProduct } = useProduct();
  const { users } = useAuth();
  const { t } = useI18n();
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(product => {
    const matchesFilter = filter === 'all' || product.status === filter;
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getSellerName = (sellerId) => {
    const seller = users.find(u => u.id === sellerId);
    return seller ? seller.name : 'Unknown Seller';
  };

  const handleStatusChange = (productId, newStatus) => {
    updateProductStatus(productId, newStatus);
  };

  const handleDeleteProduct = (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      deleteProduct(productId);
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      active: { bg: '#e8f5e8', color: '#2d7d2d', text: 'Active' },
      inactive: { bg: '#fff7e5', color: '#8a6d3b', text: 'Inactive' },
      out_of_stock: { bg: '#fee', color: '#d63031', text: 'Out of Stock' },
      pending: { bg: '#eef6ff', color: '#0b5cab', text: 'Pending Review' }
    };
    const style = styles[status] || styles.pending;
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
    );
  };

  return (
    <div>
      <div className="section-header">
        <FaBox className="section-icon" />
        <h2>Product Management</h2>
      </div>

      <div className="filters-section" style={{ marginBottom: 24 }}>
        <div className="search-filter">
          <div className="search-input-wrapper">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          <div className="filter-wrapper">
            <FaFilter className="filter-icon" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Products</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="out_of_stock">Out of Stock</option>
              <option value="pending">Pending Review</option>
            </select>
          </div>
        </div>
      </div>

      <div className="card">
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #eee' }}>
                <th style={{ textAlign: 'left', padding: 12 }}>Product</th>
                <th style={{ textAlign: 'left', padding: 12 }}>Seller</th>
                <th style={{ textAlign: 'left', padding: 12 }}>Category</th>
                <th style={{ textAlign: 'left', padding: 12 }}>Price</th>
                <th style={{ textAlign: 'left', padding: 12 }}>Stock</th>
                <th style={{ textAlign: 'left', padding: 12 }}>Status</th>
                <th style={{ textAlign: 'left', padding: 12 }}>Sales</th>
                <th style={{ textAlign: 'left', padding: 12 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map(product => (
                <tr key={product.id} style={{ borderBottom: '1px solid #f5f5f5' }}>
                  <td style={{ padding: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <img 
                        src={product.images?.[0] || '/api/placeholder/60/60'} 
                        alt={product.title}
                        style={{ width: 50, height: 50, borderRadius: 4, objectFit: 'cover' }}
                      />
                      <div>
                        <div style={{ fontWeight: 'bold', marginBottom: 4 }}>{product.title}</div>
                        <div style={{ fontSize: 12, color: '#666' }}>{product.brand}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: 12 }}>{getSellerName(product.sellerId)}</td>
                  <td style={{ padding: 12 }}>
                    <span style={{ textTransform: 'capitalize' }}>
                      {product.category.replace('_', ' ')}
                    </span>
                  </td>
                  <td style={{ padding: 12, fontWeight: 'bold' }}>{formatTZS(product.price)}</td>
                  <td style={{ padding: 12 }}>
                    <span style={{ 
                      color: product.stock < 5 ? 'red' : product.stock < 10 ? 'orange' : 'green' 
                    }}>
                      {product.stock}
                    </span>
                  </td>
                  <td style={{ padding: 12 }}>{getStatusBadge(product.status)}</td>
                  <td style={{ padding: 12 }}>{product.sales || 0}</td>
                  <td style={{ padding: 12 }}>
                    <div className="action-buttons">
                      <select
                        value={product.status}
                        onChange={(e) => handleStatusChange(product.id, e.target.value)}
                        className="status-select"
                      >
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                        <option value="pending">Pending</option>
                      </select>
                      <button
                        className="action-btn view-btn"
                        title="View Product"
                      >
                        <FaEye />
                      </button>
                      <button
                        className="action-btn edit-btn"
                        title="Edit Product"
                      >
                        <FaEdit />
                      </button>
                      <button
                        className="action-btn delete-btn"
                        onClick={() => handleDeleteProduct(product.id)}
                        title="Delete Product"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredProducts.length === 0 && (
          <div style={{ textAlign: 'center', padding: 40, color: '#666' }}>
            No products found matching your criteria.
          </div>
        )}
      </div>

      <div style={{ marginTop: 20 }}>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
          <div className="card">
            <h4>Total Products</h4>
            <div style={{ fontSize: 24, fontWeight: 'bold', color: 'var(--accent)' }}>
              {products.length}
            </div>
          </div>
          <div className="card">
            <h4>Active Products</h4>
            <div style={{ fontSize: 24, fontWeight: 'bold', color: 'green' }}>
              {products.filter(p => p.status === 'active').length}
            </div>
          </div>
          <div className="card">
            <h4>Pending Review</h4>
            <div style={{ fontSize: 24, fontWeight: 'bold', color: 'orange' }}>
              {products.filter(p => p.status === 'pending').length}
            </div>
          </div>
          <div className="card">
            <h4>Out of Stock</h4>
            <div style={{ fontSize: 24, fontWeight: 'bold', color: 'red' }}>
              {products.filter(p => p.stock === 0).length}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}