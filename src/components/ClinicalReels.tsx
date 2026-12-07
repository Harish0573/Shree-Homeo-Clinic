import { useEffect, useRef, useState, type TouchEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Play, Pause, X, ChevronLeft, ChevronRight, CalendarCheck } from 'lucide-react';
import { CLINIC_ASSETS, CLINIC_INFO } from '../types/clinic';

interface ClinicalReelsProps {
  onSelectServiceForBooking: (serviceTitle: string) => void;
}

interface ClinicalReel {
  id: string;
  title: string;
  category: string;
  duration: string;
  image: string;
  imagePosition?: string;
  relatedService: string;
  slides: {
    heading: string;
    body: string;
  }[];
}

const CLINICAL_REELS: ClinicalReel[] = [
  {
    id: 'reel-constitutional',
    title: 'How Constitutional Homeopathy Finds the Root Cause',
    category: 'Classical Homeopathy',
    duration: '0:52',
    image: CLINIC_ASSETS.galleryRemedyPrep,
    relatedService: 'Homeopathic Consultation',
    slides: [
      {
        heading: 'Beyond Temporary Relief',
        body: 'In classical homeopathy, recurring headaches, allergies, or acidity are signals of a deeper constitutional imbalance rather than isolated faults.',
      },
      {
        heading: 'Mapping Your Modalities',
        body: 'We listen to what triggers flare-ups—cold drafts, weather changes, sleep disruption, or emotional strain—to match one gentle individualized remedy.',
      },
      {
        heading: 'Gentle, Sustainable Recovery',
        body: 'Sweet globules work smoothly with your natural immunity, making constitutional care safe for children, adults, and seniors.',
      },
    ],
  },
  {
    id: 'reel-stress-sleep',
    title: 'Calming Daily Stress & 3 AM Sleeplessness Naturally',
    category: 'Mind & Emotional Care',
    duration: '1:08',
    image: CLINIC_ASSETS.galleryCounsellingSpace,
    relatedService: 'Stress & Emotional Well-being',
    slides: [
      {
        heading: 'When Stress Shows Up Physically',
        body: 'Emotional overload often speaks through tight shoulders, gastric acidity, hair fall, or waking between 2 AM and 4 AM with racing thoughts.',
      },
      {
        heading: 'Counselling + Homeopathy Together',
        body: 'Pairing empathetic personal counselling with mind-centered constitutional remedies helps calm the nervous system without sedation.',
      },
      {
        heading: 'Restoring Calm Evening Rhythms',
        body: 'Practical breathing, boundary habits, and regular follow-ups help rebuild deep, restorative sleep over weeks.',
      },
    ],
  },
  {
    id: 'reel-botanicals',
    title: 'Inside Our Natural Apothecary: Calendula, Arnica & Chamomile',
    category: 'Homeopathic Remedies',
    duration: '0:46',
    image: CLINIC_ASSETS.galleryBotanicalHerbarium,
    relatedService: 'Individual Health Guidance',
    slides: [
      {
        heading: 'Botanical Origins, Clinical Precision',
        body: 'Classical homeopathic remedies draw from carefully potentized botanicals, minerals, and natural substances prepared under strict pharmacopoeia standards.',
      },
      {
        heading: 'Why Potency & Dose Matter',
        body: 'Selecting the right dilution—whether mother tincture, 30C, or 200C—depends on patient sensitivity, age, and chronicity.',
      },
      {
        heading: 'Never Self-Prescribe Chronic Care',
        body: 'Guided evaluation ensures remedies complement your existing health history safely and effectively.',
      },
    ],
  },
  {
    id: 'reel-doctor-note',
    title: 'What to Expect in Your First 45-Minute Case Taking',
    category: 'With Dr. Rani Chaudhary',
    duration: '1:15',
    image: CLINIC_ASSETS.consultantPortrait,
    imagePosition: 'object-[50%_20%]',
    relatedService: 'Personal Counselling',
    slides: [
      {
        heading: 'An Unhurried Conversation',
        body: 'Your first visit at Shree Homeo Care gives you unhurried time to share both long-standing physical concerns and life stressors.',
      },
      {
        heading: 'Complete Constitutional Profile',
        body: 'We review thermal preferences, sleep quality, cravings, family history, and temperament—or review your pre-visit digital case sheet.',
      },
      {
        heading: 'Clear Follow-Up Roadmap',
        body: 'You leave with your personalized remedy plan, simple dietary tips, and a comfortable follow-up timeline.',
      },
    ],
  },
];

