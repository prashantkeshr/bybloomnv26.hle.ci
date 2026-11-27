import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shuffle, Heart, Undo2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../../hooks/useFavorites';
import { loadNames, getRandomNames } from '../../search/nameSearch';
import type { BabyName } from '../../types';
import styles from './NameRoulette.module.css';

export default function NameRoulette() {
  const [current, setCurrent] = useState<BabyName | null>(null);
  const [history, setHistory] = useState<BabyName[]>([]);
  const [loaded, setLoaded] = useState(false);
  const { toggleFavorite, isFavorite } = useFavorites();

  useEffect(() => { loadNames().then(() => setLoaded(true)); }, []);

  const spin = () => {
    const [name] = getRandomNames(1);
    if (current) setHistory(h => [current, ...h].slice(0, 20));
    setCurrent(name);
  };

  const undo = () => {
    if (history.length === 0) return;
    setCurrent(history[0]);
    setHistory(h => h.slice(1));
  };

  useEffect(() => { if (loaded) spin(); }, [loaded]);

  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.header}>
          <h1 className={styles.title}>Name Roulette</h1>
          <p className={styles.subtitle}>Spin to discover a random baby name</p>
        </div>

        <div className={styles.roulette}>
          <AnimatePresence mode="wait">
            {current && (
              <motion.div key={current.id} className={styles.card}
                initial={{ opacity: 0, scale: 0.9, rotateY: -90 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 0.9, rotateY: 90 }}
                transition={{ duration: 0.4 }}>
                <span className={styles.genderBadge}>{current.gender.length > 1 ? 'Unisex' : current.gender[0] === 'boy' ? 'Boy' : 'Girl'}</span>
                <h2 className={styles.name}>{current.name}</h2>
                <p className={styles.pronunciation}>{current.pronunciation}</p>
                <p className={styles.meaning}>{current.meaning.join(' · ')}</p>
                <p className={styles.origin}>{current.origin.join(', ')} · {current.languages[0]}</p>
                <div className={styles.tags}>
                  {current.tags.slice(0, 4).map(t => <span key={t} className={styles.tag}>{t}</span>)}
                </div>
                <Link to={`/names/${current.id}`} className={styles.detailLink}>View details <ArrowRight size={14} /></Link>
              </motion.div>
            )}
          </AnimatePresence>

          <div className={styles.actions}>
            <button className={styles.actionBtn} onClick={undo} disabled={history.length === 0} title="Undo">
              <Undo2 size={20} />
            </button>
            <button className={styles.spinBtn} onClick={spin}>
              <Shuffle size={22} /> Spin
            </button>
            {current && (
              <button className={`${styles.actionBtn} ${isFavorite(current.id) ? styles.favActive : ''}`}
                onClick={() => toggleFavorite(current.id)} title={isFavorite(current.id) ? 'Unsave' : 'Save'}>
                <Heart size={20} fill={isFavorite(current.id) ? 'currentColor' : 'none'} />
              </button>
            )}
          </div>
        </div>

        {history.length > 0 && (
          <div className={styles.history}>
            <h3 className={styles.historyTitle}>Previously Seen</h3>
            <div className={styles.historyList}>
              {history.slice(0, 8).map(n => (
                <Link key={n.id} to={`/names/${n.id}`} className={styles.historyItem}>
                  <span className={styles.historyName}>{n.name}</span>
                  <span className={styles.historyMeaning}>{n.meaning[0]}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
