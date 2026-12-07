import { useRef, useState } from 'react';
import {
  ArrowRight,
  Brain,
  CalendarCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Droplets,
  FileSpreadsheet,
  FlaskConical,
  HeartPulse,
  Leaf,
  MessageSquareHeart,
  Phone,
  Pill,
  Quote,
  ShieldCheck,
  Star,
  Stethoscope,
} from 'lucide-react';
import { CLINIC_ASSETS, CLINIC_INFO, type ServiceId } from '../types/clinic';
import { SERVICE_DETAILS, type ProblemSlug } from '../data/servicesAndProblems';
import { PATIENT_TESTIMONIALS } from '../components/PatientTestimonials';

interface ServicesPageProps {
  onNavigateHome: () => void;
  onNavigateService: (serviceId: ServiceId) => void;
  onNavigateProblem: (problemSlug: ProblemSlug, focusSymptom?: string) => void;
  onBookAppointment: (serviceTitle?: string) => void;
  onOpenCaseHistory: () => void;
}

const SERVICE_ICONS: Record<ServiceId, typeof Stethoscope> = {
  'homeopathic-consultation': Stethoscope,
  'personal-counselling': MessageSquareHeart,
  'stress-emotional-wellbeing': Brain,
  'individual-health-guidance': HeartPulse,
};

const HOMEOPATHIC_MEDICINE_FORMS = [
  {
    number: '01',
    title: 'Sweet Homeopathic Globules',
    icon: Pill,
    description:
      'Ultra-gentle medicated sugar globules dispensed in hygienic sealed vials. Mild, pleasant-tasting, and easy for infants, children, adults, and seniors.',
  },
  {
    number: '02',
    title: 'Constitutional Dilutions & Potencies',
    icon: Droplets,
    description:
      'Calibrated classical potencies (30C, 200C, 1M, and LM scales) selected strictly after complete constitutional case-taking to match your sensitivity and triggers.',
  },
  {
    number: '03',
    title: 'Botanical Mother Tinctures (Q)',
    icon: Leaf,
    description:
      'Standardized plant-based homeopathic tinctures used selectively to support gentle digestive tone, seasonal respiratory comfort, and natural vitality.',
  },
  {
    number: '04',
    title: 'Biochemic Tissue Salts',
    icon: FlaskConical,
    description:
      'Gentle Schuessler cell-salt tablets supporting natural mineral absorption, pediatric teething and growth, bone and joint resilience, and steady recovery.',
  },
] as const;

const MEDICINE_SAFETY_PROMISES = [
  '100% steroid-free, non-sedating, and non-habit-forming classical prescriptions',
  'Prepared hygienically in-clinic from GMP-certified authentic homeopathic pharmacies',
  'Safe to take alongside ongoing thyroid, blood pressure, or diabetes medicines',
  'Clear written dosage instructions and direct follow-up guidance on every bottle',
] as const;

const SERVICE_CLINIC_PHOTOS = [
  {
    title: 'Classical Consultation Desk',
    subtitle: 'Unhurried 45-minute constitutional case-taking in Amravati',
    image: CLINIC_ASSETS.aboutConsultation,
    alt: 'Shree Homeo Care consultation desk with homeopathic remedy vials and clinical notebook',
    spanClass: 'md:col-span-7 aspect-[16/10]',
  },
  {
    title: 'In-Clinic Remedy Dispensing',
    subtitle: 'Hygienically prepared sweet globules & calibrated potencies',
    image: CLINIC_ASSETS.galleryRemedyPrep,
    alt: 'Hygienic preparation of homeopathic globules and amber medicine vials at Shree Homeo Care',
    spanClass: 'md:col-span-5 aspect-[16/10] md:aspect-auto md:h-full',
  },
  {
    title: 'Botanical Medicines & Herbarium',
    subtitle: 'Natural plant-derived mother tinctures & gentle remedies',
    image: CLINIC_ASSETS.galleryBotanicalHerbarium,
    alt: 'Botanical herbs, amber glass dropper bottles, and natural homeopathic medicine preparations',
    spanClass: 'md:col-span-5 aspect-[16/10] md:aspect-auto md:h-full',
  },
  {
    title: 'Private Counselling Sanctuary',
    subtitle: 'Calm, sound-sheltered room for confidential personal counselling',
    image: CLINIC_ASSETS.galleryCounsellingSpace,
    alt: 'Quiet sunlit private counselling room at Shree Homeo Care in Amravati',
    spanClass: 'md:col-span-7 aspect-[16/10]',
  },
] as const;

