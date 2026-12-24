'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from './LanguageProvider';
import SiteFooter from './SiteFooter';

type SubjectRow = {
  km: string;
  en: string;
  max: number;
  e: number;
  d: number;
  c: number;
  b: number;
  a: number;
};

const socialRows: SubjectRow[] = [
  { km: 'អក្សរសាស្ត្រខ្មែរ', en: 'Khmer Literature', max: 125, e: 62, d: 75, c: 87, b: 100, a: 112 },
  { km: 'គណិតវិទ្យា', en: 'Mathematics', max: 75, e: 37, d: 45, c: 52, b: 60, a: 67 },
  { km: 'ភូមិវិទ្យា', en: 'Geography', max: 75, e: 37, d: 45, c: 52, b: 60, a: 67 },
  { km: 'ប្រវត្តិវិទ្យា', en: 'History', max: 75, e: 37, d: 45, c: 52, b: 60, a: 67 },
  { km: 'សីលធម៌ ពលរដ្ឋវិជ្ជា', en: 'Ethics and Civics', max: 75, e: 37, d: 45, c: 52, b: 60, a: 67 },
  { km: 'ផែនដី និងបរិស្ថានវិទ្យា', en: 'Earth and Environmental Science', max: 50, e: 25, d: 30, c: 35, b: 40, a: 45 },
  { km: 'ភាសាបរទេស', en: 'Foreign Language', max: 50, e: 25, d: 30, c: 35, b: 40, a: 45 },
];

const scienceRows: SubjectRow[] = [
  { km: 'អក្សរសាស្ត្រខ្មែរ', en: 'Khmer Literature', max: 75, e: 37, d: 45, c: 52, b: 60, a: 67 },
  { km: 'គណិតវិទ្យា', en: 'Mathematics', max: 125, e: 62, d: 75, c: 87, b: 100, a: 112 },
  { km: 'ជីវវិទ្យា', en: 'Biology', max: 75, e: 37, d: 45, c: 52, b: 60, a: 67 },
  { km: 'ប្រវត្តិវិទ្យា', en: 'History', max: 50, e: 25, d: 30, c: 35, b: 40, a: 45 },
  { km: 'គីមីវិទ្យា', en: 'Chemistry', max: 75, e: 37, d: 45, c: 52, b: 60, a: 67 },
  { km: 'រូបវិទ្យា', en: 'Physics', max: 75, e: 37, d: 45, c: 52, b: 60, a: 67 },
  { km: 'ភាសាបរទេស', en: 'Foreign Language', max: 50, e: 25, d: 30, c: 35, b: 40, a: 45 },
];

const overallGradeRows = [
  { grade: 'A', range: '427 – 475', percent: '90% ឡើងទៅ', percentEn: '90% and above' },
  { grade: 'B', range: '380 – 426', percent: '80% – 89%', percentEn: '80% – 89%' },
  { grade: 'C', range: '332 – 379', percent: '70% – 79%', percentEn: '70% – 79%' },
  { grade: 'D', range: '285 – 331', percent: '60% – 69%', percentEn: '60% – 69%' },
  { grade: 'E', range: '237 – 284', percent: '50% – 59%', percentEn: '50% – 59%' },
  { grade: 'F', range: 'ក្រោម 237', percent: 'ធ្លាក់', percentEn: 'Fail (below 237)' },
];

