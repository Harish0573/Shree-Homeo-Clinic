import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle,
  Building2,
  UserRound,
  Mail,
  ExternalLink,
  ShieldCheck,
  X,
  Instagram,
} from 'lucide-react';
import { CLINIC_ASSETS, CLINIC_INFO } from '../types/clinic';

interface ContactAndFooterProps {
  onBookAppointment: () => void;
  onOpenCaseHistory: () => void;
  onNavigateHome?: () => void;
  onNavigateAbout?: () => void;
  onNavigateConsultant?: () => void;
  onNavigateContact?: () => void;
  onNavigateSection?: (sectionId: string) => void;
  footerOnly?: boolean;
}

export default function ContactAndFooter({
  onBookAppointment,
  onOpenCaseHistory,
  onNavigateHome,
  onNavigateAbout,
  onNavigateConsultant,
  onNavigateContact,
  onNavigateSection,
  footerOnly = false,
}: ContactAndFooterProps) {
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Homeopathic Consultation');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);

  useEffect(() => {
    if (!privacyModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPrivacyModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [privacyModalOpen]);

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (message.trim().length < 6) {
      setError('Please share a brief question or message for the clinic.');
      return;
    }

    setSubmitted(true);
  };

  const whatsappAppointmentHref = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${CLINIC_INFO.consultantName} (${CLINIC_INFO.clinicName}, Amravati),\nI would like to enquire about booking an appointment for Homeopathic Consultation / Personal Counselling.\nPreferred Mode: In-Clinic / Phone Call / WhatsApp\nPlease share available appointment slots.`
  )}`;

  const whatsappInquiryHref = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${CLINIC_INFO.clinicName} (${CLINIC_INFO.consultantName}),\nName: ${name || 'Patient'}\nPhone: ${phone || '—'}\nTopic: ${topic}\nMessage: ${message || 'I have an appointment enquiry.'}`
  )}`;

  return (
    <>
      {!footerOnly && (
        /* SECTION 8: CONTACT & APPOINTMENT — Full-Screen Clean Two-Column Band */
        <section
          id="contact"
          className="w-full py-16 sm:py-20 lg:py-24 bg-[#FAFDFE] border-t border-slate-100"
        >
          <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-start">
              {/* Left Clinic Contact & Appointment Information */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <p className="text-sm font-semibold text-[#D4261C] mb-2">
                    Contact &amp; Appointment
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] [text-wrap:balance]">
                    Visit {CLINIC_INFO.clinicName} in {CLINIC_INFO.location}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-3">
                    Connect with our clinic desk for personalized homeopathic consultation,
                    personal counselling, or appointment scheduling via in-clinic visit, phone
                    call, or WhatsApp.
                  </p>
                </div>

                <div className="divide-y divide-slate-200/80 border-y border-slate-200/80">
                  <div className="py-3.5 flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-[#EDF7FA] text-[#1587A8] flex items-center justify-center shrink-0">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500">Clinic Name</p>
                      <p className="text-sm font-semibold text-[#0B3F52] mt-0.5">
                        {CLINIC_INFO.clinicName} ({CLINIC_INFO.brandName})
                      </p>
                    </div>
                  </div>

                  <div className="py-3.5 flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-[#FDF2F2] text-[#D4261C] flex items-center justify-center shrink-0">
                      <UserRound className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500">Consultant</p>
                      <p className="text-sm font-semibold text-[#0B3F52] mt-0.5">
                        {CLINIC_INFO.consultantName}, BHMS
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5">{CLINIC_INFO.designation}</p>
                    </div>
                  </div>

                  <div className="py-3.5 flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-[#EDF7FA] text-[#1587A8] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500">Clinic Location</p>
                      <p className="text-sm font-medium text-[#0B3F52] mt-0.5">
                        {CLINIC_INFO.fullAddress}
                      </p>
                      <a
                        href={CLINIC_INFO.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#1587A8] hover:text-[#0B3F52] mt-1.5 transition-colors"
                      >
                        Open Google Map Location
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="py-3.5 flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-[#FDF2F2] text-[#D4261C] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500">
                        Contact Phone &amp; Email
                      </p>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-0.5">
                        <a
                          href={`tel:+${CLINIC_INFO.whatsappNumber}`}
                          className="text-base font-mono font-semibold tabular-nums text-[#0B3F52] hover:text-[#D4261C]"
                        >
                          {CLINIC_INFO.phoneDisplay}
                        </a>
                        <a
                          href={`mailto:${CLINIC_INFO.email}`}
                          className="text-xs font-medium text-[#1587A8] hover:text-[#0B3F52] inline-flex items-center gap-1"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          {CLINIC_INFO.email}
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="py-3.5 flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-[#EDF7FA] text-[#1587A8] flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-slate-500">Consultation Hours</p>
                      <div className="mt-1.5 space-y-1 text-sm">
                        {CLINIC_INFO.timings.map((t) => (
                          <div key={t.day} className="flex items-center justify-between gap-4">
                            <span className="text-slate-700">{t.day}</span>
                            <span className="font-mono text-xs tabular-nums text-[#0B3F52] font-medium">
                              {t.hours}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Direct WhatsApp Pre-Filled Appointment Button + Google Map Location Link */}
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappAppointmentHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-sm font-semibold text-white bg-[#1587A8] hover:bg-[#0F6A85] rounded-full transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    WhatsApp Appointment Enquiry
                  </a>
                  <a
                    href={CLINIC_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] text-sm font-semibold text-[#0B3F52] bg-white hover:bg-[#EDF7FA] border border-slate-200 rounded-full transition-colors whitespace-nowrap"
                  >
                    <MapPin className="w-4 h-4 text-[#D4261C] shrink-0" />
                    Google Map Location
                  </a>
                </div>
              </div>

              {/* Right Clean Soft Pastel Inquiry Form */}
              <div className="lg:col-span-7 bg-[#F1F8FA] rounded-[28px] p-6 sm:p-9 lg:p-10">
                {submitted ? (
                  <div className="py-6 space-y-4">
                    <div className="w-12 h-12 rounded-full bg-white text-emerald-700 shadow-xs flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#0B3F52]">
                      Thank you, {name}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      Your inquiry regarding <strong>{topic}</strong> has been recorded. For the
                      fastest clinic response, forward your pre-filled message directly to{' '}
                      {CLINIC_INFO.consultantName} on WhatsApp.
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href={whatsappInquiryHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1587A8] hover:bg-[#0F6A85] rounded-full transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Send on WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setName('');
                          setPhone('');
                          setMessage('');
                        }}
                        className="px-5 py-2.5 text-sm font-semibold text-[#0B3F52] bg-white rounded-full hover:bg-slate-50 cursor-pointer"
                      >
                        Send Another Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-5" noValidate>
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#0B3F52]">
                        Send a Quick Appointment &amp; Clinic Inquiry
                      </h3>
                      <p className="text-sm text-slate-600 mt-1">
                        Questions about homeopathic suitability, phone/WhatsApp consultations, or
                        clinic directions? Write to us below.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Your Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Full name"
                          className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white text-sm text-[#0B3F52] focus:outline-none focus:ring-2 focus:ring-[#1587A8]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Phone / WhatsApp Number *
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="10-digit number"
                          className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white text-sm font-mono tabular-nums text-[#0B3F52] placeholder:font-sans focus:outline-none focus:ring-2 focus:ring-[#1587A8]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Inquiry Area
                      </label>
                      <select
                        id="contact-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white text-sm text-[#0B3F52] focus:outline-none focus:ring-2 focus:ring-[#1587A8]"
                      >
                        <option value="Homeopathic Consultation">Homeopathic Consultation</option>
                        <option value="Personal Counselling">Personal Counselling</option>
                        <option value="Stress & Emotional Well-being">
                          Stress &amp; Emotional Well-being
                        </option>
                        <option value="Individual Health Guidance">
                          Individual Health Guidance
                        </option>
                        <option value="Phone Call / WhatsApp Consultation">
                          Phone Call / WhatsApp Consultation
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Your Message *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="How can Dr. Rani Chaudhary help you?"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#0B3F52] focus:outline-none focus:ring-2 focus:ring-[#1587A8]"
                      />
                    </div>

                    {error && (
                      <div
                        role="alert"
                        className="flex items-center gap-2 p-3 rounded-xl bg-[#FDF2F2] text-sm text-[#991B1B]"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{error}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#D4261C] hover:bg-[#B01D15] rounded-full transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      Send Inquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 9: DEEP BRAND TEAL EDITORIAL CLINICAL FOOTER */}
      <footer className="w-full bg-gradient-to-b from-[#0B3F52] via-[#093545] to-[#072936] text-white border-t border-[#1587A8]/25">
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0 pt-12 pb-10 sm:pt-14 sm:pb-12">
          {/* Top Bar: Transparent Logo on Left + Connect With Us Social Circles on Right */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-9 sm:mb-10">
            <button
              type="button"
              onClick={onNavigateHome}
              aria-label={CLINIC_INFO.fullBrandTitle}
              className="inline-flex items-center self-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#91DCF2]/70 rounded-lg"
            >
              <img
                src={CLINIC_ASSETS.logoTransparent}
                alt="Shree Homeo Care Logo"
                onError={(e) => {
                  const img = e.currentTarget;
                  if (img.dataset.fallbackApplied) return;
                  img.dataset.fallbackApplied = 'true';
                  img.src = CLINIC_ASSETS.logo;
                }}
                className="h-14 sm:h-16 w-auto object-contain"
              />
            </button>

            <div className="flex items-center gap-3.5 self-start sm:self-auto">
              <span className="text-sm text-[#CBE7F0] font-medium">Connect with us</span>
              <div className="flex items-center gap-2.5">
                {/* 1. Facebook */}
                <a
                  href={CLINIC_INFO.social.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook — Shree Homeo Care"
                  className="w-9 h-9 rounded-full bg-[#1877F2] hover:opacity-95 text-white flex items-center justify-center transition-transform duration-150 hover:scale-105 active:scale-95 shadow-sm"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M14.2 21v-7.8h2.6l.4-3h-3V8.3c0-.9.3-1.5 1.6-1.5h1.6V4.1c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H8.4v3H11V21h3.2z" />
                  </svg>
                </a>

                {/* 2. Instagram */}
                <a
                  href={CLINIC_INFO.social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram — Shree Homeo Care"
                  className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] hover:opacity-95 text-white flex items-center justify-center transition-transform duration-150 hover:scale-105 active:scale-95 shadow-sm"
                >
                  <Instagram className="w-4 h-4" />
                </a>

                {/* 3. WhatsApp */}
                <a
                  href={whatsappAppointmentHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp — Shree Homeo Care"
                  className="w-9 h-9 rounded-full bg-[#25D366] hover:opacity-95 text-white flex items-center justify-center transition-transform duration-150 hover:scale-105 active:scale-95 shadow-sm"
                >
                  <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12.04 2C6.54 2 2.08 6.46 2.08 11.96c0 1.93.55 3.81 1.59 5.44L2 22l4.74-1.54a9.92 9.92 0 0 0 5.3 1.51c5.5 0 9.96-4.46 9.96-9.96S17.54 2 12.04 2zm4.88 12.52c-.22.61-1.27 1.17-1.78 1.25-.46.07-1.03.1-1.67-.1-.38-.12-.88-.29-1.51-.56-2.67-1.15-4.41-3.83-4.54-4.01-.13-.18-1.08-1.44-1.08-2.75s.69-1.96.93-2.22c.25-.26.53-.33.71-.33h.51c.16.01.38-.06.6.46.22.53.75 1.84.82 1.97.06.13.11.28.02.46-.08.18-.13.29-.26.44-.14.15-.28.34-.4.46-.13.13-.26.27-.11.53.15.26.68 1.13 1.47 1.83 1.01.9 1.87 1.18 2.13 1.31.26.13.42.11.57-.07.15-.18.66-.78.84-1.04.18-.26.36-.22.6-.13.24.09 1.54.73 1.8.86.27.13.44.2.51.31.07.11.07.64-.15 1.26z" />
                  </svg>
                </a>

                {/* 4. Google */}
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Google Maps — Shree Homeo Clinic Amravati"
                  className="w-9 h-9 rounded-full bg-white hover:opacity-95 flex items-center justify-center transition-transform duration-150 hover:scale-105 active:scale-95 shadow-sm"
                >
                  <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#4285F4"
                      d="M21.8 12.23c0-.72-.06-1.41-.18-2.08H12v3.94h5.5a4.7 4.7 0 0 1-2.04 3.09v2.56h3.3c1.93-1.78 3.04-4.4 3.04-7.51z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 22c2.76 0 5.07-.91 6.76-2.46l-3.3-2.56c-.91.61-2.08.98-3.46.98-2.66 0-4.91-1.8-5.72-4.21H2.87v2.64A10.2 10.2 0 0 0 12 22z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M6.28 13.75a6.12 6.12 0 0 1 0-3.5V7.61H2.87a10.2 10.2 0 0 0 0 8.78l3.41-2.64z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 6.04c1.5 0 2.85.52 3.91 1.53l2.93-2.93C17.06 2.98 14.76 2 12 2a10.2 10.2 0 0 0-9.13 5.61l3.41 2.64C7.09 7.84 9.34 6.04 12 6.04z"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Main 4-Column Row: Brand Info | Quick Links | Contact Us | Visit Us Map */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 items-start pb-12 border-b border-[#91DCF2]/15">
            {/* Column 1: Clinic Title, Tagline & Full Address */}
            <div className="lg:col-span-4 space-y-3.5">
              <h2 className="font-serif text-[25px] sm:text-[28px] leading-[1.2] font-normal text-white tracking-tight">
                {CLINIC_INFO.fullBrandTitle}
              </h2>
              <p className="text-sm text-[#91DCF2] font-medium">{CLINIC_INFO.tagline}</p>
              <p className="text-sm text-[#D8EEF4] leading-relaxed max-w-[300px]">
                {CLINIC_INFO.fullAddress}
              </p>
            </div>

            {/* Column 2: Quick links */}
            <div className="lg:col-span-2">
              <h3 className="text-sm font-semibold text-white mb-4">Quick links</h3>
              <ul className="space-y-3 text-sm text-[#CBE7F0]">
                <li>
                  {onNavigateHome ? (
                    <button
                      type="button"
                      onClick={onNavigateHome}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Home
                    </button>
                  ) : (
                    <a href="#home" className="hover:text-white transition-colors">
                      Home
                    </a>
                  )}
                </li>
                <li>
                  {onNavigateAbout ? (
                    <button
                      type="button"
                      onClick={onNavigateAbout}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      About us
                    </button>
                  ) : (
                    <a href="#about" className="hover:text-white transition-colors">
                      About us
                    </a>
                  )}
                </li>
                <li>
                  {onNavigateSection ? (
                    <button
                      type="button"
                      onClick={() => onNavigateSection('services')}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Services
                    </button>
                  ) : (
                    <a href="#services" className="hover:text-white transition-colors">
                      Services
                    </a>
                  )}
                </li>
                <li>
                  {onNavigateConsultant ? (
                    <button
                      type="button"
                      onClick={onNavigateConsultant}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Our Consultant
                    </button>
                  ) : onNavigateSection ? (
                    <button
                      type="button"
                      onClick={() => onNavigateSection('consultant')}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Our Consultant
                    </button>
                  ) : (
                    <a href="#consultant" className="hover:text-white transition-colors">
                      Our Consultant
                    </a>
                  )}
                </li>
                <li>
                  {onNavigateContact ? (
                    <button
                      type="button"
                      onClick={onNavigateContact}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Contact us
                    </button>
                  ) : (
                    <a href="#contact" className="hover:text-white transition-colors">
                      Contact us
                    </a>
                  )}
                </li>
              </ul>
            </div>

            {/* Column 3: Contact us */}
            <div className="lg:col-span-3">
              <h3 className="text-sm font-semibold text-white mb-4">Contact us</h3>
              <ul className="space-y-3 text-sm text-[#CBE7F0]">
                <li>
                  <a
                    href={`tel:+${CLINIC_INFO.whatsappNumber}`}
                    className="hover:text-white transition-colors tabular-nums"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${CLINIC_INFO.email}`}
                    className="hover:text-white transition-colors break-all"
                  >
                    {CLINIC_INFO.email}
                  </a>
                </li>
                <li className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#91DCF2]">
                  <button
                    type="button"
                    onClick={onBookAppointment}
                    className="hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
                  >
                    Book Appointment
                  </button>
                  <button
                    type="button"
                    onClick={onOpenCaseHistory}
                    className="hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
                  >
                    Case History Form
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 4: Visit us — Embedded Google Map + Get Directions */}
            <div className="lg:col-span-3">
              <h3 className="text-sm font-semibold text-white mb-4">Visit us</h3>
              <div className="relative rounded-xl overflow-hidden bg-white h-[168px] w-full shadow-lg border border-[#91DCF2]/20">
                <iframe
                  title="Shree Homeo Clinic — Kathora Rd, Siddhivinayak Nagar, Amravati"
                  src={CLINIC_INFO.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white text-[#1A73E8] text-xs font-semibold shadow-sm hover:bg-slate-50 transition-colors"
                >
                  <span>Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <a
                href={CLINIC_INFO.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3.5 inline-flex items-center gap-2 text-sm font-medium text-[#E4F4F9] hover:text-[#91DCF2] transition-colors"
              >
                <MapPin className="w-4 h-4 shrink-0 text-[#91DCF2]" />
                <span>Get directions</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          {/* Bottom Legal Disclaimer, Copyright & Privacy Policy */}
          <div className="pt-6 space-y-3 text-xs text-[#9CC7D6] leading-relaxed">
            <p className="max-w-4xl">
              In a medical emergency, seek urgent medical care. Information on this website is for
              general guidance and is not a substitute for professional medical advice or diagnosis.
            </p>
            <p>
              Clinic atmosphere illustrations are for visual presentation; all consultations are
              conducted personally by {CLINIC_INFO.consultantName}.
            </p>
            <div className="pt-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <p className="text-[#CBE7F0]">
                © {new Date().getFullYear()} {CLINIC_INFO.fullBrandTitle}. All rights reserved.
              </p>
              <button
                type="button"
                onClick={() => setPrivacyModalOpen(true)}
                className="text-white underline underline-offset-4 hover:text-[#91DCF2] transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Privacy & Confidentiality Policy Modal */}
      <AnimatePresence>
        {privacyModalOpen && (
          <motion.div
            key="privacy-policy-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="privacy-policy-title"
            className="fixed inset-0 z-[75] flex items-center justify-center p-4 sm:p-6 bg-[#062430]/75 backdrop-blur-xs"
            onClick={() => setPrivacyModalOpen(false)}
          >
            <motion.div
              key="privacy-policy-card"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-[28px] bg-white text-[#0B3F52] shadow-2xl border border-slate-100 p-6 sm:p-8 space-y-5"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-[#EDF7FA] text-[#1587A8] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 id="privacy-policy-title" className="font-display text-xl font-bold">
                      Privacy &amp; Confidentiality Policy
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {CLINIC_INFO.clinicName} ({CLINIC_INFO.brandName}) · {CLINIC_INFO.location}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setPrivacyModalOpen(false)}
                  aria-label="Close Privacy Policy"
                  className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 active:scale-95 text-[#0B3F52] flex items-center justify-center transition-all cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1587A8]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
                <div>
                  <h4 className="font-display font-bold text-[#0B3F52] mb-1">
                    1. Patient &amp; Counselling Confidentiality
                  </h4>
                  <p>
                    All personal health histories, emotional discussions during Personal Counselling,
                    and constitutional case records shared with {CLINIC_INFO.consultantName} are held
                    in strict medical confidence and are never shared with third parties, family
                    members, or marketers without explicit patient consent.
                  </p>
                </div>

                <div>
                  <h4 className="font-display font-bold text-[#0B3F52] mb-1">
                    2. Appointment &amp; Pre-Visit Case History Information
                  </h4>
                  <p>
                    Details entered in our Appointment Scheduler or Pre-Visit Case History Form are
                    stored locally on your device for your convenience and are only shared with the
                    clinic when you intentionally send them via WhatsApp, phone call, or bring your
                    printed summary to the clinic.
                  </p>
                </div>

                <div>
                  <h4 className="font-display font-bold text-[#0B3F52] mb-1">
                    3. Phone Call &amp; WhatsApp Consultations
                  </h4>
                  <p>
                    Phone and WhatsApp communications are used strictly for scheduling, clinical
                    follow-ups, and remedy guidance. Please avoid sending sensitive financial
                    information over messaging apps.
                  </p>
                </div>

                <div>
                  <h4 className="font-display font-bold text-[#0B3F52] mb-1">
                    4. Medical Disclaimer
                  </h4>
                  <p>
                    Information presented on this website is intended for patient education and
                    consultation preparation at {CLINIC_INFO.clinicName}. For acute medical
                    emergencies, please contact local emergency hospital services immediately.
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="text-xs font-semibold text-[#1587A8] hover:text-[#0B3F52]"
                >
                  Questions? Contact {CLINIC_INFO.email}
                </a>
                <button
                  type="button"
                  onClick={() => setPrivacyModalOpen(false)}
                  className="px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#0B3F52] hover:bg-[#1587A8] active:scale-[0.98] rounded-full transition-all cursor-pointer"
                >
                  Close Policy
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
