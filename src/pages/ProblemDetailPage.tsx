import { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  CalendarCheck,
  Check,
  ChevronDown,
  FileSpreadsheet,
  HeartHandshake,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { CLINIC_ASSETS, CLINIC_INFO, type ServiceId } from '../types/clinic';
import {
  HEALTH_PROBLEMS,
  SERVICE_DETAILS,
  getProblemBySlug,
  getServiceById,
  type ProblemSlug,
} from '../data/servicesAndProblems';
import MedicalProblemVisual from '../components/MedicalProblemVisual';

interface ProblemDetailPageProps {
  onNavigateHome: () => void;
  onNavigateServicesSection: () => void;
  onNavigateService: (serviceId: ServiceId) => void;
  onNavigateProblem: (problemSlug: ProblemSlug, focusSymptom?: string) => void;
  onBookAppointment: (serviceTitle: string) => void;
  onOpenCaseHistory: () => void;
}

export default function ProblemDetailPage({
  onNavigateServicesSection,
  onNavigateService,
  onNavigateProblem,
  onBookAppointment,
  onOpenCaseHistory,
}: ProblemDetailPageProps) {
  const { problemSlug } = useParams<{ problemSlug: string }>();
  const [searchParams] = useSearchParams();
  const focusSymptom = searchParams.get('focus') ?? '';
  const problem = getProblemBySlug(problemSlug) ?? HEALTH_PROBLEMS[0];
  const recommendedService =
    getServiceById(problem.recommendedServiceId) ?? SERVICE_DETAILS[0];

  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);

  useEffect(() => {
    setOpenFaqIdx(0);
  }, [problem.slug]);

  const otherProblems = HEALTH_PROBLEMS.filter((item) => item.slug !== problem.slug);

  return (
    <div className="w-full bg-white text-[#0B3F52]">
      {/* HERO BANNER — Full-Bleed Natural Homeopathic Herbs Backdrop */}
      <section className="relative w-full overflow-hidden bg-[#0B3F52] text-white pt-10 pb-16 sm:pt-14 sm:pb-20 md:pt-28 lg:pt-36 lg:pb-24">
        <img
          src={CLINIC_ASSETS.heroInsetCircle}
          alt="Natural herbs, botanicals, and classical homeopathic remedies"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#072B38]/95 via-[#0B3F52]/82 to-[#0B3F52]/60 lg:bg-gradient-to-r lg:from-[#072B38]/95 lg:via-[#0B3F52]/84 lg:to-[#072B38]/45"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-[#91DCF2] mb-3">
                <span className="font-mono tabular-nums">Condition {problem.number} / 11</span>
                <span aria-hidden="true">·</span>
                <span>{problem.category}</span>
              </div>

              <h1 className="font-display text-[clamp(1.75rem,3vw,2.85rem)] leading-[1.12] tracking-tight text-white [text-wrap:balance]">
                <span className="font-bold block">{problem.title}</span>
              </h1>

              {/* Exact Home Hero Horizontal Vermilion Rule */}
              <div
                className="w-[clamp(8.5rem,13vw,13.5rem)] h-[3px] bg-[#E43D33] rounded-full my-4 sm:my-5"
                aria-hidden="true"
              />

              <p className="text-[clamp(0.875rem,1.05vw,1.1rem)] text-[#D7EDF3]/90 leading-relaxed max-w-2xl">
                {problem.shortSummary}
              </p>

              {focusSymptom && (
                <p className="mt-4 text-xs sm:text-sm text-white/95 font-medium">
                  <span className="text-[#91DCF2] font-semibold">Selected Sub-Condition:</span>{' '}
                  {focusSymptom}
                </p>
              )}

              {/* Action Row Matching Home CTA Scale */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onBookAppointment(recommendedService.title)}
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 xl:px-7 py-2.5 sm:py-3 text-xs sm:text-sm xl:text-[15px] font-semibold text-white bg-[#D4261C] hover:bg-[#B01D15] rounded-full transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4" />
                  Book Consultation
                </button>
                <a
                  href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
                    `Hello ${CLINIC_INFO.brandName}, I would like homeopathic consultation details for ${
                      focusSymptom ? `${focusSymptom} (${problem.title})` : problem.title
                    }.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 xl:px-7 py-2.5 sm:py-3 text-xs sm:text-sm xl:text-[15px] font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-full transition-colors duration-150 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Clinic Desk
                </a>
              </div>
            </div>

            {/* Right Visual Illustration / Photo Card */}
            <div className="lg:col-span-5">
              <div className="rounded-[32px] overflow-hidden aspect-[4/3] bg-[#EDF7FA] border-4 border-white/20 shadow-[0_24px_60px_rgba(4,24,33,0.34)]">
                <MedicalProblemVisual
                  image={problem.image}
                  svgVisualKey={problem.svgVisualKey}
                  alt={problem.imageAlt}
                  title={problem.title}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 01: OVERVIEW & SYMPTOMS COVERED */}
      <section id="problem-symptoms" className="w-full py-20 lg:py-24 bg-white scroll-mt-32">
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500">
                <span className="font-mono font-semibold text-[#D4261C]">01.</span>
                <span className="font-semibold text-[#D4261C]">Understanding The Condition</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] [text-wrap:balance]">
                Compassionate root-cause care for {problem.title.toLowerCase()}
              </h2>

              <div className="space-y-4 text-[14.5px] sm:text-[15px] text-[#1D4E63] leading-relaxed">
                {problem.overview.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="rounded-[24px] bg-[#F8FBFD] border border-slate-200/80 p-6 mt-4">
                <p className="text-xs font-semibold text-[#1587A8] mb-1.5">
                  Constitutional Perspective
                </p>
                <p className="text-sm text-[#0B3F52] leading-relaxed">
                  {problem.rootCausePerspective}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-slate-500 mb-4">
                Specific Concerns &amp; Symptoms Treated
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {problem.symptomsCovered.map((symptom) => {
                  const isFocused =
                    focusSymptom.trim().toLowerCase() === symptom.name.trim().toLowerCase();
                  return (
                    <div
                      key={symptom.name}
                      className={`rounded-[22px] p-5 border transition-colors ${
                        isFocused
                          ? 'bg-[#EDF7FA] border-[#1587A8] shadow-xs'
                          : 'bg-[#FAFDFE] border-slate-200/80'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-1 ${
                            isFocused ? 'text-[#1587A8]' : 'text-[#D4261C]'
                          }`}
                        />
                        <div>
                          {isFocused && (
                            <p className="text-[11px] font-semibold text-[#D4261C] mb-0.5">
                              Selected Focus Area
                            </p>
                          )}
                          <h3 className="font-display text-base font-bold text-[#0B3F52]">
                            {symptom.name}
                          </h3>
                          <p className="text-sm text-slate-600 leading-relaxed mt-1.5">
                            {symptom.note}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: HOMEOPATHIC TREATMENT APPROACH */}
      <section
        id="problem-approach"
        className="w-full py-20 lg:py-24 bg-[#F8FBFD] border-y border-slate-100 scroll-mt-32"
      >
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 mb-2">
                <span className="font-mono font-semibold text-[#D4261C]">02.</span>
                <span className="font-semibold text-[#D4261C]">Our Clinical Process</span>
                <span aria-hidden="true">·</span>
                <span>{CLINIC_INFO.consultantName}</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] [text-wrap:balance]">
                How classical homeopathy at {CLINIC_INFO.brandName} helps
              </h2>
            </div>

            <button
              type="button"
              onClick={onOpenCaseHistory}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1587A8] hover:bg-[#0F6A85] rounded-full transition-colors cursor-pointer whitespace-nowrap self-start lg:self-auto"
            >
              <FileSpreadsheet className="w-4 h-4" />
              Complete Pre-Visit Case History
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {problem.homeopathicApproach.map((stage, idx) => {
              const isWarm = idx === 1;
              return (
                <article
                  key={stage.step}
                  className={`rounded-[26px] p-7 border ${
                    isWarm
                      ? 'bg-[#FDF6F6] border-[#F6DFDE]'
                      : 'bg-white border-slate-200/80'
                  }`}
                >
                  <span
                    className={`font-mono text-xl font-bold tabular-nums ${
                      isWarm ? 'text-[#D4261C]' : 'text-[#1587A8]'
                    }`}
                  >
                    {stage.step}.
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#0B3F52] mt-3">
                    {stage.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed mt-2.5">
                    {stage.detail}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Recommended Service Callout Strip */}
          <div className="mt-10 rounded-[26px] bg-white border border-slate-200/80 p-6 sm:p-8 flex flex-col xl:flex-row xl:items-center justify-between gap-6">
            <div className="flex items-start gap-4 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-[#EDF7FA] text-[#1587A8] flex items-center justify-center shrink-0">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#1587A8]">Recommended Pathway</p>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#0B3F52] mt-0.5">
                  {recommendedService.title}
                </h3>
                <p className="text-sm text-slate-600 mt-1 max-w-2xl">
                  {recommendedService.summary}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigateService(recommendedService.id)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-[#0B3F52] bg-[#EDF7FA] hover:bg-[#D3ECF5] active:scale-[0.98] rounded-full transition-all cursor-pointer whitespace-nowrap"
              >
                Explore Service
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onBookAppointment(recommendedService.title)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#D4261C] hover:bg-[#B01D15] active:scale-[0.98] rounded-full transition-all cursor-pointer whitespace-nowrap"
              >
                <CalendarCheck className="w-4 h-4" />
                Book Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03: SUPPORTIVE DAILY SELF-CARE GUIDANCE */}
      <section id="problem-selfcare" className="w-full py-20 lg:py-24 bg-white scroll-mt-32">
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 mb-2">
                <span className="font-mono font-semibold text-[#D4261C]">03.</span>
                <span className="font-semibold text-[#D4261C]">Supportive Self-Care</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] [text-wrap:balance]">
                Practical daily habits that support healing
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-3">
                Alongside individualized remedies, gentle daily adjustments protect your recovery and
                reduce recurring flare-ups naturally.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {problem.selfCareGuidance.map((tip, index) => (
                <div
                  key={tip}
                  className="rounded-[22px] bg-[#FAFDFE] border border-slate-200/80 p-5 sm:p-6 flex items-start gap-4"
                >
                  <span className="font-mono text-sm font-bold text-[#1587A8] tabular-nums mt-0.5 shrink-0">
                    0{index + 1}.
                  </span>
                  <p className="text-sm sm:text-[15px] text-[#0B3F52] leading-relaxed">{tip}</p>
                </div>
              ))}
              <p className="text-xs text-slate-500 flex items-center gap-2 pt-2">
                <ShieldCheck className="w-4 h-4 text-[#1587A8] shrink-0" />
                <span>
                  Note: Educational clinical guidance only. Individual remedy potency is always
                  prescribed after a personal consultation with {CLINIC_INFO.consultantName}.
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04: FAQS */}
      <section
        id="problem-faq"
        className="w-full py-20 lg:py-24 bg-[#F8FBFD] border-y border-slate-100 scroll-mt-32"
      >
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 mb-2">
                <span className="font-mono font-semibold text-[#D4261C]">04.</span>
                <span className="font-semibold text-[#D4261C]">Patient FAQs</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] [text-wrap:balance]">
                Common questions about {problem.title}
              </h2>
            </div>

            <div className="lg:col-span-8 divide-y divide-slate-200 border-y border-slate-200">
              {problem.faqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={faq.question} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1587A8] rounded"
                    >
                      <span className="font-display text-base sm:text-lg font-semibold text-[#0B3F52] group-hover:text-[#1587A8] transition-colors">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#1587A8] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed pr-8">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* BROWSE OTHER HEALTH CONDITIONS */}
      <section className="w-full py-16 lg:py-20 bg-white">
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#1587A8] mb-1">
                Explore All 11 Conditions Treated
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] [text-wrap:balance]">
                Other health concerns supported at {CLINIC_INFO.brandName}
              </h2>
            </div>
            <button
              type="button"
              onClick={onNavigateServicesSection}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D4261C] hover:underline cursor-pointer whitespace-nowrap self-start sm:self-auto"
            >
              Back to Services Overview
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {otherProblems.map((item) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => onNavigateProblem(item.slug)}
                className="group text-left rounded-[20px] bg-[#FAFDFE] border border-slate-200/80 hover:border-[#1587A8]/50 overflow-hidden transition-colors cursor-pointer flex flex-col"
              >
                <div className="w-full aspect-[4/3] overflow-hidden">
                  <MedicalProblemVisual
                    image={item.image}
                    svgVisualKey={item.svgVisualKey}
                    alt={item.imageAlt}
                    title={item.title}
                    imgClassName="transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <p className="font-mono text-[11px] font-semibold text-[#1587A8] truncate">
                      {item.number}. · {item.category}
                    </p>
                    <h3 className="font-display text-sm font-bold text-[#0B3F52] group-hover:text-[#1587A8] transition-colors mt-0.5 leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#D4261C]">
                    Read Guide
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