export default function ServicesPage({
  onNavigateService,
  onBookAppointment,
  onOpenCaseHistory,
}: ServicesPageProps) {
  const [activeReviewIdx, setActiveReviewIdx] = useState(0);

  const coreServicesSectionRef = useRef<HTMLElement | null>(null);

  const scrollToCoreServices = () => {
    coreServicesSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const activeReview =
    PATIENT_TESTIMONIALS[activeReviewIdx % PATIENT_TESTIMONIALS.length];

  return (
    <div className="w-full bg-white text-[#0B3F52]">
      {/* ===================================================================== */}
      {/* SECTION 1: FULL-BLEED EDITORIAL SPLIT HERO                            */}
      {/* ===================================================================== */}
      <section className="relative w-full min-h-[78vh] lg:min-h-[84vh] flex items-end lg:items-center overflow-hidden bg-[#0B3F52] text-white pt-12 md:pt-28 lg:pt-32 pb-14 lg:pb-16">
        <img
          src={CLINIC_ASSETS.aboutConsultation}
          alt="Shree Homeo Care clinical consultation and homeopathic remedies in Amravati"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#072B38]/95 via-[#0B3F52]/80 to-[#0B3F52]/55 lg:bg-gradient-to-r lg:from-[#072B38]/35 lg:via-[#0B3F52]/80 lg:to-[#072B38]/95"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="max-w-xl lg:ml-auto lg:text-right">
            <p className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-[#91DCF2] mb-3">
              {CLINIC_INFO.consultantName} · BHMS
            </p>

            <h1 className="font-display text-[clamp(1.75rem,3vw,2.85rem)] leading-[1.12] tracking-tight text-white [text-wrap:balance]">
              <span className="font-bold block">Holistic Homeopathic</span>
              <span className="mt-2 inline-flex flex-wrap items-center lg:justify-end gap-2.5">
                <span className="bg-[#D4261C] text-white px-3.5 py-0.5 rounded-lg font-bold">
                  Clinic
                </span>
                <span className="font-normal text-[#E5F4F8]">Treatments</span>
              </span>
            </h1>

            <div
              className="w-[clamp(8.5rem,13vw,13.5rem)] h-[3px] bg-[#E43D33] rounded-full my-5 lg:ml-auto"
              aria-hidden="true"
            />

            <p className="text-[clamp(0.92rem,1.08vw,1.1rem)] text-[#D7EDF3] leading-relaxed">
              Restore lasting physical and emotional balance with trusted root-cause classical
              homeopathy, gentle medicines, and private personal counselling in Amravati.
            </p>

            <p className="mt-4 font-mono text-xs sm:text-sm text-[#91DCF2] tabular-nums">
              4 Core Services · Safe Classical Medicines · 11 Conditions Catalogue
            </p>

            <div className="mt-7 flex flex-wrap items-center lg:justify-end gap-3.5">
              <button
                type="button"
                onClick={() => onBookAppointment()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-xs sm:text-sm font-semibold text-white bg-[#D4261C] hover:bg-[#B01D15] rounded-full transition-colors whitespace-nowrap cursor-pointer shadow-md"
              >
                <CalendarCheck className="w-4 h-4" />
                Book Appointment
              </button>
              <button
                type="button"
                onClick={scrollToCoreServices}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold text-white bg-white/12 hover:bg-white/22 border border-white/25 rounded-full transition-colors whitespace-nowrap cursor-pointer"
              >
                Explore Core Services
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 2: MAIN DETAILS — WHY CHOOSE US + FLOATING APPOINTMENT CARD   */}
      {/* ===================================================================== */}
      <section className="w-full py-16 lg:py-20 bg-white">
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0 flex flex-col lg:flex-row items-start gap-12">
          <div className="text-left lg:w-[68%]">
            <p className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-[#D4261C] mb-3">
              Why Choose {CLINIC_INFO.brandName}?
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] leading-tight mb-6 [text-wrap:balance]">
              Why trust your family&apos;s health &amp; emotional well-being with us?
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600 mb-6">
              At {CLINIC_INFO.brandName}, every healing journey begins with unhurried listening and
              a complete constitutional evaluation. Led by {CLINIC_INFO.consultantName} (BHMS), our
              clinic pairs time-tested classical homeopathy with compassionate personal counselling
              to deliver gentle, natural, and long-lasting recovery.
            </p>

            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B3F52] mb-2">
              What makes our homeopathic &amp; counselling care different?
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600 mb-6">
              We do not believe in temporary symptom suppression or hurried prescriptions. Instead,
              we focus on individualized root-cause remedies, transparent guidance, and practical
              lifestyle alignment tailored to your body, sleep, digestion, and emotional stressors.
            </p>

            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B3F52] mb-2">
              A calm, private &amp; reassuring clinic experience
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              Our consultation sanctuary on Kathora Rd, Siddhivinayak Nagar, Amravati is thoughtfully designed to feel
              calm, hygienic, and strictly confidential—from attentive 45-minute initial sessions to
              steady follow-up care.
            </p>
          </div>

          {/* Elevated Floating Appointment Card */}
          <div className="w-full lg:w-[32%] lg:ml-auto flex lg:justify-end">
            <div className="rounded-3xl p-6 sm:p-7 shadow-[0_14px_40px_rgba(11,63,82,0.11)] border border-[#1587A8]/25 bg-[#FAFDFE] max-w-sm w-full">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] font-semibold text-[#D4261C] mb-3">
                Need Appointment?
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B3F52] mb-3 leading-snug">
                Speak to our homeopathic doctor today
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                In-clinic (Amravati), phone call, and WhatsApp message appointments are available
                with prior booking. Get clear treatment guidance tailored to your concern.
              </p>

              <div className="space-y-3.5 mb-6">
                <div className="flex gap-3 items-center">
                  <Phone className="h-4 w-4 text-[#1587A8] shrink-0" />
                  <a
                    href={`tel:+91${CLINIC_INFO.phoneRaw}`}
                    className="text-sm font-semibold text-[#0B3F52] hover:text-[#D4261C] transition-colors tabular-nums"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </div>
                <div className="flex gap-3 items-center">
                  <Clock className="h-4 w-4 text-[#1587A8] shrink-0" />
                  <span className="text-sm text-slate-700">Mon – Sat • 10:00 AM – 8:00 PM</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onBookAppointment()}
                className="w-full bg-[#D4261C] hover:bg-[#B01D15] text-white text-sm font-semibold px-5 py-3 rounded-full flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                Book Consultation
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onOpenCaseHistory}
                className="mt-3 w-full inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#1587A8] hover:text-[#0B3F52] transition-colors cursor-pointer py-1"
              >
                <FileSpreadsheet className="w-3.5 h-3.5" />
                Fill Pre-Visit Case History First
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 3: MAIN SERVICE DETAILS — FOUR CORE CLINICAL SERVICES         */}
      {/* ===================================================================== */}
      <section
        ref={coreServicesSectionRef}
        id="core-services"
        className="relative w-full py-16 lg:py-24 bg-[#F4FAFC] overflow-hidden border-y border-slate-200/70 scroll-mt-20"
      >
        <div className="relative z-10 w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="mb-8">
            <p className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-[#D4261C] mb-2.5">
              Our Main Services
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] leading-tight [text-wrap:balance]">
              Four Core Homeopathic &amp; Counselling Services in Amravati
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {SERVICE_DETAILS.map((service) => {
              const Icon = SERVICE_ICONS[service.id];
              const isCrimson = service.accentTone === 'crimson';

              return (
                <article
                  key={service.id}
                  className="group flex flex-col justify-between rounded-2xl border border-[#1587A8]/25 bg-white/90 backdrop-blur-md p-6 shadow-[0_6px_24px_rgba(11,63,82,0.06)] hover:shadow-[0_12px_32px_rgba(11,63,82,0.12)] hover:border-[#0B3F52]/55 transition-all"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="flex items-center justify-center w-13 h-13 rounded-full border border-[#1587A8]/35 bg-[#EDF7FA] group-hover:bg-[#0B3F52] group-hover:border-[#0B3F52] transition-colors shrink-0">
                        <Icon className="w-5 h-5 text-[#0B3F52] group-hover:text-white transition-colors" />
                      </div>
                      <span className="font-mono text-[11px] font-semibold text-[#1587A8] tabular-nums text-right">
                        {service.number}. · {service.duration.split('·')[0].trim()}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[#0B3F52] leading-snug mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{service.summary}</p>

                    <ul className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                      {service.keyBenefits.slice(0, 2).map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-start gap-2 text-xs sm:text-[13px] text-[#0B3F52]"
                        >
                          <Check
                            className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${
                              isCrimson ? 'text-[#D4261C]' : 'text-[#1587A8]'
                            }`}
                          />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 pt-3 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigateService(service.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold border border-[#0B3F52]/75 text-[#0B3F52] hover:text-white hover:bg-[#0B3F52] hover:border-[#0B3F52] px-4 py-1.5 rounded-full transition-colors cursor-pointer"
                    >
                      View Full Details
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onBookAppointment(service.title)}
                      className="text-xs font-semibold text-[#D4261C] hover:underline cursor-pointer"
                    >
                      Book Slot
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 4: HOMEOPATHIC MEDICINES & REMEDY CARE                        */}
      {/* ===================================================================== */}
      <section className="w-full py-16 lg:py-24 bg-white border-b border-slate-100">
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Sticky Overview + Featured Medicine Photo */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-[#D4261C] mb-2">
                  Homeopathic Medicines
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] leading-tight [text-wrap:balance]">
                  Gentle, Authentic Classical Medicines Prepared With Care
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-3">
                  At {CLINIC_INFO.brandName}, every remedy is selected individually after
                  understanding your physical constitution and emotional state—dispensed cleanly in
                  exact minimal doses so healing happens naturally without harsh side effects.
                </p>
              </div>

              <div className="rounded-3xl overflow-hidden border border-slate-200/80 shadow-[0_12px_36px_rgba(11,63,82,0.09)] aspect-[16/11] bg-[#EDF7FA]">
                <img
                  src={CLINIC_ASSETS.heroMainCircle}
                  alt="Authentic classical homeopathic amber dropper bottles, sweet white globules, and natural remedies"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Clean Medicine Safety Checklist */}
              <div className="rounded-2xl bg-[#F8FBFD] border border-slate-200/80 p-5 sm:p-6">
                <div className="flex items-center gap-2.5 mb-3.5">
                  <ShieldCheck className="w-5 h-5 text-[#1587A8] shrink-0" />
                  <h3 className="font-display text-base font-bold text-[#0B3F52]">
                    Our Clinical Medicine Standards
                  </h3>
                </div>
                <ul className="space-y-2.5">
                  {MEDICINE_SAFETY_PROMISES.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#0B3F52]/90 leading-relaxed"
                    >
                      <Check className="w-4 h-4 text-[#D4261C] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right 2x2 Medicine Forms Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {HOMEOPATHIC_MEDICINE_FORMS.map((med) => {
                const MedIcon = med.icon;
                return (
                  <div
                    key={med.number}
                    className="rounded-2xl bg-[#FAFDFE] border border-slate-200/85 p-6 flex flex-col justify-between shadow-[0_4px_20px_rgba(11,63,82,0.04)]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <div className="w-12 h-12 rounded-2xl bg-[#0B3F52] text-white flex items-center justify-center shrink-0">
                          <MedIcon className="w-5 h-5" />
                        </div>
                        <span className="font-mono text-xs font-semibold text-[#1587A8] tabular-nums">
                          {med.number}.
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#0B3F52] leading-snug mb-2.5">
                        {med.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{med.description}</p>
                    </div>
                  </div>
                );
              })}

              {/* Classical Homeopathy Highlights Strip */}
              <div className="sm:col-span-2 rounded-2xl bg-[#0B3F52] text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div>
                  <p className="font-mono text-xs text-[#91DCF2] mb-1">
                    Classical Homeopathy Highlights
                  </p>
                  <p className="font-display text-lg font-bold leading-snug">
                    Whole-person care · Minimal effective dose · Side-effect free · Long-term relief
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onBookAppointment()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#D4261C] hover:bg-[#B01D15] rounded-full transition-colors whitespace-nowrap cursor-pointer shrink-0 self-start sm:self-auto"
                >
                  <CalendarCheck className="w-4 h-4" />
                  Book Consultation
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 5: MAIN CLINIC & MEDICINE PHOTOS SHOWCASE                     */}
      {/* ===================================================================== */}
      <section className="w-full py-16 lg:py-20 bg-[#F8FBFD] border-b border-slate-100">
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-[#D4261C] mb-2">
                Inside {CLINIC_INFO.brandName} · Clinic &amp; Dispensary Photos
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] [text-wrap:balance]">
                A glimpse into our consultation sanctuary &amp; remedy dispensary
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md leading-relaxed">
              Designed for warmth, hygiene, and strict patient privacy on Kathora Rd, Amravati.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
            {SERVICE_CLINIC_PHOTOS.map((photo) => (
              <figure
                key={photo.title}
                className={`group relative rounded-3xl overflow-hidden bg-[#0B3F52] shadow-[0_10px_30px_rgba(11,63,82,0.08)] ${photo.spanClass}`}
              >
                <img
                  src={photo.image}
                  alt={photo.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#072B38]/85 via-[#072B38]/20 to-transparent"
                  aria-hidden="true"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
                  <p className="font-display text-lg sm:text-xl font-bold leading-snug">
                    {photo.title}
                  </p>
                  <p className="text-xs sm:text-sm text-[#D7EDF3] mt-0.5">{photo.subtitle}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 6: PATIENT EXPERIENCES & TRUST STRIP                          */}
      {/* ===================================================================== */}
      <section className="w-full py-16 lg:py-20 bg-[#F8FBFD]">
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
            <div className="max-w-xl">
              <p className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-[#D4261C] mb-2">
                Patient Experiences
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] leading-tight">
                Real journeys, gentle recovery.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2">
                What patients and families share about their healing experience at{' '}
                {CLINIC_INFO.brandName}, Amravati.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 sm:gap-6">
              {[
                { value: '4.9/5', label: 'Patient Trust' },
                { value: '11+', label: 'Specialties' },
                { value: '100%', label: 'Private Care' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white rounded-2xl border border-slate-200/80 px-4 py-3.5 text-center"
                >
                  <p className="font-mono text-lg sm:text-xl font-bold text-[#0B3F52] tabular-nums">
                    {stat.value}
                  </p>
                  <p className="text-[11px] font-medium text-slate-500 mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200/85 p-6 sm:p-8 lg:p-10 shadow-[0_10px_34px_rgba(11,63,82,0.06)]">
            <div className="flex items-center justify-between gap-4 mb-5">
              <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star
                    key={star}
                    className="w-4 h-4 fill-[#D4261C] text-[#D4261C]"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <Quote className="w-7 h-7 text-[#D3ECF5]" aria-hidden="true" />
            </div>

            <blockquote className="font-display text-lg sm:text-xl lg:text-2xl font-medium text-[#0B3F52] leading-relaxed">
              &ldquo;{activeReview.quote}&rdquo;
            </blockquote>

            <div className="mt-7 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-display text-sm sm:text-base font-bold text-[#0B3F52]">
                  {activeReview.name}
                </p>
                <p className="text-xs text-[#1587A8] font-medium mt-0.5">
                  {activeReview.concern} · {activeReview.roleAndArea}
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    setActiveReviewIdx(
                      (prev) =>
                        (prev - 1 + PATIENT_TESTIMONIALS.length) %
                        PATIENT_TESTIMONIALS.length
                    )
                  }
                  aria-label="Previous patient review"
                  className="w-10 h-10 rounded-full bg-[#F8FBFD] border border-slate-200 hover:bg-[#0B3F52] hover:border-[#0B3F52] hover:text-white hover:-translate-y-0.5 active:scale-95 text-[#0B3F52] shadow-xs flex items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1587A8]"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-1.5">
                  {PATIENT_TESTIMONIALS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveReviewIdx(idx)}
                      aria-label={`View review ${idx + 1}`}
                      className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                        idx === activeReviewIdx
                          ? 'w-6 bg-[#D4261C]'
                          : 'w-2 bg-slate-300 hover:bg-slate-400'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setActiveReviewIdx((prev) => (prev + 1) % PATIENT_TESTIMONIALS.length)
                  }
                  aria-label="Next patient review"
                  className="w-10 h-10 rounded-full bg-[#D4261C] hover:bg-[#B01D15] hover:-translate-y-0.5 active:scale-95 text-white shadow-xs flex items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D4261C]"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
