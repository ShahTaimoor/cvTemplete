import { Sparkles, X } from 'lucide-react';
import TemplateGallery from './TemplateGallery';
import Modal from '../ui/Modal';
import Button from '../ui/Button';

export default function TemplatePickerModal({
  templates,
  loading = false,
  selectedSlug,
  onSelect,
  onClose,
  onCreate,
  isFirstResume,
}) {
  return (
    <Modal onClose={onClose} labelledBy="template-picker-title" className="max-w-5xl max-h-[90vh] flex flex-col">
      <div className="flex items-start justify-between gap-3 p-6 pb-4 border-b border-slate-200 shrink-0">
        <div className="flex items-start gap-3 min-w-0">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
            <Sparkles size={20} />
          </span>
          <div className="min-w-0">
            <h2 id="template-picker-title" className="font-semibold text-slate-900">
              Choose a template
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              {isFirstResume
                ? 'Your first resume includes sample content for a quick professional preview.'
                : 'Filter by layout or search by industry.'}
            </p>
          </div>
        </div>
        <button type="button" onClick={onClose} className="text-slate-500 hover:text-slate-800 shrink-0">
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <TemplateGallery templates={templates} loading={loading} selectedSlug={selectedSlug} onSelect={onSelect} />
      </div>

      <div className="flex items-center justify-end gap-3 p-4 border-t border-slate-200 shrink-0 bg-slate-50/60 rounded-b-xl">
        <Button onClick={onClose} variant="secondary">
          Cancel
        </Button>
        <Button onClick={onCreate}>
          Create with selected template
        </Button>
      </div>
    </Modal>
  );
}
