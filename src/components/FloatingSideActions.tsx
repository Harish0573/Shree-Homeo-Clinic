import { useEffect, useRef, useState } from 'react';
import { PhoneCall } from 'lucide-react';
import { CLINIC_INFO } from '../types/clinic';

export default function FloatingSideActions() {
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolling(true);
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
      scrollTimerRef.current = window.setTimeout(() => {
        setIsScrolling(false);
      }, 420);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  const whatsappHref = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${CLINIC_INFO.consultantName} (${CLINIC_INFO.clinicName}, Amravati), I would like to enquire about booking an appointment.`
  )}`;

  return (
    <aside
      aria-label="Quick clinic call and WhatsApp links"
      className={`no-print fixed left-1.5 sm:left-2.5 xl:left-3.5 top-[56%] xl:top-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-2.5 xl:gap-3 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isScrolling
          ? 'opacity-0 -translate-x-6 pointer-events-none scale-95'
          : 'opacity-100 translate-x-0 scale-100'
      }`}
    >
      {/* 1. WhatsApp */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp for Appointment Enquiry"
        className="group relative w-10 h-10 xl:w-11 xl:h-11 rounded-full bg-[#ECFCF2]/95 backdrop-blur-md border border-emerald-200/80 shadow-[0_8px_22px_rgba(11,63,82,0.14)] flex items-center justify-center transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-110 active:scale-95 hover:shadow-[0_10px_26px_rgba(37,211,102,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#25D366]"
      >
        <svg className="w-[18px] h-[18px] xl:w-5 xl:h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            fill="#25D366"
            d="M12.04 2C6.54 2 2.08 6.46 2.08 11.96c0 1.93.55 3.81 1.59 5.44L2 22l4.74-1.54a9.92 9.92 0 0 0 5.3 1.51c5.5 0 9.96-4.46 9.96-9.96S17.54 2 12.04 2z"
          />
          <path
            fill="#FFFFFF"
            d="M16.92 14.52c-.26-.13-1.56-.77-1.8-.86-.24-.09-.42-.13-.6.13-.18.26-.69.86-.84 1.04-.15.18-.31.2-.57.07-.26-.13-1.12-.41-2.13-1.31-.79-.7-1.32-1.57-1.47-1.83-.15-.26-.02-.4.11-.53.12-.12.26-.31.4-.46.13-.15.18-.26.26-.44.09-.18.04-.33-.02-.46-.07-.13-.6-1.44-.82-1.97-.22-.52-.44-.45-.6-.46h-.51c-.18 0-.46.07-.71.33-.24.26-.93.91-.93 2.22s.95 2.57 1.08 2.75c.13.18 1.87 2.86 4.54 4.01.63.27 1.13.44 1.51.56.64.2 1.21.17 1.67.1.51-.08 1.56-.64 1.78-1.25.22-.62.22-1.15.15-1.26-.07-.11-.24-.18-.51-.31z"
          />
        </svg>
        <span className="pointer-events-none hidden xl:flex items-center absolute left-full ml-2.5 px-3 py-1.5 rounded-full bg-[#0B3F52] text-white text-xs font-semibold whitespace-nowrap opacity-0 -translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-md">
          WhatsApp
        </span>
      </a>

      {/* 2. Calling */}
      <a
        href={`tel:+${CLINIC_INFO.whatsappNumber}`}
        aria-label={`Call Shree Homeo Clinic at ${CLINIC_INFO.phoneDisplay}`}
        className="group relative w-10 h-10 xl:w-11 xl:h-11 rounded-full bg-[#EEF9FC]/95 backdrop-blur-md border border-[#1587A8]/25 shadow-[0_8px_22px_rgba(11,63,82,0.14)] flex items-center justify-center text-[#D4261C] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-110 active:scale-95 hover:bg-[#D4261C] hover:text-white hover:border-[#D4261C] hover:shadow-[0_10px_26px_rgba(212,38,28,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D4261C]"
      >
        <PhoneCall className="w-[17px] h-[17px] xl:w-[18px] xl:h-[18px]" strokeWidth={2.2} />
        <span className="pointer-events-none hidden xl:flex items-center absolute left-full ml-2.5 px-3 py-1.5 rounded-full bg-[#0B3F52] text-white text-xs font-semibold font-mono tabular-nums whitespace-nowrap opacity-0 -translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-md">
          Call {CLINIC_INFO.phoneDisplay}
        </span>
      </a>
    </aside>
  );
}
