'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import ResultDialog from './ResultDialog';
import SubjectScoreCard, { type Subject } from './SubjectScoreCard';
import SiteFooter from './SiteFooter';
import { Grade, Track } from '../../types';
import SiteHeader from './SiteHeader';
import SectionHeading from './SectionHeading';
import Container from './Container';
import { useLanguage } from './LanguageProvider';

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

const trackDescriptions: Record<Track, string> = {
  science:
    'បញ្ចូលពិន្ទុអក្សរសាស្ត្រខ្មែរ គណិតវិទ្យា គីមីវិទ្យា រូបវិទ្យា ជីវវិទ្យា ប្រវត្តិវិទ្យា និងភាសាបរទេស។ ពិន្ទុភាសាបរទេសត្រូវដក ២៥ ពិន្ទុមុនបូកសរុប',
  social:
    'បញ្ចូលពិន្ទុអក្សរសាស្ត្រខ្មែរ គណិតវិទ្យា សីលធម៌ ពលរដ្ឋ ប្រវត្តិវិទ្យា ភូមិវិទ្យា ផែនដីវិទ្យា និងភាសាបរទេស។ ពិន្ទុភាសាបរទេសត្រូវដក ២៥ ពិន្ទុមុនបូកសរុប',
};

const englishSubjects: Record<Track, string[]> = {
  science: ['Khmer Literature', 'Mathematics', 'Chemistry', 'Physics', 'Biology', 'History', 'Foreign Language'],
  social: [
    'Khmer Literature',
    'Mathematics',
    'Ethics and Civics',
    'History',
    'Geography',
    'Earth Science',
    'Foreign Language',
  ],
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
  const { language } = useLanguage();
  const subjects = subjectSets[track];
  const maximumTotal = subjects.reduce((sum, subject) => sum + subject.max - (subject.deduction || 0), 0);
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

  const copy =
    language === 'en'
      ? {
          title: 'BACII Score Calculator',
          instruction: 'Enter each subject score, then calculate your result.',
          guideLink: 'Read the scoring guide',
          sectionLabel: 'Subjects and scores',
          calculate: 'Calculate result',
          reset: 'Clear scores',
          progress: 'subjects entered',
          currentTotal: 'Current total',
          missing: 'Enter a score for every subject before calculating.',
          deduction: '25 points are deducted from the foreign language score before totaling.',
          guideTitle: `How to calculate ${track === 'science' ? 'science' : 'social studies'} BACII scores`,
          explanation:
            track === 'science'
              ? 'Enter your Khmer Literature, Mathematics, Chemistry, Physics, Biology, History, and Foreign Language scores. The foreign language score is reduced by 25 points before the total is calculated.'
              : 'Enter your Khmer Literature, Mathematics, Ethics and Civics, History, Geography, Earth Science, and Foreign Language scores. The foreign language score is reduced by 25 points before the total is calculated.',
          guideBody:
            'After entering all subject scores, select “Calculate result” to see your estimated total and grade. This estimate is for checking your scores and is not an official examination result.',
        }
      : {
          title: 'គណនាពិន្ទុបាក់ឌុប',
          instruction: 'បញ្ចូលពិន្ទុតាមមុខវិជ្ជា រួចចុចគណនា',
          guideLink: 'មើលរបៀបគណនាពិន្ទុបាក់ឌុប',
          sectionLabel: 'មុខវិជ្ជា និងពិន្ទុ',
          calculate: 'គណនា',
          reset: 'សម្អាតពិន្ទុ',
          progress: 'មុខវិជ្ជាបានបញ្ចូល',
          currentTotal: 'ពិន្ទុសរុបបច្ចុប្បន្ន',
          missing: 'សូមបញ្ចូលពិន្ទុគ្រប់មុខវិជ្ជា មុនពេលគណនា',
          deduction: 'ពិន្ទុភាសាបរទេសត្រូវដក ២៥ មុនបូកសរុប',
          guideTitle: `របៀបគណនាពិន្ទុបាក់ឌុបផ្នែក${track === 'science' ? 'វិទ្យាសាស្ត្រ' : 'សង្គម'}`,
          explanation: trackDescriptions[track],
          guideBody:
            'បន្ទាប់ពីបញ្ចូលពិន្ទុគ្រប់មុខវិជ្ជា ចុច «គណនា» ដើម្បីមើលពិន្ទុសរុប និងនិទ្ទេសប៉ាន់ស្មាន។ លទ្ធផលនេះជាការប៉ាន់ស្មានសម្រាប់ជួយពិនិត្យពិន្ទុ មិនមែនជាលទ្ធផលប្រឡងផ្លូវការទេ។',
        };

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
      <SiteHeader track={track} />

      <Container>
        <div className="calculator-glass mx-auto mb-8 w-full max-w-6xl rounded-[1.75rem] p-4 sm:mb-10 sm:rounded-4xl sm:p-8 lg:p-10">
          <section className="mb-6 text-center sm:mb-8">
            <SectionHeading track={track}>{copy.title}</SectionHeading>
            <p className="mx-auto mt-2 max-w-prose text-sm leading-relaxed text-muted sm:text-sm">{copy.instruction}</p>
            <Link
              className="mt-2 inline-block text-sm font-semibold text-ink underline decoration-blue underline-offset-4 sm:text-sm"
              href="/guide"
            >
              {copy.guideLink}
            </Link>
          </section>

          <section
            className="grid grid-cols-1 items-stretch gap-2 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
            aria-label={copy.sectionLabel}
          >
            {subjects.map((subject, index) => {
              const score = Number(scores[index] || 0);
              const percentage = Math.min(100, (score / subject.max) * 100);
              return (
                <SubjectScoreCard
                  key={`${subject.name}-${index}`}
                  subject={language === 'en' ? { ...subject, name: englishSubjects[track][index] } : subject}
                  index={index}
                  score={scores[index]}
                  percentage={percentage}
                  language={language}
                  onScoreChange={updateScore}
                />
              );
            })}
          </section>

          <section
            className="mx-auto mt-6 flex max-w-4xl flex-col gap-3 border-y border-border py-4 sm:flex-row sm:items-center sm:justify-between"
            aria-live="polite"
            aria-atomic="true"
          >
            <div>
              <p className="text-xs font-medium text-muted">{copy.currentTotal}</p>
              <p className="mt-0.5 font-mono text-2xl font-semibold tabular-nums text-ink">
                {total}
                <span className="ml-1.5 text-sm font-normal text-muted">/ {maximumTotal}</span>
              </p>
            </div>
            <div className="flex items-center gap-3 sm:min-w-56 sm:justify-end">
              <div
                className="h-1.5 min-w-24 flex-1 overflow-hidden rounded-full bg-progress-track sm:max-w-32"
                aria-hidden="true"
              >
                <span
                  className="block h-full rounded-full bg-blue transition-[width] duration-200"
                  style={{ width: `${Math.min(100, (total / maximumTotal) * 100)}%` }}
                />
              </div>
              <p className="shrink-0 text-xs text-muted">
                {scores.filter((score) => score !== '').length}/7 {copy.progress}
              </p>
            </div>
          </section>

          <div className="mt-5 flex flex-wrap justify-center gap-3 sm:mt-6">
            <button
              type="button"
              className="focus-ring min-h-11 min-w-40 cursor-pointer rounded-xl border-2 border-blue bg-transparent px-6 text-base font-bold text-ink transition-colors duration-200 hover:bg-blue hover:text-surface"
              onClick={calculate}
            >
              {copy.calculate}
            </button>
            <button
              type="button"
              className="focus-ring min-h-11 cursor-pointer rounded-xl px-4 text-sm font-semibold text-muted underline decoration-border underline-offset-4 transition-colors hover:text-ink"
              onClick={() => {
                setScores(Array(subjects.length).fill(''));
                setError(false);
                setShowResult(false);
              }}
            >
              {copy.reset}
            </button>
          </div>

          <div>
            {error && (
              <p className="mt-3 text-center text-xs font-medium text-error sm:text-sm" role="alert">
                {copy.missing}
              </p>
            )}
          </div>

          <p className="mt-3 text-center text-xs text-muted">{copy.deduction}</p>
        </div>

        <section className="mx-auto mt-10 max-w-4xl border-t border-border pt-6" aria-labelledby="calculator-guide">
          <h2 id="calculator-guide" className="m-0 text-lg font-bold sm:text-xl">
            {copy.guideTitle}
          </h2>
          <p className="mt-2 max-w-prose text-sm leading-7 text-muted">{copy.explanation}</p>
          <p className="mt-2 max-w-prose text-sm leading-7 text-muted">{copy.guideBody}</p>
        </section>
      </Container>
      <SiteFooter />

      {showResult && (
        <ResultDialog
          results={subjects.map((subject, index) => ({
            name: language === 'en' ? englishSubjects[track][index] : subject.name,
            score: scores[index],
            max: subject.max,
            grade: gradeForSubject(Number(scores[index]), index),
          }))}
          total={total}
          totalGrade={gradeForTotal(total)}
          language={language}
          onClose={() => setShowResult(false)}
        />
      )}
    </div>
  );
}
