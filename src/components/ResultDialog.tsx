import { useEffect, useRef, type CSSProperties } from 'react';
import type { Language } from './LanguageProvider';

type Grade = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';

type SubjectResult = {
  name: string;
  score: string;
  max: number;
  grade: Grade;
};

type ResultDialogProps = {
  results: SubjectResult[];
  total: number;
  totalGrade: Grade;
  language: Language;
  onClose: () => void;
};

const gradeStyles: Record<Grade, string> = {
  A: 'bg-red-50 text-red-700 ring-red-200',
  B: 'bg-rose-50 text-rose-700 ring-rose-200',
  C: 'bg-amber-50 text-amber-900 ring-amber-200',
  D: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  E: 'bg-blue-50 text-blue-950 ring-blue-200',
  F: 'bg-zinc-100 text-zinc-950 ring-zinc-300',
};

const particleColors = ['#dc2626', '#eab308', '#16a34a', '#2563eb', '#ea580c', '#059669'];

const particles = Array.from({ length: 18 }, (_, index) => ({
  angle: `${index * 20}deg`,
  distance: `${54 + (index % 3) * 14}px`,
  delay: `${(index % 6) * 35}ms`,
  size: `${4 + (index % 3)}px`,
  color: particleColors[index % particleColors.length],
}));

export default function ResultDialog({ results, total, totalGrade, language, onClose }: ResultDialogProps) {
  const dialogRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const dialog = dialogRef.current;
    const focusable = dialog?.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])');
    focusable?.[0]?.focus();
    const keepFocusInside = (event: KeyboardEvent) => {
      if (event.key !== 'Tab' || !dialog) return;
      const items = dialog.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])');
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener('keydown', keepFocusInside);
    return () => {
      document.removeEventListener('keydown', keepFocusInside);
      previouslyFocused?.focus();
    };
  }, []);
  const passed = totalGrade !== 'F';
  const copy = language === 'en'
    ? { title: 'Your score result', passed: 'Congratulations · You passed', failed: 'Keep practicing', total: 'Total score', grade: 'Overall grade', close: 'Close' }
    : { title: 'លទ្ធផលពិន្ទុរបស់អ្នក', passed: 'សូមអបអរសាទរ · អ្នកជាប់', failed: 'សូមព្យាយាមម្តងទៀត', total: 'ពិន្ទុសរុប', grade: 'និទ្ទេសសរុប', close: 'បិទ' };
  return (
    <div
      className="fixed inset-0 z-20 grid place-items-center bg-overlay p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        ref={dialogRef}
        className="flex max-h-[calc(100dvh-2rem)] w-full max-w-md flex-col rounded-3xl border border-white/70 bg-white/85 shadow-dialog backdrop-blur-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="result-title"
      >
        <header className="px-6 pt-6 pb-4 text-center">
          <h2 id="result-title" className="text-base font-semibold">
            {copy.title}
          </h2>
          <div className={`relative mx-auto mt-3 grid size-28 place-items-center ${passed ? 'pass-celebration' : ''}`}>
            {passed && (
              <span className="pass-particles absolute inset-0" aria-hidden="true">
                {particles.map((particle, index) => (
                  <span
                    key={index}
                    className="pass-particle"
                    style={{
                      '--particle-angle': particle.angle,
                      '--particle-distance': particle.distance,
                      '--particle-delay': particle.delay,
                      '--particle-size': particle.size,
                      '--particle-color': particle.color,
                    } as CSSProperties}
                  />
                ))}
              </span>
            )}
            <p
              className={`relative z-10 grid size-20 place-items-center rounded-3xl font-mono text-5xl font-bold shadow-lg ring-1 ${gradeStyles[totalGrade]} ${passed ? 'pass-grade' : ''}`}
              aria-label={`${copy.grade} ${totalGrade}`}
            >
              {totalGrade}
            </p>
          </div>
          <p className={`mt-1 text-sm font-semibold ${passed ? 'pass-message' : 'text-zinc-500'}`}>
            {passed && <span className="mr-1.5 text-amber-500" aria-hidden="true">✦</span>}
            {passed ? copy.passed : copy.failed}
            {passed && <span className="ml-1.5 text-amber-500" aria-hidden="true">✦</span>}
          </p>
          <p className="mt-2 text-sm text-muted">
            {copy.total} <span className="font-mono font-semibold text-ink">{total}</span>
          </p>
        </header>

        <ul className="min-h-0 flex-1 divide-y divide-zinc-200/80 overflow-y-auto border-y border-zinc-200/80 px-6">
          {results.map((result) => (
            <li key={result.name} className="flex items-center gap-3 py-2.5 text-sm leading-relaxed">
              <span className="flex-1">{result.name}</span>
              <span className="font-mono tabular-nums">
                {result.score}
                <span className="text-muted">/{result.max}</span>
              </span>
              <span
                className={`grid size-8 shrink-0 place-items-center rounded-lg font-mono font-bold ring-1 ${gradeStyles[result.grade]}`}
                aria-label={`${language === 'en' ? 'Grade' : 'និទ្ទេស'} ${result.grade}`}
              >
                {result.grade}
              </span>
            </li>
          ))}
        </ul>

        <div className="p-4">
          <button
            type="button"
            className="focus-ring w-full cursor-pointer rounded-xl bg-zinc-900 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-700"
            onClick={onClose}
          >
            {copy.close}
          </button>
        </div>
      </section>
    </div>
  );
}
