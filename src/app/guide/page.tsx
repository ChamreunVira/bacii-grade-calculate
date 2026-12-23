import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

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
  twitter: {
    title: 'របៀបគណនាពិន្ទុបាក់ឌុប | BACII',
    description,
    images: ['/og-bacii.png'],
  },
};

const guideSections = [
  {
    number: '៤',
    id: 'social-subject-scores',
    title: 'របៀបរកពិន្ទុតាមមុខវិជ្ជាថ្នាក់សង្គម',
    image: '/social-grad-subject.png',
    imageAlt: 'តារាងពិន្ទុ និងកម្រិតនិទ្ទេសតាមមុខវិជ្ជាថ្នាក់សង្គម',
    imageWidth: 604,
    imageHeight: 508,
    description:
      'មើលពិន្ទុអតិបរមា និងពិន្ទុកម្រិតនិទ្ទេស E ដល់ A របស់មុខវិជ្ជានីមួយៗក្នុងថ្នាក់សង្គម។ ប្រើតារាងនេះដើម្បីផ្ទៀងផ្ទាត់ពិន្ទុមុខវិជ្ជា មុនពេលបូកពិន្ទុរួម។',
    href: '/social',
    link: 'បើកម៉ាស៊ីនគណនាថ្នាក់សង្គម',
  },
  {
    number: '៣',
    id: 'science-subject-scores',
    title: 'របៀបរកពិន្ទុតាមមុខវិជ្ជាថ្នាក់វិទ្យាសាស្ត្រ',
    image: '/science-grad-subject.png',
    imageAlt: 'តារាងពិន្ទុ និងកម្រិតនិទ្ទេសតាមមុខវិជ្ជាថ្នាក់វិទ្យាសាស្ត្រ',
    imageWidth: 614,
    imageHeight: 500,
    description:
      'ពិនិត្យកម្រិតពិន្ទុ E ដល់ A របស់មុខវិជ្ជានីមួយៗក្នុងថ្នាក់វិទ្យាសាស្ត្រ និងប្រើតារាងដើម្បីមើលថាពិន្ទុរបស់អ្នកស្ថិតក្នុងកម្រិតណា។',
    href: '/',
    link: 'បើកម៉ាស៊ីនគណនាថ្នាក់វិទ្យាសាស្ត្រ',
  },
  {
    number: '២',
    id: 'overall-grade',
    title: 'របៀបកំណត់និទ្ទេសរួម',
    image: '/total-grad.png',
    imageAlt: 'តារាងចន្លោះពិន្ទុសរុបសម្រាប់កំណត់និទ្ទេសរួម',
    imageWidth: 1280,
    imageHeight: 1280,
    description:
      'តារាងនិទ្ទេសរួមបង្ហាញចន្លោះពិន្ទុសរុបសម្រាប់និទ្ទេសនីមួយៗ ចាប់ពី E ដល់ A។ បូកពិន្ទុតាមមុខវិជ្ជា រួចផ្ទៀងផ្ទាត់ពិន្ទុសរុបជាមួយកម្រិតក្នុងតារាង។',
  },
  {
    number: '១',
    id: 'score-rank',
    title: 'របៀបរកលំដាប់ពិន្ទុ',
    image: '/ncandidate.png',
    imageAlt: 'រូបមន្តគណនាភាគរយលំដាប់ពិន្ទុ PR តាមចំនួនបេក្ខជន និងលំដាប់',
    imageWidth: 670,
    imageHeight: 458,
    description:
      'រូបមន្តលំដាប់ពិន្ទុគិតជាភាគរយ៖ PR = [(n − i + 1) ÷ n] × 100។ ក្នុងរូបមន្តនេះ n ជាចំនួនបេក្ខជនសរុប ហើយ i ជាលំដាប់របស់បេក្ខជន។',
  },
];

export default function GuidePage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-4 py-8 sm:px-8 sm:py-12">
      <header className="mb-8 rounded-2xl border border-border bg-surface/95 p-6 shadow-card sm:p-9">
        <Link href="/" className="text-sm font-semibold text-ink underline decoration-blue underline-offset-4">
          BACII · គណនាពិន្ទុបាក់ឌុប
        </Link>
        <h1 className="mt-5 text-2xl font-bold leading-snug sm:text-4xl">មគ្គុទ្ទេសក៍គណនាពិន្ទុបាក់ឌុប</h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted sm:text-base">
          ស្វែងយល់ពីរបៀបមើលពិន្ទុតាមមុខវិជ្ជា កំណត់និទ្ទេសរួម និងគណនាលំដាប់ពិន្ទុ។ មគ្គុទ្ទេសក៍នេះរៀបតាមលំដាប់រូបភាពទី ៤
          ដល់ទី ១។
        </p>
      </header>

      <nav className="mb-8 rounded-xl border border-border bg-surface/95 p-5" aria-label="មាតិកាមគ្គុទ្ទេសក៍">
        <h2 className="text-base font-bold">មាតិកា</h2>
        <ol className="mt-3 grid gap-2 text-sm text-ink sm:grid-cols-2">
          {guideSections.map((section) => (
            <li key={section.id}>
              <a className="underline decoration-blue underline-offset-4" href={`#${section.id}`}>
                រូបទី {section.number} · {section.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="grid gap-5">
        {guideSections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="scroll-mt-24 rounded-2xl border border-border bg-surface/95 p-5 shadow-card sm:p-7"
            aria-labelledby={`${section.id}-title`}
          >
            <p className="font-mono text-xs font-bold uppercase tracking-wide text-muted">រូបទី {section.number}</p>
            <h2 id={`${section.id}-title`} className="mt-2 text-lg font-bold leading-snug sm:text-2xl">
              {section.title}
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-muted sm:text-base">{section.description}</p>
            <figure className="mt-5 overflow-hidden rounded-xl border border-border bg-background p-2 sm:p-3">
              <Image
                className="mx-auto h-auto max-h-[72vh] w-full max-w-4xl rounded-lg object-contain"
                src={section.image}
                alt={section.imageAlt}
                width={section.imageWidth}
                height={section.imageHeight}
                sizes="(max-width: 768px) 100vw, 896px"
              />
              <figcaption className="px-2 pt-3 text-center text-xs leading-6 text-muted">
                រូបទី {section.number} · {section.title}
              </figcaption>
            </figure>
            {section.href && section.link && (
              <Link
                className="focus-ring mt-4 inline-flex rounded-lg bg-ink px-4 py-2.5 text-sm font-semibold text-surface transition-opacity hover:opacity-90"
                href={section.href}
              >
                {section.link}
              </Link>
            )}
          </section>
        ))}
      </div>

      <p className="mt-6 text-xs leading-6 text-muted">
        ព័ត៌មានក្នុងមគ្គុទ្ទេសក៍នេះជាជំនួយសម្រាប់ការគណនា និងផ្ទៀងផ្ទាត់ពិន្ទុ។
        សូមយោងតាមសេចក្តីប្រកាសផ្លូវការសម្រាប់លទ្ធផល និងបទប្បញ្ញត្តិប្រឡង។
      </p>
    </main>
  );
}
