"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Card } from '@/components/Card/Card';
import { Input } from '@/components/Input/Input';
import { Select } from '@/components/Input/Select';
import { blogData } from '@/features/blog/data/blogData';
import styles from './blog.module.css';

/**
 * Filterable Blog listing view.
 * Integrates direct textual queries and categorical dropdown selections.
 */
export default function BlogArchivePage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');

  const filteredPosts = blogData.filter((post) => {
    // Search query match
    if (query.trim() !== '') {
      const matchText = `${post.title} ${post.summary} ${post.category}`.toLowerCase();
      if (!matchText.includes(query.toLowerCase())) return false;
    }

    // Category match
    if (category !== 'all') {
      if (post.category.toLowerCase() !== category.toLowerCase()) return false;
    }

    return true;
  });

  return (
    <main id="main-content" className={styles.main}>
      {/* Banner */}
      <section className={styles.hero} aria-labelledby="blog-title">
        <h1 id="blog-title" className={styles.title}>
          Latest Insights
        </h1>
        <p className={styles.subtitle}>
          Stay updated with clean design trend studies, construction logs, and modern interior advice.
        </p>
      </section>

      <div className={styles.container}>
        {/* Search and Filters */}
        <section className={styles.controls} aria-label="Search and filter controls">
          <Input
            label="Search Articles"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type keywords (e.g. wood, minimalist...)"
          />

          <Select
            label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            options={[
              { value: 'all', label: 'All Categories' },
              { value: 'interior design', label: 'Interior Design' },
              { value: 'home architecture', label: 'Home Architecture' },
              { value: 'exterior styles', label: 'Exterior Styles' }
            ]}
          />
        </section>

        {/* Blog Grid */}
        <section aria-label="Article listings">
          {filteredPosts.length === 0 ? (
            <div className={styles.noResults} role="status">
              <p>No articles match your search parameters. Try general terms.</p>
            </div>
          ) : (
            <div className={styles.grid}>
              {filteredPosts.map((post) => (
                <Card
                  key={post.id}
                  title={post.title}
                  subtitle={post.category}
                  imageSrc={post.imageUrl}
                  imageAlt={`Cover illustration for ${post.title}`}
                  footer={
                    <div className={styles.cardFooter}>
                      <span className={styles.date}>{post.date}</span>
                      <Link 
                        href={`/blog/${post.id}`} 
                        className={styles.readMore}
                        aria-label={`Read full article: ${post.title}`}
                      >
                        Read Article
                      </Link>
                    </div>
                  }
                >
                  <p>{post.summary}</p>
                </Card>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
