import { motion } from 'framer-motion';
import PageMeta from '../../components/SEO/PageMeta';
import styles from './Legal.module.css';

export default function About() {
  return (
    <div className={styles.page}>
      <PageMeta
        title="About BabyBloom"
        description="BabyBloom is a comprehensive digital platform for discovering meaningful baby names, exploring cultural heritage, understanding birth traditions, and preparing for parenthood."
        canonical="/about"
      />
      <div className="container">
        <motion.div className={styles.content} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className={styles.title}>About BabyBloom</h1>
          <p className={styles.tagline}>Where little names begin big stories.</p>

          <section className={styles.section}>
            <h2>Our Mission</h2>
            <p>BabyBloom is a comprehensive digital platform designed to help families discover meaningful baby names, explore cultural heritage, understand birth traditions, and prepare for the journey of parenthood.</p>
            <p>We believe every name tells a story — of heritage, hope, meaning, and love. Our mission is to make the discovery of that perfect name an extraordinary, informed, and joyful experience.</p>
          </section>

          <section className={styles.section}>
            <h2>What We Offer</h2>
            <ul>
              <li>Global baby name discovery across cultures, languages, and traditions</li>
              <li>Indian and Hindu naming research with deity associations and cultural context</li>
              <li>Birth Panchang generation with Nakshatra, Rashi, and naming syllable recommendations</li>
              <li>Interactive tools: name generator, roulette, comparison, and quiz</li>
              <li>Evidence-based parenting and baby development guides</li>
              <li>Age-appropriate activity discovery</li>
              <li>Curated book recommendations and free resources</li>
              <li>Baby product guides with transparent affiliate disclosure</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>Our Approach</h2>
            <p>We prioritize accuracy, cultural sensitivity, and transparency. Baby name meanings and origins are carefully researched. Parenting content is sourced from established pediatric organizations. Traditional and spiritual content is presented as cultural belief, never as scientific prediction.</p>
          </section>

          <section className={styles.section}>
            <h2>A Project by Dhurta.org</h2>
            <p>BabyBloom is built and maintained by <a href="https://dhurta.org" target="_blank" rel="noopener noreferrer">Dhurta.org</a>, a digital products studio focused on building thoughtful, premium digital experiences.</p>
          </section>
        </motion.div>
      </div>
    </div>
  );
}
