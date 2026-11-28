import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TermsModal: React.FC<TermsModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="terms-modal-title"
      className="fixed inset-0 z-50 bg-[#141414]/80 flex items-center justify-center p-4"
    >
      <div className="w-full max-w-2xl bg-[#FFFFFF] border border-[#111111] text-[#111111] max-h-[85vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E0E0E0] flex items-center justify-between shrink-0 bg-[#F4F4F4]">
          <div>
            <p className="font-mono-label text-[10px] tracking-[0.1em] text-[#666666] mb-1">
              LEGAL &amp; PRACTICE NOTICE · LAM SP/W 56
            </p>
            <h2 id="terms-modal-title" className="font-editorial text-xl font-semibold">
              Terms and Conditions
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close terms and conditions"
            className="w-9 h-9 border border-[#E0E0E0] bg-[#FFFFFF] flex items-center justify-center hover:bg-[#111111] hover:text-[#FFFFFF] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 space-y-5 overflow-y-auto text-[13px] leading-relaxed text-[#666666]">
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#111111] mb-1.5">
              01. Architectural Consultancy Practice
            </h3>
            <p>
              This monograph is published by Wan Azami Hamzah Architect, a Swiss-Japanese
              architectural practice and registered Architectural Consultancy Practice (No.
              Pendaftaran LAM: SP/W 56, Arkitek Prinsipal: Wan Azami bin Hamzah).
            </p>
          </div>

          <div className="pt-4 border-t border-[#E0E0E0]">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#111111] mb-1.5">
              02. Intellectual Property &amp; Monograph Archive
            </h3>
            <p>
              All architectural photography, structural CAD drawings, urban masterplan studies, and
              written specifications displayed on this website remain the intellectual property of
              Wan Azami Hamzah Architect.
            </p>
          </div>

          <div className="pt-4 border-t border-[#E0E0E0]">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#111111] mb-1.5">
              03. Technical Specifications Disclaimer
            </h3>
            <p>
              Spans, floor areas, project dates, and engineering notes presented across Project_01
              through Project_09 serve archival monograph reference only and do not constitute
              construction tender documentation.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-[#E0E0E0] bg-[#F4F4F4] flex items-center justify-between shrink-0">
          <span className="font-mono-label text-[10px] tracking-[0.08em] text-[#666666]">
            ALL RIGHTS RESERVED · 2026
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-[#111111] text-[#FFFFFF] text-xs font-medium tracking-[0.06em] uppercase hover:opacity-85 transition-opacity cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
