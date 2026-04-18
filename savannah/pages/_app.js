import { CartProvider } from '../context/CartContext';
import { GoogleOAuthProvider } from '@react-oauth/google';
import Navbar from '../components/Navbar';
import Toast from '../components/Toast';
import '../styles/globals.css';
import { useEffect } from 'react';
import { useRouter } from 'next/router';

export default function App({ Component, pageProps }) {
  const router = useRouter();

  // Page transition scroll-to-top
  useEffect(() => {
    const handleRouteChange = () => window.scrollTo({ top: 0, behavior: 'instant' });
    router.events.on('routeChangeComplete', handleRouteChange);
    return () => router.events.off('routeChangeComplete', handleRouteChange);
  }, [router]);

  return (
    <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID}>
      <CartProvider>
        <Navbar />
        <main className="page-enter" key={router.asPath}>
          <Component {...pageProps} />
        </main>
        <Toast />
      </CartProvider>
    </GoogleOAuthProvider>
  );
}
