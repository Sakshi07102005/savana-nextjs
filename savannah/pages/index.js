import Head from 'next/head';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';
import styles from '../styles/Home.module.css';

const marqueeItems = [
  'Free Shipping over ₹2,999',
  'New Collection Available',
  'Easy 30-Day Returns',
  'Exclusive Member Offers',
  'Sustainably Made',
  'Secure Payments',
];

export default function HomePage() {
  const [products, setProducts] = useState([]);

  // 🔥 FETCH FROM BACKEND
  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then(res => res.json())
      .then(data => {
        console.log("API DATA:", data);
        setProducts(data.products || []);
      })
      .catch(err => console.error("Error fetching:", err));
  }, []);

  const featured = products.slice(0, 8);
  const bestSellers = products.filter(p => p.rating >= 4.7).slice(0, 4);

  return (
    <>
      <Head>
        <title>SAVANNAH — Aesthetic Women's Fashion</title>
        <meta name="description" content="Curated aesthetic clothing and accessories for women." />
      </Head>

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <h1>Discover Your Style</h1>
          <Link href="/shop">Shop Now →</Link>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className={styles.section}>
        <h2>Trending Now</h2>

        {products.length === 0 ? (
          <p>Loading products...</p>
        ) : (
          <div className={styles.grid4}>
            {featured.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        )}
      </section>

      {/* BEST SELLERS */}
      <section className={styles.section}>
        <h2>Best Sellers</h2>

        <div className={styles.grid4}>
          {bestSellers.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}