import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ChevronDown,
  CalendarCheck,
  MessageCircle,
  MapPin,
  ExternalLink,
} from 'lucide-react';
import { CLINIC_INFO } from '../types/clinic';

interface HomeFaqSectionProps {
  onBookAppointment: () => void;
  onOpenCaseHistory: () => void;
}

interface FaqItem {
  id: string;
  category:
    | 'Appointment Booking'
    | 'Clinic Location'
    | 'Counselling Availability'
    | 'Consultation Information';
  question: string;
  answer: string;
  showMapLink?: boolean;
  showCaseHistoryLink?: boolean;
}

const HOME_FAQS: FaqItem[] = [
  {
    id: 'faq-booking',
    category: 'Appointment Booking',
    question: 'How do I book an appointment at Shree Homeo Clinic?',
    answer:
      'You can reserve your consultation directly through the Book Appointment page on this website, by calling +91 83083 44133, or by sending an appointment enquiry on WhatsApp. You may choose an In-Clinic visit in Amravati, a scheduled Phone Call, or a WhatsApp Message consultation.',
  },
  {
    id: 'faq-remote-modes',
    category: 'Appointment Booking',
    question: 'Are phone call and WhatsApp consultations available for follow-ups or outstation patients?',
    answer:
      'Yes. If you cannot visit the clinic in person or live outside Amravati, Dr. Rani Chaudhary offers structured Phone Call and WhatsApp Message consultations. Please book a slot in advance so adequate time is reserved for your case.',
  },
  {
    id: 'faq-location',
    category: 'Clinic Location',
    question: 'Where is Shree Homeo Clinic located in Amravati, and what are the clinic hours?',
    answer:
      'Shree Homeo Clinic is located on Kathora Rd, near Shree Gajannan Temple, Siddhivinayak Nagar, Amravati, Maharashtra 444604. Clinic hours are Monday to Saturday from 10:00 AM – 01:30 PM (Morning) and 05:00 PM – 08:30 PM (Evening). Sunday visits are available by prior appointment only.',
    showMapLink: true,
  },
  {
    id: 'faq-counselling',
    category: 'Counselling Availability',
    question: 'Is personal counselling available separately or alongside homeopathic treatment?',
    answer:
      'Both options are available. You can schedule a dedicated 45-minute confidential Personal Counselling or Stress & Emotional Well-being session with Dr. Rani Chaudhary, or integrate supportive counselling with your constitutional homeopathic care. Sessions are conducted comfortably in English, Hindi, or Marathi.',
  },
  {
    id: 'faq-first-visit',
    category: 'Consultation Information',
    question: 'What happens during the first homeopathic consultation, and how should I prepare?',
    answer:
      'An initial classical homeopathic consultation lasts around 45 minutes. Dr. Rani Chaudhary listens unhurriedly to your chief symptoms, medical history, sleep, digestion, thermal preferences, and emotional stressors to select an individualized remedy. Filling out our optional Pre-Visit Case History Form beforehand helps make your visit even smoother.',
    showCaseHistoryLink: true,
  },
  {
    id: 'faq-safety',
    category: 'Consultation Information',
    question: 'Are homeopathic medicines safe for children, seniors, and alongside existing prescriptions?',
    answer:
      'Classical homeopathic remedies are gentle, non-habit-forming, and well-suited for children, adults, and seniors. If you are currently taking prescribed allopathic or thyroid/blood-pressure medications, please share your full medicine list during consultation—Dr. Rani Chaudhary will guide you safely without abrupt discontinuation.',
  },
];

export default function HomeFaqSection({
  onBookAppointment,
  onOpenCaseHistory,
}: HomeFaqSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(HOME_FAQS[0].id);

  const whatsappPreFilledHref = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${CLINIC_INFO.consultantName} (${CLINIC_INFO.clinicName}, Amravati), I have a quick question regarding an appointment and consultation.`
  )}`;

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="w-full py-14 sm:py-18 lg:py-22 bg-[#F6FBFD] border-t border-slate-100 scroll-mt-24"
    >
      <div className="w-full md:w-[90%] lg:w-[86%] xl:w-[75%] max-w-[1060px] mx-auto px-5 sm:px-8 md:px-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Editorial Intro & Direct Actions */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div>
              <p className="text-xs sm:text-sm font-semibold text-[#D4261C] mb-2">
                Frequently Asked Questions
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3F52] leading-tight [text-wrap:balance]">
                Clear answers before your visit
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-3.5">
                Everything you need to know about appointment booking, our Amravati clinic
                location, personal counselling availability, and what to expect during consultation
                with {CLINIC_INFO.consultantName}.
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row lg:flex-col gap-3">
              <button
                type="button"
                onClick={onBookAppointment}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-sm font-semibold text-white bg-[#D4261C] hover:bg-[#B01D15] hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(212,38,28,0.24)] active:scale-[0.98] rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D4261C]"
              >
                <CalendarCheck className="w-4 h-4 shrink-0" />
                Book an Appointment
              </button>
              <a
                href={whatsappPreFilledHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-sm font-semibold text-[#0B3F52] bg-white hover:bg-[#EDF7FA] hover:-translate-y-0.5 active:scale-[0.98] border border-[#1587A8]/25 rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1587A8]"
              >
                <MessageCircle className="w-4 h-4 text-[#1587A8] shrink-0" />
                Ask on WhatsApp
              </a>
            </div>
          </div>

          {/* Right Accordion List */}
          <div className="lg:col-span-8 space-y-3.5">
            {HOME_FAQS.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`rounded-[22px] border transition-colors duration-200 overflow-hidden ${
                    isOpen
                      ? 'bg-white border-[#1587A8]/35 shadow-[0_12px_32px_rgba(11,63,82,0.07)]'
                      : 'bg-white/85 border-slate-200/80 hover:border-[#1587A8]/30'
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`${item.id}-panel`}
                      className="w-full px-5 sm:px-7 py-5 text-left flex items-start justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1587A8]"
                    >
                      <div className="space-y-1.5 pr-2">
                        <div className="flex items-center gap-2.5 text-xs">
                          <span className="font-mono font-semibold text-[#D4261C] tabular-nums">
                            0{idx + 1}
                          </span>
                          <span className="text-slate-300" aria-hidden="true">
                            /
                          </span>
                          <span className="font-medium text-[#1587A8]">{item.category}</span>
                        </div>
                        <span className="block font-display text-base sm:text-lg font-bold text-[#0B3F52] leading-snug">
                          {item.question}
                        </span>
                      </div>

                      <span
                        className={`mt-1 w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                          isOpen
                            ? 'bg-[#0B3F52] text-white rotate-180'
                            : 'bg-[#EDF7FA] text-[#1587A8]'
                        }`}
                        aria-hidden="true"
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key={`${item.id}-panel`}
                        id={`${item.id}-panel`}
                        initial={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-7 pb-6 pt-0 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                          <div className="pt-3 border-t border-slate-100 space-y-3.5">
                            <p>{item.answer}</p>

                            {item.showMapLink && (
                              <div>
                                <a
                                  href={CLINIC_INFO.googleMapsUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1587A8] hover:text-[#0B3F52] transition-colors"
                                >
                                  <MapPin className="w-4 h-4 shrink-0" />
                                  Open Shree Homeo Clinic on Google Maps
                                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                                </a>
                              </div>
                            )}

                            {item.showCaseHistoryLink && (
                              <div>
                                <button
                                  type="button"
                                  onClick={onOpenCaseHistory}
                                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#D4261C] hover:text-[#9E1A13] transition-colors cursor-pointer"
                                >
                                  Open Pre-Visit Case History Form →
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
