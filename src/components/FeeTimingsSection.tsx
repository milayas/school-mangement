import React, { useState } from 'react';
import { GRADE_WINGS } from '../data/schoolData';
import { WingFilterId } from '../types/school';

interface FeeTimingsSectionProps {
  onSelectWingForApply?: (defaultClass: string) => void;
  compact?: boolean;
}

const FILTER_TABS: { id: WingFilterId; label: string }[] = [
  { id: 'all', label: 'All Classes' },
  { id: 'early-years', label: 'Early Years' },
  { id: 'primary', label: 'Primary (1–5)' },
  { id: 'middle', label: 'Middle (6–8)' },
  { id: 'matric', label: 'Matric (9–10)' },
];

const DEFAULT_CLASS_MAP: Record<Exclude<WingFilterId, 'all'>, string> = {
  'early-years': 'Playgroup',
  primary: 'Class 1',
  middle: 'Class 6',
  matric: 'Class 9 (Science - Biology)',
};

function formatPkr(amount: number): string {
  return `PKR ${amount.toLocaleString('en-PK')}`;
}

export const FeeTimingsSection: React.FC<FeeTimingsSectionProps> = ({
  onSelectWingForApply,
  compact = false,
}) => {
  const [selectedWing, setSelectedWing] = useState<WingFilterId>('all');

  const visibleWings =
    selectedWing === 'all'
      ? GRADE_WINGS
      : GRADE_WINGS.filter((wing) => wing.id === selectedWing);

  return (
    <section aria-labelledby="fee-timings-heading" className={compact ? '' : 'py-2'}>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
            Transparent Parent Guide
          </p>
          <h2 id="fee-timings-heading" className="text-3xl sm:text-4xl font-bold text-[#0F2557] mt-1">
            Fee Structure &amp; <span className="text-[#D97706]">Class Timings</span>
          </h2>
          <p className="text-sm text-slate-600 mt-1.5 max-w-2xl">
            Regular school hours are 8:00 AM to 2:00 PM (Monday to Saturday). Sibling discount of 15% on monthly tuition is available for families with two or more children enrolled.
          </p>
        </div>

        {/* Interactive wing filter controls */}
        <div
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 self-start md:self-auto"
          role="tablist"
          aria-label="Filter fee structure by school wing"
        >
          {FILTER_TABS.map((tab) => {
            const active = selectedWing === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedWing(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#0F2557] text-white'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop & Tablet Clean Hairline Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#0F2557] text-white text-xs font-semibold">
                <th className="py-3.5 px-5">School Wing &amp; Classes</th>
                <th className="py-3.5 px-4">Age Group</th>
                <th className="py-3.5 px-4">Daily Timings</th>
                <th className="py-3.5 px-4 text-right">Admission Fee</th>
                <th className="py-3.5 px-4 text-right">Monthly Tuition</th>
                <th className="py-3.5 px-4 text-right">Annual Charges</th>
                {onSelectWingForApply && <th className="py-3.5 px-5 text-right">Action</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {visibleWings.map((wing) => (
                <tr key={wing.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-4 px-5 align-top">
                    <div className="font-semibold text-[#0F2557]">{wing.title}</div>
                    <div className="text-slate-700 mt-0.5">{wing.grades}</div>
                    {wing.earlyYearsNote && (
                      <p className="text-xs text-slate-500 mt-1 max-w-xs">
                        {wing.earlyYearsNote}
                      </p>
                    )}
                  </td>
                  <td className="py-4 px-4 text-slate-600 align-top whitespace-nowrap tabular-nums">
                    {wing.ageRange}
                  </td>
                  <td className="py-4 px-4 align-top">
                    <div className="font-mono text-xs font-medium text-slate-800 tabular-nums whitespace-nowrap">
                      {wing.timings}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">Mon – Sat</div>
                  </td>
                  <td className="py-4 px-4 text-right font-mono text-slate-800 align-top whitespace-nowrap tabular-nums">
                    {formatPkr(wing.admissionFee)}
                  </td>
                  <td className="py-4 px-4 text-right font-mono font-semibold text-[#0F2557] align-top whitespace-nowrap tabular-nums">
                    {formatPkr(wing.monthlyFee)}
                  </td>
                  <td className="py-4 px-4 text-right font-mono text-slate-800 align-top whitespace-nowrap tabular-nums">
                    {formatPkr(wing.annualCharges)}
                  </td>
                  {onSelectWingForApply && (
                    <td className="py-4 px-5 text-right align-top">
                      <button
                        type="button"
                        onClick={() => onSelectWingForApply(DEFAULT_CLASS_MAP[wing.id])}
                        className="inline-flex items-center justify-center px-3 py-1.5 text-xs font-semibold text-[#0F2557] bg-[#FACC15] hover:bg-[#EAB308] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Apply
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-600">
          <span>Admission Fee is payable once at enrollment. Books and school uniform are arranged separately.</span>
          <span className="font-medium text-[#0F2557] tabular-nums">
            Friday Dismissal: 12:30 PM · Regular Days: 08:00 AM – 02:00 PM
          </span>
        </div>
      </div>
    </section>
  );
};
