import React, { useState } from 'react'
import { useAuth } from '../state/auth'
import { useProduct } from '../state/ProductState'
import { useOrder } from '../state/OrderState'
import { useI18n } from '../state/i18n'
import { formatTZS } from '../utils/format'
import AdminProductManagement from '../components/AdminProductManagement'
import AdminOrderManagement from '../components/AdminOrderManagement'
import AdminTransactions from '../components/AdminTransactions'
import {
  FaUsers,
  FaBox,
  FaShoppingCart,
  FaDollarSign,
  FaUserCheck,
  FaUserTimes,
  FaClipboardList,
  FaChartBar,
  FaDownload,
  FaExclamationTriangle,
  FaTruck
} from 'react-icons/fa'

export default function AdminDashboard(){
  const { user, users, sellerApplications, approveSellerApplication, rejectSellerApplication } = useAuth()
  const { products } = useProduct()
  const { orders } = useOrder()
  const { t } = useI18n()
  const [activeTab, setActiveTab] = useState('overview')

  const tabs = [
    { key: 'overview', label: 'Overview' },
    { key: 'applications', label: 'Seller Applications' },
    { key: 'transactions', label: 'Transactions' },
    { key: 'users', label: 'Users' },
    { key: 'products', label: 'Products' },
    { key: 'orders', label: 'Orders' },
    { key: 'reports', label: 'Reports' }
  ]

  function renderOverview(){
    const totalUsers = users.length
    const customers = users.filter(u => u.role === 'customer').length
    const sellers = users.filter(u => u.role === 'seller').length
    const pendingApps = sellerApplications.filter(app => app.status === 'pending').length
    const totalProducts = products.length
    const activeProducts = products.filter(p => p.status === 'active').length
    const totalOrders = orders.length
    const pendingOrders = orders.filter(o => o.status === 'pending').length
    const totalRevenue = orders
      .filter(order => order.status === 'delivered')
      .reduce((total, order) => total + order.total, 0)

    return (
      <div>
        <div className="grid" style={{ marginBottom: 20 }}>
          <div className="card admin-card">
            <div className="card-header">
              <FaUsers className="card-icon" />
              <h3>Total Users</h3>
            </div>
            <div className="card-value">{totalUsers}</div>
            <div className="card-subtitle">
              {customers} customers, {sellers} sellers
            </div>
          </div>
          <div className="card admin-card">
            <div className="card-header">
              <FaBox className="card-icon" />
              <h3>Products</h3>
            </div>
            <div className="card-value">{totalProducts}</div>
            <div className="card-subtitle">
              {activeProducts} active
            </div>
          </div>
          <div className="card admin-card">
            <div className="card-header">
              <FaShoppingCart className="card-icon" />
              <h3>Orders</h3>
            </div>
            <div className="card-value">{totalOrders}</div>
            <div className="card-subtitle" style={{color: pendingOrders > 0 ? 'var(--warning)' : 'var(--muted)'}}>
              {pendingOrders} pending
            </div>
          </div>
          <div className="card admin-card">
            <div className="card-header">
              <FaDollarSign className="card-icon" />
              <h3>Revenue</h3>
            </div>
            <div className="card-value revenue">{formatTZS(totalRevenue)}</div>
            <div className="card-subtitle">Total delivered orders</div>
          </div>
        </div>

        {pendingApps > 0 && (
          <div className="card alert-card warning" style={{ marginBottom: 20 }}>
            <div className="alert-header">
              <FaExclamationTriangle className="alert-icon" />
              <h4>Attention Required</h4>
            </div>
            <p>You have {pendingApps} pending seller application(s) that need review.</p>
            <button
              className="button"
              onClick={() => setActiveTab('applications')}
              style={{ marginTop: 8 }}
            >
              Review Applications
            </button>
          </div>
        )}

        {pendingOrders > 0 && (
          <div className="card alert-card info" style={{ marginBottom: 20 }}>
            <div className="alert-header">
              <FaTruck className="alert-icon" />
              <h4>New Orders</h4>
            </div>
            <p>You have {pendingOrders} new order(s) that need processing.</p>
            <button
              className="button"
              onClick={() => setActiveTab('orders')}
              style={{ marginTop: 8 }}
            >
              View Orders
            </button>
          </div>
        )}
      </div>
    )
  }

  function renderApplications(){
    const pendingApps = sellerApplications.filter(app => app.status === 'pending')

    return (
      <div>
        <div className="section-header">
          <FaUserCheck className="section-icon" />
          <h3>Seller Applications</h3>
        </div>

        {pendingApps.length === 0 ? (
          <div className="card empty-state">
            <FaClipboardList className="empty-icon" />
            <p>No pending applications at the moment.</p>
          </div>
        ) : (
          <div className="applications-list">
            {pendingApps.map(app => {
              const applicant = users.find(u => u.id === app.userId)
              return (
                <div key={app.id} className="card application-card">
                  <div className="application-content">
                    <div className="application-info">
                      <h4 className="applicant-name">{applicant?.name || 'Unknown User'}</h4>
                      <div className="application-details">
                        <div className="detail-row">
                          <strong>Business:</strong> {app.businessName}
                        </div>
                        <div className="detail-row">
                          <strong>Type:</strong> {app.businessType}
                        </div>
                        <div className="detail-row">
                          <strong>Experience:</strong> {app.experience}
                        </div>
                        <div className="detail-row">
                          <strong>Categories:</strong> {app.productCategories?.join(', ')}
                        </div>
                        <div className="detail-row">
                          <strong>Delivery Areas:</strong> {app.deliveryAreas?.join(', ')}
                        </div>
                        <div className="detail-row">
                          <strong>Reason:</strong> {app.reason}
                        </div>
                        <div className="application-date">
                          Applied: {new Date(app.applicationDate).toLocaleDateString()}
                        </div>
                      </div>
                    </div>

                    <div className="application-actions">
                      <button
                        className="button success"
                        onClick={() => approveSellerApplication(app.id)}
                      >
                        <FaUserCheck style={{marginRight: 8}} />
                        Approve
                      </button>
                      <button
                        className="button danger"
                        onClick={() => rejectSellerApplication(app.id)}
                      >
                        <FaUserTimes style={{marginRight: 8}} />
                        Reject
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    )
  }

  function renderUsers(){
    return (
      <div>
        <h3>User Management</h3>
        <div className="card">
          <table style={{width: '100%', borderCollapse: 'collapse'}}>
            <thead>
              <tr style={{borderBottom: '1px solid #eee'}}>
                <th style={{textAlign: 'left', padding: 8}}>Name</th>
                <th style={{textAlign: 'left', padding: 8}}>Email</th>
                <th style={{textAlign: 'left', padding: 8}}>Role</th>
                <th style={{textAlign: 'left', padding: 8}}>Status</th>
                <th style={{textAlign: 'left', padding: 8}}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id} style={{borderBottom: '1px solid #f5f5f5'}}>
                  <td style={{padding: 8}}>{u.name}</td>
                  <td style={{padding: 8}}>{u.email}</td>
                  <td style={{padding: 8}}>
                    <span style={{
                      padding: '2px 6px',
                      borderRadius: 4,
                      fontSize: 12,
                      background: u.role === 'admin' ? '#ff6b6b' : u.role === 'seller' ? '#4ecdc4' : '#a8e6cf',
                      color: 'white'
                    }}>
                      {u.role === 'admin' ? 'Admin' : u.role === 'seller' ? 'Seller' : 'Customer'}
                    </span>
                  </td>
                  <td style={{padding: 8}}>
                    <span style={{
                      padding: '2px 6px',
                      borderRadius: 4,
                      fontSize: 12,
                      background: u.status === 'active' ? '#e8f5e8' : '#ffeaa7',
                      color: u.status === 'active' ? '#2d7d2d' : '#d63031'
                    }}>
                      {u.status === 'pending_seller' ? 'Pending Seller' : u.status}
                    </span>
                  </td>
                  <td style={{padding: 8}}>
                    <button className="button" style={{fontSize: 12}}>Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    )
  }

  function renderProducts(){
    return <AdminProductManagement />
  }

  function renderOrders(){
    return <AdminOrderManagement />
  }

  function renderReports(){
    const totalRevenue = orders
      .filter(order => order.status === 'delivered')
      .reduce((total, order) => total + order.total, 0)
    const monthlyRevenue = orders
      .filter(order => {
        const orderDate = new Date(order.date)
        const now = new Date()
        return orderDate.getMonth() === now.getMonth() && orderDate.getFullYear() === now.getFullYear()
      })
      .reduce((total, order) => total + order.total, 0)

    // Calculate category sales
    const categorySales = {}
    orders.forEach(order => {
      if (order.status === 'delivered') {
        order.items.forEach(item => {
          const category = item.category || 'uncategorized'
          categorySales[category] = (categorySales[category] || 0) + (item.price * item.qty)
        })
      }
    })

    const topCategory = Object.entries(categorySales).sort(([,a], [,b]) => b - a)[0]

    // Generate CSV for category report
    const generateCategoryReport = () => {
      const headers = ['Category', 'Revenue', 'Percentage']
      const total = Object.values(categorySales).reduce((sum, val) => sum + val, 0)
      const rows = Object.entries(categorySales).map(([category, revenue]) => [
        category,
        formatTZS(revenue),
        `${((revenue / total) * 100).toFixed(1)}%`
      ])

      const csvContent = [headers, ...rows]
        .map(row => row.map(cell => `"${cell}"`).join(','))
        .join('\n')

      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
      const filename = `category-report-${new Date().toISOString().split('T')[0]}.csv`
      // Using browser download API instead of file-saver
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = filename
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    }

    return (
      <div>
        <div className="section-header">
          <FaChartBar className="section-icon" />
          <h3>Business Reports</h3>
        </div>

        <div className="reports-controls" style={{ marginBottom: 20 }}>
          <button className="button" onClick={generateCategoryReport}>
            <FaDownload style={{ marginRight: 8 }} />
            Download Category Report
          </button>
        </div>

        <div className="grid">
          <div className="card admin-card">
            <div className="card-header">
              <FaDollarSign className="card-icon" />
              <h4>Monthly Revenue</h4>
            </div>
            <div className="card-value">{formatTZS(monthlyRevenue)}</div>
            <div className="card-subtitle">Current month</div>
          </div>
          <div className="card admin-card">
            <div className="card-header">
              <FaBox className="card-icon" />
              <h4>Top Category</h4>
            </div>
            <div className="card-value">
              {topCategory ? topCategory[0].replace('_', ' ') : 'N/A'}
            </div>
            <div className="card-subtitle">
              {topCategory ? `${((topCategory[1] / Object.values(categorySales).reduce((a,b) => a+b, 0)) * 100).toFixed(1)}% of sales` : ''}
            </div>
          </div>
          <div className="card admin-card">
            <div className="card-header">
              <FaTruck className="card-icon" />
              <h4>Top Region</h4>
            </div>
            <div className="card-value">Dar es Salaam</div>
            <div className="card-subtitle">Based on delivery data</div>
          </div>
          <div className="card admin-card">
            <div className="card-header">
              <FaDollarSign className="card-icon" />
              <h4>Total Revenue</h4>
            </div>
            <div className="card-value revenue">{formatTZS(totalRevenue)}</div>
            <div className="card-subtitle">All time</div>
          </div>
        </div>

        {/* Category Performance Chart Placeholder */}
        <div className="card" style={{ marginTop: 20 }}>
          <h4>Category Performance</h4>
          <div style={{ height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--muted)' }}>
            <FaChartBar size={48} style={{ marginRight: 16 }} />
            <span>Charts will be implemented with recharts library</span>
          </div>
        </div>
      </div>
    )
  }

  function renderTransactions(){
    return <AdminTransactions />
  }

  return (
    <div>
      <h2>Admin Dashboard - {user.name}</h2>
      
      <div style={{display: 'flex', gap: 8, marginBottom: 20, borderBottom: '1px solid #eee'}}>
        {tabs.map(tab => (
          <button 
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            style={{
              padding: '8px 16px',
              border: 'none',
              background: activeTab === tab.key ? 'var(--accent)' : 'transparent',
              color: activeTab === tab.key ? 'white' : 'inherit',
              borderRadius: '4px 4px 0 0',
              cursor: 'pointer'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && renderOverview()}
      {activeTab === 'applications' && renderApplications()}
  {activeTab === 'transactions' && renderTransactions()}
      {activeTab === 'users' && renderUsers()}
      {activeTab === 'products' && renderProducts()}
      {activeTab === 'orders' && renderOrders()}
      {activeTab === 'reports' && renderReports()}
    </div>
  )
}