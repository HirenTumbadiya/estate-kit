import React from 'react';
import styles from './ModernSpaces.module.css';

/**
 * ModernSpaces section presenting custom overlapping interior images
 * alongside branding narrative copy.
 */
export const ModernSpaces: React.FC = () => {
  return (
    <section className={styles.section} aria-labelledby="modern-spaces-title">
      <div className={styles.grid}>
        <div className={styles.imagesContainer}>
          <div className={styles.bgImageWrapper}>
            <img
              src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80"
              alt="Aura Residence modern exterior concrete curves"
              className={styles.image}
              loading="lazy"
            />
          </div>
          <div className={styles.fgImageWrapper}>
            <img
              src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80"
              alt="Aura Residence minimalist interior column hallways"
              className={styles.image}
              loading="lazy"
            />
          </div>
        </div>

        <div className={styles.textContent}>
          <span className={styles.tagline}>Overview</span>
          <h2 id="modern-spaces-title" className={styles.title}>
            Modern Spaces And Premium Apartment
          </h2>
          <p className={styles.description}>
            Aura Residence represents the peak of modern living, integrating architectural design with functional minimalism. Every layout, corner, and material is curated to produce a premium atmosphere of light, space, and quiet luxury.
          </p>
          <p className={styles.description}>
            Experience open-plan living rooms, customized double-glazed window structures, and high-efficiency automation settings. Learn more about our <a href="#apartments-section" className={styles.link}>available floor plans</a> or contact our consulting agents.
          </p>
        </div>
      </div>
    </section>
  );
};
export default ModernSpaces;
