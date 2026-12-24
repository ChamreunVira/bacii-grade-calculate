import type { Metadata } from 'next';
import ScoreCalculator from '@/components/ScoreCalculator';

const title = 'គណនាពិន្ទុបាក់ឌុបវិទ្យាសាស្ត្រ (BACII Calculator) | BACII';
const description =
  'ប្រើ BACII ដើម្បីគណនាពិន្ទុបាក់ឌុបផ្នែកវិទ្យាសាស្ត្រ បញ្ចូលពិន្ទុមុខវិជ្ជានីមួយៗ ដើម្បីមើលពិន្ទុសរុប និងនិទ្ទេសប៉ាន់ស្មាន (A ដល់ F) ភ្លាមៗ។';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'km_KH',
    siteName: 'BACII',
    title,
    description,
    url: '/',
    images: [{ url: '/og-bacii.png', width: 1200, height: 630, alt: 'BACII — គណនាពិន្ទុបាក់ឌុបផ្នែកវិទ្យាសាស្ត្រ' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og-bacii.png'],
  },
};

export default function SciencePage() {
  return <ScoreCalculator track="science" />;
}
