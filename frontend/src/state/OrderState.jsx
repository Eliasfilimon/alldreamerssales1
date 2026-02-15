import React, { createContext, useContext, useReducer, useEffect } from 'react';

const OrderContext = createContext();

const orderReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ORDER':
      const newOrder = {
        id: Date.now().toString(),
        items: action.payload.items,
        total: action.payload.total,
        customerInfo: action.payload.customerInfo,
        deliveryAddress: action.payload.deliveryAddress,
        paymentMethod: action.payload.paymentMethod,
        status: 'pending',
        // track whether payment/transaction was confirmed by admin
        paymentConfirmed: action.payload.paymentConfirmed || false,
        date: new Date().toISOString(),
        estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString() // 7 days from now
      };
      return {
        ...state,
        orders: [...state.orders, newOrder]
      };
    case 'UPDATE_ORDER_STATUS':
      return {
        ...state,
        orders: state.orders.map(order =>
          order.id === action.payload.orderId
            ? { ...order, status: action.payload.status }
            : order
        )
      };
    case 'UPDATE_PAYMENT_STATUS':
      return {
        ...state,
        orders: state.orders.map(order =>
          order.id === action.payload.orderId
            ? { ...order, paymentConfirmed: !!action.payload.confirmed, status: action.payload.status ?? order.status }
            : order
        )
      };
    case 'LOAD_ORDERS':
      return {
        ...state,
        orders: action.payload
      };
    default:
      return state;
  }
};

const initialState = {
  orders: []
};

export const OrderProvider = ({ children }) => {
  const [state, dispatch] = useReducer(orderReducer, initialState);

  // Load orders from localStorage on mount
  useEffect(() => {
    const savedOrders = localStorage.getItem('alldreamers_orders');
    if (savedOrders) {
      dispatch({ type: 'LOAD_ORDERS', payload: JSON.parse(savedOrders) });
    }
  }, []);

  // Save orders to localStorage whenever orders change
  useEffect(() => {
    localStorage.setItem('alldreamers_orders', JSON.stringify(state.orders));
  }, [state.orders]);

  const addOrder = (orderData) => {
    dispatch({ type: 'ADD_ORDER', payload: orderData });
  };

  const updateOrderStatus = (orderId, status) => {
    dispatch({ type: 'UPDATE_ORDER_STATUS', payload: { orderId, status } });
  };

  const updatePaymentStatus = (orderId, confirmed, status) => {
    // status is optional: you may want to set order.status to 'confirmed' when payment confirmed
    dispatch({ type: 'UPDATE_PAYMENT_STATUS', payload: { orderId, confirmed, status } });
  };

  const getOrderById = (orderId) => {
    return state.orders.find(order => order.id === orderId);
  };

  const getUserOrders = (userId) => {
    return state.orders.filter(order => order.customerInfo.userId === userId);
  };

  return (
    <OrderContext.Provider value={{
      orders: state.orders,
      addOrder,
      updateOrderStatus,
      updatePaymentStatus,
      getOrderById,
      getUserOrders
    }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrder = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrder must be used within an OrderProvider');
  }
  return context;
};