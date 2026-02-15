import React, { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
const Home = lazy(() => import('./pages/Home'))
const ProductPage = lazy(() => import('./pages/ProductPage'))
const CartPage = lazy(() => import('./pages/CartPage'))
const Login = lazy(() => import('./pages/Login'))
const Register = lazy(() => import('./pages/Register'))
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'))
const OrdersPage = lazy(() => import('./pages/OrdersPage'))
const CustomerDashboard = lazy(() => import('./pages/CustomerDashboard'))
const SellerDashboard = lazy(() => import('./pages/SellerDashboard'))
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'))
const SellerApplication = lazy(() => import('./pages/SellerApplication'))
const AddProduct = lazy(() => import('./pages/AddProduct'))
const NotFound = lazy(() => import('./components/NotFound'))
import Header from './components/Header'
import Footer from './components/Footer'
import ProtectedRoute from './components/ProtectedRoute'
import { CartProvider } from './state/cart'
import { AuthProvider } from './state/auth'
import { OrderProvider } from './state/OrderState'
import { ProductProvider } from './state/ProductState'
import { ThemeProvider } from './state/theme'
import { I18nProvider } from './state/i18n'

export default function App(){
  return (
    <ThemeProvider>
      <I18nProvider>
        <AuthProvider>
          <ProductProvider>
            <OrderProvider>
              <CartProvider>
          <Header />
          <div className="container">
          <Suspense fallback={<div>Inapakia...</div>}>
            <Routes>
              <Route path="/" element={<Home/>} />
              <Route path="/product/:id" element={<ProductPage/>} />
              <Route path="/cart" element={<CartPage/>} />
              <Route path="/checkout" element={<CheckoutPage/>} />
              <Route path="/orders" element={<OrdersPage/>} />
              <Route path="/login" element={<Login/>} />
              <Route path="/register" element={<Register/>} />
              
              {/* Protected Routes */}
              <Route path="/customer" element={
                <ProtectedRoute allowedRoles={['customer']}>
                  <CustomerDashboard/>
                </ProtectedRoute>
              } />
              <Route path="/seller" element={
                <ProtectedRoute allowedRoles={['seller']}>
                  <SellerDashboard/>
                </ProtectedRoute>
              } />
              <Route path="/seller/products/new" element={
                <ProtectedRoute allowedRoles={['seller']}>
                  <AddProduct/>
                </ProtectedRoute>
              } />
              <Route path="/admin" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard/>
                </ProtectedRoute>
              } />
              <Route path="/apply-seller" element={
                <ProtectedRoute allowedRoles={['customer', 'seller']}>
                  <SellerApplication/>
                </ProtectedRoute>
              } />
              <Route path="*" element={<NotFound/>} />
            </Routes>
          </Suspense>
          </div>
          <Footer />
          </CartProvider>
          </OrderProvider>
          </ProductProvider>
        </AuthProvider>
      </I18nProvider>
    </ThemeProvider>
  )
}
