import { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import ProductCard from "./components/ProductCard";
import CartPage from "./components/CartPage";
import CheckoutPage from "./components/CheckoutPage";
import AuthModal from "./components/AuthModal";
import OrderSuccess from "./components/OrderSuccess";
import Feedback from "./components/Feedback";

import productsData from "./data/productData";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./firebase";

import productStyles from "./components/ProductCard.module.css";

function App() {
  const navigate = useNavigate();

  /* ===== STATE ===== */
  const [products, setProducts] = useState(productsData);
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);

  const [showAuth, setShowAuth] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  /* ===== AUTH ===== */
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, setUser);
    return () => unsub();
  }, []);

  /* ===== SEARCH ===== */
  const handleSearch = (query) => {
    if (!query.trim()) {
      setProducts(productsData);
      return;
    }

    setProducts(
      productsData.filter(
        (p) =>
          p.title.toLowerCase().includes(query.toLowerCase()) ||
          p.brand.toLowerCase().includes(query.toLowerCase()),
      ),
    );
  };

  /* ===== CART LOGIC ===== */
  const addToCart = (product) => {
    const exists = cart.find((i) => i.id === product.id);

    setCart(
      exists
        ? cart.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i))
        : [...cart, { ...product, qty: 1 }],
    );
  };

  const increaseQty = (id) => {
    setCart(cart.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i)));
  };

  const decreaseQty = (id) => {
    setCart(
      cart
        .map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0),
    );
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((i) => i.id !== id));
  };

  return (
    <>
      {/* NAVBAR */}
      <Navbar
        user={user}
        openAuth={() => setShowAuth(true)}
        logout={() => signOut(auth)}
        cartCount={cart.reduce((s, i) => s + i.qty, 0)}
      />

      {/* ROUTES (ONLY ROUTES HERE) */}
      <Routes>
        {/* HOME */}
        <Route
          path="/"
          element={
            <>
              <Hero onSearch={handleSearch} />
              <div className={productStyles.grid}>
                {products.map((product, index) => (
                  <ProductCard
                    key={`${product.id}-${index}`}
                    product={product}
                    onAdd={addToCart}
                  />
                ))}
              </div>
            </>
          }
        />

        {/* CART */}
        <Route
          path="/cart"
          element={
            <CartPage
              cart={cart}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
              removeFromCart={removeFromCart}
              goCheckout={() => navigate("/checkout")}
            />
          }
        />

        {/* CHECKOUT */}
        <Route
          path="/checkout"
          element={
            <CheckoutPage
              cart={cart}
              onFinish={() => {
                setCart([]);
                setShowSuccess(true);
                navigate("/");
              }}
            />
          }
        />

        {/* FEEDBACK */}
        <Route path="/feedback" element={<Feedback />} />
      </Routes>

      {/* MODALS (OUTSIDE ROUTES) */}
      {showAuth && <AuthModal close={() => setShowAuth(false)} />}

      {showSuccess && <OrderSuccess close={() => setShowSuccess(false)} />}
        <Footer />

    </>
  );
}

export default App;
