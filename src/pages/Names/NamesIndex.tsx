import { useState, useEffect, useMemo, useCallback } from 'react';
import { useSearchParams, useLocation } from 'react-router-dom';
import { Filter, Grid3X3, List, X } from 'lucide-react';
import SearchBar from '../../components/Search/SearchBar';
import NameCard from '../../components/NameCard/NameCard';
import PageMeta from '../../components/SEO/PageMeta';
import { useFavorites } from '../../hooks/useFavorites';
import { loadNames, searchNames, filterNames, getAllNames } from '../../search/nameSearch';
import type { NameFilters } from '../../types';
import styles from './Names.module.css';

const GENDERS = ['all', 'boy', 'girl'];
const ORIGINS = ['All', 'Sanskrit', 'Arabic', 'Japanese', 'Greek', 'Latin', 'Hebrew', 'Irish', 'Korean', 'Chinese', 'Germanic', 'Norse', 'Persian', 'Spanish', 'Italian', 'Tamil', 'Bengali', 'Igbo', 'Yoruba', 'Swahili', 'Thai', 'Vietnamese', 'Russian', 'French', 'German', 'Turkish', 'Hawaiian'];
const TAGS = ['modern', 'traditional', 'popular', 'rare', 'short', 'nature', 'spiritual', 'mythological', 'virtue', 'classic', 'royal', 'warrior', 'art', 'music', 'unisex'];
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

const CULTURE_FILTERS: Record<string, Partial<NameFilters>> = {
  arabic: { origins: ['Arabic'] },
  japanese: { origins: ['Japanese'] },
  chinese: { origins: ['Chinese'] },
  korean: { origins: ['Korean'] },
  greek: { origins: ['Greek'] },
  latin: { origins: ['Latin'] },
  irish: { origins: ['Irish', 'Scottish', 'Welsh', 'Celtic', 'Gaelic'] },
  nordic: { origins: ['Norse', 'Scandinavian', 'Danish', 'Swedish', 'Norwegian', 'Finnish', 'Icelandic'] },
  african: { origins: ['Igbo', 'Yoruba', 'Swahili', 'Zulu', 'Amharic', 'Akan', 'Hausa', 'Shona', 'Xhosa', 'Oromo'] },
  persian: { origins: ['Persian'] },
  india: { origins: ['Sanskrit', 'Hindi', 'Tamil', 'Bengali'] },
  sanskrit: { origins: ['Sanskrit'] },
  rare: { tags: ['rare'] },
  modern: { tags: ['modern'] },
  short: { tags: ['short'] },
  nature: { tags: ['nature'] },
  unisex: {},
};

const CULTURE_META: Record<string, { title: string; desc: string }> = {
  arabic: { title: 'Arabic Baby Names', desc: 'Explore beautiful Arabic baby names with meanings rooted in Islamic tradition, Quranic references, and Middle Eastern heritage.' },
  japanese: { title: 'Japanese Baby Names', desc: 'Discover Japanese baby names with kanji meanings, pronunciation guides, and cultural significance from Japan.' },
  chinese: { title: 'Chinese Baby Names', desc: 'Browse Chinese baby names with hanzi characters, Mandarin pronunciation, and traditional Chinese cultural meanings.' },
  korean: { title: 'Korean Baby Names', desc: 'Find Korean baby names with hangul script, meanings, and cultural traditions from South Korea.' },
  greek: { title: 'Greek Baby Names', desc: 'Explore Greek baby names from ancient mythology to modern Greece, with etymological meanings and pronunciation.' },
  latin: { title: 'Latin Baby Names', desc: 'Discover Latin baby names with classical Roman heritage, timeless meanings, and Italian variants.' },
  irish: { title: 'Irish & Celtic Baby Names', desc: 'Browse Gaelic Irish baby names with Celtic mythology, pronunciation guides, and ancient meanings.' },
  nordic: { title: 'Nordic & Scandinavian Baby Names', desc: 'Explore Norse and Scandinavian baby names from Viking heritage, mythology, and modern Nordic culture.' },
  african: { title: 'African Baby Names', desc: 'Discover African baby names from Yoruba, Igbo, Swahili, Zulu, and other rich cultural traditions across the continent.' },
  persian: { title: 'Persian Baby Names', desc: 'Find Persian (Farsi) baby names with poetic meanings from Iranian heritage and ancient civilization.' },
  hindu: { title: 'Hindu Baby Names', desc: 'Explore sacred Hindu baby names with Sanskrit origins, deity associations, and spiritual meanings from Indian tradition.' },
  rare: { title: 'Rare & Unique Baby Names', desc: 'Discover uncommon and rare baby names from cultures around the world for a truly distinctive choice.' },
  modern: { title: 'Modern & Trending Baby Names', desc: 'Browse contemporary and trending baby names popular across cultures and regions today.' },
  short: { title: 'Short Baby Names', desc: 'Find beautiful short baby names (2-4 letters) that are easy to say, spell, and remember.' },
  nature: { title: 'Nature-Inspired Baby Names', desc: 'Explore baby names inspired by earth, sky, water, flowers, animals, and the natural world.' },
  unisex: { title: 'Unisex & Gender-Neutral Baby Names', desc: 'Discover gender-neutral baby names that work beautifully for any child.' },
};

