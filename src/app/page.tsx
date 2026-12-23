import ScoreCalculator from '@/components/ScoreCalculator';

const description =
  'គណនាពិន្ទុប្រឡងបាក់ឌុបផ្នែកវិទ្យាសាស្ត្រ។ បញ្ចូលពិន្ទុតាមមុខវិជ្ជា ដើម្បីមើលពិន្ទុសរុប និងនិទ្ទេសប៉ាន់ស្មាន។';

export const metadata = {
  title: 'វិទ្យាសាស្ត្រ',
  description,
  alternates: { canonical: '/' },
  openGraph: {
    title: 'គណនាពិន្ទុបាក់ឌុបផ្នែកវិទ្យាសាស្ត្រ | BACII',
    description,
    url: '/',
    images: [{ url: '/og-bacii.png', width: 1200, height: 630, alt: 'BACII score calculator' }],
  },
  twitter: {
    title: 'គណនាពិន្ទុបាក់ឌុបផ្នែកវិទ្យាសាស្ត្រ | BACII',
    description,
    images: ['/og-bacii.png'],
  },
};

export default function SciencePage() {
  return <ScoreCalculator track="science" />;
}
