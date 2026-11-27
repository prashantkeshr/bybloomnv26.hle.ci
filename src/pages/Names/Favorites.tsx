import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import NameCard from '../../components/NameCard/NameCard';
import { useFavorites } from '../../hooks/useFavorites';
import { loadNames, getNameById } from '../../search/nameSearch';
import type { BabyName } from '../../types';
import styles from './Names.module.css';

export default function Favorites() {
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const [names, setNames] = useState<BabyName[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    loadNames().then(() => setLoaded(true));
  }, []);

  useEffect(() => {
    if (!loaded) return;
    setNames(favorites.map(id => getNameById(id)).filter(Boolean) as BabyName[]);
  }, [favorites, loaded]);

  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.header}>
          <h1 className={styles.title}>Saved Names</h1>
          <p className={styles.subtitle}>{names.length} {names.length === 1 ? 'name' : 'names'} saved to your favorites</p>
        </div>

        {names.length > 0 ? (
          <div className={styles.nameGrid}>
            {names.map(name => (
              <NameCard key={name.id} name={name} isFavorite={isFavorite(name.id)} onToggleFavorite={toggleFavorite} />
            ))}
          </div>
        ) : (
          <div className={styles.empty}>
            <Heart size={48} style={{ color: 'var(--color-text-tertiary)' }} />
            <p>No saved names yet. Browse names and tap the heart icon to save.</p>
            <Link to="/names" className={styles.resetBtn}>Browse Names</Link>
          </div>
        )}
      </div>
    </div>
  );
}
