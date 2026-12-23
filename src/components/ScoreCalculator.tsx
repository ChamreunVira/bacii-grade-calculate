'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import ResultDialog from './ResultDialog';
import SubjectScoreCard, { type Subject } from './SubjectScoreCard';

type Track = 'science' | 'social';
type Grade = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
const subjectSets: Record<Track, Subject[]> = {
  science: [
    { name: 'អក្សរសាស្ត្រខ្មែរ', image: '/subjects/khmer-literature.jpg', max: 75 },
    { name: 'គណិតវិទ្យា', image: '/subjects/mathematics.jpg', max: 150 },
    { name: 'គីមីវិទ្យា', image: '/subjects/chemistry.jpg', max: 75 },
    { name: 'រូបវិទ្យា', image: '/subjects/physics.webp', max: 75 },
    { name: 'ជីវវិទ្យា', image: '/subjects/biology.jpg', max: 75 },
    { name: 'ប្រវត្តិវិទ្យា', image: '/subjects/history.jpg', max: 50 },
    { name: 'ភាសាបរទេស', image: '/subjects/foreign-language.jpg', max: 50, deduction: 25 },
  ],
  social: [
    { name: 'អក្សរសាស្ត្រខ្មែរ', image: '/subjects/khmer-literature.jpg', max: 75 },
    { name: 'គណិតវិទ្យា', image: '/subjects/mathematics.jpg', max: 150 },
    { name: 'សីលធម៌ ពលរដ្ឋ', image: '/subjects/ethics-civics.jpg', max: 50 },
    { name: 'ប្រវត្តិវិទ្យា', image: '/subjects/history.jpg', max: 50 },
    { name: 'ភូមិវិទ្យា', image: '/subjects/geography.jpg', max: 50 },
    { name: 'ផែនដីវិទ្យា', image: '/subjects/earth-science.jpg', max: 50 },
    { name: 'ភាសាបរទេស', image: '/subjects/foreign-language.jpg', max: 50, deduction: 25 },
  ],
};

const trackLinks: { track: Track; href: string; label: string }[] = [
  { track: 'science', href: '/', label: 'វិទ្យាសាស្ត្រ' },
  { track: 'social', href: '/social', label: 'សង្គម' },
];

const trackDescriptions: Record<Track, string> = {
  science:
    'បញ្ចូលពិន្ទុអក្សរសាស្ត្រខ្មែរ គណិតវិទ្យា គីមីវិទ្យា រូបវិទ្យា ជីវវិទ្យា ប្រវត្តិវិទ្យា និងភាសាបរទេស។ ពិន្ទុភាសាបរទេសត្រូវដក ២៥ ពិន្ទុមុនបូកសរុប។',
  social:
    'បញ្ចូលពិន្ទុអក្សរសាស្ត្រខ្មែរ គណិតវិទ្យា សីលធម៌ ពលរដ្ឋ ប្រវត្តិវិទ្យា ភូមិវិទ្យា ផែនដីវិទ្យា និងភាសាបរទេស។ ពិន្ទុភាសាបរទេសត្រូវដក ២៥ ពិន្ទុមុនបូកសរុប។',
};

const gradeForSubject = (score: number, index: number): Grade => {
  if ([0, 2, 3, 4].includes(index)) {
    if (score >= 67) return 'A';
    if (score >= 60) return 'B';
    if (score >= 52) return 'C';
    if (score >= 45) return 'D';
    if (score >= 37) return 'E';
  } else if (index === 1) {
    if (score >= 112) return 'A';
    if (score >= 100) return 'B';
    if (score >= 87) return 'C';
    if (score >= 75) return 'D';
    if (score >= 62) return 'E';
  } else {
    if (score >= 45) return 'A';
    if (score >= 40) return 'B';
    if (score >= 35) return 'C';
    if (score >= 30) return 'D';
    if (score >= 25) return 'E';
  }
  return 'F';
};

const gradeForTotal = (score: number): Grade => {
  if (score >= 427) return 'A';
  if (score >= 380) return 'B';
  if (score >= 332) return 'C';
  if (score >= 286) return 'D';
  if (score >= 237) return 'E';
  return 'F';
};

