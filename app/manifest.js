export default function manifest() {
  return {
    name: 'Halloon Media Consultancy',
    short_name: 'Halloon Media',
    description:
      '360° Media & Advertising Consultancy across UAE, KSA, Qatar, Kuwait, Oman & India.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F0EBE3',
    theme_color: '#1F3F33',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
