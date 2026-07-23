import React from 'react';
import { Card } from '@/components/Card/Card';
import { blogData } from '../data/blogData';
import styles from './BlogSection.module.css';

/**
 * BlogSection rendering a list of recent architecture and interior
 * design articles from our blog feed.
 */
export const BlogSection: React.FC = () => {
  return (
    <section className={styles.darkSection} aria-labelledby="blog-section-title">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.tagline}>News & Insight</span>
          <h2 id="blog-section-title" className={styles.title}>
            From Our Blog
          </h2>
        </div>

        <div className={styles.grid}>
          {blogData.map((post) => (
            <Card
              key={post.id}
              title={post.title}
              subtitle={post.category}
              imageSrc={post.imageUrl}
              imageAlt={`Cover design image for ${post.title}`}
              className={styles.blogCard}
              footer={
                <>
                  <span className={styles.date}>{post.date}</span>
                  <a href="#" className={styles.readMore} aria-label={`Read article: ${post.title}`}>
                    Read More
                  </a>
                </>
              }
            >
              <p>{post.summary}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
export default BlogSection;
