import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'WACRM - WhatsApp CRM & Automation',
    short_name: 'WACRM',
    start_url: '/login',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#ffffff',
    icons: [
      {
        src: '/LOGO.jpg',
        sizes: '192x192',
        type: 'image/jpeg',
      },
      {
        src: '/LOGO (1).jpg',
        sizes: '512x512',
        type: 'image/jpeg',
      },
    ],
  };
}
