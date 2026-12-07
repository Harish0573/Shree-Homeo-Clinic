import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { CLINIC_INFO } from '../types/clinic';

interface TestimonialItem {
  id: string;
  name: string;
  roleAndArea: string;
  concern: string;
  duration: string;
  outcome: string;
  quote: string;
}

export const PATIENT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    name: 'Snehal Deshmukh',
    roleAndArea: 'School Educator · Camp Area, Amravati',
    concern: 'Chronic Allergic Sinusitis & Morning Headaches',
    duration: '5 months constitutional care',
    outcome: 'Season-change flare-ups settled with zero daily antihistamine dependence',
    quote:
      'For nearly four years every winter and monsoon left me exhausted with sinus pressure. Dr. Rani Chaudhary spent almost an hour listening to my sleep, food triggers, and daily routine before starting constitutional remedies. Within a few months my mornings finally felt clear and energetic again.',
  },
  {
    id: 'test-2',
    name: 'Rohit & Pallavi Kulkarni',
    roleAndArea: 'Parents of 6-year-old · Rukhmini Nagar, Amravati',
    concern: 'Recurrent Pediatric Cold & Tonsil Immunity',
    duration: '6 months gentle immunity care',
    outcome: 'Noticeably fewer school absences and calmer recovery during weather shifts',
    quote:
      'Our son used to catch throat infections almost every month. Because the homeopathic globules are gentle and easy for children to take, he never feared clinic visits. Dr. Rani also guided us patiently on simple seasonal routines that strengthened his immunity steadily.',
  },
  {
    id: 'test-3',
    name: 'Meera Joshi',
    roleAndArea: 'Bank Officer · Irwin Chowk, Amravati',
    concern: 'Work Stress, Emotional Overwhelm & Disturbed Sleep',
    duration: '4 months integrated counselling & homeopathy',
    outcome: 'Consistent 7-hour sleep rhythm and calmer response to work deadlines',
    quote:
      'What makes Shree Homeo Care truly special is how seamlessly personal counselling and homeopathy work together. I felt listened to without judgment, and addressing both my emotional pressure and physical exhaustion brought a calm I had missed for years.',
  },
  {
    id: 'test-4',
    name: 'Prashant Mahajan',
    roleAndArea: 'Business Owner · Rajapeth, Amravati',
    concern: 'Recurring Eczema Flare-ups & Digestive Acidity',
    duration: '7 months constitutional follow-up',
    outcome: 'Calm, comfortable skin and steady digestion without harsh steroid creams',
    quote:
      'External ointments only hid my skin itching for a few days before it came back worse. At Shree Homeo Care, Dr. Rani connected my skin flare-ups with my digestion and stress cycles. Step-by-step internal care gave me lasting comfort.',
  },
];

export default function PatientTestimonials() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PATIENT_TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? PATIENT_TESTIMONIALS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === PATIENT_TESTIMONIALS.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section
      id="testimonials"
      className="w-full py-14 sm:py-18 lg:py-22 bg-[#F8FBFD] border-y border-slate-100"
    >
      <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-start">
          {/* Left Column: Editorial Heading + Interactive Patient Story Selector */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs font-semibold text-[#1587A8] mb-2">
                Patient Experiences · {CLINIC_INFO.location}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] leading-[1.14] [text-wrap:balance]">
                Real Journeys Toward Calmer, Healthier Living
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                Reflections shared by patients and families who experienced constitutional
                homeopathy and supportive counselling at {CLINIC_INFO.brandName}.
              </p>
            </div>

            {/* Clean Hairline Story Selector List (No Stacked Cards) */}
            <div
              className="divide-y divide-slate-200/80 border-y border-slate-200/80"
              role="tablist"
              aria-label="Patient recovery stories"
            >
              {PATIENT_TESTIMONIALS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`w-full py-4 px-2 text-left flex items-baseline justify-between gap-4 transition-colors cursor-pointer ${
                      isActive ? 'text-[#0B3F52]' : 'text-slate-500 hover:text-[#0B3F52]'
                    }`}
                  >
                    <div className="min-w-0">
                      <p
                        className={`font-display text-sm sm:text-base truncate ${
                          isActive ? 'font-bold text-[#0B3F52]' : 'font-medium'
                        }`}
                      >
                        {item.name}
                      </p>
                      <p className="text-xs text-slate-500 truncate mt-0.5">{item.concern}</p>
                    </div>
                    <span
                      className={`font-mono text-xs tabular-nums shrink-0 ${
                        isActive ? 'text-[#D4261C] font-semibold' : 'text-slate-400'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Large Airy Pastel Spotlight Testimonial Canvas */}
          <div className="lg:col-span-7">
            <div className="relative rounded-[36px] bg-[#D6EDF6] p-8 sm:p-11 lg:p-14 flex flex-col justify-between min-h-[400px] shadow-[0_14px_40px_rgba(11,63,82,0.08)]">
              {/* Top Row: Quote Accent & Index Counter */}
              <div className="flex items-center justify-between gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#0B3F52] text-white flex items-center justify-center shadow-xs">
                  <Quote className="w-5 h-5" />
                </div>
                <span className="font-mono text-xs font-semibold text-[#0B3F52]/70 tabular-nums">
                  Story 0{activeIndex + 1} / 0{PATIENT_TESTIMONIALS.length}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* Primary Patient Quote */}
                  <blockquote className="mt-8">
                    <p className="font-display text-lg sm:text-xl lg:text-[22px] font-medium text-[#0B3F52] leading-relaxed">
                      “{current.quote}”
                    </p>
                  </blockquote>

                  {/* Concrete Clinical Outcome Highlight */}
                  <div className="mt-8 py-4 px-5 rounded-2xl bg-white/88 shadow-[0_4px_16px_rgba(11,63,82,0.05)]">
                    <p className="text-[11px] font-semibold text-[#D4261C]">Observed Outcome</p>
                    <p className="text-sm font-semibold text-[#0B3F52] mt-0.5">{current.outcome}</p>
                    <p className="text-xs text-slate-500 mt-1">
                      {current.concern} · {current.duration}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Attribution & Controls Row */}
              <div className="mt-8 pt-6 border-t border-[#0B3F52]/12 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-display text-base font-bold text-[#0B3F52]">
                    {current.name}
                  </p>
                  <p className="text-xs sm:text-sm text-[#174659]">{current.roleAndArea}</p>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous testimonial"
                    className="w-11 h-11 rounded-full bg-white text-[#0B3F52] shadow-xs hover:bg-[#0B3F52] hover:text-white hover:-translate-y-0.5 active:scale-95 flex items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0B3F52]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next testimonial"
                    className="w-11 h-11 rounded-full bg-[#D4261C] text-white shadow-xs hover:bg-[#B01D15] hover:-translate-y-0.5 active:scale-95 flex items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D4261C]"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
