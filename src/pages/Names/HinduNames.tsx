import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import NameCard from '../../components/NameCard/NameCard';
import { useFavorites } from '../../hooks/useFavorites';
import { loadNames, filterNames, getAllNames, getNameById } from '../../search/nameSearch';
import deityData from '../../data/deities/collections.json';
import type { BabyName, DeityCollection } from '../../types';
import styles from './Names.module.css';

const deities = deityData as Record<string, DeityCollection>;

export default function HinduNames() {
  const { deity } = useParams<{ deity?: string }>();
  const [names, setNames] = useState<BabyName[]>([]);
  const [loaded, setLoaded] = useState(false);
  const { toggleFavorite, isFavorite } = useFavorites();

  useEffect(() => {
    loadNames().then(() => setLoaded(true));
  }, []);

  useEffect(() => {
    if (!loaded) return;
    if (deity && deities[deity]) {
      const col = deities[deity];
      setNames(col.associatedNames.map(id => getNameById(id)).filter(Boolean) as BabyName[]);
    } else {
      setNames(filterNames(getAllNames(), { religion: 'Hindu' }));
    }
  }, [loaded, deity]);

  const currentDeity = deity ? deities[deity] : null;

  return (
    <div className={styles.page}>
      <div className="container">
        <Link to={deity ? '/names/hindu' : '/names'} className={styles.backLink}>
          <ArrowLeft size={16} /> {deity ? 'Hindu Names' : 'All Names'}
        </Link>

        <motion.div className={styles.header} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className={styles.title}>
            {currentDeity ? `${currentDeity.name} - Baby Names` : 'Hindu Baby Names'}
          </h1>
          <p className={styles.subtitle}>
            {currentDeity ? currentDeity.description : 'Discover names from Hindu traditions, mythology, and sacred texts'}
          </p>
        </motion.div>

        {!deity && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 'var(--space-3)', marginBottom: 'var(--space-8)' }}>
            {Object.entries(deities).map(([key, d]) => (
              <Link key={key} to={`/names/hindu/${key}`} style={{
                padding: 'var(--space-4)', background: 'var(--color-bg-secondary)', border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-md)', textDecoration: 'none', color: 'var(--color-text-primary)',
                transition: 'all 0.2s ease'
              }}>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-lg)', marginBottom: 'var(--space-1)' }}>{d.name}</h3>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{d.associatedNames.length} associated names</p>
              </Link>
            ))}
          </div>
        )}

        {loaded && (
          <div className={styles.nameGrid}>
            {names.map(n => (
              <NameCard key={n.id} name={n} isFavorite={isFavorite(n.id)} onToggleFavorite={toggleFavorite} />
            ))}
          </div>
        )}

        {loaded && names.length === 0 && (
          <div className={styles.empty}><p>No names found in this collection.</p></div>
        )}
      </div>
    </div>
  );
}
