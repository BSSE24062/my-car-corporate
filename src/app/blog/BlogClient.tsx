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

// Cloudinary hero images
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

// ─── CSS injected into <head> so it always wins over Soro's own styles ───────
// This runs AFTER Soro's script, ensuring highest cascade priority.
const SORO_DARK_CSS = `
  /* ═══ SORO DARK OVERRIDE — injected into <head> after Soro loads ═══ */

  /* Nuclear reset: every element inside #soro-blog starts transparent */
  #soro-blog * {
    color: #e2ddd5 !important;
    background-color: transparent !important;
    border-color: transparent !important;
    box-sizing: border-box !important;
    font-family: inherit !important;
  }

  /* ── ARTICLE LIST: card surfaces ── */
  /* Target every direct-child div that wraps an article card */
  #soro-blog article,
  #soro-blog li,
  #soro-blog [class] > div:not(:only-child) {
    background: #0f1116 !important;
    border: 1px solid rgba(201,168,106,0.22) !important;
    border-radius: 18px !important;
    overflow: hidden !important;
    transition: border-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease !important;
  }
  #soro-blog article:hover,
  #soro-blog li:hover {
    border-color: rgba(201,168,106,0.6) !important;
    transform: translateY(-5px) !important;
    box-shadow: 0 24px 60px rgba(0,0,0,0.6) !important;
  }

  /* Card text area padding — space between border and ALL sides of content */
  #soro-blog article > div,
  #soro-blog li > div {
    padding: 18px 28px 24px 24px !important;
  }

  /* Right-side text section in horizontal card layout (text next to thumbnail) */
  #soro-blog article > div:not(:first-child),
  #soro-blog li > div:not(:first-child) {
    padding: 20px 28px 22px 22px !important;
    flex: 1 !important;
    min-width: 0 !important;
  }

  /* ── ALL TEXT COLOURS ── */
  #soro-blog h1, #soro-blog h2, #soro-blog h3,
  #soro-blog h4, #soro-blog h5, #soro-blog h6 {
    color: #ffffff !important;
    line-height: 1.3 !important;
  }
  #soro-blog p {
    color: #c8c4bb !important;
    line-height: 1.7 !important;
  }
  #soro-blog span { color: #d4d0c8 !important; }
  #soro-blog time { color: #c9a86a !important; font-size: 0.82rem !important; font-weight: 600 !important; }
  #soro-blog strong, #soro-blog b { color: #ffffff !important; }
  #soro-blog em, #soro-blog i { color: #d4d0c8 !important; }
  #soro-blog label { color: #d4d0c8 !important; }

  /* ── LINKS ── */
  #soro-blog a { color: #e2ddd5 !important; text-decoration: none !important; }
  #soro-blog a:hover { color: #c9a86a !important; }
  #soro-blog h1 a, #soro-blog h2 a, #soro-blog h3 a {
    color: #ffffff !important; font-weight: 700 !important;
  }
  #soro-blog h1 a:hover, #soro-blog h2 a:hover, #soro-blog h3 a:hover {
    color: #c9a86a !important;
  }

  /* ── ARTICLE LIST: images — good aspect ratio for desktop ── */
  #soro-blog article img,
  #soro-blog li img {
    width: 100% !important;
    aspect-ratio: 16 / 10 !important;
    object-fit: cover !important;
    object-position: center center !important;
    display: block !important;
    border-radius: 0 !important;
    max-height: none !important;
    height: auto !important;
  }

  /* ── ARTICLE LIST: grid layout ── */
  #soro-blog ul, #soro-blog ol {
    list-style: none !important;
    padding: 0 !important;
    margin: 0 !important;
    display: grid !important;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)) !important;
    gap: 32px !important;
  }
  @media (max-width: 680px) {
    #soro-blog ul, #soro-blog ol {
      grid-template-columns: 1fr !important;
      gap: 20px !important;
    }
  }

  /* ── BUTTONS (← All Articles, filters) ── */
  #soro-blog button, #soro-blog [role="button"] {
    background: rgba(201,168,106,0.1) !important;
    border: 1px solid rgba(201,168,106,0.4) !important;
    color: #c9a86a !important;
    border-radius: 8px !important;
    padding: 8px 20px !important;
    font-weight: 700 !important;
    font-size: 0.88rem !important;
    cursor: pointer !important;
    transition: all 0.25s ease !important;
    margin-bottom: 28px !important;
  }
  #soro-blog button:hover, #soro-blog [role="button"]:hover {
    background: #c9a86a !important;
    color: #000 !important;
    border-color: #c9a86a !important;
  }

  /* ── ARTICLE DETAIL VIEW ── */
  /* Root container of single article — no gold border, top padding for breathing room */
  #soro-blog > div {
    background: transparent !important;
    border: none !important;
    border-radius: 0 !important;
    padding: 12px 0 0 0 !important;
  }

  /* "← All Articles" button wrapper — space above & below, never full-width */
  #soro-blog > div > div:first-child {
    padding: 0 !important;
    margin-bottom: 24px !important;
    border: none !important;
    background: transparent !important;
  }
  #soro-blog > div > div:first-child button,
  #soro-blog > div > button:first-of-type {
    display: inline-flex !important;
    width: auto !important;
    margin-bottom: 0 !important;
  }

  /* Article detail title */
  #soro-blog > div h1 {
    font-size: 2.1rem !important;
    font-weight: 800 !important;
    color: #ffffff !important;
    line-height: 1.25 !important;
    margin: 20px 0 16px !important;
    letter-spacing: -0.3px !important;
  }
  @media (max-width: 680px) {
    #soro-blog > div h1 { font-size: 1.5rem !important; }
  }

  /* Article detail: hero image — proper tall ratio, no cramped border */
  #soro-blog > div > img,
  #soro-blog > div > div > img,
  #soro-blog figure img {
    width: 100% !important;
    max-width: 100% !important;
    aspect-ratio: 16 / 7 !important;
    height: auto !important;
    object-fit: cover !important;
    object-position: center 30% !important;
    border-radius: 16px !important;
    border: none !important;
    display: block !important;
    margin: 24px 0 40px !important;
  }
  @media (max-width: 680px) {
    #soro-blog > div > img,
    #soro-blog > div > div > img,
    #soro-blog figure img {
      aspect-ratio: 4 / 3 !important;
      border-radius: 10px !important;
      margin: 16px 0 28px !important;
    }
  }

  /* Article detail body paragraphs */
  #soro-blog > div p {
    color: #cac6bc !important;
    font-size: 1.08rem !important;
    line-height: 1.85 !important;
    margin-bottom: 22px !important;
    max-width: 740px !important;
  }

  /* Article detail subheadings */
  #soro-blog > div h2 {
    font-size: 1.5rem !important;
    font-weight: 700 !important;
    color: #ffffff !important;
    margin: 40px 0 16px !important;
    padding-bottom: 12px !important;
    border-bottom: 1px solid rgba(201,168,106,0.2) !important;
  }
  #soro-blog > div h3 {
    font-size: 1.2rem !important;
    font-weight: 700 !important;
    color: #e8e4dc !important;
    margin: 30px 0 12px !important;
  }

  /* Inline body links */
  #soro-blog > div p a {
    color: #c9a86a !important;
    text-decoration: underline !important;
    text-underline-offset: 3px !important;
  }

  /* "Published articles may take..." notice */
  #soro-blog [style*="color"],
  #soro-blog p[style] {
    color: rgba(201,168,106,0.8) !important;
  }

  /* SVG icons */
  #soro-blog svg { color: #c9a86a !important; }
  #soro-blog svg path, #soro-blog svg rect, #soro-blog svg circle {
    fill: currentColor !important;
    stroke: currentColor !important;
  }

  /* HR dividers */
  #soro-blog hr {
    border: none !important;
    border-top: 1px solid rgba(201,168,106,0.15) !important;
    margin: 36px 0 !important;
  }

  /* Inputs */
  #soro-blog input, #soro-blog select, #soro-blog textarea {
    background: #1a1c22 !important;
    border: 1px solid rgba(201,168,106,0.3) !important;
    color: #e8e4dc !important;
    border-radius: 8px !important;
    padding: 10px 14px !important;
  }
`;

