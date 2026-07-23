"use client";

import React, { createContext, useEffect, useState } from 'react';

export type ThemeType =
  | 'classic-dark'
  | 'cream-light'
  | 'ocean-breeze'
  | 'emerald-estate'
  | 'high-contrast-slate';

export interface ThemeContextProps {
  theme: ThemeType;
  setTheme: (theme: ThemeType) => void;
}

export const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeType>('classic-dark');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('aura-theme') as ThemeType;
    if (savedTheme) {
      setThemeState(savedTheme);
      document.documentElement.setAttribute('data-theme', savedTheme);
    } else {
      document.documentElement.setAttribute('data-theme', 'classic-dark');
    }
    setMounted(true);
  }, []);

  const setTheme = (newTheme: ThemeType) => {
    setThemeState(newTheme);
    localStorage.setItem('aura-theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  // Render children normally but hide them briefly during mount to avoid light theme SSR flash
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div style={{ opacity: mounted ? 1 : 0, transition: 'opacity 0.15s ease' }}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};
