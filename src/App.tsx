import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { TopNoticeBar } from './components/TopNoticeBar';
import { AboutPage } from './pages/AboutPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { TeachersPage } from './pages/TeachersPage';
import { AdmissionApplication, PageId } from './types/school';

const SLIP_STORAGE_KEY = 'bfps_latest_admission_slip_v1';

const VALID_PAGES = new Set<string>(Object.values(PageId));

function readPageFromHash(): PageId {
  if (typeof window === 'undefined') return PageId.Home;
  const rawHash = window.location.hash.replace('#', '').trim().toLowerCase();
  if (VALID_PAGES.has(rawHash)) {
    return rawHash as PageId;
  }
  return PageId.Home;
}

function loadSavedSlip(): AdmissionApplication | null {
  try {
    const raw = window.localStorage.getItem(SLIP_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AdmissionApplication;
    if (parsed && typeof parsed.referenceId === 'string' && typeof parsed.studentName === 'string') {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => readPageFromHash());
  const [preselectedClass, setPreselectedClass] = useState<string | undefined>(undefined);
  const [savedSlip, setSavedSlip] = useState<AdmissionApplication | null>(() => loadSavedSlip());

  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(readPageFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleApplyForClass = (defaultClass: string) => {
    setPreselectedClass(defaultClass);
    setActivePage(PageId.Admissions);
    if (window.location.hash !== `#${PageId.Admissions}`) {
      window.history.pushState(null, '', `#${PageId.Admissions}`);
    }
  };

  const handleSaveSlip = (application: AdmissionApplication) => {
    setSavedSlip(application);
    try {
      window.localStorage.setItem(SLIP_STORAGE_KEY, JSON.stringify(application));
    } catch {
      // Ignore storage quota errors gracefully
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
        <TopNoticeBar onNavigate={handleNavigate} />
        <Header activePage={activePage} onNavigate={handleNavigate} />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              {activePage === PageId.Home && (
                <HomePage onNavigate={handleNavigate} onApplyForClass={handleApplyForClass} />
              )}
              {activePage === PageId.About && <AboutPage onNavigate={handleNavigate} />}
              {activePage === PageId.Admissions && (
                <AdmissionsPage
                  preselectedClass={preselectedClass}
                  savedSlip={savedSlip}
                  onSaveSlip={handleSaveSlip}
                />
              )}
              {activePage === PageId.Teachers && <TeachersPage onNavigate={handleNavigate} />}
              {activePage === PageId.Gallery && <GalleryPage />}
              {activePage === PageId.Contact && <ContactPage />}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}
