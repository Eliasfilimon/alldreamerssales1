import React, { useState } from 'react';
import { useOrder } from '../state/OrderState';
import { formatTZS } from '../utils/format';
import { FaMoneyCheckAlt, FaTimesCircle, FaCheck } from 'react-icons/fa';

export default function AdminTransactions(){
  const { orders, updatePaymentStatus, updateOrderStatus } = useOrder();
  const [filter, setFilter] = useState('all');

  const filtered = orders.filter(o => {
    if (filter === 'all') return true;
    if (filter === 'confirmed') return !!o.paymentConfirmed;
    if (filter === 'unconfirmed') return !o.paymentConfirmed;
    return true;
  });

  const confirmPayment = (orderId) => {
    updatePaymentStatus(orderId, true, 'confirmed');
  };

  const rejectPayment = (orderId) => {
    updatePaymentStatus(orderId, false, 'cancelled');
  };

  return (
    <div>
      <div className="section-header">
        <FaMoneyCheckAlt className="section-icon" />
        <h2>Transactions</h2>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <div>
          <label style={{ marginRight: 8 }}>Filter:</label>
          <select value={filter} onChange={e => setFilter(e.target.value)} className="filter-select">
            <option value="all">All</option>
            <option value="unconfirmed">Unconfirmed</option>
            <option value="confirmed">Confirmed</option>
          </select>
        </div>
      </div>

      <div className="card">
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #eee' }}>
                <th style={{ textAlign: 'left', padding: 12 }}>Order</th>
                <th style={{ textAlign: 'left', padding: 12 }}>Customer</th>
                <th style={{ textAlign: 'left', padding: 12 }}>Method</th>
                <th style={{ textAlign: 'left', padding: 12 }}>Total</th>
                <th style={{ textAlign: 'left', padding: 12 }}>Payment</th>
                <th style={{ textAlign: 'left', padding: 12 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(order => (
                <tr key={order.id} style={{ borderBottom: '1px solid #f5f5f5' }}>
                  <td style={{ padding: 12 }}>#{order.id}</td>
                  <td style={{ padding: 12 }}>{order.customerInfo?.name || order.customerName || 'Unknown'}</td>
                  <td style={{ padding: 12 }}>{order.paymentMethod}</td>
                  <td style={{ padding: 12, fontWeight: 'bold' }}>{formatTZS(order.total || 0)}</td>
                  <td style={{ padding: 12 }}>
                    {order.paymentConfirmed ? (
                      <span style={{ color: 'green', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: 6 }}><FaCheck /> Confirmed</span>
                    ) : (
                      <span style={{ color: '#856404', fontWeight: '600' }}>Unconfirmed</span>
                    )}
                  </td>
                  <td style={{ padding: 12 }}>
                    <div style={{ display: 'flex', gap: 8 }}>
                      {!order.paymentConfirmed && (
                        <button className="button success" onClick={() => confirmPayment(order.id)}>
                          <FaCheck style={{ marginRight: 6 }} /> Confirm
                        </button>
                      )}
                      {order.paymentConfirmed && (
                        <button className="button" onClick={() => updateOrderStatus(order.id, 'processing')}>Mark Processing</button>
                      )}
                      <button className="button danger" onClick={() => rejectPayment(order.id)}>
                        <FaTimesCircle style={{ marginRight: 6 }} /> Reject
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
