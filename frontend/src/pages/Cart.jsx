import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cart } = useContext(CartContext);

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Cart</h2>
      {cart.map((c, i) => (
<div className="productCard">
  {/* IMAGE */}
  <div className="imageWrapper">
    <img
      src={product.image}
      alt={product.title}
      onError={(e) => {
        e.target.onerror = null;
        e.target.src = "/no-image.png";
      }}
      className="productImage"
    />
  </div>

  {/* BRAND */}
  <p className="brand">{product.brand}</p>

  {/* NAME */}
  <h3 className="title" title={product.title}>
    {product.title}
  </h3>

  {/* PRICE */}
  <p className="price">₹{product.price}</p>

  {/* BUTTON */}
  <button className="addBtn">Add to Cart</button>
</div>
      ))}
    </div>
  );
};

export default Cart;
