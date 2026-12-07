import { useState } from 'react';
import {
  ArrowRight,
  Award,
  CalendarCheck,
  Check,
  ChevronDown,
  Clock,
  FileSpreadsheet,
  GraduationCap,
  HeartHandshake,
  Languages,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { CLINIC_ASSETS, CLINIC_INFO, SPECIALIZATION_CATEGORIES } from '../types/clinic';

interface AboutPageProps {
  onNavigateHome: () => void;
  onNavigateConsultant?: () => void;
  onBookAppointment: () => void;
  onOpenCaseHistory: () => void;
  onNavigateHomeSection: (sectionId: string) => void;
}

const CONSULTATION_STEPS = [
  {
    number: '01',
    title: 'Unhurried Constitutional Case-Taking',
    duration: '45 min initial session',
    description:
      'Rather than focusing solely on a single isolated symptom, Dr. Rani maps your full health story—chief complaints, sleep rhythm, thermal sensitivity, digestion, emotional triggers, and family history.',
    highlights: [
      'Physical modalities (weather, time of day, food sensitivities)',
      'Emotional and stress patterns linked with physical flare-ups',
      'Review of prior lab reports and ongoing prescriptions',
    ],
  },
  {
    number: '02',
    title: 'Individualized Classical Remedy Selection',
    duration: 'Tailored single-remedy matching',
    description:
      'Using classical homeopathic principles, one carefully matched constitutional remedy and potency is chosen to stimulate your body’s own self-regulating response without harsh chemical suppression.',
    highlights: [
      'Pure, gentle globules and liquid dilutions suited for all ages',
      'Non-habit-forming and free from steroid or sedative dependence',
      'Clear written dosage instructions and simple dietary guidance',
    ],
  },
  {
    number: '03',
    title: 'Compassionate Personal Counselling',
    duration: 'Integrated mind–body guidance',
    description:
      'Many recurring migraines, skin flares, digestive troubles, and sleep issues carry an emotional weight. Every visit offers a confidential space to unpack daily stress and build steady coping habits.',
    highlights: [
      'Private, judgment-free one-on-one conversation',
      'Practical grounding strategies for anxiety, burnout, or life transitions',
      'Respectful support in English, Hindi, or Marathi',
    ],
  },
  {
    number: '04',
    title: 'Structured Follow-Up & Long-Term Recovery',
    duration: '20 min scheduled reviews',
    description:
      'Healing chronic conditions is a measured journey. Scheduled follow-ups—either at our Amravati clinic or via phone call and WhatsApp—allow remedies and potencies to evolve gently as your health stabilizes.',
    highlights: [
      'Objective tracking of symptom frequency, sleep quality, and energy',
      'Gradual tapering of remedy frequency as resilience strengthens',
      'Direct WhatsApp clinic desk coordination for follow-up scheduling',
    ],
  },
] as const;

const CLINICAL_PILLARS = [
  {
    number: '01',
    title: 'Classical Constitutional Method',
    detail:
      'We follow Hahnemannian classical homeopathy—treating the whole person rather than handing out multi-drug mixtures or temporary symptom suppressors.',
  },
  {
    number: '02',
    title: 'Mind & Body Under One Roof',
    detail:
      'Emotional strain and physical illness rarely exist separately. Pairing homeopathic prescribing with personal counselling leads to deeper, steadier relief.',
  },
  {
    number: '03',
    title: 'Safe Across Every Generation',
    detail:
      'From infants with recurrent tonsillitis to adults managing hormonal or respiratory concerns and seniors seeking gentle joint relief, every potency is calibrated for safety.',
  },
  {
    number: '04',
    title: 'Strict Confidentiality & Dignity',
    detail:
      'Every clinical case record and personal counselling conversation is treated with uncompromising medical privacy and respect.',
  },
  {
    number: '05',
    title: 'Transparent Care & Realistic Timelines',
    detail:
      'We explain what classical homeopathy can realistically support, expected review intervals, and when collaborative conventional medical care is advisable.',
  },
  {
    number: '06',
    title: 'In-Clinic, Call & WhatsApp Accessibility',
    detail:
      'Patients in Amravati visit our sunlit Kathora Rd clinic, while families across Maharashtra and beyond consult seamlessly through scheduled phone call and WhatsApp appointments.',
  },
] as const;

const APPROACH_COMPARISON = [
  {
    aspect: 'Primary Clinical Goal',
    classical: 'Identify and correct underlying constitutional susceptibility for lasting balance',
    conventionalSuppression: 'Short-term masking of surface symptoms while triggers remain active',
  },
  {
    aspect: 'Consultation Length',
    classical: '45-minute unhurried initial evaluation covering mind, body, and lifestyle',
    conventionalSuppression: 'Brief checklist visits focused only on an isolated organ complaint',
  },
  {
    aspect: 'Prescription Style',
    classical: 'Individualized gentle remedy matched specifically to your constitution',
    conventionalSuppression: 'Standardized one-size-fits-all template prescriptions',
  },
  {
    aspect: 'Emotional Context',
    classical: 'Stress, grief, sleep, and temperament actively integrated into care',
    conventionalSuppression: 'Emotional factors often left unaddressed alongside physical care',
  },
  {
    aspect: 'Suitability for Families',
    classical: 'Sweet, gentle, non-habit-forming remedies safe for children and seniors',
    conventionalSuppression: 'May carry drowsiness, gastric irritation, or rebound flare-ups',
  },
] as const;

const PATIENT_FAQS = [
  {
    question: 'What happens during my first visit to Shree Homeo Care?',
    answer:
      'Your first appointment takes around 45 minutes. Dr. Rani Chaudhary listens thoroughly to your primary health concern, medical history, sleep and dietary habits, weather sensitivities, and emotional stressors before preparing your individualized homeopathic remedy and care plan.',
  },
  {
    question: 'Can I continue my existing medicines alongside homeopathic treatment?',
    answer:
      'Yes. We never ask patients to abruptly stop essential prescribed medications such as thyroid, blood pressure, or diabetes medicines. Classical homeopathic remedies work gently alongside ongoing care, and any adjustments are always coordinated safely over time.',
  },
  {
    question: 'Is classical homeopathy safe for children, expectant mothers, and seniors?',
    answer:
      'Yes. Homeopathic potencies are ultra-gentle, non-toxic, and administered in mild sweet globules or diluted drops, making them comfortable and well-tolerated for toddlers, school-age children, women across hormonal milestones, and elderly patients.',
  },
  {
    question: 'Do I need to book separate visits for counselling and homeopathy?',
    answer:
      'No. If you are navigating chronic stress, anxiety, sleep disruption, or psychosomatic symptoms, Dr. Rani integrates supportive personal counselling naturally within your consultation—or you can book a dedicated 45-minute Personal Counselling session.',
  },
  {
    question: 'Can patients outside Amravati consult Dr. Rani Chaudhary online?',
    answer:
      'Yes. Scheduled phone call and WhatsApp message consultations are available by appointment for patients across Maharashtra and India. You can also submit your Pre-Visit Case History form online beforehand so your consultation starts with complete context.',
  },
  {
    question: 'How should I prepare before my consultation?',
    answer:
      'Bring or keep handy any recent blood tests, prescriptions, or allergy reports. Completing our online Pre-Visit Case History Form takes about 5 minutes and helps Dr. Rani review your constitutional details even before your session begins.',
  },
] as const;

export default function AboutPage({
  onNavigateConsultant,
  onBookAppointment,
  onOpenCaseHistory,
  onNavigateHomeSection,
}: AboutPageProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const markImgError = (key: string) =>
    setImgErrors((prev) => ({
      ...prev,
      [key]: true,
    }));

  return (
    <div className="w-full bg-white text-[#0B3F52]">
      {/* HERO BANNER — Full-Bleed Homeopathic Remedies Backdrop */}
      <section className="relative w-full overflow-hidden bg-[#0B3F52] text-white pt-10 pb-16 sm:pt-14 sm:pb-20 md:pt-28 lg:pt-36 lg:pb-24">
        {!imgErrors.heroBg && (
          <img
            src={CLINIC_ASSETS.heroMainCircle}
            alt="Classical homeopathic amber glass dropper bottles, white globules, and natural remedies"
            referrerPolicy="no-referrer"
            onError={() => markImgError('heroBg')}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#072B38]/95 via-[#0B3F52]/82 to-[#0B3F52]/60 lg:bg-gradient-to-r lg:from-[#072B38]/95 lg:via-[#0B3F52]/84 lg:to-[#072B38]/45"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <p className="text-xs sm:text-sm font-semibold text-[#91DCF2] mb-3">
                About Our Clinic · {CLINIC_INFO.clinicName}
              </p>

              <h1 className="font-display text-[clamp(1.75rem,3vw,2.85rem)] leading-[1.12] tracking-tight text-white [text-wrap:balance]">
                <span className="font-bold block">Care that understands you,</span>
                <span className="font-normal text-[#E5F4F8] block mt-1">
                  Not just your symptoms
                </span>
              </h1>

              {/* Exact Home Hero Horizontal Vermilion Accent Rule */}
              <div
                className="w-[clamp(8.5rem,13vw,13.5rem)] h-[3px] bg-[#E43D33] rounded-full my-4 sm:my-5"
                aria-hidden="true"
              />

              <p className="font-display text-[clamp(1rem,1.45vw,1.35rem)] font-semibold text-white tracking-tight mb-2.5">
                Classical constitutional homeopathy &amp; compassionate personal counselling
              </p>

              <p className="text-[clamp(0.875rem,1.05vw,1.1rem)] text-[#D7EDF3]/90 leading-relaxed max-w-2xl">
                At <strong className="font-semibold text-white">{CLINIC_INFO.brandName}</strong> in{' '}
                {CLINIC_INFO.location}, led by{' '}
                <strong className="font-semibold text-white">{CLINIC_INFO.consultantName}</strong>,
                every consultation is an unhurried partnership. Rather than masking recurring
                discomfort temporarily, our clinic looks closely at your physical constitution,
                sleep rhythm, sensitivities, and emotional well-being to deliver gentle, lasting
                healing for children, adults, and seniors alike.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onBookAppointment}
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 xl:px-7 py-2.5 sm:py-3 text-xs sm:text-sm xl:text-[15px] font-semibold text-white bg-[#D4261C] hover:bg-[#B01D15] rounded-full transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4" />
                  Book a Consultation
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

            {/* Quiet Quantitative Clinical Facts Grid */}
            <div className="lg:col-span-5">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/15 pt-6 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0">
                <div>
                  <dt className="text-xs text-[#A5D7E6]">Initial Case-Taking</dt>
                  <dd className="font-display text-2xl sm:text-3xl font-bold text-white font-mono tabular-nums mt-1">
                    45 min
                  </dd>
                  <p className="text-xs text-[#CBE7F0] mt-1">
                    Unhurried constitutional evaluation
                  </p>
                </div>
                <div>
                  <dt className="text-xs text-[#A5D7E6]">Care Modalities</dt>
                  <dd className="font-display text-2xl sm:text-3xl font-bold text-white font-mono tabular-nums mt-1">
                    Clinic, Call &amp; Chat
                  </dd>
                  <p className="text-xs text-[#CBE7F0] mt-1">
                    Amravati clinic, phone call &amp; WhatsApp
                  </p>
                </div>
                <div>
                  <dt className="text-xs text-[#A5D7E6]">Languages Spoken</dt>
                  <dd className="font-display text-lg sm:text-xl font-bold text-white mt-1">
                    English · Hindi · Marathi
                  </dd>
                  <p className="text-xs text-[#CBE7F0] mt-1">
                    Comfortable, clear family dialogue
                  </p>
                </div>
                <div>
                  <dt className="text-xs text-[#A5D7E6]">Clinical Registry</dt>
                  <dd className="font-display text-lg sm:text-xl font-bold text-white mt-1">
                    BHMS Registered
                  </dd>
                  <p className="text-xs text-[#CBE7F0] mt-1">
                    Maharashtra Council of Homoeopathy
                  </p>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 1: OUR CLINIC STORY & HEALING PHILOSOPHY (Matches Home About Editorial Scale) */}
      <section id="about-story" className="w-full py-20 lg:py-28 bg-white scroll-mt-32">
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500">
                <span className="font-mono font-semibold text-[#D4261C]">01.</span>
                <span className="font-semibold text-[#D4261C]">About Our Clinic</span>
                <span aria-hidden="true">·</span>
                <span>{CLINIC_INFO.clinicName}</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] leading-[1.15] [text-wrap:balance]">
                Care that understands you, not just your symptoms
              </h2>

              <div className="space-y-4 text-[14.5px] sm:text-[15px] text-[#1D4E63] leading-relaxed max-w-2xl">
                <p>
                  At <strong className="font-semibold text-[#0B3F52]">{CLINIC_INFO.brandName}</strong>{' '}
                  in {CLINIC_INFO.location}, we believe genuine recovery begins with unhurried
                  listening. Every consultation combines classical constitutional homeopathy with
                  compassionate personal counselling so both physical discomfort and emotional
                  stressors are addressed together under one calm roof.
                </p>
                <p>
                  Two people experiencing migraines, allergic sinusitis, PCOS, thyroid imbalance,
                  or eczema rarely carry the same triggers. Instead of temporary symptom
                  suppression or standardized multi-remedy templates, our clinic evaluates your
                  constitution, sleep pattern, thermal sensitivity, food preferences, and daily
                  rhythm—offering individualized, side-effect-free healing for children, adults,
                  and seniors alike.
                </p>
                <p>
                  Designed as a peaceful sanctuary on Kathora Rd, Siddhivinayak Nagar in Amravati—and equally
                  accessible through scheduled phone call and WhatsApp appointments—
                  {CLINIC_INFO.brandName} gives families a dignified space where every concern is
                  heard patiently and treated with medical transparency and strict confidentiality.
                </p>
              </div>

              <div className="pt-5 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#0B3F52]">Our Mission</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-1.5">
                    To provide authentic classical homeopathy and respectful personal counselling
                    that restore lasting constitutional health without harsh side effects.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#0B3F52]">Our Promise</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-1.5">
                    Every patient is heard without haste, guided with clinical transparency, and
                    supported with complete confidentiality at every step.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Asymmetric Dual Visual Layout */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
              <div className="sm:col-span-7 rounded-[28px] overflow-hidden bg-[#EDF7FA] aspect-[4/5]">
                {!imgErrors.storyMain ? (
                  <img
                    src={CLINIC_ASSETS.aboutConsultation}
                    alt="Shree Homeo Care consultation desk with classical remedy vials and handwritten clinical notes"
                    referrerPolicy="no-referrer"
                    onError={() => markImgError('storyMain')}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-6 text-center bg-[#EDF7FA] text-[#0B3F52] font-display font-semibold">
                    Classical Consultation Desk
                  </div>
                )}
              </div>

              <div className="sm:col-span-5 flex flex-col gap-5 sm:mt-10">
                <div className="rounded-[24px] overflow-hidden bg-[#FDF2F2] aspect-square">
                  {!imgErrors.storyInset ? (
                    <img
                      src={CLINIC_ASSETS.heroMainCircle}
                      alt="Classical amber glass homeopathic bottles, white globules, and botanical remedies"
                      referrerPolicy="no-referrer"
                      onError={() => markImgError('storyInset')}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-6 text-center bg-[#FDF2F2] text-[#D4261C] font-display font-semibold">
                      Gentle Constitutional Remedies
                    </div>
                  )}
                </div>

                <div className="rounded-[24px] bg-[#F8FBFD] border border-slate-200/80 p-6">
                  <p className="font-display text-sm font-bold text-[#0B3F52]">
                    Whole-Person Care Since Day One
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2">
                    Carefully selected single-remedy prescriptions paired with realistic lifestyle
                    and emotional rhythm guidance for Amravati families.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 2: IN-DEPTH CONSULTANT PROFILE — DR. RANI CHAUDHARY */}
      <section
        id="about-consultant"
        className="w-full py-20 lg:py-28 bg-[#F8FBFD] border-y border-slate-100 scroll-mt-32"
      >
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            {/* Left Portrait Column */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="relative rounded-[36px] overflow-hidden bg-[#EDF7FA] aspect-[4/5] w-full">
                {!imgErrors.consultant ? (
                  <img
                    src={CLINIC_ASSETS.consultantPortrait}
                    alt={`${CLINIC_INFO.consultantName}, ${CLINIC_INFO.designation}`}
                    referrerPolicy="no-referrer"
                    onError={() => markImgError('consultant')}
                    className="w-full h-full object-cover object-[50%_20%]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#0B3F52] to-[#1587A8] text-white">
                    <GraduationCap className="w-12 h-12 mb-3 opacity-85" />
                    <p className="font-display text-xl font-bold">{CLINIC_INFO.consultantName}</p>
                    <p className="text-sm text-slate-200 mt-1">{CLINIC_INFO.qualification}</p>
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B3F52]/92 via-[#0B3F52]/50 to-transparent p-7 text-white">
                  <p className="font-display text-xl font-bold">{CLINIC_INFO.consultantName}</p>
                  <p className="text-xs sm:text-sm text-[#D1ECF4] mt-0.5">
                    {CLINIC_INFO.designation}
                  </p>
                </div>
              </div>

              {/* Clean Clinical Note */}
              <div className="rounded-[24px] bg-white border border-slate-200/80 p-6">
                <p className="text-sm text-[#0B3F52] italic leading-relaxed">
                  “When a patient finally feels listened to without being interrupted or rushed,
                  half the healing space is already created. The right constitutional remedy then
                  works with far greater clarity.”
                </p>
                <p className="text-xs font-semibold text-[#1587A8] mt-3">
                  — {CLINIC_INFO.consultantName}, BHMS
                </p>
              </div>
            </div>

            {/* Right Deep Biography & Credentials */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500">
                  <span className="font-mono font-semibold text-[#D4261C]">02.</span>
                  <span className="font-semibold text-[#D4261C]">Chief Consultant</span>
                  <span aria-hidden="true">·</span>
                  <span>{CLINIC_INFO.brandName}</span>
                  <span aria-hidden="true">·</span>
                  <span>{CLINIC_INFO.location}</span>
                </div>

                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] mt-2 [text-wrap:balance]">
                  Meet {CLINIC_INFO.consultantName}
                </h2>
                <p className="text-base font-medium text-[#1587A8] mt-1.5">
                  {CLINIC_INFO.designation}
                </p>

                <div className="mt-6 space-y-4 text-[15px] text-slate-600 leading-relaxed max-w-2xl">
                  <p>
                    <strong className="font-semibold text-[#0B3F52]">
                      {CLINIC_INFO.consultantName}
                    </strong>{' '}
                    is a registered classical homeopathic physician (BHMS) dedicated to thoughtful,
                    evidence-conscious constitutional prescribing and supportive personal
                    counselling. Her clinical practice centers on uncovering the deeper physical
                    and emotional roots behind long-standing health concerns.
                  </p>
                  <p>
                    Patients across Amravati and online consult her for chronic respiratory
                    allergies, recurrent migraines, skin and scalp conditions, women’s hormonal
                    health (PCOS, thyroid, perimenopause), gentle pediatric immunity support, and
                    stress-related emotional fatigue.
                  </p>
                </div>

                {/* Structured Credentials & Practice Matrix */}
                <dl className="mt-8 divide-y divide-slate-200 border-y border-slate-200 text-sm">
                  <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                    <dt className="font-medium text-slate-500 flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-[#1587A8] shrink-0" />
                      Medical Qualification
                    </dt>
                    <dd className="sm:col-span-2 font-medium text-[#0B3F52]">
                      {CLINIC_INFO.qualification}
                    </dd>
                  </div>

                  <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                    <dt className="font-medium text-slate-500 flex items-center gap-2">
                      <Award className="w-4 h-4 text-[#D4261C] shrink-0" />
                      Council Registration
                    </dt>
                    <dd className="sm:col-span-2 font-medium text-[#0B3F52]">
                      {CLINIC_INFO.registration}
                    </dd>
                  </div>

                  <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                    <dt className="font-medium text-slate-500 flex items-center gap-2">
                      <HeartHandshake className="w-4 h-4 text-[#1587A8] shrink-0" />
                      Clinical Focus Areas
                    </dt>
                    <dd className="sm:col-span-2 text-slate-700">
                      {SPECIALIZATION_CATEGORIES.map((cat) => cat.label).join(' · ')}
                    </dd>
                  </div>

                  <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                    <dt className="font-medium text-slate-500 flex items-center gap-2">
                      <Languages className="w-4 h-4 text-[#D4261C] shrink-0" />
                      Consultation Languages
                    </dt>
                    <dd className="sm:col-span-2 text-slate-700">
                      English, Hindi, and Marathi (In-Clinic, Call &amp; WhatsApp Consultations)
                    </dd>
                  </div>

                  <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                    <dt className="font-medium text-slate-500 flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#1587A8] shrink-0" />
                      Clinic Location
                    </dt>
                    <dd className="sm:col-span-2 text-slate-700">{CLINIC_INFO.fullAddress}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onBookAppointment}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1587A8] hover:bg-[#0F6A85] rounded-full transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4" />
                  Schedule with Dr. Rani
                </button>
                <a
                  href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
                    `Hello ${CLINIC_INFO.brandName}, I would like to inquire about consulting ${CLINIC_INFO.consultantName}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B3F52] bg-white border border-slate-200 hover:bg-[#EDF7FA] rounded-full transition-colors duration-150 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#1587A8]" />
                  WhatsApp Clinic Desk
                </a>
                {onNavigateConsultant && (
                  <button
                    type="button"
                    onClick={onNavigateConsultant}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D4261C] hover:text-[#9E1A13] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    View Full Doctor Profile
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 3: HOW WE TREAT — 4-STEP CLINICAL JOURNEY */}
      <section id="about-process" className="w-full py-20 lg:py-28 bg-white scroll-mt-32">
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 mb-2">
                <span className="font-mono font-semibold text-[#D4261C]">03.</span>
                <span className="font-semibold text-[#D4261C]">How We Treat</span>
                <span aria-hidden="true">·</span>
                <span>Patient Journey</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] [text-wrap:balance]">
                Four thoughtful stages from your first visit to sustained recovery
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
              Every appointment follows a calm, structured methodology so you always understand your
              remedy, timeline, and follow-up milestones.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {CONSULTATION_STEPS.map((step, index) => {
              const isWarmTint = index % 2 === 1;
              return (
                <article
                  key={step.number}
                  className={`rounded-[28px] p-7 sm:p-9 border transition-colors ${
                    isWarmTint
                      ? 'bg-[#FDF6F6] border-[#F6DFDE]'
                      : 'bg-[#F5FAFC] border-[#DCEEF5]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4 mb-4">
                    <span
                      className={`font-mono text-2xl font-bold tabular-nums ${
                        isWarmTint ? 'text-[#D4261C]' : 'text-[#1587A8]'
                      }`}
                    >
                      {step.number}.
                    </span>
                    <span className="font-mono text-xs text-slate-500 tabular-nums">
                      {step.duration}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#0B3F52]">{step.title}</h3>
                  <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed mt-3">
                    {step.description}
                  </p>

                  <ul className="mt-5 pt-5 border-t border-slate-200/70 space-y-2.5">
                    {step.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#0B3F52]"
                      >
                        <Check
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            isWarmTint ? 'text-[#D4261C]' : 'text-[#1587A8]'
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CHAPTER 4: CLINICAL STANDARDS & CLASSICAL DIFFERENCE */}
      <section
        id="about-standards"
        className="w-full py-20 lg:py-28 bg-[#F8FBFD] border-y border-slate-100 scroll-mt-32"
      >
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="max-w-2xl mb-14">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 mb-2">
              <span className="font-mono font-semibold text-[#D4261C]">04.</span>
              <span className="font-semibold text-[#D4261C]">Clinical Standards</span>
              <span aria-hidden="true">·</span>
              <span>Why Families Trust Us</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] [text-wrap:balance]">
              Six principles that guide every prescription and conversation
            </h2>
          </div>

          {/* Open Editorial Numbered Grid (No Cliché Icon-on-Top Cards) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10 pb-16 border-b border-slate-200/80">
            {CLINICAL_PILLARS.map((pillar) => (
              <div key={pillar.number} className="space-y-2.5">
                <span className="font-mono text-xs font-semibold text-[#1587A8] tabular-nums">
                  {pillar.number} / 06
                </span>
                <h3 className="font-display text-lg font-bold text-[#0B3F52]">{pillar.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{pillar.detail}</p>
              </div>
            ))}
          </div>

          {/* Classical Constitutional Homeopathy Comparison Table */}
          <div className="mt-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-semibold text-[#1587A8]">Clinical Perspective</p>
                <h3 className="font-display text-2xl font-bold text-[#0B3F52] mt-1">
                  Classical Constitutional Care vs. Quick Symptom Suppression
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigateHomeSection('services')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D4261C] hover:text-[#9E1A13] transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
              >
                Explore Our Clinical Services
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-x-auto rounded-[24px] border border-slate-200/90 bg-white">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-200 bg-[#EDF7FA]/60">
                    <th className="py-4 px-6 text-xs font-semibold text-slate-600 w-[24%]">
                      Care Dimension
                    </th>
                    <th className="py-4 px-6 text-xs font-semibold text-[#0B3F52] w-[38%]">
                      {CLINIC_INFO.brandName} Classical Approach
                    </th>
                    <th className="py-4 px-6 text-xs font-semibold text-slate-500 w-[38%]">
                      Short-Term Symptom Suppression
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80 text-sm">
                  {APPROACH_COMPARISON.map((row) => (
                    <tr key={row.aspect} className="align-top">
                      <td className="py-4 px-6 font-semibold text-[#0B3F52]">{row.aspect}</td>
                      <td className="py-4 px-6 text-[#0B3F52] bg-[#F8FBFD]/60">
                        <span className="inline-flex items-start gap-2">
                          <ShieldCheck className="w-4 h-4 text-[#1587A8] shrink-0 mt-0.5" />
                          <span>{row.classical}</span>
                        </span>
                      </td>
                      <td className="py-4 px-6 text-slate-500">{row.conventionalSuppression}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 5: INSIDE OUR AMRAVATI SANCTUARY */}
      <section id="about-sanctuary" className="w-full py-20 lg:py-28 bg-white scroll-mt-32">
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 mb-2">
                <span className="font-mono font-semibold text-[#D4261C]">05.</span>
                <span className="font-semibold text-[#D4261C]">Our Sanctuary</span>
                <span aria-hidden="true">·</span>
                <span>{CLINIC_INFO.location}</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] [text-wrap:balance]">
                A calm, sunlit clinic built for private family conversations
              </h2>
            </div>

            <div className="text-sm text-slate-600 max-w-md space-y-1">
              <p className="font-semibold text-[#0B3F52]">{CLINIC_INFO.fullAddress}</p>
              <p className="font-mono text-xs tabular-nums text-[#1587A8]">
                Mon – Sat: 10:00 AM – 01:30 PM &amp; 05:00 PM – 08:30 PM
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            <figure className="md:col-span-5 flex flex-col">
              <div className="rounded-[28px] overflow-hidden bg-[#EDF7FA] h-[290px] sm:h-[340px]">
                {!imgErrors.sanctuary1 ? (
                  <img
                    src={CLINIC_ASSETS.galleryClinicReception}
                    alt="Shree Homeo Care sunlit waiting sanctuary in Amravati"
                    referrerPolicy="no-referrer"
                    onError={() => markImgError('sanctuary1')}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-[#EDF7FA]" />
                )}
              </div>
              <figcaption className="mt-3.5">
                <p className="font-display text-base font-bold text-[#0B3F52]">
                  Calm Waiting Lounge
                </p>
                <p className="text-sm text-slate-600 mt-0.5">
                  Warm wood textures and quiet seating so children and seniors feel settled before
                  their consultation.
                </p>
              </figcaption>
            </figure>

            <figure className="md:col-span-4 flex flex-col">
              <div className="rounded-[28px] overflow-hidden bg-[#FDF2F2] h-[290px] sm:h-[340px]">
                {!imgErrors.sanctuary2 ? (
                  <img
                    src={CLINIC_ASSETS.galleryCounsellingSpace}
                    alt="Private personal counselling corner at Shree Homeo Care"
                    referrerPolicy="no-referrer"
                    onError={() => markImgError('sanctuary2')}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-[#FDF2F2]" />
                )}
              </div>
              <figcaption className="mt-3.5">
                <p className="font-display text-base font-bold text-[#0B3F52]">
                  Private Counselling Room
                </p>
                <p className="text-sm text-slate-600 mt-0.5">
                  Sound-sheltered, confidential setting for unhurried personal and emotional
                  counselling sessions.
                </p>
              </figcaption>
            </figure>

            <figure className="md:col-span-3 flex flex-col">
              <div className="rounded-[28px] overflow-hidden bg-[#EEF7F0] h-[290px] sm:h-[340px]">
                {!imgErrors.sanctuary3 ? (
                  <img
                    src={CLINIC_ASSETS.galleryRemedyPrep}
                    alt="Hygienic dispensing of classical homeopathic globules"
                    referrerPolicy="no-referrer"
                    onError={() => markImgError('sanctuary3')}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-[#EEF7F0]" />
                )}
              </div>
              <figcaption className="mt-3.5">
                <p className="font-display text-base font-bold text-[#0B3F52]">
                  Clean In-House Dispensing
                </p>
                <p className="text-sm text-slate-600 mt-0.5">
                  Freshly prepared potencies and accurately labeled remedy vials dispensed right
                  after your consultation.
                </p>
              </figcaption>
            </figure>
          </div>

          {/* Visiting Timings Bar */}
          <div className="mt-12 rounded-[24px] bg-[#F8FBFD] border border-slate-200/80 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-full bg-[#EDF7FA] text-[#1587A8] flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <p className="font-display text-base font-bold text-[#0B3F52]">
                  Clinic Consultation Timings
                </p>
                <div className="mt-1.5 flex flex-wrap gap-x-6 gap-y-1 text-sm text-slate-600">
                  {CLINIC_INFO.timings.map((slot) => (
                    <span key={slot.day} className="inline-flex items-center gap-2">
                      <span>{slot.day}:</span>
                      <strong className="font-mono text-xs tabular-nums text-[#0B3F52]">
                        {slot.hours}
                      </strong>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigateHomeSection('contact')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0B3F52] bg-white border border-slate-200 hover:bg-[#EDF7FA] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto"
            >
              Directions &amp; Contact Desk
              <ArrowRight className="w-4 h-4 text-[#1587A8]" />
            </button>
          </div>
        </div>
      </section>

      {/* CHAPTER 6: PATIENT FAQS (INTERACTIVE ACCORDION) */}
      <section
        id="about-faq"
        className="w-full py-20 lg:py-24 bg-[#F8FBFD] border-t border-slate-100 scroll-mt-32"
      >
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-36">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 mb-2">
                <span className="font-mono font-semibold text-[#D4261C]">06.</span>
                <span className="font-semibold text-[#D4261C]">Common Questions</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] [text-wrap:balance]">
                What new patients often ask before visiting
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-3">
                Have a specific question about your symptoms, ongoing prescriptions, or online
                consultation? Reach our clinic desk directly on phone or WhatsApp.
              </p>
              <a
                href={`tel:+${CLINIC_INFO.whatsappNumber}`}
                className="inline-flex items-center gap-2 mt-5 text-sm font-mono font-semibold tabular-nums text-[#D4261C] hover:text-[#9E1A13]"
              >
                <Phone className="w-4 h-4" />
                {CLINIC_INFO.phoneDisplay}
              </a>
            </div>

            <div className="lg:col-span-8 divide-y divide-slate-200 border-y border-slate-200">
              {PATIENT_FAQS.map((faq, idx) => {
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

      {/* CLOSING CONSULTATION INVITATION */}
      <section className="w-full py-16 lg:py-20 bg-white border-t border-slate-100">
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="rounded-[32px] bg-gradient-to-br from-[#0B3F52] to-[#08303F] text-white p-7 sm:p-10 lg:p-12 grid grid-cols-1 xl:grid-cols-12 xl:items-center gap-6 xl:gap-8 shadow-[0_14px_38px_rgba(11,63,82,0.14)]">
            <div className="xl:col-span-8 max-w-2xl">
              <p className="text-xs font-semibold text-[#91DCF2] mb-2">
                Begin Your Constitutional Care
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight [text-wrap:balance]">
                Ready for an unhurried consultation with {CLINIC_INFO.consultantName}?
              </h2>
              <p className="text-sm sm:text-base text-[#CBE7F0] mt-3 leading-relaxed">
                Reserve your preferred in-clinic, phone call, or WhatsApp consultation slot, or
                share your pre-visit case history so we can prepare thoroughly before we meet.
              </p>
            </div>

            <div className="xl:col-span-4 flex flex-wrap xl:flex-col items-center xl:items-end gap-3.5">
              <button
                type="button"
                onClick={onBookAppointment}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#D4261C] hover:bg-[#B01D15] hover:-translate-y-0.5 active:scale-[0.98] rounded-full transition-all duration-200 whitespace-nowrap cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4 shrink-0" />
                Book Appointment
              </button>
              <button
                type="button"
                onClick={onOpenCaseHistory}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0B3F52] bg-white hover:bg-[#EDF7FA] hover:-translate-y-0.5 active:scale-[0.98] rounded-full transition-all duration-200 whitespace-nowrap cursor-pointer"
              >
                <FileSpreadsheet className="w-4 h-4 text-[#1587A8] shrink-0" />
                Fill Case History
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
