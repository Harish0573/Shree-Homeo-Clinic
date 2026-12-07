import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CalendarCheck,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileSpreadsheet,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  PhoneCall,
  Send,
  ShieldCheck,
} from 'lucide-react';
import ClinicLocationMap from '../components/ClinicLocationMap';
import { CLINIC_ASSETS, CLINIC_INFO } from '../types/clinic';

interface ContactPageProps {
  onNavigateHome: () => void;
  onNavigateConsultant: () => void;
  onBookAppointment: () => void;
  onOpenCaseHistory: () => void;
}

const VISITING_GUIDELINES = [
  {
    number: '01',
    title: 'Prior Appointment Preferred',
    detail:
      'Because initial constitutional consultations take 45 minutes, reserving your time slot beforehand ensures minimal waiting at our Kathora Rd clinic.',
  },
  {
    number: '02',
    title: 'Convenient Kathora Rd Access',
    detail:
      'Located near Shree Gajannan Temple in Siddhivinayak Nagar, Kathora Rd, Amravati (444604), easily reachable by two-wheeler, auto, or car.',
  },
  {
    number: '03',
    title: 'Phone Call & WhatsApp Consultations',
    detail:
      'Living outside Amravati or unable to travel? Schedule a phone call or WhatsApp message consultation with Dr. Rani Chaudhary and coordinate follow-ups easily.',
  },
  {
    number: '04',
    title: 'Clinic Desk Support Hours',
    detail:
      'Phone and WhatsApp appointment requests are answered Monday through Saturday during morning (10:00 AM – 01:30 PM) and evening (05:00 PM – 08:30 PM) clinic hours.',
  },
] as const;

