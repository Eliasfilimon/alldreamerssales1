import React, { useState } from 'react';
import { useProduct } from '../state/ProductState';
import { useAuth } from '../state/auth';
import { useI18n } from '../state/i18n';

export default function SellerProductForm({ product = null, onClose, onSave }) {
  const { addProduct, updateProduct } = useProduct();
  const { user } = useAuth();
  const { t } = useI18n();
  const isEditing = !!product;

  const [formData, setFormData] = useState({
    title: product?.title || '',
    description: product?.description || '',
    price: product?.price || '',
    originalPrice: product?.originalPrice || '',
    stock: product?.stock || '',
    category: product?.category || 'electronics',
    subcategory: product?.subcategory || '',
    brand: product?.brand || '',
    images: product?.images || [''],
    specifications: product?.specifications || {},
    tags: product?.tags?.join(', ') || ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = [
    { value: 'electronics', label: 'Electronics', subcategories: ['smartphones', 'laptops', 'tablets', 'accessories'] },
    { value: 'tools', label: 'Tools & Equipment', subcategories: ['power_tools', 'hand_tools', 'safety_equipment', 'measuring_tools'] },
    { value: 'home', label: 'Home & Garden', subcategories: ['furniture', 'appliances', 'decor', 'garden'] },
    { value: 'fashion', label: 'Fashion', subcategories: ['clothing', 'shoes', 'accessories', 'jewelry'] },
    { value: 'sports', label: 'Sports & Outdoors', subcategories: ['fitness', 'outdoor_gear', 'sports_equipment'] }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSpecificationChange = (key, value) => {
    setFormData(prev => ({
      ...prev,
      specifications: {
        ...prev.specifications,
        [key]: value
      }
    }));
  };

  const handleImageChange = (index, value) => {
    const newImages = [...formData.images];
    newImages[index] = value;
    setFormData(prev => ({
      ...prev,
      images: newImages
    }));
  };

  const addImageField = () => {
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, '']
    }));
  };

  // Read image files and convert to data URLs for preview/storage (client-side)
  const readFileAsDataURL = (file) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

  const handleFileUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    try {
      const dataUrls = await Promise.all(files.map(f => readFileAsDataURL(f)));
      setFormData(prev => ({ ...prev, images: [...prev.images.filter(Boolean), ...dataUrls] }));
    } catch (err) {
      console.error('Error reading files', err);
    }
    e.target.value = '';
  };

  const removeImageField = (index) => {
    const newImages = formData.images.filter((_, i) => i !== index);
    setFormData(prev => ({
      ...prev,
      images: newImages
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) newErrors.title = 'Product title is required';
    if (!formData.description.trim()) newErrors.description = 'Product description is required';
    if (!formData.price || formData.price <= 0) newErrors.price = 'Valid price is required';
    if (!formData.stock || formData.stock < 0) newErrors.stock = 'Valid stock quantity is required';
    if (!formData.brand.trim()) newErrors.brand = 'Brand is required';
    if (!formData.category) newErrors.category = 'Category is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const productData = {
        ...formData,
        price: parseFloat(formData.price),
        originalPrice: formData.originalPrice ? parseFloat(formData.originalPrice) : null,
        stock: parseInt(formData.stock),
        sellerId: user.id,
        images: formData.images.filter(img => img.trim()),
        tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag)
      };

      if (isEditing) {
        updateProduct(product.id, productData);
      } else {
        addProduct(productData);
      }

      onSave && onSave();
      onClose && onClose();
    } catch (error) {
      console.error('Error saving product:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedCategory = categories.find(cat => cat.value === formData.category);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <h3>{isEditing ? 'Edit Product' : 'Add New Product'}</h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 20 }}>×</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 16 }}>
            <label>Product Title *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              style={{ width: '100%', padding: '8px 12px', marginTop: 4 }}
            />
            {errors.title && <div style={{ color: 'red', fontSize: 12 }}>{errors.title}</div>}
          </div>

          <div style={{ marginBottom: 16 }}>
            <label>Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows={4}
              style={{ width: '100%', padding: '8px 12px', marginTop: 4 }}
            />
            {errors.description && <div style={{ color: 'red', fontSize: 12 }}>{errors.description}</div>}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
            <div>
              <label>Price (TZS) *</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                style={{ width: '100%', padding: '8px 12px', marginTop: 4 }}
              />
              {errors.price && <div style={{ color: 'red', fontSize: 12 }}>{errors.price}</div>}
            </div>
            <div>
              <label>Original Price (TZS)</label>
              <input
                type="number"
                name="originalPrice"
                value={formData.originalPrice}
                onChange={handleInputChange}
                style={{ width: '100%', padding: '8px 12px', marginTop: 4 }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
            <div>
              <label>Stock Quantity *</label>
              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleInputChange}
                style={{ width: '100%', padding: '8px 12px', marginTop: 4 }}
              />
              {errors.stock && <div style={{ color: 'red', fontSize: 12 }}>{errors.stock}</div>}
            </div>
            <div>
              <label>Brand *</label>
              <input
                type="text"
                name="brand"
                value={formData.brand}
                onChange={handleInputChange}
                style={{ width: '100%', padding: '8px 12px', marginTop: 4 }}
              />
              {errors.brand && <div style={{ color: 'red', fontSize: 12 }}>{errors.brand}</div>}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
            <div>
              <label>Category *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                style={{ width: '100%', padding: '8px 12px', marginTop: 4 }}
              >
                {categories.map(cat => (
                  <option key={cat.value} value={cat.value}>{cat.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label>Subcategory</label>
              <select
                name="subcategory"
                value={formData.subcategory}
                onChange={handleInputChange}
                style={{ width: '100%', padding: '8px 12px', marginTop: 4 }}
              >
                <option value="">Select subcategory</option>
                {selectedCategory?.subcategories.map(sub => (
                  <option key={sub} value={sub}>{sub.replace('_', ' ')}</option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ marginBottom: 16 }}>
            <label>Product Images</label>

            {/* File upload (multiple) */}
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 8, flexWrap: 'wrap' }}>
              <input type="file" accept="image/*" multiple onChange={handleFileUpload} />
              <button type="button" onClick={addImageField} className="button outline" style={{ padding: '8px 12px' }}>Add Image URL</button>
            </div>

            {/* Image previews + URL inputs */}
            <div style={{ display: 'flex', gap: 12, marginTop: 12, flexWrap: 'wrap' }}>
              {formData.images.map((image, index) => (
                <div key={index} style={{ width: 120 }}>
                  {image ? (
                    <div style={{ position: 'relative' }}>
                      <img src={image} alt={`preview-${index}`} style={{ width: 120, height: 120, objectFit: 'cover', borderRadius: 8 }} />
                      <button type="button" onClick={() => removeImageField(index)} className="button delete-btn" style={{ position: 'absolute', top: 6, right: 6, padding: '4px 6px', fontSize: 12 }}>×</button>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', gap: 8 }}>
                      <input type="url" placeholder="Image URL" value={image} onChange={(e) => handleImageChange(index, e.target.value)} style={{ flex: 1, padding: '8px 12px' }} />
                      {formData.images.length > 1 && (
                        <button type="button" onClick={() => removeImageField(index)} className="button delete-btn" style={{ padding: '8px 12px' }}>Remove</button>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: 16 }}>
            <label>Tags (comma-separated)</label>
            <input
              type="text"
              name="tags"
              value={formData.tags}
              onChange={handleInputChange}
              placeholder="e.g., smartphone, android, 5g"
              style={{ width: '100%', padding: '8px 12px', marginTop: 4 }}
            />
          </div>

          <div style={{ marginBottom: 20 }}>
            <label>Specifications</label>
            <div style={{ background: '#f8f9fa', padding: 12, borderRadius: 4, marginTop: 4 }}>
              {Object.entries(formData.specifications).map(([key, value]) => (
                <div key={key} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                  <input
                    type="text"
                    placeholder="Specification name"
                    value={key}
                    onChange={(e) => {
                      const newSpecs = { ...formData.specifications };
                      delete newSpecs[key];
                      newSpecs[e.target.value] = value;
                      setFormData(prev => ({ ...prev, specifications: newSpecs }));
                    }}
                    style={{ flex: 1, padding: '4px 8px' }}
                  />
                  <input
                    type="text"
                    placeholder="Specification value"
                    value={value}
                    onChange={(e) => handleSpecificationChange(key, e.target.value)}
                    style={{ flex: 1, padding: '4px 8px' }}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const newSpecs = { ...formData.specifications };
                      delete newSpecs[key];
                      setFormData(prev => ({ ...prev, specifications: newSpecs }));
                    }}
                    className="button delete-btn"
                    style={{ padding: '4px 8px' }}
                  >
                    ×
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => handleSpecificationChange('', '')}
                className="button outline"
                style={{ padding: '4px 8px' }}
              >
                Add Specification
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={onClose}
              className="button outline"
              style={{ padding: '10px 20px' }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="button"
              style={{ padding: '10px 20px' }}
            >
              {isSubmitting ? 'Saving...' : (isEditing ? 'Update Product' : 'Add Product')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}