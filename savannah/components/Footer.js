import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      {/* Newsletter */}
      <div className={styles.newsletter}>
        <div className={styles.nlText}>
          <p className={styles.nlEye}>Stay Ahead</p>
          <h2 className={styles.nlTitle}>Join the <em>Savannah</em> Circle</h2>
          <p className={styles.nlDesc}>50,000+ women receive exclusive first-looks, member discounts, and curated style guides every week.</p>
        </div>
        <form className={styles.nlForm} onSubmit={e => e.preventDefault()}>
          <input type="email" placeholder="Your email address" className={styles.nlInput} />
          <button type="submit" className="btn-primary">Subscribe</button>
        </form>
      </div>

      {/* Links */}
      <div className={styles.main}>
        <div className={styles.brand}>
          <Link href="/" className={styles.logo}>SAVANNAH</Link>
          <p className={styles.brandDesc}>Aesthetic women's clothing and accessories. Crafting confidence through timeless fashion, every season.</p>
          <div className={styles.socials}>
            {['Instagram', 'Pinterest', 'TikTok'].map(s => (
              <a key={s} href="#" className={styles.social}>{s[0]}</a>
            ))}
          </div>
        </div>
        <div className={styles.cols}>
          {[
            { title: 'Shop', links: ['New Arrivals', 'Collections', 'Dresses', 'Accessories', 'Sale'] },
            { title: 'Help',  links: ['Size Guide', 'Returns', 'Shipping', 'Track Order', 'Contact'] },
            { title: 'About', links: ['Our Story', 'Sustainability', 'Careers', 'Press', 'Affiliates'] },
          ].map(({ title, links }) => (
            <div key={title} className={styles.col}>
              <h4 className={styles.colTitle}>{title}</h4>
              <ul>
                {links.map(l => (
                  <li key={l}>
                    <Link href="/shop" className={styles.colLink}>{l}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.bottom}>
        <p>© 2025 Savannah. All rights reserved.</p>
        <div className={styles.bottomLinks}>
          <a href="#">Privacy Policy</a>
          <span>·</span>
          <a href="#">Terms of Service</a>
          <span>·</span>
          <a href="#">Cookie Settings</a>
        </div>
      </div>
    </footer>
  );
}
