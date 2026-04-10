import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { useCart } from '../context/CartContext';
import Footer from '../components/Footer';
import styles from '../styles/Cart.module.css';

export default function CartPage() {
  const { cart, removeFromCart, updateQty, cartTotal, showToast } = useCart();
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);

  const discount = promoApplied ? Math.round(cartTotal * 0.1) : 0;
  const shipping = cartTotal > 2999 ? 0 : 199;
  const tax = Math.round((cartTotal - discount) * 0.18);
  const total = cartTotal - discount + shipping + tax;

  const applyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'SAVANNAH10') {
      setPromoApplied(true);
      showToast('Promo code applied! 10% off 🎉');
    } else {
      showToast('Invalid promo code');
    }
  };

  const router = useRouter();

  const handleCheckout = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      showToast("Please login first to checkout! 🛍️");
      router.push("/login");
      return;
    }

    if (cart.length === 0) {
      showToast("No products in cart");
      return;
    }

    try {
      showToast("Creating order...");

      // Some items may not have a valid mongo ID from the static frontend, we will make sure it has a valid 24 character hex
      const validCartItems = cart.map((i, index) => ({
        product: i._id || i.id ? String(i._id || i.id).padStart(24, '0').slice(-24) : "64b0f9f9e4b0000000000000",
        name: i.name || `Product ${index}`,
        qty: i.qty || 1,
        price: i.price || 0,
        img: i.img || ""
      }));

      const orderRes = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          orderItems: validCartItems,
          shippingAddress: { street: "123 Savannah St", city: "NYC", postalCode: "10001", country: "USA" },
          paymentMethod: "Stripe",
          taxPrice: tax || 0,
          shippingPrice: shipping || 0,
          totalPrice: total || 0
        })
      });

      const orderData = await orderRes.json();

      if (orderData._id) {
        router.push(`/checkout?orderId=${orderData._id}`);
      } else {
        showToast("Error creating order: " + (orderData.message || "Unknown error"));
      }
    } catch (e) {
      console.error(e);
      showToast("Network Error.");
    }
  };

  return (
    <>
      <Head><title>Cart — SAVANNAH</title></Head>

      <div className={styles.wrap}>
        {/* Header */}
        <div className={styles.header}>
          <h1 className={styles.title}>Shopping Cart</h1>
          <span className={styles.count}>{cart.length} {cart.length === 1 ? 'item' : 'items'}</span>
        </div>

        {cart.length === 0 ? (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>🛍️</div>
            <h2 className={styles.emptyTitle}>Your cart is empty</h2>
            <p className={styles.emptyDesc}>Looks like you haven't added anything yet.</p>
            <Link href="/shop" className="btn-primary">Continue Shopping</Link>
          </div>
        ) : (
          <div className={styles.layout}>
            {/* Cart Items */}
            <div className={styles.items}>
              {/* Free shipping progress */}
              {cartTotal < 2999 && (
                <div className={styles.shippingBar}>
                  <p className={styles.shippingText}>
                    Add <strong>₹{(2999 - cartTotal).toLocaleString('en-IN')}</strong> more for free shipping!
                  </p>
                  <div className={styles.progressWrap}>
                    <div className={styles.progressFill} style={{ width: `${(cartTotal / 2999) * 100}%` }} />
                  </div>
                </div>
              )}
              {cartTotal >= 2999 && (
                <div className={styles.shippingBar} style={{ background: 'rgba(44,74,62,0.08)', borderColor: 'rgba(44,74,62,0.2)' }}>
                  <p className={styles.shippingText} style={{ color: '#2C4A3E' }}>
                    🎉 You qualify for <strong>free shipping!</strong>
                  </p>
                </div>
              )}

              <div className={styles.itemsHead}>
                <span>Product</span>
                <span>Size</span>
                <span>Qty</span>
                <span style={{ textAlign: 'right' }}>Total</span>
              </div>

              {cart.map(item => (
                <div key={item.key} className={styles.item}>
                  <div className={styles.itemProduct}>
                    <Link href={`/product/${item.id}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.img} alt={item.name} className={styles.itemImg} />
                    </Link>
                    <div className={styles.itemInfo}>
                      <Link href={`/product/${item.id}`} className={styles.itemName}>{item.name}</Link>
                      <p className={styles.itemMeta}>{item.selectedColor}</p>
                      <p className={styles.itemPrice}>₹{item.price.toLocaleString('en-IN')}</p>
                      <button className={styles.removeBtn} onClick={() => removeFromCart(item.key)}>
                        Remove
                      </button>
                    </div>
                  </div>
                  <div className={styles.itemSize}>{item.selectedSize}</div>
                  <div className={styles.itemQty}>
                    <button className={styles.qtyBtn} onClick={() => updateQty(item.key, item.qty - 1)}>−</button>
                    <span>{item.qty}</span>
                    <button className={styles.qtyBtn} onClick={() => updateQty(item.key, item.qty + 1)}>+</button>
                  </div>
                  <div className={styles.itemTotal}>₹{(item.price * item.qty).toLocaleString('en-IN')}</div>
                </div>
              ))}

              <div className={styles.cartActions}>
                <Link href="/shop" className="btn-outline">← Continue Shopping</Link>
              </div>
            </div>

            {/* Order Summary */}
            <div className={styles.summary}>
              <h2 className={styles.sumTitle}>Order Summary</h2>

              <div className={styles.sumRows}>
                <div className={styles.sumRow}>
                  <span>Subtotal</span>
                  <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                </div>
                {promoApplied && (
                  <div className={`${styles.sumRow} ${styles.discount}`}>
                    <span>Discount (SAVANNAH10)</span>
                    <span>−₹{discount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className={styles.sumRow}>
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
                </div>
                <div className={styles.sumRow}>
                  <span>GST (18%)</span>
                  <span>₹{tax.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className={styles.promoRow}>
                <input
                  type="text"
                  placeholder="Promo code (try SAVANNAH10)"
                  value={promoCode}
                  onChange={e => setPromoCode(e.target.value)}
                  className={styles.promoInput}
                  onKeyDown={e => e.key === 'Enter' && applyPromo()}
                />
                <button onClick={applyPromo} className={styles.promoBtn}>Apply</button>
              </div>

              <div className={styles.sumTotal}>
                <span>Total</span>
                <span>₹{total.toLocaleString('en-IN')}</span>
              </div>

              <button
                className={`btn-primary ${styles.checkoutBtn}`}
                onClick={handleCheckout}
              >
                Proceed to Checkout
              </button>

              <p className={styles.secureNote}>🔒 Secure SSL encrypted checkout</p>

              <div className={styles.paymentIcons}>
                {['Visa', 'MC', 'UPI', 'COD'].map(p => (
                  <span key={p} className={styles.payIcon}>{p}</span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </>
  );
}
