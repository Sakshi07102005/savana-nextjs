import { useCart } from '../context/CartContext';
import styles from './Toast.module.css';

export default function Toast() {
  const { toast } = useCart();

  return (
    <div className={`${styles.toast} ${toast ? styles.show : ''}`} role="alert" aria-live="polite">
      <span className={styles.icon}>✓</span>
      {toast}
    </div>
  );
}