export default function ClinicalReels({ onSelectServiceForBooking }: ClinicalReelsProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeReelIdx, setActiveReelIdx] = useState<number | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [mobileActiveCard, setMobileActiveCard] = useState(0);

  const mobileTrackRef = useRef<HTMLDivElement | null>(null);
  const modalTouchStartX = useRef<number | null>(null);

  const activeReel = activeReelIdx !== null ? CLINICAL_REELS[activeReelIdx] : null;

  useEffect(() => {
    if (activeReelIdx === null || !isPlaying) return;

    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setSlideIdx((currSlide) => {
            const totalSlides = CLINICAL_REELS[activeReelIdx].slides.length;
            if (currSlide + 1 < totalSlides) {
              return currSlide + 1;
            }
            if (activeReelIdx + 1 < CLINICAL_REELS.length) {
              setActiveReelIdx(activeReelIdx + 1);
              return 0;
            }
            setIsPlaying(false);
            return currSlide;
          });
          return 0;
        }
        return prev + 2;
      });
    }, 100);

    return () => window.clearInterval(timer);
  }, [activeReelIdx, isPlaying]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeReelIdx === null) return;
      if (e.key === 'Escape') setActiveReelIdx(null);
      if (e.key === 'ArrowRight') handleNextSlide();
      if (e.key === 'ArrowLeft') handlePrevSlide();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const openReel = (index: number) => {
    setActiveReelIdx(index);
    setSlideIdx(0);
    setProgress(0);
    setIsPlaying(true);
  };

  const handleNextSlide = () => {
    if (activeReelIdx === null) return;
    const totalSlides = CLINICAL_REELS[activeReelIdx].slides.length;
    setProgress(0);
    if (slideIdx + 1 < totalSlides) {
      setSlideIdx(slideIdx + 1);
    } else if (activeReelIdx + 1 < CLINICAL_REELS.length) {
      setActiveReelIdx(activeReelIdx + 1);
      setSlideIdx(0);
    }
  };

  const handlePrevSlide = () => {
    if (activeReelIdx === null) return;
    setProgress(0);
    if (slideIdx > 0) {
      setSlideIdx(slideIdx - 1);
    } else if (activeReelIdx > 0) {
      setActiveReelIdx(activeReelIdx - 1);
      setSlideIdx(0);
    }
  };

  const scrollToMobileCard = (index: number) => {
    const clamped = Math.max(0, Math.min(CLINICAL_REELS.length - 1, index));
    setMobileActiveCard(clamped);
    const track = mobileTrackRef.current;
    if (!track) return;
    const cardEl = track.children[clamped] as HTMLElement | undefined;
    if (cardEl) {
      cardEl.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  };

  const handleMobileTrackScroll = () => {
    const track = mobileTrackRef.current;
    if (!track) return;
    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let closestIdx = 0;
    let minDistance = Number.POSITIVE_INFINITY;

    Array.from(track.children).forEach((child, idx) => {
      const el = child as HTMLElement;
      const elCenter = el.offsetLeft + el.offsetWidth / 2;
      const distance = Math.abs(trackCenter - elCenter);
      if (distance < minDistance) {
        minDistance = distance;
        closestIdx = idx;
      }
    });

    if (closestIdx !== mobileActiveCard) {
      setMobileActiveCard(closestIdx);
    }
  };

  const handleModalTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    modalTouchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleModalTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (modalTouchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? modalTouchStartX.current;
    const deltaX = endX - modalTouchStartX.current;
    modalTouchStartX.current = null;

    if (deltaX <= -42) {
      handleNextSlide();
    } else if (deltaX >= 42) {
      handlePrevSlide();
    }
  };

  const renderReelCard = (reel: ClinicalReel, idx: number, extraClass = '') => (
    <button
      key={reel.id}
      type="button"
      onClick={() => openReel(idx)}
      className={`group relative aspect-[9/14] rounded-[28px] sm:rounded-[30px] overflow-hidden bg-[#0B3F52] text-left cursor-pointer shadow-[0_12px_34px_rgba(11,63,82,0.10)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1587A8] ${extraClass}`}
    >
      <img
        src={reel.image}
        alt={reel.title}
        referrerPolicy="no-referrer"
        className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
          reel.imagePosition ?? 'object-center'
        }`}
      />

      {/* Measured Top & Bottom Contrast Scrim */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#072936]/92 via-[#0B3F52]/25 to-[#072936]/35"
        aria-hidden="true"
      />

      {/* Top Duration & Category */}
      <div className="absolute top-5 inset-x-5 flex items-center justify-between text-xs text-white/95">
        <span className="font-medium truncate pr-2">{reel.category}</span>
        <span className="font-mono tabular-nums font-semibold shrink-0">{reel.duration}</span>
      </div>

      {/* Center Play Affordance */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="w-14 h-14 rounded-full bg-white/92 text-[#D4261C] flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110">
          <Play className="w-5 h-5 fill-current ml-0.5" />
        </span>
      </div>

      {/* Bottom Title & Story Count */}
      <div className="absolute bottom-5 inset-x-5 text-white">
        <h3 className="font-display text-lg font-bold leading-snug">{reel.title}</h3>
        <p className="text-xs text-[#BCE6F2] mt-2">
          Tap to watch · {reel.slides.length} clinical takeaways
        </p>
      </div>
    </button>
  );

  return (
    <section id="reels" className="w-full py-14 sm:py-18 lg:py-22 bg-white overflow-hidden">
      <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 mb-9 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#D4261C] mb-2">
              Clinical Wellness Reels
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] [text-wrap:balance]">
              Short Stories &amp; Guidance from {CLINIC_INFO.consultantName}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md">
            Swipe or tap any vertical wellness reel to explore practical insights on classical
            homeopathy, emotional calm, and preparing for your consultation.
          </p>
        </div>

        {/* MOBILE SWIPEABLE HORIZONTAL SNAP CAROUSEL (< md) */}
        <div className="md:hidden">
          <div
            ref={mobileTrackRef}
            onScroll={handleMobileTrackScroll}
            className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-4 -mx-5 px-5 pb-2 scroll-smooth"
            aria-label="Swipeable short stories carousel"
          >
            {CLINICAL_REELS.map((reel, idx) =>
              renderReelCard(reel, idx, 'w-[78vw] max-w-[300px] shrink-0 snap-center')
            )}
          </div>

          {/* Mobile Swipe Progress & Quick Swap Controls */}
          <div className="mt-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {CLINICAL_REELS.map((reel, idx) => {
                const isActive = idx === mobileActiveCard;
                return (
                  <button
                    key={reel.id}
                    type="button"
                    onClick={() => scrollToMobileCard(idx)}
                    aria-label={`View story ${idx + 1}: ${reel.title}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                      isActive ? 'w-7 bg-[#D4261C]' : 'w-2 bg-[#0B3F52]/20'
                    }`}
                  />
                );
              })}
              <span className="ml-1.5 font-mono text-xs font-semibold text-[#0B3F52]/70 tabular-nums">
                0{mobileActiveCard + 1} / 0{CLINICAL_REELS.length}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToMobileCard(mobileActiveCard - 1)}
                disabled={mobileActiveCard === 0}
                aria-label="Previous short story"
                className="w-10 h-10 rounded-full border border-slate-200 bg-white text-[#0B3F52] shadow-xs disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center hover:bg-[#EDF7FA] active:scale-95 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1587A8]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToMobileCard(mobileActiveCard + 1)}
                disabled={mobileActiveCard === CLINICAL_REELS.length - 1}
                aria-label="Next short story"
                className="w-10 h-10 rounded-full bg-[#0B3F52] text-white shadow-xs disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center hover:bg-[#D4261C] active:scale-95 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3F52]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* TABLET & DESKTOP 4-COLUMN VERTICAL REELS SHOWCASE (md+) */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7 items-start">
          {CLINICAL_REELS.map((reel, idx) =>
            renderReelCard(reel, idx, `w-full ${idx % 2 === 1 ? 'lg:mt-8' : ''}`)
          )}
        </div>
      </div>

      {/* Interactive Full-Height Vertical Reel Story Player Modal (Touch Swipe Enabled) */}
      <AnimatePresence>
        {activeReel && activeReelIdx !== null && (
          <motion.div
            key="clinical-reel-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[75] bg-[#06222D]/85 backdrop-blur-md flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={activeReel.title}
            onClick={() => setActiveReelIdx(null)}
          >
            <motion.div
              key="clinical-reel-modal-card"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[410px] h-[min(86vh,730px)] rounded-[32px] overflow-hidden bg-[#0B3F52] shadow-2xl flex flex-col justify-between touch-pan-y"
              onClick={(e) => e.stopPropagation()}
              onTouchStart={handleModalTouchStart}
              onTouchEnd={handleModalTouchEnd}
            >
              {/* Background Story Photo */}
              <img
                src={activeReel.image}
                alt={activeReel.title}
                referrerPolicy="no-referrer"
                className={`absolute inset-0 w-full h-full object-cover ${
                  activeReel.imagePosition ?? 'object-center'
                }`}
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#06222D]/95 via-[#072C3A]/55 to-[#06222D]/70"
                aria-hidden="true"
              />

              {/* Top Progress Segments & Controls */}
              <div className="relative z-20 p-5 space-y-3.5">
                <div className="grid grid-cols-3 gap-1.5">
                  {activeReel.slides.map((_, sIdx) => (
                    <div
                      key={sIdx}
                      className="h-1 rounded-full bg-white/25 overflow-hidden"
                    >
                      <div
                        className="h-full bg-white transition-all duration-100"
                        style={{
                          width:
                            sIdx < slideIdx
                              ? '100%'
                              : sIdx === slideIdx
                              ? `${progress}%`
                              : '0%',
                        }}
                      />
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-3 text-white">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#91DCF2] truncate">
                      {activeReel.category} · {CLINIC_INFO.consultantName}
                    </p>
                    <p className="text-xs text-white/75 font-mono tabular-nums">
                      Reel 0{activeReelIdx + 1} / 0{CLINICAL_REELS.length}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setIsPlaying((p) => !p)}
                      className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 active:scale-95 text-white flex items-center justify-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      aria-label={isPlaying ? 'Pause reel' : 'Play reel'}
                    >
                      {isPlaying ? (
                        <Pause className="w-4 h-4" />
                      ) : (
                        <Play className="w-4 h-4 ml-0.5" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveReelIdx(null)}
                      className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 active:scale-95 text-white flex items-center justify-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      aria-label="Close reel viewer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Bottom Interactive Takeaway Content & Navigation */}
              <div className="relative z-20 p-6 space-y-5 text-white">
                <div>
                  <p className="font-mono text-xs text-[#FF9992] tabular-nums">
                    Takeaway 0{slideIdx + 1} of 0{activeReel.slides.length}
                  </p>
                  <h3 className="font-display text-2xl font-bold leading-snug mt-1">
                    {activeReel.slides[slideIdx].heading}
                  </h3>
                  <p className="text-sm text-[#E2F3F8] leading-relaxed mt-2.5">
                    {activeReel.slides[slideIdx].body}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/15">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrevSlide}
                      className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 active:scale-95 flex items-center justify-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      aria-label="Previous slide"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextSlide}
                      className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 active:scale-95 flex items-center justify-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      aria-label="Next slide"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const service = activeReel.relatedService;
                      setActiveReelIdx(null);
                      onSelectServiceForBooking(service);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#D4261C] hover:bg-[#B01D15] active:scale-[0.97] rounded-full transition-all cursor-pointer whitespace-nowrap shadow-xs"
                  >
                    <CalendarCheck className="w-4 h-4" />
                    Book {activeReel.relatedService.split(' ')[0]}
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
