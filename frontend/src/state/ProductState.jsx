import React, { createContext, useContext, useReducer, useEffect } from 'react';

const ProductContext = createContext();

const productReducer = (state, action) => {
  switch (action.type) {
    case 'LOAD_PRODUCTS':
      return {
        ...state,
        products: action.payload
      };
    case 'ADD_PRODUCT':
      const newProduct = {
        id: Date.now().toString(),
        ...action.payload,
        createdAt: new Date().toISOString(),
        status: 'active',
        views: 0,
        sales: 0,
        rating: 0,
        reviews: []
      };
      return {
        ...state,
        products: [...state.products, newProduct]
      };
    case 'UPDATE_PRODUCT':
      return {
        ...state,
        products: state.products.map(product =>
          product.id === action.payload.id
            ? { ...product, ...action.payload.updates, updatedAt: new Date().toISOString() }
            : product
        )
      };
    case 'DELETE_PRODUCT':
      return {
        ...state,
        products: state.products.filter(product => product.id !== action.payload.id)
      };
    case 'UPDATE_PRODUCT_STATUS':
      return {
        ...state,
        products: state.products.map(product =>
          product.id === action.payload.productId
            ? { ...product, status: action.payload.status }
            : product
        )
      };
    case 'ADD_REVIEW':
      return {
        ...state,
        products: state.products.map(product =>
          product.id === action.payload.productId
            ? {
                ...product,
                reviews: [...product.reviews, action.payload.review],
                rating: calculateAverageRating([...product.reviews, action.payload.review])
              }
            : product
        )
      };
    default:
      return state;
  }
};

const calculateAverageRating = (reviews) => {
  if (reviews.length === 0) return 0;
  const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
  return Math.round((sum / reviews.length) * 10) / 10;
};

const initialState = {
  products: []
};

export const ProductProvider = ({ children }) => {
  const [state, dispatch] = useReducer(productReducer, initialState);

  // Load products from localStorage on mount
  useEffect(() => {
    const savedProducts = localStorage.getItem('alldreamers_products');
    if (savedProducts) {
      dispatch({ type: 'LOAD_PRODUCTS', payload: JSON.parse(savedProducts) });
    } else {
      // Load sample products if none exist
      const sampleProducts = [
        {
          id: '1',
          title: 'Samsung Galaxy A54',
          description: 'Latest Samsung smartphone with excellent camera and performance',
          price: 1850000,
          originalPrice: 2100000,
          stock: 15,
          category: 'smartphones',
          subcategory: 'android',
          brand: 'Samsung',
          sellerId: 'seller1',
          images: ['/api/placeholder/400/400'],
          specifications: {
            screen: '6.4 inch Super AMOLED',
            storage: '128GB',
            ram: '6GB',
            camera: '50MP + 12MP + 5MP',
            battery: '5000mAh'
          },
          status: 'active',
          createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
          views: 234,
          sales: 12,
          rating: 4.5,
          reviews: [
            { id: '1', userId: 'user1', rating: 5, comment: 'Excellent phone!', date: new Date().toISOString() },
            { id: '2', userId: 'user2', rating: 4, comment: 'Good value for money', date: new Date().toISOString() }
          ]
        },
        {
          id: '2',
          title: 'Bosch Professional Power Drill',
          description: 'Heavy-duty power drill perfect for construction and home improvement',
          price: 450000,
          stock: 8,
          category: 'tools',
          subcategory: 'power_tools',
          brand: 'Bosch',
          sellerId: 'seller2',
          images: ['/api/placeholder/400/400'],
          specifications: {
            power: '800W',
            chuckSize: '13mm',
            speed: '0-3000 RPM',
            weight: '1.8kg'
          },
          status: 'active',
          createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
          views: 156,
          sales: 8,
          rating: 4.8,
          reviews: []
        }
      ];
      dispatch({ type: 'LOAD_PRODUCTS', payload: sampleProducts });
    }
  }, []);

  // Save products to localStorage whenever products change
  useEffect(() => {
    localStorage.setItem('alldreamers_products', JSON.stringify(state.products));
  }, [state.products]);

  const addProduct = (productData) => {
    dispatch({ type: 'ADD_PRODUCT', payload: productData });
  };

  const updateProduct = (id, updates) => {
    dispatch({ type: 'UPDATE_PRODUCT', payload: { id, updates } });
  };

  const deleteProduct = (id) => {
    dispatch({ type: 'DELETE_PRODUCT', payload: { id } });
  };

  const updateProductStatus = (productId, status) => {
    dispatch({ type: 'UPDATE_PRODUCT_STATUS', payload: { productId, status } });
  };

  const addReview = (productId, review) => {
    dispatch({ type: 'ADD_REVIEW', payload: { productId, review } });
  };

  const getProductsBySeller = (sellerId) => {
    return state.products.filter(product => product.sellerId === sellerId);
  };

  const getProductsByCategory = (category) => {
    return state.products.filter(product => product.category === category);
  };

  const getProductById = (id) => {
    return state.products.find(product => product.id === id);
  };

  const searchProducts = (query) => {
    const lowerQuery = query.toLowerCase();
    return state.products.filter(product =>
      product.title.toLowerCase().includes(lowerQuery) ||
      product.description.toLowerCase().includes(lowerQuery) ||
      product.category.toLowerCase().includes(lowerQuery) ||
      product.brand.toLowerCase().includes(lowerQuery)
    );
  };

  const getTopSellingProducts = (limit = 10) => {
    return [...state.products]
      .sort((a, b) => b.sales - a.sales)
      .slice(0, limit);
  };

  const getRecentProducts = (limit = 10) => {
    return [...state.products]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, limit);
  };

  return (
    <ProductContext.Provider value={{
      products: state.products,
      addProduct,
      updateProduct,
      deleteProduct,
      updateProductStatus,
      addReview,
      getProductsBySeller,
      getProductsByCategory,
      getProductById,
      searchProducts,
      getTopSellingProducts,
      getRecentProducts
    }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProduct = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProduct must be used within a ProductProvider');
  }
  return context;
};