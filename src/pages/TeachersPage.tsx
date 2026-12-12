import React, { useState } from 'react';
import { motion } from 'motion/react';
import { TEACHERS } from '../data/schoolData';
import { FacultyWing, PageId } from '../types/school';

interface TeachersPageProps {
  onNavigate: (page: PageId) => void;
}

const WING_TABS: { id: FacultyWing; label: string }[] = [
  { id: 'all', label: 'All Faculty' },
  { id: 'early-years', label: 'Early Years (PG–Prep)' },
  { id: 'primary', label: 'Primary (1–5)' },
  { id: 'middle-matric', label: 'Middle & Matric (6–10)' },
  { id: 'science-it', label: 'Science & IT' },
];

function getInitials(name: string): string {
  const cleaned = name.replace(/^(Mrs\.|Mr\.|Ms\.|Prof\.|Dr\.)\s+/i, '');
  const parts = cleaned.split(/\s+/);
  return parts
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');
}

export const TeachersPage: React.FC<TeachersPageProps> = ({ onNavigate }) => {
  const [selectedWing, setSelectedWing] = useState<FacultyWing>('all');

  const visibleTeachers =
    selectedWing === 'all'
      ? TEACHERS
      : TEACHERS.filter((t) => t.wing === selectedWing);

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-[#091738] via-[#0F2557] to-[#173473] text-white border-b-4 border-[#FACC15]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#FACC15]">
            Caring &amp; Qualified Educators
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white mt-2">
            Our Dedicated <span className="text-[#FACC15]">Teaching Faculty</span>
          </h1>
          <p className="text-base text-slate-200 mt-3 max-w-2xl leading-relaxed">
            Every section from Playgroup to Class 10 is led by trained subject specialists who communicate regularly with parents and prioritize steady student progress.
          </p>
        </div>
      </section>

      {/* Filter & Directory */}
      <section className="py-12 sm:py-16 bg-[#F8FAFC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-white rounded-lg border border-slate-200"
              role="tablist"
              aria-label="Filter teachers by school wing"
            >
              {WING_TABS.map((tab) => {
                const active = selectedWing === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedWing(tab.id)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#0F2557] text-white'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="text-xs text-slate-600 tabular-nums">
              Showing {visibleTeachers.length} faculty {visibleTeachers.length === 1 ? 'member' : 'members'}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleTeachers.map((teacher, idx) => (
              <motion.article
                key={teacher.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.04 }}
                whileHover={{ y: -3 }}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-start gap-4">
                    <div
                      className="w-12 h-12 rounded-lg bg-[#0F2557] text-[#FACC15] font-serif text-base font-bold flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      {getInitials(teacher.name)}
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-lg font-bold text-[#0F2557]">{teacher.name}</h2>
                      <p className="text-sm font-medium text-[#1D4ED8]">{teacher.role}</p>
                      <p className="text-xs text-slate-500 mt-1 tabular-nums">
                        {teacher.wingLabel} · {teacher.experienceYears} Years Experience
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed mt-4">{teacher.bio}</p>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-1 text-xs text-slate-600">
                  <div>
                    <strong className="text-slate-800 font-medium">Subjects:</strong> {teacher.subjects}
                  </div>
                  <div>
                    <strong className="text-slate-800 font-medium">Qualification:</strong> {teacher.qualification}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Parent-Teacher Communication Callout */}
          <div className="mt-12 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold text-[#0F2557]">
                Monthly Parent-Teacher Meetings &amp;{' '}
                <span className="text-[#D97706]">Open Office Hours</span>
              </h2>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                Parents can meet subject teachers on the first Saturday of every month or schedule a campus meeting during school hours (8:00 AM – 2:00 PM) through the school office.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate(PageId.Contact)}
              className="px-5 py-3 text-sm font-semibold text-[#0F2557] bg-[#FACC15] hover:bg-[#EAB308] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Request Parent Meeting
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
