import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  CalendarCheck,
  Check,
  ChevronDown,
  ClipboardList,
  Clock,
  FileSpreadsheet,
  GraduationCap,
  HeartHandshake,
  Languages,
  MapPin,
  MessageCircle,
  Phone,
  PhoneCall,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import {
  CLINIC_ASSETS,
  CLINIC_INFO,
  CORE_SERVICES,
  SPECIALIZATION_CATEGORIES,
} from '../types/clinic';

interface DoctorPageProps {
  onNavigateHome: () => void;
  onNavigateAbout: () => void;
  onBookAppointment: (serviceTitle?: string) => void;
  onOpenCaseHistory: () => void;
  onNavigateHomeSection: (sectionId: string) => void;
}

const EVALUATION_DIMENSIONS = [
  {
    number: '01',
    title: 'Chief Complaints & Modalities',
    summary:
      'Exact nature of discomfort, onset timeline, and what makes symptoms distinctly better or worse—weather changes, time of day, movement, rest, or specific foods.',
  },
  {
    number: '02',
    title: 'Physical Constitution & Generals',
    summary:
      'Thermal preference (chilly vs. warm), appetite, thirst rhythm, food cravings or aversions, perspiration patterns, digestion, and restorative sleep quality.',
  },
  {
    number: '03',
    title: 'Mind, Stress & Emotional Context',
    summary:
      'Ongoing work or family pressures, temperament traits, grief, anticipatory anxiety, and psychosomatic links where emotional load triggers physical flare-ups.',
  },
  {
    number: '04',
    title: 'Past History & Family Tendencies',
    summary:
      'Previous illnesses, recurring childhood patterns, inherited predispositions (allergies, thyroid, migraine, skin), and all current prescriptions or lab reports.',
  },
] as const;

const CONSULTATION_MODES = [
  {
    id: 'in-clinic',
    icon: Stethoscope,
    title: 'In-Clinic Consultation',
    duration: '45 min initial · 20 min follow-up',
    location: 'Kathora Rd Clinic, Amravati',
    description:
      'Face-to-face constitutional evaluation and personal counselling with Dr. Rani Chaudhary in a quiet, private setting—with freshly prepared homeopathic remedies dispensed directly at the clinic.',
    serviceTitle: CORE_SERVICES[0].title,
  },
  {
    id: 'call-whatsapp',
    icon: PhoneCall,
    title: 'Appointment on Call & WhatsApp',
    duration: 'Scheduled phone call or WhatsApp session',
    location: 'Across Maharashtra & India',
    description:
      'Ideal for patients outside Amravati, busy professionals, or follow-up visits from home. Includes constitutional case review over phone call or WhatsApp message with clear written remedy guidance.',
    serviceTitle: CORE_SERVICES[0].title,
  },
  {
    id: 'counselling',
    icon: HeartHandshake,
    title: 'Personal & Emotional Counselling',
    duration: '45 min confidential session',
    location: 'In-Clinic, Phone Call or WhatsApp',
    description:
      'Dedicated one-on-one sessions focused on stress overload, anxiety, sleep disruption, personal transitions, or emotional exhaustion—offered independently or alongside homeopathic remedies.',
    serviceTitle: CORE_SERVICES[1].title,
  },
] as const;

const FIRST_VISIT_CHECKLIST = [
  {
    number: '01',
    title: 'Bring Recent Reports & Prescriptions',
    detail:
      'Keep any blood tests (thyroid, CBC, allergy panels, hormonal profiles), imaging summaries, or lists of medicines you currently take.',
  },
  {
    number: '02',
    title: 'Note Your Symptom Patterns',
    detail:
      'Notice when discomfort peaks—morning vs. night, seasonal shifts, stress episodes, or after particular meals—to help sharpen remedy matching.',
  },
  {
    number: '03',
    title: 'Share Emotional & Sleep Changes Openly',
    detail:
      'Details about restless sleep, irritability, burnout, or personal stressors are confidential and directly valuable in classical constitutional prescribing.',
  },
  {
    number: '04',
    title: 'Optional: Complete Pre-Visit Case History',
    detail:
      'Filling our 5-minute online Case History Form ahead of time allows Dr. Rani to review your constitutional baseline before your appointment begins.',
  },
] as const;

