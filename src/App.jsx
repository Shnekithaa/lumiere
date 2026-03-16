import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import CustomCursor from './components/CustomCursor';
import Navigation from './components/Navigation';
import CartFlyout from './components/CartFlyout';
import QuickViewModal from './components/QuickViewModal';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import OurStory from './pages/OurStory';
import RequestAccess from './pages/RequestAccess';
import Login from './pages/Login';
import Craftsmanship from './pages/Craftsmanship';
import Sustainability from './pages/Sustainability';
import Press from './pages/Press';
import ShippingReturns from './pages/ShippingReturns';
import SizeGuide from './pages/SizeGuide';
import CareInstructions from './pages/CareInstructions';
import Contact from './pages/Contact';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import { AuthProvider, useAuth } from './context/AuthContext';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppContent() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };

  const handleQuickView = (product) => {
    setQuickViewProduct(product);
  };

  const handleViewFullProduct = (id) => {
    navigate(`/product/${id}`);
  };

  return (
    <>
      <ScrollToTop />
      <CustomCursor />
      <Navigation
        cartCount={cartCount}
        onCartToggle={() => setIsCartOpen(!isCartOpen)}
      />
      <CartFlyout
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onRemoveItem={handleRemoveItem}
        onUpdateQuantity={handleUpdateQuantity}
        onCheckout={handleCheckout}
      />
      <QuickViewModal
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onViewFull={handleViewFullProduct}
      />
      <main>
      <Routes>
        <Route path="/" element={<Home onAddToCart={handleAddToCart} onQuickView={handleQuickView} />} />
        <Route path="/product/:id" element={<ProductDetail onAddToCart={handleAddToCart} />} />
        <Route
          path="/checkout"
          element={
            <Checkout
              items={cartItems}
              onRemoveItem={handleRemoveItem}
              onUpdateQuantity={handleUpdateQuantity}
              onClearCart={handleClearCart}
            />
          }
        />
        <Route path="/our-story" element={<OurStory />} />
        <Route path="/request-access" element={<RequestAccess />} />
        <Route path="/login" element={<Login />} />
        <Route path="/craftsmanship" element={<Craftsmanship />} />
        <Route path="/sustainability" element={<Sustainability />} />
        <Route path="/press" element={<Press />} />
        <Route path="/shipping-returns" element={<ShippingReturns />} />
        <Route path="/size-guide" element={<SizeGuide />} />
        <Route path="/care-instructions" element={<CareInstructions />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      </main>
      <Footer />
      <Chatbot />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
