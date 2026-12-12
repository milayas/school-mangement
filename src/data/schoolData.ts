import {
  DailyScheduleSlot,
  GalleryPhoto,
  GradeWingInfo,
  ParentTestimonial,
  TeacherProfile,
} from '../types/school';

export const SCHOOL_INFO = {
  name: 'Bright Future Public School',
  shortName: 'Bright Future',
  city: 'Faisalabad',
  tagline: 'Playgroup to Class 10 · Caring Education in Faisalabad',
  established: '2012',
  boardAffiliation: 'BISE Faisalabad Aligned Curriculum',
  timings: '8:00 AM – 2:00 PM',
  days: 'Monday – Saturday',
  officeHours: 'Monday – Saturday, 8:00 AM – 2:00 PM',
  address: 'House 14-B, Street 4, Peoples Colony No. 1, Faisalabad, Punjab',
  landmark: 'Near Chenab Club & D-Ground Commercial Area, Faisalabad',
  phonePrimary: '+92 41 854 2190',
  phoneWhatsapp: '+92 300 865 4321',
  email: 'admissions@brightfuturefsd.edu.pk',
};

export const SCHOOL_IMAGES = {
  heroCampus: '/src/assets/images/hero_school_campus_1797098879271.jpg',
  principalPortrait: '/src/assets/images/principal_portrait_1797098878506.jpg',
  earlyYearsClassroom: '/src/assets/images/classroom_early_years_1797098877149.jpg',
  scienceComputerLab: '/src/assets/images/science_computer_lab_1797098877272.jpg',
  morningAssembly: '/src/assets/images/sports_morning_assembly_1797098878351.jpg',
  libraryReading: '/src/assets/images/school_library_reading_1797098879095.jpg',
  studentsClassroomStudy: '/src/assets/images/students_classroom_study_1797099292944.jpg',
  studentsScienceExperiment: '/src/assets/images/students_science_experiment_1797099292786.jpg',
  studentsPlaygroupArt: '/src/assets/images/students_playgroup_art_1797099292621.jpg',
  studentsAcademicPride: '/src/assets/images/students_academic_pride_1797099293112.jpg',
};

export const PRINCIPAL_MESSAGE = {
  name: 'Prof. Tariq Mahmood',
  title: 'Principal, Bright Future Public School Faisalabad',
  credentials: 'M.A. English, M.Ed. · 22 Years in School Leadership',
  quote:
    'Every child carries unique potential. Our responsibility is to nurture curiosity, respect, and steady academic confidence from Playgroup all the way to Class 10.',
  paragraphs: [
    'Dear Parents and Guardians,',
    'Welcome to Bright Future Public School Faisalabad. Choosing the right school for your child is one of the most meaningful decisions a family makes. Since 2012, our goal has been simple: to provide a safe, disciplined, and joyful learning environment where children are known by name and guided with personal care.',
    'From our cheerful Playgroup classrooms to our focused Matriculation science and computer sections, we balance strong English, Mathematics, Science, and Urdu foundations with Islamic values, moral character, and practical communication skills.',
    'Our campus operates from 8:00 AM to 2:00 PM, Monday through Saturday, with structured lessons, healthy break periods, and regular parent-teacher feedback. I warmly invite you to visit our campus during school hours, meet our teachers, and experience our classrooms firsthand.',
  ],
};

