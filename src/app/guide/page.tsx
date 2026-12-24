import type { Metadata } from 'next';
import GuideContent from '@/components/GuideContent';

const description =
  'មគ្គុទ្ទេសក៍គណនាពិន្ទុបាក់ឌុប BACII៖ របៀបគិតពិន្ទុតាមមុខវិជ្ជាផ្នែកសង្គម និងវិទ្យាសាស្ត្រ គណនានិទ្ទេសរួម និងយល់ពីរូបមន្តលំដាប់ពិន្ទុ។';

export const metadata: Metadata = {
  title: 'របៀបគណនាពិន្ទុបាក់ឌុប',
  description,
  alternates: { canonical: '/guide' },
  openGraph: {
    title: 'របៀបគណនាពិន្ទុបាក់ឌុប | BACII',
    description,
    url: '/guide',
    images: [{ url: '/og-bacii.png', width: 1200, height: 630, alt: 'មគ្គុទ្ទេសក៍គណនាពិន្ទុបាក់ឌុប BACII' }],
  },
  twitter: { title: 'របៀបគណនាពិន្ទុបាក់ឌុប | BACII', description, images: ['/og-bacii.png'] },
};

export default function GuidePage() {
  return <GuideContent />;
}
