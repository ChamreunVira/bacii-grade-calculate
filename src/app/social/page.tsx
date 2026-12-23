import ScoreCalculator from '@/components/ScoreCalculator';

const description =
  'គណនាពិន្ទុប្រឡងបាក់ឌុបផ្នែកសង្គម។ បញ្ចូលពិន្ទុតាមមុខវិជ្ជា ដើម្បីមើលពិន្ទុសរុប និងនិទ្ទេសប៉ាន់ស្មាន។';

export const metadata = {
  title: 'សង្គម',
  description,
  alternates: { canonical: '/social' },
  openGraph: {
    title: 'គណនាពិន្ទុបាក់ឌុបផ្នែកសង្គម | BACII',
    description,
    url: '/social',
    images: [{ url: '/og-bacii.png', width: 1200, height: 630, alt: 'BACII score calculator' }],
  },
  twitter: {
    title: 'គណនាពិន្ទុបាក់ឌុបផ្នែកសង្គម | BACII',
    description,
    images: ['/og-bacii.png'],
  },
};

export default function SocialPage() {
  return <ScoreCalculator track="social" />;
}
