"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Palette, X } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { ThemeType } from '../context/ThemeContext';
import styles from './ThemeSelector.module.css';

interface ThemeInfo {
  id: ThemeType;
  name: string;
  bgColor: string;
  primaryColor: string;
}

const themesList: ThemeInfo[] = [
  { id: 'classic-dark', name: 'Classic Dark', bgColor: '#121212', primaryColor: '#D4AF37' },
  { id: 'cream-light', name: 'Cream Light', bgColor: '#FAF9F6', primaryColor: '#8F6A2E' },
  { id: 'ocean-breeze', name: 'Ocean Breeze', bgColor: '#0B132B', primaryColor: '#1C9A8E' },
  { id: 'emerald-estate', name: 'Emerald Estate', bgColor: '#0E1A17', primaryColor: '#1A936F' },
  { id: 'high-contrast-slate', name: 'Contrast Slate', bgColor: '#000000', primaryColor: '#FFFFFF' },
];

export const ThemeSelector: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close panel on clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close panel on pressing Escape key
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const togglePanel = () => setIsOpen((prev) => !prev);

  return (
    <div className={styles.container} ref={containerRef}>
      <button
        type="button"
        className={styles.trigger}
        onClick={togglePanel}
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-label="Toggle theme selection panel"
        title="Change theme"
      >
        {isOpen ? <X size={24} aria-hidden="true" /> : <Palette size={24} aria-hidden="true" />}
      </button>

      {isOpen && (
        <div className={styles.panel} role="dialog" aria-modal="true" aria-label="Theme Selector Options">
          <h2 className={styles.title}>Select Theme</h2>
          <ul className={styles.themeList}>
            {themesList.map((t) => {
              const isActive = theme === t.id;
              return (
                <li key={t.id} className={styles.themeItem}>
                  <button
                    type="button"
                    className={`${styles.themeButton} ${isActive ? styles.themeButtonActive : ''}`}
                    onClick={() => {
                      setTheme(t.id);
                      setIsOpen(false);
                    }}
                    aria-current={isActive ? 'true' : undefined}
                  >
                    <span 
                      className={styles.swatch} 
                      aria-hidden="true"
                    >
                      <span 
                        className={styles.swatchHalfBg} 
                        style={{ backgroundColor: t.bgColor }} 
                      />
                      <span 
                        className={styles.swatchHalfPrimary} 
                        style={{ backgroundColor: t.primaryColor }} 
                      />
                    </span>
                    <span>{t.name}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
};
