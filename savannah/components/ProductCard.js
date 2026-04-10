import Link from 'next/link';
import { useCart } from '../context/CartContext';
import styles from './ProductCard.module.css';

export default function ProductCard({ product, variant = 'default' }) {
  const { addToCart, toggleWishlist, isWishlisted } = useCart();
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      ...product,
      selectedSize: product.sizes[0],
      selectedColor: product.colorNames[0],
    });
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : null;

  return (
    <Link href={`/product/${product.id}`} className={`${styles.card} ${styles[variant]}`}>
      <div className={styles.imageWrap}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.img}
          alt={product.name}
          className={styles.image}
          loading="lazy"
        />
        {product.badge && (
          <span className={`${styles.badge} ${product.badge === 'Sale' ? styles.badgeSale : styles.badgeNew}`}>
            {product.badge}
          </span>
        )}

        {/* Hover Actions */}
        <div className={styles.actions}>
          <button className={styles.cartBtn} onClick={handleAddToCart}>
            Add to Cart
          </button>
          <button
            className={`${styles.wishBtn} ${wishlisted ? styles.wishlisted : ''}`}
            onClick={handleWishlist}
            aria-label="Wishlist"
          >
            <HeartIcon filled={wishlisted} />
          </button>
        </div>
      </div>

      <div className={styles.info}>
        <p className={styles.name}>{product.name}</p>
        <div className={styles.priceRow}>
          <span className={styles.price}>₹{product.price.toLocaleString('en-IN')}</span>
          {product.oldPrice && (
            <>
              <span className={styles.oldPrice}>₹{product.oldPrice.toLocaleString('en-IN')}</span>
              <span className={styles.discount}>-{discount}%</span>
            </>
          )}
        </div>
        <div className={styles.rating}>
          <span className={styles.stars}>{'★'.repeat(Math.floor(product.rating))}</span>
          <span className={styles.ratingCount}>({product.reviews})</span>
        </div>
      </div>
    </Link>
  );
}

const HeartIcon = ({ filled }) => (
  <svg width="16" height="16" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);
