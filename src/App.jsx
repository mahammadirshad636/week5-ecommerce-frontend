import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header/Header.jsx';
import ProtectedRoute from './components/common/ProtectedRoute.jsx';
import LoadingScreen from './components/common/LoadingScreen.jsx';

const Home = lazy(() => import('./pages/Home.jsx'));
const ProductList = lazy(() => import('./pages/ProductList.jsx'));
const ProductDetail = lazy(() => import('./pages/ProductDetail.jsx'));
const CartPage = lazy(() => import('./pages/CartPage.jsx'));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage.jsx'));
const AuthPage = lazy(() => import('./pages/AuthPage.jsx'));
const WishlistPage = lazy(() => import('./pages/WishlistPage.jsx'));
const ComparePage = lazy(() => import('./pages/ComparePage.jsx'));

const App = () => {
  return (
    <div className="app-shell">
      <Header />
      <main className="app-main">
        <Suspense fallback={<LoadingScreen />}> 
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<ProductList />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/login" element={<AuthPage />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="/compare" element={<ComparePage />} />
            <Route
              path="/checkout"
              element={
                <ProtectedRoute>
                  <CheckoutPage />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
      <footer className="app-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <h4>Arcade Market</h4>
              <p>Advanced e-commerce online shopping platform for tech enthusiasts and collectors.</p>
            </div>
            <div>
              <h5>Explore</h5>
              <p>Vertex VR Headset, Pulse Gaming Keyboard, and Aurora Wireless Headphones accessories.</p>
            </div>
            <div>
              <h5>Support</h5>
              <p>Call: +91 9876543210. Doorstep delivery within weeks to major cities. Returns are accepted within 30 days of purchase.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
