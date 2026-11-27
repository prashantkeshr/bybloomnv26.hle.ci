import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, RefreshCw } from 'lucide-react';
import NameCard from '../../components/NameCard/NameCard';
import { useFavorites } from '../../hooks/useFavorites';
import { loadNames, getRandomNames } from '../../search/nameSearch';
import type { BabyName, NameFilters } from '../../types';
import styles from './NameGenerator.module.css';

const ORIGINS = ['Any', 'Sanskrit', 'Arabic', 'Japanese', 'Greek', 'Latin', 'Hebrew', 'Irish', 'Korean', 'Chinese', 'Germanic', 'Norse'];

export default function NameGenerator() {
  const [filters, setFilters] = useState<NameFilters>({});
  const [results, setResults] = useState<BabyName[]>([]);
  const [count, setCount] = useState(10);
  const [loaded, setLoaded] = useState(false);
  const { toggleFavorite, isFavorite } = useFavorites();

  useEffect(() => { loadNames().then(() => setLoaded(true)); }, []);

  const generate = () => {
    if (!loaded) return;
    setResults(getRandomNames(count, filters));
  };

  return (
    <div className={styles.page}>
      <div className="container">
        <motion.div className={styles.header} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className={styles.title}>Name Generator</h1>
          <p className={styles.subtitle}>Discover baby names with custom filters and preferences</p>
        </motion.div>

        <div className={styles.controls}>
          <div className={styles.filterRow}>
            <div className={styles.filterGroup}>
              <label className={styles.label}>Gender</label>
              <div className={styles.chips}>
                {['all', 'boy', 'girl'].map(g => (
                  <button key={g} className={`${styles.chip} ${(filters.gender || 'all') === g ? styles.chipActive : ''}`}
                    onClick={() => setFilters(p => ({ ...p, gender: g === 'all' ? undefined : g }))}>
                    {g === 'all' ? 'Any' : g.charAt(0).toUpperCase() + g.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            <div className={styles.filterGroup}>
              <label className={styles.label}>Origin</label>
              <select className={styles.select} value={filters.origin || 'Any'} onChange={e => setFilters(p => ({ ...p, origin: e.target.value === 'Any' ? undefined : e.target.value }))}>
                {ORIGINS.map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
            <div className={styles.filterGroup}>
              <label className={styles.label}>Starts with</label>
              <input type="text" maxLength={3} placeholder="e.g. A" className={styles.input}
                value={filters.startsWith || ''} onChange={e => setFilters(p => ({ ...p, startsWith: e.target.value || undefined }))} />
            </div>
            <div className={styles.filterGroup}>
              <label className={styles.label}>Count</label>
              <select className={styles.select} value={count} onChange={e => setCount(Number(e.target.value))}>
                <option value={10}>10 names</option>
                <option value={20}>20 names</option>
                <option value={50}>50 names</option>
              </select>
            </div>
          </div>
          <div className={styles.filterRow}>
            <label className={styles.label}>Style</label>
            <div className={styles.chips}>
              {['modern', 'traditional', 'rare', 'short', 'nature', 'spiritual', 'mythological'].map(t => (
                <button key={t} className={`${styles.chip} ${filters.tags?.includes(t) ? styles.chipActive : ''}`}
                  onClick={() => setFilters(p => {
                    const tags = p.tags || [];
                    const next = tags.includes(t) ? tags.filter(x => x !== t) : [...tags, t];
                    return { ...p, tags: next.length ? next : undefined };
                  })}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          <button className={styles.generateBtn} onClick={generate} disabled={!loaded}>
            <Sparkles size={18} /> Generate Names
          </button>
        </div>

        {results.length > 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className={styles.resultHeader}>
              <h2>{results.length} Names Generated</h2>
              <button className={styles.refreshBtn} onClick={generate}><RefreshCw size={16} /> Regenerate</button>
            </div>
            <div className={styles.grid}>
              {results.map(n => (
                <NameCard key={n.id} name={n} isFavorite={isFavorite(n.id)} onToggleFavorite={toggleFavorite} />
              ))}
            </div>
          </motion.div>
        )}

        {results.length === 0 && loaded && (
          <div className={styles.empty}>
            <Sparkles size={48} />
            <p>Set your preferences and click Generate to discover names</p>
          </div>
        )}
      </div>
    </div>
  );
}
