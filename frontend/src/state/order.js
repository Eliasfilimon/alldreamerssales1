import { useState, useEffect } from "react";

// Dummy fetchOrders function
function fetchOrders() {
  return Promise.resolve([
    {
      id: "1",
      customerName: "John Doe",
      customerEmail: "john@example.com",
      customerPhone: "0712345678",
      deliveryAddress: { address: "Dar es Salaam", city: "Dar", region: "DSM" },
      paymentMethod: "cash",
      status: "pending",
      createdAt: Date.now(),
      items: [
        { productId: "1", price: 50000, quantity: 1 }
      ]
    }
  ]);
}

export function useOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders().then(data => {
      setOrders(data);
      setLoading(false);
    });
  }, []);

  // Dummy addOrder
  function addOrder(order) {
    setOrders(prev => [...prev, { ...order, id: Date.now().toString() }]);
  }

  return { orders, addOrder, loading };
}