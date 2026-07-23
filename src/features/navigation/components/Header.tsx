"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Building2, Menu, X } from 'lucide-react';
import styles from './Header.module.css';

interface NavItem {
  label: string;
  href: string;
}

const navLinks: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Apartments', href: '/apartments' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' }
];

/**
 * Sticky Header Navigation component.
 * Tracks active links using usePathname, implements accessible keyboard triggers,
 * and collapses into a drawer on mobile viewports.
 */
export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Close drawer on path changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Close mobile drawer on resize to larger viewport
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleMenu = () => setIsOpen((prev) => !prev);

  return (
    <header className={styles.header} aria-label="Global navigation header">
      <div className={styles.container}>
        <Link href="/" className={styles.logoLink} aria-label="Aura Residence Homepage">
          <Building2 size={24} className={styles.logoIcon} aria-hidden="true" />
          <span className={styles.logoText}>Aura</span>
        </Link>

        {/* Desktop Navbar */}
        <nav className={styles.nav} aria-label="Desktop Nav">
          <ul className={styles.navList}>
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile Toggle Trigger */}
        <button
          type="button"
          className={styles.toggleBtn}
          onClick={toggleMenu}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation-menu"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>

        {/* Mobile Drawer Panel */}
        {isOpen && (
          <nav 
            id="mobile-navigation-menu" 
            className={styles.mobileMenu} 
            aria-label="Mobile Nav"
          >
            <ul className={styles.mobileList}>
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`${styles.mobileLink} ${isActive ? styles.mobileLinkActive : ''}`}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
};
export default Header;
