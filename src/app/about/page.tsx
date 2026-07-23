import React from 'react';
import { Metadata } from 'next';
import { TeamSection } from '@/features/team/components/TeamSection';
import { Accordion, AccordionItem } from '@/components/Accordion/Accordion';
import styles from './about.module.css';

export const metadata: Metadata = {
  title: 'About Us | Aura Residence',
  description: 'Learn about the philosophy, architecture, and team of project professionals behind the creation of Aura Residence.',
};

const faqItems: AccordionItem[] = [
  {
    id: 'material-quality',
    title: 'What materials are used in construction?',
    content: 'We utilize low-carbon reinforced concrete, high-efficiency thermal insulation blocks, and premium triple-glazed window assemblies to maximize structural durability and indoor comfort.'
  },
  {
    id: 'eco-footprint',
    title: 'How does the project support sustainability?',
    content: 'Aura features smart solar energy storage, dynamic rainwater harvesting circuits, and active greywater purification lines to reduce municipal utility footprints by up to 45%.'
  },
  {
    id: 'buying-process',
    title: 'What is the scheduling and purchase workflow?',
    content: 'Interested buyers register a private visit online. Our team then hosts a blueprint layout consultation walkthrough. Legal reservation requires a 10% holding deposit.'
  }
];

export default function AboutPage() {
  return (
    <main id="main-content" className={styles.main}>
      {/* Banner */}
      <section className={styles.hero} aria-labelledby="about-page-title">
        <h1 id="about-page-title" className={styles.title}>
          About Aura
        </h1>
        <p className={styles.subtitle}>
          Designing luxury spaces for ecological durability and premium comfort.
        </p>
      </section>

      <div className={styles.container}>
        {/* Story Section */}
        <section className={styles.storySection} aria-label="Our story and concept">
          <div className={styles.imageWrapper}>
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80"
              alt="Aura architectural high-rise layout overlooking city skyline"
              className={styles.image}
              loading="lazy"
            />
          </div>
          <div className={styles.storyContent}>
            <h2 className={styles.storyTitle}>Our Philosophy</h2>
            <p className={styles.storyDesc}>
              Aura Residence represents an evolution in urban living. Designed by award-winning architectural guilds, the complex merges structural grid styling with soft natural curves.
            </p>
            <p className={styles.storyDesc}>
              We believe a home should inspire quiet rejuvenation. Our layouts prioritize open space, ventilation lines, and state-of-the-art climate integrations to produce a comfortable, premium environment.
            </p>
          </div>
        </section>

        {/* Metrics Grid */}
        <section className={styles.metricsSection} aria-labelledby="metrics-title">
          <h2 id="metrics-title" className="sr-only">Project Metrics</h2>
          <div className={styles.metricsGrid}>
            <div>
              <div className={styles.metricVal}>2024</div>
              <div className={styles.metricLbl}>Project Begun</div>
            </div>
            <div>
              <div className={styles.metricVal}>4.8/5</div>
              <div className={styles.metricLbl}>Client Rating</div>
            </div>
            <div>
              <div className={styles.metricVal}>A++</div>
              <div className={styles.metricLbl}>Energy Rating</div>
            </div>
            <div>
              <div className={styles.metricVal}>100%</div>
              <div className={styles.metricLbl}>Sold Guarantee</div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <TeamSection />

        {/* FAQ Section */}
        <section style={{ marginTop: '6rem' }} aria-labelledby="faq-title">
          <h2 id="faq-title" className={styles.teamTitle}>
            Frequently Asked Questions
          </h2>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <Accordion items={faqItems} />
          </div>
        </section>
      </div>
    </main>
  );
}