const DOCTOR_FAQS = [
  {
    question: 'How does Dr. Rani Chaudhary combine homeopathy with personal counselling?',
    answer:
      'In classical homeopathy, emotional state and physical symptoms are deeply interconnected. During consultations, Dr. Rani creates a calm, private space to discuss stress, anxiety, or life transitions alongside physical complaints—using both empathetic counselling tools and matched constitutional remedies.',
  },
  {
    question: 'Does Dr. Rani treat children and elderly patients?',
    answer:
      'Yes. A large part of her practice cares for children experiencing recurrent colds, tonsillitis, allergies, or appetite concerns, as well as senior family members seeking gentle, non-habit-forming relief for joint stiffness, respiratory sensitivity, or sleep troubles.',
  },
  {
    question: 'Can Dr. Rani help with PCOS, thyroid imbalance, or menstrual concerns?',
    answer:
      'Yes. Women’s hormonal care—including PCOS/PCOD, irregular cycles, PMS discomfort, thyroid support, postpartum recovery, and perimenopausal transitions—is a key clinical focus at Shree Homeo Care, guided through individualized constitutional treatment.',
  },
  {
    question: 'How often are follow-up visits scheduled for chronic conditions?',
    answer:
      'For most chronic skin, respiratory, migraine, or hormonal cases, follow-ups are typically scheduled every 2 to 4 weeks initially so Dr. Rani can track response carefully and adjust potency or remedy intervals gradually as your symptoms settle.',
  },
  {
    question: 'What languages does Dr. Rani Chaudhary consult in?',
    answer:
      'Dr. Rani consults comfortably in English, Hindi, and Marathi—ensuring patients and family members of all ages can express their physical symptoms and emotional concerns naturally.',
  },
] as const;

