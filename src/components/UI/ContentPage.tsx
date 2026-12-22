import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import PageMeta from '../SEO/PageMeta';
import styles from './ContentPage.module.css';

interface Card {
  title: string;
  desc: string;
  to: string;
  icon?: React.ReactNode;
  bg?: string;
}

interface Props {
  title: string;
  subtitle: string;
  cards: Card[];
  intro?: string;
  metaDescription?: string;
}

export default function ContentPage({ title, subtitle, cards, intro, metaDescription }: Props) {
  const location = useLocation();
  return (
    <div className={styles.page}>
      <PageMeta
        title={title}
        description={metaDescription || subtitle}
        canonical={location.pathname}
      />
      <div className="container">
        <motion.div className={styles.header} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.subtitle}>{subtitle}</p>
        </motion.div>

        {intro && <p className={styles.intro}>{intro}</p>}

        <div className={styles.grid}>
          {cards.map((card, i) => (
            <motion.div key={card.title} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <Link to={card.to} className={styles.card} style={card.bg ? { background: `var(--color-bg-${card.bg})` } : {}}>
                {card.icon && <span className={styles.cardIcon}>{card.icon}</span>}
                <h3 className={styles.cardTitle}>{card.title}</h3>
                <p className={styles.cardDesc}>{card.desc}</p>
                <span className={styles.cardArrow}><ArrowRight size={16} /></span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
