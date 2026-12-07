import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  ArrowRight,
  CalendarCheck,
  Check,
  ChevronDown,
  Clock,
  FileSpreadsheet,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { CLINIC_ASSETS, CLINIC_INFO, type ServiceId } from '../types/clinic';
import {
  HEALTH_PROBLEMS,
  SERVICE_DETAILS,
  getServiceById,
  type ProblemSlug,
} from '../data/servicesAndProblems';
import MedicalProblemVisual from '../components/MedicalProblemVisual';

interface ServiceDetailPageProps {
  onNavigateHome: () => void;
  onNavigateServicesSection: () => void;
  onNavigateService: (serviceId: ServiceId) => void;
  onNavigateProblem: (problemSlug: ProblemSlug) => void;
  onBookAppointment: (serviceTitle: string) => void;
  onOpenCaseHistory: () => void;
}

export default function ServiceDetailPage({
  onNavigateServicesSection,
  onNavigateService,
  onNavigateProblem,
  onBookAppointment,
  onOpenCaseHistory,
}: ServiceDetailPageProps) {
  const { serviceId } = useParams<{ serviceId: string }>();
  const service = getServiceById(serviceId) ?? SERVICE_DETAILS[0];

  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);
  const [heroImgError, setHeroImgError] = useState(false);

  useEffect(() => {
    setHeroImgError(false);
    setOpenFaqIdx(0);
  }, [service.id]);

  const relatedProblems = HEALTH_PROBLEMS.filter((problem) =>
    service.relatedProblemSlugs.includes(problem.slug)
  );
  const otherServices = SERVICE_DETAILS.filter((item) => item.id !== service.id);

  return (
    <div className="w-full bg-white text-[#0B3F52]">
      {/* HERO BANNER — Full-Bleed Botanical Herbarium Backdrop */}
      <section className="relative w-full overflow-hidden bg-[#0B3F52] text-white pt-10 pb-16 sm:pt-14 sm:pb-20 md:pt-28 lg:pt-36 lg:pb-24">
        <img
          src={CLINIC_ASSETS.galleryBotanicalHerbarium}
          alt="Botanical herbs and natural homeopathic remedy preparations"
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
                <span className="font-mono tabular-nums">Service {service.number}</span>
                <span aria-hidden="true">·</span>
                <span>{CLINIC_INFO.brandName}</span>
              </div>

              <h1 className="font-display text-[clamp(1.75rem,3vw,2.85rem)] leading-[1.12] tracking-tight text-white [text-wrap:balance]">
                <span className="font-bold block">{service.title}</span>
              </h1>

              {/* Exact Home Hero Horizontal Vermilion Rule */}
              <div
                className="w-[clamp(8.5rem,13vw,13.5rem)] h-[3px] bg-[#E43D33] rounded-full my-4 sm:my-5"
                aria-hidden="true"
              />

              <p className="font-display text-[clamp(1rem,1.45vw,1.35rem)] font-semibold text-[#E5F4F8] tracking-tight mb-2.5">
                {service.tagline}
              </p>

              <p className="text-[clamp(0.875rem,1.05vw,1.1rem)] text-[#D7EDF3]/90 leading-relaxed max-w-2xl">
                {service.summary}
              </p>

              {/* Quiet Key Facts */}
              <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs sm:text-sm text-[#D7EDF3]">
                <span className="inline-flex items-center gap-2 font-mono tabular-nums">
                  <Clock className="w-4 h-4 text-[#91DCF2] shrink-0" />
                  {service.duration}
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#91DCF2] shrink-0" />
                  {service.mode}
                </span>
              </div>

              {/* Action Buttons Matching Home CTA Scale */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onBookAppointment(service.title)}
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 xl:px-7 py-2.5 sm:py-3 text-xs sm:text-sm xl:text-[15px] font-semibold text-white bg-[#D4261C] hover:bg-[#B01D15] rounded-full transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4" />
                  Book {service.title}
                </button>
                <button
                  type="button"
                  onClick={onOpenCaseHistory}
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 xl:px-7 py-2.5 sm:py-3 text-xs sm:text-sm xl:text-[15px] font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-full transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <FileSpreadsheet className="w-4 h-4" />
                  Pre-Visit Case History
                </button>
              </div>
            </div>

            {/* Right Editorial Hero Visual */}
            <div className="lg:col-span-5">
              <div className="rounded-[32px] overflow-hidden aspect-[4/3] bg-[#0F5266] border-4 border-white/15 shadow-[0_24px_60px_rgba(4,24,33,0.34)]">
                {!heroImgError ? (
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-8 text-center text-white font-display font-bold">
                    {service.title}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 01: OVERVIEW & WHO IT HELPS */}
      <section id="service-overview" className="w-full py-20 lg:py-24 bg-white scroll-mt-32">
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500">
                <span className="font-mono font-semibold text-[#D4261C]">01.</span>
                <span className="font-semibold text-[#D4261C]">Clinical Overview</span>
                <span aria-hidden="true">·</span>
                <span>{CLINIC_INFO.brandName}</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] [text-wrap:balance]">
                How {service.title.toLowerCase()} supports lasting well-being
              </h2>

              <div className="space-y-4 text-[14.5px] sm:text-[15px] text-[#1D4E63] leading-relaxed max-w-2xl">
                {service.overview.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {/* Key Clinical Benefits */}
              <div className="pt-4">
                <h3 className="font-display text-lg font-bold text-[#0B3F52] mb-4">
                  Key Clinical Benefits
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {service.keyBenefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-sm text-[#0B3F52] bg-[#F8FBFD] border border-slate-200/70 rounded-2xl p-4"
                    >
                      <ShieldCheck className="w-4 h-4 text-[#1587A8] shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Who Is It For Panel */}
            <div className="lg:col-span-5">
              <div className="rounded-[28px] bg-[#FAFDFE] border border-slate-200/80 p-7 sm:p-8">
                <p className="text-xs font-semibold text-[#1587A8] mb-1.5">Ideal For</p>
                <h3 className="font-display text-xl font-bold text-[#0B3F52]">
                  Who benefits most from this service
                </h3>

                <ul className="mt-5 divide-y divide-slate-200/70">
                  {service.whoIsItFor.map((item) => (
                    <li
                      key={item}
                      className="py-3.5 flex items-start gap-3 text-sm text-slate-700 leading-relaxed"
                    >
                      <Check className="w-4 h-4 text-[#D4261C] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-5 border-t border-slate-200/80 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onBookAppointment(service.title)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#D4261C] hover:bg-[#B01D15] rounded-full transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <CalendarCheck className="w-4 h-4" />
                    Reserve a Slot
                  </button>
                  <a
                    href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
                      `Hello ${CLINIC_INFO.brandName}, I would like to inquire about ${service.title}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1587A8] hover:text-[#0B3F52] whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Ask on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: 4-STAGE SESSION JOURNEY */}
      <section
        id="service-process"
        className="w-full py-20 lg:py-24 bg-[#F8FBFD] border-y border-slate-100 scroll-mt-32"
      >
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 mb-2">
              <span className="font-mono font-semibold text-[#D4261C]">02.</span>
              <span className="font-semibold text-[#D4261C]">What To Expect</span>
              <span aria-hidden="true">·</span>
              <span>With {CLINIC_INFO.consultantName}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] [text-wrap:balance]">
              Step-by-step flow during your {service.title.toLowerCase()}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.sessionStages.map((stage, idx) => {
              const isWarm = idx % 2 === 1;
              return (
                <article
                  key={stage.step}
                  className={`rounded-[24px] p-6 sm:p-7 border ${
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
                  <h3 className="font-display text-lg font-bold text-[#0B3F52] mt-3">
                    {stage.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-2">{stage.detail}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 03: RELATED HEALTH CONDITIONS */}
      <section id="service-conditions" className="w-full py-20 lg:py-24 bg-white scroll-mt-32">
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 mb-2">
                <span className="font-mono font-semibold text-[#D4261C]">03.</span>
                <span className="font-semibold text-[#D4261C]">Related Health Conditions</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] [text-wrap:balance]">
                Conditions commonly addressed through this service
              </h2>
            </div>

            <button
              type="button"
              onClick={onNavigateServicesSection}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1587A8] hover:text-[#0B3F52] cursor-pointer whitespace-nowrap self-start lg:self-auto"
            >
              View All 11 Conditions
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProblems.map((problem) => (
              <article
                key={problem.slug}
                className="group bg-white rounded-[24px] border border-slate-200/80 overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onNavigateProblem(problem.slug)}
                    className="block w-full aspect-[4/3] overflow-hidden cursor-pointer"
                  >
                    <MedicalProblemVisual
                      image={problem.image}
                      svgVisualKey={problem.svgVisualKey}
                      alt={problem.imageAlt}
                      title={problem.title}
                      imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </button>
                  <div className="p-5 pb-3">
                    <p className="font-mono text-xs font-semibold text-[#1587A8]">
                      {problem.category}
                    </p>
                    <h3 className="font-display text-lg font-bold text-[#0B3F52] mt-1">
                      {problem.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mt-2">
                      {problem.shortSummary}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5 pt-3">
                  <button
                    type="button"
                    onClick={() => onNavigateProblem(problem.slug)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D4261C] hover:text-[#9E1A13] cursor-pointer whitespace-nowrap"
                  >
                    Read Condition Page
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 04: SERVICE FAQS */}
      <section
        id="service-faq"
        className="w-full py-20 lg:py-24 bg-[#F8FBFD] border-t border-slate-100 scroll-mt-32"
      >
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 mb-2">
                <span className="font-mono font-semibold text-[#D4261C]">04.</span>
                <span className="font-semibold text-[#D4261C]">Common Questions</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] [text-wrap:balance]">
                Frequently asked about {service.title}
              </h2>
            </div>

            <div className="lg:col-span-8 divide-y divide-slate-200 border-y border-slate-200">
              {service.faqs.map((faq, idx) => {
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

      {/* EXPLORE OTHER CORE SERVICES */}
      <section className="w-full py-16 lg:py-20 bg-white border-t border-slate-100">
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="mb-8">
            <p className="text-xs font-semibold text-[#1587A8] mb-1">More Services</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] [text-wrap:balance]">
              Explore our other clinical services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherServices.map((other) => (
              <button
                key={other.id}
                type="button"
                onClick={() => onNavigateService(other.id)}
                className="group text-left rounded-[24px] bg-[#FAFDFE] border border-slate-200/80 hover:border-[#1587A8]/50 p-6 transition-colors cursor-pointer flex flex-col justify-between gap-4"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-[#D4261C] tabular-nums">
                    {other.number}. · {other.duration.split('·')[0].trim()}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#0B3F52] group-hover:text-[#1587A8] transition-colors mt-2">
                    {other.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-2">{other.tagline}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1587A8]">
                  View Service
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
