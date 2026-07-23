import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';
import { apartmentsData } from '@/features/apartments/data/apartmentsData';
import { BookingForm } from './BookingForm';
import styles from './detail.module.css';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return apartmentsData.map((apt) => ({
    id: apt.id,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const apt = apartmentsData.find((a) => a.id === id);
  
  return {
    title: apt ? `${apt.title} | Aura Residence` : 'Layout details',
    description: apt 
      ? `Check specifications, area sizes, base pricing, and availability status for ${apt.title} at Aura.`
      : 'Layout details',
  };
}

/**
 * Dynamic detail route rendering structural statistics, blueprint mock drawings,
 * and context-aware booking enquiry modules.
 */
export default async function ApartmentDetailPage({ params }: PageProps) {
  const { id } = await params;
  const apt = apartmentsData.find((a) => a.id === id);

  if (!apt) {
    notFound();
  }

  let statusClass = styles.statusAvailable;
  if (apt.status === 'Reserved') statusClass = styles.statusReserved;
  if (apt.status === 'Sold Out') statusClass = styles.statusSoldOut;

  return (
    <main id="main-content" className={styles.container}>
      <Link href="/apartments" className={styles.backLink}>
        <ChevronLeft size={16} aria-hidden="true" />
        <span>Back to floor plans</span>
      </Link>

      <div className={styles.grid}>
        {/* Left Columns - Imagery & Blueprint Info */}
        <section aria-labelledby="detail-title">
          <h1 id="detail-title" className={styles.title}>
            {apt.title}
          </h1>
          <p className={styles.subtitle}>Aura Residential Complex &bull; Luxury Unit</p>

          <div className={styles.imageWrapper}>
            <img
              src={apt.imageUrl}
              alt={`Interior design concept layout render for ${apt.title}`}
              className={styles.image}
            />
          </div>

          <h2 className={styles.specsTitle}>Specifications</h2>
          <div className={styles.specGrid}>
            <div className={styles.specItem}>
              <span className={styles.specLabel}>Gross Area</span>
              <span className={styles.specVal}>{apt.area}</span>
            </div>
            <div className={styles.specItem}>
              <span className={styles.specLabel}>Beds / Baths</span>
              <span className={styles.specVal}>{apt.bedsBaths}</span>
            </div>
            <div className={styles.specItem}>
              <span className={styles.specLabel}>Floor Location</span>
              <span className={styles.specVal}>{apt.floor}</span>
            </div>
            <div className={styles.specItem}>
              <span className={styles.specLabel}>Automation Support</span>
              <span className={styles.specVal}>Active</span>
            </div>
          </div>

          {/* Blueprint plan mock layout */}
          <div className={styles.blueprintSection}>
            <h3 className={styles.blueprintTitle}>Layout Blueprint</h3>
            <div className={styles.blueprintGrid} aria-hidden="true">
              <span className={styles.blueprintLabel}>Architectural Wireframe Grid</span>
            </div>
          </div>
        </section>

        {/* Right Columns - Fixed Booking Card */}
        <aside className={styles.bookingCard} aria-label="Booking and Inquiry Options">
          <div className={styles.bookingPrice}>{apt.price} <span style={{ fontSize: '1rem', color: 'var(--color-text-muted)', fontWeight: 400 }}>/ month</span></div>
          <div className={`${styles.bookingStatus} ${statusClass}`}>{apt.status}</div>
          <p className={styles.bookingDesc}>
            Pricing includes common complex amenities, reserved parking slots, heating line access, and nature park gate passes.
          </p>
          <BookingForm unitName={apt.title} />
        </aside>
      </div>
    </main>
  );
}
