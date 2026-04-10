import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useCart } from '../context/CartContext';
import styles from './Navbar.module.css';

const navLinks = [
  { href: '/',           label: 'Home' },
  { href: '/shop',       label: 'Shop' },
  { href: '/shop?cat=dresses',    label: 'Dresses' },
  { href: '/shop?cat=accessories', label: 'Accessories' },
  { href: '/shop?sale=1', label: 'Sale' },
];

export default function Navbar() {
  const router = useRouter();
  const { cartCount, wishlist } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [router.asPath]);

  const isActive = (href) => {
    if (href === '/') return router.pathname === '/';
    return router.asPath.startsWith(href.split('?')[0]) && router.pathname !== '/';
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setSearchOpen(false);
    }
  };

  return (
    <>
      <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
        <div className={styles.inner}>
          {/* Logo */}
          <Link href="/" className={styles.logo}>SAVANNAH</Link>

          {/* Desktop Links */}
          <ul className={styles.links}>
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={`${styles.link} ${isActive(href) ? styles.active : ''}`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Icons */}
          <div className={styles.icons}>
            {/* Search */}
            <button
              className={styles.iconBtn}
              onClick={() => setSearchOpen(o => !o)}
              aria-label="Search"
            >
              <SearchIcon />
            </button>

            {/* Account */}
            <Link href="/profile" className={styles.iconBtn} aria-label="Account">
              <UserIcon />
            </Link>

            {/* Wishlist */}
            <Link href="/profile?tab=wishlist" className={styles.iconBtn} aria-label="Wishlist">
              <HeartIcon />
              {wishlist.length > 0 && (
                <span className={styles.badge}>{wishlist.length}</span>
              )}
            </Link>

            {/* Cart */}
            <Link href="/cart" className={styles.iconBtn} aria-label="Cart">
              <BagIcon />
              {cartCount > 0 && (
                <span className={styles.badge}>{cartCount}</span>
              )}
            </Link>

            {/* Hamburger */}
            <button
              className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`}
              onClick={() => setMenuOpen(o => !o)}
              aria-label="Menu"
            >
              <span /><span /><span />
            </button>
          </div>
        </div>

        {/* Search Bar */}
        {searchOpen && (
          <div className={styles.searchBar}>
            <form onSubmit={handleSearch} className={styles.searchForm}>
              <SearchIcon />
              <input
                autoFocus
                type="text"
                placeholder="Search dresses, bags, accessories…"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className={styles.searchInput}
              />
              <button type="submit" className={styles.searchSubmit}>Search</button>
              <button type="button" className={styles.searchClose} onClick={() => setSearchOpen(false)}>✕</button>
            </form>
          </div>
        )}
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`${styles.mobileOverlay} ${menuOpen ? styles.overlayOpen : ''}`} onClick={() => setMenuOpen(false)} />
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.menuOpen : ''}`}>
        <div className={styles.mobileHeader}>
          <span className={styles.logo}>SAVANNAH</span>
          <button className={styles.closeBtn} onClick={() => setMenuOpen(false)}>✕</button>
        </div>
        <ul className={styles.mobileLinks}>
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={`${styles.mobileLink} ${isActive(href) ? styles.active : ''}`}
              >
                {label}
              </Link>
            </li>
          ))}
          <li className={styles.mobileDivider} />
          <li><Link href="/profile" className={styles.mobileLink}>My Account</Link></li>
          <li><Link href="/profile?tab=wishlist" className={styles.mobileLink}>Wishlist {wishlist.length > 0 && `(${wishlist.length})`}</Link></li>
          <li><Link href="/cart" className={styles.mobileLink}>Cart {cartCount > 0 && `(${cartCount})`}</Link></li>
        </ul>
      </div>

      {/* Spacer */}
      <div style={{ height: 'var(--nav-height)' }} />
    </>
  );
}

// SVG Icons
const SearchIcon = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
    <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
  </svg>
);
const UserIcon = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
  </svg>
);
const HeartIcon = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);
const BagIcon = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/>
    <path d="M16 10a4 4 0 0 1-8 0"/>
  </svg>
);
