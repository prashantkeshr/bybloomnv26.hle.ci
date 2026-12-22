import { Link } from 'react-router-dom';
import { Heart, ArrowRight, Copy } from 'lucide-react';
import { motion } from 'framer-motion';
import type { BabyName } from '../../types';
import styles from './NameCard.module.css';

interface Props {
  name: BabyName;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  compact?: boolean;
}

export default function NameCard({ name, isFavorite, onToggleFavorite, compact }: Props) {
  const genderLabel = name.gender.includes('boy') && name.gender.includes('girl') ? 'Unisex' :
    name.gender.includes('boy') ? 'Boy' : 'Girl';
  const genderClass = genderLabel === 'Unisex' ? styles.unisex :
    genderLabel === 'Boy' ? styles.boy : styles.girl;

  const handleCopy = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard?.writeText(name.name);
  };

  if (compact) {
    return (
      <motion.div
        className={styles.compact}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        <Link to={`/names/${name.id}`} className={styles.compactInner}>
          <span className={styles.compactName}>{name.name}</span>
          <span className={styles.compactMeaning}>{name.meaning[0]}</span>
          <span className={`${styles.genderBadge} ${genderClass}`}>{genderLabel}</span>
        </Link>
        <button className={`${styles.favBtn} ${isFavorite ? styles.favActive : ''}`} onClick={() => onToggleFavorite(name.id)} aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}>
          <Heart size={14} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>
      </motion.div>
    );
  }

  return (
    <motion.article
      className={styles.card}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className={styles.top}>
        <span className={`${styles.genderBadge} ${genderClass}`}>{genderLabel}</span>
        <div className={styles.topActions}>
          <button className={styles.miniBtn} onClick={handleCopy} aria-label="Copy name" title="Copy name">
            <Copy size={14} />
          </button>
          <button className={`${styles.miniBtn} ${isFavorite ? styles.favActive : ''}`} onClick={() => onToggleFavorite(name.id)} aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}>
            <Heart size={14} fill={isFavorite ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>

      <Link to={`/names/${name.id}`} className={styles.body}>
        <div className={styles.nameRow}>
          <h3 className={styles.name}>{name.name}</h3>
          {Object.values(name.transliterations)[0] && (
            <span className={styles.nativeScript}>{Object.values(name.transliterations)[0]}</span>
          )}
        </div>
        {name.pronunciation && <p className={styles.pronunciation}>{name.pronunciation}</p>}
        <p className={styles.meaning}>{name.meaning.join(', ')}</p>
        <div className={styles.meta}>
          <span>{name.origin.join(', ')}</span>
          {name.religions.length > 0 && <span>{name.religions[0]}</span>}
        </div>
      </Link>

      <div className={styles.tags}>
        {name.tags.slice(0, 3).map(tag => (
          <span key={tag} className={styles.tag}>{tag}</span>
        ))}
      </div>

      <Link to={`/names/${name.id}`} className={styles.detailLink}>
        View details <ArrowRight size={14} />
      </Link>
    </motion.article>
  );
}
