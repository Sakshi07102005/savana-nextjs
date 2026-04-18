import { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useCart } from '../context/CartContext';
import { mockOrders } from '../data/products';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';
import styles from '../styles/Profile.module.css';

const tabs = [
  { id: 'profile',  label: 'My Profile',   icon: '👤' },
  { id: 'orders',   label: 'My Orders',    icon: '📦' },
  { id: 'wishlist', label: 'Wishlist',      icon: '🤍' },
  { id: 'address',  label: 'Addresses',    icon: '📍' },
  { id: 'settings', label: 'Settings',     icon: '⚙️' },
];

export default function ProfilePage() {
  const router = useRouter();
  const { wishlist, showToast } = useCart();
  const [activeTab, setActiveTab] = useState(router.query.tab || 'profile');
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      setUser(JSON.parse(userInfo));
    } else {
      router.push('/login');
    }
  }, [router]);

  const handleSignout = () => {
    localStorage.removeItem('userInfo');
    localStorage.removeItem('token');
    router.push('/login');
  };

  if (!user) return <div style={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>Loading...</div>;

  return (
    <>
      <Head><title>My Account — SAVANNAH</title></Head>

      <div className={styles.layout}>
        {/* Sidebar */}
        <aside className={styles.sidebar}>
          <div className={styles.profileCard}>
            <div className={styles.avatar}>{user.name.charAt(0).toUpperCase()}</div>
            <div>
              <p className={styles.name}>{user.name}</p>
              <p className={styles.email}>{user.email}</p>
            </div>
          </div>
          <nav className={styles.nav}>
            {tabs.map(t => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`${styles.navItem} ${activeTab === t.id ? styles.navActive : ''}`}
              >
                <span>{t.icon}</span>
                <span>{t.label}</span>
              </button>
            ))}
            <button className={`${styles.navItem} ${styles.navSignout}`} onClick={handleSignout}>
              <span>🚪</span><span>Sign Out</span>
            </button>
          </nav>
        </aside>

        {/* Content */}
        <div className={styles.content}>
          {activeTab === 'profile' && <ProfileTab showToast={showToast} user={user} />}
          {activeTab === 'orders' && <OrdersTab />}
          {activeTab === 'wishlist' && <WishlistTab wishlist={wishlist} />}
          {activeTab === 'address' && <AddressTab showToast={showToast} />}
          {activeTab === 'settings' && <SettingsTab showToast={showToast} />}
        </div>
      </div>

      <Footer />
    </>
  );
}

function ProfileTab({ showToast, user }) {
  const [firstName, ...restName] = user.name.split(' ');
  const lastName = restName.join(' ');

  return (
    <div className={styles.panel}>
      <h2 className={styles.panelTitle}>My Profile</h2>
      <div className={styles.formGrid}>
        {[['First Name', firstName], ['Last Name', lastName], ['Email', user.email], ['Phone', 'Not provided']].map(([label, val]) => (
          <div key={label} className={styles.formGroup}>
            <label className={styles.label}>{label}</label>
            <input defaultValue={val} className={styles.input} />
          </div>
        ))}
        <div className={styles.formGroup}>
          <label className={styles.label}>Date of Birth</label>
          <input type="date" defaultValue="1995-03-15" className={styles.input} />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>Gender</label>
          <select className={styles.input}>
            <option>Female</option><option>Male</option><option>Non-binary</option><option>Prefer not to say</option>
          </select>
        </div>
      </div>
      <button className="btn-primary" style={{ marginTop: 24 }} onClick={() => showToast('Profile updated ✓')}>
        Save Changes
      </button>
    </div>
  );
}

