import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, Clock, MapPin, Phone, ShieldCheck, Users } from 'lucide-react';
import { FeeTimingsSection } from '../components/FeeTimingsSection';
import { SchoolImage } from '../components/SchoolMedia';
import {
  GRADE_WINGS,
  PARENT_TESTIMONIALS,
  PRINCIPAL_MESSAGE,
  SCHOOL_IMAGES,
  SCHOOL_INFO,
} from '../data/schoolData';
import { PageId } from '../types/school';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onApplyForClass: (defaultClass: string) => void;
}

const EASE_CURVE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const STUDENT_MOMENTS = [
  {
    title: 'Playgroup & Nursery Creativity',
    subtitle: 'Hands-on painting, shapes & joyful confidence',
    image: SCHOOL_IMAGES.studentsPlaygroupArt,
  },
  {
    title: 'Engaged Primary Classrooms',
    subtitle: 'Interactive lessons & personal teacher care',
    image: SCHOOL_IMAGES.studentsClassroomStudy,
  },
  {
    title: 'Middle School Science Lab',
    subtitle: 'Practical experiments & team discovery',
    image: SCHOOL_IMAGES.studentsScienceExperiment,
  },
  {
    title: 'Matriculation Academic Pride',
    subtitle: 'BISE Faisalabad board readiness (Classes 9–10)',
    image: SCHOOL_IMAGES.studentsAcademicPride,
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onApplyForClass }) => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-white via-[#F8FAFC] to-white border-b border-slate-200 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: EASE_CURVE }}
              className="lg:col-span-6 flex flex-col justify-center"
            >
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#1D4ED8]">
                Faisalabad · Playgroup to Class 10
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.6rem] font-bold text-[#0F2557] leading-[1.08] tracking-tight mt-3">
                A Caring Foundation from{' '}
                <span className="text-[#1D4ED8]">Playgroup</span> to{' '}
                <span className="text-[#D97706]">Matric</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed mt-5 max-w-xl">
                Bright Future Public School Faisalabad offers warm, structured English-medium education in a safe campus. From early phonics to Class 10 board exams, children learn happily from 8:00 AM to 2:00 PM.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  type="button"
                  onClick={() => onNavigate(PageId.Admissions)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold text-[#0F2557] bg-[#FACC15] hover:bg-[#EAB308] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
                >
                  Apply for Admission
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </motion.button>
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  type="button"
                  onClick={() => onNavigate(PageId.About)}
                  className="inline-flex items-center gap-1.5 px-5 py-3.5 text-sm font-semibold text-[#0F2557] bg-white border border-slate-300 hover:border-[#0F2557] hover:bg-slate-50 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  School Timings &amp; About
                </motion.button>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-600">
                <span className="font-medium text-[#0F2557]">BISE Faisalabad Aligned</span>
                <span aria-hidden="true">·</span>
                <span>Qualified Subject Teachers</span>
                <span aria-hidden="true">·</span>
                <span>Science &amp; Computer Labs</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: EASE_CURVE }}
              className="lg:col-span-6 flex"
            >
              <div className="w-full grid grid-cols-12 gap-3 min-h-[340px]">
                <div className="col-span-12 sm:col-span-8 rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                  <SchoolImage
                    src={SCHOOL_IMAGES.studentsClassroomStudy}
                    alt="Happy students raising hands in a sunlit Bright Future Public School classroom"
                    title={SCHOOL_INFO.name}
                    className="w-full h-64 sm:h-full"
                  />
                </div>
                <div className="col-span-12 sm:col-span-4 grid grid-cols-2 sm:grid-cols-1 gap-3">
                  <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                    <SchoolImage
                      src={SCHOOL_IMAGES.studentsPlaygroupArt}
                      alt="Playgroup children painting and learning shapes"
                      title="Playgroup Wing"
                      className="w-full h-36 sm:h-full"
                    />
                  </div>
                  <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                    <SchoolImage
                      src={SCHOOL_IMAGES.studentsAcademicPride}
                      alt="Matriculation students holding textbooks and merit trophy"
                      title="Matriculation Wing"
                      className="w-full h-36 sm:h-full"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Operational Utility Strip */}
      <section className="bg-[#0F2557] text-white border-b-4 border-[#FACC15]" aria-label="Key school details">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#FACC15] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <div className="text-xs text-slate-300">School Timings</div>
                <div className="text-sm font-semibold text-white tabular-nums mt-0.5">
                  {SCHOOL_INFO.timings} ({SCHOOL_INFO.days})
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <BookOpen className="w-5 h-5 text-[#FACC15] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <div className="text-xs text-slate-300">Classes Offered</div>
                <div className="text-sm font-semibold text-white mt-0.5">
                  Playgroup to Class 10 (Matric)
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#FACC15] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <div className="text-xs text-slate-300">Campus Location</div>
                <div className="text-sm font-semibold text-white mt-0.5">
                  Peoples Colony No. 1, Faisalabad
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#FACC15] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <div className="text-xs text-slate-300">Admissions Helpline</div>
                <div className="text-sm font-semibold text-white tabular-nums mt-0.5">
                  {SCHOOL_INFO.phonePrimary}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Real Student Moments Showcase */}
      <section className="py-14 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                Daily Campus Life
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0F2557] mt-1">
                Happy Students, <span className="text-[#D97706]">Confident Futures</span>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate(PageId.Gallery)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#0F2557] whitespace-nowrap shrink-0 cursor-pointer"
            >
              View Full Photo Gallery
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STUDENT_MOMENTS.map((moment, idx) => (
              <motion.article
                key={moment.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.06, ease: EASE_CURVE }}
                whileHover={{ y: -4 }}
                className="group bg-[#F8FAFC] border border-slate-200 rounded-xl overflow-hidden flex flex-col"
              >
                <SchoolImage
                  src={moment.image}
                  alt={moment.title}
                  title={moment.title}
                  className="aspect-[4/3]"
                  imgClassName="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
                <div className="p-4">
                  <h3 className="text-base font-bold text-[#0F2557]">{moment.title}</h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{moment.subtitle}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Principal's Welcome Message */}
      <section className="py-14 sm:py-16 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, ease: EASE_CURVE }}
              className="lg:col-span-4"
            >
              <div className="max-w-xs mx-auto lg:max-w-none">
                <SchoolImage
                  src={SCHOOL_IMAGES.principalPortrait}
                  alt={`Portrait of ${PRINCIPAL_MESSAGE.name}, Principal of Bright Future Public School Faisalabad`}
                  title={PRINCIPAL_MESSAGE.name}
                  className="aspect-[3/4] rounded-xl border border-slate-200"
                />
                <p className="text-xs text-slate-500 italic mt-2.5 text-center lg:text-left">
                  {PRINCIPAL_MESSAGE.name} · {PRINCIPAL_MESSAGE.credentials}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.08, ease: EASE_CURVE }}
              className="lg:col-span-8 space-y-5"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                  Message from the Principal
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#0F2557] mt-1">
                  Building Character Alongside{' '}
                  <span className="text-[#D97706]">Strong Academics</span>
                </h2>
              </div>

              <blockquote className="py-4 border-y border-slate-200 font-serif text-lg sm:text-xl italic text-[#0F2557] leading-relaxed">
                &ldquo;{PRINCIPAL_MESSAGE.quote}&rdquo;
              </blockquote>

              <div className="space-y-3 text-base text-slate-600 leading-relaxed max-w-2xl">
                <p>{PRINCIPAL_MESSAGE.paragraphs[1]}</p>
                <p>{PRINCIPAL_MESSAGE.paragraphs[3]}</p>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => onNavigate(PageId.About)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2557] hover:text-[#1D4ED8] cursor-pointer"
                >
                  Read Full Principal&apos;s Message
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate(PageId.Teachers)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#0F2557] cursor-pointer"
                >
                  Meet Our Teachers
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Grade Wings Overview */}
      <section className="py-14 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                Academic Pathways
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0F2557] mt-1">
                Playgroup Through <span className="text-[#D97706]">Class 10</span>
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Consistent teaching standards, manageable class sizes, and smooth progression as your child grows.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {GRADE_WINGS.map((wing, index) => (
              <motion.article
                key={wing.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: index * 0.05, ease: EASE_CURVE }}
                whileHover={{ y: -3 }}
                className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-[#1D4ED8] tabular-nums">
                      0{index + 1}. {wing.grades}
                    </span>
                    <span className="tabular-nums">Age {wing.ageRange}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-[#0F2557] mt-2">{wing.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-2">{wing.summary}</p>
                  <p className="text-xs text-slate-500 mt-3 leading-relaxed">
                    <strong className="text-slate-700 font-medium">Subjects:</strong>{' '}
                    {wing.coreSubjects.join(' · ')}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-4">
                  <div className="text-xs text-slate-600 tabular-nums">
                    Timings: <strong className="text-slate-900">{wing.timings}</strong>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onApplyForClass(
                        wing.id === 'early-years'
                          ? 'Playgroup'
                          : wing.id === 'primary'
                          ? 'Class 1'
                          : wing.id === 'middle'
                          ? 'Class 6'
                          : 'Class 9 (Science - Biology)'
                      )
                    }
                    className="text-xs font-semibold text-[#1D4ED8] hover:text-[#0F2557] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Apply for {wing.title} &rarr;
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Fee Structure & Class Timings Preview */}
      <section className="py-14 sm:py-16 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <FeeTimingsSection onSelectWingForApply={onApplyForClass} compact />
        </div>
      </section>

      {/* Parent Trust & Testimonials */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                Trusted by Faisalabad Families
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0F2557] mt-1">
                Why Parents Choose <span className="text-[#D97706]">Bright Future</span>
              </h2>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-600">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#1D4ED8] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="font-semibold text-slate-900">Safe Supervised Campus</div>
                  <p className="mt-0.5 text-xs leading-relaxed">
                    Gated entry, verified visitor sign-in, and orderly 2:00 PM parent pickup supervision.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="font-semibold text-slate-900">Regular Parent Updates</div>
                  <p className="mt-0.5 text-xs leading-relaxed">
                    Daily homework diaries, monthly assessment reports, and scheduled parent-teacher meetings.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PARENT_TESTIMONIALS.map((item, idx) => (
              <motion.figure
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: idx * 0.06, ease: EASE_CURVE }}
                className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-4"
              >
                <blockquote className="text-sm text-slate-700 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="pt-3 border-t border-slate-200">
                  <div className="text-sm font-semibold text-[#0F2557]">{item.parentName}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{item.relation}</div>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
