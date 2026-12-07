import { useState } from 'react';
import {
  GraduationCap,
  Award,
  MapPin,
  Calendar,
  ArrowRight,
  HeartHandshake,
  UserCheck,
  MessageSquareHeart,
  ShieldCheck,
  Check,
} from 'lucide-react';
import { CLINIC_ASSETS, CLINIC_INFO } from '../types/clinic';

interface ConsultantAndWhyUsProps {
  onBookAppointment: () => void;
  onViewDoctorProfile?: () => void;
}

const WHY_CHOOSE_FEATURES = [
  {
    number: '01',
    kicker: 'Whole-Person Empathy',
    title: 'Compassionate Care',
    icon: HeartHandshake,
    theme: 'deep-teal' as const,
    description:
      'Unhurried consultations centered around your comfort—listening deeply to both physical discomfort and emotional context without haste or judgment.',
    details: [
      'Calm, welcoming care for children, adults & seniors',
      'Gentle remedies without harsh chemical side effects',
    ],
    highlight: 'Root-cause healing with human warmth',
  },
  {
    number: '02',
    kicker: '45-Min Constitutional Study',
    title: 'Personal Attention',
    icon: UserCheck,
    theme: 'porcelain-crimson' as const,
    description:
      'Individualized constitutional evaluation with carefully matched single-remedy selection—never rushed templates or one-size-fits-all prescriptions.',
    details: [
      'Full review of sleep, digestion & weather triggers',
      'Direct follow-up tracking by Dr. Rani Chaudhary',
    ],
    highlight: 'Tailored to your unique constitution & history',
  },
  {
    number: '03',
    kicker: 'Mind & Body Guidance',
    title: 'Supportive Counselling',
    icon: MessageSquareHeart,
    theme: 'mist-teal' as const,
    description:
      'Empathetic one-on-one counselling integrated naturally alongside classical homeopathy to ease chronic stress, restore sleep, and rebuild clarity.',
    details: [
      'Practical grounding habits for anxiety & burnout',
      'Comfortable sessions in English, Hindi & Marathi',
    ],
    highlight: 'Integrated emotional & constitutional care',
  },
  {
    number: '04',
    kicker: '100% Confidential Space',
    title: 'Privacy & Respect',
    icon: ShieldCheck,
    theme: 'blush-crimson' as const,
    description:
      'Every personal story, emotional conversation, and clinical case history is safeguarded with uncompromising medical confidentiality and dignity.',
    details: [
      'Sound-sheltered private room at Kathora Rd clinic',
      'Discreet phone call & WhatsApp consultation care',
    ],
    highlight: 'Private in-clinic room, phone call & WhatsApp',
  },
] as const;

