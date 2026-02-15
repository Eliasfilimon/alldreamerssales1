import React, { createContext, useContext, useMemo, useState, useEffect } from 'react'

const I18nContext = createContext()

const messages = {
  sw: {
    nav: { home: 'Nyumbani', cart: 'Kikapu', dashboard: { customer: 'Dashboard', seller: 'Muuzaji', admin: 'Msimamizi' } },
    header: { register: 'Jisajili', login: 'Ingia', logout: 'Toka', theme: 'Badili Mandhari', categories: { all: 'Zote', smartphones: 'Simu', computers: 'Kompyuta', electronics: 'Elektroniki', 'power-tools': 'Power Tools' } },
    home: { title: 'Elektroniki na Power Tools', subtitle: 'Soko la Tanzania pekee — bei katika TZS' },
    search: { placeholder: 'Tafuta (mf. Samsung, Drill, iPhone)' },
    filters: { category: 'Kategoria', brand: 'Brand', sort: { relevance: 'Uhusiano', price_asc: 'Bei: Chini → Juu', price_desc: 'Bei: Juu → Chini', in_stock: 'Zinazopatikana kwanza' } },
    product: { view: 'Tazama', addToCart: 'Ongeza Kikapu', inStock: 'Inapatikana', outOfStock: 'Haipatikani' },
    cart: { title: 'Kikapu', empty: 'Hakuna kitu kikapuni.', remove: 'Ondoa', clear: 'Futa Kikapu', checkout: 'Weka Oda', total: 'Jumla' },
    checkout: { title: 'Checkout', customerDetails: 'Maelezo ya Mteja', deliveryAddress: 'Anwani ya Ufikishaji', paymentMethod: 'Njia ya Malipo', orderSummary: 'Muhtasari wa Agizo', placeOrder: 'Weka Agizo', processing: 'Inachakatishwa...', orderConfirmed: 'Agizo Limethibitishwa!', thankYou: 'Asante kwa agizo lako. Tutakutumia barua pepe ya uthibitisho hivi karibuni.' },
    orders: { title: 'Maagizo Yangu', empty: 'Hamna agizo lolote bado.', status: 'Hali', items: 'Vitu', deliveryAddress: 'Anwani ya Ufikishaji', total: 'Jumla' },
    footer: { about: 'Kuhusu', contact: 'Wasiliana Nasi', privacy: 'Sera ya Faragha', terms: 'Masharti' },
    notices: { addedToCart: 'Imeongezwa kwenye kikapu' },
    seller: {
      dashboard: {
        title: 'Dashibodi ya Muuzaji',
        welcome: 'Karibu tena'
      },
      addNewProduct: 'Ongeza Bidhaa Mpya',
      tabs: {
        overview: 'Muhtasari',
        products: 'Bidhaa',
        orders: 'Maagizo',
        analytics: 'Uchambuzi',
        settings: 'Mipangilio'
      },
      stats: {
        totalProducts: 'Jumla ya Bidhaa',
        active: 'zinafanya kazi',
        outOfStock: 'hazipatikani',
        totalRevenue: 'Jumla ya Mapato',
        from: 'Kutoka',
        orders: 'maagizo',
        avgRating: 'Wastani wa Ukadiriaji',
        reviews: 'mapitio',
        totalOrders: 'Jumla ya Maagizo',
        allTime: 'Muda wote'
      },
      alerts: {
        lowStock: 'bidhaa zinaisha',
        outOfStock: 'bidhaa hazipatikani',
        view: 'Angalia Bidhaa',
        restock: 'Weka Hisa'
      },
      quickActions: {
        title: 'Vitendo vya Haraka',
        addProduct: 'Ongeza Bidhaa',
        manageProducts: 'Simamia Bidhaa',
        viewOrders: 'Angalia Maagizo',
        viewAnalytics: 'Angalia Uchambuzi'
      },
      topProducts: 'Bidhaa Bora',
      recentOrders: 'Maagizo ya Hivi Karibuni',
      performance: {
        title: 'Vipimo vya Utendaji',
        avgPrice: 'Wastani wa Bei ya Bidhaa',
        stockValue: 'Jumla ya Thamani ya Hisa',
        conversionRate: 'Kiwango cha Ubadilishaji',
        avgOrderValue: 'Wastani wa Thamani ya Agizo'
      },
      products: {
        title: 'Bidhaa Zangu',
        searchPlaceholder: 'Tafuta bidhaa...',
        allStatus: 'Bidhaa Zote',
        active: 'Zinafanya Kazi',
        lowStock: 'Hifadhi Chini'
      }
    }
  },
  en: {
    nav: { home: 'Home', cart: 'Cart', dashboard: { customer: 'Dashboard', seller: 'Seller', admin: 'Admin' } },
    header: { register: 'Register', login: 'Login', logout: 'Logout', theme: 'Toggle Theme', categories: { all: 'All', smartphones: 'Smartphones', computers: 'Computers', electronics: 'Electronics', 'power-tools': 'Power Tools' } },
    home: { title: 'Electronics & Power Tools', subtitle: 'Tanzania-only marketplace — prices in TZS' },
    search: { placeholder: 'Search (e.g., Samsung, Drill, iPhone)' },
    filters: { category: 'Category', brand: 'Brand', sort: { relevance: 'Relevance', price_asc: 'Price: Low → High', price_desc: 'Price: High → Low', in_stock: 'In-stock first' } },
    product: { view: 'View', addToCart: 'Add to Cart', inStock: 'In Stock', outOfStock: 'Out of Stock' },
    cart: { title: 'Cart', empty: 'Your cart is empty.', remove: 'Remove', clear: 'Clear Cart', checkout: 'Proceed to Checkout', total: 'Total' },
    checkout: { title: 'Checkout', customerDetails: 'Customer Details', deliveryAddress: 'Delivery Address', paymentMethod: 'Payment Method', orderSummary: 'Order Summary', placeOrder: 'Place Order', processing: 'Processing...', orderConfirmed: 'Order Confirmed!', thankYou: 'Thank you for your order. We will send you a confirmation email shortly.' },
    orders: { title: 'My Orders', empty: 'No orders yet.', status: 'Status', items: 'Items', deliveryAddress: 'Delivery Address', total: 'Total' },
    footer: { about: 'About', contact: 'Contact Us', privacy: 'Privacy Policy', terms: 'Terms & Conditions' },
    notices: { addedToCart: 'Added to cart' },
    seller: {
      dashboard: {
        title: 'Seller Dashboard',
        welcome: 'Welcome back'
      },
      addNewProduct: 'Add New Product',
      tabs: {
        overview: 'Overview',
        products: 'Products',
        orders: 'Orders',
        analytics: 'Analytics',
        settings: 'Settings'
      },
      stats: {
        totalProducts: 'Total Products',
        active: 'active',
        outOfStock: 'out of stock',
        totalRevenue: 'Total Revenue',
        from: 'from',
        orders: 'orders',
        avgRating: 'Avg. Rating',
        reviews: 'reviews',
        totalOrders: 'Total Orders',
        allTime: 'All Time'
      },
      alerts: {
        lowStock: 'low stock',
        outOfStock: 'out of stock',
        view: 'View Product',
        restock: 'Restock'
      },
      quickActions: {
        title: 'Quick Actions',
        addProduct: 'Add Product',
        manageProducts: 'Manage Products',
        viewOrders: 'View Orders',
        viewAnalytics: 'View Analytics'
      },
      topProducts: 'Top Products',
      recentOrders: 'Recent Orders',
      performance: {
        title: 'Performance Metrics',
        avgPrice: 'Avg. Product Price',
        stockValue: 'Total Stock Value',
        conversionRate: 'Conversion Rate',
        avgOrderValue: 'Avg. Order Value'
      },
      products: {
        title: 'My Products',
        searchPlaceholder: 'Search products...',
        allStatus: 'All Products',
        active: 'Active',
        lowStock: 'Low Stock'
      }
    }
  }
}

export function I18nProvider({ children }){
  const [lang, setLang] = useState(() => localStorage.getItem('alldreamers:lang') || 'sw')
  
  useEffect(() => {
    localStorage.setItem('alldreamers:lang', lang)
    document.documentElement.setAttribute('lang', lang)
  }, [lang])

  function t(path, fallback){
    const parts = path.split('.')
    let cur = messages[lang]
    for(const p of parts){
      if(cur && Object.prototype.hasOwnProperty.call(cur, p)) cur = cur[p]
      else return fallback !== undefined ? fallback : path
    }
    return cur
  }

  const value = useMemo(() => ({ lang, setLang, t }), [lang])
  return (
    <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
  )
}

export const useI18n = () => useContext(I18nContext)
