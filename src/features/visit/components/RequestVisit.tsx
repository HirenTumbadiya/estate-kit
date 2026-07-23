"use client";

import React, { useState } from 'react';
import { Input } from '@/components/Input/Input';
import { Select } from '@/components/Input/Select';
import { Button } from '@/components/Button/Button';
import styles from './RequestVisit.module.css';

/**
 * RequestVisit form component. Handles registration validation
 * and simulates submission with live ARIA announcements.
 */
export const RequestVisit: React.FC = () => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!name.trim()) newErrors.name = 'Full name is required.';
    if (!contact.trim()) {
      newErrors.contact = 'Contact email or phone is required.';
    } else if (
      contact.includes('@') && 
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)
    ) {
      newErrors.contact = 'Please enter a valid email address.';
    }
    if (!date) newErrors.date = 'Please select a date.';
    if (!time) newErrors.time = 'Please select a time slot.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
    }
  };

  return (
    <section id="request-visit-section" className={styles.section} aria-labelledby="request-visit-title">
      <div className={styles.overlay} />
      <div className={styles.formCard}>
        {submitted ? (
          <div className={styles.successMessage} role="status">
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', marginBottom: '0.5rem' }}>
              Booking Confirmed
            </h3>
            <p>Thank you, {name}. Our sales coordinators will contact you shortly to confirm your visit for {date} at {time}.</p>
          </div>
        ) : (
          <>
            <h2 id="request-visit-title" className={styles.title}>
              Request a Visit
            </h2>
            <form onSubmit={handleSubmit} className={styles.form} noValidate>
              <Input
                id="visit-name"
                label="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                error={errors.name}
                placeholder="Jane Doe"
                required
              />

              <Input
                label="Email / Phone Number"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                error={errors.contact}
                placeholder="jane.doe@example.com"
                required
              />

              <div className={styles.row}>
                <Input
                  label="Select Date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  error={errors.date}
                  required
                />

                <Select
                  label="Select Time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  error={errors.time}
                  placeholder="Choose a slot"
                  options={[
                    { value: 'Morning (09:00 - 12:00)', label: 'Morning (09:00 - 12:00)' },
                    { value: 'Afternoon (12:00 - 15:00)', label: 'Afternoon (12:00 - 15:00)' },
                    { value: 'Evening (15:00 - 18:00)', label: 'Evening (15:00 - 18:00)' }
                  ]}
                  required
                />
              </div>

              <div className={styles.buttonWrapper}>
                <Button 
                  type="submit" 
                  variant="primary" 
                  size="lg" 
                  className={styles.submitBtn}
                >
                  Send Request
                </Button>
              </div>
            </form>
          </>
        )}
      </div>
    </section>
  );
};
export default RequestVisit;
