import { getPageNumbers } from '../../utils/pagination';

const IDLE = 'bg-white text-slate-600 border-slate-200 hover:border-slate-300';
const STEP = `px-3 py-1.5 rounded-lg text-xs font-medium border ${IDLE} disabled:opacity-40 disabled:hover:border-slate-200 disabled:cursor-not-allowed`;

/** Prev / numbered pages / Next. Renders nothing for a single page. */
export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;
  return (
    <div className="flex items-center justify-center flex-wrap gap-1.5 mt-6">
      <button type="button" onClick={() => onChange(Math.max(1, page - 1))} disabled={page === 1} className={STEP}>
        Prev
      </button>
      {getPageNumbers(page, totalPages).map((n, i) =>
        n === '…' ? (
          <span key={`ellipsis-${i}`} className="px-1.5 text-xs text-slate-400">
            …
          </span>
        ) : (
          <button
            type="button"
            key={n}
            onClick={() => onChange(n)}
            className={`min-w-[32px] px-2 py-1.5 rounded-lg text-xs font-medium border ${
              n === page ? 'bg-brand-600 text-white border-brand-600' : IDLE
            }`}
          >
            {n}
          </button>
        )
      )}
      <button
        type="button"
        onClick={() => onChange(Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
        className={STEP}
      >
        Next
      </button>
    </div>
  );
}
