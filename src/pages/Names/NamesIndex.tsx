import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, Grid3X3, List } from 'lucide-react';
import SearchBar from '../../components/Search/SearchBar';
import NameCard from '../../components/NameCard/NameCard';
import { useFavorites } from '../../hooks/useFavorites';
import { loadNames, searchNames, filterNames, getAllNames } from '../../search/nameSearch';
import type { NameFilters } from '../../types';
import styles from './Names.module.css';

const GENDERS = ['all', 'boy', 'girl'];
const ORIGINS = ['All', 'Sanskrit', 'Arabic', 'Japanese', 'Greek', 'Latin', 'Hebrew', 'Irish', 'Korean', 'Chinese', 'Germanic', 'Norse', 'Persian', 'Spanish', 'Italian'];
const TAGS = ['modern', 'traditional', 'popular', 'rare', 'short', 'nature', 'spiritual', 'mythological', 'virtue', 'classic'];

export default function NamesIndex() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<NameFilters>({});
  const [page, setPage] = useState(1);
  const { toggleFavorite, isFavorite } = useFavorites();
  const perPage = 24;

  useEffect(() => {
    loadNames().then(() => {
      setLoading(false);
    });
  }, []);

  const filtered = useMemo(() => {
    if (loading) return [];
    let result = query ? searchNames(query) : getAllNames();
    result = filterNames(result, filters);
    return result;
  }, [loading, query, filters]);

  const paginated = useMemo(() => {
    return filtered.slice(0, page * perPage);
  }, [filtered, page]);

  const hasMore = paginated.length < filtered.length;

  const updateFilter = (key: keyof NameFilters, value: string | undefined) => {
    setFilters(prev => ({ ...prev, [key]: value === 'All' || value === 'all' ? undefined : value }));
    setPage(1);
  };

  const toggleTag = (tag: string) => {
    setFilters(prev => {
      const current = prev.tags || [];
      const next = current.includes(tag) ? current.filter(t => t !== tag) : [...current, tag];
      return { ...prev, tags: next.length > 0 ? next : undefined };
    });
    setPage(1);
  };

  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.header}>
          <h1 className={styles.title}>{query ? `Results for "${query}"` : 'Baby Names'}</h1>
          <p className={styles.subtitle}>
            {query ? `${filtered.length} names found` : 'Discover meaningful names from cultures around the world'}
          </p>
          <div className={styles.searchWrap}>
            <SearchBar placeholder="Search names, meanings, origins..." />
          </div>
        </div>

        <div className={styles.toolbar}>
          <button className={styles.filterToggle} onClick={() => setShowFilters(!showFilters)}>
            <Filter size={16} /> Filters {Object.values(filters).filter(Boolean).length > 0 && `(${Object.values(filters).filter(Boolean).length})`}
          </button>
          <span className={styles.count}>{filtered.length} names</span>
          <div className={styles.viewToggle}>
            <button className={viewMode === 'grid' ? styles.viewActive : ''} onClick={() => setViewMode('grid')} aria-label="Grid view">
              <Grid3X3 size={16} />
            </button>
            <button className={viewMode === 'list' ? styles.viewActive : ''} onClick={() => setViewMode('list')} aria-label="List view">
              <List size={16} />
            </button>
          </div>
        </div>

        {showFilters && (
          <div className={styles.filterPanel}>
            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>Gender</label>
              <div className={styles.filterChips}>
                {GENDERS.map(g => (
                  <button key={g} className={`${styles.chip} ${(filters.gender || 'all') === g ? styles.chipActive : ''}`} onClick={() => updateFilter('gender', g)}>
                    {g === 'all' ? 'All' : g.charAt(0).toUpperCase() + g.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>Origin</label>
              <select className={styles.filterSelect} value={filters.origin || 'All'} onChange={e => updateFilter('origin', e.target.value)}>
                {ORIGINS.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>
            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>Starts with</label>
              <input type="text" maxLength={3} placeholder="e.g. A" className={styles.filterInput} value={filters.startsWith || ''} onChange={e => updateFilter('startsWith', e.target.value || undefined)} />
            </div>
            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>Style</label>
              <div className={styles.filterChips}>
                {TAGS.map(t => (
                  <button key={t} className={`${styles.chip} ${filters.tags?.includes(t) ? styles.chipActive : ''}`} onClick={() => toggleTag(t)}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {loading ? (
          <div className={styles.loading}>
            <div className={styles.spinner} />
            <p>Loading names...</p>
          </div>
        ) : (
          <>
            <div className={viewMode === 'grid' ? styles.nameGrid : styles.nameList}>
              {paginated.map(name => (
                <NameCard
                  key={name.id}
                  name={name}
                  isFavorite={isFavorite(name.id)}
                  onToggleFavorite={toggleFavorite}
                  compact={viewMode === 'list'}
                />
              ))}
            </div>
            {paginated.length === 0 && (
              <div className={styles.empty}>
                <p>No names found matching your criteria.</p>
                <button onClick={() => { setFilters({}); }} className={styles.resetBtn}>Clear filters</button>
              </div>
            )}
            {hasMore && (
              <div className={styles.loadMore}>
                <button onClick={() => setPage(p => p + 1)} className={styles.loadMoreBtn}>
                  Load more names
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