export default function ContactPage({
  onNavigateConsultant,
  onBookAppointment,
  onOpenCaseHistory,
}: ContactPageProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Inquiry Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Homeopathic Consultation');
  const [preferredReply, setPreferredReply] = useState<'WhatsApp' | 'Phone Call' | 'Email'>(
    'WhatsApp'
  );
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const scrollToMap = () => {
    const el = document.getElementById('contact-map');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === key ? null : prev));
      }, 2000);
    } catch {
      // Clipboard API unavailable in restricted frames
    }
  };

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit phone or WhatsApp number.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address or leave it blank.');
      return;
    }
    if (message.trim().length < 6) {
      setError('Please write a brief question or message for our clinic desk.');
      return;
    }

    setSubmitted(true);
  };

  const whatsappDirectHref = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${CLINIC_INFO.consultantName} (${CLINIC_INFO.clinicName}, Amravati),\nI would like to enquire about booking an appointment for Homeopathic Consultation / Personal Counselling.\nPlease share available appointment slots.`
  )}`;

  const whatsappInquiryHref = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${CLINIC_INFO.brandName} (${CLINIC_INFO.consultantName}),\nName: ${name || 'Patient'}\nPhone: ${phone || '—'}\nPreferred Reply: ${preferredReply}\nTopic: ${topic}\nMessage: ${message || 'I have a consultation inquiry.'}`
  )}`;

  return (
    <div className="w-full bg-white text-[#0B3F52]">
      {/* CONTACT HERO BANNER — Full-Bleed Clinic Reception Backdrop */}
      <section className="relative w-full overflow-hidden bg-[#0B3F52] text-white pt-10 pb-16 sm:pt-14 sm:pb-20 md:pt-28 lg:pt-36 lg:pb-24">
        <img
          src={CLINIC_ASSETS.galleryClinicReception}
          alt="Shree Homeo Clinic calm reception desk and healing atmosphere in Amravati"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#072B38]/95 via-[#0B3F52]/82 to-[#0B3F52]/60 lg:bg-gradient-to-r lg:from-[#072B38]/95 lg:via-[#0B3F52]/84 lg:to-[#072B38]/45"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <p className="text-xs sm:text-sm font-semibold text-[#91DCF2] mb-3">
                Clinic Desk · Directions · Patient Support
              </p>

              <h1 className="font-display text-[clamp(1.75rem,3vw,2.85rem)] leading-[1.12] tracking-tight text-white [text-wrap:balance]">
                <span className="font-bold block">Reach {CLINIC_INFO.brandName},</span>
                <span className="font-normal text-[#E5F4F8] block mt-1">
                  in {CLINIC_INFO.location}
                </span>
              </h1>

              {/* Exact Home Hero Horizontal Vermilion Accent Rule */}
              <div
                className="w-[clamp(8.5rem,13vw,13.5rem)] h-[3px] bg-[#E43D33] rounded-full my-4 sm:my-5"
                aria-hidden="true"
              />

              <p className="font-display text-[clamp(1rem,1.45vw,1.35rem)] font-semibold text-white tracking-tight mb-2.5">
                Direct appointments, clinic directions &amp; patient guidance
              </p>

              <p className="text-[clamp(0.875rem,1.05vw,1.1rem)] text-[#D7EDF3]/90 leading-relaxed max-w-2xl">
                Connect directly with our Siddhivinayak Nagar, Kathora Rd clinic desk for
                appointment scheduling, directions, first-visit questions, phone call, or WhatsApp
                consultations with{' '}
                <strong className="font-semibold text-white">{CLINIC_INFO.consultantName}</strong>.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={`tel:+${CLINIC_INFO.whatsappNumber}`}
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 xl:px-7 py-2.5 sm:py-3 text-xs sm:text-sm xl:text-[15px] font-mono font-semibold tabular-nums text-white bg-[#D4261C] hover:bg-[#B01D15] rounded-full transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" />
                  Call {CLINIC_INFO.phoneDisplay}
                </a>
                <a
                  href={whatsappDirectHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 xl:px-7 py-2.5 sm:py-3 text-xs sm:text-sm xl:text-[15px] font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-full transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-10 space-y-3 text-sm">
              <p className="text-xs font-semibold text-[#91DCF2]">Clinic Location</p>
              <p className="text-base font-medium text-white leading-relaxed">
                {CLINIC_INFO.fullAddress}
              </p>
              <p className="font-mono text-xs tabular-nums text-[#CBE7F0]">
                Mon – Sat · 10:00 AM – 01:30 PM &amp; 05:00 PM – 08:30 PM
              </p>
              <button
                type="button"
                onClick={scrollToMap}
                className="inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-[#91DCF2] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <Navigation className="w-4 h-4" />
                Jump to Interactive Map &amp; Route Finder
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 01: CLEAR DIRECT CONTACT DETAILS */}
      <section id="contact-channels" className="w-full py-16 lg:py-24 bg-white scroll-mt-32">
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 mb-2">
              <span className="font-mono font-semibold text-[#D4261C]">01.</span>
              <span className="font-semibold text-[#D4261C]">Direct Contact Details</span>
              <span aria-hidden="true">·</span>
              <span>{CLINIC_INFO.clinicName}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] [text-wrap:balance]">
              Every way to reach our clinic desk clearly in one place
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {/* Phone Channel */}
            <div className="rounded-[24px] bg-[#FAFDFE] border border-slate-200/80 p-6 flex flex-col justify-between gap-5">
              <div>
                <div className="w-11 h-11 rounded-xl bg-[#FDF2F2] text-[#D4261C] flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <p className="text-xs font-semibold text-slate-500 mt-4">Phone &amp; Desk Line</p>
                <a
                  href={`tel:+${CLINIC_INFO.whatsappNumber}`}
                  className="font-mono text-lg font-bold tabular-nums text-[#0B3F52] hover:text-[#D4261C] mt-1 inline-block"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
                <p className="text-xs text-slate-600 leading-relaxed mt-2">
                  Call during morning or evening clinic hours for same-week slot availability.
                </p>
              </div>
              <div className="flex items-center gap-4 pt-3 border-t border-slate-200/70 text-xs font-semibold">
                <a
                  href={`tel:+${CLINIC_INFO.whatsappNumber}`}
                  className="text-[#D4261C] hover:underline"
                >
                  Call Now
                </a>
                <button
                  type="button"
                  onClick={() => void handleCopy('phone', CLINIC_INFO.phoneDisplay)}
                  className="inline-flex items-center gap-1 text-[#1587A8] hover:text-[#0B3F52] cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy Number
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* WhatsApp Channel */}
            <div className="rounded-[24px] bg-[#FAFDFE] border border-slate-200/80 p-6 flex flex-col justify-between gap-5">
              <div>
                <div className="w-11 h-11 rounded-xl bg-[#EDF7FA] text-[#1587A8] flex items-center justify-center">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <p className="text-xs font-semibold text-slate-500 mt-4">WhatsApp Support</p>
                <p className="font-mono text-lg font-bold tabular-nums text-[#0B3F52] mt-1">
                  {CLINIC_INFO.phoneDisplay}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed mt-2">
                  Fastest way to confirm appointments, request phone call or WhatsApp consultations,
                  or share lab reports.
                </p>
              </div>
              <div className="pt-3 border-t border-slate-200/70 text-xs font-semibold">
                <a
                  href={whatsappDirectHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#1587A8] hover:text-[#0B3F52]"
                >
                  Open WhatsApp Chat
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Email Channel */}
            <div className="rounded-[24px] bg-[#FAFDFE] border border-slate-200/80 p-6 flex flex-col justify-between gap-5">
              <div>
                <div className="w-11 h-11 rounded-xl bg-[#EDF7FA] text-[#1587A8] flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <p className="text-xs font-semibold text-slate-500 mt-4">Clinic Email</p>
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="font-mono text-sm sm:text-[15px] font-bold text-[#0B3F52] hover:text-[#1587A8] mt-1.5 inline-block break-all"
                >
                  {CLINIC_INFO.email}
                </a>
                <p className="text-xs text-slate-600 leading-relaxed mt-2">
                  Ideal for detailed medical history summaries, outstation inquiries, or feedback.
                </p>
              </div>
              <div className="flex items-center gap-4 pt-3 border-t border-slate-200/70 text-xs font-semibold">
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="text-[#1587A8] hover:underline"
                >
                  Send Email
                </a>
                <button
                  type="button"
                  onClick={() => void handleCopy('email', CLINIC_INFO.email)}
                  className="inline-flex items-center gap-1 text-[#0B3F52] hover:text-[#1587A8] cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy Email
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Physical Address Channel */}
            <div className="rounded-[24px] bg-[#FAFDFE] border border-slate-200/80 p-6 flex flex-col justify-between gap-5">
              <div>
                <div className="w-11 h-11 rounded-xl bg-[#FDF2F2] text-[#D4261C] flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <p className="text-xs font-semibold text-slate-500 mt-4">Clinic Address</p>
                <p className="text-sm font-semibold text-[#0B3F52] leading-snug mt-1">
                  {CLINIC_INFO.fullAddress}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed mt-2">
                  Near Shree Gajannan Temple, Siddhivinayak Nagar with quiet family waiting space.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-3 border-t border-slate-200/70 text-xs font-semibold">
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D4261C] hover:underline"
                >
                  Open Google Maps
                </a>
                <button
                  type="button"
                  onClick={scrollToMap}
                  className="text-[#0B3F52] hover:underline cursor-pointer"
                >
                  Route Finder
                </button>
                <button
                  type="button"
                  onClick={() => void handleCopy('address', CLINIC_INFO.fullAddress)}
                  className="inline-flex items-center gap-1 text-[#1587A8] hover:text-[#0B3F52] cursor-pointer"
                >
                  {copiedField === 'address' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy Address
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Official Clinic Social Media Links Strip */}
          <div className="mt-8 rounded-[24px] bg-[#FAFDFE] border border-slate-200/80 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div>
              <p className="text-xs font-semibold text-[#D4261C]">Social Media &amp; Online Desk</p>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#0B3F52] mt-0.5">
                Connect with {CLINIC_INFO.brandName} online
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Follow wellness tips, clinic updates, and reach our team on your preferred platform.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3">
              {/* Instagram */}
              <a
                href={CLINIC_INFO.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white border border-slate-200 hover:border-[#E1306C]/40 hover:bg-[#FFF5F8] transition-colors text-xs sm:text-sm font-semibold text-[#0B3F52]"
              >
                <span className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white flex items-center justify-center shrink-0">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                    <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                    <circle cx="12" cy="12" r="4.2" />
                    <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
                  </svg>
                </span>
                <span className="truncate">{CLINIC_INFO.social.instagramHandle}</span>
              </a>

              {/* Facebook */}
              <a
                href={CLINIC_INFO.social.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white border border-slate-200 hover:border-[#1877F2]/40 hover:bg-[#F3F8FF] transition-colors text-xs sm:text-sm font-semibold text-[#0B3F52]"
              >
                <span className="w-7 h-7 rounded-full bg-[#1877F2] text-white flex items-center justify-center shrink-0">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                  </svg>
                </span>
                <span className="truncate">Facebook</span>
              </a>

              {/* WhatsApp */}
              <a
                href={whatsappDirectHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white border border-slate-200 hover:border-[#25D366]/50 hover:bg-[#F2FCF6] transition-colors text-xs sm:text-sm font-semibold text-[#0B3F52]"
              >
                <span className="w-7 h-7 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
                  <MessageCircle className="w-3.5 h-3.5" />
                </span>
                <span className="truncate">WhatsApp</span>
              </a>

              {/* Google Maps */}
              <a
                href={CLINIC_INFO.social.googleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white border border-slate-200 hover:border-[#4285F4]/40 hover:bg-[#F5F9FF] transition-colors text-xs sm:text-sm font-semibold text-[#0B3F52]"
              >
                <span className="w-7 h-7 rounded-full bg-white border border-slate-200 flex items-center justify-center shrink-0">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="#4285F4" d="M21.35 11.1h-9.18v2.92h5.27c-.23 1.46-1.7 4.28-5.27 4.28-3.17 0-5.76-2.63-5.76-5.87s2.59-5.87 5.76-5.87c1.81 0 3.02.77 3.71 1.43l2.53-2.44C16.79 4.04 14.69 3.1 12.17 3.1 7.21 3.1 3.2 7.11 3.2 12.07s4.01 8.97 8.97 8.97c5.18 0 8.61-3.64 8.61-8.77 0-.59-.06-1.04-.14-1.17z" />
                  </svg>
                </span>
                <span className="truncate">Google Maps</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: LIVE INTERACTIVE GOOGLE MAP & ROUTE FINDER */}
      <section
        id="contact-map"
        className="w-full py-20 lg:py-28 bg-[#F8FBFD] border-y border-slate-100 scroll-mt-32"
      >
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 mb-2">
                <span className="font-mono font-semibold text-[#D4261C]">02.</span>
                <span className="font-semibold text-[#D4261C]">Clinic Location &amp; Map</span>
                <span aria-hidden="true">·</span>
                <span>Kathora Rd, Amravati</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] [text-wrap:balance]">
                Find {CLINIC_INFO.brandName} &amp; plan your route live
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md leading-relaxed">
              Click the clinic pin for address details, or enter your starting point in Amravati to
              preview driving or walking distance and estimated travel time.
            </p>
          </div>

          <ClinicLocationMap />
        </div>
      </section>

      {/* SECTION 03: CONSULTATION TIMINGS & CLINIC DESK */}
      <section id="contact-hours" className="w-full py-20 lg:py-24 bg-white scroll-mt-32">
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500">
                <span className="font-mono font-semibold text-[#D4261C]">03.</span>
                <span className="font-semibold text-[#D4261C]">Consultation Hours</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] [text-wrap:balance]">
                Weekly schedule for in-clinic, phone call &amp; WhatsApp appointments
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Dr. Rani Chaudhary sees patients by appointment Monday through Saturday in morning
                and evening sessions, with dedicated Sunday slots available by prior scheduling.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onBookAppointment}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#D4261C] hover:bg-[#B01D15] rounded-full transition-colors cursor-pointer whitespace-nowrap"
                >
                  <CalendarCheck className="w-4 h-4" />
                  Reserve a Time Slot
                </button>
                <button
                  type="button"
                  onClick={onNavigateConsultant}
                  className="text-sm font-semibold text-[#1587A8] hover:text-[#0B3F52] cursor-pointer whitespace-nowrap"
                >
                  View Dr. Rani’s Full Profile
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-[26px] border border-slate-200/80 bg-[#FAFDFE] p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200/80">
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-5 h-5 text-[#1587A8]" />
                    <h3 className="font-display text-lg font-bold text-[#0B3F52]">
                      Shree Homeo Care Clinic Timings
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-slate-500">IST (UTC+05:30)</span>
                </div>

                <dl className="divide-y divide-slate-200/80 text-sm">
                  {CLINIC_INFO.timings.map((slot) => (
                    <div
                      key={slot.day}
                      className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4"
                    >
                      <dt className="font-medium text-slate-700">{slot.day}</dt>
                      <dd className="font-mono text-sm font-semibold tabular-nums text-[#0B3F52]">
                        {slot.hours}
                      </dd>
                    </div>
                  ))}
                  <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                    <dt className="font-medium text-slate-700">Initial Constitutional Session</dt>
                    <dd className="font-mono text-sm font-semibold tabular-nums text-[#1587A8]">
                      45 minutes (In-Clinic or Call)
                    </dd>
                  </div>
                  <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                    <dt className="font-medium text-slate-700">Follow-Up Review Session</dt>
                    <dd className="font-mono text-sm font-semibold tabular-nums text-[#1587A8]">
                      20 minutes (Scheduled Review)
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="rounded-[20px] bg-[#F8FBFD] border border-slate-200/80 p-5 flex items-start gap-3">
                  <PhoneCall className="w-5 h-5 text-[#1587A8] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-display font-bold text-[#0B3F52]">
                      Call &amp; WhatsApp Consultations
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed mt-1">
                      Phone call and WhatsApp message appointments available across India for new
                      cases and regular follow-ups.
                    </p>
                  </div>
                </div>
                <div className="rounded-[20px] bg-[#FDF6F6] border border-[#F6DFDE] p-5 flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#D4261C] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-display font-bold text-[#0B3F52]">Confidential Care</p>
                    <p className="text-xs text-slate-600 leading-relaxed mt-1">
                      All inquiries, clinical histories, and counselling requests remain strictly
                      private.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04: DETAILED CLINICAL INQUIRY FORM */}
      <section
        id="contact-form"
        className="w-full py-20 lg:py-24 bg-[#F8FBFD] border-y border-slate-100 scroll-mt-32"
      >
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500">
                <span className="font-mono font-semibold text-[#D4261C]">04.</span>
                <span className="font-semibold text-[#D4261C]">Write to Our Desk</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] [text-wrap:balance]">
                Send a message or pre-consultation question
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Unsure whether classical homeopathy or personal counselling suits your concern?
                Share a brief note here and choose how you prefer to hear back.
              </p>

              <div className="pt-4 border-t border-slate-200/80 space-y-3 text-sm text-slate-600">
                <p className="font-semibold text-[#0B3F52]">Ready to book directly instead?</p>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={onBookAppointment}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1587A8] hover:bg-[#0F6A85] rounded-full transition-colors cursor-pointer"
                  >
                    <CalendarCheck className="w-3.5 h-3.5" />
                    Book Appointment
                  </button>
                  <button
                    type="button"
                    onClick={onOpenCaseHistory}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#0B3F52] bg-white border border-slate-200 hover:bg-[#EDF7FA] rounded-full transition-colors cursor-pointer"
                  >
                    <FileSpreadsheet className="w-3.5 h-3.5 text-[#1587A8]" />
                    Pre-Visit Case History
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white rounded-[28px] border border-slate-200/80 p-6 sm:p-9 lg:p-10">
              {submitted ? (
                <div className="py-6 space-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#EDF7FA] text-emerald-700 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#0B3F52]">
                    Thank you, {name}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Your inquiry regarding <strong>{topic}</strong> (preferred reply via{' '}
                    <strong>{preferredReply}</strong>) has been prepared. For the quickest response
                    from {CLINIC_INFO.consultantName}’s desk, send it directly on WhatsApp below.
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
                        setEmail('');
                        setMessage('');
                      }}
                      className="px-5 py-2.5 text-sm font-semibold text-[#0B3F52] bg-[#F8FBFD] border border-slate-200 rounded-full hover:bg-[#EDF7FA] cursor-pointer"
                    >
                      Write Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-page-name"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-page-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-[#FAFDFE] text-sm text-[#0B3F52] focus:outline-none focus:ring-2 focus:ring-[#1587A8] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-page-phone"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="contact-page-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="10-digit mobile number"
                        className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-[#FAFDFE] text-sm font-mono tabular-nums text-[#0B3F52] placeholder:font-sans focus:outline-none focus:ring-2 focus:ring-[#1587A8] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-page-email"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Email Address (Optional)
                      </label>
                      <input
                        id="contact-page-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-[#FAFDFE] text-sm text-[#0B3F52] focus:outline-none focus:ring-2 focus:ring-[#1587A8] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-page-topic"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Inquiry Area
                      </label>
                      <select
                        id="contact-page-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-[#FAFDFE] text-sm text-[#0B3F52] focus:outline-none focus:ring-2 focus:ring-[#1587A8] focus:bg-white"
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
                        <option value="Directions & Clinic Visit">Directions &amp; Clinic Visit</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-slate-700 mb-2">
                      Preferred Reply Channel
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      {(['WhatsApp', 'Phone Call', 'Email'] as const).map((channel) => (
                        <button
                          key={channel}
                          type="button"
                          onClick={() => setPreferredReply(channel)}
                          className={`px-4 py-2 text-xs font-semibold rounded-full transition-colors cursor-pointer ${
                            preferredReply === channel
                              ? 'bg-[#0B3F52] text-white'
                              : 'bg-[#F8FBFD] text-[#0B3F52] border border-slate-200 hover:bg-[#EDF7FA]'
                          }`}
                        >
                          {channel}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-page-message"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Your Question or Message *
                    </label>
                    <textarea
                      id="contact-page-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us how Dr. Rani Chaudhary or our clinic desk can help you..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-[#FAFDFE] text-sm text-[#0B3F52] focus:outline-none focus:ring-2 focus:ring-[#1587A8] focus:bg-white"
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
                    Send Clinical Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05: VISITING GUIDE */}
      <section id="contact-visiting" className="w-full py-20 lg:py-24 bg-white scroll-mt-32">
        <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 mb-2">
              <span className="font-mono font-semibold text-[#D4261C]">05.</span>
              <span className="font-semibold text-[#D4261C]">Visiting Guide</span>
              <span aria-hidden="true">·</span>
              <span>Helpful Notes</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] [text-wrap:balance]">
              Helpful details before visiting our Kathora Rd clinic
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VISITING_GUIDELINES.map((item) => (
              <div key={item.number} className="pt-6 border-t border-slate-200">
                <span className="font-mono text-xs font-semibold text-[#1587A8] tabular-nums">
                  {item.number} / 04
                </span>
                <h3 className="font-display text-lg font-bold text-[#0B3F52] mt-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mt-2">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