export default function NamesIndex() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const query = searchParams.get('q') || '';
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<NameFilters>({});
  const [activeLetter, setActiveLetter] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const { toggleFavorite, isFavorite } = useFavorites();
  const perPage = 36;

  const segment = location.pathname.split('/').pop() || '';
  const cultureMeta = CULTURE_META[segment];
  const cultureFilter = CULTURE_FILTERS[segment];

  useEffect(() => {
    loadNames().then(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (cultureFilter) {
      setFilters(prev => ({ ...prev, ...cultureFilter }));
    }
  }, [segment]);

  const filtered = useMemo(() => {
    if (loading) return [];
    let result = query ? searchNames(query) : getAllNames();

    if (segment === 'unisex') {
      result = result.filter(n => n.gender.includes('boy') && n.gender.includes('girl'));
    }

    result = filterNames(result, filters);

    if (activeLetter) {
      result = result.filter(n => n.name[0].toUpperCase() === activeLetter);
    }

    return result;
  }, [loading, query, filters, activeLetter, segment]);

  const letterCounts = useMemo(() => {
    if (loading) return {};
    const base = query ? searchNames(query) : getAllNames();
    const withFilters = filterNames(base, filters);
    const counts: Record<string, number> = {};
    for (const n of withFilters) {
      const letter = n.name[0].toUpperCase();
      counts[letter] = (counts[letter] || 0) + 1;
    }
    return counts;
  }, [loading, query, filters]);

  const paginated = useMemo(() => filtered.slice(0, page * perPage), [filtered, page]);
  const hasMore = paginated.length < filtered.length;

  const updateFilter = useCallback((key: keyof NameFilters, value: string | undefined) => {
    setFilters(prev => ({ ...prev, [key]: value === 'All' || value === 'all' ? undefined : value }));
    setPage(1);
  }, []);

  const toggleTag = useCallback((tag: string) => {
    setFilters(prev => {
      const current = prev.tags || [];
      const next = current.includes(tag) ? current.filter(t => t !== tag) : [...current, tag];
      return { ...prev, tags: next.length > 0 ? next : undefined };
    });
    setPage(1);
  }, []);

  const clearAll = useCallback(() => {
    setFilters(cultureFilter || {});
    setActiveLetter(null);
    setPage(1);
  }, [cultureFilter]);

  const activeFilterCount = Object.values(filters).filter(Boolean).length + (activeLetter ? 1 : 0);

  const pageTitle = query
    ? `Search results for "${query}" — Baby Names`
    : cultureMeta?.title || 'Baby Names — Browse 1000+ Names from Every Culture';
  const pageDesc = query
    ? `Find baby names matching "${query}" — browse meanings, origins, and cultural details.`
    : cultureMeta?.desc || 'Discover meaningful baby names from Indian, Arabic, Japanese, Chinese, Korean, African, Greek, Nordic, and global cultures with meanings and origins.';

  return (
    <div className={styles.page}>
      <PageMeta title={pageTitle} description={pageDesc} canonical={location.pathname} />
      <div className="container">
        <div className={styles.header}>
          <h1 className={styles.title}>{cultureMeta?.title || (query ? `Results for "${query}"` : 'Baby Names')}</h1>
          <p className={styles.subtitle}>
            {cultureMeta?.desc || (query ? `${filtered.length} names found` : 'Discover meaningful names from cultures around the world')}
          </p>
          <div className={styles.searchWrap}>
            <SearchBar placeholder="Search names, meanings, origins..." />
          </div>
        </div>

        {/* Alphabet Navigation */}
        <nav className={styles.alphabetNav} aria-label="Browse by letter">
          <button
            className={`${styles.letterBtn} ${!activeLetter ? styles.letterActive : ''}`}
            onClick={() => { setActiveLetter(null); setPage(1); }}
          >
            All
          </button>
          {ALPHABET.map(letter => {
            const count = letterCounts[letter] || 0;
            return (
              <button
                key={letter}
                className={`${styles.letterBtn} ${activeLetter === letter ? styles.letterActive : ''} ${count === 0 ? styles.letterDisabled : ''}`}
                onClick={() => { if (count > 0) { setActiveLetter(letter); setPage(1); } }}
                disabled={count === 0}
                title={count > 0 ? `${count} names starting with ${letter}` : `No names starting with ${letter}`}
              >
                {letter}
              </button>
            );
          })}
        </nav>

        <div className={styles.toolbar}>
          <button className={styles.filterToggle} onClick={() => setShowFilters(!showFilters)}>
            <Filter size={16} /> Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
          </button>
          {activeFilterCount > 0 && (
            <button className={styles.clearAllBtn} onClick={clearAll}>
              <X size={14} /> Clear all
            </button>
          )}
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
              <label className={styles.filterLabel}>Religion</label>
              <select className={styles.filterSelect} value={filters.religion || 'All'} onChange={e => updateFilter('religion', e.target.value === 'All' ? undefined : e.target.value)}>
                <option value="All">All</option>
                <option value="Hindu">Hindu</option>
                <option value="Muslim">Muslim</option>
                <option value="Sikh">Sikh</option>
                <option value="Christian">Christian</option>
                <option value="Buddhist">Buddhist</option>
                <option value="Jain">Jain</option>
                <option value="Jewish">Jewish</option>
              </select>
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
          <div className={styles.skeletonGrid}>
            {Array.from({ length: 12 }, (_, i) => (
              <div key={i} className={styles.skeletonCard}>
                <div className={styles.skeletonBadge} />
                <div className={styles.skeletonTitle} />
                <div className={styles.skeletonText} />
                <div className={styles.skeletonText} style={{ width: '60%' }} />
              </div>
            ))}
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
                <button onClick={clearAll} className={styles.resetBtn}>Clear filters</button>
              </div>
            )}
            {hasMore && (
              <div className={styles.loadMore}>
                <button onClick={() => setPage(p => p + 1)} className={styles.loadMoreBtn}>
                  Show more ({filtered.length - paginated.length} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
