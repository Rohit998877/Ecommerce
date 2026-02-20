// src/App.jsx
import { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./firebase";
import { collection, getDocs } from "firebase/firestore";
import { db } from "./firebase";
import FeedbackPage from "./components/Feedback.Page";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";
import CartPage from "./components/CartPage";
import CheckoutPage from "./components/CheckoutPage";
import PaymentPage from "./components/PaymentPage";
import Footer from "./components/Footer";
import OrderHistory from "./components/OrderHistory";
import LoginPage from "./components/LoginPage";
import "./App.css";

function App() {
  const navigate = useNavigate();
  /* ================= SEARCH ================= */
  const handleSearch = (query) => {
    if (!query || !query.trim()) {
      // 🔥 If empty, show all products
      setProducts(allProducts);
      return;
    }

    const filtered = allProducts.filter((item) =>
      (
        item.title?.toLowerCase() +
        " " +
        item.name?.toLowerCase() +
        " " +
        item.brand?.toLowerCase() +
        " " +
        item.caption?.toLowerCase()
      ).includes(query.toLowerCase()),
    );

    setProducts(filtered);
  };
  /* ================= STATE ================= */
  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);

  /* ================= AUTH ================= */
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, setUser);
    return () => unsub();
  }, []);

  const logout = async () => {
    await signOut(auth);
  };

  /* ================= FETCH PRODUCTS FROM FIREBASE ================= */
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const snapshot = await getDocs(collection(db, "products"));
        const productList = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setProducts(productList);
        setAllProducts(productList);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  /* ================= CATEGORY FILTER ================= */
  const handleCategoryChange = (category) => {
    navigate("/");

    if (category === "all") {
      setProducts(allProducts);
      return;
    }

    const filtered = allProducts.filter(
      (item) =>
        item.category &&
        item.category.toLowerCase().trim() === category.toLowerCase().trim(),
    );

    setProducts(filtered);
  };

  /* ================= ADD TO CART ================= */
  const addToCart = (product, size) => {
    if (!size) {
      alert("Please select size");
      return;
    }

    const exists = cart.find(
      (item) => item.id === product.id && item.size === size,
    );

    if (exists) {
      setCart(
        cart.map((item) =>
          item.id === product.id && item.size === size
            ? { ...item, qty: item.qty + 1 }
            : item,
        ),
      );
    } else {
      setCart([...cart, { ...product, size, qty: 1 }]);
    }
  };

  const increaseQty = (id, size) => {
    setCart(
      cart.map((item) =>
        item.id === id && item.size === size
          ? { ...item, qty: item.qty + 1 }
          : item,
      ),
    );
  };

  const decreaseQty = (id, size) => {
    setCart(
      cart
        .map((item) =>
          item.id === id && item.size === size
            ? { ...item, qty: item.qty - 1 }
            : item,
        )
        .filter((item) => item.qty > 0),
    );
  };

  const removeFromCart = (id, size) => {
    setCart(cart.filter((item) => !(item.id === id && item.size === size)));
  };

  /* ================= CLEAR CART (used after successful payment) ================= */
  const clearCart = () => {
    setCart([]);
  };

  return (
    <>
      <Navbar
        onCategoryChange={handleCategoryChange}
        onSearch={handleSearch} // 🔥 ADD THIS
        cartCount={cart.reduce((sum, i) => sum + i.qty, 0)}
        user={user}
        logout={logout}
      />
      <Routes>
        <Route path="/feedback" element={<FeedbackPage />} />
        <Route
          path="/"
          element={
            <>
              <Hero onSearch={handleSearch} />
              <div className="productsGrid">
                {products.length === 0 ? (
                  <h2 style={{ padding: "40px" }}>No products found</h2>
                ) : (
                  products.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      addToCart={addToCart}
                    />
                  ))
                )}
              </div>
            </>
          }
        />
        <Route path="/orders" element={<OrderHistory />} />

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

        <Route path="/checkout" element={<CheckoutPage cart={cart} />} />

        <Route
          path="/payment"
          element={
            <PaymentPage
              clearCart={clearCart} // ✅ pass clearer
            />
          }
        />
        <Route path="/login" element={<LoginPage></LoginPage>}/>
      </Routes>

      <Footer />
    </>
  );
}

export default App;
