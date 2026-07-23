"use client";

import React, { useState, useId, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import styles from './Accordion.module.css';

export interface AccordionItem {
  id: string;
  title: string;
  content: string | React.ReactNode;
}

export interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
}

/**
 * Accordion component designed to match strict WAI-ARIA WCAG AAA accessibility guidelines.
 * Supports keyboard focus tracking (Arrow keys, Home, End) and aria tags.
 */
export const Accordion: React.FC<AccordionProps> = ({ items, allowMultiple = false }) => {
  const [openIds, setOpenIds] = useState<string[]>([]);
  const buttonRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});
  const baseId = useId();

  const toggleItem = (id: string) => {
    if (allowMultiple) {
      setOpenIds((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      );
    } else {
      setOpenIds((prev) => (prev.includes(id) ? [] : [id]));
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent, index: number) => {
    const total = items.length;
    let nextIndex = index;

    if (event.key === 'ArrowDown') {
      nextIndex = (index + 1) % total;
      event.preventDefault();
    } else if (event.key === 'ArrowUp') {
      nextIndex = (index - 1 + total) % total;
      event.preventDefault();
    } else if (event.key === 'Home') {
      nextIndex = 0;
      event.preventDefault();
    } else if (event.key === 'End') {
      nextIndex = total - 1;
      event.preventDefault();
    }

    if (nextIndex !== index) {
      const nextItemId = items[nextIndex].id;
      buttonRefs.current[nextItemId]?.focus();
    }
  };

  return (
    <div className={styles.container}>
      {items.map((item, index) => {
        const isOpen = openIds.includes(item.id);
        const headerId = `${baseId}-header-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;

        return (
          <div
            key={item.id}
            className={`${styles.item} ${isOpen ? styles.itemActive : ''}`}
          >
            <h3 className={styles.header}>
              <button
                ref={(el) => {
                  buttonRefs.current[item.id] = el;
                }}
                type="button"
                id={headerId}
                aria-controls={panelId}
                aria-expanded={isOpen}
                className={styles.trigger}
                onClick={() => toggleItem(item.id)}
                onKeyDown={(e) => handleKeyDown(e, index)}
              >
                <span>{item.title}</span>
                <ChevronDown
                  className={`${styles.icon} ${isOpen ? styles.iconRotated : ''}`}
                  size={20}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={headerId}
              className={`${styles.panel} ${isOpen ? styles.panelOpen : ''}`}
              style={{
                maxHeight: isOpen ? '1000px' : '0px',
              }}
            >
              <div className={styles.content}>{item.content}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
export default Accordion;
