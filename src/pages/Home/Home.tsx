import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Star, Globe, Baby, Heart, Search as SearchIcon, Flower2, ArrowRight, Compass } from 'lucide-react';
import SearchBar from '../../components/Search/SearchBar';
import NameCard from '../../components/NameCard/NameCard';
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

export default function Home() {
  const [featured, setFeatured] = useState<BabyName[]>([]);
  const [loaded, setLoaded] = useState(false);
  const { toggleFavorite, isFavorite } = useFavorites();

  useEffect(() => {
    loadNames().then(() => {
      setFeatured(getRandomNames(8));
      setLoaded(true);
    });
  }, []);

  return (
    <div className={styles.page}>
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
          <span className={styles.heroEyebrow}>&#10047; Where little names begin big stories</span>
          <h1 className={styles.heroTitle}>
            A beautiful beginning<br />deserves a beautiful name.
          </h1>
          <p className={styles.heroSubtitle}>
            Explore meaningful baby names, discover your baby's birth traditions, find inspiration and prepare for the journey of parenthood.
          </p>
          <div className={styles.heroSearch}>
            <SearchBar large placeholder="Search names, meanings, origins, cultures..." />
          </div>
          <div className={styles.heroActions}>
            <Link to="/names" className={styles.btnPrimary}>Discover Baby Names</Link>
            <Link to="/birth-panchang" className={styles.btnSecondary}>Create Birth Panchang</Link>
            <Link to="/parenting" className={styles.btnSecondary}>Explore Parenting</Link>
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
              <span className={styles.parentingEmoji}>&#128118;</span>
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
