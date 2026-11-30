import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, HelpCircle } from 'lucide-react';
import Modal from './Modal';
import Button from './Button';
import { Input } from './Field';

/**
 * Presentational confirm/prompt dialog. Rendered by ConfirmDialogProvider —
 * use the useConfirm() hook to trigger it rather than mounting this directly.
 */
export default function ConfirmDialog({
  title,
  message,
  confirmLabel,
  cancelLabel,
  destructive,
  inputMode,
  inputLabel,
  defaultValue,
  onConfirm,
  onCancel,
}) {
  const [value, setValue] = useState(defaultValue || '');
  const inputRef = useRef(null);
  const confirmBtnRef = useRef(null);

  useEffect(() => {
    if (inputMode) inputRef.current?.focus();
    else confirmBtnRef.current?.focus();
  }, [inputMode]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onConfirm(inputMode ? value : undefined);
  };

  const Icon = destructive ? AlertTriangle : HelpCircle;

  return (
    <Modal onClose={onCancel} layer="z-[70]" role="alertdialog" labelledBy="confirm-dialog-title" className="max-w-sm p-5">
      <form onSubmit={handleSubmit}>
        <div className="flex items-start gap-3 mb-2">
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
              destructive ? 'bg-red-50 text-red-600' : 'bg-brand-50 text-brand-600'
            }`}
          >
            <Icon size={18} />
          </span>
          <div className="min-w-0 pt-1">
            <h3 id="confirm-dialog-title" className="font-semibold text-slate-900">
              {title}
            </h3>
            {message && <p className="text-sm text-slate-600 mt-1">{message}</p>}
          </div>
        </div>

        {inputMode && (
          <div className="mt-4">
            {inputLabel && <label className="app-label">{inputLabel}</label>}
            <Input
              ref={inputRef}
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
          </div>
        )}

        <div className="flex justify-end gap-2 mt-5">
          <Button onClick={onCancel} variant="secondary">
            {cancelLabel}
          </Button>
          <Button ref={confirmBtnRef} type="submit" variant={destructive ? 'danger' : 'primary'}>
            {confirmLabel}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
