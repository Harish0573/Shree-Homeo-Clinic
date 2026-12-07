import { useState } from 'react';
import {
  Stethoscope,
  MessageSquareHeart,
  Brain,
  HeartPulse,
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  Check,
  Clock,
} from 'lucide-react';
import { CLINIC_ASSETS, CLINIC_INFO, type ServiceId } from '../types/clinic';
import { HEALTH_PROBLEMS, SERVICE_DETAILS } from '../data/servicesAndProblems';

interface AboutAndServicesProps {
  onSelectServiceForBooking: (serviceTitle: string) => void;
  onOpenCaseHistory: () => void;
  onNavigateServicesPage?: () => void;
  onNavigateService?: (serviceId: ServiceId) => void;
}

const SERVICE_ICONS: Record<ServiceId, typeof Stethoscope> = {
  'homeopathic-consultation': Stethoscope,
  'personal-counselling': MessageSquareHeart,
  'stress-emotional-wellbeing': Brain,
  'individual-health-guidance': HeartPulse,
};

export default function AboutAndServices({
  onSelectServiceForBooking,
  onOpenCaseHistory,
  onNavigateServicesPage,
  onNavigateService,
}: AboutAndServicesProps) {
  const [aboutImgError, setAboutImgError] = useState(false);
  const [offsetImgError, setOffsetImgError] = useState(false);
  const [serviceImgErrors, setServiceImgErrors] = useState<Record<string, boolean>>({});

  return (
    <>
      {/* SECTION 3: ABOUT US — Editorial Staggered Dual-Image Spread (Centered 1200px Fitting) */}
      <section id="about" className="w-full py-14 sm:py-16 lg:py-20 bg-white overflow-hidden">
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#1587A8] font-medium mb-8 sm:mb-10 lg:mb-12">
            <span className="font-display font-semibold text-[#0B3F52]">
              {CLINIC_INFO.brandName}
            </span>
            <div className="flex items-center gap-3 sm:gap-6 text-[#0B3F52]/75">
              <span className="font-mono tabular-nums">{CLINIC_INFO.location}</span>
              <span className="hidden xs:inline sm:inline">Classical Homeopathy</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
            {/* Left Open Typographic Column — Perfectly Balanced with Adjacent Square Photos */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <p className="text-xs font-semibold text-[#D4261C] mb-3">
                About Our Clinic
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#0B3F52] leading-[1.15] [text-wrap:balance]">
                Care that understands you, not just your symptoms
              </h2>

              <div className="mt-5 sm:mt-6 space-y-4 text-[14.5px] sm:text-[15px] text-[#1D4E63] leading-relaxed">
                <p>
                  At{' '}
                  <strong className="font-semibold text-[#0B3F52]">
                    {CLINIC_INFO.clinicName} ({CLINIC_INFO.brandName})
                  </strong>{' '}
                  in {CLINIC_INFO.location}, we believe genuine recovery begins with unhurried
                  listening. Every consultation combines personalized classical homeopathy with
                  supportive personal counselling so both physical discomfort and emotional
                  stressors are addressed together.
                </p>
                <p>
                  Instead of temporary symptom suppression, our remedies are individualized to your
                  constitution, sleep pattern, thermal sensitivity, and daily rhythm—offering gentle,
                  side-effect-free healing for children, adults, and seniors alike.
                </p>
              </div>
            </div>

            {/* Right Balanced Dual-Square Photo Collage Aligned with Side Passage */}
            <div className="lg:col-span-7 grid grid-cols-2 gap-3.5 sm:gap-5 lg:gap-6 items-start">
              <div className="w-full aspect-square bg-[#EDF7FA] overflow-hidden rounded-[20px] sm:rounded-[24px] shadow-[0_12px_32px_rgba(11,63,82,0.09)]">
                {!aboutImgError ? (
                  <img
                    src={CLINIC_ASSETS.aboutConsultation}
                    alt="Shree Homeo Care calm consultation desk with homeopathic remedy vials and clinical notebook"
                    referrerPolicy="no-referrer"
                    onError={() => setAboutImgError(true)}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#EDF7FA] text-[#0B3F52] font-display font-semibold">
                    {CLINIC_INFO.clinicName}
                  </div>
                )}
              </div>

              <div className="w-full aspect-square bg-[#FDF2F2] overflow-hidden mt-8 sm:mt-14 lg:mt-20 rounded-[20px] sm:rounded-[24px] shadow-[0_12px_32px_rgba(11,63,82,0.09)]">
                {!offsetImgError ? (
                  <img
                    src={CLINIC_ASSETS.heroMainCircle}
                    alt="Classical homeopathic amber glass dropper bottles, white globules, and botanical remedies"
                    referrerPolicy="no-referrer"
                    onError={() => setOffsetImgError(true)}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#FDF2F2] text-[#D4261C] font-display font-semibold">
                    Constitutional Remedies
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: HOME PAGE SERVICES — 4 ATTRACTIVE CORE SERVICE CARDS FOR ALL SCREENS */}
      <section
        id="services"
        className="relative w-full py-14 sm:py-18 lg:py-22 bg-[#F6FBFD] border-y border-slate-100 overflow-hidden scroll-mt-20"
      >
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          {/* Core Services Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-12 lg:mb-14">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-semibold text-[#D4261C] mb-2">
                {CLINIC_INFO.brandName} · Our Core Services
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] [text-wrap:balance]">
                Four personalized pathways to gentle, lasting mind–body recovery
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
              Review our core clinical services below, or hover{' '}
              <strong className="font-semibold text-[#0B3F52]">Our Services</strong> in the
              navigation bar to browse all {HEALTH_PROBLEMS.length} health conditions in our
              complete treatment catalogue.
            </p>
          </div>

          {/* 4 Visually Elevated Service Cards with Complete Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 lg:gap-8">
            {SERVICE_DETAILS.map((service) => {
              const Icon = SERVICE_ICONS[service.id];
              const isCrimson = service.accentTone === 'crimson';
              const hasImgError = serviceImgErrors[service.id];

              return (
                <article
                  key={service.id}
                  className={`group rounded-[26px] sm:rounded-[30px] border overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 shadow-[0_10px_30px_rgba(11,63,82,0.06)] hover:shadow-[0_18px_44px_rgba(11,63,82,0.12)] ${
                    isCrimson
                      ? 'bg-gradient-to-b from-white via-white to-[#FFF8F8] border-[#D4261C]/15'
                      : 'bg-gradient-to-b from-white via-white to-[#F5FBFC] border-[#1587A8]/20'
                  }`}
                >
                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigateService
                          ? onNavigateService(service.id)
                          : onSelectServiceForBooking(service.title)
                      }
                      aria-label={`View full details for ${service.title}`}
                      className="relative block w-full aspect-[16/10] overflow-hidden bg-[#0B3F52] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1587A8]"
                    >
                      {!hasImgError ? (
                        <img
                          src={service.image}
                          alt={service.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setServiceImgErrors((prev) => ({ ...prev, [service.id]: true }))
                          }
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-[#0B3F52] to-[#1587A8]" />
                      )}

                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#072B38]/92 via-[#072B38]/35 to-transparent"
                        aria-hidden="true"
                      />

                      <span
                        className={`absolute top-4 right-4 sm:top-5 sm:right-5 w-11 h-11 rounded-2xl flex items-center justify-center text-white shadow-lg border border-white/25 ${
                          isCrimson ? 'bg-[#D4261C]' : 'bg-[#0B3F52]'
                        }`}
                        aria-hidden="true"
                      >
                        <Icon className="w-5 h-5" />
                      </span>

                      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 text-white">
                        <div className="flex flex-wrap items-center gap-2 text-[11.5px] sm:text-xs text-[#BCE6F2] mb-1.5">
                          <span className="font-mono font-semibold tabular-nums">
                            {service.number}.
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                            <Clock className="w-3 h-3" />
                            {service.duration}
                          </span>
                        </div>
                        <h3 className="font-display text-xl sm:text-[26px] font-bold tracking-tight leading-snug">
                          {service.title}
                        </h3>
                        <p className="text-xs sm:text-[13px] text-[#D7EDF3]/90 mt-1 line-clamp-1">
                          {service.mode}
                        </p>
                      </div>
                    </button>

                    <div className="p-5 sm:p-7 pb-4 sm:pb-5">
                      <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                        {service.summary}
                      </p>

                      <ul className="mt-4 sm:mt-5 pt-4 sm:pt-5 border-t border-slate-200/70 space-y-2.5">
                        {service.keyBenefits.slice(0, 3).map((benefit) => (
                          <li
                            key={benefit}
                            className="flex items-start gap-2.5 text-[13.5px] sm:text-sm text-[#0B3F52]"
                          >
                            <span
                              className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                                isCrimson
                                  ? 'bg-[#FDF2F2] text-[#D4261C]'
                                  : 'bg-[#EDF7FA] text-[#1587A8]'
                              }`}
                            >
                              <Check className="w-3 h-3" strokeWidth={2.5} />
                            </span>
                            <span className="leading-snug">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-5 sm:px-7 pb-5 sm:pb-7 pt-2 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigateService
                          ? onNavigateService(service.id)
                          : onSelectServiceForBooking(service.title)
                      }
                      className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-xs sm:text-sm font-semibold text-white rounded-full transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                        isCrimson
                          ? 'bg-[#D4261C] hover:bg-[#B01D15]'
                          : 'bg-[#0B3F52] hover:bg-[#1587A8]'
                      }`}
                    >
                      Explore Service
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectServiceForBooking(service.title)}
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-2 text-xs sm:text-sm font-semibold text-[#1587A8] hover:text-[#0B3F52] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <CalendarCheck className="w-4 h-4" />
                      Book Consultation
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Concise Gateway Strip to Full Services Page, Medicines & Complete 11-Condition Catalogue */}
          <div className="mt-10 sm:mt-12 rounded-[26px] sm:rounded-[28px] bg-gradient-to-br from-[#0B3F52] to-[#08303F] text-white p-6 sm:p-8 lg:p-10 grid grid-cols-1 xl:grid-cols-12 xl:items-center gap-6 xl:gap-8 shadow-[0_14px_38px_rgba(11,63,82,0.14)]">
            <div className="xl:col-span-8 max-w-2xl">
              <p className="font-mono text-xs font-semibold text-[#91DCF2] tabular-nums mb-2">
                {HEALTH_PROBLEMS.length} Health Categories in Complete Catalogue
              </p>
              <h3 className="font-display text-xl sm:text-2xl lg:text-[28px] font-medium tracking-tight leading-snug [text-wrap:balance]">
                Looking for a specific health condition, medicine details, or full catalogue?
              </h3>
              <p className="text-sm sm:text-[15px] text-[#D7EDF3]/90 leading-relaxed mt-2.5">
                Explore Digestive, Piles &amp; Fissure, Allergies, Skin &amp; Hair, Respiratory,
                Women&apos;s Health, Child Care, Bone &amp; Joint, Kidney Stones, Thyroid, and
                Mental Well-being in our structured Services Catalogue.
              </p>
            </div>

            <div className="xl:col-span-4 flex flex-wrap xl:flex-col items-center xl:items-end gap-3 sm:gap-4">
              {onNavigateServicesPage && (
                <button
                  type="button"
                  onClick={onNavigateServicesPage}
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 min-h-[44px] text-xs sm:text-sm font-semibold text-white bg-[#D4261C] hover:bg-[#B01D15] hover:-translate-y-0.5 active:scale-[0.98] rounded-full transition-all duration-200 whitespace-nowrap cursor-pointer shadow-xs"
                >
                  Open Services &amp; Full Catalogue
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              )}
              <button
                type="button"
                onClick={onOpenCaseHistory}
                className="inline-flex items-center gap-1.5 min-h-[44px] text-xs sm:text-sm font-semibold text-[#91DCF2] hover:text-white transition-colors whitespace-nowrap cursor-pointer px-1"
              >
                Pre-Visit Case Form
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
