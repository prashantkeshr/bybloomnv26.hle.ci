import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search, Heart, Moon, Sun, Monitor } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import styles from './Header.module.css';

const NAV_ITEMS = [
  { path: '/names', label: 'Names' },
  { path: '/birth-panchang', label: 'Panchang' },
  { path: '/tools', label: 'Tools' },
  { path: '/parenting', label: 'Parenting' },
  { path: '/development', label: 'Development' },
  { path: '/activities', label: 'Activities' },
  { path: '/baby-products', label: 'Products' },
  { path: '/books', label: 'Books' },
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
            <Search size={18} />
          </Link>
          <Link to="/favorites" className={styles.iconBtn} aria-label="Favorites">
            <Heart size={18} />
          </Link>
          <button onClick={cycleTheme} className={styles.iconBtn} aria-label={`Theme: ${theme}`}>
            <ThemeIcon size={18} />
          </button>
          <button
            className={styles.menuBtn}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
