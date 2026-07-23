import React from 'react';
import styles from './DiscoverStats.module.css';

/**
 * DiscoverStats section displaying structural dimensions and project size
 * overlays over a faint grid layout.
 */
export const DiscoverStats: React.FC = () => {
  return (
    <section className={styles.statsSection} aria-labelledby="stats-title">
      <div className={styles.container}>
        <span className={styles.tagline}>All The Information</span>
        <h2 id="stats-title" className={styles.title}>
          Discover The Building
        </h2>
        <div className={styles.grid}>
          <div className={styles.statItem}>
            <span className={styles.number}>3526</span>
            <span className={styles.label}>Sq Ft Area</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.number}>629</span>
            <span className={styles.label}>Apartments</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.number}>1850</span>
            <span className={styles.label}>Parking Lot</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.number}>3609</span>
            <span className={styles.label}>Rooms</span>
          </div>
        </div>
      </div>
    </section>
  );
};
export default DiscoverStats;
