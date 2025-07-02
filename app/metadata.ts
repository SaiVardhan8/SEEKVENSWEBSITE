import type { Metadata } from 'next';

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
    description: 'Seekvens AI – Redefining business intelligence with automation and smart systems.',
    url: 'https://www.seekvens.ai', // Replace with your live domain
    siteName: 'Seekvens.ai',
    type: 'website',
    images: [
      {
        url: '/SeekVens_logo.png',
        width: 1200,
        height: 630,
        alt: 'Seekvens.ai Logo'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Seekvens.ai',
    description: 'Seekvens.ai – AI-powered enterprise innovation',
    images: [{ url: '/SeekVens_logo.png' }]
  }
};
