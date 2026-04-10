import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useCart } from '../../context/CartContext';
import ProductCard from '../../components/ProductCard';
import Footer from '../../components/Footer';
import styles from '../../styles/Product.module.css';

export default function ProductPage({ product, related }) {
  const { addToCart, toggleWishlist, isWishlisted } = useCart();
  const router = useRouter();

  const [mainImg, setMainImg] = useState(product?.imgs[0]);
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product?.colorNames[0]);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  if (!product) return null;

  const wishlisted = isWishlisted(product.id);
  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : null;

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) {
      addToCart({ ...product, selectedSize, selectedColor });
    }
  };

  return (
    <>
      <Head>
        <title>{product.name} — SAVANNAH</title>
        <meta name="description" content={product.description} />
      </Head>

      {/* Breadcrumb */}
      <div className={styles.breadcrumb}>
        <Link href="/">Home</Link>
        <span>›</span>
        <Link href="/shop">Shop</Link>
        <span>›</span>
        <Link href={`/collections/${product.category}`}>
          {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
        </Link>
        <span>›</span>
        <span>{product.name}</span>
      </div>

      {/* SSR Label */}
      <div style={{
        background: 'var(--cream)',
        textAlign: 'center',
        padding: '8px',
        fontSize: 11,
        letterSpacing: 2,
        textTransform: 'uppercase',
        color: 'var(--gold)',
        borderBottom: '1px solid var(--border)',
      }}>
        ✦ This page is Server-Side Rendered — data fetched fresh on every visit
      </div>

      {/* Product Layout */}
      <div className={styles.detail}>
        {/* Gallery */}
        <div className={styles.gallery}>
          <div className={styles.thumbs}>
            {product.imgs.map((img, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={i}
                src={img}
                alt={`${product.name} ${i + 1}`}
                className={`${styles.thumb} ${mainImg === img ? styles.thumbActive : ''}`}
                onClick={() => setMainImg(img)}
              />
            ))}
          </div>
          <div className={styles.mainImgWrap}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={mainImg} alt={product.name} className={styles.mainImg} />
            {product.badge && (
              <span className={`${styles.badge} ${product.badge === 'Sale' ? styles.badgeSale : styles.badgeNew}`}>
                {product.badge} {discount && product.badge === 'Sale' ? `${discount}% Off` : ''}
              </span>
            )}
          </div>
        </div>

        {/* Info */}
        <div className={styles.info}>
          <button
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: 'var(--muted)', fontSize: 13, marginBottom: 24,
              padding: 0, display: 'flex', alignItems: 'center', gap: 6,
            }}
            onClick={() => router.back()}
          >
            ← Back
          </button>

          <p className={styles.brand}>Savannah Collection · 2025</p>
          <h1 className={styles.name}>{product.name}</h1>

          <div className={styles.ratingRow}>
            <span className={styles.stars}>
              {'★'.repeat(Math.floor(product.rating))}
              {'☆'.repeat(5 - Math.floor(product.rating))}
            </span>
            <span className={styles.reviewCount}>
              {product.reviews} reviews · {product.rating}/5
            </span>
          </div>

          <div className={styles.priceBox}>
            <span className={styles.price}>
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.oldPrice && (
              <span className={styles.oldPrice}>
                ₹{product.oldPrice.toLocaleString('en-IN')}
              </span>
            )}
            {discount && (
              <span className={styles.saveBadge}>Save {discount}%</span>
            )}
          </div>

          <hr className={styles.divider} />

          {/* Size */}
          <div className={styles.optionGroup}>
            <div className={styles.optionHead}>
              <span className={styles.optionLabel}>Size</span>
              <span className={styles.optionSelected}>{selectedSize}</span>
              <a className={styles.sizeGuide}>Size Guide →</a>
            </div>
            <div className={styles.sizeOptions}>
              {product.sizes.map(s => (
                <button
                  key={s}
                  onClick={() => setSelectedSize(s)}
                  className={`${styles.sizeBtn} ${selectedSize === s ? styles.sizeBtnActive : ''}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Color */}
          <div className={styles.optionGroup}>
            <div className={styles.optionHead}>
              <span className={styles.optionLabel}>Color</span>
              <span className={styles.optionSelected}>{selectedColor}</span>
            </div>
            <div className={styles.colorOptions}>
              {product.colors.map((hex, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedColor(product.colorNames[i])}
                  className={`${styles.colorBtn} ${selectedColor === product.colorNames[i] ? styles.colorBtnActive : ''}`}
                  style={{
                    background: hex,
                    border: hex === '#F8F3ED' ? '1px solid #ccc' : 'none',
                  }}
                  title={product.colorNames[i]}
                />
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className={styles.optionGroup}>
            <span className={styles.optionLabel}>Quantity</span>
            <div className={styles.qtyRow}>
              <button
                className={styles.qtyBtn}
                onClick={() => setQty(q => Math.max(1, q - 1))}
              >
                −
              </button>
              <span className={styles.qtyVal}>{qty}</span>
              <button
                className={styles.qtyBtn}
                onClick={() => setQty(q => q + 1)}
              >
                +
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className={styles.actions}>
            <button
              className={`btn-primary ${styles.addBtn}`}
              onClick={handleAddToCart}
            >
              Add to Cart — ₹{(product.price * qty).toLocaleString('en-IN')}
            </button>
            <button
              className={`${styles.wishBtn} ${wishlisted ? styles.wishlisted : ''}`}
              onClick={() => toggleWishlist(product)}
              aria-label="Wishlist"
            >
              {wishlisted ? '❤️' : '🤍'}
            </button>
          </div>

          <button
            className={styles.buyNow}
            onClick={() => {
              handleAddToCart();
              router.push('/cart');
            }}
          >
            Buy Now
          </button>

          <div className={styles.trust}>
            <p className={styles.trustItem}>🚚 Free shipping on orders above ₹2,999</p>
            <p className={styles.trustItem}>↩️ Easy 30-day returns</p>
            <p className={styles.trustItem}>🌿 Sustainably made</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className={styles.tabs}>
        <div className={styles.tabNav}>
          {['description', 'details', 'reviews'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`${styles.tabBtn} ${activeTab === tab ? styles.tabActive : ''}`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
              {tab === 'reviews' && ` (${product.reviews})`}
            </button>
          ))}
        </div>

        <div className={styles.tabContent}>
          {activeTab === 'description' && (
            <div className={styles.tabPanel}>
              <p className={styles.tabText}>{product.description}</p>
              <ul className={styles.tagList}>
                {product.tags.map(t => (
                  <li key={t} className={styles.tag}>{t}</li>
                ))}
              </ul>
            </div>
          )}
          {activeTab === 'details' && (
            <div className={styles.tabPanel}>
              {[
                ['Material', '100% Premium Linen / Sustainable Fabric'],
                ['Care',     'Hand wash cold · Lay flat to dry'],
                ['Origin',   'Made in India'],
                ['Fit',      "True to size · Model is 5'7\" wearing size S"],
              ].map(([k, v]) => (
                <div key={k} className={styles.detailRow}>
                  <span className={styles.detailKey}>{k}</span>
                  <span className={styles.detailVal}>{v}</span>
                </div>
              ))}
            </div>
          )}
          {activeTab === 'reviews' && (
            <div className={styles.tabPanel}>
              {[
                { name: 'Priya K.',   rating: 5, date: 'Nov 2025', text: 'Absolutely love this! The fabric is so breathable and the fit is perfect.' },
                { name: 'Meera S.',   rating: 5, date: 'Oct 2025', text: 'Beautiful quality and fast shipping. The color is exactly as shown.' },
                { name: 'Ananya R.', rating: 4, date: 'Oct 2025', text: 'Great product! Slightly longer than expected but the quality is wonderful.' },
              ].map((r, i) => (
                <div key={i} className={styles.review}>
                  <div className={styles.reviewHead}>
                    <div className={styles.avatar}>{r.name[0]}</div>
                    <div>
                      <p className={styles.reviewName}>{r.name}</p>
                      <p className={styles.reviewDate}>{r.date}</p>
                    </div>
                    <span className={styles.reviewStars}>{'★'.repeat(r.rating)}</span>
                  </div>
                  <p className={styles.reviewText}>{r.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      <section className={styles.related}>
        <div className={styles.relHead}>
          <p className="eyebrow">You Might Also Like</p>
          <h2 className={styles.relTitle}>Related Products</h2>
        </div>
        <div className={styles.relGrid}>
          {related.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}

// ✅ SSR — replaces getStaticProps + getStaticPaths
export async function getServerSideProps(context) {
  const { id } = context.params;
  const { products } = require('../../data/products');

  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return { notFound: true };
  }

  const related = products
    .filter(p => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  return {
    props: {
      product,
      related,
    },
  };
}