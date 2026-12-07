import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { CLINIC_ASSETS, CLINIC_INFO } from '../types/clinic';

interface GalleryItem {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  alt: string;
  objectPosition?: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    src: CLINIC_ASSETS.galleryRemedyPrep,
    title: 'Precision Globule Dispensing',
    subtitle: 'Individualized constitutional remedies prepared cleanly for each patient.',
    alt: 'Gentle homeopathic dispensing of pure white globules into a glass remedy vial',
  },
  {
    id: 'gal-2',
    src: CLINIC_ASSETS.galleryClinicReception,
    title: 'Calm Waiting Sanctuary',
    subtitle: 'Sunlit oak and serene teal interiors welcoming patients in Amravati.',
    alt: 'Modern sunlit homeopathic clinic reception and serene waiting lounge',
  },
  {
    id: 'gal-3',
    src: CLINIC_ASSETS.galleryCounsellingSpace,
    title: 'Private Counselling Corner',
    subtitle: 'A quiet, confidential space dedicated to unhurried personal counselling.',
    alt: 'Calm private counselling corner with linen armchairs and herbal tea',
  },
  {
    id: 'gal-4',
    src: CLINIC_ASSETS.galleryBotanicalHerbarium,
    title: 'Botanical Apothecary Origins',
    subtitle: 'Calendula, chamomile, lavender, and classical mother tincture preparations.',
    alt: 'Fresh calendula, chamomile, and lavender botanicals beside amber tincture bottles',
  },
  {
    id: 'gal-5',
    src: CLINIC_ASSETS.heroInsetCircle,
    title: 'Natural Remedy Palette',
    subtitle: 'Gentle plant- and mineral-derived dilutions curated for holistic recovery.',
    alt: 'Overhead flat-lay of homeopathic globules, herbs, and amber dropper vials',
  },
  {
    id: 'gal-6',
    src: CLINIC_ASSETS.aboutConsultation,
    title: 'Constitutional Case Desk',
    subtitle: 'Where physical modalities and emotional patterns are mapped with care.',
    alt: 'Sunlit consultation desk with open case notebook and homeopathic vials',
  },
  {
    id: 'gal-7',
    src: CLINIC_ASSETS.heroBgTexture,
    title: 'Classical Apothecary Library',
    subtitle: 'Neatly cataloged amber glass remedies ready for acute and chronic care.',
    alt: 'Modern wooden apothecary shelves lined with amber homeopathic bottles',
  },
];

