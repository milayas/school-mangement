import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';
import { ContactInquiry } from '../types/school';

interface ContactFormState {
  parentName: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_CONTACT: ContactFormState = {
  parentName: '',
  phone: '',
  email: '',
  subject: 'Admission & Fee Inquiry',
  message: '',
};

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState<ContactFormState>(INITIAL_CONTACT);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>({});
  const [submitted, setSubmitted] = useState<ContactInquiry | null>(null);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof ContactFormState, string>> = {};
    if (!form.parentName.trim()) {
      nextErrors.parentName = 'Please enter your name.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address or leave blank.';
    }
    if (!form.message.trim() || form.message.trim().length < 8) {
      nextErrors.message = 'Please write a short message so our office can help you.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitted({
      referenceId: `INQ-${Math.floor(1000 + Math.random() * 9000)}`,
      submittedAt: new Date().toLocaleString('en-PK'),
      parentName: form.parentName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      subject: form.subject,
      message: form.message.trim(),
    });
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-[#091738] via-[#0F2557] to-[#173473] text-white border-b-4 border-[#FACC15]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#FACC15]">
            Parent Support &amp; Campus Directions
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white mt-2">
            Contact <span className="text-[#FACC15]">Bright Future School</span>
          </h1>
          <p className="text-base text-slate-200 mt-3 max-w-2xl leading-relaxed">
            Our school office is open Monday to Saturday from 8:00 AM to 2:00 PM. Call, send a message, or visit our Peoples Colony campus in Faisalabad.
          </p>
        </div>
      </section>

      {/* Contact Details + Inquiry Form */}
      <section className="py-12 sm:py-16 bg-[#F8FAFC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Details & Custom Campus Map Diagram */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <h2 className="text-2xl font-bold text-[#0F2557]">
                Campus Office <span className="text-[#D97706]">Details</span>
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#1D4ED8] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-slate-900">School &amp; Office Timings</div>
                    <div className="text-slate-600 tabular-nums mt-0.5">
                      Monday – Saturday: 8:00 AM – 2:00 PM
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      Friday Dismissal: 12:30 PM
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#1D4ED8] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-slate-900">Campus Address</div>
                    <div className="text-slate-600 mt-0.5">{SCHOOL_INFO.address}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{SCHOOL_INFO.landmark}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#1D4ED8] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-slate-900">Phone &amp; WhatsApp</div>
                    <div className="text-slate-600 tabular-nums mt-0.5">
                      Office: {SCHOOL_INFO.phonePrimary}
                    </div>
                    <div className="text-slate-600 tabular-nums">
                      WhatsApp: {SCHOOL_INFO.phoneWhatsapp}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#1D4ED8] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-slate-900">Email</div>
                    <div className="text-slate-600 mt-0.5">{SCHOOL_INFO.email}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Custom Campus Directions Map Graphic */}
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <h3 className="text-sm font-bold text-[#0F2557] mb-3">
                Faisalabad Campus Landmark Guide
              </h3>
              <svg
                viewBox="0 0 400 220"
                className="w-full h-auto rounded-lg border border-slate-200 bg-[#F8FAFC]"
                role="img"
                aria-label="Simplified neighborhood map showing Bright Future Public School on Street 4 in Peoples Colony No. 1, Faisalabad near D-Ground and Chenab Club Road"
              >
                <rect width="400" height="220" fill="#F1F5F9" />
                <line x1="0" y1="60" x2="400" y2="60" stroke="#CBD5E1" strokeWidth="14" />
                <line x1="0" y1="155" x2="400" y2="155" stroke="#CBD5E1" strokeWidth="12" />
                <line x1="120" y1="0" x2="120" y2="220" stroke="#CBD5E1" strokeWidth="12" />
                <line x1="295" y1="0" x2="295" y2="220" stroke="#E2E8F0" strokeWidth="10" />

                <text x="16" y="64" fill="#475569" fontSize="10" fontWeight="600">
                  CHENAB CLUB / CANAL EXPRESSWAY LINK
                </text>
                <text x="16" y="159" fill="#475569" fontSize="10" fontWeight="600">
                  D-GROUND COMMERCIAL ROAD
                </text>
                <text x="128" y="205" fill="#475569" fontSize="10" fontWeight="600">
                  STREET 4 · PEOPLES COLONY NO. 1
                </text>

                <rect x="28" y="172" width="76" height="30" rx="6" fill="#FFFFFF" stroke="#94A3B8" />
                <text x="66" y="191" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="600">
                  D-Ground Park
                </text>

                <rect x="148" y="84" width="132" height="50" rx="8" fill="#0F2557" />
                <circle cx="166" cy="109" r="7" fill="#FACC15" />
                <text x="180" y="106" fill="#FFFFFF" fontSize="10.5" fontWeight="700">
                  Bright Future School
                </text>
                <text x="180" y="121" fill="#FACC15" fontSize="9.5" fontWeight="600">
                  House 14-B, Street 4
                </text>
              </svg>
              <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                Two minutes from D-Ground Commercial Area with easy drop-off lane access along Street 4.
              </p>
            </div>
          </div>

          {/* Right Column: Parent Inquiry Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
                className="bg-white border border-emerald-200 rounded-xl p-6 sm:p-8 space-y-4"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h2 className="text-xl font-bold text-emerald-950">
                      Inquiry Sent Successfully
                    </h2>
                    <p className="text-sm text-emerald-800 mt-1">
                      Thank you, <strong>{submitted.parentName}</strong>. Your message regarding{' '}
                      <strong>{submitted.subject}</strong> has been recorded under reference{' '}
                      <span className="font-mono font-semibold tabular-nums">{submitted.referenceId}</span>.
                    </p>
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-sm text-slate-700 space-y-1.5">
                  <div>
                    <strong className="text-slate-900">Contact Number:</strong>{' '}
                    <span className="tabular-nums">{submitted.phone}</span>
                  </div>
                  <div>
                    <strong className="text-slate-900">Message Summary:</strong> {submitted.message}
                  </div>
                  <div className="text-xs text-slate-500 pt-1">
                    Our office staff responds during school hours ({SCHOOL_INFO.officeHours}).
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(null);
                    setForm(INITIAL_CONTACT);
                    setErrors({});
                  }}
                  className="px-5 py-2.5 text-sm font-semibold text-[#0F2557] bg-[#FACC15] hover:bg-[#EAB308] rounded-lg transition-colors cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5 shadow-xs"
              >
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2557]">
                    Send a Message <span className="text-[#D97706]">to Our Office</span>
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Ask about Playgroup to Class 10 seats, fee discounts, uniform guidelines, or arrange a campus tour.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contactName" className="block text-sm font-semibold text-slate-800 mb-1.5">
                      Parent / Guardian Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contactName"
                      type="text"
                      value={form.parentName}
                      onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/15"
                    />
                    {errors.parentName && (
                      <p className="text-xs text-red-700 mt-1">{errors.parentName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contactPhone" className="block text-sm font-semibold text-slate-800 mb-1.5">
                      Phone / WhatsApp <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contactPhone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="0300 1234567"
                      className="w-full px-4 py-3 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/15 tabular-nums"
                    />
                    {errors.phone && <p className="text-xs text-red-700 mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label htmlFor="contactEmail" className="block text-sm font-semibold text-slate-800 mb-1.5">
                      Email (Optional)
                    </label>
                    <input
                      id="contactEmail"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="parent@example.com"
                      className="w-full px-4 py-3 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/15"
                    />
                    {errors.email && <p className="text-xs text-red-700 mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="contactSubject" className="block text-sm font-semibold text-slate-800 mb-1.5">
                      Topic
                    </label>
                    <select
                      id="contactSubject"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full px-4 py-3 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/15"
                    >
                      <option value="Admission & Fee Inquiry">Admission &amp; Fee Inquiry</option>
                      <option value="Campus Visit Request (8 AM - 2 PM)">Campus Visit Request (8 AM – 2 PM)</option>
                      <option value="Parent-Teacher Meeting">Parent-Teacher Meeting</option>
                      <option value="General Question">General Question</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="contactMessage" className="block text-sm font-semibold text-slate-800 mb-1.5">
                      Your Message <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="contactMessage"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Please write your question or preferred time to visit..."
                      className="w-full px-4 py-3 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/15"
                    />
                    {errors.message && (
                      <p className="text-xs text-red-700 mt-1">{errors.message}</p>
                    )}
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="text-xs text-slate-500">
                    School Hours: {SCHOOL_INFO.officeHours}
                  </span>
                  <motion.button
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.99 }}
                    type="submit"
                    className="px-6 py-3 text-sm font-bold text-[#0F2557] bg-[#FACC15] hover:bg-[#EAB308] rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Send Message
                  </motion.button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
