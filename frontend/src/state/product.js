import { useState, useEffect } from "react";
import { fetchProducts } from "../services/api";

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    fetchProducts().then(data => {
      if (mounted) {
        setProducts(data);
        setLoading(false);
      }
    });
    return () => { mounted = false; };
  }, []);

  function addProduct(product) {
    setProducts(prev => [
      ...prev,
      { ...product, id: Date.now().toString() }
    ]);
  }

  function updateProduct(id, updated) {
    setProducts(prev =>
      prev.map(p => (p.id === id ? { ...p, ...updated } : p))
    );
  }

  function deleteProduct(id) {
    setProducts(prev => prev.filter(p => p.id !== id));
  }

  return { products, addProduct, updateProduct, deleteProduct, loading };
}