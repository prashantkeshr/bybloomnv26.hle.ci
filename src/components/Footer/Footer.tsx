import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const FOOTER_LINKS = {
  'Baby Names': [
    { to: '/names', label: 'Browse Names' },
    { to: '/names/india', label: 'Indian Names' },
    { to: '/names/meaning/peace', label: 'Names by Meaning' },
    { to: '/names/rare', label: 'Rare Names' },
    { to: '/names/modern', label: 'Modern Names' },
  ],
  'Tools': [
    { to: '/tools/name-generator', label: 'Name Generator' },
    { to: '/tools/name-roulette', label: 'Name Roulette' },
    { to: '/tools/name-compare', label: 'Compare Names' },
    { to: '/birth-panchang', label: 'Birth Panchang' },
    { to: '/tools/baby-checklist', label: 'Baby Checklist' },
  ],
  'Parenting': [
    { to: '/parenting', label: 'Parenting Hub' },
    { to: '/development', label: 'Baby Development' },
    { to: '/activities', label: 'Activities' },
    { to: '/books', label: 'Books & Guides' },
    { to: '/baby-products', label: 'Baby Products' },
  ],
  'About': [
    { to: '/about', label: 'About BabyBloom' },
    { to: '/editorial-policy', label: 'Editorial Policy' },
    { to: '/privacy', label: 'Privacy Policy' },
    { to: '/disclaimer', label: 'Disclaimer' },
    { to: '/sources', label: 'Sources' },
  ],
};

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>&#10047;</span>
            <span className={styles.logoText}>BabyBloom</span>
          </div>
          <p className={styles.tagline}>Where little names begin big stories.</p>
          <p className={styles.byline}>A project by <a href="https://dhurta.org" target="_blank" rel="noopener noreferrer">Dhurta.org</a></p>
        </div>

        <div className={styles.links}>
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title} className={styles.linkGroup}>
              <h4 className={styles.linkTitle}>{title}</h4>
              {links.map(link => (
                <Link key={link.to} to={link.to} className={styles.link}>{link.label}</Link>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.bottomInner}>
          <p>&copy; {new Date().getFullYear()} BabyBloom by Dhurta.org. All rights reserved.</p>
          <p className={styles.disclaimer}>
            Content is for informational purposes only. Medical information should not replace professional advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
