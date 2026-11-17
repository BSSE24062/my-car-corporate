import type { Metadata } from 'next';
import Link from 'next/link';
import Script from 'next/script';
import { ChevronRight, Calendar, Phone, ArrowRight } from 'lucide-react';
import { cldOgUrl } from '@/lib/cloudinary';
import { BASE_URL, siteMetadata, getBreadcrumbsSchema } from '@/lib/seo-schema';
import styles from './blog.module.css';

export const metadata: Metadata = {
  title: 'Executive Chauffeur & Travel Journal | Elite Cars Australia Blog',
  description:
    'Explore executive travel insights, luxury chauffeur guides, airport transfer tips, and corporate fleet features across Sydney, Melbourne, Brisbane, Perth, and Australia nationwide.',
  keywords: [
    'chauffeur blog australia',
    'executive travel insights',
    'luxury chauffeur sydney blog',
    'airport transfer guide australia',
    'corporate travel transport',
    'melbourne chauffeur tips',
    'private aviation ground transport',
    'wedding car hire guide'
  ],
  alternates: {
    canonical: `${BASE_URL}/blog`,
  },
  openGraph: {
    title: 'Executive Chauffeur & Travel Journal | Elite Cars Australia Blog',
    description:
      'Curated guides, corporate logistics updates, airport transfer advice, and luxury chauffeur fleet highlights across Australia.',
    url: `${BASE_URL}/blog`,
    siteName: siteMetadata.siteName,
    images: [
      {
        url: cldOgUrl('/Hero/audiMain.png', BASE_URL),
        width: 1200,
        height: 630,
        alt: 'Elite Cars Australia Executive Chauffeur & Travel Journal',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Executive Chauffeur & Travel Journal | Elite Cars Australia Blog',
    description:
      'Executive travel insights, airport transfer guides, and luxury chauffeur updates across Australia.',
    images: [cldOgUrl('/Hero/audiMain.png', BASE_URL)],
  },
};

export default function BlogPage() {
  const breadcrumbsSchema = getBreadcrumbsSchema([
    { name: 'Home', url: '/' },
    { name: 'Blog', url: '/blog' },
  ]);

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${BASE_URL}/blog#blog`,
    name: 'Elite Cars Australia Travel Journal & Executive Blog',
    description:
      'Insights, travel logistics, airport transfer advice, and corporate transport news across Australia.',
    url: `${BASE_URL}/blog`,
    publisher: {
      '@id': `${BASE_URL}/#organization`,
    },
    inLanguage: 'en-AU',
  };

  return (
    <main className={styles.blogPage}>
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />

      {/* Hero Header */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <span className={styles.badge}>Insights &amp; Industry Guides</span>
          <h1>Executive Chauffeur &amp; Travel Journal</h1>
          <p>
            Insider travel guides, corporate transit logistics, airport transfer advice, and
            luxury fleet features from Australia&apos;s premier private chauffeur service.
          </p>
        </div>
      </section>

      {/* Breadcrumbs Navigation */}
      <nav className={styles.breadcrumbsBar} aria-label="Breadcrumb">
        <div className={styles.breadcrumbsContainer}>
          <Link href="/">Home</Link>
          <ChevronRight size={13} />
          <span className={styles.breadcrumbCurrent}>Blog</span>
        </div>
      </nav>

      {/* Content Area with Soro Blog Host */}
      <div className={styles.contentArea}>
        <div className={styles.soroHostCard}>
          {/*
            Soro Blog Container & Embed Script
            Target ID: "soro-blog" (clean empty container required by Soro)
          */}
          <div id="soro-blog" className={styles.soroBlog}></div>

          <noscript>
            <p style={{ color: '#c9a86a', padding: '20px 0', textAlign: 'center' }}>
              Please enable JavaScript in your browser to view the latest articles from the Elite Cars Australia Journal.
            </p>
          </noscript>
        </div>

        {/* Bottom CTA for Readers */}
        <section className={styles.ctaSection}>
          <h2>Reserve Your Executive Chauffeur Today</h2>
          <p>
            Experience punctual meet-and-greet airport transfers, corporate accounts with 30-day invoicing, and pristine Mercedes-Benz &amp; BMW vehicles nationwide.
          </p>
          <div className={styles.ctaActions}>
            <Link href="/#booking" className={styles.btnPrimary}>
              <Calendar size={18} />
              <span>Book Ride / Get a Quote</span>
              <ArrowRight size={16} />
            </Link>
            <a href="tel:+61430729993" className={styles.btnSecondary}>
              <Phone size={18} />
              <span>Direct Concierge: +61 430 729 993</span>
            </a>
          </div>
        </section>
      </div>

      {/* Soro Dynamic Blog Embed Script */}
      <Script
        id="soro-blog-script"
        src="https://app.trysoro.com/api/embed/8955ea9e-02bb-443e-a16b-0a6d9184d46f"
        strategy="afterInteractive"
      />
    </main>
  );
}