const sections = [
  {
    number: '៤',
    id: 'social-subject-scores',
    image: '/social-grad-subject.png',
    imageWidth: 604,
    imageHeight: 508,
    titleKm: 'របៀបរកពិន្ទុតាមមុខវិជ្ជាថ្នាក់សង្គម',
    titleEn: 'Social studies subject score ranges',
    altKm: 'តារាងពិន្ទុ និងកម្រិតនិទ្ទេសតាមមុខវិជ្ជាថ្នាក់សង្គម',
    altEn: 'Social studies subject score and grade ranges',
    descriptionKm:
      'មើលពិន្ទុអតិបរមា និងពិន្ទុកម្រិតនិទ្ទេស E ដល់ A របស់មុខវិជ្ជានីមួយៗក្នុងថ្នាក់សង្គម។ ប្រើតារាងនេះដើម្បីផ្ទៀងផ្ទាត់ពិន្ទុមុខវិជ្ជា មុនពេលបូកពិន្ទុរួម។',
    descriptionEn:
      'Review each social studies subject maximum and the score bands for grades E through A. Use the table to check subject scores before calculating the overall result.',
    href: '/social',
    linkKm: 'បើកម៉ាស៊ីនគណនាថ្នាក់សង្គម',
    linkEn: 'Open social studies calculator',
    rows: socialRows,
  },
  {
    number: '៣',
    id: 'science-subject-scores',
    image: '/science-grad-subject.png',
    imageWidth: 614,
    imageHeight: 500,
    titleKm: 'របៀបរកពិន្ទុតាមមុខវិជ្ជាថ្នាក់វិទ្យាសាស្ត្រ',
    titleEn: 'Science subject score ranges',
    altKm: 'តារាងពិន្ទុ និងកម្រិតនិទ្ទេសតាមមុខវិជ្ជាថ្នាក់វិទ្យាសាស្ត្រ',
    altEn: 'Science subject score and grade ranges',
    descriptionKm:
      'ពិនិត្យកម្រិតពិន្ទុ E ដល់ A របស់មុខវិជ្ជានីមួយៗក្នុងថ្នាក់វិទ្យាសាស្ត្រ និងប្រើតារាងដើម្បីមើលថាពិន្ទុរបស់អ្នកស្ថិតក្នុងកម្រិតណា។',
    descriptionEn: 'Review the E to A score bands for each science subject and use the table to see where a score falls.',
    href: '/',
    linkKm: 'បើកម៉ាស៊ីនគណនាថ្នាក់វិទ្យាសាស្ត្រ',
    linkEn: 'Open science calculator',
    rows: scienceRows,
  },
  {
    number: '២',
    id: 'overall-grade',
    image: '/total-grad.png',
    imageWidth: 1280,
    imageHeight: 1280,
    titleKm: 'របៀបកំណត់និទ្ទេសរួម',
    titleEn: 'How to determine the overall grade',
    altKm: 'តារាងចន្លោះពិន្ទុសរុបសម្រាប់កំណត់និទ្ទេសរួម',
    altEn: 'Overall score ranges for each grade',
    descriptionKm:
      'តារាងនិទ្ទេសរួមបង្ហាញចន្លោះពិន្ទុសរុបសម្រាប់និទ្ទេសនីមួយៗ ចាប់ពី E ដល់ A។ បូកពិន្ទុតាមមុខវិជ្ជា (ដក 25 ពីភាសាបរទេស) រួចផ្ទៀងផ្ទាត់ពិន្ទុសរុបជាមួយកម្រិតក្នុងតារាង។',
    descriptionEn:
      'The overall grade table shows total score ranges for grades E through A. Add the subject scores (deducting 25 from foreign language), then compare the total with the ranges in the table.',
  },
  {
    number: '១',
    id: 'score-rank',
    image: '/ncandidate.png',
    imageWidth: 670,
    imageHeight: 458,
    titleKm: 'របៀបរកលំដាប់ពិន្ទុ',
    titleEn: 'How to calculate percentile rank',
    altKm: 'រូបមន្តគណនាភាគរយលំដាប់ពិន្ទុ PR តាមចំនួនបេក្ខជន និងលំដាប់',
    altEn: 'Percentile rank formula based on candidate count and rank',
    descriptionKm:
      'រូបមន្តលំដាប់ពិន្ទុគិតជាភាគរយ៖ PR = [(n − i + 1) ÷ n] × 100។ ក្នុងរូបមន្តនេះ n ជាចំនួនបេក្ខជនសរុប ហើយ i ជាលំដាប់របស់បេក្ខជន។',
    descriptionEn:
      'Percentile rank formula: PR = [(n − i + 1) ÷ n] × 100. Here, n is the total number of candidates and i is the candidate rank.',
  },
];