export const GRADE_WINGS: GradeWingInfo[] = [
  {
    id: 'early-years',
    title: 'Early Years Wing',
    grades: 'Playgroup, Nursery & Prep',
    ageRange: '3 – 5.5 Years',
    timings: '08:00 AM – 02:00 PM',
    earlyYearsNote: 'Gentle settling option until 12:30 PM for new Playgroup learners during Term 1.',
    admissionFee: 6000,
    monthlyFee: 4500,
    annualCharges: 4500,
    coreSubjects: ['Phonics & Reading', 'Number Sense', 'Urdu Qaida', 'Art & Motor Skills', 'Islamiat Stories'],
    summary:
      'Activity-based learning in bright, child-safe classrooms designed to build joyful reading, speaking, and social habits.',
  },
  {
    id: 'primary',
    title: 'Primary Section',
    grades: 'Class 1 to Class 5',
    ageRange: '6 – 10 Years',
    timings: '08:00 AM – 02:00 PM',
    admissionFee: 7500,
    monthlyFee: 5200,
    annualCharges: 5500,
    coreSubjects: ['English Language', 'Mathematics', 'General Science', 'Urdu', 'Islamiat & Social Studies', 'Computer Basics'],
    summary:
      'Strong conceptual grounding in English comprehension, mental arithmetic, handwriting, and structured science inquiry.',
  },
  {
    id: 'middle',
    title: 'Middle Section',
    grades: 'Class 6 to Class 8',
    ageRange: '11 – 13 Years',
    timings: '08:00 AM – 02:00 PM',
    admissionFee: 8500,
    monthlyFee: 6000,
    annualCharges: 6500,
    coreSubjects: ['English', 'Mathematics', 'Science (Physics, Chem, Bio)', 'Computer Science', 'Urdu & Islamiat', 'History & Geography'],
    summary:
      'Prepares students for high school rigor through weekly lab practicals, debate clubs, and regular monthly assessments.',
  },
  {
    id: 'matric',
    title: 'Matriculation Section',
    grades: 'Class 9 & Class 10',
    ageRange: '14 – 16 Years',
    timings: '08:00 AM – 02:00 PM',
    admissionFee: 10000,
    monthlyFee: 7200,
    annualCharges: 7500,
    coreSubjects: ['Physics', 'Chemistry', 'Biology / Computer Science', 'Mathematics', 'English', 'Urdu & Pak Studies'],
    summary:
      'Focused BISE Faisalabad board preparation with dedicated science & IT lab sessions, past-paper workshops, and parent progress reviews.',
  },
];

export const ALL_CLASS_OPTIONS: string[] = [
  'Playgroup',
  'Nursery',
  'Prep',
  'Class 1',
  'Class 2',
  'Class 3',
  'Class 4',
  'Class 5',
  'Class 6',
  'Class 7',
  'Class 8',
  'Class 9 (Science - Biology)',
  'Class 9 (Science - Computer)',
  'Class 10 (Science - Biology)',
  'Class 10 (Science - Computer)',
];

export const DAILY_BELL_SCHEDULE: DailyScheduleSlot[] = [
  {
    time: '08:00 AM – 08:20 AM',
    activity: 'Campus Arrival & Morning Assembly',
    detail: 'Recitation of the Holy Quran, National Anthem, daily moral thought, and uniform check in the main courtyard.',
  },
  {
    time: '08:20 AM – 10:40 AM',
    activity: 'Morning Academic Periods (1 to 4)',
    detail: 'Core focus blocks for English, Mathematics, Urdu, and foundational Science concepts while students are fresh.',
  },
  {
    time: '10:40 AM – 11:10 AM',
    activity: 'Mid-Morning Break & Supervised Lunch',
    detail: 'Thirty-minute rest period with clean drinking water stations, teacher supervision, and outdoor courtyard time.',
  },
  {
    time: '11:10 AM – 01:35 PM',
    activity: 'Afternoon Lessons, Labs & Library (5 to 7)',
    detail: 'Science practicals, Computer lab sessions, Islamiat, Social Studies, and guided reading hours.',
  },
  {
    time: '01:35 PM – 02:00 PM',
    activity: 'Homework Diary Review & Safe Dismissal',
    detail: 'Teachers verify homework diaries and supervise orderly parent pickup at the main school gate.',
  },
];

export const ADMISSION_STEPS = [
  {
    step: '01',
    title: 'Submit Online Form or Visit Office',
    description:
      'Complete the parent admission form on this page to generate your instant Admission Slip, or pick up a prospectus at the school office between 8:00 AM and 2:00 PM.',
  },
  {
    step: '02',
    title: 'Campus Visit & Friendly Student Assessment',
    description:
      'Bring your child with the printed Admission Slip for an informal readiness interaction (Playgroup–Prep) or short English & Math placement check (Classes 1–10).',
  },
  {
    step: '03',
    title: 'Document Verification',
    description:
      'Submit the required copies (birth certificate / B-Form, parent CNIC, photographs, and previous school certificate if transferring).',
  },
  {
    step: '04',
    title: 'Fee Voucher & Class Placement',
    description:
      'Collect the admission fee challan, confirm uniform and book list details, and receive your child’s class section and welcome orientation date.',
  },
];

