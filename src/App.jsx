import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ShopProvider } from './context/ShopContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Locator from './pages/Locator';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Admin from './pages/Admin';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import Policies from './pages/Policies';
import Profile from './pages/Profile';
import MyOrders from './pages/MyOrders';
import About from './pages/About';
import ScrollToTop from './components/ScrollToTop';
import { Toaster } from 'react-hot-toast';
import ErrorBoundary from './components/ErrorBoundary';

import WhatsAppButton from './components/WhatsAppButton';

// Component to hide Navbar/Footer on specific routes if needed
const Layout = ({ children }) => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');
  const isCheckout = location.pathname === '/checkout';
  const hideNav = isAdmin || isCheckout;

  return (
    <div className="flex flex-col min-h-screen bg-superficie font-sans relative">
      {!hideNav && <Navbar />}
      <main className="flex-1 flex flex-col">
        {children}
      </main>
      <WhatsAppButton />
      {!hideNav && <Footer />}
    </div>
  );
};

function App() {
  return (
    <ShopProvider>
      <Toaster 
        position="top-center"
        toastOptions={{
          style: {
            background: '#1a1f18',
            color: '#fff',
            borderRadius: '0',
            fontSize: '12px',
            fontWeight: '900',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            border: '1px solid #3a4a32'
          },
          success: {
            iconTheme: {
              primary: '#6d1616',
              secondary: '#fff',
            },
          },
        }}
      />
      <Router>
        <ScrollToTop />
        <ErrorBoundary>
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/catalogo" element={<Catalog />} />
              <Route path="/localizador" element={<Locator />} />
              <Route path="/carrinho" element={<Cart />} />
              <Route path="/login" element={<Login />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/politicas" element={<Policies />} />
              <Route path="/perfil" element={<Profile />} />
              <Route path="/meus-pedidos" element={<MyOrders />} />
              <Route path="/sobre" element={<About />} />
              <Route path="/privacidade" element={<Policies activeTab="privacidade" />} />
              <Route path="/termos" element={<Policies activeTab="termos" />} />
              <Route path="/produto/:id" element={<ProductDetail />} />
              <Route path="*" element={<div className="flex-1 flex items-center justify-center p-20 text-center"><h1 className="text-3xl font-black text-gray-800 uppercase">404 - Página não encontrada</h1></div>} />
            </Routes>
          </Layout>
        </ErrorBoundary>
      </Router>
    </ShopProvider>
  );
}

export default App;
