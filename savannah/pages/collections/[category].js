import Head from 'next/head';
import Link from 'next/link';
import ProductCard from '../../components/ProductCard';
import Footer from '../../components/Footer';

const categoryMeta = {
  dresses: {
    label: 'Dresses',
    desc: 'Elegant silhouettes for every occasion.',
    img: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1200&q=80',
  },
  tops: {
    label: 'Tops & Blouses',
    desc: 'Effortless tops for day to night.',
    img: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1200&q=80',
  },
  bottoms: {
    label: 'Bottoms',
    desc: 'Skirts and trousers that move with you.',
    img: 'https://images.unsplash.com/photo-1583744946564-b52d01a7f418?w=1200&q=80',
  },
  accessories: {
    label: 'Accessories',
    desc: 'The finishing touch to every look.',
    img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=1200&q=80',
  },
};

export default function CollectionPage({ products, category, meta, totalCount }) {
  return (
    <>
      <Head>
        <title>{meta.label} Collection — SAVANNAH</title>
        <meta name="description" content={meta.desc} />
      </Head>

      {/* Hero Banner */}
      <div style={{ position: 'relative', height: 340, overflow: 'hidden' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={meta.img}
          alt={meta.label}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(26,20,10,0.8) 0%, rgba(26,20,10,0.2) 60%, transparent 100%)',
          display: 'flex', flexDirection: 'column',
          justifyContent: 'flex-end', padding: '40px 48px',
        }}>
          {/* Breadcrumb */}
          <p style={{
            fontSize: 11, letterSpacing: 2, textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.6)', marginBottom: 12,
          }}>
            <Link href="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</Link>
            {' › '}
            <Link href="/shop" style={{ color: 'inherit', textDecoration: 'none' }}>Shop</Link>
            {' › '}
            {meta.label}
          </p>

          <h1 style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(36px, 5vw, 64px)',
            fontWeight: 300, color: '#fff', marginBottom: 10, lineHeight: 1.1,
          }}>
            {meta.label}
          </h1>

          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.7)', marginBottom: 16 }}>
            {meta.desc}
          </p>

          <span style={{
            display: 'inline-block',
            background: '#C9953A',
            color: '#fff',
            fontSize: 10,
            letterSpacing: 2,
            textTransform: 'uppercase',
            padding: '5px 16px',
            width: 'fit-content',
          }}>
            {totalCount} pieces · Server-Side Rendered
          </span>
        </div>
      </div>

      {/* Category Tab Navigation */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        borderBottom: '1px solid #E8DECE',
        background: '#F8F3ED',
        overflowX: 'auto',
      }}>
        {Object.entries(categoryMeta).map(([key, val]) => (
          <Link
            key={key}
            href={`/collections/${key}`}
            style={{
              padding: '16px 32px',
              fontSize: 11,
              letterSpacing: 2,
              textTransform: 'uppercase',
              color: key === category ? '#C9953A' : '#8C7B6B',
              textDecoration: 'none',
              borderBottom: key === category
                ? '2px solid #C9953A'
                : '2px solid transparent',
              whiteSpace: 'nowrap',
              transition: 'all 0.2s',
            }}
          >
            {val.label}
          </Link>
        ))}
      </div>

      {/* Products */}
      <div style={{
        maxWidth: 1440,
        margin: '0 auto',
        padding: '48px 48px 80px',
      }}>

        {/* SSR Info Bar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 32,
          paddingBottom: 16,
          borderBottom: '1px solid #E8DECE',
        }}>
          <p style={{ fontSize: 13, color: '#8C7B6B' }}>
            {totalCount} products in {meta.label}
          </p>
          <p style={{
            fontSize: 11,
            color: '#C9953A',
            letterSpacing: 1.5,
            textTransform: 'uppercase',
          }}>
            ✦ Server-Side Rendered
          </p>
        </div>

        {products.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <p style={{ fontSize: 32, marginBottom: 16 }}>🛍️</p>
            <p style={{ fontSize: 16, color: '#8C7B6B', marginBottom: 24 }}>
              No products in this collection yet.
            </p>
            <Link href="/shop" style={{
              display: 'inline-block',
              padding: '14px 32px',
              background: '#3D2B1F',
              color: '#fff',
              fontSize: 11,
              letterSpacing: 2,
              textTransform: 'uppercase',
              textDecoration: 'none',
            }}>
              Browse All Products
            </Link>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 24,
          }}>
            {products.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>

      <Footer />
    </>
  );
}

// ✅ SSR — fetches category products fresh on every request
export async function getServerSideProps(context) {
  const { category } = context.params;
  const { products } = require('../../data/products');

  const meta = categoryMeta[category];

  if (!meta) {
    return { notFound: true };
  }

  const filtered = products.filter(p => p.category === category);

  return {
    props: {
      products: filtered,
      category,
      meta,
      totalCount: filtered.length,
    },
  };
}
