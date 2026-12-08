import {
  PhoneCall,
  MessageCircle,
  Clock,
  MapPin,
  ExternalLink,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import {
  CLINIC_ASSETS,
  CLINIC_INFO,
  type AppointmentRecord,
  type CaseHistoryRecord,
} from '../types/clinic';

interface AppointmentPageProps {
  initialTab?: 'appointment' | 'case-history';
  selectedServiceTitle?: string;
  appointments?: AppointmentRecord[];
  caseHistories?: CaseHistoryRecord[];
  preLinkedCaseId?: string;
  prefillPatient?: {
    fullName: string;
    phone: string;
    age: string;
    gender: string;
  } | null;
  onNavigateHome?: () => void;
  onAddAppointment?: (record: AppointmentRecord) => void;
  onDeleteAppointment?: (id: string) => void;
  onSaveCaseHistory?: (record: CaseHistoryRecord) => void;
  onAttachCaseToAppointment?: (caseId: string) => void;
  onOpenCaseHistoryForPatient?: (patient: {
    fullName: string;
    phone: string;
    age: string;
    gender: string;
  }) => void;
}

const CALL_STEPS = [
  {
    step: '01',
    title: 'Tap "Call Clinic Now"',
    detail: `Your phone dialer opens directly with our official clinic number (${CLINIC_INFO.phoneDisplay})—no form filling required.`,
  },
  {
    step: '02',
    title: 'Share Patient Name & Concern',
    detail:
      'Briefly share the patient name, age, and whether you need a Homeopathic Consultation or Personal Counselling.',
  },
  {
    step: '03',
    title: 'Pick Your Consultation Mode & Slot',
    detail:
      'Choose an In-Clinic visit in Amravati or a scheduled Phone Call slot during Morning or Evening hours.',
  },
  {
    step: '04',
    title: 'Instant Confirmation on Call',
    detail:
      'Your appointment time is confirmed immediately over the call so you can visit without waiting.',
  },
] as const;

const WHATSAPP_STEPS = [
  {
    step: '01',
    title: 'Tap "Book on WhatsApp"',
    detail: `Redirects straight to the official ${CLINIC_INFO.clinicName} WhatsApp chat with a ready-to-send booking message.`,
  },
  {
    step: '02',
    title: 'Add Name, Timing & Send',
    detail:
      'Enter your name, preferred date/slot (Morning or Evening), and brief health concern in the message and press Send.',
  },
  {
    step: '03',
    title: 'Receive Quick Slot Reply',
    detail: `${CLINIC_INFO.consultantName}'s clinic desk confirms your exact appointment time directly on WhatsApp.`,
  },
  {
    step: '04',
    title: 'Visit or Connect on Time',
    detail:
      'Arrive at our Siddhivinayak Nagar clinic in Amravati or stay ready for your confirmed Phone/WhatsApp consultation.',
  },
] as const;

export default function AppointmentPage({ selectedServiceTitle }: AppointmentPageProps) {
  const serviceLine =
    selectedServiceTitle && selectedServiceTitle.trim().length > 0
      ? selectedServiceTitle
      : 'Homeopathic Consultation / Personal Counselling';

  const whatsappMessage = [
    `Hello ${CLINIC_INFO.consultantName} (${CLINIC_INFO.clinicName}, Amravati),`,
    `I would like to book an appointment.`,
    `Service: ${serviceLine}`,
    `Patient Name: `,
    `Preferred Day & Slot (Morning / Evening): `,
    `Mode (In-Clinic / Phone Call / WhatsApp): `,
    `Brief Concern: `,
  ].join('\n');

  const whatsappDirectHref = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;
  const telDirectHref = `tel:+${CLINIC_INFO.whatsappNumber}`;

  return (
    <div className="w-full bg-white text-[#0B3F52]">
      {/* HERO BANNER — Full-Bleed Homeopathic Remedy Preparation Backdrop */}
      <section className="relative w-full overflow-hidden bg-[#0B3F52] text-white pt-10 pb-14 sm:pt-14 sm:pb-16 md:pt-28 lg:pt-36 lg:pb-20">
        <img
          src={CLINIC_ASSETS.galleryRemedyPrep}
          alt="Classical homeopathic remedies and clean clinical preparation desk at Shree Homeo Care"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#072B38]/95 via-[#0B3F52]/82 to-[#0B3F52]/60 lg:bg-gradient-to-r lg:from-[#072B38]/95 lg:via-[#0B3F52]/84 lg:to-[#072B38]/45"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#91DCF2] mb-3">
              {CLINIC_INFO.brandName} · {CLINIC_INFO.consultantName} (BHMS)
            </p>

            <h1 className="font-display text-[clamp(1.75rem,3vw,2.85rem)] leading-[1.12] tracking-tight text-white [text-wrap:balance]">
              <span className="font-semibold block">Book Your Appointment</span>
              <span className="font-normal text-[#E5F4F8] block mt-1">
                Direct Clinic Call or Instant WhatsApp
              </span>
            </h1>

            <div
              className="w-[clamp(8.5rem,13vw,13.5rem)] h-[3px] bg-[#E43D33] rounded-full my-4 sm:my-5"
              aria-hidden="true"
            />

            <p className="text-[clamp(0.875rem,1.05vw,1.1rem)] text-[#D7EDF3]/90 leading-relaxed max-w-xl">
              No lengthy forms or waiting—book your slot in seconds by calling our Amravati clinic
              directly or sending a quick WhatsApp message.
            </p>

            {/* Instant Action Buttons Right Above the Fold */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href={telDirectHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] text-sm font-semibold text-white bg-[#D4261C] hover:bg-[#B01D15] hover:-translate-y-0.5 active:scale-[0.98] rounded-full transition-all duration-200 whitespace-nowrap shadow-md"
              >
                <PhoneCall className="w-4 h-4 shrink-0" />
                Call {CLINIC_INFO.phoneDisplay}
              </a>
              <a
                href={whatsappDirectHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] text-sm font-semibold text-white bg-[#1FA855] hover:bg-[#178F47] hover:-translate-y-0.5 active:scale-[0.98] rounded-full transition-all duration-200 whitespace-nowrap shadow-md"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                Book on WhatsApp
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* DIRECT CALL & WHATSAPP BOOKING OPTIONS + CLEAR STEP-BY-STEP PROCESS */}
      <section className="w-full py-14 sm:py-16 lg:py-20 bg-white">
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="max-w-2xl mb-10 sm:mb-12">
            <p className="text-xs sm:text-sm font-semibold text-[#D4261C] mb-2">
              Fast &amp; Simple Booking
            </p>
            <h2 className="font-display text-3xl sm:text-4xl tracking-tight text-[#0B3F52] [text-wrap:balance]">
              Choose Direct Call or WhatsApp Message
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              Both options connect you directly to {CLINIC_INFO.clinicName} for In-Clinic visits in
              Amravati, Phone Call consultations, or WhatsApp follow-ups.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 lg:gap-8 items-stretch">
            {/* OPTION 1: DIRECT CLINIC CALL + HOW TO CALL STEPS */}
            <article className="group rounded-[28px] overflow-hidden bg-white border border-slate-200/85 shadow-[0_14px_38px_rgba(11,63,82,0.06)] hover:shadow-[0_18px_46px_rgba(11,63,82,0.10)] transition-shadow duration-300 flex flex-col">
              <div
                className="h-1.5 w-full bg-gradient-to-r from-[#D4261C] via-[#E43D33] to-[#1587A8]"
                aria-hidden="true"
              />
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-7">
                <div>
                  <div className="flex items-center gap-3.5 mb-5">
                    <div className="w-11 h-11 rounded-2xl bg-[#FDF2F1] text-[#D4261C] border border-[#D4261C]/15 flex items-center justify-center shrink-0">
                      <PhoneCall className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#D4261C]">
                        Option 01 · Direct Call
                      </p>
                      <h3 className="font-display text-2xl text-[#0B3F52] leading-tight mt-0.5">
                        Book by Direct Phone Call
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed lg:min-h-[44px]">
                    Speak directly with our clinic desk for immediate appointment timing and answers
                    to urgent scheduling questions.
                  </p>

                  {/* Highlighted Click-to-Call Box */}
                  <div className="mt-6 rounded-2xl bg-[#F7FBFD] border border-[#1587A8]/18 p-4 sm:p-5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3.5">
                    <div className="min-w-0">
                      <p className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-500">
                        Clinic Phone Number
                      </p>
                      <a
                        href={telDirectHref}
                        className="font-mono text-[19px] xl:text-[21px] font-bold text-[#0B3F52] hover:text-[#D4261C] transition-colors tabular-nums whitespace-nowrap block mt-0.5"
                      >
                        {CLINIC_INFO.phoneDisplay}
                      </a>
                    </div>
                    <a
                      href={telDirectHref}
                      className="inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2.5 min-h-[42px] text-[13px] font-semibold text-white bg-[#D4261C] hover:bg-[#B01D15] hover:-translate-y-0.5 active:scale-[0.98] rounded-full transition-all duration-200 whitespace-nowrap shrink-0 shadow-xs"
                    >
                      <PhoneCall className="w-3.5 h-3.5 shrink-0" />
                      Call Clinic Now
                    </a>
                  </div>

                  {/* Step-by-Step Guide: How to Make a Call */}
                  <div className="mt-7">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1587A8] mb-4">
                      Steps to Book via Call
                    </p>
                    <ol className="relative space-y-4 before:content-[''] before:absolute before:left-[13px] before:top-3 before:bottom-3 before:w-[1.5px] before:bg-[#D8EEF5]">
                      {CALL_STEPS.map((item) => (
                        <li key={item.step} className="relative flex items-start gap-3.5">
                          <span className="relative z-10 w-7 h-7 rounded-full bg-[#EDF7FA] border border-[#1587A8]/25 text-[#0B3F52] font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                            {item.step}
                          </span>
                          <div className="min-w-0 pt-0.5">
                            <p className="text-sm font-semibold text-[#0B3F52] leading-snug">
                              {item.title}
                            </p>
                            <p className="text-xs sm:text-[13.5px] text-slate-600 mt-0.5 leading-relaxed">
                              {item.detail}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Balanced Quick Call Checklist Box */}
                  <div className="mt-6 rounded-2xl bg-[#F8FBFD] border border-slate-200/80 p-4">
                    <p className="text-[11px] font-semibold text-[#1587A8] mb-1">
                      Keep Ready Before Calling:
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Patient Name · Age · Preferred Day &amp; Morning (10:00 AM–1:30 PM) or Evening
                      (5:00 PM–8:30 PM) Slot · In-Clinic or Phone Call Mode
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-600">
                  <CheckCircle2 className="w-4 h-4 text-[#1587A8] shrink-0" />
                  <span>
                    Best for instant same-day slots &amp; direct conversation with our clinic desk.
                  </span>
                </div>
              </div>
            </article>

            {/* OPTION 2: DIRECT WHATSAPP REDIRECT + WHATSAPP MESSAGE PROCESS */}
            <article className="group rounded-[28px] overflow-hidden bg-white border border-emerald-200/85 shadow-[0_14px_38px_rgba(11,63,82,0.06)] hover:shadow-[0_18px_46px_rgba(23,143,71,0.10)] transition-shadow duration-300 flex flex-col">
              <div
                className="h-1.5 w-full bg-gradient-to-r from-[#1FA855] via-[#25C163] to-[#1587A8]"
                aria-hidden="true"
              />
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-7">
                <div>
                  <div className="flex items-center gap-3.5 mb-5">
                    <div className="w-11 h-11 rounded-2xl bg-[#E8F8EE] text-[#178F47] border border-emerald-200 flex items-center justify-center shrink-0">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#178F47]">
                        Option 02 · WhatsApp Redirect
                      </p>
                      <h3 className="font-display text-2xl text-[#0B3F52] leading-tight mt-0.5">
                        Book via WhatsApp Message
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed lg:min-h-[44px]">
                    Redirect straight to WhatsApp with a pre-typed appointment message—ideal anytime
                    of day, including outside clinic call hours.
                  </p>

                  {/* Highlighted Direct WhatsApp Redirect Box */}
                  <div className="mt-6 rounded-2xl bg-[#F4FBF6] border border-emerald-200/80 p-4 sm:p-5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3.5">
                    <div className="min-w-0">
                      <p className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-500">
                        Official WhatsApp Desk
                      </p>
                      <a
                        href={whatsappDirectHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[19px] xl:text-[21px] font-bold text-[#0B3F52] hover:text-[#178F47] transition-colors tabular-nums whitespace-nowrap block mt-0.5"
                      >
                        {CLINIC_INFO.phoneDisplay}
                      </a>
                    </div>
                    <a
                      href={whatsappDirectHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2.5 min-h-[42px] text-[13px] font-semibold text-white bg-[#1FA855] hover:bg-[#178F47] hover:-translate-y-0.5 active:scale-[0.98] rounded-full transition-all duration-200 whitespace-nowrap shrink-0 shadow-xs"
                    >
                      <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                      Open WhatsApp
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  </div>

                  {/* Step-by-Step Guide: WhatsApp Message Process */}
                  <div className="mt-7">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#178F47] mb-4">
                      Process of WhatsApp Booking
                    </p>
                    <ol className="relative space-y-4 before:content-[''] before:absolute before:left-[13px] before:top-3 before:bottom-3 before:w-[1.5px] before:bg-emerald-200/80">
                      {WHATSAPP_STEPS.map((item) => (
                        <li key={item.step} className="relative flex items-start gap-3.5">
                          <span className="relative z-10 w-7 h-7 rounded-full bg-[#E8F8EE] border border-emerald-300/70 text-[#116A34] font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                            {item.step}
                          </span>
                          <div className="min-w-0 pt-0.5">
                            <p className="text-sm font-semibold text-[#0B3F52] leading-snug">
                              {item.title}
                            </p>
                            <p className="text-xs sm:text-[13.5px] text-slate-600 mt-0.5 leading-relaxed">
                              {item.detail}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Compact Pre-Filled Message Preview */}
                  <div className="mt-6 rounded-2xl bg-[#F4FBF6] border border-emerald-200/70 p-4">
                    <p className="text-[11px] font-semibold text-[#178F47] mb-1">
                      What to Include in Your WhatsApp Message:
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Patient Name · Age · Service ({serviceLine}) · Preferred Day &amp; Morning /
                      Evening Slot · In-Clinic / Phone Call / WhatsApp Mode
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-emerald-100 flex items-center gap-2 text-xs text-slate-600">
                  <CheckCircle2 className="w-4 h-4 text-[#178F47] shrink-0" />
                  <span>
                    Opens WhatsApp directly with our ready message template—just add details &amp;
                    send.
                  </span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* CLINIC HOURS & LOCATION REFERENCE STRIP */}
      <section className="w-full py-12 sm:py-16 bg-[#F8FBFD] border-t border-slate-100">
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {/* Consultation Timings */}
            <div className="rounded-[24px] bg-white border border-slate-200/80 p-6 sm:p-7 shadow-[0_8px_24px_rgba(11,63,82,0.04)]">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-10 h-10 rounded-full bg-[#EDF7FA] text-[#1587A8] flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#1587A8]">Clinic Hours</p>
                  <h3 className="font-display text-lg text-[#0B3F52]">
                    Best Timings to Call or Visit
                  </h3>
                </div>
              </div>

              <div className="divide-y divide-slate-100 text-sm">
                {CLINIC_INFO.timings.map((slot) => (
                  <div
                    key={slot.day}
                    className="py-2.5 flex flex-wrap items-center justify-between gap-2"
                  >
                    <span className="text-slate-600">{slot.day}</span>
                    <span className="font-mono text-xs sm:text-sm font-semibold text-[#0B3F52] tabular-nums">
                      {slot.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Clinic Location */}
            <div className="rounded-[24px] bg-white border border-slate-200/80 p-6 sm:p-7 shadow-[0_8px_24px_rgba(11,63,82,0.04)] flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-10 h-10 rounded-full bg-[#FDF2F1] text-[#D4261C] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[#D4261C]">In-Clinic Address</p>
                    <h3 className="font-display text-lg text-[#0B3F52]">
                      {CLINIC_INFO.clinicName}, {CLINIC_INFO.location}
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {CLINIC_INFO.fullAddress}
                </p>
                <p className="text-xs text-slate-500 mt-2">
                  Consultations are available via In-Clinic visit, Phone Call, or WhatsApp message.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={CLINIC_INFO.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#0B3F52] bg-[#EDF7FA] hover:bg-[#D3ECF5] active:scale-[0.98] rounded-full transition-all whitespace-nowrap"
                >
                  <MapPin className="w-4 h-4 text-[#D4261C] shrink-0" />
                  Get Google Directions
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
                <a
                  href={telDirectHref}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1587A8] hover:text-[#0B3F52] transition-colors whitespace-nowrap px-1"
                >
                  <PhoneCall className="w-3.5 h-3.5 shrink-0" />
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
