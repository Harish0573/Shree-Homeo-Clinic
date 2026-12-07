import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import type { ProblemSvgVisualKey } from '../data/servicesAndProblems';

interface MedicalProblemVisualProps {
  image?: string;
  svgVisualKey?: ProblemSvgVisualKey;
  alt: string;
  title: string;
  className?: string;
  imgClassName?: string;
}

function ThyroidBotanicalArtwork() {
  return (
    <svg
      viewBox="0 0 400 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full object-cover"
      role="img"
      aria-label="Editorial clinical illustration of a balanced thyroid gland framed by botanical leaves"
    >
      <defs>
        <radialGradient id="thyroidBg" cx="50%" cy="48%" r="62%">
          <stop offset="0%" stopColor="#F8FDFE" />
          <stop offset="100%" stopColor="#E1F2F7" />
        </radialGradient>
        <linearGradient id="thyroidLobe" x1="120" y1="90" x2="280" y2="215" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EF8C7E" />
          <stop offset="100%" stopColor="#D4574C" />
        </linearGradient>
      </defs>

      <rect width="400" height="300" fill="url(#thyroidBg)" />

      {/* Soft neck & shoulder silhouette */}
      <path
        d="M148 16 C150 62 146 95 128 122 C102 156 64 176 48 214 L48 300 L352 300 L352 214 C336 176 298 156 272 122 C254 95 250 62 252 16 Z"
        fill="#CFE8F0"
        fillOpacity="0.45"
        stroke="#0B3F52"
        strokeOpacity="0.22"
        strokeWidth="1.5"
      />

      {/* Subtle trachea cartilage rings */}
      <rect x="184" y="42" width="32" height="205" rx="16" fill="#0B3F52" fillOpacity="0.14" />
      {[64, 82, 100, 118, 178, 196, 214].map((y) => (
        <path
          key={y}
          d={`M186 ${y} Q200 ${y + 5} 214 ${y}`}
          stroke="#0B3F52"
          strokeOpacity="0.32"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      ))}

      {/* Delicate botanical equilibrium wreath */}
      <path
        d="M112 248 C76 212 66 146 96 88"
        stroke="#1587A8"
        strokeWidth="2"
        strokeLinecap="round"
        strokeOpacity="0.55"
      />
      <path
        d="M288 248 C324 212 334 146 304 88"
        stroke="#1587A8"
        strokeWidth="2"
        strokeLinecap="round"
        strokeOpacity="0.55"
      />
      {/* Left botanical leaves */}
      <ellipse cx="82" cy="112" rx="14" ry="7" transform="rotate(-28 82 112)" fill="#1587A8" fillOpacity="0.42" />
      <ellipse cx="70" cy="150" rx="16" ry="8" transform="rotate(-12 70 150)" fill="#0B3F52" fillOpacity="0.55" />
      <ellipse cx="78" cy="190" rx="15" ry="7.5" transform="rotate(14 78 190)" fill="#1587A8" fillOpacity="0.45" />
      <ellipse cx="96" cy="226" rx="13" ry="6.5" transform="rotate(32 96 226)" fill="#D4261C" fillOpacity="0.35" />
      {/* Right botanical leaves */}
      <ellipse cx="318" cy="112" rx="14" ry="7" transform="rotate(28 318 112)" fill="#1587A8" fillOpacity="0.42" />
      <ellipse cx="330" cy="150" rx="16" ry="8" transform="rotate(12 330 150)" fill="#0B3F52" fillOpacity="0.55" />
      <ellipse cx="322" cy="190" rx="15" ry="7.5" transform="rotate(-14 322 190)" fill="#1587A8" fillOpacity="0.45" />
      <ellipse cx="304" cy="226" rx="13" ry="6.5" transform="rotate(-32 304 226)" fill="#D4261C" fillOpacity="0.35" />

      {/* Butterfly-shaped Thyroid Gland */}
      <path
        d="M174 138 C162 112 134 108 124 134 C114 162 124 202 150 212 C168 218 178 198 184 182 C192 178 208 178 216 182 C222 198 232 218 250 212 C276 202 286 162 276 134 C266 108 238 112 226 138 C216 156 184 156 174 138 Z"
        fill="url(#thyroidLobe)"
        stroke="#8C261F"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Gentle internal vascular highlights */}
      <path
        d="M150 144 C144 162 146 182 158 194"
        stroke="#FFE5E1"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />
      <path
        d="M250 144 C256 162 254 182 242 194"
        stroke="#FFE5E1"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />

      {/* Soft balance halo */}
      <circle
        cx="200"
        cy="165"
        r="96"
        stroke="#1587A8"
        strokeOpacity="0.18"
        strokeWidth="1.5"
        strokeDasharray="4 6"
      />
    </svg>
  );
}

