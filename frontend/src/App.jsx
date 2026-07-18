import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import CartDrawer from './components/CartDrawer';
import Home from './pages/Home';
import RestaurantDetail from './pages/RestaurantDetail';
import Checkout from './pages/Checkout';
import OrderTracking from './pages/OrderTracking';
import MyOrders from './pages/MyOrders';

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            <AuthModal />
            <CartDrawer />
            <main style={{ flex: 1 }}>
              <Routes>
                <Route path="/" element={<Home searchTerm={searchTerm} />} />
                <Route path="/restaurant/:id" element={<RestaurantDetail />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/orders" element={<MyOrders />} />
                <Route path="/orders/:id" element={<OrderTracking />} />
              </Routes>
            </main>
            <footer style={{ background: '#02060c', color: '#93959f', padding: '40px 0', marginTop: 'auto' }}>
              <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
                <div>
                  <span style={{ fontSize: '1.4rem', fontWeight: 800, color: '#fff', display: 'block', marginBottom: '4px' }}>Swiggy</span>
                  <p style={{ fontSize: '0.85rem' }}>Experience food delivery from top restaurants right to your doorstep.</p>
                </div>
                <div style={{ fontSize: '0.85rem' }}>© 2026 Swiggy Limited • All Rights Reserved</div>
              </div>
            </footer>
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}
