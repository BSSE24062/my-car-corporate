'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Script from 'next/script';
import { ChevronRight, Calendar, Phone, ArrowRight } from 'lucide-react';
import { cldUrl } from '@/lib/cloudinary';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AIAssistant from '@/components/AIAssistant';
import styles from './blog.module.css';

// Cloudinary hero images — same set as the main site hero, luxury & consistent
const HERO_SLIDES = [
  {
    desktop: '/Hero/hero-bg-1.jpg',
    mobile: '/Hero/mobile_hero/hero-bg-1.jpg',
    alt: 'Elite Cars Australia luxury chauffeur service',
  },
  {
    desktop: '/Services/AirportPickups.jpg',
    mobile: '/Services/mobile_services/AirportPickups.jpg',
    alt: 'Professional airport chauffeur transfers Australia',
  },
  {
    desktop: '/Services/professional.jpg',
    mobile: '/Services/mobile_services/professional.jpg',
    alt: 'Executive corporate chauffeur service',
  },
  {
    desktop: '/Hero/hero-bg-3.jpg',
    mobile: '/Hero/mobile_hero/hero-bg-3.jpg',
    alt: 'Luxury Mercedes-Benz chauffeur fleet Australia',
  },
];

const SLIDE_INTERVAL = 5000;

export default function BlogClient() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goToSlide = useCallback((index: number) => {
    setIsTransitioning(true);
    setActiveSlide(index);
    setTimeout(() => setIsTransitioning(false), 1400);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className={styles.blogPage}>
      <Navbar />

      {/* ── Hero with Slideshow ── */}
      <section className={styles.hero}>
        {/* Slideshow backgrounds */}
        <div className={styles.heroSlideshow}>
          {HERO_SLIDES.map((slide, i) => (
            <div
              key={i}
              className={`${styles.heroSlideItem} ${i === activeSlide ? styles.heroSlideItemActive : ''}`}
              style={{
                backgroundImage: `url("${cldUrl(slide.desktop, { width: 1920 })}")`,
              }}
              aria-hidden={i !== activeSlide}
            />
          ))}
        </div>

        {/* Dark gradient overlay */}
        <div className={styles.heroOverlay} />

        {/* Content */}
        <div className={styles.heroContent}>
          <span className={styles.badge}>Insights &amp; Industry Guides</span>
          <h1>Executive Chauffeur &amp; Travel Journal</h1>
          <p>
            Insider travel guides, corporate transit logistics, airport transfer advice, and luxury
            fleet features from Australia&apos;s premier private chauffeur service.
          </p>
          <div className={styles.heroActions}>
            <Link href="/#booking" className={styles.heroBtnPrimary}>
              Book a Ride
              <ArrowRight size={16} />
            </Link>
            <a href="tel:+61430729993" className={styles.heroBtnSecondary}>
              <Phone size={16} />
              +61 430 729 993
            </a>
          </div>
        </div>

        {/* Slide indicator dots */}
        <div className={styles.slideIndicators} aria-label="Hero slideshow navigation">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              className={`${styles.indicatorDot} ${i === activeSlide ? styles.indicatorDotActive : ''}`}
              onClick={() => goToSlide(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* ── Breadcrumbs ── */}
      <nav className={styles.breadcrumbsBar} aria-label="Breadcrumb">
        <div className={styles.breadcrumbsContainer}>
          <Link href="/">Home</Link>
          <ChevronRight size={13} />
          <span className={styles.breadcrumbCurrent}>Blog</span>
        </div>
      </nav>

      {/* ── Soro Blog Section ── */}
      <section className={styles.blogSection}>
        <div className={styles.blogSectionInner}>

          {/* Section heading */}
          <div className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>From the Journal</span>
            <h2 className={styles.sectionTitle}>Latest Articles &amp; Guides</h2>
            <p className={styles.sectionSubtitle}>
              Expert insights on executive travel, luxury chauffeur etiquette, airport logistics, and
              corporate fleet management across Australia.
            </p>
            <div className={styles.sectionDivider} />
          </div>

          {/* Soro embed wrapper — styled to look premium */}
          <div className={styles.soroWrapper}>
            {/*
              IMPORTANT: This div MUST remain empty.
              Soro's embed script finds #soro-blog and injects articles here.
            */}
            <div id="soro-blog" className={styles.soroBlog} />

            <noscript>
              <p className={styles.noscriptMsg}>
                Please enable JavaScript to view the latest articles from the Elite Cars Australia
                Journal.
              </p>
            </noscript>
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaInner}>
          <div className={styles.ctaGlow} />
          <span className={styles.ctaBadge}>Ready to Ride?</span>
          <h2>Reserve Your Executive Chauffeur Today</h2>
          <p>
            Punctual meet-and-greet airport transfers, corporate accounts with 30-day invoicing, and
            pristine Mercedes-Benz &amp; BMW vehicles nationwide.
          </p>
          <div className={styles.ctaActions}>
            <Link href="/#booking" className={styles.btnPrimary}>
              <Calendar size={18} />
              <span>Book Ride / Get a Quote</span>
              <ArrowRight size={16} />
            </Link>
            <a href="tel:+61430729993" className={styles.btnSecondary}>
              <Phone size={18} />
              <span>Concierge: +61 430 729 993</span>
            </a>
          </div>
        </div>
      </section>

      <Footer />
      <AIAssistant />

      {/* Soro Embed Script + colour-fix injection */}
      <Script
        id="soro-blog-script"
        src="https://app.trysoro.com/api/embed/8955ea9e-02bb-443e-a16b-0a6d9184d46f"
        strategy="afterInteractive"
      />

      {/* Force Soro widget into dark mode — catches ALL injected elements regardless of class names */}
      <style>{`
        /* ════════════════════════════════════════════
           SORO DARK-MODE — universal override
           Uses bare tag + universal child selectors
           so we don't depend on Soro's class names.
           ════════════════════════════════════════════ */

        /* 1. Base: every single node inside #soro-blog gets dark text */
        #soro-blog,
        #soro-blog * {
          color: #e8e4dc !important;
          background-color: transparent !important;
          border-color: transparent !important;
          box-sizing: border-box !important;
        }

        /* 2. The root host area itself */
        #soro-blog {
          background: transparent !important;
        }

        /* ── ARTICLE LIST VIEW ── */

        /* Article / card wrappers — give them a styled dark surface */
        #soro-blog > div > div,       /* typical root > wrapper > card */
        #soro-blog li,
        #soro-blog article {
          background: #111318 !important;
          border: 1px solid rgba(201, 168, 106, 0.2) !important;
          border-radius: 16px !important;
          overflow: hidden !important;
          transition: border-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease !important;
          margin-bottom: 0 !important;
        }

        #soro-blog > div > div:hover,
        #soro-blog li:hover,
        #soro-blog article:hover {
          border-color: rgba(201, 168, 106, 0.55) !important;
          transform: translateY(-4px) !important;
          box-shadow: 0 20px 50px rgba(0,0,0,0.55) !important;
        }

        /* Headings — bright white */
        #soro-blog h1,
        #soro-blog h2,
        #soro-blog h3,
        #soro-blog h4,
        #soro-blog h5,
        #soro-blog h6 {
          color: #ffffff !important;
          line-height: 1.3 !important;
        }

        /* Body copy — soft white */
        #soro-blog p,
        #soro-blog span,
        #soro-blog li,
        #soro-blog blockquote,
        #soro-blog figcaption,
        #soro-blog strong,
        #soro-blog em,
        #soro-blog label {
          color: #d8d4cc !important;
        }

        /* All anchor links */
        #soro-blog a {
          color: #c9a86a !important;
          text-decoration: none !important;
        }
        #soro-blog a:hover {
          color: #ffffff !important;
        }

        /* Article title links specifically */
        #soro-blog h1 a,
        #soro-blog h2 a,
        #soro-blog h3 a {
          color: #ffffff !important;
          font-weight: 700 !important;
        }
        #soro-blog h1 a:hover,
        #soro-blog h2 a:hover,
        #soro-blog h3 a:hover {
          color: #c9a86a !important;
        }

        /* Dates / timestamps */
        #soro-blog time,
        #soro-blog [class*="date"],
        #soro-blog [class*="time"],
        #soro-blog [class*="meta"] {
          color: #c9a86a !important;
          font-size: 0.82rem !important;
          font-weight: 600 !important;
          letter-spacing: 0.4px !important;
        }

        /* Buttons — "← All Articles" and similar */
        #soro-blog button,
        #soro-blog [role="button"] {
          background: rgba(201, 168, 106, 0.1) !important;
          border: 1px solid rgba(201, 168, 106, 0.35) !important;
          color: #c9a86a !important;
          border-radius: 8px !important;
          padding: 8px 18px !important;
          font-weight: 700 !important;
          font-size: 0.88rem !important;
          cursor: pointer !important;
          transition: all 0.25s ease !important;
        }
        #soro-blog button:hover,
        #soro-blog [role="button"]:hover {
          background: #c9a86a !important;
          color: #000000 !important;
          border-color: #c9a86a !important;
        }

        /* Images in article card list */
        #soro-blog img {
          width: 100% !important;
          height: auto !important;
          object-fit: cover !important;
          display: block !important;
          border-radius: 0 !important;
          max-height: 280px !important;
        }

        /* Article list grid */
        #soro-blog ul,
        #soro-blog ol {
          list-style: none !important;
          padding: 0 !important;
          margin: 0 !important;
          display: grid !important;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)) !important;
          gap: 28px !important;
        }

        @media (max-width: 680px) {
          #soro-blog ul,
          #soro-blog ol {
            grid-template-columns: 1fr !important;
            gap: 18px !important;
          }
        }

        /* ── ARTICLE DETAIL / SINGLE VIEW ── */

        /* The article detail container — remove gold border, give breathing room */
        #soro-blog > div {
          background: transparent !important;
          border: none !important;
          border-radius: 0 !important;
          padding: 0 !important;
        }

        /* Article detail: "← All Articles" back button row */
        #soro-blog > div > button,
        #soro-blog > div > div > button {
          margin-bottom: 24px !important;
          display: inline-flex !important;
          align-items: center !important;
          gap: 6px !important;
        }

        /* Article detail title */
        #soro-blog > div > h1,
        #soro-blog > div > div > h1 {
          font-size: 2rem !important;
          font-weight: 800 !important;
          color: #ffffff !important;
          line-height: 1.25 !important;
          margin: 16px 0 12px !important;
          letter-spacing: -0.3px !important;
        }

        @media (max-width: 680px) {
          #soro-blog > div > h1,
          #soro-blog > div > div > h1 {
            font-size: 1.5rem !important;
          }
        }

        /* Article detail: hero image — full width, tall, no cramped border */
        #soro-blog > div > img,
        #soro-blog > div > div > img,
        #soro-blog figure img {
          width: 100% !important;
          max-width: 100% !important;
          height: 420px !important;
          object-fit: cover !important;
          border-radius: 16px !important;
          border: none !important;
          display: block !important;
          margin: 20px 0 32px !important;
        }

        @media (max-width: 680px) {
          #soro-blog > div > img,
          #soro-blog > div > div > img,
          #soro-blog figure img {
            height: 220px !important;
            border-radius: 10px !important;
            margin: 16px 0 24px !important;
          }
        }

        /* Article detail: body paragraphs — proper spacing & readable */
        #soro-blog > div p,
        #soro-blog > div > div p {
          color: #ccc9c0 !important;
          font-size: 1.08rem !important;
          line-height: 1.8 !important;
          margin-bottom: 20px !important;
          max-width: 760px !important;
        }

        /* Section headings inside article body */
        #soro-blog > div h2,
        #soro-blog > div > div h2 {
          font-size: 1.5rem !important;
          font-weight: 700 !important;
          color: #ffffff !important;
          margin: 36px 0 14px !important;
          padding-bottom: 10px !important;
          border-bottom: 1px solid rgba(201,168,106,0.2) !important;
        }
        #soro-blog > div h3,
        #soro-blog > div > div h3 {
          font-size: 1.2rem !important;
          font-weight: 700 !important;
          color: #e8e4dc !important;
          margin: 28px 0 10px !important;
        }

        /* Inline links in article body */
        #soro-blog > div p a,
        #soro-blog > div > div p a {
          color: #c9a86a !important;
          text-decoration: underline !important;
          text-underline-offset: 3px !important;
        }

        /* "Published articles may take..." notice */
        #soro-blog > div[style],
        #soro-blog [class*="empty"],
        #soro-blog [class*="notice"],
        #soro-blog [class*="message"] {
          color: rgba(201,168,106,0.75) !important;
          background: rgba(201,168,106,0.05) !important;
          border: 1px solid rgba(201,168,106,0.15) !important;
          border-radius: 12px !important;
          padding: 28px 24px !important;
          text-align: center !important;
        }

        /* SVG icons inside Soro — keep visible */
        #soro-blog svg {
          fill: currentColor !important;
          color: #c9a86a !important;
        }

        /* Inputs / search boxes if any */
        #soro-blog input,
        #soro-blog select,
        #soro-blog textarea {
          background: #1a1c22 !important;
          border: 1px solid rgba(201,168,106,0.3) !important;
          color: #e8e4dc !important;
          border-radius: 8px !important;
          padding: 10px 14px !important;
        }

        /* Horizontal rules */
        #soro-blog hr {
          border: none !important;
          border-top: 1px solid rgba(201,168,106,0.15) !important;
          margin: 32px 0 !important;
        }
      `}</style>
    </main>
  );
}