export const REQUIRED_DOCUMENTS = [
  'Copy of Child’s Birth Certificate or NADRA B-Form',
  '2 Passport-Size Photographs of the Student',
  'Copy of Father’s or Guardian’s CNIC',
  'School Leaving Certificate & Last Report Card (for Classes 1 to 10 transfers)',
];

export const TEACHERS: TeacherProfile[] = [
  {
    id: 't1',
    name: 'Mrs. Sadia Kamran',
    role: 'Early Years Coordinator',
    wing: 'early-years',
    wingLabel: 'Early Years (Playgroup–Prep)',
    subjects: 'Phonics, Early Numeracy & Montessori Activities',
    qualification: 'M.A. Education · AMI Montessori Diploma',
    experienceYears: 11,
    bio: 'Leads the Playgroup, Nursery, and Prep classrooms with gentle routines that help young learners feel confident from day one.',
  },
  {
    id: 't2',
    name: 'Ms. Ayesha Siddiqui',
    role: 'Early Childhood Teacher',
    wing: 'early-years',
    wingLabel: 'Early Years (Playgroup–Prep)',
    subjects: 'English Reading, Urdu Qaida & Art',
    qualification: 'B.A., B.Ed. · Early Years Specialist',
    experienceYears: 7,
    bio: 'Uses storytelling, tactile blocks, and interactive charts to build cheerful speaking and writing habits.',
  },
  {
    id: 't3',
    name: 'Mrs. Farah Naureen',
    role: 'Senior Primary Lead',
    wing: 'primary',
    wingLabel: 'Primary (Classes 1–5)',
    subjects: 'English Language & Creative Writing',
    qualification: 'M.A. English Literature, B.Ed.',
    experienceYears: 13,
    bio: 'Focuses on clear English grammar, reading comprehension, and confident classroom speaking across Primary grades.',
  },
  {
    id: 't4',
    name: 'Mr. Bilal Rasheed',
    role: 'Primary Mathematics & Science Teacher',
    wing: 'primary',
    wingLabel: 'Primary (Classes 1–5)',
    subjects: 'Mathematics & General Science',
    qualification: 'B.Sc., B.Ed.',
    experienceYears: 9,
    bio: 'Makes foundational math and everyday science approachable through step-by-step practice and visual models.',
  },
  {
    id: 't5',
    name: 'Mr. Imran Raza',
    role: 'Head of Mathematics',
    wing: 'middle-matric',
    wingLabel: 'Middle & Matric (Classes 6–10)',
    subjects: 'Mathematics (Classes 7–10)',
    qualification: 'M.Sc. Mathematics, B.Ed.',
    experienceYears: 15,
    bio: 'Guides Middle and Matric students with clear concept drills, board exam problem solving, and weekly practice checks.',
  },
  {
    id: 't6',
    name: 'Mrs. Uzma Javed',
    role: 'Senior Urdu & Islamiat Teacher',
    wing: 'middle-matric',
    wingLabel: 'Middle & Matric (Classes 6–10)',
    subjects: 'Urdu, Islamiat & Pakistan Studies',
    qualification: 'M.A. Urdu, M.A. Islamiat, B.Ed.',
    experienceYears: 14,
    bio: 'Cultivates strong Urdu expression, neat board presentation, and respectful moral character across senior grades.',
  },
  {
    id: 't7',
    name: 'Ms. Hira Fatima',
    role: 'Science Lab & Biology Teacher',
    wing: 'science-it',
    wingLabel: 'Science & IT (Classes 6–10)',
    subjects: 'Biology & Chemistry',
    qualification: 'M.Phil. Botany, B.Ed.',
    experienceYears: 8,
    bio: 'Supervises practical laboratory work in microscopy and chemistry experiments for Middle and Matriculation classes.',
  },
  {
    id: 't8',
    name: 'Mr. Salman Akram',
    role: 'Physics & Computer Science Teacher',
    wing: 'science-it',
    wingLabel: 'Science & IT (Classes 6–10)',
    subjects: 'Physics & Computer Science',
    qualification: 'BS Computer Science, B.Ed.',
    experienceYears: 10,
    bio: 'Leads hands-on computer programming lessons, digital literacy, and Physics numericals for Class 9 and Class 10.',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g7',
    title: 'Active Classroom Learning (Primary Wing)',
    caption: 'Primary students raising hands during an interactive English and Mathematics lesson.',
    category: 'classrooms',
    categoryLabel: 'Classrooms & Labs',
    imageUrl: SCHOOL_IMAGES.studentsClassroomStudy,
    aspect: 'landscape',
  },
  {
    id: 'g8',
    title: 'Playgroup Creative Art & Shapes',
    caption: 'Young learners painting and exploring colorful wooden shapes in our sunlit Early Years room.',
    category: 'early-years',
    categoryLabel: 'Early Years',
    imageUrl: SCHOOL_IMAGES.studentsPlaygroupArt,
    aspect: 'landscape',
  },
  {
    id: 'g9',
    title: 'Hands-On Science Discovery',
    caption: 'Middle school students testing solutions and exploring geography models together.',
    category: 'classrooms',
    categoryLabel: 'Classrooms & Labs',
    imageUrl: SCHOOL_IMAGES.studentsScienceExperiment,
    aspect: 'landscape',
  },
  {
    id: 'g10',
    title: 'High School Achievers & Blazers',
    caption: 'Matriculation students celebrating academic honor awards in the main school courtyard.',
    category: 'events',
    categoryLabel: 'Campus & Events',
    imageUrl: SCHOOL_IMAGES.studentsAcademicPride,
    aspect: 'landscape',
  },
  {
    id: 'g1',
    title: 'Main Campus Courtyard & Morning Arrival',
    caption: 'Students arriving neatly dressed in navy and gold uniforms before the 8:00 AM morning bell.',
    category: 'events',
    categoryLabel: 'Campus & Events',
    imageUrl: SCHOOL_IMAGES.heroCampus,
    aspect: 'landscape',
  },
  {
    id: 'g2',
    title: 'Playgroup & Nursery Learning Corner',
    caption: 'Guided wooden block play, phonics charts, and personal teacher attention in our Early Years wing.',
    category: 'early-years',
    categoryLabel: 'Early Years',
    imageUrl: SCHOOL_IMAGES.earlyYearsClassroom,
    aspect: 'landscape',
  },
  {
    id: 'g3',
    title: 'Biology & Computer Science Lab',
    caption: 'Class 9 and Class 10 students completing practical lab observations and IT assignments.',
    category: 'classrooms',
    categoryLabel: 'Classrooms & Labs',
    imageUrl: SCHOOL_IMAGES.scienceComputerLab,
    aspect: 'landscape',
  },
  {
    id: 'g4',
    title: 'Morning Assembly & Physical Warm-Up',
    caption: 'Daily 8:00 AM assembly fostering punctuality, discipline, and healthy school spirit.',
    category: 'events',
    categoryLabel: 'Campus & Events',
    imageUrl: SCHOOL_IMAGES.morningAssembly,
    aspect: 'landscape',
  },
  {
    id: 'g5',
    title: 'Quiet School Library & Study Hall',
    caption: 'Middle school students exploring English and Urdu literature during scheduled library periods.',
    category: 'classrooms',
    categoryLabel: 'Classrooms & Labs',
    imageUrl: SCHOOL_IMAGES.libraryReading,
    aspect: 'landscape',
  },
  {
    id: 'g6',
    title: 'Principal Office & Parent Consultation',
    caption: 'Open-door parent guidance with Principal Prof. Tariq Mahmood during 8:00 AM – 2:00 PM school hours.',
    category: 'events',
    categoryLabel: 'Campus & Events',
    imageUrl: SCHOOL_IMAGES.principalPortrait,
    aspect: 'portrait',
  },
];

export const PARENT_TESTIMONIALS: ParentTestimonial[] = [
  {
    id: 'p1',
    parentName: 'Mrs. Nadia Farooq',
    relation: 'Mother of Zainab (Class 3) & Hamza (Playgroup)',
    quote:
      'Hamza settled into Playgroup within his first week because the teachers are so patient. The 8:00 AM to 2:00 PM schedule works smoothly for our family routine.',
  },
  {
    id: 'p2',
    parentName: 'Mr. Kashif Mehmood',
    relation: 'Father of Bilal (Class 9, Science)',
    quote:
      'Monthly progress updates and regular science lab practicals helped my son build genuine confidence ahead of his Faisalabad Board exams.',
  },
  {
    id: 'p3',
    parentName: 'Dr. Shumaila Tariq',
    relation: 'Mother of Ayesha (Class 6)',
    quote:
      'What stands out most at Bright Future is cleanliness, respectful discipline, and how approachable the Principal and teachers are whenever parents have a question.',
  },
];
