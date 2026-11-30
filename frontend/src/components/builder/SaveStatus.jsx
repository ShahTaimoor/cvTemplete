import { AlertCircle, CheckCircle } from 'lucide-react';

// Autosave indicator shared by the resume and cover letter editors.
export default function SaveStatus({ saving, error, lastSaved }) {
  return (
    <span className="text-xs hidden sm:flex items-center gap-1 shrink-0">
      {saving ? (
        <span className="text-slate-500">Saving...</span>
      ) : error ? (
        <span className="text-red-600 flex items-center gap-1">
          <AlertCircle size={12} />
          Save failed
        </span>
      ) : (
        lastSaved && (
          <span className="text-slate-500 flex items-center gap-1">
            <CheckCircle size={12} className="text-emerald-500" />
            Saved {new Date(lastSaved).toLocaleTimeString()}
          </span>
        )
      )}
    </span>
  );
}
