import React from 'react';
import { Card } from '@/components/Card/Card';
import { apartmentsData } from '../data/apartmentsData';
import styles from './ApartmentList.module.css';

/**
 * ApartmentList renders a responsive grid of 6 apartment layout choices.
 * Supports zoomable cards, pricing tags, and accessibility badges.
 */
export const ApartmentList: React.FC = () => {
  return (
    <section id="apartments-section" className={styles.section} aria-labelledby="apartment-list-title">
      <div className={styles.header}>
        <span className={styles.tagline}>Apartments</span>
        <h2 id="apartment-list-title" className={styles.title}>
          Choose An Apartment
        </h2>
      </div>
      
      <div className={styles.grid}>
        {apartmentsData.map((apt) => (
          <Card
            key={apt.id}
            title={apt.title}
            imageSrc={apt.imageUrl}
            imageAlt={`Floor layout image for ${apt.title}`}
            badgeText={apt.status}
            footer={
              <div className={styles.footerWrapper}>
                <span className={styles.price}>{apt.price}</span>
                <span className={styles.size}>{apt.size}</span>
              </div>
            }
          />
        ))}
      </div>
    </section>
  );
};
export default ApartmentList;
