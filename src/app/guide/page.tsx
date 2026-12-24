import type { Metadata } from 'next';
import GuideContent from '@/components/GuideContent';

const pageTitle = 'របៀបគណនាពិន្ទុបាក់ឌុប និងតារាងនិទ្ទេស';
const fullTitle = `${pageTitle} | BACII`;
const description =
  'មគ្គុទ្ទេសក៍គណនាពិន្ទុបាក់ឌុប BACII៖ តារាងពិន្ទុតាមមុខវិជ្ជាផ្នែកសង្គម និងវិទ្យាសាស្ត្រ តារាងកំណត់និទ្ទេសរួម A–E និងរូបមន្តលំដាប់ពិន្ទុ PR។';

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'តើពិន្ទុបាក់ឌុបប៉ុន្មានទើបជាប់ និងបាននិទ្ទេស A?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'ពិន្ទុសរុបអតិបរមាគឺ 475 ពិន្ទុ (ក្រោយដក 25 ពិន្ទុពីភាសាបរទេស)។ និទ្ទេស A: 427–475, B: 380–426, C: 332–379, D: 285–331, E (ជាប់): 237–284 និងធ្លាក់: ក្រោម 237។',
      },
    },
    {
      '@type': 'Question',
      name: 'ហេតុអ្វីត្រូវដក 25 ពិន្ទុពីមុខវិជ្ជាភាសាបរទេស?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'តាមបទប្បញ្ញត្តិប្រឡងបាក់ឌុបរបស់ក្រសួងអប់រំ យុវជន និងកីឡា មុខវិជ្ជាភាសាបរទេស (ពិន្ទុអតិបរមា 50) ត្រូវដក 25 ពិន្ទុជាមុន មុននឹងបូកបញ្ចូលក្នុងពិន្ទុសរុប។ បើបានក្រោម 25 ពិន្ទុ ត្រូវរាប់ជា 0។',
      },
    },
    {
      '@type': 'Question',
      name: 'តើរូបមន្តគណនាលំដាប់ពិន្ទុ PR គិតយ៉ាងដូចម្តេច?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'រូបមន្តគឺ PR = [(n − i + 1) ÷ n] × 100 ដោយ n ជាចំនួនបេក្ខជនសរុប និង i ជាលំដាប់របស់បេក្ខជន។',
      },
    },
  ],
};

export const metadata: Metadata = {
  title: pageTitle,
  description,
  alternates: { canonical: '/guide' },
  openGraph: {
    type: 'article',
    locale: 'km_KH',
    siteName: 'BACII',
    title: fullTitle,
    description,
    url: '/guide',
    images: [{ url: '/og-bacii.png', width: 1200, height: 630, alt: 'មគ្គុទ្ទេសក៍គណនាពិន្ទុបាក់ឌុប BACII' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: fullTitle,
    description,
    images: ['/og-bacii.png'],
  },
};

export default function GuidePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <GuideContent />
    </>
  );
}