function OrdersTab() {
  const statusColor = { Delivered: '#2C4A3E', Shipped: '#C9953A', Processing: '#8C7B6B' };

  return (
    <div className={styles.panel}>
      <h2 className={styles.panelTitle}>My Orders</h2>
      {mockOrders.map(order => (
        <div key={order.id} className={styles.orderCard}>
          <div className={styles.orderHead}>
            <div>
              <p className={styles.orderId}>Order #{order.id}</p>
              <p className={styles.orderMeta}>{order.date} · {order.items.length} items · ₹{order.total.toLocaleString('en-IN')}</p>
            </div>
            <span
              className={styles.orderStatus}
              style={{ color: statusColor[order.status], background: `${statusColor[order.status]}18` }}
            >
              {order.status}
            </span>
          </div>
          <div className={styles.orderItems}>
            {order.items.map((item, i) => (
              <div key={i} className={styles.orderItem}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.img} alt={item.name} className={styles.orderImg} />
                <div>
                  <p className={styles.orderItemName}>{item.name}</p>
                  <p className={styles.orderItemMeta}>{item.selectedSize} · {item.selectedColor} · ₹{item.price.toLocaleString('en-IN')}</p>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.orderFooter}>
            <button className={styles.trackBtn}>Track Order →</button>
            <button className={styles.reorderBtn}>Reorder</button>
          </div>
        </div>
      ))}
    </div>
  );
}

function WishlistTab({ wishlist }) {
  return (
    <div className={styles.panel}>
      <h2 className={styles.panelTitle}>Wishlist <span style={{ color: 'var(--muted)', fontSize: 20 }}>({wishlist.length})</span></h2>
      {wishlist.length === 0 ? (
        <div className={styles.emptyWish}>
          <span>🤍</span>
          <p>Your wishlist is empty</p>
          <a href="/shop" className="btn-outline">Explore Products</a>
        </div>
      ) : (
        <div className={styles.wishGrid}>
          {wishlist.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}

function AddressTab({ showToast }) {
  return (
    <div className={styles.panel}>
      <h2 className={styles.panelTitle}>Saved Addresses</h2>
      <div className={styles.addressCard}>
        <span className={styles.defaultBadge}>Default</span>
        <p className={styles.addressName}>Aisha Kapoor</p>
        <p className={styles.addressText}>42, Banjara Hills, Road No. 12<br />Hyderabad, Telangana 500034<br />India · +91 98765 43210</p>
        <div className={styles.addressActions}>
          <button className={styles.editBtn} onClick={() => showToast('Edit address')}>Edit</button>
          <button className={styles.removeAddrBtn} onClick={() => showToast('Address removed')}>Remove</button>
        </div>
      </div>
      <button className="btn-outline" style={{ marginTop: 16 }} onClick={() => showToast('Add new address')}>
        + Add New Address
      </button>
    </div>
  );
}

function SettingsTab({ showToast }) {
  return (
    <div className={styles.panel}>
      <h2 className={styles.panelTitle}>Account Settings</h2>
      <h3 className={styles.settingsSection}>Change Password</h3>
      <div className={styles.formGrid} style={{ maxWidth: 480 }}>
        {['Current Password', 'New Password', 'Confirm Password'].map(l => (
          <div key={l} className={`${styles.formGroup} ${styles.fullWidth}`}>
            <label className={styles.label}>{l}</label>
            <input type="password" className={styles.input} placeholder="••••••••" />
          </div>
        ))}
      </div>
      <button className="btn-primary" style={{ margin: '20px 0 32px' }} onClick={() => showToast('Password updated ✓')}>
        Update Password
      </button>

      <h3 className={styles.settingsSection}>Email Preferences</h3>
      <div className={styles.toggleList}>
        {[
          ['Order updates via email', true],
          ['New arrivals & promotions', true],
          ['Style tips & guides', false],
          ['SMS notifications', false],
        ].map(([label, def]) => (
          <label key={label} className={styles.toggleRow}>
            <span className={styles.toggleLabel}>{label}</span>
            <input type="checkbox" defaultChecked={def} className={styles.toggle} />
          </label>
        ))}
      </div>
    </div>
  );
}
