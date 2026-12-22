import './globals.css';
import {
  Bricolage_Grotesque,
  DM_Serif_Display,
  DM_Sans,
  Caveat,
} from 'next/font/google';
import SmoothScroller from '../components/SmoothScroller';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-bricolage',
  display: 'swap',
});

const dmSerif = DM_Serif_Display({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-dm-serif',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-caveat',
  display: 'swap',
});

const SITE_URL = 'https://www.halloonmedia.com';
const TITLE = 'Halloon Media | 360° Media & Advertising Consultancy in Dubai, UAE';
const DESCRIPTION =
  'Your comprehensive media partner across UAE, KSA, Qatar, Kuwait, Oman & India. Strategy, branding, digital, video production, OOH, events and web solutions.';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: 'Halloon Media',
    locale: 'en_AE',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Halloon Media — 360° Media & Advertising Consultancy',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Halloon Media Consultancy',
  url: SITE_URL,
  logo: `${SITE_URL}/h3.png`,
  image: `${SITE_URL}/og-image.png`,
  description: DESCRIPTION,
  telephone: '+971568056934',
  email: 'hello@halloonmedia.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Dubai',
    addressCountry: 'AE',
  },
  areaServed: [
    { '@type': 'Country', name: 'United Arab Emirates' },
    { '@type': 'Country', name: 'Saudi Arabia' },
    { '@type': 'Country', name: 'Qatar' },
    { '@type': 'Country', name: 'Kuwait' },
    { '@type': 'Country', name: 'Oman' },
    { '@type': 'Country', name: 'India' },
  ],
  sameAs: [
    'https://www.instagram.com/halloonmedia/',
    'https://www.youtube.com/@HalloonMediaConsultancy',
    'https://linkedin.com/company/halloon-media',
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${dmSerif.variable} ${dmSans.variable} ${caveat.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <SmoothScroller>{children}</SmoothScroller>
      </body>
    </html>
  );
}
