import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Loan-Centre.in',
    short_name: 'Loan-Centre.in',
    start_url: '/login',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#ffffff',
    icons: [
      {
        src: '/LOGO.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/LOGO.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
