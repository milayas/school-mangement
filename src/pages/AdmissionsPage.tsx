import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Check, ChevronDown, ChevronUp, FileText } from 'lucide-react';
import { AdmissionSlipView } from '../components/AdmissionSlipView';
import { FeeTimingsSection } from '../components/FeeTimingsSection';
import {
  ADMISSION_STEPS,
  ALL_CLASS_OPTIONS,
  REQUIRED_DOCUMENTS,
  SCHOOL_INFO,
} from '../data/schoolData';
import { AdmissionApplication } from '../types/school';

interface AdmissionsPageProps {
  preselectedClass?: string;
  savedSlip: AdmissionApplication | null;
  onSaveSlip: (application: AdmissionApplication) => void;
}

interface FormState {
  studentName: string;
  gender: 'Boy' | 'Girl';
  dateOfBirth: string;
  applyingClass: string;
  previousSchool: string;
  guardianName: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
}

const INITIAL_FORM: FormState = {
  studentName: '',
  gender: 'Boy',
  dateOfBirth: '',
  applyingClass: 'Playgroup',
  previousSchool: '',
  guardianName: '',
  phone: '',
  email: '',
  address: '',
  notes: '',
};

function generateReferenceId(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `BFPS-2026-${randomDigits}`;
}

export const AdmissionsPage: React.FC<AdmissionsPageProps> = ({
  preselectedClass,
  savedSlip,
  onSaveSlip,
}) => {
  const [form, setForm] = useState<FormState>({
    ...INITIAL_FORM,
    applyingClass: preselectedClass || INITIAL_FORM.applyingClass,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [showOptional, setShowOptional] = useState(false);
  const [activeSlip, setActiveSlip] = useState<AdmissionApplication | null>(null);
  const formSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (preselectedClass) {
      setForm((prev) => ({ ...prev, applyingClass: preselectedClass }));
      setActiveSlip(null);
      setTimeout(() => {
        formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  }, [preselectedClass]);

  const handleFieldChange = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleWingApplyClick = (defaultClass: string) => {
    setForm((prev) => ({ ...prev, applyingClass: defaultClass }));
    setActiveSlip(null);
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!form.studentName.trim() || form.studentName.trim().length < 2) {
      nextErrors.studentName = 'Please enter the student’s full name.';
    }
    if (!form.dateOfBirth) {
      nextErrors.dateOfBirth = 'Please select the date of birth.';
    }
    if (!form.applyingClass) {
      nextErrors.applyingClass = 'Please choose a class.';
    }
    if (!form.guardianName.trim() || form.guardianName.trim().length < 2) {
      nextErrors.guardianName = 'Please enter the father’s or guardian’s name.';
    }

    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.phone = 'Enter a valid mobile or WhatsApp number (e.g. 0300 1234567).';
    }

    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address or leave blank.';
    }

    if (!form.address.trim() || form.address.trim().length < 5) {
      nextErrors.address = 'Please enter your home colony or street in Faisalabad.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }

    const now = new Date();
    const formattedDate = now.toLocaleString('en-PK', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const application: AdmissionApplication = {
      referenceId: generateReferenceId(),
      submittedAt: formattedDate,
      studentName: form.studentName.trim(),
      gender: form.gender,
      dateOfBirth: form.dateOfBirth,
      applyingClass: form.applyingClass,
      previousSchool: form.previousSchool.trim(),
      guardianName: form.guardianName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      address: form.address.trim(),
      notes: form.notes.trim(),
    };

    onSaveSlip(application);
    setActiveSlip(application);
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleStartNew = () => {
    setActiveSlip(null);
    setForm(INITIAL_FORM);
    setErrors({});
    setShowOptional(false);
  };

  return (
    <div>
      {/* Header */}
      <section className="no-print bg-gradient-to-br from-[#091738] via-[#0F2557] to-[#173473] text-white border-b-4 border-[#FACC15]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#FACC15]">
            Admissions Open 2026–27 · Playgroup to Class 10
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white mt-2">
            Simple &amp; Clear{' '}
            <span className="text-[#FACC15]">School Admissions</span>
          </h1>
          <p className="text-base text-slate-200 mt-3 max-w-2xl leading-relaxed">
            Check our fee table and timings below, then fill out our 2-minute parent form to generate your printable Admission Slip immediately.
          </p>
        </div>
      </section>

      {/* Admission Steps & Checklist */}
      <section className="no-print py-12 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2557] mb-6">
              Four Easy Steps <span className="text-[#D97706]">to Enroll</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {ADMISSION_STEPS.map((item, idx) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-5"
                >
                  <div className="font-mono text-xs font-semibold text-[#1D4ED8] tabular-nums">
                    Step {item.step}
                  </div>
                  <h3 className="text-base font-bold text-[#0F2557] mt-1">{item.title}</h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="bg-[#0F2557] text-white rounded-xl p-6 h-full flex flex-col justify-between">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#FACC15]">
                  Required Documents
                </h2>
                <p className="text-xs text-slate-300 mt-1">
                  Bring copies when visiting ({SCHOOL_INFO.timings}).
                </p>
                <ul className="mt-5 space-y-3 text-sm text-slate-100">
                  {REQUIRED_DOCUMENTS.map((doc) => (
                    <li key={doc} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#FACC15] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-white/15 text-xs text-slate-300">
                Questions? Call our Admissions Desk at{' '}
                <strong className="text-[#FACC15] tabular-nums">{SCHOOL_INFO.phonePrimary}</strong>.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fee Structure & Class Timings Breakdown */}
      <section className="no-print py-12 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <FeeTimingsSection onSelectWingForApply={handleWingApplyClick} />
        </div>
      </section>

      {/* Simplified & Beautiful Admission Form or Printable Slip */}
      <section ref={formSectionRef} className="py-12 sm:py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="no-print flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                Quick 2-Minute Application
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0F2557] mt-1">
                {activeSlip ? (
                  <>
                    Your <span className="text-[#D97706]">Admission Slip</span>
                  </>
                ) : (
                  <>
                    Online <span className="text-[#D97706]">Admission Form</span>
                  </>
                )}
              </h2>
            </div>

            {!activeSlip && savedSlip && (
              <button
                type="button"
                onClick={() => setActiveSlip(savedSlip)}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-[#0F2557] bg-[#FEF9C3] border border-[#FACC15] hover:bg-[#FEF08A] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                View Last Slip ({savedSlip.referenceId})
              </button>
            )}
          </div>

          {activeSlip ? (
            <AdmissionSlipView application={activeSlip} onStartNew={handleStartNew} />
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs"
            >
              {/* Clean Form Header */}
              <div className="bg-[#0F2557] text-white px-6 py-5 border-b-4 border-[#FACC15] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="font-serif text-lg font-bold text-white">
                    {SCHOOL_INFO.name}
                  </h3>
                  <p className="text-xs text-slate-200">
                    Fill the essential details below to receive an instant printable slip.
                  </p>
                </div>
                <span className="text-xs font-medium text-[#FACC15] tabular-nums">
                  {SCHOOL_INFO.timings} · Mon–Sat
                </span>
              </div>

              <div className="p-6 sm:p-8 space-y-7 bg-[#F8FAFC]/60">
                {/* Step 1: Child Details */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                    <h4 className="text-base font-bold text-[#0F2557]">
                      1. Child&apos;s Details
                    </h4>
                    <span className="text-xs text-slate-500">4 quick fields</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="studentName" className="block text-sm font-semibold text-slate-800 mb-1.5">
                        Student Full Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="studentName"
                        type="text"
                        value={form.studentName}
                        onChange={(e) => handleFieldChange('studentName', e.target.value)}
                        placeholder="e.g. Muhammad Hamza"
                        className="w-full px-4 py-3 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/15"
                      />
                      {errors.studentName && (
                        <p className="text-xs text-red-700 mt-1">{errors.studentName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="applyingClass" className="block text-sm font-semibold text-slate-800 mb-1.5">
                        Class Applying For <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="applyingClass"
                        value={form.applyingClass}
                        onChange={(e) => handleFieldChange('applyingClass', e.target.value)}
                        className="w-full px-4 py-3 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/15"
                      >
                        {ALL_CLASS_OPTIONS.map((cls) => (
                          <option key={cls} value={cls}>
                            {cls}
                          </option>
                        ))}
                      </select>
                      {errors.applyingClass && (
                        <p className="text-xs text-red-700 mt-1">{errors.applyingClass}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="dateOfBirth" className="block text-sm font-semibold text-slate-800 mb-1.5">
                        Date of Birth <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="dateOfBirth"
                        type="date"
                        value={form.dateOfBirth}
                        onChange={(e) => handleFieldChange('dateOfBirth', e.target.value)}
                        className="w-full px-4 py-3 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/15"
                      />
                      {errors.dateOfBirth && (
                        <p className="text-xs text-red-700 mt-1">{errors.dateOfBirth}</p>
                      )}
                    </div>

                    <div>
                      <span className="block text-sm font-semibold text-slate-800 mb-1.5">
                        Boy or Girl <span className="text-red-600">*</span>
                      </span>
                      <div className="grid grid-cols-2 gap-2.5 p-1 bg-slate-200/70 rounded-xl">
                        {(['Boy', 'Girl'] as const).map((g) => (
                          <button
                            key={g}
                            type="button"
                            onClick={() => handleFieldChange('gender', g)}
                            className={`py-2.5 px-4 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                              form.gender === g
                                ? 'bg-[#0F2557] text-white'
                                : 'text-slate-700 hover:bg-white/80'
                            }`}
                          >
                            {g}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 2: Parent Contact */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                    <h4 className="text-base font-bold text-[#0F2557]">
                      2. Parent Contact
                    </h4>
                    <span className="text-xs text-slate-500">3 quick fields</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="guardianName" className="block text-sm font-semibold text-slate-800 mb-1.5">
                        Father / Guardian Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="guardianName"
                        type="text"
                        value={form.guardianName}
                        onChange={(e) => handleFieldChange('guardianName', e.target.value)}
                        placeholder="e.g. Tariq Mehmood"
                        className="w-full px-4 py-3 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/15"
                      />
                      {errors.guardianName && (
                        <p className="text-xs text-red-700 mt-1">{errors.guardianName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-slate-800 mb-1.5">
                        Mobile / WhatsApp Number <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        placeholder="e.g. 0300 1234567"
                        className="w-full px-4 py-3 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/15 tabular-nums"
                      />
                      {errors.phone && <p className="text-xs text-red-700 mt-1">{errors.phone}</p>}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="address" className="block text-sm font-semibold text-slate-800 mb-1.5">
                        Home Area / Address in Faisalabad <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="address"
                        type="text"
                        value={form.address}
                        onChange={(e) => handleFieldChange('address', e.target.value)}
                        placeholder="e.g. Peoples Colony, Madina Town, or Samanabad, Faisalabad"
                        className="w-full px-4 py-3 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/15"
                      />
                      {errors.address && (
                        <p className="text-xs text-red-700 mt-1">{errors.address}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Collapsible Optional Fields */}
                <div className="border-t border-slate-200 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowOptional((prev) => !prev)}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#1D4ED8] hover:text-[#0F2557] cursor-pointer"
                  >
                    {showOptional ? (
                      <ChevronUp className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    )}
                    {showOptional
                      ? 'Hide Optional Details'
                      : 'Add Previous School, Email or Note (Optional)'}
                  </button>

                  {showOptional && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                      <div>
                        <label htmlFor="previousSchool" className="block text-sm font-medium text-slate-800 mb-1.5">
                          Previous School (if any)
                        </label>
                        <input
                          id="previousSchool"
                          type="text"
                          value={form.previousSchool}
                          onChange={(e) => handleFieldChange('previousSchool', e.target.value)}
                          placeholder="Optional"
                          className="w-full px-4 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/15"
                        />
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-slate-800 mb-1.5">
                          Email Address
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={form.email}
                          onChange={(e) => handleFieldChange('email', e.target.value)}
                          placeholder="Optional"
                          className="w-full px-4 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/15"
                        />
                        {errors.email && <p className="text-xs text-red-700 mt-1">{errors.email}</p>}
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor="notes" className="block text-sm font-medium text-slate-800 mb-1.5">
                          Note for School Office
                        </label>
                        <input
                          id="notes"
                          type="text"
                          value={form.notes}
                          onChange={(e) => handleFieldChange('notes', e.target.value)}
                          placeholder="e.g. Sibling already studying here"
                          className="w-full px-4 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/15"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Submit Bar */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-slate-600">
                    No fee payment is required online. You will get an instant slip to print.
                  </p>
                  <motion.button
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.99 }}
                    type="submit"
                    className="px-7 py-3.5 text-sm font-bold text-[#0F2557] bg-[#FACC15] hover:bg-[#EAB308] rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Generate Admission Slip
                  </motion.button>
                </div>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
