import { motion } from 'framer-motion';
import styles from './Legal.module.css';

export default function Privacy() {
  return (
    <div className={styles.page}>
      <div className="container">
        <motion.div className={styles.content} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className={styles.title}>Privacy Policy</h1>
          <p className={styles.tagline}>Last updated: November 2026</p>

          <section className={styles.section}>
            <h2>Overview</h2>
            <p>BabyBloom is designed with privacy in mind. We are a static, frontend-only website that does not collect, store, or transmit personal data to any server.</p>
          </section>

          <section className={styles.section}>
            <h2>Data Storage</h2>
            <p>All user preferences (saved names, favorites, theme settings, checklist progress) are stored locally in your browser using localStorage. This data never leaves your device.</p>
            <p>You can clear all saved data at any time from the settings menu.</p>
          </section>

          <section className={styles.section}>
            <h2>Birth Panchang</h2>
            <p>Birth details entered for Panchang calculations are processed entirely in your browser. No birth data is transmitted to any external server. We recommend caution when sharing birth profile reports that contain personal details.</p>
          </section>

          <section className={styles.section}>
            <h2>Third-Party Links</h2>
            <p>Product pages may contain affiliate links to external retailers. These links are clearly marked. We do not control the privacy practices of external websites.</p>
          </section>

          <section className={styles.section}>
            <h2>Cookies</h2>
            <p>BabyBloom does not use cookies for tracking. We use localStorage only for saving your preferences.</p>
          </section>

          <section className={styles.section}>
            <h2>Contact</h2>
            <p>For privacy-related inquiries, please contact us at <a href="https://dhurta.org" target="_blank" rel="noopener noreferrer">Dhurta.org</a>.</p>
          </section>
        </motion.div>
      </div>
    </div>
  );
}
