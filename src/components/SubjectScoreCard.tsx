import Image from 'next/image';
import type { Language } from './LanguageProvider';

export type Subject = { name: string; image: string; max: number; deduction?: number };

type SubjectScoreCardProps = {
  subject: Subject;
  index: number;
  score: string;
  percentage: number;
  language: Language;
  onScoreChange: (index: number, rawValue: string) => void;
};

export default function SubjectScoreCard({ subject, index, score, percentage, language, onScoreChange }: SubjectScoreCardProps) {
  return (
    <article className="flex min-h-34 w-full overflow-hidden rounded-lg border border-border bg-primary shadow-card transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1 hover:border-blue hover:shadow-lg focus-within:-translate-y-1 focus-within:border-blue focus-within:shadow-lg motion-reduce:transform-none motion-reduce:transition-none sm:min-h-36">
      <div className="relative w-24 shrink-0 overflow-hidden bg-image-fallback sm:w-28">
        <Image
          className="block h-full w-full object-cover"
          src={subject.image}
          alt={language === 'en' ? `${subject.name} subject` : `រូបភាពមុខវិជ្ជា ${subject.name}`}
          width={160}
          height={160}
          sizes="(max-width: 640px) 96px, 112px"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 p-3.5 sm:p-4">
        <div className="flex flex-col gap-2">
          <h2 className="m-0 line-clamp-2 text-sm font-bold leading-snug sm:text-base">{subject.name}</h2>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-progress-track" aria-hidden="true">
            <span
              className="block h-full rounded-full bg-green transition-[width] duration-200"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>
        <div>
          <label className="sr-only" htmlFor={`score-${index}`}>
            {language === 'en' ? `${subject.name} score, maximum ${subject.max}` : `ពិន្ទុ ${subject.name} អតិបរមា ${subject.max}`}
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
              value={score}
              onChange={(event) => onScoreChange(index, event.target.value)}
              placeholder="0"
            />
            <span className="shrink-0 font-mono text-xs text-score-max">/ {subject.max}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
