import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Star, Globe, Baby, Heart, Search as SearchIcon, Flower2, ArrowRight, Compass, Moon } from 'lucide-react';
import SearchBar from '../../components/Search/SearchBar';
import NameCard from '../../components/NameCard/NameCard';
import PageMeta from '../../components/SEO/PageMeta';
import JsonLd from '../../components/SEO/JsonLd';
import { useFavorites } from '../../hooks/useFavorites';
import { loadNames, getRandomNames } from '../../search/nameSearch';
import type { BabyName } from '../../types';
import styles from './Home.module.css';

const COLLECTIONS = [
  { icon: <Star size={20} />, title: 'Names by Meaning', desc: 'Peace, wisdom, courage, light...', to: '/names/meaning/peace', bg: 'sage' },
  { icon: <Flower2 size={20} />, title: 'Hindu Deity Names', desc: 'Shiva, Krishna, Lakshmi, Durga...', to: '/names/hindu', bg: 'lavender' },
  { icon: <Globe size={20} />, title: 'Global Names', desc: 'Arabic, Japanese, Nordic, African...', to: '/names', bg: 'blue' },
  { icon: <Sparkles size={20} />, title: 'Rare & Unique', desc: 'Uncommon names from around the world', to: '/names/rare', bg: 'rose' },
  { icon: <Baby size={20} />, title: 'Modern Names', desc: 'Trending and contemporary choices', to: '/names/modern', bg: 'sand' },
  { icon: <Compass size={20} />, title: 'Nature Inspired', desc: 'Earth, sky, water, flora, fauna...', to: '/names/nature', bg: 'sage' },
];

const TOOLS = [
  { title: 'Name Generator', desc: 'Discover names with custom filters', to: '/tools/name-generator', icon: <Sparkles size={22} /> },
  { title: 'Birth Panchang', desc: 'Your baby\'s birth chart & traditions', to: '/birth-panchang', icon: <Star size={22} /> },
  { title: 'Name Roulette', desc: 'Spin and discover random names', to: '/tools/name-roulette', icon: <Heart size={22} /> },
  { title: 'Compare Names', desc: 'Compare up to 5 names side by side', to: '/tools/name-compare', icon: <SearchIcon size={22} /> },
];

const PANCHANG_FEATURES = [
  { symbol: 'ॐ', label: 'Nakshatra & Rashi based on birth time' },
  { symbol: '☉', label: 'Auspicious naming letters (Akshar)' },
  { symbol: '☽', label: 'Tithi, Karana & Yoga calculations' },
  { symbol: '✦', label: 'Complete birth chart & traditions' },
];

function generateStars(count: number) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    delay: `${Math.random() * 4}s`,
    size: `${1 + Math.random() * 2}px`,
  }));
}

