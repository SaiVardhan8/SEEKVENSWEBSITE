import type { Metadata } from 'next';

// Define default metadata for the entire site
export const defaultMetadata: Metadata = {
  title: 'Seekvens.ai',
  description: 'Seekvens.ai AI',
  icons: {
    icon: [
      { url: '/SeekVens_logo.png', sizes: '150x150', type: 'image/png' },
      { url: '/favicon.ico', sizes: 'any' }
    ],
    apple: { url: '/SeekVens_logo.png', sizes: '150x150' }
  },
  openGraph: {
    title: 'Seekvens.ai',
    description: 'Seekvens AI ',
    images: [{ url: '/SeekVens_logo.png' }]
  },
  twitter: {
    title: 'Seekvens.ai',
    description: 'Seekvens.ai',
    images: [{ url: '/SeekVens_logo.png' }]
  }
};