export default function DoctorPage({
  onNavigateAbout,
  onBookAppointment,
  onOpenCaseHistory,
  onNavigateHomeSection,
}: DoctorPageProps) {
  const [activeSpecId, setActiveSpecId] = useState<string>(SPECIALIZATION_CATEGORIES[0].id);
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const markImgError = (key: string) =>
    setImgErrors((prev) => ({
      ...prev,
      [key]: true,
    }));

  const activeSpec =
    SPECIALIZATION_CATEGORIES.find((cat) => cat.id === activeSpecId) ??
    SPECIALIZATION_CATEGORIES[0];

  return (
    <div className="w-full bg-white text-[#0B3F52]">
      {/* DOCTOR HERO PROFILE BAND — Full-Bleed Clinic Sanctuary Backdrop */}
      <section className="relative w-full overflow-hidden bg-[#0B3F52] text-white pt-10 pb-16 sm:pt-14 sm:pb-20 md:pt-28 lg:pt-36 lg:pb-24">
        {!imgErrors.heroBg && (
          <img
            src={CLINIC_ASSETS.galleryCounsellingSpace}
            alt="Calm sunlit consultation and personal counselling room at Shree Homeo Care"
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Doctor Identity & Summary */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#91DCF2] font-medium mb-3">
                <span>Chief Consultant</span>
                <span aria-hidden="true">·</span>
                <span>BHMS Registered</span>
                <span aria-hidden="true">·</span>
                <span>{CLINIC_INFO.location}</span>
              </div>

              <h1 className="font-display text-[clamp(1.75rem,3vw,2.85rem)] leading-[1.12] tracking-tight text-white [text-wrap:balance]">
                <span className="font-bold block">{CLINIC_INFO.consultantName}</span>
                <span className="font-normal text-[#E5F4F8] text-[clamp(1.05rem,1.5vw,1.4rem)] block mt-1.5">
                  {CLINIC_INFO.designation}
                </span>
              </h1>

              {/* Exact Home Hero Horizontal Vermilion Accent Rule */}
              <div
                className="w-[clamp(8.5rem,13vw,13.5rem)] h-[3px] bg-[#E43D33] rounded-full my-4 sm:my-5"
                aria-hidden="true"
              />

              <p className="text-[clamp(0.875rem,1.05vw,1.1rem)] text-[#D7EDF3]/90 leading-relaxed max-w-2xl">
                Registered classical homeopathic physician and compassionate wellness counsellor
                practicing at <strong className="font-semibold text-white">{CLINIC_INFO.brandName}</strong>{' '}
                in {CLINIC_INFO.location}. Dedicated to unhurried constitutional case-taking,
                safe remedies for every age group, and respectful emotional guidance.
              </p>

              {/* Quiet Key Facts Strip */}
              <div className="mt-7 pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-5 text-sm">
                <div>
                  <p className="text-xs text-[#A5D7E6]">Qualification</p>
                  <p className="font-semibold text-white mt-0.5">BHMS</p>
                </div>
                <div>
                  <p className="text-xs text-[#A5D7E6]">Languages</p>
                  <p className="font-semibold text-white mt-0.5">English · Hindi · Marathi</p>
                </div>
                <div>
                  <p className="text-xs text-[#A5D7E6]">Direct Clinic Line</p>
                  <a
                    href={`tel:+${CLINIC_INFO.whatsappNumber}`}
                    className="font-mono font-semibold tabular-nums text-white hover:text-[#91DCF2] mt-0.5 inline-block"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              {/* Action Row */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onBookAppointment(CORE_SERVICES[0].title)}
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 xl:px-7 py-2.5 sm:py-3 text-xs sm:text-sm xl:text-[15px] font-semibold text-white bg-[#D4261C] hover:bg-[#B01D15] rounded-full transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4" />
                  Book Appointment with Dr. Rani
                </button>
                <button
                  type="button"
                  onClick={onOpenCaseHistory}
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 xl:px-7 py-2.5 sm:py-3 text-xs sm:text-sm xl:text-[15px] font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-full transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <FileSpreadsheet className="w-4 h-4" />
                  Submit Pre-Visit Case History
                </button>
              </div>
            </div>

            {/* Right Sculpted Doctor Portrait Frame */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[400px] aspect-[4/5] rounded-[40px] overflow-hidden bg-[#0F5266] border-4 border-white/20 shadow-[0_24px_60px_rgba(4,24,33,0.38)]">
                {!imgErrors.portrait ? (
                  <img
                    src={CLINIC_ASSETS.consultantPortrait}
                    alt={`${CLINIC_INFO.consultantName}, ${CLINIC_INFO.designation}`}
                    referrerPolicy="no-referrer"
                    onError={() => markImgError('portrait')}
                    className="w-full h-full object-cover object-[50%_20%]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#0B3F52] to-[#1587A8] text-white">
                    <GraduationCap className="w-12 h-12 mb-3 opacity-85" />
                    <p className="font-display text-xl font-bold">{CLINIC_INFO.consultantName}</p>
                    <p className="text-sm text-slate-200 mt-1">{CLINIC_INFO.qualification}</p>
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#062632]/92 via-[#062632]/45 to-transparent p-6 text-white">
                  <p className="text-xs text-[#91DCF2] font-medium">
                    Maharashtra Council of Homoeopathy
                  </p>
                  <p className="font-display text-lg font-bold mt-0.5">
                    {CLINIC_INFO.consultantName}, BHMS
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 01: BIOGRAPHY, EDUCATION & CLINICAL CREDENTIALS */}
      <section id="doctor-bio" className="w-full py-20 lg:py-28 bg-white scroll-mt-32">
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left In-Depth Biography */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500">
                <span className="font-mono font-semibold text-[#D4261C]">01.</span>
                <span className="font-semibold text-[#D4261C]">Biography &amp; Credentials</span>
                <span aria-hidden="true">·</span>
                <span>{CLINIC_INFO.clinicName}</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] leading-[1.14] [text-wrap:balance]">
                Compassionate listening as the cornerstone of accurate homeopathic prescribing
              </h2>

              <div className="space-y-4 text-[15px] sm:text-base text-slate-600 leading-relaxed">
                <p>
                  <strong className="font-semibold text-[#0B3F52]">
                    {CLINIC_INFO.consultantName}
                  </strong>{' '}
                  founded <strong className="font-semibold text-[#0B3F52]">{CLINIC_INFO.brandName}</strong>{' '}
                  in {CLINIC_INFO.location} with a deeply personal clinical philosophy: genuine
                  healing happens when a doctor listens beyond surface symptoms to understand the
                  whole individual—body, mind, daily rhythm, and emotional landscape.
                </p>
                <p>
                  Trained in classical homeopathic medicine (BHMS) and registered with the
                  Maharashtra Council of Homoeopathy, Dr. Rani avoids rushed five-minute
                  prescriptions or routine multi-remedy mixtures. Instead, she invests focused
                  clinical time in constitutional case analysis so each patient receives a gentle,
                  well-matched remedy tailored specifically to their physiology and temperament.
                </p>
                <p>
                  Recognizing how frequently chronic migraines, skin eruptions, digestive acidity,
                  hormonal imbalance, and insomnia are intensified by unspoken emotional stress,
                  she also offers confidential personal wellness counselling—giving patients in
                  Amravati and via phone call or WhatsApp consultations a warm, judgment-free space to
                  recover with clarity and dignity.
                </p>
              </div>

              <div className="rounded-[24px] bg-[#F8FBFD] border border-slate-200/80 p-6 sm:p-7">
                <p className="text-[15px] text-[#0B3F52] italic leading-relaxed">
                  “My role is not simply to silence a flare-up for a week—it is to sit patiently
                  with you, trace why your body keeps reacting, and guide you gently back to
                  steady, resilient health.”
                </p>
                <p className="text-xs font-semibold text-[#1587A8] mt-3">
                  — {CLINIC_INFO.consultantName}, BHMS
                </p>
              </div>
            </div>

            {/* Right Structured Academic & Practice Credentials */}
            <div className="lg:col-span-6 space-y-6">
              <div className="rounded-[28px] bg-[#FAFDFE] border border-slate-200/80 p-7 sm:p-9">
                <div className="flex items-center justify-between gap-4 pb-5 border-b border-slate-200/80">
                  <div>
                    <p className="text-xs font-semibold text-[#1587A8]">Verified Profile</p>
                    <h3 className="font-display text-xl font-bold text-[#0B3F52] mt-0.5">
                      Academic &amp; Clinical Credentials
                    </h3>
                  </div>
                  <BookOpen className="w-5 h-5 text-[#1587A8] shrink-0" />
                </div>

                <dl className="divide-y divide-slate-200/80 text-sm">
                  <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                    <dt className="sm:col-span-4 font-medium text-slate-500 flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-[#1587A8] shrink-0" />
                      Degree
                    </dt>
                    <dd className="sm:col-span-8 font-semibold text-[#0B3F52]">
                      {CLINIC_INFO.qualification}
                    </dd>
                  </div>

                  <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                    <dt className="sm:col-span-4 font-medium text-slate-500 flex items-center gap-2">
                      <Award className="w-4 h-4 text-[#D4261C] shrink-0" />
                      Registration
                    </dt>
                    <dd className="sm:col-span-8 font-medium text-[#0B3F52]">
                      {CLINIC_INFO.registration}
                    </dd>
                  </div>

                  <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                    <dt className="sm:col-span-4 font-medium text-slate-500 flex items-center gap-2">
                      <Stethoscope className="w-4 h-4 text-[#1587A8] shrink-0" />
                      Clinical Role
                    </dt>
                    <dd className="sm:col-span-8 text-slate-700">
                      {CLINIC_INFO.designation} at {CLINIC_INFO.brandName}
                    </dd>
                  </div>

                  <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                    <dt className="sm:col-span-4 font-medium text-slate-500 flex items-center gap-2">
                      <HeartHandshake className="w-4 h-4 text-[#D4261C] shrink-0" />
                      Core Focus
                    </dt>
                    <dd className="sm:col-span-8 text-slate-700">
                      Classical Constitutional Homeopathy, Mind–Body Personal Counselling,
                      Women’s &amp; Pediatric Wellness, Chronic Immunity &amp; Skin Care
                    </dd>
                  </div>

                  <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                    <dt className="sm:col-span-4 font-medium text-slate-500 flex items-center gap-2">
                      <Languages className="w-4 h-4 text-[#1587A8] shrink-0" />
                      Languages
                    </dt>
                    <dd className="sm:col-span-8 text-slate-700">
                      English, Hindi, and Marathi
                    </dd>
                  </div>

                  <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                    <dt className="sm:col-span-4 font-medium text-slate-500 flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#D4261C] shrink-0" />
                      Clinic Address
                    </dt>
                    <dd className="sm:col-span-8 text-slate-700">{CLINIC_INFO.fullAddress}</dd>
                  </div>
                </dl>

                <div className="mt-6 pt-5 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={onNavigateAbout}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1587A8] hover:text-[#0B3F52] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Read Full Clinic Story
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href={`tel:+${CLINIC_INFO.whatsappNumber}`}
                    className="font-mono text-sm font-semibold tabular-nums text-[#D4261C] hover:text-[#9E1A13]"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: INTERACTIVE CLINICAL SPECIALTIES DIRECTORY */}
      <section
        id="doctor-specialties"
        className="w-full py-20 lg:py-28 bg-[#F8FBFD] border-y border-slate-100 scroll-mt-32"
      >
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 mb-2">
                <span className="font-mono font-semibold text-[#D4261C]">02.</span>
                <span className="font-semibold text-[#D4261C]">Clinical Specialties</span>
                <span aria-hidden="true">·</span>
                <span>Areas of Practice</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] [text-wrap:balance]">
                Conditions Dr. Rani Chaudhary supports through individualized care
              </h2>
            </div>

            {/* Interactive Segmented Category Selector */}
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Doctor clinical specialty areas"
            >
              {SPECIALIZATION_CATEGORIES.map((category) => {
                const isSelected = category.id === activeSpecId;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveSpecId(category.id)}
                    className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#0B3F52] text-white'
                        : 'bg-white text-[#0B3F52] border border-slate-200/80 hover:bg-[#D3ECF5]'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-[32px] bg-white border border-slate-200/80 p-7 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold text-[#1587A8]">{activeSpec.label}</p>
                <h3 className="font-display text-2xl font-bold text-[#0B3F52] mt-1.5">
                  {activeSpec.headline}
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed mt-3">
                  {activeSpec.description}
                </p>

                <div className="mt-5 pt-5 border-t border-slate-200/80 flex items-start gap-2.5 text-sm text-[#0B3F52]">
                  <ShieldCheck className="w-4 h-4 text-[#1587A8] shrink-0 mt-0.5" />
                  <span>{activeSpec.approachNote}</span>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      onBookAppointment(
                        activeSpec.id === 'mind-stress'
                          ? CORE_SERVICES[2].title
                          : CORE_SERVICES[0].title
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-[#D4261C] hover:bg-[#B01D15] rounded-full transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Book for {activeSpec.label}
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onOpenCaseHistory}
                    className="text-sm font-semibold text-[#1587A8] hover:underline cursor-pointer whitespace-nowrap"
                  >
                    Pre-Visit Case Form
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="text-xs font-semibold text-slate-500 mb-3">
                  Common Presentations &amp; Concerns Addressed
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1">
                  {activeSpec.conditions.map((condition) => (
                    <li
                      key={condition}
                      className="flex items-center gap-3 py-3.5 border-b border-slate-200/80 text-sm font-medium text-[#0B3F52]"
                    >
                      <Check className="w-4 h-4 text-[#D4261C] shrink-0" />
                      <span>{condition}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03: CONSTITUTIONAL CASE-TAKING & PRESCRIBING METHOD */}
      <section id="doctor-method" className="w-full py-20 lg:py-28 bg-white scroll-mt-32">
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500">
                <span className="font-mono font-semibold text-[#D4261C]">03.</span>
                <span className="font-semibold text-[#D4261C]">Prescribing Method</span>
                <span aria-hidden="true">·</span>
                <span>Constitutional Evaluation</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] leading-[1.14] [text-wrap:balance]">
                What Dr. Rani evaluates before choosing a single remedy
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Accurate classical homeopathy depends on understanding the totality of your health
                picture. During your 45-minute initial consultation, Dr. Rani carefully explores
                four clinical dimensions so your prescription matches your unique constitution.
              </p>

              <div className="rounded-[28px] overflow-hidden bg-[#EDF7FA] aspect-[4/3] mt-6">
                {!imgErrors.methodPhoto ? (
                  <img
                    src={CLINIC_ASSETS.aboutConsultation}
                    alt="Dr. Rani Chaudhary's constitutional consultation desk with classical remedy vials"
                    referrerPolicy="no-referrer"
                    onError={() => markImgError('methodPhoto')}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-[#EDF7FA]" />
                )}
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {EVALUATION_DIMENSIONS.map((dim, idx) => {
                const isSoftBlush = idx === 1 || idx === 2;
                return (
                  <article
                    key={dim.number}
                    className={`rounded-[26px] p-7 border ${
                      isSoftBlush
                        ? 'bg-[#FDF6F6] border-[#F6DFDE]'
                        : 'bg-[#F5FAFC] border-[#DCEEF5]'
                    }`}
                  >
                    <span
                      className={`font-mono text-lg font-bold tabular-nums ${
                        isSoftBlush ? 'text-[#D4261C]' : 'text-[#1587A8]'
                      }`}
                    >
                      {dim.number}.
                    </span>
                    <h3 className="font-display text-lg font-bold text-[#0B3F52] mt-3">
                      {dim.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mt-2.5">{dim.summary}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04: CONSULTATION MODES & WEEKLY TIMINGS */}
      <section
        id="doctor-schedule"
        className="w-full py-20 lg:py-28 bg-[#F8FBFD] border-y border-slate-100 scroll-mt-32"
      >
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 mb-2">
              <span className="font-mono font-semibold text-[#D4261C]">04.</span>
              <span className="font-semibold text-[#D4261C]">Consultation Modes &amp; Schedule</span>
              <span aria-hidden="true">·</span>
              <span>In-Clinic, Call &amp; WhatsApp</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] [text-wrap:balance]">
              Ways to consult with {CLINIC_INFO.consultantName}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {CONSULTATION_MODES.map((mode) => {
              const Icon = mode.icon;
              return (
                <div
                  key={mode.id}
                  className="rounded-[28px] bg-white border border-slate-200/80 p-7 flex flex-col justify-between gap-6"
                >
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-[#EDF7FA] text-[#1587A8] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#0B3F52] mt-5">
                      {mode.title}
                    </h3>
                    <p className="font-mono text-xs tabular-nums text-[#1587A8] mt-1">
                      {mode.duration} · {mode.location}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed mt-3">
                      {mode.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onBookAppointment(mode.serviceTitle)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0B3F52] bg-[#EDF7FA] hover:bg-[#0B3F52] hover:text-white rounded-full transition-colors cursor-pointer whitespace-nowrap self-start"
                  >
                    Reserve This Format
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Weekly Timings & Direct Contact Strip */}
          <div className="mt-10 rounded-[28px] bg-white border border-slate-200/80 p-7 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5 mb-4">
                <Clock className="w-5 h-5 text-[#D4261C]" />
                <h3 className="font-display text-xl font-bold text-[#0B3F52]">
                  Weekly Consultation Hours
                </h3>
              </div>
              <div className="divide-y divide-slate-200/80 border-y border-slate-200/80 text-sm">
                {CLINIC_INFO.timings.map((slot) => (
                  <div
                    key={slot.day}
                    className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4"
                  >
                    <span className="font-medium text-slate-700">{slot.day}</span>
                    <span className="font-mono text-xs sm:text-sm font-semibold tabular-nums text-[#0B3F52]">
                      {slot.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4 lg:border-l lg:border-slate-200/80 lg:pl-8">
              <p className="text-xs font-semibold text-[#1587A8]">Direct Clinic Desk</p>
              <p className="text-sm font-medium text-[#0B3F52] leading-relaxed">
                {CLINIC_INFO.fullAddress}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={`tel:+${CLINIC_INFO.whatsappNumber}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-mono font-semibold tabular-nums text-white bg-[#1587A8] hover:bg-[#0F6A85] rounded-full transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" />
                  {CLINIC_INFO.phoneDisplay}
                </a>
                <button
                  type="button"
                  onClick={() => onNavigateHomeSection('contact')}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-[#0B3F52] bg-[#F8FBFD] border border-slate-200 hover:bg-[#EDF7FA] rounded-full transition-colors cursor-pointer whitespace-nowrap"
                >
                  Send Inquiry
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05: PREPARING FOR YOUR FIRST VISIT */}
      <section id="doctor-prepare" className="w-full py-20 lg:py-24 bg-white scroll-mt-32">
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 mb-2">
                <span className="font-mono font-semibold text-[#D4261C]">05.</span>
                <span className="font-semibold text-[#D4261C]">First Visit Guide</span>
                <span aria-hidden="true">·</span>
                <span>Patient Preparation</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] [text-wrap:balance]">
                How to get the most from your consultation with Dr. Rani
              </h2>
            </div>

            <button
              type="button"
              onClick={onOpenCaseHistory}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1587A8] hover:bg-[#0F6A85] rounded-full transition-colors cursor-pointer whitespace-nowrap self-start lg:self-auto"
            >
              <ClipboardList className="w-4 h-4" />
              Fill Pre-Visit Case History
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FIRST_VISIT_CHECKLIST.map((item) => (
              <div
                key={item.number}
                className="pt-6 border-t border-slate-200 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-[#D4261C] tabular-nums">
                    Step {item.number}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#0B3F52] mt-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-2">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 06: DOCTOR FAQS */}
      <section
        id="doctor-faq"
        className="w-full py-20 lg:py-24 bg-[#F8FBFD] border-t border-slate-100 scroll-mt-32"
      >
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-36">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 mb-2">
                <span className="font-mono font-semibold text-[#D4261C]">06.</span>
                <span className="font-semibold text-[#D4261C]">Doctor FAQs</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] [text-wrap:balance]">
                Common questions for {CLINIC_INFO.consultantName}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-3">
                Still unsure whether an in-clinic visit, online consultation, or personal
                counselling session fits best? Connect with our desk directly.
              </p>
              <a
                href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
                  `Hello ${CLINIC_INFO.brandName}, I have a question for ${CLINIC_INFO.consultantName}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-5 text-sm font-semibold text-[#1587A8] hover:text-[#0B3F52]"
              >
                <MessageCircle className="w-4 h-4" />
                Ask on WhatsApp ({CLINIC_INFO.phoneDisplay})
              </a>
            </div>

            <div className="lg:col-span-8 divide-y divide-slate-200 border-y border-slate-200">
              {DOCTOR_FAQS.map((faq, idx) => {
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

      {/* CLOSING BOOKING STRIP */}
      <section className="w-full py-16 lg:py-20 bg-white border-t border-slate-100">
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="rounded-[32px] bg-gradient-to-br from-[#0B3F52] to-[#08303F] text-white p-7 sm:p-10 lg:p-12 grid grid-cols-1 xl:grid-cols-12 xl:items-center gap-6 xl:gap-8 shadow-[0_14px_38px_rgba(11,63,82,0.14)]">
            <div className="xl:col-span-8 max-w-2xl">
              <p className="text-xs font-semibold text-[#91DCF2] mb-2">
                {CLINIC_INFO.brandName} · {CLINIC_INFO.location}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight [text-wrap:balance]">
                Schedule your personal consultation with {CLINIC_INFO.consultantName}
              </h2>
              <p className="text-sm sm:text-base text-[#CBE7F0] mt-3 leading-relaxed">
                Choose an in-clinic appointment in Amravati, a phone call, or WhatsApp consultation,
                and optionally attach your constitutional case history for an unhurried first visit.
              </p>
            </div>

            <div className="xl:col-span-4 flex flex-wrap xl:flex-col items-center xl:items-end gap-3.5">
              <button
                type="button"
                onClick={() => onBookAppointment(CORE_SERVICES[0].title)}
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
                Pre-Visit Case Form
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
