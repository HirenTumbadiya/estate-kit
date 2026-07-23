import React from 'react';
import { Card } from '@/components/Card/Card';
import { teamData } from '../data/teamData';
import styles from './TeamSection.module.css';

/**
 * TeamSection displays profile cards for architectural and project designers
 * on the Aura project.
 */
export const TeamSection: React.FC = () => {
  return (
    <section className={styles.section} aria-labelledby="team-section-title">
      <div className={styles.header}>
        <span className={styles.tagline}>Aura Team</span>
        <h2 id="team-section-title" className={styles.title}>
          Meet The Team
        </h2>
      </div>

      <div className={styles.grid}>
        {teamData.map((member) => (
          <Card
            key={member.id}
            title={member.name}
            subtitle={member.role}
            imageSrc={member.imageUrl}
            imageAlt={`Professional portrait of ${member.name}, ${member.role}`}
            footer={
              <ul className={styles.socialLinks} aria-label={`${member.name} social profiles`}>
                <li>
                  <a href="#" className={styles.socialLink} aria-label={`${member.name} LinkedIn`}>
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="#" className={styles.socialLink} aria-label={`${member.name} Portfolio`}>
                    Portfolio
                  </a>
                </li>
              </ul>
            }
          >
            <p>{member.description}</p>
          </Card>
        ))}
      </div>
    </section>
  );
};
export default TeamSection;
