"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Card } from '@/components/Card/Card';
import { Select } from '@/components/Input/Select';
import { apartmentsData } from '@/features/apartments/data/apartmentsData';
import styles from './apartments.module.css';

/**
 * Filterable Apartments listing catalog view.
 * Enables live client-side filtering on layout specs.
 */
export default function ApartmentsArchivePage() {
  const [beds, setBeds] = useState('all');
  const [maxPrice, setMaxPrice] = useState('all');
  const [status, setStatus] = useState('all');

  const filteredApartments = apartmentsData.filter((apt) => {
    // Beds filter
    if (beds !== 'all') {
      const aptBeds = parseInt(apt.bedsBaths.split('/')[0], 10);
      if (aptBeds !== parseInt(beds, 10)) return false;
    }

    // Price filter
    if (maxPrice !== 'all') {
      const numericalPrice = parseInt(apt.price.replace(/[$,]/g, ''), 10);
      if (numericalPrice > parseInt(maxPrice, 10)) return false;
    }

    // Status filter
    if (status !== 'all') {
      if (apt.status.toLowerCase() !== status.toLowerCase()) return false;
    }

    return true;
  });

  return (
    <main id="main-content" className={styles.main}>
      {/* Banner */}
      <section className={styles.hero} aria-labelledby="apartments-title">
        <h1 id="apartments-title" className={styles.title}>
          Floor Plans
        </h1>
        <p className={styles.subtitle}>
          Browse our premium architectural floor plans and check active availability in the complex.
        </p>
      </section>

      <div className={styles.container}>
        {/* Filtering Panel */}
        <section className={styles.filterPanel} aria-labelledby="filter-title">
          <h2 id="filter-title" className={styles.filterTitle}>
            Filter Units
          </h2>
          <div className={styles.filterGrid}>
            <Select
              label="Bedrooms"
              value={beds}
              onChange={(e) => setBeds(e.target.value)}
              options={[
                { value: 'all', label: 'All Bedrooms' },
                { value: '1', label: '1 Bedroom' },
                { value: '2', label: '2 Bedrooms' },
                { value: '3', label: '3 Bedrooms' },
                { value: '4', label: '4 Bedrooms' }
              ]}
            />

            <Select
              label="Maximum Base Price"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              options={[
                { value: 'all', label: 'No Limit' },
                { value: '2000', label: 'Under $2,000 / mo' },
                { value: '4000', label: 'Under $4,000 / mo' },
                { value: '6000', label: 'Under $6,000 / mo' }
              ]}
            />

            <Select
              label="Availability Status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              options={[
                { value: 'all', label: 'All Statuses' },
                { value: 'available', label: 'Available' },
                { value: 'reserved', label: 'Reserved' },
                { value: 'sold out', label: 'Sold Out' }
              ]}
            />
          </div>
        </section>

        {/* Listings Grid */}
        <section aria-label="Filtered Apartment Catalog">
          {filteredApartments.length === 0 ? (
            <div className={styles.noResults} role="status">
              <p>No layouts match your filter settings. Try adjusting your fields.</p>
            </div>
          ) : (
            <div className={styles.grid}>
              {filteredApartments.map((apt) => (
                <Card
                  key={apt.id}
                  title={apt.title}
                  imageSrc={apt.imageUrl}
                  imageAlt={`Floor layout image for ${apt.title}`}
                  badgeText={apt.status}
                  footer={
                    <div className={styles.cardFooter}>
                      <span className={styles.price}>{apt.price}</span>
                      <Link 
                        href={`/apartments/${apt.id}`} 
                        className={styles.detailLink}
                        aria-label={`View unit details for ${apt.title}`}
                      >
                        View Details
                      </Link>
                    </div>
                  }
                >
                  <p>A beautifully designed {apt.size} residence located on the {apt.floor} floor with {apt.bedsBaths} Bed/Bath mapping.</p>
                </Card>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