export default function ClinicGallery() {
  const prefersReducedMotion = useReducedMotion();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxIdx === null) return;
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : prev === 0
            ? GALLERY_ITEMS.length - 1
            : prev - 1
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx]);

  const activePhoto = lightboxIdx !== null ? GALLERY_ITEMS[lightboxIdx] : null;

  return (
    <section id="gallery" className="w-full py-14 sm:py-18 lg:py-22 bg-white overflow-hidden">
      <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-4 sm:px-8 md:px-0">
        {/* Editorial Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 mb-10 sm:mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#D4261C] mb-2">
              Inside {CLINIC_INFO.brandName}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] [text-wrap:balance]">
              Glimpses of Our Healing Space &amp; Apothecary
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            A calm, sunlit clinical atmosphere designed to put patients at ease from the moment they
            arrive. Tap any photograph to inspect full screen.
          </p>
        </div>

        {/* ================================================================= */}
        {/* MOBILE SCULPTURAL ASYMMETRIC MOSAIC (< md)                        */}
        {/* Preserves the exact arches, circle vignette & staggered rhythm    */}
        {/* ================================================================= */}
        <div className="md:hidden space-y-3">
          {/* Top Mosaic Row: Tall Left Arch + Right Panoramic + Circle & Desk Split */}
          <div className="grid grid-cols-12 gap-3 items-stretch">
            {/* Left Tall Arch Portrait */}
            <button
              type="button"
              onClick={() => setLightboxIdx(0)}
              className="col-span-5 group relative min-h-[248px] sm:min-h-[300px] rounded-t-[72px] rounded-b-[20px] overflow-hidden bg-[#EDF7FA] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1587A8]"
            >
              <img
                src={GALLERY_ITEMS[0].src}
                alt={GALLERY_ITEMS[0].alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B3F52]/85 via-[#0B3F52]/15 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <p className="font-display text-xs sm:text-sm font-bold leading-snug">
                  {GALLERY_ITEMS[0].title}
                </p>
              </div>
            </button>

            {/* Right Stacked Panoramic + Circle/Desk Sub-Row */}
            <div className="col-span-7 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => setLightboxIdx(1)}
                className="group relative w-full h-[120px] sm:h-[146px] rounded-[20px] overflow-hidden bg-[#EDF7FA] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1587A8]"
              >
                <img
                  src={GALLERY_ITEMS[1].src}
                  alt={GALLERY_ITEMS[1].alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B3F52]/80 via-transparent to-transparent" />
                <div className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between gap-2 text-white">
                  <p className="font-display text-xs sm:text-sm font-bold leading-snug">
                    {GALLERY_ITEMS[1].title}
                  </p>
                  <Expand className="w-3.5 h-3.5 shrink-0 opacity-85" />
                </div>
              </button>

              <div className="grid grid-cols-12 gap-2.5 items-center flex-1">
                <div className="col-span-5 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(4)}
                    aria-label={GALLERY_ITEMS[4].title}
                    className="group relative w-full aspect-square max-w-[116px] rounded-full border-[4px] border-[#D3ECF5] overflow-hidden bg-[#0B3F52] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1587A8]"
                  >
                    <img
                      src={GALLERY_ITEMS[4].src}
                      alt={GALLERY_ITEMS[4].alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxIdx(5)}
                  className="col-span-7 group relative w-full h-[114px] sm:h-[140px] rounded-[18px] overflow-hidden bg-[#EDF7FA] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1587A8]"
                >
                  <img
                    src={GALLERY_ITEMS[5].src}
                    alt={GALLERY_ITEMS[5].alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B3F52]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 text-white">
                    <p className="font-display text-[11px] sm:text-xs font-bold leading-tight">
                      {GALLERY_ITEMS[5].title}
                    </p>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Mosaic Row: Counseling + Blush Strip on Left, Botanical + Bottom Arch on Right */}
          <div className="grid grid-cols-12 gap-3 items-stretch">
            <div className="col-span-7 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => setLightboxIdx(2)}
                className="group relative w-full h-[146px] sm:h-[176px] rounded-[20px] overflow-hidden bg-[#FDF2F2] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1587A8]"
              >
                <img
                  src={GALLERY_ITEMS[2].src}
                  alt={GALLERY_ITEMS[2].alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B3F52]/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 text-white">
                  <p className="font-display text-xs sm:text-sm font-bold leading-snug">
                    {GALLERY_ITEMS[2].title}
                  </p>
                  <Expand className="w-3.5 h-3.5 shrink-0 opacity-85" />
                </div>
              </button>

              <div className="rounded-[18px] bg-[#FDF2F2] px-3.5 py-3.5 flex items-center justify-between gap-2.5 flex-1">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-[#D4261C]">
                    Amravati Clinic Sanctuary
                  </p>
                  <p className="text-xs text-[#0B3F52] font-medium mt-0.5 leading-snug">
                    Clean, calm interiors designed for unhurried family consultations.
                  </p>
                </div>
                <span className="font-mono text-[11px] text-[#D4261C] font-semibold tabular-nums shrink-0">
                  07
                </span>
              </div>
            </div>

            <div className="col-span-5 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => setLightboxIdx(3)}
                className="group relative w-full h-[114px] sm:h-[136px] rounded-[20px] overflow-hidden bg-[#EEF8F1] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1587A8]"
              >
                <img
                  src={GALLERY_ITEMS[3].src}
                  alt={GALLERY_ITEMS[3].alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B3F52]/80 via-transparent to-transparent" />
                <div className="absolute bottom-2.5 left-2.5 right-2.5 text-white">
                  <p className="font-display text-[11px] sm:text-xs font-bold leading-tight">
                    {GALLERY_ITEMS[3].title}
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setLightboxIdx(6)}
                className="group relative w-full h-[126px] sm:h-[150px] rounded-b-[64px] rounded-t-[20px] overflow-hidden bg-[#EDF7FA] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1587A8]"
              >
                <img
                  src={GALLERY_ITEMS[6].src}
                  alt={GALLERY_ITEMS[6].alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B3F52]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-3 right-3 text-center text-white">
                  <p className="font-display text-[11px] sm:text-xs font-bold leading-tight">
                    {GALLERY_ITEMS[6].title}
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* TABLET & DESKTOP SCULPTURAL ASYMMETRIC GALLERY (md+)              */}
        {/* ================================================================= */}
        <div className="hidden md:grid md:grid-cols-12 gap-5 lg:gap-7 items-start">
          {/* Column Group A (Left — Tall Arch Portrait + Staggered Counseling Corner) */}
          <div className="md:col-span-4 flex flex-col gap-6">
            <button
              type="button"
              onClick={() => setLightboxIdx(0)}
              className="group relative w-full h-[420px] lg:h-[520px] rounded-t-[110px] rounded-b-[28px] overflow-hidden bg-[#EDF7FA] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1587A8]"
            >
              <img
                src={GALLERY_ITEMS[0].src}
                alt={GALLERY_ITEMS[0].alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B3F52]/80 via-transparent to-transparent opacity-85 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-3 text-white">
                <div>
                  <p className="font-display text-base font-bold">{GALLERY_ITEMS[0].title}</p>
                  <p className="text-xs text-[#D5EEF5] mt-0.5">{GALLERY_ITEMS[0].subtitle}</p>
                </div>
                <Expand className="w-4 h-4 shrink-0 opacity-80" />
              </div>
            </button>

            <button
              type="button"
              onClick={() => setLightboxIdx(2)}
              className="group relative w-full h-[250px] lg:h-[270px] rounded-[28px] overflow-hidden bg-[#FDF2F2] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1587A8]"
            >
              <img
                src={GALLERY_ITEMS[2].src}
                alt={GALLERY_ITEMS[2].alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B3F52]/75 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                <p className="font-display text-sm font-bold">{GALLERY_ITEMS[2].title}</p>
                <Expand className="w-4 h-4 shrink-0 opacity-80" />
              </div>
            </button>
          </div>

          {/* Column Group B (Center — Wide Panoramic Top + Circular Vignette & Consultation Desk) */}
          <div className="md:col-span-5 flex flex-col gap-6 md:mt-10">
            <button
              type="button"
              onClick={() => setLightboxIdx(1)}
              className="group relative w-full h-[280px] lg:h-[310px] rounded-[32px] overflow-hidden bg-[#EDF7FA] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1587A8]"
            >
              <img
                src={GALLERY_ITEMS[1].src}
                alt={GALLERY_ITEMS[1].alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B3F52]/75 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between text-white">
                <div>
                  <p className="font-display text-base font-bold">{GALLERY_ITEMS[1].title}</p>
                  <p className="text-xs text-[#D5EEF5] mt-0.5">{GALLERY_ITEMS[1].subtitle}</p>
                </div>
                <Expand className="w-4 h-4 shrink-0 opacity-80" />
              </div>
            </button>

            <div className="grid grid-cols-12 gap-5 items-center">
              <div className="col-span-5 flex justify-center">
                <button
                  type="button"
                  onClick={() => setLightboxIdx(4)}
                  className="group relative w-full aspect-square rounded-full border-[6px] border-[#D3ECF5] overflow-hidden bg-[#0B3F52] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1587A8]"
                  aria-label={GALLERY_ITEMS[4].title}
                >
                  <img
                    src={GALLERY_ITEMS[4].src}
                    alt={GALLERY_ITEMS[4].alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </button>
              </div>

              <div className="col-span-7">
                <button
                  type="button"
                  onClick={() => setLightboxIdx(5)}
                  className="group relative w-full h-[220px] lg:h-[250px] rounded-[28px] overflow-hidden bg-[#EDF7FA] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1587A8]"
                >
                  <img
                    src={GALLERY_ITEMS[5].src}
                    alt={GALLERY_ITEMS[5].alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B3F52]/75 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-white">
                    <p className="font-display text-sm font-bold">{GALLERY_ITEMS[5].title}</p>
                    <Expand className="w-4 h-4 shrink-0 opacity-80" />
                  </div>
                </button>
              </div>
            </div>

            <div className="rounded-[24px] bg-[#FDF2F2] px-6 py-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#D4261C]">Amravati Clinic Sanctuary</p>
                <p className="text-sm text-[#0B3F52] font-medium mt-0.5">
                  Clean, calm interiors designed for unhurried family consultations.
                </p>
              </div>
              <span className="font-mono text-xs text-[#D4261C] font-semibold tabular-nums shrink-0">
                07 Photos
              </span>
            </div>
          </div>

          {/* Column Group C (Right — Staggered Vertical Botanical Frame + Bottom Arch Shelf) */}
          <div className="md:col-span-3 flex flex-col gap-6 md:mt-2">
            <button
              type="button"
              onClick={() => setLightboxIdx(3)}
              className="group relative w-full h-[340px] lg:h-[400px] rounded-[32px] overflow-hidden bg-[#EEF8F1] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1587A8]"
            >
              <img
                src={GALLERY_ITEMS[3].src}
                alt={GALLERY_ITEMS[3].alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B3F52]/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                <div>
                  <p className="font-display text-sm font-bold">{GALLERY_ITEMS[3].title}</p>
                  <p className="text-[11px] text-[#D5EEF5] mt-0.5 line-clamp-2">
                    {GALLERY_ITEMS[3].subtitle}
                  </p>
                </div>
                <Expand className="w-4 h-4 shrink-0 opacity-80" />
              </div>
            </button>

            <button
              type="button"
              onClick={() => setLightboxIdx(6)}
              className="group relative w-full h-[250px] lg:h-[290px] rounded-b-[90px] rounded-t-[28px] overflow-hidden bg-[#EDF7FA] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1587A8]"
            >
              <img
                src={GALLERY_ITEMS[6].src}
                alt={GALLERY_ITEMS[6].alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B3F52]/80 via-transparent to-transparent" />
              <div className="absolute bottom-7 left-6 right-6 text-center text-white">
                <p className="font-display text-sm font-bold">{GALLERY_ITEMS[6].title}</p>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Lightbox Viewer */}
      <AnimatePresence>
        {activePhoto && lightboxIdx !== null && (
          <motion.div
            key="gallery-lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[75] bg-[#06222D]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            onClick={() => setLightboxIdx(null)}
          >
            <motion.div
              key="gallery-lightbox-content"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-4xl w-full flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full flex items-center justify-between text-white mb-4">
                <span className="font-mono text-xs tabular-nums text-[#91DCF2]">
                  0{lightboxIdx + 1} / 0{GALLERY_ITEMS.length}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 active:scale-95 text-white flex items-center justify-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  aria-label="Close gallery lightbox"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative w-full max-h-[72vh] rounded-[28px] overflow-hidden bg-[#0B3F52] flex items-center justify-center shadow-2xl">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  referrerPolicy="no-referrer"
                  className="max-h-[72vh] w-auto max-w-full object-contain"
                />
              </div>

              <div className="w-full mt-5 flex flex-wrap items-center justify-between gap-4 text-white">
                <div>
                  <h3 className="font-display text-lg font-bold">{activePhoto.title}</h3>
                  <p className="text-sm text-[#CBE7F0] mt-0.5">{activePhoto.subtitle}</p>
                </div>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx(
                        lightboxIdx === 0 ? GALLERY_ITEMS.length - 1 : lightboxIdx - 1
                      )
                    }
                    className="w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 hover:-translate-y-0.5 active:scale-95 flex items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx((lightboxIdx + 1) % GALLERY_ITEMS.length)
                    }
                    className="w-11 h-11 rounded-full bg-[#D4261C] hover:bg-[#B01D15] hover:-translate-y-0.5 active:scale-95 flex items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
