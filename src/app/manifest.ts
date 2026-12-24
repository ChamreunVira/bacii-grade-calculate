import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'BACII — គណនាពិន្ទុបាក់ឌុប',
    short_name: 'BACII',
    description:
      'គណនាពិន្ទុប្រឡងបាក់ឌុបតាមមុខវិជ្ជា ពិនិត្យពិន្ទុសរុប និងនិទ្ទេសប៉ាន់ស្មានសម្រាប់ផ្នែកវិទ្យាសាស្ត្រ និងសង្គម។',
    start_url: '/',
    display: 'standalone',
    background_color: '#f4f4f5',
    theme_color: '#2563eb',
    lang: 'km',
    icons: [
      {
        src: '/brand-logo.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
