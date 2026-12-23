'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import ResultDialog from './ResultDialog';

type Track = 'science' | 'social';
type Subject = { name: string; image: string; max: number; deduction?: number };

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

const gradeForSubject = (score: number, index: number) => {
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

const gradeForTotal = (score: number) => {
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
          <h1 className="m-0 truncate text-lg font-bold tracking-tight sm:text-2xl lg:text-3xl">គណនាពិន្ទុបាក់ឌុប</h1>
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
          <h2 className="m-0 text-2xl font-bold leading-snug tracking-tight sm:text-4xl">គណនាពិន្ទុប្រឡង</h2>
          <p className="mt-2 text-xs text-muted sm:text-sm">បញ្ចូលពិន្ទុតាមមុខវិជ្ជា រួចចុចគណនា</p>
        </section>

        <section
          className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5"
          aria-label="មុខវិជ្ជា និងពិន្ទុ"
        >
          {subjects.map((subject, index) => {
            const score = Number(scores[index] || 0);
            const percentage = Math.min(100, (score / subject.max) * 100);
            return (
              <article
                className="flex min-h-34 w-full overflow-hidden rounded-lg border border-border bg-primary shadow-card sm:min-h-36"
                key={`${subject.name}-${index}`}
              >
                <div className="relative w-24 shrink-0 overflow-hidden bg-image-fallback sm:w-28">
                  <Image
                    className="block h-full w-full object-cover"
                    src={subject.image}
                    alt={`រូបភាពមុខវិជ្ជា ${subject.name}`}
                    width={160}
                    height={160}
                    sizes="(max-width: 640px) 96px, 112px"
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 p-3.5 sm:p-4">
                  <div className="flex flex-col gap-2">
                    <h3 className="m-0 line-clamp-2 text-sm font-bold leading-snug sm:text-base">{subject.name}</h3>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-progress-track" aria-hidden="true">
                      <span
                        className="block h-full rounded-full bg-green transition-[width] duration-200"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="sr-only" htmlFor={`score-${index}`}>
                      {`ពិន្ទុ ${subject.name} អតិបរមា ${subject.max}`}
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        id={`score-${index}`}
                        className="h-10 w-full min-w-0 rounded-md border border-input-border bg-surface px-2.5 font-mono text-base text-score outline-hidden transition-[border-color,box-shadow] duration-150 placeholder:text-placeholder focus:border-blue focus:shadow-[0_0_0_3px_var(--color-focus-glow)] sm:h-11 sm:text-lg"
                        type="number"
                        inputMode="numeric"
                        min="0"
                        max={subject.max}
                        step="1"
                        value={scores[index]}
                        onChange={(event) => updateScore(index, event.target.value)}
                        placeholder="0"
                      />
                      <span className="shrink-0 font-mono text-xs text-score-max">/ {subject.max}</span>
                    </div>
                  </div>
                </div>
              </article>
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
        </div>

        <p className="mt-3 text-center text-xs text-muted">ពិន្ទុភាសាបរទេសត្រូវដក ២៥ មុនបូកសរុប។</p>

        {error && (
          <p className="mt-3 text-center text-xs font-medium text-error sm:text-sm" role="alert">
            សូមបញ្ចូលពិន្ទុគ្រប់មុខវិជ្ជា មុនពេលគណនា
          </p>
        )}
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
