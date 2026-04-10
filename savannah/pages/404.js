import Link from 'next/link';
import styles from '../styles/404.module.css';

export default function NotFound() {
  return (
    <div className={styles.wrap}>
      <p className={styles.code}>404</p>
      <h1 className={styles.title}>Page Not Found</h1>
      <p className={styles.desc}>The page you're looking for doesn't exist or has been moved.</p>
      <div className={styles.actions}>
        <Link href="/" className="btn-primary">Go Home</Link>
        <Link href="/shop" className="btn-outline">Browse Products</Link>
      </div>
    </div>
  );
}
