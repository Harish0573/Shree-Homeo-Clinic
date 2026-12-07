import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  MessageCircle,
  Printer,
  RotateCcw,
  CalendarPlus,
  AlertCircle,
  ClipboardCheck,
} from 'lucide-react';
import { CLINIC_INFO, type CaseHistoryRecord } from '../types/clinic';

interface CaseHistoryFormProps {
  caseHistories: CaseHistoryRecord[];
  prefillPatient: { fullName: string; phone: string; age: string; gender: string } | null;
  onSaveCaseHistory: (record: CaseHistoryRecord) => void;
  onAttachCaseToAppointment: (caseId: string) => void;
}

const STEPS = [
  { id: 1, label: 'Patient Profile' },
  { id: 2, label: 'Complaints & Modalities' },
  { id: 3, label: 'Physical Generals' },
  { id: 4, label: 'Mind & Emotions' },
  { id: 5, label: 'History & Review' },
];

const AGGRAVATION_OPTIONS = [
  'Cold Air / Winter',
  'Warmth / Summer Heat',
  'Damp / Rainy Weather',
  'Morning Waking',
  'Evening / Night',
  'Physical Exertion',
  'After Eating',
  'Emotional Stress',
  'Noise / Bright Light',
];

const AMELIORATION_OPTIONS = [
  'Warm Applications',
  'Open Fresh Air',
  'Rest / Lying Down',
  'Gentle Movement',
  'Firm Pressure',
  'Warm Drinks',
  'Cold Compress',
  'Quiet & Solitude',
];

const TEMPERAMENT_OPTIONS = [
  'Sensitive & Empathetic',
  'Anxious / Worries Easily',
  'Reserved / Keeps Feelings Inside',
  'Perfectionist & Detail-Oriented',
  'Easily Overwhelmed',
  'Irritable Under Pressure',
  'Feels Better with Consolation',
  'Prefers Solitude When Upset',
];

const FAMILY_HISTORY_OPTIONS = [
  'Diabetes',
  'Hypertension (BP)',
  'Thyroid Disorder',
  'Asthma / Allergies',
  'Migraine',
  'Skin Conditions (Eczema / Psoriasis)',
  'Heart Condition',
  'Autoimmune / Arthritis',
];

type CaseDraft = Omit<CaseHistoryRecord, 'id' | 'createdAt'>;

const INITIAL_DRAFT: CaseDraft = {
  fullName: '',
  age: '',
  gender: 'Female',
  maritalStatus: 'Married',
  occupation: '',
  phone: '',
  city: 'Amravati',
  visitType: 'New Constitutional Case',
  chiefComplaint: '',
  duration: '',
  locationAndSensation: '',
  aggravations: [],
  aggravationNotes: '',
  ameliorations: [],
  ameliorationNotes: '',
  concomitants: '',
  thermalState: 'Ambithermal (Balanced)',
  appetite: 'Normal & regular',
  thirst: 'Moderate thirst',
  cravings: '',
  aversions: '',
  perspiration: 'Normal',
  sleepPattern: '',
  digestionAndBowel: '',
  stressLevel: 5,
  temperamentTraits: [],
  emotionalTriggers: '',
  counsellingGoals: '',
  pastIllnesses: '',
  familyHistory: [],
  currentMedications: '',
  knownAllergies: '',
  consentAgreed: false,
};

const SAMPLE_DRAFT: CaseDraft = {
  fullName: 'Ananya Kulkarni',
  age: '34',
  gender: 'Female',
  maritalStatus: 'Married',
  occupation: 'School Teacher',
  phone: '9823011223',
  city: 'Amravati',
  visitType: 'New Constitutional Case',
  chiefComplaint: 'Recurrent allergic sinusitis with frontal headaches and evening fatigue',
  duration: '3 years (worse during seasonal changes)',
  locationAndSensation: 'Forehead pressure and nasal congestion radiating toward right temple',
  aggravations: ['Cold Air / Winter', 'Damp / Rainy Weather', 'Emotional Stress'],
  aggravationNotes: 'Worse early mornings after exposure to fan or cool breeze.',
  ameliorations: ['Warm Applications', 'Warm Drinks', 'Rest / Lying Down'],
  ameliorationNotes: 'Steam inhalation and warm herbal tea bring temporary relief.',
  concomitants: 'Mild acidity and disturbed sleep around 3:00 AM when deadlines build up.',
  thermalState: 'Chilly (Feels cold easily)',
  appetite: 'Reduced during headache episodes',
  thirst: 'Small sips of warm water frequently',
  cravings: 'Warm savoury snacks, sweets occasionally',
  aversions: 'Very cold drinks, sour curd at night',
  perspiration: 'Mild on forehead and palms when anxious',
  sleepPattern: 'Light sleeper; wakes around 3 AM thinking about work responsibilities',
  digestionAndBowel: 'Occasional bloating after late dinners; bowel mostly regular',
  stressLevel: 7,
  temperamentTraits: [
    'Sensitive & Empathetic',
    'Perfectionist & Detail-Oriented',
    'Feels Better with Consolation',
  ],
  emotionalTriggers: 'Work-family balance expectations and worrying about loved ones’ health.',
  counsellingGoals: 'Build calmer evening wind-down habits and manage perfectionism stress.',
  pastIllnesses: 'Recurrent tonsillitis in childhood; no major surgeries.',
  familyHistory: ['Asthma / Allergies', 'Thyroid Disorder'],
  currentMedications: 'Occasional antihistamine tablet during severe flare-ups',
  knownAllergies: 'Dust mites, sudden cold air',
  consentAgreed: true,
};

