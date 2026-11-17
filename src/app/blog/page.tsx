import type { Metadata } from 'next';
import BlogClient from './BlogClient';
import { cldOgUrl } from '@/lib/cloudinary';
import { BASE_URL, siteMetadata, getBreadcrumbsSchema } from '@/lib/seo-schema';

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
    'wedding car hire guide',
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
        url: cldOgUrl('/Hero/hero-bg-1.jpg', BASE_URL),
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
    images: [cldOgUrl('/Hero/hero-bg-1.jpg', BASE_URL)],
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
    <>
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <BlogClient />
    </>
  );
}
