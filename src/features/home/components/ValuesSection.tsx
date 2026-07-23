import React from 'react';
import { Accordion, AccordionItem } from '@/components/Accordion/Accordion';
import styles from './ValuesSection.module.css';

const valuesItems: AccordionItem[] = [
  {
    id: 'rest-recreation',
    title: 'REST & RECREATION',
    content: 'Includes private rooftop lounges, state-of-the-art wellness centers, indoor swimming pools, and quiet meditation gardens for our residents.'
  },
  {
    id: 'hospital-care',
    title: 'EMERGENCY & HEALTHCARE',
    content: 'Located within a 5-minute drive of premium medical facilities, with a round-the-clock on-site first-aid support center and emergency shuttle service.'
  },
  {
    id: 'central-park',
    title: 'CENTRAL PARK ACCESS',
    content: 'Direct, secure gateway entry to the adjoining municipal nature reserve and Central Park grounds, providing miles of green hiking and jogging trails.'
  }
];

/**
 * ValuesSection lists core estate benefits inside a highly accessible
 * Accordion dropdown system.
 */
export const ValuesSection: React.FC = () => {
  return (
    <section className={styles.section} aria-labelledby="values-section-title">
      <div className={styles.grid}>
        <div className={styles.imageWrapper}>
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80"
            alt="Exterior architectural design of Aura Residence high rise building"
            className={styles.image}
            loading="lazy"
          />
        </div>
        <div className={styles.content}>
          <span className={styles.tagline}>Features</span>
          <h2 id="values-section-title" className={styles.title}>
            Values Of Living In Aura Residence
          </h2>
          <p className={styles.description}>
            We prioritize quality and luxury across every facet of residency. Our services are crafted to offer total convenience, support healthy lifestyle routines, and foster green leisure activities.
          </p>
          <Accordion items={valuesItems} />
        </div>
      </div>
    </section>
  );
};
export default ValuesSection;
