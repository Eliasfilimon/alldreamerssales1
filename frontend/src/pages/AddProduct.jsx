import React, { useState } from "react";
import { useProduct } from "../state/ProductState";
import { useNavigate } from "react-router-dom";

export default function AddProduct() {
  const { addProduct } = useProduct();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    price: "",
    stock: "",
    category: "",
    image: "",
    images: []
  });
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.title || !form.price || !form.stock || !form.category || !form.image) {
      setError("All fields are required.");
      return;
    }
    addProduct({
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      images: form.images && form.images.length > 0 ? form.images : [form.image],
      sellerId: "demo" // Replace with actual seller id if available
    });
    navigate("/seller/dashboard?tab=products");
  }

  // read a single image file and set preview data URL
  const readFileAsDataURL = (file) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

  const handleFileUpload = async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    try {
      const dataUrl = await readFileAsDataURL(file);
      setForm(prev => ({ ...prev, image: dataUrl, images: [...(prev.images || []), dataUrl] }));
    } catch (err) {
      console.error('Error reading image file', err);
    }
    e.target.value = '';
  }

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: 500, margin: "2rem auto", padding: "1rem" }}>
        <h2>Add Product</h2>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <input
          name="title"
          placeholder="Product Title"
          value={form.title}
          onChange={handleChange}
        />
        <input
          name="price"
          type="number"
          placeholder="Price (TZS)"
          value={form.price}
          onChange={handleChange}
        />
        <input
          name="stock"
          type="number"
          placeholder="Stock Quantity"
          value={form.stock}
          onChange={handleChange}
        />
        <input
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
        />
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <input
            name="image"
            placeholder="Image URL"
            value={form.image}
            onChange={handleChange}
            style={{ flex: 1 }}
          />
          <div>
            <input type="file" accept="image/*" onChange={handleFileUpload} />
          </div>
        </div>
        {form.image && (
          <img src={form.image} alt="Preview" style={{ width: 120, height: 120, objectFit: "cover", borderRadius: 8 }} />
        )}
        {error && <div style={{ color: "red" }}>{error}</div>}
        <button type="submit">Add Product</button>
        </form>
      </div>
    </div>
  );
}