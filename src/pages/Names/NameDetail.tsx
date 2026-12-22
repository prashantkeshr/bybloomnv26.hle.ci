import { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Heart, Copy, Share2, GitCompareArrows } from 'lucide-react';
import NameCard from '../../components/NameCard/NameCard';
import PageMeta from '../../components/SEO/PageMeta';
import JsonLd from '../../components/SEO/JsonLd';
import { useFavorites } from '../../hooks/useFavorites';
import { loadNames, getNameById, getRelatedNames } from '../../search/nameSearch';
import type { BabyName } from '../../types';
import styles from './Names.module.css';

export default function NameDetail() {
  const { nameId } = useParams<{ nameId: string }>();
  const [name, setName] = useState<BabyName | null>(null);
  const [related, setRelated] = useState<BabyName[]>([]);
  const [loading, setLoading] = useState(true);
  const { toggleFavorite, isFavorite } = useFavorites();

  useEffect(() => {
    loadNames().then(() => {
      const found = getNameById(nameId || '');
      setName(found || null);
      if (found) setRelated(getRelatedNames(found, 6));
      setLoading(false);
    });
  }, [nameId]);

  const genderLabel = name
    ? (name.gender.includes('boy') && name.gender.includes('girl') ? 'Unisex' : name.gender.includes('boy') ? 'Boy' : 'Girl')
    : '';

  const nameLd = useMemo(() => {
    if (!name) return null;
    return {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: `${name.name} — Baby Name Meaning, Origin & Details`,
      description: `${name.name} is a ${name.origin.join('/')} baby ${genderLabel.toLowerCase()} name meaning ${name.meaning.join(', ')}.`,
      author: { '@type': 'Organization', name: 'BabyBloom', url: 'https://babybloom.hle.co.in' },
      publisher: { '@type': 'Organization', name: 'BabyBloom' },
      mainEntityOfPage: `https://babybloom.hle.co.in/names/${name.id}`,
      inLanguage: 'en',
    };
  }, [name, genderLabel]);

  const breadcrumbLd = useMemo(() => {
    if (!name) return null;
    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://babybloom.hle.co.in/' },
        { '@type': 'ListItem', position: 2, name: 'Baby Names', item: 'https://babybloom.hle.co.in/names' },
        { '@type': 'ListItem', position: 3, name: name.name, item: `https://babybloom.hle.co.in/names/${name.id}` },
      ],
    };
  }, [name]);

  if (loading) {
    return (
      <div className={styles.page}>
        <div className="container">
          <div className={styles.loading}><div className={styles.spinner} /><p>Loading...</p></div>
        </div>
      </div>
    );
  }

  if (!name) {
    return (
      <div className={styles.page}>
        <PageMeta title="Name Not Found" description="The requested baby name was not found on BabyBloom." />
        <div className="container">
          <div className={styles.empty}>
            <p>Name not found.</p>
            <Link to="/names" className={styles.resetBtn}>Browse all names</Link>
          </div>
        </div>
      </div>
    );
  }

  const handleCopy = () => navigator.clipboard?.writeText(name.name);
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: `${name.name} - BabyBloom`, text: `${name.name}: ${name.meaning.join(', ')}`, url: window.location.href });
    } else {
      navigator.clipboard?.writeText(window.location.href);
    }
  };

  return (
    <div className={styles.detailPage}>
      <PageMeta
        title={`${name.name} — Meaning, Origin & Baby Name Details`}
        description={`${name.name} is a ${name.origin.join('/')} ${genderLabel.toLowerCase()} name meaning "${name.meaning.join(', ')}". Explore pronunciation, scripts, variants, and similar names on BabyBloom.`}
        canonical={`/names/${name.id}`}
        type="article"
      />
      {nameLd && <JsonLd data={nameLd} />}
      {breadcrumbLd && <JsonLd data={breadcrumbLd} />}
      <div className="container">
        <Link to="/names" className={styles.backLink}><ArrowLeft size={16} /> Back to names</Link>

        <motion.div className={styles.detailGrid} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <div className={styles.detailMain}>
            <div className={styles.detailHeader}>
              <span className={`${styles.chip} ${styles.chipActive}`} style={{ alignSelf: 'flex-start' }}>{genderLabel}</span>
              <h1 className={styles.detailName}>{name.name}</h1>
              {name.pronunciation && <p className={styles.detailPronunciation}>{name.pronunciation}</p>}
              <p className={styles.detailMeaning}>{name.meaning.join(' · ')}</p>
              <div className={styles.detailActions}>
                <button className={styles.detailActionBtn} onClick={() => toggleFavorite(name.id)}>
                  <Heart size={16} fill={isFavorite(name.id) ? 'currentColor' : 'none'} style={isFavorite(name.id) ? { color: 'var(--color-accent-rose)' } : {}} />
                  {isFavorite(name.id) ? 'Saved' : 'Save'}
                </button>
                <button className={styles.detailActionBtn} onClick={handleCopy}><Copy size={16} /> Copy</button>
                <button className={styles.detailActionBtn} onClick={handleShare}><Share2 size={16} /> Share</button>
                <Link to={`/tools/name-compare?names=${name.id}`} className={styles.detailActionBtn}><GitCompareArrows size={16} /> Compare</Link>
              </div>
            </div>

            <div className={styles.detailSection}>
              <h2 className={styles.detailSectionTitle}>Details</h2>
              <div className={styles.detailMeta}>
                <div className={styles.metaItem}><span className={styles.metaLabel}>Origin</span><span className={styles.metaValue}>{name.origin.join(', ')}</span></div>
                <div className={styles.metaItem}><span className={styles.metaLabel}>Languages</span><span className={styles.metaValue}>{name.languages.join(', ')}</span></div>
                <div className={styles.metaItem}><span className={styles.metaLabel}>Region</span><span className={styles.metaValue}>{name.region.join(', ')}</span></div>
                <div className={styles.metaItem}><span className={styles.metaLabel}>Gender</span><span className={styles.metaValue}>{genderLabel}</span></div>
                {name.religions.length > 0 && (
                  <div className={styles.metaItem}><span className={styles.metaLabel}>Tradition</span><span className={styles.metaValue}>{name.religions.join(', ')}</span></div>
                )}
                {name.deityAssociations.length > 0 && (
                  <div className={styles.metaItem}><span className={styles.metaLabel}>Deity</span><span className={styles.metaValue}>{name.deityAssociations.join(', ')}</span></div>
                )}
              </div>
            </div>

            {Object.keys(name.transliterations).length > 0 && (
              <div className={styles.detailSection}>
                <h2 className={styles.detailSectionTitle}>Scripts</h2>
                <div className={styles.detailMeta}>
                  {Object.entries(name.transliterations).map(([script, text]) => (
                    <div key={script} className={styles.metaItem}>
                      <span className={styles.metaLabel}>{script.charAt(0).toUpperCase() + script.slice(1)}</span>
                      <span className={styles.metaValue} style={{ fontSize: '1.25rem' }}>{text}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {name.variants.length > 0 && (
              <div className={styles.detailSection}>
                <h2 className={styles.detailSectionTitle}>Variants & Spellings</h2>
                <div className={styles.filterChips}>
                  {name.variants.map(v => <span key={v} className={styles.chip}>{v}</span>)}
                </div>
              </div>
            )}

            {name.tags.length > 0 && (
              <div className={styles.detailSection}>
                <h2 className={styles.detailSectionTitle}>Tags</h2>
                <div className={styles.filterChips}>
                  {name.tags.map(t => (
                    <Link key={t} to={`/names?tag=${t}`} className={styles.chip}>{t}</Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className={styles.sidebar}>
            {name.similarNames.length > 0 && (
              <div className={styles.detailSection}>
                <h2 className={styles.detailSectionTitle}>Similar Names</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {name.similarNames.map(sn => (
                    <Link key={sn} to={`/names/${sn.toLowerCase()}`} style={{ fontSize: 'var(--text-sm)', color: 'var(--color-accent-primary)' }}>{sn}</Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {related.length > 0 && (
          <section style={{ marginTop: 'var(--space-16)' }}>
            <h2 className={styles.title} style={{ marginBottom: 'var(--space-6)' }}>You May Also Like</h2>
            <div className={styles.nameGrid}>
              {related.map(r => (
                <NameCard key={r.id} name={r} isFavorite={isFavorite(r.id)} onToggleFavorite={toggleFavorite} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
