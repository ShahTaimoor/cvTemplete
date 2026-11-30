import { Lock, X } from 'lucide-react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';

export default function UpgradePrompt({ feature, onClose }) {
  return (
    <Modal
      onClose={onClose}
      closeOnBackdrop
      animated={false}
      label="Upgrade required"
      className="relative max-w-sm p-6 text-center"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-3 top-3 text-slate-400 hover:text-slate-700"
      >
        <X size={18} />
      </button>
      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-amber-50 text-amber-600">
        <Lock size={22} />
      </div>
      <h3 className="text-lg font-semibold text-slate-900">Paid feature</h3>
      <p className="mt-2 text-sm text-slate-600">
        <span className="font-medium text-slate-900">{feature}</span> isn&apos;t available on the Free plan.
        Please pay and choose a paid plan to use it.
      </p>
      <div className="mt-5 flex gap-2">
        <Button onClick={onClose} variant="secondary" className="flex-1">
          Not now
        </Button>
        <Button to="/pricing" className="flex-1 justify-center">
          Choose a plan
        </Button>
      </div>
    </Modal>
  );
}
