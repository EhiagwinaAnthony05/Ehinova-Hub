import { useEffect, useState, useMemo } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Header from './components/Header';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductPage from './pages/ProductPage';
import CheckoutPage from './pages/CheckoutPage';
import PaymentPage from './pages/PaymentPage';
import NotFoundPage from './pages/NotFoundPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AccountPage from './pages/AccountPage';
import LogoutPage from './pages/LogoutPage';
import ProtectedRoute from './components/ProtectedRoute';
import { products as productData } from './data/products';
import './App.css';

export default function App() {
const location = useLocation();
const navigate = useNavigate();
const [menuOpen, setMenuOpen] = useState(false);
const [query, setQuery] = useState('');
const [category, setCategory] = useState('All templates');
const [sort, setSort] = useState('featured');
const [wishlist, setWishlist] = useState([2]);
const [selectedProduct, setSelectedProduct] = useState(null);
const [cartOpen, setCartOpen] = useState(false);
const [cart, setCart]= useState([]);
const [currentPage, setCurrentPage] = useState(1);


const PRODUCTS_PER_PAGE = 6;



const visibleProducts = useMemo(() => {
  const phrase = query.trim().toLowerCase();
  

  const filtered = productData.filter((product) => {
     const matchCategory = category === 'All templates' || product.category === category;
     const searchable = `${product.name} ${product.category} ${product.description} ${product.tech.join(' ')}`.toLowerCase();
     return matchCategory && searchable.includes(phrase);
  
  });
  return [...filtered].sort((a, b) => {
    if (sort ==='price-low') return a.price - b.price;
    if (sort === 'price-high') return b.price -a.price;
    if (sort === 'rating') return b.rating - a.rating;
    if (sort === 'newest') return b.id - a.id;
    return Number(Boolean(b.badge)) - Number(Boolean(a.badge));
  });
}, [query, category, sort]);

const firstIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
const lastIndex = firstIndex + PRODUCTS_PER_PAGE;


const currentProducts = visibleProducts.slice(firstIndex, lastIndex);

const totalPages = Math.ceil(
  visibleProducts.length / PRODUCTS_PER_PAGE
);

const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
const isHomeRoute = location.pathname === '/';

useEffect(() => {
  setMenuOpen(false);
  setSelectedProduct(null);

  const scrollToLocation = () => {
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        element.scrollIntoView({behavior: 'smooth', block: 'start'});
        return;
      } 
    }
    window.scrollTo({top:0, behavior: 'smooth', block:'start'});
  };

  const timer = window.setTimeout(scrollToLocation, 0);
  return () => window.clearTimeout(timer);
}, [location.pathname, location.hash]);

useEffect(() => {
  setCurrentPage(1);
}, [query, category, sort]);

 const toggleWishlist = (id) =>{
  setWishlist((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
 };

 const addToCart = (product, openDrawer = true ) => {
  const cartKey = `${product.id}-${product.license || 'standard'}`;
  setCart((current) => {
    const existing = current.find((item) => item.cartKey ===cartKey);
    if (existing) {
      return current.map((item) => (
        item.cartKey === cartKey
      ?{ ...item, quantity: item.quantity + 1 }
      : item
));
    }
    return [...current, { ...product, cartKey, quantity: 1 }];
 });
 if (openDrawer) setCartOpen(true);
 };

 const changeQuantity = (cartKey, amount) =>{
  setCart((current) => current
.map((item) => item.cartKey === cartKey ? { ...item, quantity: item.quantity + amount} : item)
  .filter((item) => item.quantity > 0));
};

const goToCheckout = () => {
  setCartOpen(false);
  navigate('/checkout');
};

  return (
    <div className={`app-shell ${isHomeRoute ? '' : 'inner-route-shell'}`}>
      <Header
        cartCount={cartCount}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        openCart={() => setCartOpen(true)}
        />

      <Routes>
        <Route 
        path="/"
        element={(
          <HomePage
          products={currentProducts}
          currentPage={currentPage}
          totalPages={totalPages}
          setCurrentPage={setCurrentPage}
          query={query}
          setQuery={setQuery}
          category={category}
          setCategory={setCategory}
          sort={sort}
          setSort={setSort}
          wishlist={wishlist}
          onWishlist={toggleWishlist}
          onPreview={setSelectedProduct}
          onAdd={addToCart}
           />
        )}
        />
        <Route 
        path="/templates/:slug"
        element={(
          <ProductPage
          products={productData}
          wishlist={wishlist}
          onWishlist={toggleWishlist}
          onPreview={setSelectedProduct}
          onAdd={addToCart}
           />
        )}
        />
        <Route path="/login" element={<LoginPage/>}/>
        <Route path="/register" element={<RegisterPage/>}/>
        <Route path="/signup" element={<RegisterPage/>}/>
        <Route path="/logout" element={<LogoutPage/>}/>
        <Route
        path="/account"
        element={(
          <ProtectedRoute>
            <AccountPage/>
          </ProtectedRoute>
        )}
        />
        <Route 
        path="/checkout" 
        element={(
          <ProtectedRoute>
            <CheckoutPage 
            items={cart}
            onIncrement={(id) => changeQuantity(id,1)}
            onDecrement={(id) => changeQuantity(id, -1)}
            onRemove={(cartKey) => setCart((current) => current.filter((item) => item.cartKey !== cartKey))}
            />
          </ProtectedRoute>
        )}
        />
        <Route
        path="/payment"
        element={(
          <ProtectedRoute>
            <PaymentPage item={cart}/>
          </ProtectedRoute>
        )} 
        />
        <Route path="*" element={<NotFoundPage/>}/>
      </Routes>
      <Footer />

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} onAdd={addToCart} />
      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onIncrement={(id) => changeQuantity(id, 1)}
        onDecrement={(id) => changeQuantity(id, -1)}
        onRemove={(cartKey) => setCart((current) => current.filter((item) => item.cartKey !== cartKey))}
        onCheckout={goToCheckout}
      />
    </div>
  );
}