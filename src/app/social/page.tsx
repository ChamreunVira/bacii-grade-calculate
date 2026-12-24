import type { Metadata } from 'next';
import ScoreCalculator from '@/components/ScoreCalculator';

const pageTitle = 'គណនាពិន្ទុបាក់ឌុបសង្គម';
const fullTitle = `${pageTitle} | BACII`;
const description =
  'ប្រើ BACII ដើម្បីគណនាពិន្ទុបាក់ឌុបផ្នែកសង្គម។ បញ្ចូលពិន្ទុមុខវិជ្ជានីមួយៗ ដើម្បីមើលពិន្ទុសរុប និងនិទ្ទេសប៉ាន់ស្មាន (A ដល់ F) ភ្លាមៗ។';

export const metadata: Metadata = {
  title: pageTitle,
  description,
  alternates: { canonical: '/social' },
  openGraph: {
    type: 'website',
    locale: 'km_KH',
    siteName: 'BACII',
    title: fullTitle,
    description,
    url: '/social',
    images: [{ url: '/og-bacii.png', width: 1200, height: 630, alt: 'BACII — គណនាពិន្ទុបាក់ឌុបផ្នែកសង្គម' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: fullTitle,
    description,
    images: ['/og-bacii.png'],
  },
};

export default function SocialPage() {
  return <ScoreCalculator track="social" />;
}
