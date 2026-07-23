import React from 'react';
import styles from './Card.module.css';

export interface CardProps {
  title: string;
  subtitle?: string;
  imageSrc?: string;
  imageAlt?: string;
  badgeText?: string;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  hoverable?: boolean;
  className?: string;
}

/**
 * Reusable Card component for displaying apartments, blog posts, and team members.
 * Supports image scaling, tag overlays, and modular slots for body and footer.
 */
export const Card: React.FC<CardProps> = ({
  title,
  subtitle,
  imageSrc,
  imageAlt,
  badgeText,
  children,
  footer,
  hoverable = true,
  className = ''
}) => {
  const cardClass = [
    styles.card,
    hoverable ? styles.cardHoverable : '',
    className
  ].join(' ').trim();

  return (
    <article className={cardClass}>
      {imageSrc && (
        <div className={styles.imageWrapper}>
          <img
            src={imageSrc}
            alt={imageAlt || title}
            className={styles.image}
            loading="lazy"
          />
          {badgeText && <span className={styles.badge}>{badgeText}</span>}
        </div>
      )}
      
      <div className={styles.content}>
        <header className={styles.header}>
          <h3 className={styles.title}>{title}</h3>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </header>

        {children && <div className={styles.body}>{children}</div>}

        {footer && <footer className={styles.footer}>{footer}</footer>}
      </div>
    </article>
  );
};
export default Card;
