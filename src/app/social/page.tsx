import type { Metadata } from 'next';
import ScoreCalculator from '@/components/ScoreCalculator';

const description =
  'ប្រើ BACII ដើម្បីគណនាពិន្ទុបាក់ឌុបផ្នែកសង្គម។ បញ្ចូលពិន្ទុមុខវិជ្ជានីមួយៗ ដើម្បីមើលពិន្ទុសរុប និងនិទ្ទេសប៉ាន់ស្មាន។';

export const metadata: Metadata = {
  title: 'ពិន្ទុបាក់ឌុបសង្គម',
  description,
  alternates: { canonical: '/social' },
  openGraph: {
    title: 'ពិន្ទុបាក់ឌុបសង្គម | BACII',
    description,
    url: '/social',
    images: [{ url: '/og-bacii.png', width: 1200, height: 630, alt: 'BACII score calculator' }],
  },
  twitter: {
    title: 'ពិន្ទុបាក់ឌុបសង្គម | BACII',
    description,
    images: ['/og-bacii.png'],
  },
};

export default function SocialPage() {
  return <ScoreCalculator track="social" />;
}
