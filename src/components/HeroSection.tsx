import { useState } from 'react';
import { PhoneCall, CalendarCheck, FileText, ShieldCheck } from 'lucide-react';
import { CLINIC_ASSETS, CLINIC_INFO } from '../types/clinic';

interface HeroSectionProps {
  onBookAppointment: () => void;
  onOpenCaseHistory: () => void;
  onNavigateContact: () => void;
}

export default function HeroSection({
  onBookAppointment,
  onOpenCaseHistory,
  onNavigateContact,
}: HeroSectionProps) {
  const [mainImgError, setMainImgError] = useState(false);
  const [insetImgError, setInsetImgError] = useState(false);

  return (
    <section id="home" className="relative w-full bg-white">
      {/* Exact Reference Hero Composition Fitted Cleanly at 100% Browser Zoom */}
      <div className="relative w-full overflow-hidden bg-[#0B3F52] text-white min-h-[520px] md:min-h-[545px] lg:min-h-[575px] flex flex-col justify-between">
        {/* Soft-Blended Apothecary Clinic Background on the Left Side */}
        <div
          className="absolute inset-0 pointer-events-none select-none"
          aria-hidden="true"
        >
          <img
            src={CLINIC_ASSETS.heroBgTexture}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-left opacity-[0.17]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#072B38]/92 via-[#0B3F52]/88 to-[#0E4B60]" />
        </div>

        {/* Top-Right Sweeping Organic Vermilion Red Wave — Proportional Across Every Screen */}
        <svg
          className="absolute top-0 right-0 w-[62%] sm:w-[54%] md:w-[50%] lg:w-[48%] h-[clamp(86px,14vw,175px)] pointer-events-none select-none z-10"
          viewBox="0 0 800 220"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="shreeRedWave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#D4261C" />
              <stop offset="100%" stopColor="#E43D33" />
            </linearGradient>
          </defs>
          <path
            d="M 40,0 L 800,0 L 800,190 C 660,92 540,145 400,164 C 250,182 148,96 40,0 Z"
            fill="url(#shreeRedWave)"
          />
        </svg>

        {/* Top-Center Botanical Frond Locked to Left Edge of Top Wave */}
        <svg
          className="absolute top-0 left-[30%] sm:left-[38%] md:left-[42%] lg:left-[44%] w-[clamp(100px,13vw,185px)] h-[clamp(64px,8vw,116px)] pointer-events-none select-none z-20 opacity-90"
          viewBox="0 0 240 140"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M190 -5 C150 30, 100 55, 25 70"
            stroke="#59B28B"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path d="M168 10 C150 28, 128 32, 95 25 C120 15, 146 8, 168 10 Z" fill="#48A67F" />
          <path d="M148 24 C126 46, 100 50, 62 42 C92 31, 122 23, 148 24 Z" fill="#63C29B" />
          <path d="M126 37 C102 62, 74 68, 35 60 C68 48, 98 37, 126 37 Z" fill="#3D916F" />
          <path d="M104 49 C80 76, 52 86, 14 78 C46 64, 76 51, 104 49 Z" fill="#70CCA6" />
          <path d="M155 18 C162 48, 152 78, 128 105 C135 74, 142 46, 155 18 Z" fill="#439C77" />
          <path d="M132 34 C132 66, 118 96, 92 122 C104 90, 116 62, 132 34 Z" fill="#54B48C" />
          <path d="M108 48 C104 78, 88 104, 60 124 C76 96, 90 70, 108 48 Z" fill="#307F5F" />
        </svg>

        {/* Main Content Grid — Centered 75% Desktop Width Matching Reference Screenshot */}
        <div className="relative z-20 w-full md:w-[84%] lg:w-[84%] xl:w-[75%] max-w-[1060px] mx-auto pl-12 pr-5 sm:pl-14 sm:pr-8 md:pl-8 md:pr-4 xl:px-0 pt-9 sm:pt-12 md:pt-24 lg:pt-24 pb-10 sm:pb-12 md:pb-24 lg:pb-24 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 items-center flex-1">
          {/* Left Content Column */}
          <div className="md:col-span-6 lg:col-span-6 flex flex-col items-start min-w-0">
            {/* Brand Lockup — Transparent Logo Blending Seamlessly Into Hero Surface */}
            <div className="flex items-center gap-3 mb-4 lg:mb-5">
              <div className="flex items-center justify-center shrink-0">
                <img
                  src={CLINIC_ASSETS.logoTransparent}
                  alt="Shree Homeo Care Logo"
                  loading="eager"
                  decoding="async"
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (img.dataset.fallbackApplied) return;
                    img.dataset.fallbackApplied = 'true';
                    img.src = CLINIC_ASSETS.logo;
                  }}
                  className="h-11 sm:h-12 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)]"
                />
              </div>
              <div className="min-w-0">
                <p className="font-display text-base sm:text-lg font-bold tracking-tight text-white leading-tight">
                  {CLINIC_INFO.brandName}
                </p>
                <p className="text-xs sm:text-[13px] text-[#BCE3EE] leading-snug">
                  {CLINIC_INFO.clinicName} · {CLINIC_INFO.location}
                </p>
              </div>
            </div>

            {/* Balanced Headline Scale for 100% Browser Fitting */}
            <h1 className="font-display text-[clamp(1.75rem,3vw,2.85rem)] leading-[1.12] tracking-tight text-white [text-wrap:balance]">
              <span className="font-bold block">Your Health, Your Mind,</span>
              <span className="font-normal text-[#E5F4F8] block mt-1">Your Well-being</span>
            </h1>

            {/* Crisp Horizontal Vermilion Accent Rule */}
            <div
              className="w-32 sm:w-40 h-[3px] bg-[#E43D33] rounded-full my-4 lg:my-5"
              aria-hidden="true"
            />

            {/* Subheading */}
            <p className="font-display text-base sm:text-lg lg:text-[20px] font-semibold text-white tracking-tight mb-2">
              Care that listens, guidance that matters
            </p>

            {/* Description */}
            <p className="text-sm sm:text-[15px] text-[#D7EDF3]/90 leading-relaxed max-w-lg mb-6 lg:mb-7">
              Personalized homeopathic consultation &amp; compassionate counselling for a better
              approach to well-being with{' '}
              <span className="text-white font-medium">{CLINIC_INFO.consultantName}</span>.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-3.5">
              <button
                type="button"
                onClick={onBookAppointment}
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 xl:px-7 py-2.5 sm:py-3 text-xs sm:text-sm xl:text-[15px] font-semibold text-white bg-[#D4261C] hover:bg-[#B01D15] rounded-full shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B3F52] focus-visible:ring-[#E43D33]"
              >
                <CalendarCheck className="w-4 h-4" />
                Book an Appointment
              </button>

              <button
                type="button"
                onClick={onNavigateContact}
                className="inline-flex items-center justify-center px-5 sm:px-6 xl:px-7 py-2.5 sm:py-3 text-xs sm:text-sm xl:text-[15px] font-semibold text-white border border-white/35 hover:bg-white/10 rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Contact Us
              </button>

              <button
                type="button"
                onClick={onOpenCaseHistory}
                className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 text-xs sm:text-sm font-medium text-[#9DD9EB] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                Case History
              </button>
            </div>

            {/* Clean Social Handle & Direct Line Pill Echoing Reference */}
            <div className="mt-5 inline-flex flex-wrap sm:flex-nowrap items-center gap-x-2.5 sm:gap-x-3 gap-y-1.5 px-3.5 sm:px-4 py-2 rounded-2xl sm:rounded-full bg-[#072B38]/70 border border-white/15 text-[11.5px] sm:text-xs lg:text-[13px] text-[#E5F4F8] max-w-full">
              <a
                href={CLINIC_INFO.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium hover:text-white transition-colors whitespace-nowrap"
              >
                {CLINIC_INFO.social.instagramHandle}
              </a>
              <span className="text-white/30" aria-hidden="true">
                |
              </span>
              <a
                href={CLINIC_INFO.social.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium hover:text-white transition-colors whitespace-nowrap"
              >
                Facebook
              </a>
              <span className="hidden sm:inline text-white/30" aria-hidden="true">
                |
              </span>
              <a
                href={`tel:+${CLINIC_INFO.whatsappNumber}`}
                className="font-mono font-semibold tabular-nums hover:text-white transition-colors whitespace-nowrap"
              >
                {CLINIC_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Right Overlapping Dual-Circle Homeopathic Collage */}
          <div className="md:col-span-6 lg:col-span-6 flex items-center justify-center md:justify-end">
            <div className="relative w-[min(86vw,360px)] sm:w-[min(74vw,410px)] md:w-[clamp(265px,31vw,430px)] aspect-[1.24/1] flex items-center justify-end md:translate-y-2">
              {/* Large Right Primary Circle (76% of Collage Width) */}
              <div className="relative w-[76%] aspect-square rounded-full border-[6px] sm:border-[8px] border-[#E43D33] bg-[#0F556D] overflow-hidden shadow-2xl shrink-0">
                {!mainImgError ? (
                  <img
                    src={CLINIC_ASSETS.heroMainCircle}
                    alt="Classical homeopathic amber glass dropper bottles, white globules, porcelain mortar, and calendula botanicals"
                    referrerPolicy="no-referrer"
                    onError={() => setMainImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1587A8] to-[#0B3F52] p-6 text-center">
                    <ShieldCheck className="w-10 h-10 text-white/80 mb-2" />
                    <span className="font-display text-sm font-semibold text-white">
                      Classical Homeopathic Remedies
                    </span>
                  </div>
                )}
              </div>

              {/* Smaller Overlapping Inset Circle (Locked at 40% Width Overlapping Left Edge of Main Circle) */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[40%] aspect-square rounded-full border-[5px] sm:border-[7px] border-[#1587A8] ring-4 ring-[#0B3F52] bg-[#0B3F52] overflow-hidden shadow-xl z-20">
                {!insetImgError ? (
                  <img
                    src={CLINIC_ASSETS.heroInsetCircle}
                    alt="Overhead flat-lay of homeopathic globules, dried chamomile, lavender, calendula petals, and tincture vials"
                    referrerPolicy="no-referrer"
                    onError={() => setInsetImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-tr from-[#0B3F52] to-[#1587A8] p-3 text-center">
                    <span className="text-[11px] font-medium text-white">
                      Natural Formulations
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom-Left Signature Rounded Vermilion Bar + Attached Botanical Leaf Cluster */}
        <div className="relative md:absolute bottom-0 left-0 z-30 flex items-end w-full pointer-events-none">
          <div className="pointer-events-auto w-[92%] sm:w-[78%] md:w-[56%] lg:w-[42%] xl:w-[36%] bg-gradient-to-r from-[#D4261C] to-[#E23C32] rounded-tr-[36px] sm:rounded-tr-[44px] pl-12 pr-5 sm:pl-14 sm:pr-7 md:pl-14 md:pr-8 lg:px-10 py-3 flex items-center gap-3 shadow-lg shrink-0">
            <a
              href={`tel:+${CLINIC_INFO.whatsappNumber}`}
              className="w-10 h-10 rounded-full bg-[#0B3F52] text-white flex items-center justify-center shrink-0 hover:bg-[#1587A8] transition-colors"
              aria-label={`Call ${CLINIC_INFO.phoneDisplay}`}
            >
              <PhoneCall className="w-4 h-4" />
            </a>
            <div className="min-w-0">
              <p className="font-display text-xs sm:text-sm font-bold text-white leading-tight truncate">
                Appointment Desk · {CLINIC_INFO.location}
              </p>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] sm:text-xs text-white/90 mt-0.5">
                <a
                  href={`tel:+${CLINIC_INFO.whatsappNumber}`}
                  className="font-mono tabular-nums font-medium hover:underline"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
                <span aria-hidden="true" className="opacity-65">
                  ·
                </span>
                <span>Mon–Sat · 10:00 AM – 8:30 PM</span>
              </div>
            </div>
          </div>

          {/* Botanical Leaf Cluster Locked Directly Against the Curved Edge of the Bottom Bar */}
          <svg
            className="hidden sm:block -ml-5 w-[clamp(110px,12vw,176px)] h-[clamp(78px,8.5vw,124px)] pointer-events-none select-none shrink-0"
            viewBox="0 0 220 165"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M112 165 C102 110, 62 72, 16 62 C44 102, 72 138, 108 165 Z"
              fill="#3B936E"
            />
            <path
              d="M118 165 C112 96, 134 42, 168 14 C188 54, 184 118, 146 165 Z"
              fill="#4CAF82"
            />
            <path
              d="M132 165 C144 114, 174 78, 212 68 C206 112, 184 146, 152 165 Z"
              fill="#2E7B5A"
            />
            <path
              d="M158 34 L125 162"
              stroke="#246348"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M42 78 L108 162"
              stroke="#246348"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
