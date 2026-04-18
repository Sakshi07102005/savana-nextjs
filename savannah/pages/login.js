import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useCart } from '../context/CartContext';
import { GoogleLogin } from '@react-oauth/google';
import styles from '../styles/Login.module.css';

export default function LoginPage() {
  const router = useRouter();
  const { showToast } = useCart();
  const [tab, setTab] = useState('login');
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', password: '', confirm: '',
  });

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const switchTab = (newTab) => {
    if (newTab === tab) return;
    setTab(newTab);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: form.email, password: form.password })
      });
      const data = await res.json();

      if (res.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('userInfo', JSON.stringify(data));
        showToast('Welcome back! ✨');
        setTimeout(() => router.push('/cart'), 1000);
      } else {
        showToast(data.message || 'Invalid email or password');
      }
    } catch (err) {
      showToast('Network error, please try again.');
    }
  };

  const handleGoogleAuth = async (credentialResponse) => {
    try {
      const res = await fetch('http://localhost:5000/api/users/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: credentialResponse.credential })
      });
      const data = await res.json();

      if (res.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('userInfo', JSON.stringify(data));
        showToast('Signed in with Google! ✨');
        setTimeout(() => router.push('/cart'), 1000);
      } else {
        showToast(data.message || 'Google Sign-In failed');
      }
    } catch (err) {
      showToast('Network error with Google verification.');
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) {
      showToast('Passwords do not match');
      return;
    }

    try {
      const res = await fetch('http://localhost:5000/api/users/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `${form.firstName} ${form.lastName}`,
          email: form.email,
          password: form.password
        })
      });
      const data = await res.json();

      if (res.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('userInfo', JSON.stringify(data));
        showToast('Account created! Welcome 🌟');
        setTimeout(() => router.push('/cart'), 1000);
      } else {
        showToast(data.message || 'Error creating account');
      }
    } catch (err) {
      showToast('Network error, please try again.');
    }
  };

  return (
    <>
      <Head>
        <title>{tab === 'login' ? 'Sign In' : 'Create Account'} — SAVANNAH</title>
      </Head>

      <div className={styles.page}>

        {/* Left Visual Panel - slides based on tab */}
        <div className={`${styles.visual} ${tab === 'signup' ? styles.visualShift : ''}`}>
          <div className={styles.visualOverlay} />
          <div className={styles.visualContent}>
            <p className={styles.visualEye}>Savannah · 2025</p>
            <h2 className={styles.visualTitle}>
              {tab === 'login' ? (
                <>Fashion is<br /><em>Self Expression</em></>
              ) : (
                <>Join the<br /><em>Savannah</em><br />Circle</>
              )}
            </h2>
            <p className={styles.visualDesc}>
              {tab === 'login'
                ? 'Welcome back! Sign in to access your curated wardrobe and exclusive member offers.'
                : '50,000+ women discovering aesthetic, sustainable fashion curated just for them.'}
            </p>
            <div className={styles.visualFeatures}>
              {[
                'Exclusive early access to collections',
                'Member-only discounts & offers',
                'Free shipping on every order',
              ].map(f => (
                <div key={f} className={styles.feature}>
                  <span className={styles.featureCheck}>✓</span>
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className={`${styles.formSide} ${tab === 'signup' ? styles.formSideShift : ''}`}>
          <div className={styles.formWrap}>

            <Link href="/" className={styles.logo}>SAVANNAH</Link>
            <p className={styles.subtitle}>Your style, your story</p>

            {/* Pill Tab Switcher */}
            <div className={styles.tabPill}>
              <div
                className={styles.tabIndicator}
                style={{ left: tab === 'login' ? '4px' : 'calc(50% + 0px)' }}
              />
              <button
                className={`${styles.pillBtn} ${tab === 'login' ? styles.pillActive : ''}`}
                onClick={() => switchTab('login')}
              >
                Sign In
              </button>
              <button
                className={`${styles.pillBtn} ${tab === 'signup' ? styles.pillActive : ''}`}
                onClick={() => switchTab('signup')}
              >
                Create Account
              </button>
            </div>

            {/* Sliding Form Container */}
            <div className={styles.slideContainer}>
              <div
                className={styles.slideTrack}
                style={{ transform: tab === 'signup' ? 'translateX(-50%)' : 'translateX(0%)' }}
              >

                {/* LOGIN FORM */}
                <div className={styles.slidePanel}>
                  <form onSubmit={handleLogin} className={styles.form}>
                    <div className={styles.field}>
                      <label className={styles.fieldLabel}>Email Address</label>
                      <input
                        type="email" required
                        value={form.email}
                        onChange={e => update('email', e.target.value)}
                        placeholder="you@example.com"
                        className={styles.fieldInput}
                        tabIndex={tab === 'login' ? 0 : -1}
                      />
                    </div>
                    <div className={styles.field}>
                      <label className={styles.fieldLabel}>Password</label>
                      <input
                        type="password" required
                        value={form.password}
                        onChange={e => update('password', e.target.value)}
                        placeholder="••••••••"
                        className={styles.fieldInput}
                        tabIndex={tab === 'login' ? 0 : -1}
                      />
                    </div>
                    <div className={styles.forgotRow}>
                      <a className={styles.forgot}>Forgot password?</a>
                    </div>
                    <button type="submit" className={styles.submitBtn} tabIndex={tab === 'login' ? 0 : -1}>
                      Sign In →
                    </button>
                    <div className={styles.divider}><span>or continue with</span></div>
                    <div style={{ display: 'flex', justifyContent: 'center', marginTop: 16, marginBottom: 16 }}>
                      <GoogleLogin 
                        onSuccess={handleGoogleAuth}
                        onError={() => showToast('Google login failed')}
                        theme="outline"
                        text="continue_with"
                        shape="pill"
                      />
                    </div>
                    <p className={styles.switchText}>
                      Don't have an account?{' '}
                      <button type="button" className={styles.switchLink} onClick={() => switchTab('signup')}>
                        Create one →
                      </button>
                    </p>
                  </form>
                </div>

                {/* SIGNUP FORM */}
                <div className={styles.slidePanel}>
                  <form onSubmit={handleSignup} className={styles.form}>
                    <div className={styles.twoCol}>
                      <div className={styles.field}>
                        <label className={styles.fieldLabel}>First Name</label>
                        <input
                          required value={form.firstName}
                          onChange={e => update('firstName', e.target.value)}
                          placeholder="Aisha"
                          className={styles.fieldInput}
                          tabIndex={tab === 'signup' ? 0 : -1}
                        />
                      </div>
                      <div className={styles.field}>
                        <label className={styles.fieldLabel}>Last Name</label>
                        <input
                          required value={form.lastName}
                          onChange={e => update('lastName', e.target.value)}
                          placeholder="Kapoor"
                          className={styles.fieldInput}
                          tabIndex={tab === 'signup' ? 0 : -1}
                        />
                      </div>
                    </div>
                    <div className={styles.field}>
                      <label className={styles.fieldLabel}>Email Address</label>
                      <input
                        type="email" required value={form.email}
                        onChange={e => update('email', e.target.value)}
                        placeholder="you@example.com"
                        className={styles.fieldInput}
                        tabIndex={tab === 'signup' ? 0 : -1}
                      />
                    </div>
                    <div className={styles.field}>
                      <label className={styles.fieldLabel}>Password</label>
                      <input
                        type="password" required value={form.password}
                        onChange={e => update('password', e.target.value)}
                        placeholder="Min. 8 characters"
                        className={styles.fieldInput}
                        tabIndex={tab === 'signup' ? 0 : -1}
                      />
                    </div>
                    <div className={styles.field}>
                      <label className={styles.fieldLabel}>Confirm Password</label>
                      <input
                        type="password" required value={form.confirm}
                        onChange={e => update('confirm', e.target.value)}
                        placeholder="••••••••"
                        className={styles.fieldInput}
                        tabIndex={tab === 'signup' ? 0 : -1}
                      />
                    </div>
                    <button type="submit" className={styles.submitBtn} tabIndex={tab === 'signup' ? 0 : -1}>
                      Create Account →
                    </button>
                    <p className={styles.terms}>
                      By signing up you agree to our{' '}
                      <a href="#">Terms</a> &amp; <a href="#">Privacy Policy</a>
                    </p>
                    <p className={styles.switchText}>
                      Already have an account?{' '}
                      <button type="button" className={styles.switchLink} onClick={() => switchTab('login')}>
                        Sign in →
                      </button>
                    </p>
                  </form>
                </div>

              </div>
            </div>
          </div>
        </div>

      </div>
    </>
  );
}

const GoogleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 48 48" style={{ flexShrink: 0 }}>
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
  </svg>
);