export enum PageId {
  Home = 'home',
  About = 'about',
  Admissions = 'admissions',
  Teachers = 'teachers',
  Gallery = 'gallery',
  Contact = 'contact',
}

export type WingFilterId = 'all' | 'early-years' | 'primary' | 'middle' | 'matric';

export type FacultyWing = 'all' | 'early-years' | 'primary' | 'middle-matric' | 'science-it';

export type GalleryCategory = 'all' | 'classrooms' | 'events' | 'early-years';

export interface GradeWingInfo {
  id: Exclude<WingFilterId, 'all'>;
  title: string;
  grades: string;
  ageRange: string;
  timings: string;
  earlyYearsNote?: string;
  admissionFee: number;
  monthlyFee: number;
  annualCharges: number;
  coreSubjects: string[];
  summary: string;
}

export interface DailyScheduleSlot {
  time: string;
  activity: string;
  detail: string;
}

export interface TeacherProfile {
  id: string;
  name: string;
  role: string;
  wing: Exclude<FacultyWing, 'all'>;
  wingLabel: string;
  subjects: string;
  qualification: string;
  experienceYears: number;
  bio: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  imageUrl: string;
  aspect: 'landscape' | 'portrait';
}

export interface ParentTestimonial {
  id: string;
  parentName: string;
  relation: string;
  quote: string;
}

export interface AdmissionApplication {
  referenceId: string;
  submittedAt: string;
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

export interface ContactInquiry {
  referenceId: string;
  submittedAt: string;
  parentName: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}
