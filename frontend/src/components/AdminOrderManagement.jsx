import React, { useState } from 'react';
import { useOrder } from '../state/OrderState';
import { useAuth } from '../state/auth';
import { useProduct } from '../state/ProductState';
import { formatTZS } from '../utils/format';
import {
  FaShoppingCart,
  FaFilter,
  FaSearch,
  FaEye,
  FaCheckCircle,
  FaTimesCircle,
  FaTruck,
  FaBoxOpen,
  FaClock,
  FaExclamationTriangle
} from 'react-icons/fa';

export default function AdminOrderManagement() {
  const { orders, updateOrderStatus } = useOrder();
  const { users } = useAuth();
  const { products } = useProduct();
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredOrders = orders.filter(order => {
    const matchesFilter = filter === 'all' || order.status === filter;
    const matchesSearch = searchTerm === '' ||
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (order.customerInfo?.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (order.customerInfo?.email || '').toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getCustomerName = (userId) => {
    const customer = users.find(u => u.id === userId);
    return customer ? customer.name : 'Unknown Customer';
  };

  const handleStatusUpdate = (orderId, newStatus) => {
    updateOrderStatus(orderId, newStatus);
  };

  const getStatusBadge = (status) => {
    const styles = {
      pending: { bg: '#fff7e5', color: '#8a6d3b', text: 'Pending' },
      confirmed: { bg: '#eef6ff', color: '#0b5cab', text: 'Confirmed' },
      processing: { bg: '#f0f8f0', color: '#2d7d2d', text: 'Processing' },
      shipped: { bg: '#e8f5e8', color: '#2d7d2d', text: 'Shipped' },
      delivered: { bg: '#e8f5e8', color: '#2d7d2d', text: 'Delivered' },
      cancelled: { bg: '#fee', color: '#d63031', text: 'Cancelled' }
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

  const getTotalRevenue = () => {
    return orders
      .filter(order => order.status === 'delivered')
      .reduce((total, order) => total + order.total, 0);
  };

  const getOrdersByStatus = (status) => {
    return orders.filter(order => order.status === status).length;
  };

  return (
    <div>
      <div className="section-header">
        <FaShoppingCart className="section-icon" />
        <h2>Order Management</h2>
      </div>

      <div className="filters-section" style={{ marginBottom: 24 }}>
        <div className="search-filter">
          <div className="search-input-wrapper">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search orders by ID..."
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
              <option value="all">All Orders</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', marginBottom: 20 }}>
        <div className="card">
          <h4>Total Orders</h4>
          <div style={{ fontSize: 24, fontWeight: 'bold', color: 'var(--accent)' }}>
            {orders.length}
          </div>
        </div>
        <div className="card">
          <h4>Total Revenue</h4>
          <div style={{ fontSize: 20, fontWeight: 'bold', color: 'green' }}>
            {formatTZS(getTotalRevenue())}
          </div>
        </div>
        <div className="card">
          <h4>Pending Orders</h4>
          <div style={{ fontSize: 24, fontWeight: 'bold', color: 'orange' }}>
            {getOrdersByStatus('pending')}
          </div>
        </div>
        <div className="card">
          <h4>Delivered Orders</h4>
          <div style={{ fontSize: 24, fontWeight: 'bold', color: 'green' }}>
            {getOrdersByStatus('delivered')}
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="card">
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #eee' }}>
                <th style={{ textAlign: 'left', padding: 12 }}>Order ID</th>
                <th style={{ textAlign: 'left', padding: 12 }}>Customer</th>
                <th style={{ textAlign: 'left', padding: 12 }}>Date</th>
                <th style={{ textAlign: 'left', padding: 12 }}>Items</th>
                <th style={{ textAlign: 'left', padding: 12 }}>Total</th>
                <th style={{ textAlign: 'left', padding: 12 }}>Status</th>
                <th style={{ textAlign: 'left', padding: 12 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map(order => (
                <tr key={order.id} style={{ borderBottom: '1px solid #f5f5f5' }}>
                  <td style={{ padding: 12 }}>
                    <span style={{ fontFamily: 'monospace', fontSize: 14 }}>
                      #{order.id.slice(-8)}
                    </span>
                  </td>
                  <td style={{ padding: 12 }}>
                    <div>
                      <div style={{ fontWeight: 'bold' }}>
                        {order.customerInfo?.name || getCustomerName(order.customerInfo?.userId)}
                      </div>
                      <div style={{ fontSize: 12, color: '#666' }}>
                        {order.customerInfo?.email}
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: 12 }}>
                    {new Date(order.date).toLocaleDateString()}
                  </td>
                  <td style={{ padding: 12 }}>
                    <div style={{ maxWidth: 200 }}>
                      {order.items.slice(0, 2).map(item => (
                        <div key={item.id} style={{ fontSize: 12, marginBottom: 2 }}>
                          {item.title} × {item.qty}
                        </div>
                      ))}
                      {order.items.length > 2 && (
                        <div style={{ fontSize: 12, color: '#666' }}>
                          +{order.items.length - 2} more items
                        </div>
                      )}
                    </div>
                  </td>
                  <td style={{ padding: 12, fontWeight: 'bold' }}>
                    {formatTZS(order.total)}
                  </td>
                  <td style={{ padding: 12 }}>
                    {getStatusBadge(order.status)}
                  </td>
                  <td style={{ padding: 12 }}>
                    <div className="action-buttons">
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusUpdate(order.id, e.target.value)}
                        className="status-select"
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                      <button
                        className="action-btn view-btn"
                        title="View Order Details"
                      >
                        <FaEye />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredOrders.length === 0 && (
          <div style={{ textAlign: 'center', padding: 40, color: '#666' }}>
            No orders found for the selected filter.
          </div>
        )}
      </div>
    </div>
  );
}