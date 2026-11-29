import { useEffect } from 'react';
import { X } from 'lucide-react';
import { LEGAL_DOCUMENTS, type LegalDocKey } from '../data/communityData';

interface LegalModalProps {
  activeDoc: LegalDocKey | null;
  onClose: () => void;
}

export function LegalModal({ activeDoc, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!activeDoc) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeDoc, onClose]);

  if (!activeDoc) return null;

  const doc = LEGAL_DOCUMENTS[activeDoc];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#15191E] p-6 sm:p-7 shadow-2xl max-h-[85vh] overflow-y-auto text-[#F3F5F8]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <h2
              id="legal-modal-title"
              className="font-display text-lg font-semibold tracking-tight text-white"
            >
              {doc.title}
            </h2>
            <p className="mt-1 text-xs text-[#9AA4B2]">{doc.updated}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#D5DCE4] transition-colors duration-150 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A8AD0]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          {doc.sections.map((section) => (
            <div key={section.heading}>
              <h3 className="font-display text-sm font-semibold text-white">
                {section.heading}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#B5BEC9] tracking-[0.01em]">
                {section.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-end border-t border-white/10 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-[#1A8AD0] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1577B5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A8AD0] whitespace-nowrap shrink-0"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