export default function Home() {
  const [featured, setFeatured] = useState<BabyName[]>([]);
  const [loaded, setLoaded] = useState(false);
  const { toggleFavorite, isFavorite } = useFavorites();
  const stars = useMemo(() => generateStars(40), []);

  useEffect(() => {
    loadNames().then(() => {
      setFeatured(getRandomNames(8));
      setLoaded(true);
    });
  }, []);

  const homeLd = useMemo(() => ({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'BabyBloom',
    url: 'https://babybloom.hle.co.in',
    description: 'Discover meaningful baby names rooted in Indian heritage and global cultures. Explore birth traditions, Panchang wisdom, and the journey of parenthood.',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://babybloom.hle.co.in/names/search?q={search_term_string}',
      'query-input': 'required name=search_term_string',
    },
  }), []);

  return (
    <div className={styles.page}>
      <PageMeta
        title="BabyBloom — Meaningful Baby Names, Birth Panchang & Parenting Wisdom"
        description="Discover 1000+ baby names from Indian, Arabic, Japanese, Chinese, Korean, African and global cultures. Explore birth Panchang, name meanings, origins, and parenting guides."
        canonical="/"
      />
      <JsonLd data={homeLd} />
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <div className={styles.heroOrb1} />
          <div className={styles.heroOrb2} />
          <div className={styles.heroOrb3} />
        </div>
        <motion.div
          className={styles.heroContent}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.heroEyebrow}>&#10047; Rooted in tradition, blooming with meaning</span>
          <h1 className={styles.heroTitle}>
            Every name carries<br />a sacred story.
          </h1>
          <p className={styles.heroSubtitle}>
            Discover meaningful baby names rooted in Indian heritage and global cultures.
            Explore birth traditions, Panchang wisdom, and the journey of parenthood.
          </p>
          <div className={styles.heroSearch}>
            <SearchBar large placeholder="Search names, meanings, origins, cultures..." />
          </div>
          <div className={styles.heroActions}>
            <Link to="/names" className={styles.btnPrimary}>Explore Names <ArrowRight size={16} /></Link>
            <Link to="/birth-panchang" className={styles.btnSecondary}>Birth Panchang</Link>
            <Link to="/parenting" className={styles.btnSecondary}>Parenting Guide</Link>
          </div>
        </motion.div>
      </section>

      {/* Collections */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>Collections</span>
            <h2 className={styles.sectionTitle}>Explore Collections</h2>
            <p className={styles.sectionDesc}>Discover names by meaning, tradition, culture, and inspiration</p>
          </div>
          <div className={styles.collectionsGrid}>
            {COLLECTIONS.map((col, i) => (
              <motion.div key={col.title} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                <Link to={col.to} className={`${styles.collectionCard} ${styles[col.bg]}`}>
                  <span className={styles.collectionIcon}>{col.icon}</span>
                  <h3 className={styles.collectionTitle}>{col.title}</h3>
                  <p className={styles.collectionDesc}>{col.desc}</p>
                  <ArrowRight size={16} className={styles.collectionArrow} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Names */}
      {loaded && (
        <section className={styles.section}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <span className={styles.sectionLabel}>Inspiration</span>
              <h2 className={styles.sectionTitle}>Today's Name Inspiration</h2>
              <p className={styles.sectionDesc}>Handpicked names from across cultures and traditions</p>
            </div>
            <div className={styles.nameGrid}>
              {featured.map(name => (
                <NameCard
                  key={name.id}
                  name={name}
                  isFavorite={isFavorite(name.id)}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </div>
            <div className={styles.sectionAction}>
              <Link to="/names" className={styles.btnPrimary}>Browse All Names <ArrowRight size={16} /></Link>
            </div>
          </div>
        </section>
      )}

      {/* Panchang Cosmic Showcase */}
      <section className={`${styles.section} ${styles.panchangSection}`}>
        <div className={styles.panchangBg}>
          {stars.map(s => (
            <div
              key={s.id}
              className={styles.panchangStar}
              style={{ left: s.left, top: s.top, animationDelay: s.delay, width: s.size, height: s.size }}
            />
          ))}
        </div>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>Panchang</span>
            <h2 className={styles.sectionTitle}>Birth Panchang & Cosmic Wisdom</h2>
            <p className={styles.sectionDesc}>Ancient Vedic traditions meet precise astronomical calculations</p>
          </div>
          <div className={styles.panchangInner}>
            <div className={styles.panchangText}>
              <h3>Discover Your Baby's Cosmic Identity</h3>
              <p>
                Enter your baby's birth details to unlock their Nakshatra, Rashi, auspicious naming
                letters, and a complete Panchang report rooted in Vedic tradition.
              </p>
              <div className={styles.panchangFeatures}>
                {PANCHANG_FEATURES.map(f => (
                  <div key={f.label} className={styles.panchangFeature}>
                    <span>{f.symbol}</span>
                    {f.label}
                  </div>
                ))}
              </div>
              <div>
                <Link to="/birth-panchang" className={styles.btnCosmic}>
                  <Moon size={16} /> Create Birth Panchang
                </Link>
              </div>
            </div>
            <div className={styles.panchangVisual}>
              <div className={styles.moonVisual} />
            </div>
          </div>
        </div>
      </section>

      {/* Tools */}
      <section className={`${styles.section} ${styles.toolsSection}`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>Tools</span>
            <h2 className={styles.sectionTitle}>Name Discovery Tools</h2>
            <p className={styles.sectionDesc}>Interactive tools to help you find the perfect name</p>
          </div>
          <div className={styles.toolsGrid}>
            {TOOLS.map((tool, i) => (
              <motion.div key={tool.title} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <Link to={tool.to} className={styles.toolCard}>
                  <span className={styles.toolIcon}>{tool.icon}</span>
                  <h3 className={styles.toolTitle}>{tool.title}</h3>
                  <p className={styles.toolDesc}>{tool.desc}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Parenting & Development */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>Parenting</span>
            <h2 className={styles.sectionTitle}>Parenting & Baby Care</h2>
            <p className={styles.sectionDesc}>Expert guides for every stage of your parenting journey</p>
          </div>
          <div className={styles.parentingGrid}>
            <Link to="/parenting/pregnancy" className={styles.parentingCard}>
              <span className={styles.parentingEmoji}>&#129328;</span>
              <h3>Pregnancy Preparation</h3>
              <p>Get ready for your new arrival</p>
            </Link>
            <Link to="/parenting/newborn" className={styles.parentingCard}>
              <span className={styles.parentingEmoji}>&#128118;</span>
              <h3>Newborn Care</h3>
              <p>Essential care for your baby</p>
            </Link>
            <Link to="/development" className={styles.parentingCard}>
              <span className={styles.parentingEmoji}>&#127891;</span>
              <h3>Baby Development</h3>
              <p>Age-by-age milestones & growth</p>
            </Link>
            <Link to="/activities" className={styles.parentingCard}>
              <span className={styles.parentingEmoji}>&#127912;</span>
              <h3>Baby Activities</h3>
              <p>Fun, age-appropriate play ideas</p>
            </Link>
            <Link to="/baby-products" className={styles.parentingCard}>
              <span className={styles.parentingEmoji}>&#128722;</span>
              <h3>Baby Products</h3>
              <p>Essential products & buying guides</p>
            </Link>
            <Link to="/books" className={styles.parentingCard}>
              <span className={styles.parentingEmoji}>&#128214;</span>
              <h3>Books & Resources</h3>
              <p>Recommended reading for parents</p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <div className="container">
          <motion.div
            className={styles.ctaInner}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className={styles.ctaTitle}>Begin Your Journey</h2>
            <p className={styles.ctaDesc}>
              Every name tells a story. Discover the perfect name that carries meaning,
              tradition, and love for your little one.
            </p>
            <div className={styles.heroActions}>
              <Link to="/names" className={styles.btnPrimary}>Start Exploring</Link>
              <Link to="/birth-panchang" className={styles.btnSecondary}>Birth Panchang</Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