function KidneyUrinaryBotanicalArtwork() {
  return (
    <svg
      viewBox="0 0 400 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full object-cover"
      role="img"
      aria-label="Editorial clinical illustration of healthy kidneys and clear urinary flow framed by botanical leaves"
    >
      <defs>
        <radialGradient id="kidneyBg" cx="50%" cy="48%" r="64%">
          <stop offset="0%" stopColor="#F8FDFE" />
          <stop offset="100%" stopColor="#E1F2F7" />
        </radialGradient>
        <linearGradient id="kidneyFill" x1="110" y1="70" x2="290" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E98074" />
          <stop offset="100%" stopColor="#C94B40" />
        </linearGradient>
      </defs>

      <rect width="400" height="300" fill="url(#kidneyBg)" />

      {/* Central renal vessels (aorta & vena cava schematic) */}
      <path d="M192 46 L192 178" stroke="#1587A8" strokeWidth="7" strokeLinecap="round" strokeOpacity="0.7" />
      <path d="M208 46 L208 178" stroke="#D4261C" strokeWidth="7" strokeLinecap="round" strokeOpacity="0.65" />

      {/* Renal branches */}
      <path d="M192 114 C178 114 166 116 154 120" stroke="#1587A8" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M208 122 C222 122 234 124 246 128" stroke="#D4261C" strokeWidth="4.5" strokeLinecap="round" />

      {/* Left & Right Ureters curving down to bladder */}
      <path
        d="M156 132 C164 176 172 214 188 238"
        stroke="#0B3F52"
        strokeOpacity="0.45"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M244 138 C236 180 228 214 212 238"
        stroke="#0B3F52"
        strokeOpacity="0.45"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />

      {/* Bladder */}
      <path
        d="M174 236 C174 220 226 220 226 236 C226 258 210 270 200 272 C190 270 174 258 174 236 Z"
        fill="#CFE8F0"
        stroke="#0B3F52"
        strokeOpacity="0.5"
        strokeWidth="2"
      />

      {/* Left Kidney */}
      <path
        d="M154 78 C122 66 96 92 98 130 C100 164 126 184 152 172 C166 165 168 148 156 138 C148 131 148 118 156 112 C168 103 166 83 154 78 Z"
        fill="url(#kidneyFill)"
        stroke="#8C261F"
        strokeWidth="2.2"
      />
      <path
        d="M124 102 C116 118 118 140 128 152"
        stroke="#FFE5E1"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />

      {/* Right Kidney */}
      <path
        d="M246 86 C278 74 304 100 302 138 C300 172 274 192 248 180 C234 173 232 156 244 146 C252 139 252 126 244 120 C232 111 234 91 246 86 Z"
        fill="url(#kidneyFill)"
        stroke="#8C261F"
        strokeWidth="2.2"
      />
      <path
        d="M276 110 C284 126 282 148 272 160"
        stroke="#FFE5E1"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />

      {/* Botanical framing leaves & gentle water-drop purity motif */}
      <path d="M74 236 C56 196 58 122 86 72" stroke="#1587A8" strokeWidth="1.8" strokeOpacity="0.5" strokeLinecap="round" />
      <path d="M326 236 C344 196 342 122 314 72" stroke="#1587A8" strokeWidth="1.8" strokeOpacity="0.5" strokeLinecap="round" />
      <ellipse cx="66" cy="106" rx="14" ry="7" transform="rotate(-24 66 106)" fill="#0B3F52" fillOpacity="0.5" />
      <ellipse cx="62" cy="154" rx="16" ry="7.5" transform="rotate(-6 62 154)" fill="#1587A8" fillOpacity="0.45" />
      <ellipse cx="70" cy="202" rx="14" ry="7" transform="rotate(18 70 202)" fill="#0B3F52" fillOpacity="0.45" />

      <ellipse cx="334" cy="106" rx="14" ry="7" transform="rotate(24 334 106)" fill="#0B3F52" fillOpacity="0.5" />
      <ellipse cx="338" cy="154" rx="16" ry="7.5" transform="rotate(6 338 154)" fill="#1587A8" fillOpacity="0.45" />
      <ellipse cx="330" cy="202" rx="14" ry="7" transform="rotate(-18 330 202)" fill="#0B3F52" fillOpacity="0.45" />
    </svg>
  );
}

export default function MedicalProblemVisual({
  image,
  svgVisualKey,
  alt,
  title,
  className = '',
  imgClassName = '',
}: MedicalProblemVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (svgVisualKey === 'thyroid') {
    return (
      <div className={`w-full h-full bg-[#E8F5F9] overflow-hidden ${className}`}>
        <ThyroidBotanicalArtwork />
      </div>
    );
  }

  if (svgVisualKey === 'kidney') {
    return (
      <div className={`w-full h-full bg-[#E8F5F9] overflow-hidden ${className}`}>
        <KidneyUrinaryBotanicalArtwork />
      </div>
    );
  }

  if (image && !imgError) {
    return (
      <div className={`w-full h-full bg-[#EDF7FA] overflow-hidden ${className}`}>
        <img
          src={image}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`w-full h-full object-cover ${imgClassName}`}
        />
      </div>
    );
  }

  return (
    <div
      className={`w-full h-full bg-gradient-to-br from-[#E6F4F8] to-[#F7FBFD] flex flex-col items-center justify-center p-6 text-center text-[#0B3F52] ${className}`}
    >
      <ShieldCheck className="w-8 h-8 text-[#1587A8] mb-2" />
      <p className="font-display text-sm font-bold">{title}</p>
    </div>
  );
}
