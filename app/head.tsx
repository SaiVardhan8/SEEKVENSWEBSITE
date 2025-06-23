import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Seekvens.ai',
  description: 'Seekvens.ai,AI, Data Management,Data Pipe Line',
  icons: {
    icon: [
      { url: '/SeekVens_logo.png', sizes: '150x150', type: 'image/png' },
      { url: '/SeekVens_logo.png', sizes: 'any' }
    ],
    apple: { url: '/SeekVens_logo.png', sizes: '150x150' }
  },
};

export default function Head() {
  return (
    <>
      <link rel="icon" href="/SeekVens_logo.png" sizes="any" />
      <link rel="apple-touch-icon" href="/SeekVens_logo.png" />
    </>
  );
}
