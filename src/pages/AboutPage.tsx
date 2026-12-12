import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Clock } from 'lucide-react';
import { SchoolImage } from '../components/SchoolMedia';
import {
  DAILY_BELL_SCHEDULE,
  PRINCIPAL_MESSAGE,
  SCHOOL_IMAGES,
  SCHOOL_INFO,
} from '../data/schoolData';
import { PageId } from '../types/school';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div>
      {/* Institutional Page Header */}
      <section className="bg-gradient-to-br from-[#091738] via-[#0F2557] to-[#173473] text-white border-b-4 border-[#FACC15]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#FACC15]">
            About Our School · Established {SCHOOL_INFO.established}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white mt-2">
            {SCHOOL_INFO.name},{' '}
            <span className="text-[#FACC15]">Faisalabad</span>
          </h1>
          <p className="text-base text-slate-200 mt-3 max-w-2xl leading-relaxed">
            Dedicated to balanced academic growth, respectful manners, and strong English, Urdu, Mathematics, and Science foundations from Playgroup to Class 10.
          </p>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F2557]">
              Our Educational <span className="text-[#D97706]">Mission</span>
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              We believe families in Faisalabad deserve a neighborhood school where academic standards are high, classrooms are clean and cheerful, and teachers treat every student with warmth and patience.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                title: '01. Conceptual Clarity',
                body: 'We discourage rote memorization alone. Teachers explain core ideas in English, Math, and Science through examples, board practice, and lab observation.',
              },
              {
                title: '02. Moral & Social Character',
                body: 'Daily morning assembly, truthfulness, cleanliness, and respect for parents and teachers are woven into everyday school life.',
              },
              {
                title: '03. Safe Early Years Care',
                body: 'Our Playgroup, Nursery, and Prep classrooms feature child-height furniture, trained Montessori teachers, and calm settling support.',
              },
              {
                title: '04. Matric Board Readiness',
                body: 'Classes 9 and 10 follow BISE Faisalabad syllabi with dedicated Biology, Chemistry, Physics, and Computer practicals.',
              },
            ].map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-5"
              >
                <h3 className="text-base font-bold text-[#0F2557]">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed mt-2">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Principal's Message */}
      <section className="py-12 sm:py-16 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <SchoolImage
                src={SCHOOL_IMAGES.principalPortrait}
                alt={`Principal ${PRINCIPAL_MESSAGE.name}`}
                title={PRINCIPAL_MESSAGE.name}
                className="aspect-[3/4] rounded-xl border border-slate-200"
              />
              <div className="mt-3">
                <div className="font-serif text-lg font-bold text-[#0F2557]">
                  {PRINCIPAL_MESSAGE.name}
                </div>
                <div className="text-xs text-slate-600 mt-0.5">
                  {PRINCIPAL_MESSAGE.title}
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  {PRINCIPAL_MESSAGE.credentials}
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                Principal&apos;s Message
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0F2557]">
                A Personal Welcome <span className="text-[#D97706]">to Parents</span>
              </h2>
              <div className="space-y-4 text-base text-slate-700 leading-relaxed max-w-prose">
                {PRINCIPAL_MESSAGE.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <span className="text-sm font-medium text-[#0F2557]">
                  Office Visiting Hours: {SCHOOL_INFO.officeHours}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate(PageId.Admissions)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0F2557] bg-[#FACC15] hover:bg-[#EAB308] rounded-lg transition-colors cursor-pointer"
                >
                  Proceed to Admissions
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Daily School Schedule (8:00 AM - 2:00 PM) */}
      <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                Daily School Timings
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0F2557] mt-1">
                School Day Routine{' '}
                <span className="text-[#D97706] tabular-nums">(8:00 AM – 2:00 PM)</span>
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F2557] bg-[#FEF9C3] px-4 py-2 rounded-lg border border-[#FACC15]">
              <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">Mon–Sat: 08:00 AM – 02:00 PM</span>
            </div>
          </div>

          <div className="border border-slate-200 rounded-xl divide-y divide-slate-200 overflow-hidden bg-[#F8FAFC]">
            {DAILY_BELL_SCHEDULE.map((slot) => (
              <div
                key={slot.time}
                className="p-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start bg-white"
              >
                <div className="md:col-span-3 font-mono text-sm font-semibold text-[#1D4ED8] tabular-nums">
                  {slot.time}
                </div>
                <div className="md:col-span-4 font-semibold text-[#0F2557] text-sm sm:text-base">
                  {slot.activity}
                </div>
                <div className="md:col-span-5 text-sm text-slate-600 leading-relaxed">
                  {slot.detail}
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-500 mt-3">
            Note: Friday dismissal for all classes is at 12:30 PM for Jummah prayers. Playgroup new entrants may opt for 12:30 PM pickup during their first month.
          </p>
        </div>
      </section>

      {/* Campus Facilities Snapshot */}
      <section className="py-12 sm:py-16 bg-[#F8FAFC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
              Learning Spaces
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F2557] mt-1">
              Clean Classrooms, <span className="text-[#D97706]">Labs &amp; Library</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                img: SCHOOL_IMAGES.studentsPlaygroupArt,
                title: 'Early Years Classrooms',
                alt: 'Playgroup children painting and playing with wooden blocks',
                desc: 'Bright, well-ventilated Playgroup, Nursery, and Prep rooms stocked with phonics charts and Montessori blocks.',
              },
              {
                img: SCHOOL_IMAGES.studentsScienceExperiment,
                title: 'Science & Computer Labs',
                alt: 'Students doing science experiments in the school lab',
                desc: 'Equipped with microscopes, chemistry apparatus, and student computers for practical learning in Classes 6 to 10.',
              },
              {
                img: SCHOOL_IMAGES.libraryReading,
                title: 'School Reading Library',
                alt: 'School library reading hall',
                desc: 'A quiet study hall featuring curated English storybooks, Urdu literature, and reference encyclopedias.',
              },
            ].map((facility) => (
              <motion.article
                key={facility.title}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.18 }}
                className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
              >
                <SchoolImage
                  src={facility.img}
                  alt={facility.alt}
                  title={facility.title}
                  className="aspect-[4/3]"
                  imgClassName="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="p-5">
                  <h3 className="text-lg font-bold text-[#0F2557]">{facility.title}</h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{facility.desc}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
