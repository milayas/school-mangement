import React, { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { PageId } from '../types/school';

interface TopNoticeBarProps {
  onNavigate: (page: PageId) => void;
}

export const TopNoticeBar: React.FC<TopNoticeBarProps> = ({ onNavigate }) => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) {
    return null;
  }

  return (
    <div className="no-print bg-[#091738] text-white border-b border-[#1E3A8A]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-4 text-xs sm:text-sm">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 min-w-0">
          <span className="font-semibold text-[#FACC15] whitespace-nowrap">
            Admissions Open 2026–27:
          </span>
          <span className="text-slate-100">
            Playgroup to Class 10 · School Timings: 8:00 AM – 2:00 PM (Mon–Sat)
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate(PageId.Admissions)}
            className="inline-flex items-center gap-1 font-semibold text-[#FACC15] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Apply Online
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            className="p-1 text-slate-300 hover:text-white rounded transition-colors cursor-pointer"
            aria-label="Close admissions notice"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
