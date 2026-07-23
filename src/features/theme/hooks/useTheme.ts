"use client";

import { useContext } from 'react';
import { ThemeContext, ThemeContextProps } from '../context/ThemeContext';

/**
 * Custom hook to access and update the active Aura UI kit theme.
 * Must be used within a ThemeProvider wrapper.
 */
export const useTheme = (): ThemeContextProps => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
