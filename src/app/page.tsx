import type { Metadata } from 'next';
import ScoreCalculator from '@/components/ScoreCalculator';

const description =
  'ប្រើ BACII ដើម្បីគណនាពិន្ទុបាក់ឌុបផ្នែកវិទ្យាសាស្ត្រ។ បញ្ចូលពិន្ទុមុខវិជ្ជានីមួយៗ ដើម្បីមើលពិន្ទុសរុប និងនិទ្ទេសប៉ាន់ស្មាន។';

export const metadata: Metadata = {
  title: 'ពិន្ទុបាក់ឌុបវិទ្យាសាស្ត្រ',
  description,
  alternates: { canonical: '/' },
  openGraph: {
    title: 'ពិន្ទុបាក់ឌុបវិទ្យាសាស្ត្រ | BACII',
    description,
    url: '/',
    images: [{ url: '/og-bacii.png', width: 1200, height: 630, alt: 'BACII score calculator' }],
  },
  twitter: {
    title: 'ពិន្ទុបាក់ឌុបវិទ្យាសាស្ត្រ | BACII',
    description,
    images: ['/og-bacii.png'],
  },
};

export default function SciencePage() {
  return <ScoreCalculator track="science" />;
}
