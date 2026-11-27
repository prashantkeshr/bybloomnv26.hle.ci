import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search, Heart, Moon, Sun, Monitor } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import styles from './Header.module.css';

const NAV_ITEMS = [
  { path: '/names', label: 'Baby Names' },
  { path: '/birth-panchang', label: 'Birth Panchang' },
  { path: '/tools/name-generator', label: 'Name Generator' },
  { path: '/parenting', label: 'Parenting' },
  { path: '/development', label: 'Development' },
  { path: '/activities', label: 'Activities' },
  { path: '/baby-products', label: 'Products' },
  { path: '/books', label: 'Books' },
  { path: '/tools', label: 'Tools' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const location = useLocation();

  const cycleTheme = () => {
    const next = theme === 'system' ? 'light' : theme === 'light' ? 'dark' : 'system';
    setTheme(next);
  };

  const ThemeIcon = theme === 'dark' ? Moon : theme === 'light' ? Sun : Monitor;

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo} onClick={() => setMenuOpen(false)}>
          <span className={styles.logoIcon}>&#10047;</span>
          <span className={styles.logoText}>BabyBloom</span>
        </Link>

        <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}>
          {NAV_ITEMS.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`${styles.navLink} ${location.pathname.startsWith(item.path) ? styles.active : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <Link to="/names/search" className={styles.iconBtn} aria-label="Search names">
            <Search size={20} />
          </Link>
          <Link to="/favorites" className={styles.iconBtn} aria-label="Favorites">
            <Heart size={20} />
          </Link>
          <button onClick={cycleTheme} className={styles.iconBtn} aria-label={`Theme: ${theme}`}>
            <ThemeIcon size={20} />
          </button>
          <button
            className={styles.menuBtn}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
}
