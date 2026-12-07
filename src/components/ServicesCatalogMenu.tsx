import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  CalendarCheck,
  X,
} from 'lucide-react';
import { CLINIC_ASSETS, CLINIC_INFO, type ServiceId } from '../types/clinic';
import {
  HEALTH_PROBLEMS,
  SERVICE_DETAILS,
  type ProblemSlug,
} from '../data/servicesAndProblems';

interface ServicesCatalogMenuProps {
  isOpen: boolean;
  mode: 'desktop' | 'mobile';
  onClose: () => void;
  onNavigateServicesPage: () => void;
  onNavigateService: (serviceId: ServiceId) => void;
  onNavigateProblem: (problemSlug: ProblemSlug, focusSymptom?: string) => void;
  onBookAppointment: () => void;
  onMouseEnterDesktop?: () => void;
  onMouseLeaveDesktop?: () => void;
}

type DesktopGroupId = 'core-services' | ProblemSlug;

export default function ServicesCatalogMenu({
  isOpen,
  mode,
  onClose,
  onNavigateServicesPage,
  onNavigateService,
  onNavigateProblem,
  onBookAppointment,
  onMouseEnterDesktop,
  onMouseLeaveDesktop,
}: ServicesCatalogMenuProps) {
  const prefersReducedMotion = useReducedMotion();
  const [hoveredGroupId, setHoveredGroupId] = useState<DesktopGroupId>('core-services');
  const [hoveredSubIndex, setHoveredSubIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleSelectService = (serviceId: ServiceId) => {
    onClose();
    onNavigateService(serviceId);
  };

  const handleSelectSubProblem = (slug: ProblemSlug, symptomName: string) => {
    onClose();
    onNavigateProblem(slug, symptomName);
  };

  const activeProblem =
    hoveredGroupId === 'core-services'
      ? null
      : HEALTH_PROBLEMS.find((item) => item.slug === hoveredGroupId) ?? HEALTH_PROBLEMS[0];

  if (mode === 'desktop') {
    return (
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="desktop-services-catalog"
            role="region"
            aria-label="Services and Health Conditions Catalog"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="hidden md:block fixed top-[58px] xl:top-[60px] inset-x-0 z-50 pointer-events-none"
          >
            {/* Seamless Hover Bridge + Floating Rounded-3xl 4-Column Mega Catalog */}
            <div
              onMouseEnter={onMouseEnterDesktop}
              onMouseLeave={onMouseLeaveDesktop}
              className="pointer-events-auto pt-2.5 w-[94%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto"
            >
              <div className="w-full bg-white rounded-3xl border border-slate-200/90 shadow-[0_24px_65px_rgba(11,63,82,0.18)] overflow-hidden">
                <div className="grid grid-cols-12 gap-6 p-6">
                  {/* COLUMN 1 (4/12): SIMPLE CLEAN MAIN HEADING NAMES ONLY (NO BOX, NO ARROW) */}
                  <div className="col-span-4 pr-5 border-r border-slate-200/80 max-h-[470px] overflow-y-auto no-scrollbar space-y-1">
                    <div
                      role="presentation"
                      onMouseEnter={() => {
                        setHoveredGroupId('core-services');
                        setHoveredSubIndex(null);
                      }}
                      className={`py-1.5 font-display text-[14.5px] leading-snug transition-colors duration-150 cursor-default select-none ${
                        hoveredGroupId === 'core-services'
                          ? 'text-[#D4261C] font-bold'
                          : 'text-[#0B3F52] hover:text-[#D4261C] font-semibold'
                      }`}
                    >
                      Core Clinical Services
                    </div>

                    {HEALTH_PROBLEMS.map((problem) => {
                      const isActive = hoveredGroupId === problem.slug;
                      return (
                        <div
                          key={problem.slug}
                          role="presentation"
                          onMouseEnter={() => {
                            setHoveredGroupId(problem.slug);
                            setHoveredSubIndex(null);
                          }}
                          className={`py-1.5 font-display text-[14.5px] leading-snug transition-colors duration-150 cursor-default select-none ${
                            isActive
                              ? 'text-[#D4261C] font-bold'
                              : 'text-[#0B3F52] hover:text-[#D4261C] font-semibold'
                          }`}
                        >
                          {problem.title}
                        </div>
                      );
                    })}
                  </div>

                  {/* COLUMN 2 & 3 (5/12): ACTIVE MAIN HEADING + SIMPLE BULLETED SUBHEADINGS */}
                  <div className="col-span-5 px-2 flex flex-col justify-between max-h-[470px] overflow-y-auto no-scrollbar">
                    {hoveredGroupId === 'core-services' ? (
                      <div>
                        <div className="cursor-default select-none mb-4 pb-3 border-b border-slate-200/80">
                          <h3 className="font-display text-[21px] font-bold text-[#0B3F52] leading-snug">
                            Core Clinical Services
                          </h3>
                        </div>

                        <ul className="grid grid-cols-1 gap-y-0.5">
                          {SERVICE_DETAILS.map((service, idx) => {
                            const isHovered = hoveredSubIndex === idx;
                            return (
                              <li key={service.id}>
                                <button
                                  type="button"
                                  onMouseEnter={() => setHoveredSubIndex(idx)}
                                  onMouseLeave={() => setHoveredSubIndex(null)}
                                  onClick={() => handleSelectService(service.id)}
                                  className={`w-full text-left py-1.5 font-sans text-[13.5px] flex items-center gap-2.5 transition-colors duration-150 cursor-pointer ${
                                    isHovered
                                      ? 'text-[#D4261C] font-medium'
                                      : 'text-slate-600 hover:text-[#D4261C] font-normal'
                                  }`}
                                >
                                  <span
                                    aria-hidden="true"
                                    className={`w-1.5 h-1.5 rounded-full shrink-0 transition-colors duration-150 ${
                                      isHovered ? 'bg-[#D4261C]' : 'bg-[#1587A8]/65'
                                    }`}
                                  />
                                  <span className="leading-snug">{service.title}</span>
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ) : activeProblem ? (
                      <div>
                        <div className="cursor-default select-none mb-4 pb-3 border-b border-slate-200/80">
                          <h3 className="font-display text-[21px] font-bold text-[#0B3F52] leading-snug">
                            {activeProblem.title}
                          </h3>
                        </div>

                        <ul className="grid grid-cols-1 gap-y-0.5">
                          {activeProblem.symptomsCovered.map((symptom, idx) => {
                            const isHovered = hoveredSubIndex === idx;
                            return (
                              <li key={symptom.name}>
                                <button
                                  type="button"
                                  onMouseEnter={() => setHoveredSubIndex(idx)}
                                  onMouseLeave={() => setHoveredSubIndex(null)}
                                  onClick={() =>
                                    handleSelectSubProblem(activeProblem.slug, symptom.name)
                                  }
                                  className={`w-full text-left py-1.5 font-sans text-[13.5px] flex items-center gap-2.5 transition-colors duration-150 cursor-pointer ${
                                    isHovered
                                      ? 'text-[#D4261C] font-medium'
                                      : 'text-slate-600 hover:text-[#D4261C] font-normal'
                                  }`}
                                >
                                  <span
                                    aria-hidden="true"
                                    className={`w-1.5 h-1.5 rounded-full shrink-0 transition-colors duration-150 ${
                                      isHovered ? 'bg-[#D4261C]' : 'bg-[#1587A8]/65'
                                    }`}
                                  />
                                  <span className="leading-snug">{symptom.name}</span>
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ) : null}

                    {/* Footer Strip inside Center Pane */}
                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onNavigateServicesPage();
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1587A8] hover:text-[#0B3F52] transition-colors cursor-pointer"
                      >
                        View All Services
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onBookAppointment();
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-white bg-[#D4261C] hover:bg-[#B01D15] rounded-full transition-colors cursor-pointer"
                      >
                        <CalendarCheck className="w-3.5 h-3.5" />
                        Book Appointment
                      </button>
                    </div>
                  </div>

                  {/* COLUMN 4 (3/12): DOCTOR PORTRAIT SIDE IMAGE */}
                  <div className="col-span-3 flex flex-col">
                    <div className="relative rounded-2xl overflow-hidden shadow-md bg-[#EDF7FA] border border-slate-100 w-full h-full min-h-[340px]">
                      <img
                        src={CLINIC_ASSETS.consultantPortrait}
                        alt={`${CLINIC_INFO.consultantName}, ${CLINIC_INFO.designation}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-[50%_20%]"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#072B38]/85 via-[#072B38]/15 to-transparent pointer-events-none"
                        aria-hidden="true"
                      />
                      <div className="absolute inset-x-0 bottom-0 p-4 text-white pointer-events-none">
                        <p className="font-mono text-[10.5px] text-[#BCE6F2]">BHMS Consultant</p>
                        <p className="font-display text-sm font-bold leading-snug mt-0.5">
                          {CLINIC_INFO.consultantName}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    );
  }

  // Mobile Split-Panel Catalog Sheet — Text & Content Focused (No Image)
  // Positioned cleanly above MobileBottomNav so users can switch to any page with one tap
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="mobile-services-catalog-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="md:hidden fixed inset-0 z-[60] bg-[#072B38]/60 backdrop-blur-xs flex flex-col justify-end px-2.5 pt-6 pb-[calc(5.1rem+env(safe-area-inset-bottom))]"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Services and Conditions Catalog"
          onClick={onClose}
        >
          <motion.div
            key="mobile-services-catalog-sheet"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 26, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full max-h-[76vh] bg-white rounded-[24px] shadow-2xl border border-slate-200/80 flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Sheet Bar */}
            <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between gap-3 bg-white shrink-0">
              <div className="min-w-0">
                <p className="font-display text-[15px] font-bold text-[#0B3F52] leading-tight truncate">
                  Services &amp; Treatments Catalog
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5 truncate">
                  Tap a category on the left, or switch pages below
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close services catalog"
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 active:scale-95 text-[#0B3F52] flex items-center justify-center transition-all cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1587A8]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Split-Panel Body: Simple Main Heading Names Only | Simple Bulleted Subheadings Only */}
            <div className="grid grid-cols-12 flex-1 min-h-0 overflow-hidden">
              {/* LEFT RAIL (5/12): Simple Clean Main Heading Names Only (No Box, No Arrow) */}
              <div className="col-span-5 h-full overflow-y-auto no-scrollbar border-r border-slate-200/80 bg-[#FAFDFE] px-3 py-3 space-y-1.5">
                <button
                  type="button"
                  onClick={() => setHoveredGroupId('core-services')}
                  className={`w-full py-1 text-left font-display text-[13.5px] leading-snug transition-colors duration-150 cursor-pointer ${
                    hoveredGroupId === 'core-services'
                      ? 'text-[#D4261C] font-bold'
                      : 'text-[#0B3F52] hover:text-[#D4261C] font-semibold'
                  }`}
                >
                  Core Clinical Services
                </button>

                {HEALTH_PROBLEMS.map((problem) => {
                  const isActive = hoveredGroupId === problem.slug;
                  return (
                    <button
                      key={problem.slug}
                      type="button"
                      onClick={() => setHoveredGroupId(problem.slug)}
                      className={`w-full py-1 text-left font-display text-[13.5px] leading-snug transition-colors duration-150 cursor-pointer ${
                        isActive
                          ? 'text-[#D4261C] font-bold'
                          : 'text-[#0B3F52] hover:text-[#D4261C] font-semibold'
                      }`}
                    >
                      {problem.title}
                    </button>
                  );
                })}
              </div>

              {/* RIGHT PANE (7/12): Prominent Main Heading + Simple Bulleted Subheadings */}
              <div className="col-span-7 h-full overflow-y-auto no-scrollbar p-3.5 bg-white">
                {hoveredGroupId === 'core-services' ? (
                  <div>
                    <div className="mb-3 pb-2 border-b border-slate-200/80">
                      <h3 className="font-display text-[17px] font-bold text-[#0B3F52] leading-snug">
                        Core Clinical Services
                      </h3>
                    </div>

                    <ul className="grid grid-cols-1 gap-y-0.5">
                      {SERVICE_DETAILS.map((service) => (
                        <li key={service.id}>
                          <button
                            type="button"
                            onClick={() => handleSelectService(service.id)}
                            className="group w-full text-left py-1.5 font-sans text-[12.5px] font-normal flex items-start gap-2.5 text-slate-600 hover:text-[#D4261C] active:text-[#D4261C] transition-colors duration-150 cursor-pointer"
                          >
                            <span
                              aria-hidden="true"
                              className="w-1.5 h-1.5 rounded-full bg-[#1587A8]/65 group-hover:bg-[#D4261C] shrink-0 mt-[6px] transition-colors"
                            />
                            <span className="leading-snug">{service.title}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : activeProblem ? (
                  <div>
                    <div className="mb-3 pb-2 border-b border-slate-200/80">
                      <h3 className="font-display text-[17px] font-bold text-[#0B3F52] leading-snug">
                        {activeProblem.title}
                      </h3>
                    </div>

                    <ul className="grid grid-cols-1 gap-y-0.5">
                      {activeProblem.symptomsCovered.map((symptom) => (
                        <li key={symptom.name}>
                          <button
                            type="button"
                            onClick={() => handleSelectSubProblem(activeProblem.slug, symptom.name)}
                            className="group w-full text-left py-1.5 font-sans text-[12.5px] font-normal flex items-start gap-2.5 text-slate-600 hover:text-[#D4261C] active:text-[#D4261C] transition-colors duration-150 cursor-pointer"
                          >
                            <span
                              aria-hidden="true"
                              className="w-1.5 h-1.5 rounded-full bg-[#1587A8]/65 group-hover:bg-[#D4261C] shrink-0 mt-[6px] transition-colors"
                            />
                            <span className="leading-snug">{symptom.name}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            </div>

            {/* Bottom Sheet Action Strip — Quick Jump to All Services Page or Book Appointment */}
            <div className="px-3.5 py-2.5 border-t border-slate-200 bg-[#F8FBFD] flex items-center justify-between gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateServicesPage();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0B3F52] bg-white border border-slate-200 hover:bg-[#EDF7FA] active:scale-[0.97] rounded-full transition-all cursor-pointer whitespace-nowrap"
              >
                All Services
                <ArrowRight className="w-3.5 h-3.5 text-[#1587A8]" />
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookAppointment();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#D4261C] hover:bg-[#B01D15] active:scale-[0.97] rounded-full transition-all cursor-pointer whitespace-nowrap shadow-xs"
              >
                <CalendarCheck className="w-3.5 h-3.5" />
                Book Appointment
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