function SubjectScoreTable({ rows, en }: { rows: SubjectRow[]; en: boolean }) {
  return (
    <div className="mt-5 overflow-x-auto rounded-xl border border-border bg-white">
      <table className="w-full min-w-[520px] border-collapse text-left text-xs sm:text-sm">
        <thead className="bg-zinc-50 text-ink">
          <tr className="border-b border-border">
            <th className="px-3 py-2.5 font-bold">{en ? 'Subject' : 'មុខវិជ្ជា'}</th>
            <th className="px-3 py-2.5 text-center font-bold">{en ? 'Max' : 'អតិបរមា'}</th>
            <th className="px-3 py-2.5 text-center font-bold">E (50%)</th>
            <th className="px-3 py-2.5 text-center font-bold">D (60%)</th>
            <th className="px-3 py-2.5 text-center font-bold">C (70%)</th>
            <th className="px-3 py-2.5 text-center font-bold">B (80%)</th>
            <th className="px-3 py-2.5 text-center font-bold">A (90%)</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border font-mono">
          {rows.map((row) => (
            <tr key={row.en} className="hover:bg-zinc-50/70">
              <td className="px-3 py-2 font-sans font-medium text-ink">{en ? row.en : row.km}</td>
              <td className="px-3 py-2 text-center font-semibold">{row.max}</td>
              <td className="px-3 py-2 text-center">{row.e}</td>
              <td className="px-3 py-2 text-center">{row.d}</td>
              <td className="px-3 py-2 text-center">{row.c}</td>
              <td className="px-3 py-2 text-center">{row.b}</td>
              <td className="px-3 py-2 text-center font-semibold text-green">{row.a}</td>
            </tr>
          ))}
          <tr className="bg-zinc-50 font-bold text-ink">
            <td className="px-3 py-2.5 font-sans">
              {en ? 'Total (after −25 Foreign Language)' : 'ពិន្ទុសរុប (ដកភាសាបរទេស ២៥)'}
            </td>
            <td className="px-3 py-2.5 text-center">475</td>
            <td className="px-3 py-2.5 text-center">237</td>
            <td className="px-3 py-2.5 text-center">285</td>
            <td className="px-3 py-2.5 text-center">332</td>
            <td className="px-3 py-2.5 text-center">380</td>
            <td className="px-3 py-2.5 text-center text-green">427</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default function GuideContent() {
  const { language, setLanguage } = useLanguage();
  const en = language === 'en';

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-10 px-3 pt-3 sm:px-6 sm:pt-4">
        <nav
          className="mx-auto flex min-h-14 max-w-7xl items-center justify-between rounded-2xl border border-border bg-white/95 px-4 shadow-header sm:min-h-16 sm:px-6"
          aria-label={en ? 'Guide navigation' : 'ម៉ឺនុយមគ្គុទ្ទេសក៍'}
        >
          <Link href="/" className="focus-ring rounded-lg text-sm font-bold text-ink sm:text-base">
            BACII <span className="font-normal text-muted">· {en ? 'Score calculator' : 'គណនាពិន្ទុបាក់ឌុប'}</span>
          </Link>
          <button
            type="button"
            className="focus-ring rounded-xl border border-border px-3 py-2 text-xs font-semibold"
            onClick={() => setLanguage(en ? 'km' : 'en')}
            aria-label={en ? 'ប្តូរទៅភាសាខ្មែរ' : 'Switch to English'}
          >
            {en ? 'ខ្មែរ' : 'English'}
          </button>
        </nav>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-7 sm:px-8 sm:py-10">
        <header className="mb-7 border-b border-border pb-6 sm:mb-8 sm:pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
            BACII · {en ? 'Reference' : 'ឯកសារយោង'}
          </p>
          <h1 className="mt-3 text-2xl font-bold leading-snug sm:text-4xl">
            {en ? 'BACII scoring guide' : 'មគ្គុទ្ទេសក៍គណនាពិន្ទុបាក់ឌុប'}
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-muted sm:text-base">
            {en
              ? 'Learn how to read subject score ranges, determine the overall grade, and calculate percentile rank. Sections follow figures 4 through 1.'
              : 'ស្វែងយល់ពីរបៀបមើលពិន្ទុតាមមុខវិជ្ជា កំណត់និទ្ទេសរួម និងគណនាលំដាប់ពិន្ទុ។ មគ្គុទ្ទេសក៍នេះរៀបតាមលំដាប់រូបភាពទី ៤ ដល់ទី ១។'}
          </p>
        </header>

        <nav className="mb-7 border-b border-border pb-6" aria-label={en ? 'Guide contents' : 'មាតិកាមគ្គុទ្ទេសក៍'}>
          <h2 className="text-sm font-bold">{en ? 'Contents' : 'មាតិកា'}</h2>
          <ol className="mt-3 grid gap-x-8 gap-y-2 text-sm text-ink sm:grid-cols-2">
            {sections.map((section) => (
              <li key={section.id}>
                <a className="underline decoration-blue underline-offset-4" href={`#${section.id}`}>
                  {en
                    ? `Figure ${section.number === '៤' ? '4' : section.number === '៣' ? '3' : section.number === '២' ? '2' : '1'} · ${section.titleEn}`
                    : `រូបទី ${section.number} · ${section.titleKm}`}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="divide-y divide-border">
          {sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-24 py-7 first:pt-0 sm:py-9"
              aria-labelledby={`${section.id}-title`}
            >
              <p className="font-mono text-xs font-bold uppercase tracking-wide text-muted">
                {en
                  ? `Figure ${section.number === '៤' ? '4' : section.number === '៣' ? '3' : section.number === '២' ? '2' : '1'}`
                  : `រូបទី ${section.number}`}
              </p>
              <h2 id={`${section.id}-title`} className="mt-2 text-lg font-bold leading-snug sm:text-2xl">
                {en ? section.titleEn : section.titleKm}
              </h2>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-muted sm:text-base">
                {en ? section.descriptionEn : section.descriptionKm}
              </p>

              {section.rows && <SubjectScoreTable rows={section.rows} en={en} />}

              {section.id === 'overall-grade' && (
                <div className="mt-5 overflow-x-auto rounded-xl border border-border bg-white">
                  <table className="w-full border-collapse text-left text-xs sm:text-sm">
                    <thead className="bg-zinc-50 text-ink">
                      <tr className="border-b border-border">
                        <th className="px-4 py-2.5 font-bold">{en ? 'Grade' : 'និទ្ទេស'}</th>
                        <th className="px-4 py-2.5 font-bold">{en ? 'Total Score' : 'ពិន្ទុសរុប'}</th>
                        <th className="px-4 py-2.5 font-bold">{en ? 'Percentage / Status' : 'ភាគរយ / ស្ថានភាព'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {overallGradeRows.map((item) => (
                        <tr key={item.grade} className="hover:bg-zinc-50/70">
                          <td className="px-4 py-2 font-mono font-bold text-ink">{item.grade}</td>
                          <td className="px-4 py-2 font-mono">{en && item.grade === 'F' ? 'Below 237' : item.range}</td>
                          <td className="px-4 py-2 text-muted">{en ? item.percentEn : item.percent}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <figure className="mt-5 overflow-hidden rounded-xl border border-border bg-white p-2 sm:p-3">
                <Image
                  className="mx-auto h-auto max-h-[72vh] w-full max-w-4xl rounded-lg object-contain"
                  src={section.image}
                  alt={en ? section.altEn : section.altKm}
                  width={section.imageWidth}
                  height={section.imageHeight}
                  sizes="(max-width: 768px) 100vw, 896px"
                />
                <figcaption className="px-2 pt-3 text-center text-xs leading-6 text-muted">
                  {en
                    ? `Figure ${section.number === '៤' ? '4' : section.number === '៣' ? '3' : section.number === '២' ? '2' : '1'} · ${section.titleEn}`
                    : `រូបទី ${section.number} · ${section.titleKm}`}
                </figcaption>
              </figure>
              {section.href && (
                <Link
                  className="focus-ring mt-4 inline-flex min-h-11 items-center rounded-lg bg-ink px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-700"
                  href={section.href}
                >
                  {en ? section.linkEn : section.linkKm}
                </Link>
              )}
            </section>
          ))}
        </div>
        <p className="mt-5 text-xs leading-6 text-muted">
          {en
            ? 'This guide supports score checking. Refer to official announcements for examination results and regulations.'
            : 'ព័ត៌មានក្នុងមគ្គុទ្ទេសក៍នេះជាជំនួយសម្រាប់ការគណនា និងផ្ទៀងផ្ទាត់ពិន្ទុ។ សូមយោងតាមសេចក្តីប្រកាសផ្លូវការសម្រាប់លទ្ធផល និងបទប្បញ្ញត្តិប្រឡង។'}
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