export default function CaseHistoryForm({
  caseHistories,
  prefillPatient,
  onSaveCaseHistory,
  onAttachCaseToAppointment,
}: CaseHistoryFormProps) {
  const [step, setStep] = useState(1);
  const [draft, setDraft] = useState<CaseDraft>(INITIAL_DRAFT);
  const [errorMsg, setErrorMsg] = useState('');
  const [completedRecord, setCompletedRecord] = useState<CaseHistoryRecord | null>(null);

  useEffect(() => {
    if (prefillPatient) {
      setDraft((prev) => ({
        ...prev,
        fullName: prefillPatient.fullName || prev.fullName,
        phone: prefillPatient.phone || prev.phone,
        age: prefillPatient.age || prev.age,
        gender: prefillPatient.gender || prev.gender,
      }));
      setCompletedRecord(null);
      setStep(1);
    }
  }, [prefillPatient]);

  const toggleMultiValue = (
    field: 'aggravations' | 'ameliorations' | 'temperamentTraits' | 'familyHistory',
    value: string
  ) => {
    setDraft((prev) => {
      const current = prev[field];
      const next = current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value];
      return { ...prev, [field]: next };
    });
  };

  const validateStep = (targetStep: number) => {
    setErrorMsg('');
    if (targetStep === 1) {
      if (draft.fullName.trim().length < 2) {
        setErrorMsg('Please enter the patient’s full name before continuing.');
        return false;
      }
      if (!draft.age.trim()) {
        setErrorMsg('Please provide patient age for constitutional evaluation.');
        return false;
      }
      if (draft.phone.replace(/\D/g, '').length < 10) {
        setErrorMsg('Please enter a valid 10-digit mobile number.');
        return false;
      }
    }
    if (targetStep === 2) {
      if (draft.chiefComplaint.trim().length < 5) {
        setErrorMsg('Please describe the chief complaint so Dr. Rani can review your case.');
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((s) => Math.min(5, s + 1));
    }
  };

  const handleCompleteSubmission = () => {
    setErrorMsg('');
    if (!validateStep(1)) {
      setStep(1);
      return;
    }
    if (!validateStep(2)) {
      setStep(2);
      return;
    }
    if (!draft.consentAgreed) {
      setErrorMsg(
        'Please confirm patient confidentiality & clinical intake consent before saving.'
      );
      return;
    }

    const record: CaseHistoryRecord = {
      ...draft,
      id: `CASE-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
    };
    onSaveCaseHistory(record);
    setCompletedRecord(record);
  };

  const buildPlainTextSummary = (rec: CaseHistoryRecord) => {
    return [
      `SHREE HOMEO CARE — CLASSICAL HOMEOPATHIC CASE HISTORY`,
      `Consultant: ${CLINIC_INFO.consultantName} (${CLINIC_INFO.location})`,
      `Case Reference: ${rec.id} | Submitted: ${new Date(rec.createdAt).toLocaleString('en-IN')}`,
      `------------------------------------------------------------`,
      `1. PATIENT PROFILE`,
      `Name: ${rec.fullName} | Age/Gender: ${rec.age} yrs / ${rec.gender} | Marital: ${rec.maritalStatus}`,
      `Phone: +91 ${rec.phone} | City: ${rec.city} | Occupation: ${rec.occupation || '—'}`,
      `Visit Type: ${rec.visitType}`,
      ``,
      `2. CHIEF COMPLAINTS & MODALITIES`,
      `Chief Complaint: ${rec.chiefComplaint}`,
      `Duration: ${rec.duration || '—'}`,
      `Location & Sensation: ${rec.locationAndSensation || '—'}`,
      `Aggravation (< Worse from): ${rec.aggravations.join(', ') || 'None noted'} ${rec.aggravationNotes ? `(${rec.aggravationNotes})` : ''}`,
      `Amelioration (> Better from): ${rec.ameliorations.join(', ') || 'None noted'} ${rec.ameliorationNotes ? `(${rec.ameliorationNotes})` : ''}`,
      `Concomitants: ${rec.concomitants || '—'}`,
      ``,
      `3. PHYSICAL GENERALS & CONSTITUTION`,
      `Thermal State: ${rec.thermalState}`,
      `Appetite: ${rec.appetite} | Thirst: ${rec.thirst}`,
      `Cravings: ${rec.cravings || '—'} | Aversions: ${rec.aversions || '—'}`,
      `Perspiration: ${rec.perspiration || '—'}`,
      `Sleep & Dreams: ${rec.sleepPattern || '—'}`,
      `Digestion & Bowel: ${rec.digestionAndBowel || '—'}`,
      ``,
      `4. MIND, STRESS & EMOTIONAL PROFILE`,
      `Stress Level: ${rec.stressLevel}/10`,
      `Temperament: ${rec.temperamentTraits.join(', ') || '—'}`,
      `Emotional Triggers: ${rec.emotionalTriggers || '—'}`,
      `Counselling Goals: ${rec.counsellingGoals || '—'}`,
      ``,
      `5. MEDICAL & FAMILY HISTORY`,
      `Past Illnesses: ${rec.pastIllnesses || '—'}`,
      `Family History: ${rec.familyHistory.join(', ') || 'None reported'}`,
      `Current Medications: ${rec.currentMedications || 'None'}`,
      `Known Allergies: ${rec.knownAllergies || 'None'}`,
    ].join('\n');
  };

  const handleDownloadSummary = (rec: CaseHistoryRecord) => {
    const content = buildPlainTextSummary(rec);
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${rec.id}_${rec.fullName.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const buildWhatsAppCaseUrl = (rec: CaseHistoryRecord) => {
    const brief = [
      `Hello ${CLINIC_INFO.consultantName}, I have completed my Pre-Visit Case History at ${CLINIC_INFO.brandName}:`,
      `• Case ID: ${rec.id}`,
      `• Patient: ${rec.fullName} (${rec.age} yrs, ${rec.gender})`,
      `• Phone: ${rec.phone}`,
      `• Chief Complaint: ${rec.chiefComplaint}`,
      `• Thermal State: ${rec.thermalState}`,
      `• Stress Level: ${rec.stressLevel}/10`,
      `• Aggravations (<): ${rec.aggravations.slice(0, 3).join(', ') || 'Noted in sheet'}`,
      `• Ameliorations (>): ${rec.ameliorations.slice(0, 3).join(', ') || 'Noted in sheet'}`,
    ].join('\n');

    return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(brief)}`;
  };

  if (completedRecord) {
    return (
      <div className="bg-[#F4FAFC] rounded-[28px] p-6 sm:p-9 lg:p-11 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#0B3F52]/10">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-full bg-white text-emerald-700 shadow-xs flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-emerald-700">
                Clinical Case History Recorded
              </p>
              <h3 className="font-display text-2xl font-bold text-[#0B3F52] mt-0.5">
                Constitutional Intake Sheet ·{' '}
                <span className="font-mono tabular-nums text-[#1587A8]">
                  {completedRecord.id}
                </span>
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Ready for clinical review by {CLINIC_INFO.consultantName}. Attach this Case ID to
                your appointment or print/share ahead of your visit.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setCompletedRecord(null);
              setDraft(INITIAL_DRAFT);
              setStep(1);
            }}
            className="text-sm font-semibold text-slate-600 hover:text-[#0B3F52] no-print cursor-pointer whitespace-nowrap self-start"
          >
            Start New Case Form
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm bg-white rounded-2xl p-6 sm:p-8">
          <div className="space-y-2">
            <h4 className="font-display font-bold text-[#0B3F52] border-b border-slate-100 pb-2">
              1. Patient Demographics
            </h4>
            <p>
              <span className="text-slate-500">Name:</span>{' '}
              <strong className="text-[#0B3F52]">{completedRecord.fullName}</strong>
            </p>
            <p>
              <span className="text-slate-500">Age / Sex:</span> {completedRecord.age} yrs ·{' '}
              {completedRecord.gender} · {completedRecord.maritalStatus}
            </p>
            <p>
              <span className="text-slate-500">Contact:</span>{' '}
              <span className="font-mono tabular-nums">+91 {completedRecord.phone}</span> ·{' '}
              {completedRecord.city}
            </p>
            <p>
              <span className="text-slate-500">Visit Type:</span> {completedRecord.visitType}
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-display font-bold text-[#0B3F52] border-b border-slate-100 pb-2">
              2. Chief Complaint &amp; Modalities
            </h4>
            <p>
              <span className="text-slate-500">Complaint:</span>{' '}
              <strong className="text-[#0B3F52]">{completedRecord.chiefComplaint}</strong>
            </p>
            {completedRecord.duration && (
              <p>
                <span className="text-slate-500">Duration:</span> {completedRecord.duration}
              </p>
            )}
            <p>
              <span className="text-slate-500">Aggravation (&lt;):</span>{' '}
              {completedRecord.aggravations.join(', ') || 'None specified'}
            </p>
            <p>
              <span className="text-slate-500">Amelioration (&gt;):</span>{' '}
              {completedRecord.ameliorations.join(', ') || 'None specified'}
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-display font-bold text-[#0B3F52] border-b border-slate-100 pb-2">
              3. Physical Generals
            </h4>
            <p>
              <span className="text-slate-500">Thermal Reaction:</span>{' '}
              <strong className="text-[#1587A8]">{completedRecord.thermalState}</strong>
            </p>
            <p>
              <span className="text-slate-500">Appetite &amp; Thirst:</span>{' '}
              {completedRecord.appetite} · {completedRecord.thirst}
            </p>
            {completedRecord.cravings && (
              <p>
                <span className="text-slate-500">Cravings:</span> {completedRecord.cravings}
              </p>
            )}
            {completedRecord.sleepPattern && (
              <p>
                <span className="text-slate-500">Sleep:</span> {completedRecord.sleepPattern}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <h4 className="font-display font-bold text-[#0B3F52] border-b border-slate-100 pb-2">
              4. Mind &amp; Medical History
            </h4>
            <p>
              <span className="text-slate-500">Stress Index:</span>{' '}
              <strong className="font-mono tabular-nums text-[#D4261C]">
                {completedRecord.stressLevel}/10
              </strong>
            </p>
            <p>
              <span className="text-slate-500">Disposition:</span>{' '}
              {completedRecord.temperamentTraits.join(', ') || '—'}
            </p>
            <p>
              <span className="text-slate-500">Family History:</span>{' '}
              {completedRecord.familyHistory.join(', ') || 'None noted'}
            </p>
            {completedRecord.currentMedications && (
              <p>
                <span className="text-slate-500">Current Medications:</span>{' '}
                {completedRecord.currentMedications}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2 no-print">
          <button
            type="button"
            onClick={() => onAttachCaseToAppointment(completedRecord.id)}
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#D4261C] hover:bg-[#B01D15] rounded-full transition-colors cursor-pointer whitespace-nowrap"
          >
            <CalendarPlus className="w-4 h-4" />
            Attach Case to Appointment
          </button>

          <a
            href={buildWhatsAppCaseUrl(completedRecord)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1587A8] hover:bg-[#0F6A85] rounded-full transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            Share Summary on WhatsApp
          </a>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#0B3F52] bg-white hover:bg-slate-50 rounded-full transition-colors cursor-pointer whitespace-nowrap"
          >
            <Printer className="w-4 h-4" />
            Print / Save PDF
          </button>

          <button
            type="button"
            onClick={() => handleDownloadSummary(completedRecord)}
            className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#0B3F52] bg-white hover:bg-slate-50 rounded-full transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            Download Record (.txt)
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start">
      {/* Main 5-Step Clinical Intake Form (Borderless Pastel Surface) */}
      <div className="lg:col-span-8 bg-[#F4FAFC] rounded-[28px] p-6 sm:p-9 lg:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#0B3F52]/10">
          <div>
            <p className="text-xs font-semibold text-[#1587A8]">
              Classical Homeopathic Clinical Intake
            </p>
            <h3 className="font-display text-xl font-bold text-[#0B3F52] mt-0.5">
              Step {step} of {STEPS.length}: {STEPS[step - 1].label}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setDraft(SAMPLE_DRAFT);
                setErrorMsg('');
              }}
              className="px-3.5 py-1.5 text-xs font-semibold text-[#1587A8] bg-white hover:bg-[#E7F4F8] rounded-full transition-colors cursor-pointer whitespace-nowrap"
            >
              Load Sample Case
            </button>
            <button
              type="button"
              onClick={() => {
                setDraft(INITIAL_DRAFT);
                setStep(1);
                setErrorMsg('');
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-[#0B3F52] rounded-full bg-white cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>

        {/* Clickable 5-Step Progress Bar */}
        <nav
          className="grid grid-cols-5 gap-2.5 py-5 border-b border-[#0B3F52]/[0.07]"
          aria-label="Case history steps"
        >
          {STEPS.map((s) => {
            const isCurrent = s.id === step;
            const isPast = s.id < step;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  if (s.id < step || validateStep(step)) {
                    setStep(s.id);
                  }
                }}
                className="text-left group cursor-pointer focus-visible:outline-none"
              >
                <div
                  className={`h-1.5 rounded-full transition-colors ${
                    isCurrent
                      ? 'bg-[#D4261C]'
                      : isPast
                      ? 'bg-[#1587A8]'
                      : 'bg-slate-200/90 group-hover:bg-slate-300'
                  }`}
                />
                <span
                  className={`block mt-2 text-[11px] sm:text-xs font-medium truncate ${
                    isCurrent ? 'text-[#0B3F52] font-semibold' : 'text-slate-500'
                  }`}
                >
                  {s.id}. {s.label}
                </span>
              </button>
            );
          })}
        </nav>

        <div className="py-6 space-y-5">
          {step === 1 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="ch-name"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="ch-name"
                    type="text"
                    value={draft.fullName}
                    onChange={(e) => setDraft({ ...draft, fullName: e.target.value })}
                    placeholder="Patient full name"
                    className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white text-sm text-[#0B3F52] focus:outline-none focus:ring-2 focus:ring-[#1587A8]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="ch-age"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Age (Years) *
                    </label>
                    <input
                      id="ch-age"
                      type="number"
                      min={0}
                      max={110}
                      value={draft.age}
                      onChange={(e) => setDraft({ ...draft, age: e.target.value })}
                      placeholder="e.g., 34"
                      className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white text-sm font-mono tabular-nums text-[#0B3F52] focus:outline-none focus:ring-2 focus:ring-[#1587A8]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="ch-gender"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Sex / Gender
                    </label>
                    <select
                      id="ch-gender"
                      value={draft.gender}
                      onChange={(e) => setDraft({ ...draft, gender: e.target.value })}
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
                    htmlFor="ch-phone"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Mobile / WhatsApp Number *
                  </label>
                  <input
                    id="ch-phone"
                    type="tel"
                    value={draft.phone}
                    onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
                    placeholder="10-digit mobile number"
                    className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white text-sm font-mono tabular-nums text-[#0B3F52] focus:outline-none focus:ring-2 focus:ring-[#1587A8]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ch-occupation"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Occupation / Daily Routine
                  </label>
                  <input
                    id="ch-occupation"
                    type="text"
                    value={draft.occupation}
                    onChange={(e) => setDraft({ ...draft, occupation: e.target.value })}
                    placeholder="e.g., Teacher, Student, Homemaker, Engineer"
                    className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white text-sm text-[#0B3F52] focus:outline-none focus:ring-2 focus:ring-[#1587A8]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ch-marital"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Marital Status
                  </label>
                  <select
                    id="ch-marital"
                    value={draft.maritalStatus}
                    onChange={(e) => setDraft({ ...draft, maritalStatus: e.target.value })}
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-white text-sm text-[#0B3F52] focus:outline-none focus:ring-2 focus:ring-[#1587A8]"
                  >
                    <option value="Single">Single</option>
                    <option value="Married">Married</option>
                    <option value="Child / Minor">Child / Minor</option>
                    <option value="Prefer not to say">Prefer not to say</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="ch-city"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    City / Location
                  </label>
                  <input
                    id="ch-city"
                    type="text"
                    value={draft.city}
                    onChange={(e) => setDraft({ ...draft, city: e.target.value })}
                    placeholder="e.g., Amravati"
                    className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white text-sm text-[#0B3F52] focus:outline-none focus:ring-2 focus:ring-[#1587A8]"
                  />
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-slate-700 mb-2">
                  Consultation Intake Type
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {(['New Constitutional Case', 'Follow-up Review'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setDraft({ ...draft, visitType: type })}
                      className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-full transition-colors cursor-pointer ${
                        draft.visitType === type
                          ? 'bg-[#0B3F52] text-white'
                          : 'bg-white text-slate-700 hover:bg-[#E7F4F8]'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div>
                <label
                  htmlFor="ch-complaint"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Primary Chief Complaint *
                </label>
                <textarea
                  id="ch-complaint"
                  rows={3}
                  value={draft.chiefComplaint}
                  onChange={(e) => setDraft({ ...draft, chiefComplaint: e.target.value })}
                  placeholder="Describe your main health concern in your own words..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#0B3F52] focus:outline-none focus:ring-2 focus:ring-[#1587A8]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="ch-duration"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Duration &amp; Onset
                  </label>
                  <input
                    id="ch-duration"
                    type="text"
                    value={draft.duration}
                    onChange={(e) => setDraft({ ...draft, duration: e.target.value })}
                    placeholder="e.g., 6 months, started after monsoon"
                    className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white text-sm text-[#0B3F52] focus:outline-none focus:ring-2 focus:ring-[#1587A8]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="ch-location"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Exact Location &amp; Sensation
                  </label>
                  <input
                    id="ch-location"
                    type="text"
                    value={draft.locationAndSensation}
                    onChange={(e) => setDraft({ ...draft, locationAndSensation: e.target.value })}
                    placeholder="e.g., Throbbing right-side pain, burning, itching"
                    className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white text-sm text-[#0B3F52] focus:outline-none focus:ring-2 focus:ring-[#1587A8]"
                  />
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#D4261C] mb-2">
                  Aggravation (&lt;) — What makes symptoms WORSE?
                </p>
                <div className="flex flex-wrap gap-2">
                  {AGGRAVATION_OPTIONS.map((opt) => {
                    const active = draft.aggravations.includes(opt);
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => toggleMultiValue('aggravations', opt)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#D4261C] text-white'
                            : 'bg-white text-slate-700 hover:bg-[#FDF2F2] hover:text-[#D4261C]'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                <input
                  type="text"
                  value={draft.aggravationNotes}
                  onChange={(e) => setDraft({ ...draft, aggravationNotes: e.target.value })}
                  placeholder="Any specific trigger or time of day that worsens discomfort?"
                  className="mt-2.5 w-full h-10 px-4 rounded-xl border border-slate-200 bg-white text-sm text-[#0B3F52] focus:outline-none focus:ring-2 focus:ring-[#1587A8]"
                />
              </div>

              <div>
                <p className="text-xs font-semibold text-[#1587A8] mb-2">
                  Amelioration (&gt;) — What makes symptoms BETTER?
                </p>
                <div className="flex flex-wrap gap-2">
                  {AMELIORATION_OPTIONS.map((opt) => {
                    const active = draft.ameliorations.includes(opt);
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => toggleMultiValue('ameliorations', opt)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#1587A8] text-white'
                            : 'bg-white text-slate-700 hover:bg-[#E7F4F8] hover:text-[#0B3F52]'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                <input
                  type="text"
                  value={draft.ameliorationNotes}
                  onChange={(e) => setDraft({ ...draft, ameliorationNotes: e.target.value })}
                  placeholder="Additional relief notes (optional)"
                  className="mt-2.5 w-full h-10 px-4 rounded-xl border border-slate-200 bg-white text-sm text-[#0B3F52] focus:outline-none focus:ring-2 focus:ring-[#1587A8]"
                />
              </div>

              <div>
                <label
                  htmlFor="ch-concomitants"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Associated / Accompanying Symptoms
                </label>
                <input
                  id="ch-concomitants"
                  type="text"
                  value={draft.concomitants}
                  onChange={(e) => setDraft({ ...draft, concomitants: e.target.value })}
                  placeholder="e.g., Acidity with headache, fatigue during flare-ups"
                  className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white text-sm text-[#0B3F52] focus:outline-none focus:ring-2 focus:ring-[#1587A8]"
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <div>
                <span className="block text-xs font-semibold text-slate-700 mb-2">
                  Thermal Constitution (Overall Temperature Sensitivity)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {(
                    [
                      'Chilly (Feels cold easily)',
                      'Hot (Feels warm easily)',
                      'Ambithermal (Balanced)',
                    ] as const
                  ).map((thermal) => (
                    <button
                      key={thermal}
                      type="button"
                      onClick={() => setDraft({ ...draft, thermalState: thermal })}
                      className={`p-3 rounded-2xl text-xs sm:text-sm font-medium text-center transition-colors cursor-pointer ${
                        draft.thermalState === thermal
                          ? 'bg-[#0B3F52] text-white'
                          : 'bg-white text-slate-700 hover:bg-[#E7F4F8]'
                      }`}
                    >
                      {thermal}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="ch-appetite"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Appetite
                  </label>
                  <input
                    id="ch-appetite"
                    type="text"
                    value={draft.appetite}
                    onChange={(e) => setDraft({ ...draft, appetite: e.target.value })}
                    className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white text-sm text-[#0B3F52] focus:outline-none focus:ring-2 focus:ring-[#1587A8]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="ch-thirst"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Thirst Pattern
                  </label>
                  <input
                    id="ch-thirst"
                    type="text"
                    value={draft.thirst}
                    onChange={(e) => setDraft({ ...draft, thirst: e.target.value })}
                    placeholder="e.g., Thirstless, large quantities, small sips"
                    className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white text-sm text-[#0B3F52] focus:outline-none focus:ring-2 focus:ring-[#1587A8]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ch-cravings"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Food Cravings / Desires
                  </label>
                  <input
                    id="ch-cravings"
                    type="text"
                    value={draft.cravings}
                    onChange={(e) => setDraft({ ...draft, cravings: e.target.value })}
                    placeholder="e.g., Sweets, spicy food, salty, warm tea"
                    className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white text-sm text-[#0B3F52] focus:outline-none focus:ring-2 focus:ring-[#1587A8]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="ch-aversions"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Food Aversions / Dislikes
                  </label>
                  <input
                    id="ch-aversions"
                    type="text"
                    value={draft.aversions}
                    onChange={(e) => setDraft({ ...draft, aversions: e.target.value })}
                    placeholder="e.g., Milk, oily food, cold items"
                    className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white text-sm text-[#0B3F52] focus:outline-none focus:ring-2 focus:ring-[#1587A8]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ch-sleep"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Sleep Quality &amp; Recurring Dreams
                  </label>
                  <input
                    id="ch-sleep"
                    type="text"
                    value={draft.sleepPattern}
                    onChange={(e) => setDraft({ ...draft, sleepPattern: e.target.value })}
                    placeholder="e.g., Difficulty falling asleep, waking at 3 AM"
                    className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white text-sm text-[#0B3F52] focus:outline-none focus:ring-2 focus:ring-[#1587A8]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ch-digestion"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Perspiration, Digestion &amp; Bowel
                  </label>
                  <input
                    id="ch-digestion"
                    type="text"
                    value={draft.digestionAndBowel}
                    onChange={(e) => setDraft({ ...draft, digestionAndBowel: e.target.value })}
                    placeholder="e.g., Regular, acidity, constipation, sweaty palms"
                    className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white text-sm text-[#0B3F52] focus:outline-none focus:ring-2 focus:ring-[#1587A8]"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-5">
              <div className="p-5 rounded-2xl bg-white">
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="ch-stress" className="text-xs font-semibold text-[#0B3F52]">
                    Current Emotional / Stress Load (1 = Calm, 10 = Overwhelmed)
                  </label>
                  <span className="font-mono text-base font-bold tabular-nums text-[#D4261C]">
                    {draft.stressLevel} / 10
                  </span>
                </div>
                <input
                  id="ch-stress"
                  type="range"
                  min={1}
                  max={10}
                  value={draft.stressLevel}
                  onChange={(e) => setDraft({ ...draft, stressLevel: Number(e.target.value) })}
                  className="w-full accent-[#D4261C] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                  <span>1 · Calm &amp; Rested</span>
                  <span>5 · Moderate Pressure</span>
                  <span>10 · High Stress</span>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-700 mb-2">
                  Nature &amp; Emotional Disposition (Select all that resonate)
                </p>
                <div className="flex flex-wrap gap-2">
                  {TEMPERAMENT_OPTIONS.map((trait) => {
                    const active = draft.temperamentTraits.includes(trait);
                    return (
                      <button
                        key={trait}
                        type="button"
                        onClick={() => toggleMultiValue('temperamentTraits', trait)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#1587A8] text-white'
                            : 'bg-white text-slate-700 hover:bg-[#E7F4F8]'
                        }`}
                      >
                        {trait}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="ch-triggers"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Recent Emotional Stressors or Life Transitions (Confidential)
                </label>
                <textarea
                  id="ch-triggers"
                  rows={2}
                  value={draft.emotionalTriggers}
                  onChange={(e) => setDraft({ ...draft, emotionalTriggers: e.target.value })}
                  placeholder="Share only what feels comfortable — work pressure, grief, family responsibilities..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#0B3F52] focus:outline-none focus:ring-2 focus:ring-[#1587A8]"
                />
              </div>

              <div>
                <label
                  htmlFor="ch-goals"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  What would you like support with in Personal Counselling?
                </label>
                <input
                  id="ch-goals"
                  type="text"
                  value={draft.counsellingGoals}
                  onChange={(e) => setDraft({ ...draft, counsellingGoals: e.target.value })}
                  placeholder="e.g., Emotional clarity, restful sleep, calmer daily routine"
                  className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white text-sm text-[#0B3F52] focus:outline-none focus:ring-2 focus:ring-[#1587A8]"
                />
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-5">
              <div>
                <p className="text-xs font-semibold text-slate-700 mb-2">
                  Family Medical History (Parents / Siblings / Grandparents)
                </p>
                <div className="flex flex-wrap gap-2">
                  {FAMILY_HISTORY_OPTIONS.map((item) => {
                    const active = draft.familyHistory.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleMultiValue('familyHistory', item)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#0B3F52] text-white'
                            : 'bg-white text-slate-700 hover:bg-[#E7F4F8]'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="ch-past"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Past Major Illnesses or Surgeries
                  </label>
                  <input
                    id="ch-past"
                    type="text"
                    value={draft.pastIllnesses}
                    onChange={(e) => setDraft({ ...draft, pastIllnesses: e.target.value })}
                    placeholder="e.g., Typhoid, surgery, childhood eczema"
                    className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white text-sm text-[#0B3F52] focus:outline-none focus:ring-2 focus:ring-[#1587A8]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="ch-meds"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Current Medications &amp; Allergies
                  </label>
                  <input
                    id="ch-meds"
                    type="text"
                    value={draft.currentMedications}
                    onChange={(e) => setDraft({ ...draft, currentMedications: e.target.value })}
                    placeholder="Ongoing prescriptions or known drug/food allergies"
                    className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white text-sm text-[#0B3F52] focus:outline-none focus:ring-2 focus:ring-[#1587A8]"
                  />
                </div>
              </div>

              <label className="flex items-start gap-3 p-4 rounded-2xl bg-white cursor-pointer">
                <input
                  type="checkbox"
                  checked={draft.consentAgreed}
                  onChange={(e) => setDraft({ ...draft, consentAgreed: e.target.checked })}
                  className="mt-1 w-4 h-4 accent-[#1587A8] rounded cursor-pointer"
                />
                <span className="text-xs sm:text-sm text-[#0B3F52] leading-relaxed">
                  I confirm that the above health information is accurate to the best of my
                  knowledge and consent to its confidential clinical review by{' '}
                  <strong>{CLINIC_INFO.consultantName}</strong> at {CLINIC_INFO.brandName}.
                </span>
              </label>
            </div>
          )}
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="mb-5 flex items-center gap-2.5 p-3.5 rounded-xl bg-[#FDF2F2] text-sm text-[#991B1B]"
          >
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="pt-5 border-t border-[#0B3F52]/10 flex items-center justify-between gap-4">
          <button
            type="button"
            disabled={step === 1}
            onClick={() => {
              setErrorMsg('');
              setStep((s) => Math.max(1, s - 1));
            }}
            className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-full transition-colors ${
              step === 1
                ? 'bg-white/60 text-slate-400 cursor-not-allowed'
                : 'bg-white text-[#0B3F52] hover:bg-slate-50 cursor-pointer'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>

          {step < 5 ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 px-6 py-2.5 text-sm font-semibold text-white bg-[#1587A8] hover:bg-[#0F6A85] rounded-full transition-colors cursor-pointer"
            >
              Next Step
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleCompleteSubmission}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#D4261C] hover:bg-[#B01D15] rounded-full transition-colors cursor-pointer"
            >
              <ClipboardCheck className="w-4 h-4" />
              Generate Clinical Case Sheet
            </button>
          )}
        </div>
      </div>

      {/* Right Column: Editorial Guide & Hairline Saved Records List */}
      <aside className="lg:col-span-4 space-y-8">
        <div className="bg-[#FDF2F2] rounded-[28px] p-7">
          <p className="text-xs font-semibold text-[#D4261C]">Clinical Workflow Guide</p>
          <h4 className="font-display text-xl font-bold text-[#0B3F52] mt-1">
            Why Pre-Visit Case History Matters
          </h4>
          <p className="text-sm text-slate-700 leading-relaxed mt-2.5">
            Classical homeopathy treats the whole person rather than an isolated symptom. Sharing
            your modalities, thermal reaction, and stress profile beforehand lets{' '}
            {CLINIC_INFO.consultantName} devote your appointment to deeper constitutional care and
            counselling.
          </p>
          <ul className="mt-4 space-y-2 text-xs text-slate-700 border-t border-[#D4261C]/15 pt-4">
            <li>• Generates a printable clinical summary sheet</li>
            <li>• Links your Case ID directly to your appointment</li>
            <li>• Stored privately in your browser only</li>
          </ul>
        </div>

        <div className="px-1">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200">
            <h4 className="font-display text-base font-bold text-[#0B3F52] flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#1587A8]" />
              Saved Case Records
            </h4>
            <span className="font-mono text-xs text-slate-500 tabular-nums">
              {caseHistories.length}
            </span>
          </div>

          {caseHistories.length === 0 ? (
            <p className="text-sm text-slate-500 pt-4">
              Submitted patient case histories appear here so you can print, download, or attach
              them directly to an appointment.
            </p>
          ) : (
            <div className="divide-y divide-slate-200">
              {caseHistories.map((rec) => (
                <div key={rec.id} className="py-4 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#1587A8]">
                      {rec.id}
                    </span>
                    <span className="text-[11px] text-slate-500">
                      {rec.thermalState.split(' ')[0]}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-[#0B3F52]">
                    {rec.fullName} ({rec.age}y)
                  </p>
                  <p className="text-xs text-slate-600 line-clamp-2">{rec.chiefComplaint}</p>
                  <div className="pt-1.5 flex items-center gap-4 text-xs">
                    <button
                      type="button"
                      onClick={() => setCompletedRecord(rec)}
                      className="font-semibold text-[#0B3F52] hover:text-[#1587A8] cursor-pointer"
                    >
                      Open Sheet
                    </button>
                    <button
                      type="button"
                      onClick={() => onAttachCaseToAppointment(rec.id)}
                      className="font-semibold text-[#D4261C] hover:underline cursor-pointer"
                    >
                      Link to Slot
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
