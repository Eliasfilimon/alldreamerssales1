import React, { useState } from 'react';
import { useAuth } from '../state/auth';
import { useProduct } from '../state/ProductState';

// Simple CSV parser: expects header line, comma-separated, minimal validation
function parseCSV(text) {
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
  if (lines.length === 0) return [];
  const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
  return lines.slice(1).map(line => {
    const cols = line.split(',').map(c => c.trim());
    const obj = {};
    headers.forEach((h, i) => { obj[h] = cols[i] ?? ''; });
    return obj;
  });
}

export default function SellerBulkUpload() {
  const { user } = useAuth();
  const { addProduct } = useProduct();
  const [previewRows, setPreviewRows] = useState([]);
  const [message, setMessage] = useState('');

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const rows = parseCSV(text);
    // basic validation: require title and price
    const errors = [];
    const validated = rows.map((r, idx) => {
      const err = [];
      if (!r.title) err.push('Missing title');
      if (!r.price || isNaN(Number(r.price))) err.push('Invalid price');
      if (err.length) errors.push({ row: idx + 2, errors: err });
      return { ...r, _errors: err };
    });
    setPreviewRows(validated);
    setMessage(`${rows.length} row(s) parsed — ${errors.length} error(s)`);
    if (errors.length) {
      console.warn('Bulk upload validation errors:', errors);
    }
  };

  const handleAddAll = () => {
    if (!previewRows.length) return setMessage('No rows to add');
    const bad = previewRows.filter(r => r._errors && r._errors.length);
    if (bad.length) return setMessage(`Cannot add: ${bad.length} invalid row(s). Fix CSV and retry.`);
    previewRows.forEach(r => {
      // Map CSV columns to product shape used in app. Make conservative assumptions.
      const price = Number(r.price || r.cost || 0);
      const stock = Number(r.stock || r.quantity || 0);
      const images = r.image ? [r.image] : ['/api/placeholder/400/400'];
      addProduct({
        title: r.title || r.name || 'Untitled Product',
        description: r.description || r.desc || '',
        price: isNaN(price) ? 0 : price,
        stock: isNaN(stock) ? 0 : stock,
        category: r.category || 'uncategorized',
        brand: r.brand || '',
        sellerId: user?.id || 'unknown',
        images,
      });
    });
    setMessage(`Added ${previewRows.length} product(s)`);
    setPreviewRows([]);
  };

  const downloadTemplate = () => {
    const headers = ['title', 'description', 'price', 'stock', 'category', 'brand', 'image'];
    const csv = headers.join(',') + '\n' + 'Example Product,Short description,10000,10,smartphones,Samsung,/api/placeholder/400/400\n';
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'product-template.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <h2>Bulk Upload (CSV)</h2>
      <p style={{ color: 'var(--text-secondary)' }}>Use a CSV with headers like: title,description,price,stock,category,brand,image</p>

      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <input type="file" accept=".csv,text/csv" onChange={handleFile} />
        <button className="button" onClick={handleAddAll} disabled={!previewRows.length}>Add All</button>
        <button className="button" onClick={downloadTemplate}>Download CSV Template</button>
      </div>

      {message && <div className="card" style={{ padding: 12 }}>{message}</div>}

      {previewRows.length > 0 && (
        <div className="card">
          <h3>Preview</h3>
          <div style={{ overflow: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  {Object.keys(previewRows[0]).map(h => (
                    <th key={h} style={{ textAlign: 'left', padding: 8, borderBottom: '1px solid var(--border)' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {previewRows.map((r, idx) => (
                  <tr key={idx}>
                    {Object.entries(r).map(([k, v], i) => (
                      <td key={i} style={{ padding: 8, borderBottom: '1px solid var(--border)' }}>
                        {k === '_errors' ? (v.length ? (<span style={{ color: 'crimson' }}>{v.join('; ')}</span>) : 'OK') : v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
