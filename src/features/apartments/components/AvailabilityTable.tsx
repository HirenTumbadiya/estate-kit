"use client";

import React, { useState } from 'react';
import { Table, ColumnProps } from '@/components/Table/Table';
import { Select } from '@/components/Input/Select';
import { apartmentsData, Apartment } from '../data/apartmentsData';
import styles from './AvailabilityTable.module.css';

/**
 * AvailabilityTable feature component. Allows real-time sorting/filtering of layouts,
 * with standard semantic table structures and accessible controls.
 */
export const AvailabilityTable: React.FC = () => {
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredData = statusFilter === 'all'
    ? apartmentsData
    : apartmentsData.filter((apt) => apt.status.toLowerCase() === statusFilter.toLowerCase());

  const columns: ColumnProps<Apartment>[] = [
    {
      key: 'title',
      header: 'Apartment',
      render: (row) => <strong>{row.title}</strong>
    },
    {
      key: 'bedsBaths',
      header: 'Beds / Baths'
    },
    {
      key: 'floor',
      header: 'Floor'
    },
    {
      key: 'price',
      header: 'Base Price',
      render: (row) => <span style={{ fontWeight: 600 }}>{row.price}</span>
    },
    {
      key: 'area',
      header: 'Gross Area'
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => {
        let badgeClass = styles.statusAvailable;
        if (row.status === 'Reserved') badgeClass = styles.statusReserved;
        if (row.status === 'Sold Out') badgeClass = styles.statusSoldOut;

        return (
          <span className={`${styles.statusBadge} ${badgeClass}`}>
            {row.status}
          </span>
        );
      }
    },
    {
      key: 'action',
      header: 'Actions',
      render: (row) => (
        <a
          href="#request-visit-section"
          className={styles.detailLink}
          onClick={(e) => {
            e.preventDefault();
            const el = document.getElementById('request-visit-section');
            if (el) {
              el.scrollIntoView({ behavior: 'smooth' });
              // Put focus on first input of form for accessibility
              const nameInput = document.getElementById('visit-name') as HTMLInputElement | null;
              nameInput?.focus();
            }
          }}
        >
          Request Info
        </a>
      )
    }
  ];

  return (
    <section className={styles.section} aria-labelledby="availability-table-title">
      <div className={styles.header}>
        <span className={styles.tagline}>Aura Units</span>
        <h2 id="availability-table-title" className={styles.title}>
          Check Availability
        </h2>
      </div>

      <div className={styles.controls}>
        <div className={styles.filterWrapper}>
          <Select
            label="Filter by Status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            options={[
              { value: 'all', label: 'All Layouts' },
              { value: 'available', label: 'Available' },
              { value: 'reserved', label: 'Reserved' },
              { value: 'sold out', label: 'Sold Out' }
            ]}
          />
        </div>
      </div>

      <Table<Apartment>
        columns={columns}
        data={filteredData}
        rowKey={(row) => row.id}
        captionText="Active availability listings for all apartments in Aura Residence."
      />
    </section>
  );
};
export default AvailabilityTable;
