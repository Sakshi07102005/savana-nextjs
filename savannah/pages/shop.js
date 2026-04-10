import { useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';
import styles from '../styles/Shop.module.css';

const sortOptions = [
  { value: 'featured',   label: 'Featured' },
  { value: 'price-asc',  label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating',     label: 'Best Rated' },
  { value: 'newest',     label: 'Newest First' },
];

const COLORS = [
  { hex: '#1a1410', name: 'Black' },
  { hex: '#F8F3ED', name: 'Cream', border: true },
  { hex: '#C9953A', name: 'Gold' },
  { hex: '#3D2B1F', name: 'Brown' },
  { hex: '#8B6F5E', name: 'Mocha' },
  { hex: '#D4B8A8', name: 'Blush' },
  { hex: '#2C4A3E', name: 'Forest' },
  { hex: '#7B8FA1', name: 'Slate' },
];

export default function ShopPage({ products, query }) {
  const router = useRouter();
  const { cat, q, sale } = query;

  const [sort, setSort] = useState('featured');
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [priceMax, setPriceMax] = useState(9999);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid4');
  const [activeCategory, setActiveCategory] = useState(cat || 'all');

  const toggleSize = (s) =>
    setSelectedSizes(prev =>
      prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]
    );

  let displayed = [...products];
  if (selectedSizes.length)
    displayed = displayed.filter(p => p.sizes.some(s => selectedSizes.includes(s)));
  if (priceMax < 9999)
    displayed = displayed.filter(p => p.price <= priceMax);
  if (sort === 'price-asc')  displayed.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') displayed.sort((a, b) => b.price - a.price);
  if (sort === 'rating')     displayed.sort((a, b) => b.rating - a.rating);
  if (sort === 'newest')     displayed.sort((a, b) => b.id - a.id);

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    router.push(catId === 'all' ? '/shop' : `/shop?cat=${catId}`);
  };

  const clearFilters = () => {
    setSelectedSizes([]);
    setPriceMax(9999);
    setSort('featured');
    setActiveCategory('all');
    router.push('/shop');
  };

  const gridCls = viewMode === 'grid4'
    ? `${styles.grid} ${styles.grid4}`
    : `${styles.grid} ${styles.grid3}`;

  return (
    <>
      <Head>
        <title>Shop — SAVANNAH</title>
        <meta name="description" content="Browse all Savannah clothing and accessories." />
      </Head>

      <div className={styles.pageHeader}>
        <p className="eyebrow">Our Collection</p>
        <h1 className={styles.pageTitle}>
          {q ? `Search: "${q}"` :
           sale === '1' ? 'Sale Items' :
           activeCategory === 'all' ? 'All Products' :
           categories.find(c => c.id === activeCategory)?.label}
        </h1>
        <p style={{
          fontSize: 11,
          color: 'var(--gold)',
          letterSpacing: 2,
          textTransform: 'uppercase',
          marginTop: 6,
          marginBottom: 4,
        }}>
          ✦ {displayed.length} products loaded via Server-Side Rendering
        </p>
        <div className={styles.catTabs}>
          {categories.map(c => (
            <button
              key={c.id}
              onClick={() => handleCategoryChange(c.id)}
              className={`${styles.catTab} ${activeCategory === c.id ? styles.catActive : ''}`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.layout}>
        <button className={styles.filterToggle} onClick={() => setSidebarOpen(o => !o)}>
          ⚙ Filters {selectedSizes.length > 0 ? `(${selectedSizes.length})` : ''}
        </button>

        {sidebarOpen && (
          <div className={styles.sideOverlay} onClick={() => setSidebarOpen(false)} />
        )}

        <aside className={`${styles.sidebar} ${sidebarOpen ? styles.sideOpen : ''}`}>
          <div className={styles.sideHead}>
            <h3 className={styles.sideTitle}>Filters</h3>
            <button className={styles.clearBtn} onClick={clearFilters}>Clear All</button>
          </div>

          <div className={styles.filterGroup}>
            <h4 className={styles.filterLabel}>Category</h4>
            {categories.map(c => (
              <label key={c.id} className={styles.filterOpt}>
                <input
                  type="radio"
                  name="category"
                  checked={activeCategory === c.id}
                  onChange={() => handleCategoryChange(c.id)}
                />
                <span>{c.label}</span>
              </label>
            ))}
          </div>

          <div className={styles.filterGroup}>
            <h4 className={styles.filterLabel}>Size</h4>
            <div className={styles.sizeBtns}>
              {['XS', 'S', 'M', 'L', 'XL', 'One Size'].map(s => (
                <button
                  key={s}
                  onClick={() => toggleSize(s)}
                  className={`${styles.sizeBtn} ${selectedSizes.includes(s) ? styles.sizeBtnActive : ''}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.filterGroup}>
            <h4 className={styles.filterLabel}>Color</h4>
            <div className={styles.colorSwatches}>
              {COLORS.map(c => (
                <div
                  key={c.name}
                  className={styles.swatch}
                  style={{
                    background: c.hex,
                    border: c.border ? '1px solid #ccc' : 'none',
                  }}
                  title={c.name}
                />
              ))}
            </div>
          </div>

          <div className={styles.filterGroup}>
            <h4 className={styles.filterLabel}>Price Range</h4>
            <div className={styles.priceLabels}>
              <span>₹499</span>
              <span>Up to ₹{priceMax.toLocaleString('en-IN')}</span>
            </div>
            <input
              type="range"
              min="499"
              max="9999"
              value={priceMax}
              onChange={e => setPriceMax(Number(e.target.value))}
              className={styles.priceRange}
            />
          </div>

          <button
            className="btn-primary"
            style={{ width: '100%' }}
            onClick={() => setSidebarOpen(false)}
          >
            Apply ({displayed.length} items)
          </button>
        </aside>

        <div className={styles.products}>
          <div className={styles.shopBar}>
            <p className={styles.count}>{displayed.length} products</p>
            <div className={styles.shopBarRight}>
              <div className={styles.viewModes}>
                <button
                  onClick={() => setViewMode('grid4')}
                  className={`${styles.viewBtn} ${viewMode === 'grid4' ? styles.viewActive : ''}`}
                >
                  ▦
                </button>
                <button
                  onClick={() => setViewMode('grid3')}
                  className={`${styles.viewBtn} ${viewMode === 'grid3' ? styles.viewActive : ''}`}
                >
                  ▤
                </button>
              </div>
              <select
                value={sort}
                onChange={e => setSort(e.target.value)}
                className={styles.sort}
              >
                {sortOptions.map(o => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
          </div>

          {displayed.length === 0 ? (
            <div className={styles.empty}>
              <span>🔍</span>
              <p>No products found</p>
              <button onClick={clearFilters} className="btn-outline">
                Clear Filters
              </button>
            </div>
          ) : (
            <div className={gridCls}>
              {displayed.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
}

// ✅ SSR — runs on server on every request
export async function getServerSideProps(context) {
  const { cat, q, sale } = context.query;
  const { products } = require('../data/products');

  let filtered = [...products];

  if (cat && cat !== 'all') {
    filtered = filtered.filter(p => p.category === cat);
  }
  if (q) {
    const qLower = q.toLowerCase();
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(qLower) ||
      p.tags.some(t => t.includes(qLower)) ||
      p.category.includes(qLower)
    );
  }
  if (sale === '1') {
    filtered = filtered.filter(p => p.oldPrice);
  }

  return {
    props: {
      products: filtered,
      query: context.query,
    },
  };
}