export default function ConsultantAndWhyUs({
  onBookAppointment,
  onViewDoctorProfile,
}: ConsultantAndWhyUsProps) {
  const [portraitError, setPortraitError] = useState(false);

  return (
    <>
      {/* SECTION 5: MEET OUR CONSULTANT — Centered 1200px Architectural Editorial Band */}
      <section id="consultant" className="w-full py-14 sm:py-18 lg:py-22 bg-white">
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-center">
            {/* Sculptural Rounded Portrait */}
            <div className="lg:col-span-5">
              <div className="relative rounded-[36px] sm:rounded-[44px] overflow-hidden bg-[#EDF7FA] aspect-[4/5] max-h-[520px] w-full">
                {!portraitError ? (
                  <img
                    src={CLINIC_ASSETS.consultantPortrait}
                    alt={`${CLINIC_INFO.consultantName}, ${CLINIC_INFO.designation}`}
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="w-full h-full object-cover object-[50%_20%]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#0B3F52] to-[#1587A8] text-white">
                    <GraduationCap className="w-12 h-12 mb-3 opacity-85" />
                    <p className="font-display text-xl font-bold">{CLINIC_INFO.consultantName}</p>
                    <p className="text-sm text-slate-200 mt-1">{CLINIC_INFO.qualification}</p>
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B3F52]/90 via-[#0B3F52]/45 to-transparent p-6 sm:p-7 text-white">
                  <p className="font-display text-lg font-bold">{CLINIC_INFO.consultantName}</p>
                  <p className="text-xs sm:text-sm text-[#D1ECF4]">
                    BHMS · Homeopathic Physician &amp; Wellness Counsellor
                  </p>
                </div>
              </div>
            </div>

            {/* Open Biography & Hairline Credential Rows */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500">
                <span className="font-semibold text-[#D4261C]">Meet Our Consultant</span>
                <span aria-hidden="true">·</span>
                <span>{CLINIC_INFO.brandName}</span>
                <span aria-hidden="true">·</span>
                <span>{CLINIC_INFO.location}</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] mt-2 [text-wrap:balance]">
                {CLINIC_INFO.consultantName}
              </h2>
              <p className="text-base font-medium text-[#1587A8] mt-1">
                {CLINIC_INFO.designation}
              </p>

              <p className="text-[15px] sm:text-base text-slate-600 leading-relaxed mt-5 max-w-2xl">
                Guided by the principle that compassionate listening is the foundation of accurate
                homeopathic prescribing,{' '}
                <strong className="font-semibold text-[#0B3F52]">
                  {CLINIC_INFO.consultantName}
                </strong>{' '}
                blends classical constitutional homeopathy with supportive emotional counselling at{' '}
                {CLINIC_INFO.brandName} in {CLINIC_INFO.location}. Her consultations provide calm,
                methodical care for chronic respiratory, skin, hormonal, pediatric, and stress-led
                concerns.
              </p>

              <dl className="mt-7 divide-y divide-slate-200 border-y border-slate-200 text-sm max-w-2xl">
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                  <dt className="font-medium text-slate-500 flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-[#1587A8] shrink-0" />
                    Qualification
                  </dt>
                  <dd className="sm:col-span-2 font-medium text-[#0B3F52]">
                    {CLINIC_INFO.qualification}
                  </dd>
                </div>

                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                  <dt className="font-medium text-slate-500 flex items-center gap-2">
                    <Award className="w-4 h-4 text-[#D4261C] shrink-0" />
                    Registration
                  </dt>
                  <dd className="sm:col-span-2 font-medium text-[#0B3F52]">
                    {CLINIC_INFO.registration}
                  </dd>
                </div>

                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                  <dt className="font-medium text-slate-500 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#1587A8] shrink-0" />
                    Practice &amp; Languages
                  </dt>
                  <dd className="sm:col-span-2 text-slate-700">
                    In-Clinic ({CLINIC_INFO.location}), Call &amp; WhatsApp · English, Hindi,
                    Marathi
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onBookAppointment}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1587A8] hover:bg-[#0F6A85] rounded-full transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  Schedule with Dr. Rani
                </button>
                {onViewDoctorProfile && (
                  <button
                    type="button"
                    onClick={onViewDoctorProfile}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#0B3F52] bg-[#EDF7FA] hover:bg-[#D3ECF5] rounded-full transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    Read More Profile
                    <ArrowRight className="w-4 h-4 text-[#1587A8]" />
                  </button>
                )}
                <a
                  href={`tel:+${CLINIC_INFO.whatsappNumber}`}
                  className="text-sm font-semibold text-[#D4261C] hover:text-[#9E1A13] font-mono tabular-nums"
                >
                  Direct Line: {CLINIC_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: WHY CHOOSE US — 4 ATTRACTIVE ARCHITECTURAL FEATURE BOXES FOR ALL SCREENS */}
      <section className="relative w-full py-14 sm:py-18 lg:py-22 bg-[#F4FAFC] border-y border-slate-100 overflow-hidden">
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-14">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-semibold text-[#D4261C] mb-2">
                Why Choose {CLINIC_INFO.brandName}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] [text-wrap:balance]">
                Thoughtful classical care built around comfort, clarity, and trust
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
              Every appointment at our Amravati clinic, phone line, and WhatsApp desk follows four
              foundational commitments to you and your family.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 lg:gap-6 items-stretch">
            {WHY_CHOOSE_FEATURES.map((feature) => {
              const Icon = feature.icon;
              const isDark = feature.theme === 'deep-teal';
              const isCrimson =
                feature.theme === 'porcelain-crimson' || feature.theme === 'blush-crimson';

              const cardSurfaceClass =
                feature.theme === 'deep-teal'
                  ? 'bg-[#0B3F52] text-white border-[#0B3F52] shadow-[0_16px_38px_rgba(11,63,82,0.22)]'
                  : feature.theme === 'porcelain-crimson'
                  ? 'bg-white text-[#0B3F52] border-[#D4261C]/15 shadow-[0_10px_28px_rgba(11,63,82,0.05)]'
                  : feature.theme === 'mist-teal'
                  ? 'bg-gradient-to-br from-[#EAF6FA] via-white to-[#F7FBFD] text-[#0B3F52] border-[#1587A8]/20 shadow-[0_10px_28px_rgba(11,63,82,0.05)]'
                  : 'bg-gradient-to-br from-[#FDF3F2] via-white to-[#FFF9F9] text-[#0B3F52] border-[#D4261C]/15 shadow-[0_10px_28px_rgba(11,63,82,0.05)]';

              return (
                <article
                  key={feature.number}
                  className={`group relative rounded-[28px] border p-6 sm:p-7 flex flex-col justify-between gap-6 overflow-hidden transition-all duration-200 hover:-translate-y-1.5 hover:shadow-[0_18px_42px_rgba(11,63,82,0.14)] ${cardSurfaceClass}`}
                >
                  {/* Subtle Sculptural Corner Arc Accent Echoing Clinic Identity */}
                  <svg
                    className="pointer-events-none select-none absolute -top-8 -right-8 w-36 h-36 opacity-90"
                    viewBox="0 0 140 140"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      cx="108"
                      cy="32"
                      r="68"
                      fill={
                        isDark
                          ? '#1587A8'
                          : isCrimson
                          ? '#D4261C'
                          : '#1587A8'
                      }
                      fillOpacity={isDark ? '0.24' : '0.07'}
                    />
                  </svg>

                  <div className="relative z-10">
                    {/* Top Row: Elevated Icon Medallion + Editorial Number */}
                    <div className="flex items-start justify-between gap-3 mb-5 sm:mb-6">
                      <span
                        className={`w-13 h-13 rounded-2xl flex items-center justify-center shadow-xs transition-transform duration-200 group-hover:scale-105 ${
                          isDark
                            ? 'bg-white/15 text-white border border-white/20'
                            : isCrimson
                            ? 'bg-[#D4261C] text-white'
                            : 'bg-[#0B3F52] text-white'
                        }`}
                        aria-hidden="true"
                      >
                        <Icon className="w-6 h-6" />
                      </span>

                      <div className="text-right">
                        <span
                          className={`font-mono text-sm font-bold tabular-nums block ${
                            isDark
                              ? 'text-[#91DCF2]'
                              : isCrimson
                              ? 'text-[#D4261C]'
                              : 'text-[#1587A8]'
                          }`}
                        >
                          {feature.number} / 04
                        </span>
                        <span
                          className={`text-[11px] font-medium block mt-0.5 ${
                            isDark ? 'text-[#CBE7F0]' : 'text-slate-500'
                          }`}
                        >
                          {feature.kicker}
                        </span>
                      </div>
                    </div>

                    {/* Title & Main Explanation */}
                    <h3
                      className={`font-display text-xl sm:text-[22px] font-bold leading-snug tracking-tight ${
                        isDark ? 'text-white' : 'text-[#0B3F52]'
                      }`}
                    >
                      {feature.title}
                    </h3>

                    <div
                      className={`w-10 h-[3px] rounded-full mt-3 mb-3.5 ${
                        isDark
                          ? 'bg-[#E43D33]'
                          : isCrimson
                          ? 'bg-[#D4261C]'
                          : 'bg-[#1587A8]'
                      }`}
                      aria-hidden="true"
                    />

                    <p
                      className={`text-sm leading-relaxed ${
                        isDark ? 'text-[#D7EDF3]/90' : 'text-slate-600'
                      }`}
                    >
                      {feature.description}
                    </p>

                    {/* Structured Key Details List */}
                    <ul className="mt-5 space-y-2.5">
                      {feature.details.map((detail) => (
                        <li
                          key={detail}
                          className={`flex items-start gap-2.5 text-[13px] leading-snug ${
                            isDark ? 'text-white/95' : 'text-[#0B3F52]'
                          }`}
                        >
                          <span
                            className={`mt-0.5 w-4.5 h-4.5 rounded-full flex items-center justify-center shrink-0 ${
                              isDark
                                ? 'bg-[#1587A8]/40 text-[#91DCF2]'
                                : isCrimson
                                ? 'bg-[#FDF2F2] text-[#D4261C]'
                                : 'bg-[#EDF7FA] text-[#1587A8]'
                            }`}
                          >
                            <Check className="w-2.5 h-2.5" strokeWidth={2.75} />
                          </span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Bottom Editorial Reassurance Bar */}
                  <div
                    className={`relative z-10 pt-4 border-t text-xs font-semibold flex items-center justify-between gap-2 ${
                      isDark
                        ? 'border-white/15 text-[#91DCF2]'
                        : isCrimson
                        ? 'border-[#D4261C]/12 text-[#D4261C]'
                        : 'border-[#1587A8]/15 text-[#1587A8]'
                    }`}
                  >
                    <span>{feature.highlight}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
