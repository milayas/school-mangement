import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { SchoolImage } from '../components/SchoolMedia';
import { GALLERY_PHOTOS } from '../data/schoolData';
import { GalleryCategory } from '../types/school';

const GALLERY_TABS: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Photos' },
  { id: 'early-years', label: 'Early Years' },
  { id: 'classrooms', label: 'Classrooms & Labs' },
  { id: 'events', label: 'Campus & Events' },
];

export const GalleryPage: React.FC = () => {
  const [category, setCategory] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos =
    category === 'all'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((item) => item.category === category);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, visiblePhotos.length]);

  const activePhoto =
    lightboxIndex !== null && visiblePhotos[lightboxIndex]
      ? visiblePhotos[lightboxIndex]
      : null;

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-[#091738] via-[#0F2557] to-[#173473] text-white border-b-4 border-[#FACC15]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#FACC15]">
            Inside Our Faisalabad Campus
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white mt-2">
            School Life &amp; <span className="text-[#FACC15]">Student Gallery</span>
          </h1>
          <p className="text-base text-slate-200 mt-3 max-w-2xl leading-relaxed">
            Explore real moments across our Playgroup rooms, sunlit Primary classes, Science &amp; IT labs, school library, and courtyard assemblies. Click any photograph to view it larger.
          </p>
        </div>
      </section>

      {/* Category Filter & Grid */}
      <section className="py-12 sm:py-16 bg-[#F8FAFC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-white rounded-lg border border-slate-200"
              role="tablist"
              aria-label="Filter gallery photos by category"
            >
              {GALLERY_TABS.map((tab) => {
                const active = category === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setCategory(tab.id);
                      setLightboxIndex(null);
                    }}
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
              {visiblePhotos.length} {visiblePhotos.length === 1 ? 'photograph' : 'photographs'}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visiblePhotos.map((photo, idx) => (
              <motion.figure
                key={photo.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.04 }}
                whileHover={{ y: -4 }}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2557] cursor-pointer"
                  aria-label={`View larger photo: ${photo.title}`}
                >
                  <SchoolImage
                    src={photo.imageUrl}
                    alt={photo.caption}
                    title={photo.title}
                    className="aspect-[4/3]"
                    imgClassName="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </button>
                <figcaption className="p-4 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <div className="text-xs text-slate-500">
                      Fig. {String(idx + 1).padStart(2, '0')} · {photo.categoryLabel}
                    </div>
                    <h2 className="text-base font-bold text-[#0F2557] mt-1">{photo.title}</h2>
                    <p className="text-xs text-slate-600 leading-relaxed mt-1">{photo.caption}</p>
                  </div>
                </figcaption>
              </motion.figure>
            ))}
          </div>

          {/* Curated Campus Highlights */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#0F2557] text-white rounded-xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#FACC15]">
                  Annual Campus Traditions
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-2">
                  Science Exhibition &amp; <span className="text-[#FACC15]">Sports Day</span>
                </h2>
                <p className="text-sm text-slate-200 mt-2 leading-relaxed">
                  Every winter term, students from Playgroup to Class 10 participate in science model showcases, Urdu &amp; English speech competitions, and team athletics in the school courtyard.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-white/15 text-xs text-slate-300">
                Held during regular school hours (8:00 AM – 2:00 PM) with parents invited.
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                  Campus Visits Welcome
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2557] mt-2">
                  Tour Our Classrooms <span className="text-[#D97706]">Before Enrolling</span>
                </h2>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  Parents are welcome to walk through our Playgroup wing, Primary rooms, and Matric laboratories any Monday to Saturday between 8:00 AM and 2:00 PM.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-200 text-xs text-slate-500">
                Peoples Colony No. 1, Faisalabad · Guided by the Admissions Coordinator
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accessible Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
        >
          <div className="relative max-w-4xl w-full bg-white rounded-xl overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-white">
              <div>
                <h3 className="text-sm sm:text-base font-bold text-[#0F2557]">
                  {activePhoto.title}
                </h3>
                <p className="text-xs text-slate-500">{activePhoto.categoryLabel}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
                aria-label="Close photo view"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-slate-900 flex items-center justify-center max-h-[70vh] overflow-hidden">
              <SchoolImage
                src={activePhoto.imageUrl}
                alt={activePhoto.caption}
                title={activePhoto.title}
                className="w-full max-h-[70vh]"
                imgClassName="w-full h-full max-h-[70vh] object-contain"
              />
            </div>

            <div className="px-5 py-4 bg-white border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-slate-700">{activePhoto.caption}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length
                    )
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length)
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};
