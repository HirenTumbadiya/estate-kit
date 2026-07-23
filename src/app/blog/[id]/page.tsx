import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';
import { blogData } from '@/features/blog/data/blogData';
import styles from '../blog.module.css';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return blogData.map((post) => ({
    id: post.id,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const post = blogData.find((p) => p.id === id);
  
  return {
    title: post ? `${post.title} | Aura Blog` : 'Blog Article',
    description: post ? post.summary : 'Read our latest architectural insights.',
  };
}

/**
 * Dynamic Blog Article Reader page.
 * Renders editorial layout with responsive headers and citation highlights.
 */
export default async function BlogDetailPage({ params }: PageProps) {
  const { id } = await params;
  const post = blogData.find((p) => p.id === id);

  if (!post) {
    notFound();
  }

  return (
    <main id="main-content" className={styles.detailContainer}>
      <Link href="/blog" className={styles.backLink}>
        <ChevronLeft size={16} aria-hidden="true" />
        <span>Back to articles</span>
      </Link>

      <article>
        <header className={styles.postHeader}>
          <span className={styles.postCategory}>{post.category}</span>
          <h1 className={styles.postTitle}>{post.title}</h1>
          <div className={styles.postMeta}>
            <time dateTime="2026-02-12">{post.date}</time> &bull; By Aura Design Editorial
          </div>
        </header>

        <div className={styles.postImageWrapper}>
          <img
            src={post.imageUrl}
            alt={`Illustration depicting design ideas for ${post.title}`}
            className={styles.postImage}
          />
        </div>

        <div className={styles.postContent}>
          <p style={{ fontSize: '1.25rem', fontWeight: 500, lineHeight: 1.6, marginBottom: '1rem' }}>
            {post.summary}
          </p>
          <p>
            When building modern residential environments, matching natural raw elements with clean concrete guidelines is a balancing act. Designers frequently struggle with visual weight—determining where to introduce warm accents like wood paneling or brass hardware without detracting from clean geometric structural aesthetics.
          </p>
          <blockquote className={styles.postQuote}>
            &ldquo;A house is not merely a concrete shelter; it is an ecosystem of lighting lines, sound containment, and structural warmth.&rdquo;
          </blockquote>
          <p>
            By designing floor plans with high-efficiency triple-glazed facade panels, we capture maximum daylight while reducing outer thermal transfers. In our upcoming layouts, dynamic automation allows residents to control window louvers and ambient lighting configurations from central control pads.
          </p>
          <p>
            Stay tuned as we continue building and sharing architectural logs from the development site of Aura Residence. For booking details, head over to our contact portal.
          </p>
        </div>
      </article>
    </main>
  );
}