export default function BlogClient() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goToSlide = useCallback((index: number) => {
    setIsTransitioning(true);
    setActiveSlide(index);
    setTimeout(() => setIsTransitioning(false), 1400);
  }, []);

  // Auto-advance slideshow
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL);
    return () => clearInterval(timer);
  }, []);

  // Inject dark-mode CSS into <head> so it always wins over Soro's injected styles.
  // We use a MutationObserver to re-apply whenever Soro updates the DOM.
  useEffect(() => {
    const STYLE_ID = 'soro-elite-dark-override';

    const injectStyles = () => {
      if (document.getElementById(STYLE_ID)) return;
      const tag = document.createElement('style');
      tag.id = STYLE_ID;
      tag.textContent = SORO_DARK_CSS;
      document.head.appendChild(tag);
    };

    // Inject immediately (catches any existing Soro styles already in head)
    injectStyles();

    // Watch <head> for Soro adding its own <style>/<link> tags after script load
    const headObserver = new MutationObserver(injectStyles);
    headObserver.observe(document.head, { childList: true });

    // Also watch #soro-blog container for DOM changes (dynamic article rendering)
    let bodyObserver: MutationObserver | null = null;
    const watchSoroContainer = () => {
      const container = document.getElementById('soro-blog');
      if (container && !bodyObserver) {
        bodyObserver = new MutationObserver(() => {
          // Re-inject if Soro somehow removed our style tag
          injectStyles();
        });
        bodyObserver.observe(container, { childList: true, subtree: true });
      }
    };

    // Try immediately, then again after Soro likely loads
    watchSoroContainer();
    const retryTimer = setTimeout(watchSoroContainer, 2000);

    return () => {
      headObserver.disconnect();
      bodyObserver?.disconnect();
      clearTimeout(retryTimer);
      // Keep the style tag alive (don't remove it on unmount)
    };
  }, []);

  return (
    <main className={styles.blogPage}>
      <Navbar />

      {/* ── Hero with Slideshow ── */}
      <section className={styles.hero}>
        <div className={styles.heroSlideshow}>
          {HERO_SLIDES.map((slide, i) => (
            <div
              key={i}
              className={`${styles.heroSlideItem} ${i === activeSlide ? styles.heroSlideItemActive : ''}`}
              style={{ backgroundImage: `url("${cldUrl(slide.desktop, { width: 1920 })}")` }}
              aria-hidden={i !== activeSlide}
            />
          ))}
        </div>

        <div className={styles.heroOverlay} />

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
          <div className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>From the Journal</span>
            <h2 className={styles.sectionTitle}>Latest Articles &amp; Guides</h2>
            <p className={styles.sectionSubtitle}>
              Expert insights on executive travel, luxury chauffeur etiquette, airport logistics, and
              corporate fleet management across Australia.
            </p>
            <div className={styles.sectionDivider} />
          </div>

          {/* Soro wrapper — the gold border card lives here */}
          <div className={styles.soroWrapper}>
            {/*
              IMPORTANT: This div MUST remain empty on render.
              Soro's embed script finds #soro-blog and injects articles dynamically.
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

      {/* Soro embed — afterInteractive ensures our useEffect head injection fires first */}
      <Script
        id="soro-blog-script"
        src="https://app.trysoro.com/api/embed/8955ea9e-02bb-443e-a16b-0a6d9184d46f"
        strategy="afterInteractive"
        onLoad={() => {
          // Re-trigger head injection after Soro's script finishes
          const existing = document.getElementById('soro-elite-dark-override');
          if (existing) {
            // Force browser to re-parse by touching textContent
            existing.textContent = SORO_DARK_CSS;
          }
        }}
      />
    </main>
  );
}
