import { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  Clock,
  CheckCircle2,
  MapPin,
  Phone,
  PhoneCall,
  Printer,
  MessageCircle,
  Trash2,
  FileText,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Check,
  Pencil,
} from 'lucide-react';
import {
  CLINIC_INFO,
  CORE_SERVICES,
  type AppointmentRecord,
  type CaseHistoryRecord,
  type ConsultationMode,
} from '../types/clinic';

interface AppointmentSchedulerProps {
  selectedServiceTitle: string;
  appointments: AppointmentRecord[];
  caseHistories: CaseHistoryRecord[];
  preLinkedCaseId: string;
  onAddAppointment: (record: AppointmentRecord) => void;
  onDeleteAppointment: (id: string) => void;
  onOpenCaseHistoryForPatient: (patient: {
    fullName: string;
    phone: string;
    age: string;
    gender: string;
  }) => void;
}

const BOOKING_STEPS = [
  {
    id: 1,
    title: 'Mode & Service',
    subtitle: 'In-clinic, Call, or WhatsApp',
    detail: 'Choose whether you want an In-Clinic Visit, Phone Call, or WhatsApp Message consultation and select your service.',
  },
  {
    id: 2,
    title: 'Date & Time Slot',
    subtitle: 'Pick clinic schedule',
    detail: 'Select an available Monday to Saturday morning or evening consultation time slot.',
  },
  {
    id: 3,
    title: 'Patient Details',
    subtitle: 'Name, phone & concern',
    detail: 'Enter patient contact details and briefly describe your health concern.',
  },
  {
    id: 4,
    title: 'Confirm on Call / WhatsApp',
    subtitle: 'Review & reserve slot',
    detail: 'Verify your summary and confirm directly via WhatsApp message or a quick phone call.',
  },
] as const;

const MORNING_SLOTS = [
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '12:00 PM',
  '12:30 PM',
  '01:00 PM',
];
const EVENING_SLOTS = [
  '05:00 PM',
  '05:30 PM',
  '06:00 PM',
  '06:30 PM',
  '07:00 PM',
  '07:30 PM',
  '08:00 PM',
];

const CONSULTATION_MODES: {
  id: ConsultationMode;
  label: string;
  detail: string;
  icon: typeof MapPin;
}[] = [
  {
    id: 'in-clinic',
    label: 'In-Clinic Visit',
    detail: 'Amravati Clinic',
    icon: MapPin,
  },
  {
    id: 'phone-call',
    label: 'Phone Call',
    detail: 'Direct Audio Call',
    icon: PhoneCall,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp Message',
    detail: 'Chat & Reports',
    icon: MessageCircle,
  },
];

const SPECIALIZED_EXTRA_SERVICES = [
  'Digestive & Gastric Care',
  'Skin & Hair Homeopathic Care',
  'Respiratory & Allergy Care',
  'Women & Hormonal Health Care',
  'Pediatric Immunity Care',
  'Thyroid & Metabolic Care',
];

