import React from 'react';
import styles from './Testimonials.module.css';

/**
 * Testimonials component displaying customer reviews/blockquotes.
 */
export const Testimonials: React.FC = () => {
  return (
    <section className={styles.section} aria-labelledby="testimonials-title">
      <div className={styles.quoteContainer}>
        <span className={styles.tagline}>Testimonials</span>
        <h2 id="testimonials-title" className={styles.title}>
          What Clients Say
        </h2>
        <blockquote className={styles.blockquote}>
          &ldquo;Moving into Aura Residence has completely redefined our concept of city living. The natural light, structural layouts, and responsive heating controls make it an absolute pleasure to wake up here every single day.&rdquo;
        </blockquote>
        <div className={styles.clientInfo}>
          <img
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80"
            alt="Sofia Jhon, Client at Aura Residence"
            className={styles.avatar}
            loading="lazy"
          />
          <div className={styles.clientDetails}>
            <cite className={styles.clientName}>Sofia Jhon</cite>
            <p className={styles.clientRole}>Homeowner, Client</p>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Testimonials;
