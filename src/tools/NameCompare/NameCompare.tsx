import { useState, useEffect } from 'react';
import { X, Plus, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { loadNames, searchNames } from '../../search/nameSearch';
import type { BabyName } from '../../types';
import styles from './NameCompare.module.css';

export default function NameCompare() {
  const [selected, setSelected] = useState<BabyName[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<BabyName[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => { loadNames().then(() => setLoaded(true)); }, []);

  useEffect(() => {
    if (!loaded || !searchQuery.trim()) { setSuggestions([]); return; }
    setSuggestions(searchNames(searchQuery).filter(n => !selected.find(s => s.id === n.id)).slice(0, 6));
  }, [searchQuery, loaded, selected]);

  const addName = (name: BabyName) => {
    if (selected.length >= 5 || selected.find(s => s.id === name.id)) return;
    setSelected(prev => [...prev, name]);
    setSearchQuery('');
  };

  const removeName = (id: string) => setSelected(prev => prev.filter(n => n.id !== id));

  const fields: { label: string; get: (n: BabyName) => string }[] = [
    { label: 'Meaning', get: n => n.meaning.join(', ') },
    { label: 'Origin', get: n => n.origin.join(', ') },
    { label: 'Languages', get: n => n.languages.join(', ') },
    { label: 'Gender', get: n => n.gender.join(', ') },
    { label: 'Pronunciation', get: n => n.pronunciation },
    { label: 'Length', get: n => `${n.name.length} letters` },
    { label: 'Tradition', get: n => n.religions.join(', ') || '-' },
    { label: 'Deity', get: n => n.deityAssociations.join(', ') || '-' },
    { label: 'Tags', get: n => n.tags.join(', ') },
    { label: 'Variants', get: n => n.variants.join(', ') || '-' },
  ];

  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.header}>
          <h1 className={styles.title}>Compare Names</h1>
          <p className={styles.subtitle}>Compare up to 5 names side by side</p>
        </div>

        <div className={styles.searchWrap}>
          <div className={styles.searchInput}>
            <Search size={16} />
            <input type="text" placeholder="Search a name to add..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className={styles.input} />
          </div>
          {suggestions.length > 0 && (
            <div className={styles.suggestions}>
              {suggestions.map(n => (
                <button key={n.id} className={styles.suggestion} onClick={() => addName(n)}>
                  <Plus size={14} /> <strong>{n.name}</strong> <span>{n.meaning[0]}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {selected.length > 0 ? (
          <motion.div className={styles.table} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className={styles.tableHeader}>
              <div className={styles.labelCol}></div>
              {selected.map(n => (
                <div key={n.id} className={styles.nameCol}>
                  <span className={styles.colName}>{n.name}</span>
                  <button className={styles.removeBtn} onClick={() => removeName(n.id)}><X size={14} /></button>
                </div>
              ))}
            </div>
            {fields.map(f => (
              <div key={f.label} className={styles.tableRow}>
                <div className={styles.labelCol}>{f.label}</div>
                {selected.map(n => (
                  <div key={n.id} className={styles.valueCol}>{f.get(n)}</div>
                ))}
              </div>
            ))}
          </motion.div>
        ) : (
          <div className={styles.empty}>
            <p>Search and add names above to compare them</p>
          </div>
        )}
      </div>
    </div>
  );
}
