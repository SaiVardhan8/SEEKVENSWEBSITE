import type { Metadata } from 'next';

// Define metadata for the app
export const metadata: Metadata = {
  title: 'Seekvens.ai',
  description: 'Seekvens AI Data Management',
  icons: {
    icon: [
      { url: '/SeekVens_logo.png', sizes: '150x150', type: 'image/png' },
      { url: '/favicon.ico', sizes: 'any' }
    ],
    apple: { url: '/SeekVens_logo.png', sizes: '150x150' }
  },
};
