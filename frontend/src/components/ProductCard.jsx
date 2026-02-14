import styles from "./ProductCard.module.css";

const ProductCard = ({ product, onAdd }) => {
  return (
    <div className={styles.card}>
      {/* IMAGE */}
      <div className={styles.imageWrapper}>
        <img src={product.image} alt={product.title} className={styles.image} />
      </div>

      {/* CONTENT */}
      <div className={styles.content}>
        <p className={styles.brand}>{product.brand}</p>
        <h3 className={styles.title}>{product.title}</h3>
        <p className={styles.price}>₹{product.price}</p>
      </div>

      {/* BUTTON */}
      <button className={styles.cartBtn} onClick={() => onAdd(product)}>
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
