import React from 'react';
import { Building, Building2, Key, Home, Compass, MapPin, Phone, Mail } from 'lucide-react';
import styles from './Footer.module.css';

/**
 * Footer component for Aura Residence.
 * Contains partnership badges, landmark contact addresses, navigation links,
 * and social profiles, complying with AAA content structures.
 */
export const Footer: React.FC = () => {
  return (
    <footer className={styles.footer} aria-label="Aura Footer">
      <div className={styles.container}>
        {/* Partner Logos/Icons Section */}
        <div className={styles.iconGrid} aria-label="Our Partnerships & Affiliations">
          <Building className={styles.partnerIcon} size={40} aria-label="Partner Real Estate Agency" />
          <Key className={styles.partnerIcon} size={40} aria-label="Key Secure Holdings" />
          <Home className={styles.partnerIcon} size={40} aria-label="Eco-Friendly Home Council" />
          <Building2 className={styles.partnerIcon} size={40} aria-label="Urban Development Association" />
          <Compass className={styles.partnerIcon} size={40} aria-label="Global Architects Guild" />
        </div>

        {/* Footer Navigation Columns */}
        <div className={styles.mainGrid}>
          <div className={styles.brandCol}>
            <div className={styles.logoWrapper}>
              <Building2 size={28} className={styles.partnerIcon} style={{ opacity: 1 }} aria-hidden="true" />
              <span className={styles.logoText}>Aura</span>
            </div>
            <p className={styles.brandDesc}>
              A premium, open-source real estate UI starter kit built to design beautiful, responsive property listings.
            </p>
            <address className={styles.address}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <MapPin size={16} aria-hidden="true" />
                <span>101 Avenue Boulevard, Suite 500</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <Phone size={16} aria-hidden="true" />
                <a href="tel:+15550199" className={styles.menuLink}>+1 (555) 0199</a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Mail size={16} aria-hidden="true" />
                <a href="mailto:contact@aura-residence.com" className={styles.menuLink}>contact@aura-residence.com</a>
              </div>
            </address>
          </div>

          <div className={styles.menuCol}>
            <h3 className={styles.menuTitle}>Share</h3>
            <ul className={styles.menuList}>
              <li><a href="#" className={styles.menuLink}>Facebook</a></li>
              <li><a href="#" className={styles.menuLink}>Twitter / X</a></li>
              <li><a href="#" className={styles.menuLink}>Instagram</a></li>
              <li><a href="#" className={styles.menuLink}>LinkedIn</a></li>
            </ul>
          </div>

          <div className={styles.menuCol}>
            <h3 className={styles.menuTitle}>Explore</h3>
            <ul className={styles.menuList}>
              <li><a href="#apartments-section" className={styles.menuLink}>Apartments</a></li>
              <li><a href="#request-visit-section" className={styles.menuLink}>Request Visit</a></li>
              <li><a href="#" className={styles.menuLink}>Amenities</a></li>
              <li><a href="#" className={styles.menuLink}>Blueprint Plans</a></li>
            </ul>
          </div>

          <div className={styles.menuCol}>
            <h3 className={styles.menuTitle}>Connect</h3>
            <ul className={styles.menuList}>
              <li><a href="#" className={styles.menuLink}>About Us</a></li>
              <li><a href="#" className={styles.menuLink}>Contact Agents</a></li>
              <li><a href="#" className={styles.menuLink}>Careers</a></li>
              <li><a href="#" className={styles.menuLink}>Support Helpdesk</a></li>
            </ul>
          </div>
        </div>

        {/* Copyright and Legals */}
        <div className={styles.bottomBar}>
          <p>&copy; {new Date().getFullYear()} Aura Residence. All rights reserved.</p>
          <ul className={styles.bottomLinks}>
            <li><a href="#" className={styles.menuLink}>Privacy Policy</a></li>
            <li><a href="#" className={styles.menuLink}>Cookie Preferences</a></li>
            <li><a href="#" className={styles.menuLink}>Accessibility Statement</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
