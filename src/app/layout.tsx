import type { Metadata } from 'next';
import { JetBrains_Mono, Noto_Sans_Khmer } from 'next/font/google';
import { siteUrl } from '@/lib/siteUrl';
import { LanguageProvider } from '@/components/LanguageProvider';
import './globals.css';

const khmerFont = Noto_Sans_Khmer({
  subsets: ['khmer', 'latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  display: 'swap',
  variable: '--font-khmer',
});

const monoFont = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
});

const canonicalBase = siteUrl.toString().replace(/\/$/, '');

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${canonicalBase}/#website`,
      url: canonicalBase,
      name: 'BACII',
      alternateName: ['BACII Calculator', 'គណនាពិន្ទុបាក់ឌុប'],
      inLanguage: ['km', 'en'],
    },
    {
      '@type': 'WebApplication',
      '@id': `${canonicalBase}/#app`,
      name: 'BACII — គណនាពិន្ទុបាក់ឌុប',
      alternateName: 'BACII Calculator',
      url: canonicalBase,
      description:
        'គណនាពិន្ទុប្រឡងបាក់ឌុបតាមមុខវិជ្ជា ពិនិត្យពិន្ទុសរុប និងនិទ្ទេសប៉ាន់ស្មានសម្រាប់ផ្នែកវិទ្យាសាស្ត្រ និងសង្គម។',
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Any',
      browserRequirements: 'Requires JavaScript',
      inLanguage: ['km', 'en'],
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      isPartOf: { '@id': `${canonicalBase}/#website` },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: siteUrl,

  title: {
    default: 'គណនាពិន្ទុបាក់ឌុប (BACII Calculator) | BACII',
    template: '%s | BACII',
  },

  description:
    'គណនាពិន្ទុប្រឡងបាក់ឌុបតាមមុខវិជ្ជា ពិនិត្យពិន្ទុសរុប និងនិទ្ទេសប៉ាន់ស្មានសម្រាប់ផ្នែកវិទ្យាសាស្ត្រ និងសង្គម។',

  keywords: [
    'គណនាពិន្ទុបាក់ឌុប',
    'ពិន្ទុបាក់ឌុប',
    'BACII calculator',
    'គណនានិទ្ទេសបាក់ឌុប',
    'bacii score calculator',
    'ពិន្ទុបាក់ឌុប 2026',
  ],

  applicationName: 'BACII',
  creator: 'BACII',
  category: 'education',

  verification: {
    google: 'ScU0nfRE9U2QDW49NyY0z2uociYwXORO-dzeOfrbetc',
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  openGraph: {
    title: 'គណនាពិន្ទុបាក់ឌុប (BACII Calculator) | BACII',
    description: 'គណនាពិន្ទុប្រឡងបាក់ឌុបតាមមុខវិជ្ជា និងពិនិត្យនិទ្ទេសប៉ាន់ស្មាន។',
    locale: 'km_KH',
    type: 'website',
    siteName: 'BACII',
    url: canonicalBase,
    images: [
      {
        url: '/og-bacii.png',
        width: 1200,
        height: 630,
        alt: 'BACII — គណនាពិន្ទុបាក់ឌុប',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'គណនាពិន្ទុបាក់ឌុប (BACII Calculator) | BACII',
    description: 'គណនាពិន្ទុប្រឡងបាក់ឌុបតាមមុខវិជ្ជា និងពិនិត្យនិទ្ទេសប៉ាន់ស្មាន។',
    images: ['/og-bacii.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="km" className={`${khmerFont.variable} ${monoFont.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
          }}
        />

        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
