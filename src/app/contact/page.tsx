import React from 'react';
import { Metadata } from 'next';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { RequestVisit } from '@/features/visit/components/RequestVisit';
import { Table, ColumnProps } from '@/components/Table/Table';
import styles from './contact.module.css';

export const metadata: Metadata = {
  title: 'Contact Us | Aura Residence',
  description: 'Book a private tour or reach out to our consulting sales team at Aura Residence.',
};

interface OfficeHoursRow {
  day: string;
  hours: string;
}

const officeHoursData: OfficeHoursRow[] = [
  { day: 'Monday - Friday', hours: '09:00 AM - 06:00 PM' },
  { day: 'Saturday', hours: '10:00 AM - 04:00 PM' },
  { day: 'Sunday', hours: 'Closed' }
];

const columns: ColumnProps<OfficeHoursRow>[] = [
  { key: 'day', header: 'Day' },
  { key: 'hours', header: 'Hours' }
];

export default function ContactPage() {
  return (
    <main id="main-content" className={styles.main}>
      {/* Banner */}
      <section className={styles.hero} aria-labelledby="contact-page-title">
        <h1 id="contact-page-title" className={styles.title}>
          Contact Us
        </h1>
        <p className={styles.subtitle}>
          Book a private visit at the complex or consult our sales advisors.
        </p>
      </section>

      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Left Column: Coordinates & Hours */}
          <section className={styles.contactInfo} aria-label="Aura Contact coordinates">
            <div className={styles.infoBlock}>
              <h2 className={styles.blockTitle}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                  <MapPin size={20} aria-hidden="true" />
                  Address
                </span>
              </h2>
              <address className={styles.blockText}>
                Aura Sales Gallery<br />
                101 Avenue Boulevard, Suite 500<br />
                New York, NY 10001
              </address>
            </div>

            <div className={styles.infoBlock}>
              <h2 className={styles.blockTitle}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Phone size={20} aria-hidden="true" />
                  Call or Email
                </span>
              </h2>
              <div className={styles.blockText}>
                <p>Office: <a href="tel:+15550199" style={{ color: 'inherit', textDecoration: 'underline' }}>+1 (555) 0199</a></p>
                <p>Support: <a href="mailto:contact@aura-residence.com" style={{ color: 'inherit', textDecoration: 'underline' }}>contact@aura-residence.com</a></p>
              </div>
            </div>

            {/* Office Hours Table */}
            <div className={styles.infoBlock}>
              <h2 className={styles.blockTitle}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <Clock size={20} aria-hidden="true" />
                  Office Hours
                </span>
              </h2>
              <Table<OfficeHoursRow>
                columns={columns}
                data={officeHoursData}
                rowKey={(row) => row.day}
                captionText="Aura sales gallery weekly office opening hours."
              />
            </div>

            {/* Map Mock */}
            <div className={styles.mapMock} aria-hidden="true">
              <span className={styles.mapLabel}>Enclosed Map Coordinates Coordinates</span>
            </div>
          </section>

          {/* Right Column: Embedded booking form */}
          <div>
            <RequestVisit />
          </div>
        </div>
      </div>
    </main>
  );
}
