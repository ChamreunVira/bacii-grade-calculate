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
  onClose: () => void;
};

const gradeStyles: Record<Grade, string> = {
  A: 'bg-red-100 text-red-700 ring-red-200',
  B: 'bg-blue-100 text-blue-700 ring-blue-200',
  C: 'bg-red-950 text-white ring-red-950',
  D: 'bg-green-800 text-white ring-green-800',
  E: 'bg-amber-100 text-amber-800 ring-amber-200',
  F: 'bg-gray-200 text-gray-700 ring-gray-300',
};

export default function ResultDialog({ results, total, totalGrade, onClose }: ResultDialogProps) {
  return (
    <div
      className="fixed inset-0 z-20 grid place-items-center bg-overlay p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="flex max-h-[calc(100dvh-2rem)] w-full max-w-md flex-col rounded-2xl bg-surface shadow-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="result-title"
      >
        <header className="px-6 pt-6 pb-4 text-center">
          <h2 id="result-title" className="text-base font-semibold">
            លទ្ធផលពិន្ទុរបស់អ្នក
          </h2>
          <p
            className={`mx-auto mt-3 grid size-20 place-items-center rounded-2xl font-mono text-5xl font-bold ring-1 ${gradeStyles[totalGrade]}`}
            aria-label={`និទ្ទេសសរុប ${totalGrade}`}
          >
            {totalGrade}
          </p>
          <p className="mt-2 text-sm text-muted">
            ពិន្ទុសរុប <span className="font-mono font-semibold text-ink">{total}</span>
          </p>
        </header>

        <ul className="min-h-0 flex-1 divide-y divide-result-border overflow-y-auto border-y border-result-border px-6">
          {results.map((result) => (
            <li key={result.name} className="flex items-center gap-3 py-2.5 text-sm leading-relaxed">
              <span className="flex-1">{result.name}</span>
              <span className="font-mono tabular-nums">
                {result.score}
                <span className="text-muted">/{result.max}</span>
              </span>
              <span
                className={`grid size-8 shrink-0 place-items-center rounded-lg font-mono font-bold ring-1 ${gradeStyles[result.grade]}`}
                aria-label={`និទ្ទេស ${result.grade}`}
              >
                {result.grade}
              </span>
            </li>
          ))}
        </ul>

        <div className="p-4">
          <button
            type="button"
            className="focus-ring w-full cursor-pointer rounded-lg bg-ink py-2.5 text-sm font-semibold text-surface transition-opacity hover:opacity-90"
            onClick={onClose}
          >
            បិទ
          </button>
        </div>
      </section>
    </div>
  );
}