export default function ScoreCalculator({ track }: { track: Track }) {
  const subjects = subjectSets[track];
  const [scores, setScores] = useState<string[]>(() => Array(subjects.length).fill(''));
  const [showResult, setShowResult] = useState(false);
  const [error, setError] = useState(false);

  const total = useMemo(
    () =>
      subjects.reduce((sum, subject, index) => {
        const value = Number(scores[index] || 0);
        return sum + Math.max(0, value - (subject.deduction || 0));
      }, 0),
    [scores, subjects],
  );

  useEffect(() => {
    if (!showResult) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setShowResult(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [showResult]);

  const updateScore = (index: number, rawValue: string) => {
    const subject = subjects[index];
    const value = rawValue === '' ? '' : String(Math.min(subject.max, Math.max(0, Number(rawValue) || 0)));
    setScores((current) => current.map((score, i) => (i === index ? value : score)));
    setError(false);
  };

  const calculate = () => {
    if (scores.some((score) => score === '')) {
      setError(true);
      setShowResult(false);
      return;
    }
    setError(false);
    setShowResult(true);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-10 h-16 bg-primary px-4 shadow-header sm:h-20 sm:px-8 lg:px-14">
        <nav
          className="mx-auto flex h-full w-full max-w-7xl items-center justify-between gap-3 sm:gap-5"
          aria-label="ម៉ឺនុយសំខាន់"
        >
          <Link
            href="/"
            aria-label="BACII · គណនាពិន្ទុបាក់ឌុប"
            className="shrink-0 text-xl font-black tracking-tight text-ink sm:text-2xl lg:text-3xl"
          >
            BACII
          </Link>
          <div className="flex shrink-0 items-center gap-1 rounded-xl bg-tab-track p-1">
            {trackLinks.map((link) => (
              <Link
                key={link.track}
                href={link.href}
                className={`focus-ring min-w-20 rounded-lg px-2.5 py-1.5 text-center text-xs font-semibold transition-colors duration-200 hover:bg-white/45 sm:min-w-28 sm:px-3.5 sm:py-2 sm:text-sm ${
                  track === link.track ? 'bg-surface text-ink shadow-xs' : ''
                }`}
                aria-current={track === link.track ? 'page' : undefined}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-7 pb-10 sm:px-6 sm:pt-12 lg:px-10">
        <section className="mb-6 text-center sm:mb-8">
          <h1 className="m-0 text-2xl font-bold leading-snug tracking-tight sm:text-4xl">
            គណនាពិន្ទុបាក់ឌុប
            <span className="mt-1 block text-lg text-ink sm:text-2xl">
              {track === 'science' ? 'ផ្នែកវិទ្យាសាស្ត្រ' : 'ផ្នែកសង្គម'}
            </span>
          </h1>
          <p className="mt-2 text-xs text-muted sm:text-sm">បញ្ចូលពិន្ទុតាមមុខវិជ្ជា រួចចុចគណនា</p>
          <Link
            className="mt-2 inline-block text-xs font-semibold text-ink underline decoration-blue underline-offset-4 sm:text-sm"
            href="/guide"
          >
            មើលមគ្គុទ្ទេសក៍គណនាពិន្ទុបាក់ឌុប
          </Link>
        </section>

        <section
          className="grid grid-cols-1 items-stretch gap-2 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
          aria-label="មុខវិជ្ជា និងពិន្ទុ"
        >
          {subjects.map((subject, index) => {
            const score = Number(scores[index] || 0);
            const percentage = Math.min(100, (score / subject.max) * 100);
            return (
              <SubjectScoreCard
                key={`${subject.name}-${index}`}
                subject={subject}
                index={index}
                score={scores[index]}
                percentage={percentage}
                onScoreChange={updateScore}
              />
            );
          })}
        </section>

        <div className="mt-7 flex justify-center sm:mt-8">
          <button
            type="button"
            className="focus-ring min-h-11 min-w-40 cursor-pointer rounded-xl border-2 border-blue bg-transparent px-6 text-base font-bold text-ink transition-colors duration-200 hover:bg-blue hover:text-surface"
            onClick={calculate}
          >
            គណនា
          </button>
          {error && (
            <p className="mt-3 text-center text-xs font-medium text-error sm:text-sm" role="alert">
              សូមបញ្ចូលពិន្ទុគ្រប់មុខវិជ្ជា មុនពេលគណនា
            </p>
          )}
        </div>

        <p className="mt-3 text-center text-xs text-muted">ពិន្ទុភាសាបរទេសត្រូវដក ២៥ មុនបូកសរុប។</p>

        <section className="mx-auto mt-10 max-w-3xl border-t border-border pt-6" aria-labelledby="calculator-guide">
          <h2 id="calculator-guide" className="m-0 text-lg font-bold sm:text-xl">
            របៀបគណនាពិន្ទុបាក់ឌុបផ្នែក{track === 'science' ? 'វិទ្យាសាស្ត្រ' : 'សង្គម'}
          </h2>
          <p className="mt-2 text-sm leading-7 text-muted">{trackDescriptions[track]}</p>
          <p className="mt-2 text-sm leading-7 text-muted">
            បន្ទាប់ពីបញ្ចូលពិន្ទុគ្រប់មុខវិជ្ជា ចុច «គណនា» ដើម្បីមើលពិន្ទុសរុប និងនិទ្ទេសប៉ាន់ស្មាន។
            លទ្ធផលនេះជាការប៉ាន់ស្មានសម្រាប់ជួយពិនិត្យពិន្ទុ មិនមែនជាលទ្ធផលប្រឡងផ្លូវការទេ។
          </p>
        </section>
      </main>

      <footer className="mt-auto grid min-h-16 place-items-center bg-footer p-4 text-center font-mono text-xs text-surface">
        © 2026 Chamreun Vira. All Rights Reserved
      </footer>

      {showResult && (
        <ResultDialog
          results={subjects.map((subject, index) => ({
            name: subject.name,
            score: scores[index],
            max: subject.max,
            grade: gradeForSubject(Number(scores[index]), index),
          }))}
          total={total}
          totalGrade={gradeForTotal(total)}
          onClose={() => setShowResult(false)}
        />
      )}
    </div>
  );
}
