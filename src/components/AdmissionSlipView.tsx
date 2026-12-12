import React from 'react';
import { CheckCircle2, Download, Printer, RotateCcw } from 'lucide-react';
import { REQUIRED_DOCUMENTS, SCHOOL_INFO } from '../data/schoolData';
import { AdmissionApplication } from '../types/school';

interface AdmissionSlipViewProps {
  application: AdmissionApplication;
  onStartNew: () => void;
}

export const AdmissionSlipView: React.FC<AdmissionSlipViewProps> = ({
  application,
  onStartNew,
}) => {
  const handlePrint = () => {
    window.print();
  };

  const handleDownloadSummary = () => {
    const lines = [
      'BRIGHT FUTURE PUBLIC SCHOOL FAISALABAD',
      'ADMISSION APPLICATION SLIP',
      '========================================',
      `Reference ID     : ${application.referenceId}`,
      `Submitted On     : ${application.submittedAt}`,
      `Student Name     : ${application.studentName}`,
      `Gender           : ${application.gender}`,
      `Date of Birth    : ${application.dateOfBirth}`,
      `Applying Class   : ${application.applyingClass}`,
      `Previous School  : ${application.previousSchool || 'None / First Admission'}`,
      `Parent/Guardian  : ${application.guardianName}`,
      `Phone / WhatsApp : ${application.phone}`,
      `Email            : ${application.email || 'Not provided'}`,
      `Home Address     : ${application.address}`,
      '----------------------------------------',
      `Campus Address   : ${SCHOOL_INFO.address}`,
      `Visiting Hours   : ${SCHOOL_INFO.officeHours}`,
      `Contact Phone    : ${SCHOOL_INFO.phonePrimary}`,
      'Please bring this slip with copies of Birth Certificate/B-Form, 2 photos, and Parent CNIC.',
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `BFPS-Admission-Slip-${application.referenceId}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Confirmation Banner */}
      <div className="no-print bg-emerald-50 border border-emerald-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="text-base font-bold text-emerald-950">
              Admission Form Submitted Successfully
            </h3>
            <p className="text-sm text-emerald-800 mt-0.5">
              Your slip for <strong>{application.studentName}</strong> is ready. Please print or save this slip and visit the campus office between {SCHOOL_INFO.timings}.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#0F2557] bg-[#FACC15] hover:bg-[#EAB308] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            Print Admission Slip
          </button>
          <button
            type="button"
            onClick={handleDownloadSummary}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#0F2557] bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            Download Copy
          </button>
        </div>
      </div>

      {/* Printable Slip Sheet */}
      <div className="print-only-slip bg-white border border-slate-300 rounded-xl overflow-hidden">
        <div className="bg-[#0F2557] text-white px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-4 border-[#FACC15]">
          <div>
            <h3 className="font-serif text-xl font-bold text-white">
              {SCHOOL_INFO.name}
            </h3>
            <p className="text-xs text-slate-200 mt-0.5">
              {SCHOOL_INFO.address} · {SCHOOL_INFO.phonePrimary}
            </p>
          </div>
          <div className="sm:text-right">
            <div className="text-xs uppercase tracking-wider text-[#FACC15] font-semibold">
              Admission Application Slip
            </div>
            <div className="font-mono text-base font-semibold text-white tabular-nums mt-0.5">
              {application.referenceId}
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-sm">
            <div className="border-b border-slate-100 pb-2.5">
              <div className="text-xs text-slate-500">Student Full Name</div>
              <div className="font-semibold text-slate-900 mt-0.5">{application.studentName}</div>
            </div>
            <div className="border-b border-slate-100 pb-2.5">
              <div className="text-xs text-slate-500">Class Applying For</div>
              <div className="font-semibold text-[#0F2557] mt-0.5">{application.applyingClass}</div>
            </div>
            <div className="border-b border-slate-100 pb-2.5">
              <div className="text-xs text-slate-500">Father / Guardian Name</div>
              <div className="font-medium text-slate-900 mt-0.5">{application.guardianName}</div>
            </div>
            <div className="border-b border-slate-100 pb-2.5">
              <div className="text-xs text-slate-500">Parent Phone / WhatsApp</div>
              <div className="font-mono text-slate-900 tabular-nums mt-0.5">{application.phone}</div>
            </div>
            <div className="border-b border-slate-100 pb-2.5">
              <div className="text-xs text-slate-500">Date of Birth &amp; Gender</div>
              <div className="text-slate-900 tabular-nums mt-0.5">
                {application.dateOfBirth} · {application.gender}
              </div>
            </div>
            <div className="border-b border-slate-100 pb-2.5">
              <div className="text-xs text-slate-500">Previous School</div>
              <div className="text-slate-900 mt-0.5">
                {application.previousSchool || 'New Enrollment / Playgroup'}
              </div>
            </div>
            <div className="sm:col-span-2 border-b border-slate-100 pb-2.5">
              <div className="text-xs text-slate-500">Home Address (Faisalabad)</div>
              <div className="text-slate-900 mt-0.5">{application.address}</div>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-700">
            <div>
              <h4 className="font-semibold text-[#0F2557] text-sm mb-1.5">
                Next Step: Campus Visit &amp; Assessment
              </h4>
              <p className="leading-relaxed">
                Visit the Admissions Office during school hours (<strong>{SCHOOL_INFO.officeHours}</strong>) with your child and this slip for a brief readiness check and voucher issuance.
              </p>
              <p className="mt-2 font-mono text-slate-500 tabular-nums">
                Submitted: {application.submittedAt}
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-[#0F2557] text-sm mb-1.5">
                Please Bring These Documents
              </h4>
              <ul className="space-y-1 list-disc list-inside text-slate-600">
                {REQUIRED_DOCUMENTS.map((doc) => (
                  <li key={doc}>{doc}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="no-print flex items-center justify-between pt-2">
        <button
          type="button"
          onClick={onStartNew}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#0F2557] hover:underline cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          Apply for Another Student
        </button>
      </div>
    </div>
  );
};
