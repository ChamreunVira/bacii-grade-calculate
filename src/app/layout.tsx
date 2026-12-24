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

// Structured Data: Describe BACII as an educational web application.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'BACII',
  alternateName: 'BACII Calculator',
  url: siteUrl.toString(),
  description:
    'គណនាពិន្ទុប្រឡងបាក់ឌុបតាមមុខវិជ្ជា ពិនិត្យពិន្ទុសរុប និងនិទ្ទេសប៉ាន់ស្មានសម្រាប់ផ្នែកវិទ្យាសាស្ត្រ និងសង្គម។',
  applicationCategory: 'EducationalApplication',
  operatingSystem: 'Any',
  inLanguage: 'km',
};

export const metadata: Metadata = {
  metadataBase: siteUrl,

  title: {
    default: 'BACII | គណនាពិន្ទុបាក់ឌុប',
    template: '%s | BACII',
  },

  description:
    'គណនាពិន្ទុប្រឡងបាក់ឌុបតាមមុខវិជ្ជា ពិនិត្យពិន្ទុសរុប និងនិទ្ទេសប៉ាន់ស្មានសម្រាប់ផ្នែកវិទ្យាសាស្ត្រ និងសង្គម។',

  keywords: ['គណនាពិន្ទុបាក់ឌុប', 'ពិន្ទុបាក់ឌុប', 'BACII calculator', 'គណនានិទ្ទេសបាក់ឌុប'],

  applicationName: 'BACII',
  creator: 'BACII',

  verification: {
    google: 'ScU0nfRE9U2QDW49NyY0z2uociYwXORO-dzeOfrbetc',
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: 'BACII | គណនាពិន្ទុបាក់ឌុប',
    description: 'គណនាពិន្ទុប្រឡងបាក់ឌុបតាមមុខវិជ្ជា និងពិនិត្យនិទ្ទេសប៉ាន់ស្មាន។',
    locale: 'km_KH',
    type: 'website',
    siteName: 'BACII',
    url: siteUrl.toString(),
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
    title: 'BACII | គណនាពិន្ទុបាក់ឌុប',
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
        {/* JSON-LD Structured Data */}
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
