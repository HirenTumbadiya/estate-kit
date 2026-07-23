"use client";

import React from 'react';
import { Button } from '@/components/Button/Button';
import styles from './Hero.module.css';

/**
 * Landing Page Hero section for Aura Residence.
 * Fully responsive typography and accessible links.
 */
export const Hero: React.FC = () => {
  return (
    <section className={styles.hero} aria-label="Introduction Banner">
      <div className={styles.overlay} />
      <div className={styles.content}>
        <span className={styles.tagline}>Convenient Location</span>
        <h1 className={styles.title}>
          Beautiful Spaces In The Best Places
        </h1>
        <p className={styles.description}>
          Welcome to Aura Residence. A thoughtfully curated showcase of architectural excellence, tailored modern spaces, and luxury amenities.
        </p>
        <div className={styles.actionWrapper}>
          <Button
            variant="primary"
            size="lg"
            onClick={() => {
              const el = document.getElementById('apartments-section');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Explore Spaces
          </Button>
        </div>
      </div>
    </section>
  );
};
export default Hero;
