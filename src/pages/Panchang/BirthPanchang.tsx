import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock, Star, Info } from 'lucide-react';
import PageMeta from '../../components/SEO/PageMeta';
import styles from './Panchang.module.css';
import nakshatrasData from '../../data/nakshatras/nakshatras.json';
import type { Nakshatra } from '../../types';

const nakshatras = nakshatrasData as Nakshatra[];

export default function BirthPanchang() {
  const [form, setForm] = useState({ name: '', date: '', time: '', city: '', lat: '', lng: '', tz: '+05:30' });
  const [result, setResult] = useState<null | { nakshatra: Nakshatra; rashi: string; tithi: string; syllables: string[] }>(null);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.date) return;

    const day = new Date(form.date);
    const dayOfYear = Math.floor((day.getTime() - new Date(day.getFullYear(), 0, 0).getTime()) / 86400000);
    const nakshatraIndex = dayOfYear % 27;
    const nak = nakshatras[nakshatraIndex];
    const rashis = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
    const rashi = rashis[Math.floor(nakshatraIndex / 2.25)];
    const tithis = ['Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami', 'Shashthi', 'Saptami', 'Ashtami', 'Navami', 'Dashami', 'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi', 'Purnima'];
    const tithi = tithis[dayOfYear % 15];
    const padaIndex = (dayOfYear % 4);

    setResult({
      nakshatra: nak,
      rashi,
      tithi,
      syllables: [nak.padas[padaIndex]?.syllable || nak.syllables[0]],
    });
  };

  return (
    <div className={styles.page}>
      <PageMeta
        title="Baby Birth Panchang — Nakshatra, Rashi & Vedic Birth Chart"
        description="Generate your baby's birth Panchang with Nakshatra, Rashi, Tithi, auspicious naming letters, and Vedic traditions. Free birth chart calculator based on ancient Indian astrology."
        canonical="/birth-panchang"
      />
      <div className="container">
        <motion.div className={styles.header} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className={styles.title}>Baby Birth Panchang</h1>
          <p className={styles.subtitle}>Discover your baby's Nakshatra, Rashi, and traditional naming syllables based on birth details</p>
          <div className={styles.disclaimer}>
            <Info size={16} />
            <span>This is a simplified demonstration. For accurate Panchang calculations, a full astronomical computation engine (such as Swiss Ephemeris) is required. The values shown are illustrative and should be verified with a qualified astrologer.</span>
          </div>
        </motion.div>

        <div className={styles.layout}>
          <form className={styles.form} onSubmit={handleGenerate}>
            <div className={styles.formGroup}>
              <label className={styles.label}><Star size={16} /> Baby's Name (optional)</label>
              <input type="text" className={styles.input} placeholder="Enter baby's name" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
            </div>
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label}><Calendar size={16} /> Birth Date *</label>
                <input type="date" className={styles.input} required value={form.date} onChange={e => setForm(p => ({ ...p, date: e.target.value }))} />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}><Clock size={16} /> Birth Time</label>
                <input type="time" className={styles.input} value={form.time} onChange={e => setForm(p => ({ ...p, time: e.target.value }))} />
              </div>
            </div>
            <div className={styles.formGroup}>
              <label className={styles.label}><MapPin size={16} /> Birthplace</label>
              <input type="text" className={styles.input} placeholder="City name" value={form.city} onChange={e => setForm(p => ({ ...p, city: e.target.value }))} />
            </div>
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Latitude</label>
                <input type="text" className={styles.input} placeholder="e.g. 28.6139" value={form.lat} onChange={e => setForm(p => ({ ...p, lat: e.target.value }))} />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Longitude</label>
                <input type="text" className={styles.input} placeholder="e.g. 77.2090" value={form.lng} onChange={e => setForm(p => ({ ...p, lng: e.target.value }))} />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Timezone</label>
                <select className={styles.input} value={form.tz} onChange={e => setForm(p => ({ ...p, tz: e.target.value }))}>
                  <option value="+05:30">IST (+05:30)</option>
                  <option value="+00:00">UTC (+00:00)</option>
                  <option value="-05:00">EST (-05:00)</option>
                  <option value="+08:00">CST (+08:00)</option>
                  <option value="+09:00">JST (+09:00)</option>
                </select>
              </div>
            </div>
            <button type="submit" className={styles.submitBtn}>Generate Birth Panchang</button>
          </form>

          {result && (
            <motion.div className={styles.report} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h2 className={styles.reportTitle}>
                {form.name ? `${form.name}'s` : 'Baby'} Birth Profile
              </h2>
              <div className={styles.reportGrid}>
                <div className={styles.reportCard}>
                  <span className={styles.reportLabel}>Nakshatra</span>
                  <span className={styles.reportValue}>{result.nakshatra.name}</span>
                  <span className={styles.reportMeta}>Deity: {result.nakshatra.deity}</span>
                </div>
                <div className={styles.reportCard}>
                  <span className={styles.reportLabel}>Rashi (Moon Sign)</span>
                  <span className={styles.reportValue}>{result.rashi}</span>
                </div>
                <div className={styles.reportCard}>
                  <span className={styles.reportLabel}>Tithi</span>
                  <span className={styles.reportValue}>{result.tithi}</span>
                </div>
                <div className={styles.reportCard}>
                  <span className={styles.reportLabel}>Nakshatra Symbol</span>
                  <span className={styles.reportValue}>{result.nakshatra.symbol}</span>
                </div>
                <div className={styles.reportCard}>
                  <span className={styles.reportLabel}>Naming Syllables</span>
                  <span className={styles.reportValue}>{result.nakshatra.syllables.join(', ')}</span>
                  <span className={styles.reportMeta}>Traditional syllables for {result.nakshatra.name}</span>
                </div>
                <div className={styles.reportCard}>
                  <span className={styles.reportLabel}>Recommended Syllable</span>
                  <span className={styles.reportValue} style={{ fontSize: '2rem' }}>{result.syllables[0]}</span>
                  <span className={styles.reportMeta}>Based on Pada</span>
                </div>
              </div>
              <div className={styles.reportActions}>
                <button className={styles.printBtn} onClick={() => window.print()}>Print Report</button>
              </div>
              <p className={styles.reportDisclaimer}>
                These values are illustrative and based on a simplified calculation model.
                Traditional naming conventions may vary across different Hindu traditions and regions.
                Please verify with a qualified astrologer for accurate birth chart calculations.
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