function getUpcomingClinicDates(count = 12) {
  const days: {
    iso: string;
    dayShort: string;
    dateNum: string;
    monthShort: string;
    fullLabel: string;
  }[] = [];
  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);

  while (days.length < count) {
    if (cursor.getDay() !== 0) {
      const iso = cursor.toISOString().split('T')[0];
      days.push({
        iso,
        dayShort: cursor.toLocaleDateString('en-IN', { weekday: 'short' }),
        dateNum: cursor.toLocaleDateString('en-IN', { day: '2-digit' }),
        monthShort: cursor.toLocaleDateString('en-IN', { month: 'short' }),
        fullLabel: cursor.toLocaleDateString('en-IN', {
          weekday: 'short',
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

export default function AppointmentScheduler({
  selectedServiceTitle,
  appointments,
  caseHistories,
  preLinkedCaseId,
  onAddAppointment,
  onDeleteAppointment,
  onOpenCaseHistoryForPatient,
}: AppointmentSchedulerProps) {
  const upcomingDates = useMemo(() => getUpcomingClinicDates(12), []);

  const [phase, setPhase] = useState<number>(1);
  const [mode, setMode] = useState<ConsultationMode>('in-clinic');
  const [serviceTitle, setServiceTitle] = useState<string>(
    selectedServiceTitle || CORE_SERVICES[0].title
  );
  const [selectedDateISO, setSelectedDateISO] = useState<string>(upcomingDates[0]?.iso ?? '');
  const [selectedSlot, setSelectedSlot] = useState<string>('10:30 AM');
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('Female');
  const [chiefConcern, setChiefConcern] = useState('');
  const [linkedCaseId, setLinkedCaseId] = useState<string>(preLinkedCaseId);
  const [formError, setFormError] = useState<string>('');
  const [activeConfirmation, setActiveConfirmation] = useState<AppointmentRecord | null>(null);

  useEffect(() => {
    if (selectedServiceTitle) {
      setServiceTitle(selectedServiceTitle);
      setActiveConfirmation(null);
      setPhase(1);
    }
  }, [selectedServiceTitle]);

  useEffect(() => {
    if (preLinkedCaseId) {
      setLinkedCaseId(preLinkedCaseId);
      const matched = caseHistories.find((c) => c.id === preLinkedCaseId);
      if (matched) {
        setPatientName(matched.fullName);
        setPhone(matched.phone);
        setAge(matched.age);
        setGender(matched.gender);
        setChiefConcern(matched.chiefComplaint);
      }
      setActiveConfirmation(null);
      setPhase(1);
    }
  }, [preLinkedCaseId, caseHistories]);

  const bookedSlotsForSelectedDate = useMemo(() => {
    return new Set(
      appointments.filter((a) => a.dateISO === selectedDateISO).map((a) => a.timeSlot)
    );
  }, [appointments, selectedDateISO]);

  const selectedDateObj =
    upcomingDates.find((d) => d.iso === selectedDateISO) ?? upcomingDates[0];

  const selectedModeObj =
    CONSULTATION_MODES.find((m) => m.id === mode) ?? CONSULTATION_MODES[0];

  const handleLinkCaseChange = (caseId: string) => {
    setLinkedCaseId(caseId);
    const matched = caseHistories.find((c) => c.id === caseId);
    if (matched) {
      if (!patientName) setPatientName(matched.fullName);
      if (!phone) setPhone(matched.phone);
      if (!age) setAge(matched.age);
      if (!chiefConcern) setChiefConcern(matched.chiefComplaint);
    }
  };

  const validatePhase = (currentPhase: number) => {
    setFormError('');
    if (currentPhase === 2) {
      if (!selectedDateISO) {
        setFormError('Please select a preferred consultation date.');
        return false;
      }
      if (!selectedSlot || bookedSlotsForSelectedDate.has(selectedSlot)) {
        setFormError('That time slot is already booked. Please select another available slot.');
        return false;
      }
    }
    if (currentPhase === 3) {
      const trimmedName = patientName.trim();
      const cleanedPhone = phone.replace(/\D/g, '');
      if (trimmedName.length < 2) {
        setFormError('Please enter the patient’s full name to continue.');
        return false;
      }
      if (cleanedPhone.length < 10) {
        setFormError('Please enter a valid 10-digit mobile or WhatsApp number.');
        return false;
      }
    }
    return true;
  };

  const handleNextPhase = () => {
    if (validatePhase(phase)) {
      setPhase((p) => Math.min(4, p + 1));
    }
  };

  const handleJumpPhase = (targetPhase: number) => {
    setFormError('');
    if (activeConfirmation) {
      setActiveConfirmation(null);
    }
    if (targetPhase <= phase) {
      setPhase(targetPhase);
      return;
    }
    for (let p = phase; p < targetPhase; p++) {
      if (!validatePhase(p)) {
        setPhase(p);
        return;
      }
    }
    setPhase(targetPhase);
  };

  const handleConfirmBooking = () => {
    if (!validatePhase(2)) {
      setPhase(2);
      return;
    }
    if (!validatePhase(3)) {
      setPhase(3);
      return;
    }

    const cleanedPhone = phone.replace(/\D/g, '');
    const bookingId = `SHC-${Math.floor(1000 + Math.random() * 9000)}`;
    const newRecord: AppointmentRecord = {
      id: bookingId,
      createdAt: new Date().toISOString(),
      patientName: patientName.trim(),
      phone: cleanedPhone.slice(-10),
      email: email.trim(),
      age: age.trim() || 'Not specified',
      gender,
      mode,
      serviceTitle,
      dateISO: selectedDateISO,
      dateLabel: selectedDateObj?.fullLabel ?? selectedDateISO,
      timeSlot: selectedSlot,
      chiefConcern: chiefConcern.trim() || 'General Homeopathic Consultation',
      linkedCaseId: linkedCaseId || undefined,
    };

    onAddAppointment(newRecord);
    setActiveConfirmation(newRecord);

    setPatientName('');
    setPhone('');
    setEmail('');
    setAge('');
    setChiefConcern('');
    setLinkedCaseId('');
    setPhase(1);
  };

  const buildWhatsAppUrl = (record: AppointmentRecord) => {
    const modeLabel =
      CONSULTATION_MODES.find((m) => m.id === record.mode)?.label ?? record.mode;
    const message = [
      `Hello ${CLINIC_INFO.consultantName} (${CLINIC_INFO.brandName}),`,
      `I would like to confirm my appointment booking:`,
      `• Booking Ref: ${record.id}`,
      `• Patient: ${record.patientName} (${record.age}, ${record.gender})`,
      `• Phone: ${record.phone}`,
      `• Service: ${record.serviceTitle}`,
      `• Mode: ${modeLabel}`,
      `• Date & Time: ${record.dateLabel} at ${record.timeSlot}`,
      `• Concern: ${record.chiefConcern}`,
      record.linkedCaseId ? `• Linked Case ID: ${record.linkedCaseId}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="space-y-6 xl:space-y-0 xl:grid xl:grid-cols-12 xl:gap-7 items-start">
      {/* COMPACT HORIZONTAL 4-STEP STEPPER FOR MOBILE, TABLET & SPLIT-SCREEN (< xl) */}
      <ol
        className="xl:hidden grid grid-cols-2 sm:grid-cols-4 gap-2.5"
        aria-label="Appointment booking steps"
      >
        {BOOKING_STEPS.map((stepObj) => {
          const isCurrent = !activeConfirmation && stepObj.id === phase;
          const isCompleted = Boolean(activeConfirmation) || stepObj.id < phase;

          return (
            <li key={stepObj.id}>
              <button
                type="button"
                onClick={() => handleJumpPhase(stepObj.id)}
                className={`w-full h-full text-left p-3 rounded-2xl border transition-colors cursor-pointer flex items-start gap-2.5 ${
                  isCurrent
                    ? 'bg-[#EDF7FA] border-[#1587A8]/60 shadow-xs'
                    : isCompleted
                    ? 'bg-[#FAFDFE] border-slate-200/80 hover:border-[#1587A8]/40'
                    : 'bg-white border-slate-200/70 hover:bg-[#FAFDFE]'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center font-mono text-[11px] font-bold shrink-0 mt-0.5 ${
                    isCurrent
                      ? 'bg-[#D4261C] text-white'
                      : isCompleted
                      ? 'bg-[#1587A8] text-white'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {isCompleted && !isCurrent ? (
                    <Check className="w-3 h-3" />
                  ) : (
                    `0${stepObj.id}`
                  )}
                </span>
                <div className="min-w-0">
                  <p className="font-display text-xs sm:text-[13px] font-bold text-[#0B3F52] leading-snug">
                    {stepObj.title}
                  </p>
                  <p className="text-[11px] text-slate-500 leading-snug mt-0.5">
                    {stepObj.subtitle}
                  </p>
                </div>
              </button>
            </li>
          );
        })}
      </ol>

      {/* LEFT COLUMN (xl: 4/12): VERTICAL BOOKING STEPS + DIRECT CALL & WHATSAPP DESK */}
      <aside className="order-2 xl:order-1 xl:col-span-4 space-y-5 xl:sticky xl:top-20">
        {/* Step-by-Step Vertical Booking Guide (Wide Desktop >= xl) */}
        <div className="hidden xl:block bg-white rounded-[24px] border border-slate-200/85 p-5 shadow-[0_8px_28px_rgba(11,63,82,0.05)]">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#D4261C] mb-1">
            Booking Steps
          </p>
          <h3 className="font-display text-lg font-bold text-[#0B3F52] mb-4">
            How to Book Your Appointment
          </h3>

          <ol className="space-y-2.5" aria-label="Appointment booking steps">
            {BOOKING_STEPS.map((stepObj) => {
              const isCurrent = !activeConfirmation && stepObj.id === phase;
              const isCompleted = Boolean(activeConfirmation) || stepObj.id < phase;

              return (
                <li key={stepObj.id}>
                  <button
                    type="button"
                    onClick={() => handleJumpPhase(stepObj.id)}
                    className={`w-full text-left p-3 rounded-2xl border transition-colors cursor-pointer flex items-start gap-3 ${
                      isCurrent
                        ? 'bg-[#EDF7FA] border-[#1587A8]/55'
                        : isCompleted
                        ? 'bg-[#FAFDFE] border-slate-200/80 hover:border-[#1587A8]/40'
                        : 'bg-white border-slate-200/70 hover:bg-[#FAFDFE]'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center font-mono text-xs font-bold shrink-0 mt-0.5 ${
                        isCurrent
                          ? 'bg-[#D4261C] text-white'
                          : isCompleted
                          ? 'bg-[#1587A8] text-white'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {isCompleted && !isCurrent ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        `0${stepObj.id}`
                      )}
                    </span>

                    <div className="min-w-0 flex-1">
                      <p
                        className={`font-display text-sm font-bold leading-snug ${
                          isCurrent ? 'text-[#0B3F52]' : 'text-[#0B3F52]/85'
                        }`}
                      >
                        {stepObj.title}
                      </p>
                      <p className="text-xs text-slate-500 leading-relaxed mt-0.5 break-words">
                        {isCurrent ? stepObj.detail : stepObj.subtitle}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Direct Appointment on Call & WhatsApp Message Only Card */}
        <div className="bg-[#0B3F52] text-white rounded-[24px] p-5 sm:p-6">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#91DCF2]">
            Book Directly on Call or WhatsApp
          </p>
          <h3 className="font-display text-lg sm:text-xl font-bold mt-1">{CLINIC_INFO.brandName}</h3>
          <p className="text-sm text-[#D1E8EF] mt-2 leading-relaxed">
            Appointments are available in-clinic, on phone call, or via WhatsApp message with{' '}
            {CLINIC_INFO.consultantName}.
          </p>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-2.5">
            <a
              href={`tel:+${CLINIC_INFO.whatsappNumber}`}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#D4261C] hover:bg-[#B01D15] rounded-full transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 shrink-0" />
              Call {CLINIC_INFO.phoneDisplay}
            </a>

            <a
              href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
                `Hello ${CLINIC_INFO.brandName}, I would like to book an appointment with ${CLINIC_INFO.consultantName}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0B3F52] bg-white hover:bg-[#EDF7FA] rounded-full transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#1587A8] shrink-0" />
              Book via WhatsApp
            </a>
          </div>

          <dl className="mt-5 pt-4 border-t border-white/15 space-y-2 text-xs">
            {CLINIC_INFO.timings.map((row) => (
              <div key={row.day} className="flex items-start justify-between gap-3">
                <dt className="text-[#CBE7F0]">{row.day}</dt>
                <dd className="font-mono text-xs tabular-nums text-white text-right shrink-0">
                  {row.hours}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </aside>

      {/* RIGHT COLUMN (xl: 8/12): INTERACTIVE APPOINTMENT FORM + SAVED VISITS */}
      <div className="order-1 xl:order-2 xl:col-span-8 space-y-6 min-w-0">
        <div className="bg-[#F4FAFC] rounded-[24px] p-5 sm:p-7">
          {activeConfirmation ? (
            <div className="space-y-6">
              <div className="flex items-start gap-3.5 pb-6 border-b border-[#0B3F52]/10">
                <div className="w-11 h-11 rounded-full bg-white text-emerald-700 shadow-xs flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-emerald-700">Appointment Confirmed</p>
                  <h3 className="font-display text-2xl font-bold text-[#0B3F52] mt-0.5">
                    Booking Slip ·{' '}
                    <span className="font-mono tabular-nums text-[#D4261C]">
                      {activeConfirmation.id}
                    </span>
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Your slot with {CLINIC_INFO.consultantName} is reserved. Confirm immediately
                    via WhatsApp message or by calling our clinic desk.
                  </p>
                </div>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-4 text-sm bg-white rounded-2xl p-6">
                <div>
                  <dt className="text-slate-500">Patient Name</dt>
                  <dd className="font-semibold text-[#0B3F52] mt-0.5">
                    {activeConfirmation.patientName} ({activeConfirmation.age} ·{' '}
                    {activeConfirmation.gender})
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Contact Number</dt>
                  <dd className="font-mono tabular-nums font-semibold text-[#0B3F52] mt-0.5">
                    +91 {activeConfirmation.phone}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Scheduled Date &amp; Time</dt>
                  <dd className="font-semibold text-[#D4261C] mt-0.5">
                    {activeConfirmation.dateLabel} ·{' '}
                    <span className="font-mono tabular-nums">{activeConfirmation.timeSlot}</span>
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Consultation Type</dt>
                  <dd className="font-semibold text-[#0B3F52] mt-0.5">
                    {activeConfirmation.serviceTitle} (
                    {CONSULTATION_MODES.find((m) => m.id === activeConfirmation.mode)?.label ??
                      activeConfirmation.mode}
                    )
                  </dd>
                </div>
                <div className="sm:col-span-2 pt-3 border-t border-slate-100">
                  <dt className="text-slate-500">Primary Concern</dt>
                  <dd className="text-slate-800 mt-0.5">{activeConfirmation.chiefConcern}</dd>
                </div>
                {activeConfirmation.linkedCaseId && (
                  <div className="sm:col-span-2">
                    <dt className="text-slate-500">Attached Case History</dt>
                    <dd className="font-mono font-semibold text-[#1587A8] mt-0.5">
                      {activeConfirmation.linkedCaseId}
                    </dd>
                  </div>
                )}
              </dl>

              <div className="flex flex-wrap items-center gap-3 no-print">
                <a
                  href={buildWhatsAppUrl(activeConfirmation)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1587A8] hover:bg-[#0F6A85] rounded-full transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  Send on WhatsApp
                </a>

                <a
                  href={`tel:+${CLINIC_INFO.whatsappNumber}`}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#D4261C] hover:bg-[#B01D15] rounded-full transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" />
                  Call Clinic Desk
                </a>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#0B3F52] bg-white hover:bg-slate-50 rounded-full transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Printer className="w-4 h-4" />
                  Print Slip
                </button>

                {!activeConfirmation.linkedCaseId && (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenCaseHistoryForPatient({
                        fullName: activeConfirmation.patientName,
                        phone: activeConfirmation.phone,
                        age:
                          activeConfirmation.age === 'Not specified'
                            ? ''
                            : activeConfirmation.age,
                        gender: activeConfirmation.gender,
                      })
                    }
                    className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#0B3F52] bg-white border border-slate-200 hover:bg-[#EDF7FA] rounded-full transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <FileText className="w-4 h-4 text-[#1587A8]" />
                    Fill Case History
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setActiveConfirmation(null);
                    setPhase(1);
                  }}
                  className="text-sm font-medium text-slate-600 hover:text-[#0B3F52] ml-auto cursor-pointer"
                >
                  Book Another Slot
                </button>
              </div>
            </div>
          ) : (
            <div>
              {/* Active Step Header */}
              <div className="pb-6 border-b border-[#0B3F52]/10 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#1587A8]">
                    Step {phase} of {BOOKING_STEPS.length}
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B3F52] mt-0.5">
                    {BOOKING_STEPS[phase - 1].title} —{' '}
                    <span className="font-normal text-slate-600">
                      {BOOKING_STEPS[phase - 1].subtitle}
                    </span>
                  </h3>
                </div>

                {/* Live Selection Breadcrumb */}
                <div className="flex items-center gap-2 text-xs text-slate-600 bg-white px-3.5 py-2 rounded-full border border-slate-200/80">
                  <span className="font-semibold text-[#0B3F52]">{selectedModeObj.label}</span>
                  {phase >= 2 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums text-[#D4261C] font-semibold">
                        {selectedDateObj?.dateNum} {selectedDateObj?.monthShort}, {selectedSlot}
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* STEP CONTENT BODY */}
              <div className="py-7 min-h-[320px]">
                {/* STEP 1: CONSULTATION MODE (IN-CLINIC, CALL, WHATSAPP ONLY) & SERVICE */}
                {phase === 1 && (
                  <div className="space-y-7">
                    <div>
                      <p className="text-sm font-semibold text-[#0B3F52] mb-1">
                        Choose Consultation Mode
                      </p>
                      <p className="text-xs text-slate-500 mb-3.5">
                        Available for in-clinic visit, phone call, or WhatsApp message only.
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {CONSULTATION_MODES.map((item) => {
                          const Icon = item.icon;
                          const active = mode === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setMode(item.id)}
                              className={`p-4 rounded-2xl text-left transition-colors duration-150 cursor-pointer flex flex-row sm:flex-col items-center sm:items-start gap-3 sm:gap-2.5 ${
                                active
                                  ? 'bg-[#0B3F52] text-white shadow-sm'
                                  : 'bg-white text-[#0B3F52] hover:bg-[#E7F4F8] border border-slate-200/70'
                              }`}
                            >
                              <div
                                className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                                  active
                                    ? 'bg-[#1587A8] text-white'
                                    : 'bg-[#EDF7FA] text-[#1587A8]'
                                }`}
                              >
                                <Icon className="w-4 h-4" />
                              </div>
                              <div className="min-w-0">
                                <p className="text-sm font-bold leading-snug">{item.label}</p>
                                <p
                                  className={`text-xs leading-snug mt-0.5 ${
                                    active ? 'text-[#CBE7F0]' : 'text-slate-500'
                                  }`}
                                >
                                  {item.detail}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-[#0B3F52] mb-3">
                        Choose Your Consultation Service
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {CORE_SERVICES.map((srv) => {
                          const active = serviceTitle === srv.title;
                          return (
                            <button
                              key={srv.id}
                              type="button"
                              onClick={() => setServiceTitle(srv.title)}
                              className={`p-4 rounded-2xl text-left transition-colors duration-150 cursor-pointer flex items-start justify-between gap-3 ${
                                active
                                  ? 'bg-[#1587A8] text-white'
                                  : 'bg-white text-[#0B3F52] hover:bg-[#E7F4F8]'
                              }`}
                            >
                              <div>
                                <p className="text-sm font-bold">{srv.title}</p>
                                <p
                                  className={`text-xs mt-1 ${
                                    active ? 'text-[#DCF3FA]' : 'text-slate-500'
                                  }`}
                                >
                                  {srv.duration}
                                </p>
                              </div>
                              {active && <Check className="w-4 h-4 shrink-0 mt-0.5" />}
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <span className="text-xs text-slate-500 mr-1">Or specialty focus:</span>
                        {SPECIALIZED_EXTRA_SERVICES.map((spec) => {
                          const active = serviceTitle === spec;
                          return (
                            <button
                              key={spec}
                              type="button"
                              onClick={() => setServiceTitle(spec)}
                              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[#D4261C] text-white'
                                  : 'bg-white text-[#0B3F52] hover:bg-[#FDF2F2] hover:text-[#D4261C]'
                              }`}
                            >
                              {spec}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {caseHistories.length > 0 && (
                      <div className="pt-4 border-t border-[#0B3F52]/10">
                        <label
                          htmlFor="appt-case-link"
                          className="block text-xs font-semibold text-[#0B3F52] mb-2"
                        >
                          Link an existing Patient Case History (Optional)
                        </label>
                        <select
                          id="appt-case-link"
                          value={linkedCaseId}
                          onChange={(e) => handleLinkCaseChange(e.target.value)}
                          className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white text-sm text-[#0B3F52] focus:outline-none focus:ring-2 focus:ring-[#1587A8]"
                        >
                          <option value="">Do not attach a case history</option>
                          {caseHistories.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.id} — {c.fullName} ({c.chiefComplaint.slice(0, 32)})
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>
                )}

                {/* STEP 2: DATE & TIME SLOT SELECTION */}
                {phase === 2 && (
                  <div className="space-y-7">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-semibold text-[#0B3F52] flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-[#1587A8]" />
                          Choose Preferred Date
                        </span>
                        <span className="text-xs text-slate-500">Mon – Sat Clinic Schedule</span>
                      </div>
                      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                        {upcomingDates.map((d) => {
                          const active = d.iso === selectedDateISO;
                          return (
                            <button
                              key={d.iso}
                              type="button"
                              onClick={() => {
                                setSelectedDateISO(d.iso);
                                setFormError('');
                              }}
                              className={`py-2.5 px-2 rounded-2xl text-center transition-colors duration-150 cursor-pointer ${
                                active
                                  ? 'bg-[#1587A8] text-white'
                                  : 'bg-white text-[#0B3F52] hover:bg-[#E4F3F7]'
                              }`}
                            >
                              <span
                                className={`block text-[11px] font-medium ${
                                  active ? 'text-[#DCF3FA]' : 'text-slate-500'
                                }`}
                              >
                                {d.dayShort}
                              </span>
                              <span className="block font-mono text-base font-bold tabular-nums mt-0.5">
                                {d.dateNum}
                              </span>
                              <span
                                className={`block text-[11px] ${
                                  active ? 'text-white/90' : 'text-slate-500'
                                }`}
                              >
                                {d.monthShort}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-[#0B3F52] flex items-center gap-2">
                          <Clock className="w-4 h-4 text-[#D4261C]" />
                          Available Slots for {selectedDateObj?.fullLabel}
                        </span>
                        <span className="text-xs text-slate-500">IST · 30 min intervals</span>
                      </div>

                      <div>
                        <p className="text-xs font-medium text-slate-500 mb-2">
                          Morning Session · 10:00 AM – 01:30 PM
                        </p>
                        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-2">
                          {MORNING_SLOTS.map((slot) => {
                            const isBooked = bookedSlotsForSelectedDate.has(slot);
                            const isSelected = selectedSlot === slot && !isBooked;
                            return (
                              <button
                                key={slot}
                                type="button"
                                disabled={isBooked}
                                onClick={() => {
                                  setSelectedSlot(slot);
                                  setFormError('');
                                }}
                                className={`py-2.5 px-1.5 rounded-xl text-xs font-mono tabular-nums font-medium transition-colors whitespace-nowrap ${
                                  isBooked
                                    ? 'bg-slate-200/70 text-slate-400 line-through cursor-not-allowed'
                                    : isSelected
                                    ? 'bg-[#D4261C] text-white cursor-pointer'
                                    : 'bg-white text-[#0B3F52] hover:bg-[#FDF2F2] hover:text-[#D4261C] cursor-pointer'
                                }`}
                              >
                                {slot}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <p className="text-xs font-medium text-slate-500 mb-2">
                          Evening Session · 05:00 PM – 08:30 PM
                        </p>
                        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-2">
                          {EVENING_SLOTS.map((slot) => {
                            const isBooked = bookedSlotsForSelectedDate.has(slot);
                            const isSelected = selectedSlot === slot && !isBooked;
                            return (
                              <button
                                key={slot}
                                type="button"
                                disabled={isBooked}
                                onClick={() => {
                                  setSelectedSlot(slot);
                                  setFormError('');
                                }}
                                className={`py-2.5 px-1.5 rounded-xl text-xs font-mono tabular-nums font-medium transition-colors whitespace-nowrap ${
                                  isBooked
                                    ? 'bg-slate-200/70 text-slate-400 line-through cursor-not-allowed'
                                    : isSelected
                                    ? 'bg-[#D4261C] text-white cursor-pointer'
                                    : 'bg-white text-[#0B3F52] hover:bg-[#FDF2F2] hover:text-[#D4261C] cursor-pointer'
                                }`}
                              >
                                {slot}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 3: PATIENT DETAILS */}
                {phase === 3 && (
                  <div className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="appt-name"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Patient Full Name *
                        </label>
                        <input
                          id="appt-name"
                          type="text"
                          required
                          value={patientName}
                          onChange={(e) => setPatientName(e.target.value)}
                          placeholder="e.g., Priya Deshmukh"
                          className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white text-sm text-[#0B3F52] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1587A8]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="appt-phone"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Mobile / WhatsApp Number *
                        </label>
                        <input
                          id="appt-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="10-digit number"
                          className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white text-sm font-mono tabular-nums text-[#0B3F52] placeholder:text-slate-400 placeholder:font-sans focus:outline-none focus:ring-2 focus:ring-[#1587A8]"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label
                            htmlFor="appt-age"
                            className="block text-xs font-semibold text-slate-700 mb-1.5"
                          >
                            Age (Years)
                          </label>
                          <input
                            id="appt-age"
                            type="number"
                            min={0}
                            max={110}
                            value={age}
                            onChange={(e) => setAge(e.target.value)}
                            placeholder="e.g., 32"
                            className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white text-sm font-mono tabular-nums text-[#0B3F52] placeholder:font-sans focus:outline-none focus:ring-2 focus:ring-[#1587A8]"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="appt-gender"
                            className="block text-xs font-semibold text-slate-700 mb-1.5"
                          >
                            Gender
                          </label>
                          <select
                            id="appt-gender"
                            value={gender}
                            onChange={(e) => setGender(e.target.value)}
                            className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-white text-sm text-[#0B3F52] focus:outline-none focus:ring-2 focus:ring-[#1587A8]"
                          >
                            <option value="Female">Female</option>
                            <option value="Male">Male</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="appt-email"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Email Address (Optional)
                        </label>
                        <input
                          id="appt-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@example.com"
                          className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white text-sm text-[#0B3F52] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1587A8]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="appt-concern"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Brief Health Concern or Reason for Visit
                      </label>
                      <textarea
                        id="appt-concern"
                        rows={3}
                        value={chiefConcern}
                        onChange={(e) => setChiefConcern(e.target.value)}
                        placeholder="Briefly mention your main concern (e.g., recurring sinus allergy, sleep stress, skin dryness)..."
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#0B3F52] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1587A8]"
                      />
                    </div>
                  </div>
                )}

                {/* STEP 4: REVIEW & CONFIRM */}
                {phase === 4 && (
                  <div className="space-y-5">
                    <p className="text-sm text-slate-600">
                      Please verify your appointment details below before confirming your slot with{' '}
                      <strong className="text-[#0B3F52]">{CLINIC_INFO.consultantName}</strong>.
                    </p>

                    <div className="bg-white rounded-2xl divide-y divide-slate-100 text-sm">
                      <div className="p-5 flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xs font-medium text-slate-500">
                            Step 1 · Consultation Mode &amp; Service
                          </p>
                          <p className="font-semibold text-[#0B3F52] mt-1">
                            {serviceTitle} · {selectedModeObj.label}
                          </p>
                          {linkedCaseId && (
                            <p className="text-xs font-mono text-[#1587A8] mt-1">
                              Attached Case ID: {linkedCaseId}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => setPhase(1)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#1587A8] hover:text-[#0B3F52] cursor-pointer shrink-0"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                          Edit
                        </button>
                      </div>

                      <div className="p-5 flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xs font-medium text-slate-500">
                            Step 2 · Selected Date &amp; Time
                          </p>
                          <p className="font-semibold text-[#D4261C] mt-1">
                            {selectedDateObj?.fullLabel} ·{' '}
                            <span className="font-mono tabular-nums">{selectedSlot}</span>
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setPhase(2)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#1587A8] hover:text-[#0B3F52] cursor-pointer shrink-0"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                          Edit
                        </button>
                      </div>

                      <div className="p-5 flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xs font-medium text-slate-500">
                            Step 3 · Patient Information
                          </p>
                          <p className="font-semibold text-[#0B3F52] mt-1">
                            {patientName} ({age || 'Age not specified'} · {gender})
                          </p>
                          <p className="font-mono text-xs tabular-nums text-slate-600 mt-0.5">
                            +91 {phone.replace(/\D/g, '').slice(-10)}
                            {email ? ` · ${email}` : ''}
                          </p>
                          {chiefConcern && (
                            <p className="text-xs text-slate-600 mt-1.5">
                              Concern: {chiefConcern}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => setPhase(3)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#1587A8] hover:text-[#0B3F52] cursor-pointer shrink-0"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                          Edit
                        </button>
                      </div>
                    </div>

                    <p className="text-xs text-slate-500">
                      No advance payment is required to reserve your slot. Confirm directly by phone
                      call or WhatsApp message right after reserving.
                    </p>
                  </div>
                )}
              </div>

              {formError && (
                <div
                  role="alert"
                  className="mb-5 flex items-center gap-2.5 p-3.5 rounded-xl bg-[#FDF2F2] text-sm text-[#991B1B]"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {/* Step Navigation Footer */}
              <div className="pt-5 border-t border-[#0B3F52]/10 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={phase === 1}
                  onClick={() => {
                    setFormError('');
                    setPhase((p) => Math.max(1, p - 1));
                  }}
                  className={`inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold rounded-full transition-colors ${
                    phase === 1
                      ? 'bg-white/60 text-slate-400 cursor-not-allowed'
                      : 'bg-white text-[#0B3F52] hover:bg-slate-50 cursor-pointer'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back
                </button>

                {phase < 4 ? (
                  <button
                    type="button"
                    onClick={handleNextPhase}
                    className="inline-flex items-center gap-1.5 px-6 py-3 text-sm font-semibold text-white bg-[#1587A8] hover:bg-[#0F6A85] rounded-full transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {phase === 1 && 'Continue to Date & Time'}
                    {phase === 2 && 'Continue to Patient Info'}
                    {phase === 3 && 'Review Appointment'}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleConfirmBooking}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-semibold text-white bg-[#D4261C] hover:bg-[#B01D15] rounded-full transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Confirm Appointment Slot
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Saved Scheduled Visits */}
        {appointments.length > 0 && (
          <div className="bg-white rounded-[24px] border border-slate-200/80 p-6">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200">
              <h3 className="font-display text-base font-bold text-[#0B3F52]">
                Your Scheduled Visits
              </h3>
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                {appointments.length} saved
              </span>
            </div>

            <div className="divide-y divide-slate-200">
              {appointments.map((item) => (
                <div key={item.id} className="py-4 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-[#D4261C] tabular-nums">
                        {item.id}
                      </span>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <span className="text-sm font-semibold text-[#0B3F52] truncate">
                        {item.patientName}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1">
                      {item.serviceTitle} ({CONSULTATION_MODES.find((m) => m.id === item.mode)?.label ?? item.mode})
                    </p>
                    <p className="font-mono text-xs text-[#1587A8] tabular-nums mt-1">
                      {item.dateLabel} · {item.timeSlot}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={buildWhatsAppUrl(item)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Send WhatsApp confirmation for ${item.id}`}
                      className="w-9 h-9 rounded-full bg-[#EDF7FA] text-[#1587A8] hover:bg-[#1587A8] hover:text-white flex items-center justify-center transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => onDeleteAppointment(item.id)}
                      aria-label={`Remove booking ${item.id}`}
                      className="w-9 h-9 rounded-full bg-slate-100 text-slate-500 hover:bg-[#FDF2F2] hover:text-[#D4261C] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
