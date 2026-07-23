"use client";

import React, { useState } from 'react';
import { Input } from '@/components/Input/Input';
import { Button } from '@/components/Button/Button';
import styles from './detail.module.css';

interface BookingFormProps {
  unitName: string;
}

/**
 * Dedicated Booking form for dynamic Apartment details.
 * Communicates availability inquiries specific to the current unit.
 */
export const BookingForm: React.FC<BookingFormProps> = ({ unitName }) => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) {
      setError('Please fill in all details.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className={styles.successBlock} role="status" style={{ textAlign: 'center', padding: '1rem 0' }}>
        <p style={{ fontWeight: '700', color: 'var(--color-success)', marginBottom: '0.5rem' }}>
          Enquiry Received
        </p>
        <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
          We have catalogued your inquiry for <strong>{unitName}</strong>. Our consultants will reach out to you shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }} noValidate>
      <Input
        label="Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="John Doe"
        required
      />

      <Input
        label="Email / Phone"
        value={contact}
        onChange={(e) => setContact(e.target.value)}
        placeholder="john@example.com"
        required
      />

      {error && <span style={{ color: 'var(--color-error)', fontSize: '0.8125rem' }}>{error}</span>}

      <Button type="submit" variant="primary" style={{ width: '100%' }}>
        Inquire About Unit
      </Button>
    </form>
  );
};
export default BookingForm;
