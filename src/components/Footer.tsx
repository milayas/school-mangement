import React from 'react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';
import { PageId } from '../types/school';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="no-print bg-[#091738] text-slate-200 border-t border-[#173473]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          <div className="md:col-span-5 space-y-3">
            <h2 className="font-serif text-xl font-bold text-white">
              {SCHOOL_INFO.name}
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              Providing caring, disciplined, and affordable English-medium education from Playgroup to Class 10 in Faisalabad since {SCHOOL_INFO.established}.
            </p>
            <p className="text-xs text-[#FACC15] font-medium pt-1">
              {SCHOOL_INFO.boardAffiliation}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Quick Pages</h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate(PageId.Home)}
                  className="hover:text-[#FACC15] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate(PageId.About)}
                  className="hover:text-[#FACC15] transition-colors cursor-pointer"
                >
                  About School &amp; Principal
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate(PageId.Admissions)}
                  className="hover:text-[#FACC15] transition-colors cursor-pointer"
                >
                  Admissions &amp; Fee Structure
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate(PageId.Teachers)}
                  className="hover:text-[#FACC15] transition-colors cursor-pointer"
                >
                  Our Teachers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate(PageId.Gallery)}
                  className="hover:text-[#FACC15] transition-colors cursor-pointer"
                >
                  Photo Gallery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate(PageId.Contact)}
                  className="hover:text-[#FACC15] transition-colors cursor-pointer"
                >
                  Contact &amp; Directions
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-sm font-semibold text-white">Campus &amp; School Hours</h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#FACC15] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="text-white font-medium">School Timings:</strong> {SCHOOL_INFO.officeHours}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FACC15] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{SCHOOL_INFO.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#FACC15] shrink-0 mt-0.5" aria-hidden="true" />
                <span className="tabular-nums">
                  {SCHOOL_INFO.phonePrimary} · WhatsApp: {SCHOOL_INFO.phoneWhatsapp}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#FACC15] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{SCHOOL_INFO.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} {SCHOOL_INFO.name}, Faisalabad. All rights reserved.
          </p>
          <p>Playgroup to 10th Class · Office Open 8:00 AM – 2:00 PM</p>
        </div>
      </div>
    </footer>
  );
};
