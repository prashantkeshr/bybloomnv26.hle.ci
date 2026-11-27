import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { addRecentSearch, getRecentSearches } from '../../utils/storage';
import styles from './SearchBar.module.css';

const SUGGESTIONS = [
  'Names meaning peace',
  'Hindu baby girl names',
  'Sanskrit names meaning wisdom',
  'Short names for boys',
  'Names meaning light',
  'Rare Indian names',
  'Japanese names meaning hope',
  'Names inspired by nature',
];

interface Props {
  large?: boolean;
  placeholder?: string;
}

export default function SearchBar({ large, placeholder }: Props) {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const [recentSearches] = useState(getRecentSearches);
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSearch = (searchQuery?: string) => {
    const q = searchQuery || query;
    if (!q.trim()) return;
    addRecentSearch(q.trim());
    navigate(`/names/search?q=${encodeURIComponent(q.trim())}`);
    setQuery('');
    setFocused(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSearch();
    if (e.key === 'Escape') {
      setFocused(false);
      inputRef.current?.blur();
    }
  };

  const showDropdown = focused && !query;

  return (
    <div className={`${styles.wrapper} ${large ? styles.large : ''}`}>
      <div className={`${styles.inputWrap} ${focused ? styles.focused : ''}`}>
        <Search size={large ? 22 : 18} className={styles.searchIcon} />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 200)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder || 'Search names, meanings, origins, cultures...'}
          className={styles.input}
          aria-label="Search baby names"
        />
        {query && (
          <button className={styles.clearBtn} onClick={() => setQuery('')} aria-label="Clear search">
            <X size={16} />
          </button>
        )}
        <button className={styles.searchBtn} onClick={() => handleSearch()} aria-label="Search">
          <ArrowRight size={18} />
        </button>
      </div>

      {showDropdown && (
        <div className={styles.dropdown}>
          {recentSearches.length > 0 && (
            <div className={styles.dropSection}>
              <h4 className={styles.dropTitle}>Recent</h4>
              {recentSearches.slice(0, 4).map(s => (
                <button key={s} className={styles.dropItem} onMouseDown={() => handleSearch(s)}>
                  <Search size={14} /> {s}
                </button>
              ))}
            </div>
          )}
          <div className={styles.dropSection}>
            <h4 className={styles.dropTitle}>Try searching</h4>
            {SUGGESTIONS.slice(0, 5).map(s => (
              <button key={s} className={styles.dropItem} onMouseDown={() => handleSearch(s)}>
                <Search size={14} /> {s}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
