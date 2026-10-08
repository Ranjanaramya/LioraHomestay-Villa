import React from 'react';

interface SvgAccentProps {
  className?: string;
  color?: string;
}

export function ThemaCollectionEmblem({ className = "w-8 h-8 text-[#C5A880]", color }: SvgAccentProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Outer Ring */}
      <circle cx="24" cy="24" r="22" stroke={color || "currentColor"} strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
      <circle cx="24" cy="24" r="20" stroke={color || "currentColor"} strokeWidth="1.2" />

      {/* Stylized Lotus & Sun Crest */}
      <g transform="translate(24, 24)">
        {/* Center Diamond */}
        <polygon points="0,-12 4,-4 0,0 -4,-4" fill={color || "currentColor"} />
        
        {/* Lotus Petals */}
        <path d="M0 8 C-6 2 -12 2 -14 -6 C-10 -7 -4 -4 0 0" fill={color || "currentColor"} opacity="0.85" />
        <path d="M0 8 C6 2 12 2 14 -6 C10 -7 4 -4 0 0" fill={color || "currentColor"} opacity="0.85" />
        <path d="M0 8 C-4 4 -8 6 -8 0 C-4 -2 0 0 0 8" fill={color || "currentColor"} opacity="0.6" />
        <path d="M0 8 C4 4 8 6 8 0 C4 -2 0 0 0 8" fill={color || "currentColor"} opacity="0.6" />

        {/* Radiating Sun Rays */}
        <line x1="0" y1="-14" x2="0" y2="-17" stroke={color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="10" y1="-10" x2="13" y2="-13" stroke={color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="-10" y1="-10" x2="-13" y2="-13" stroke={color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function HelisTreeLogo({ className = "w-7 h-7 text-[#1F4A38]", color }: SvgAccentProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <line x1="16" y1="4" x2="16" y2="28" stroke={color || "currentColor"} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="16" y1="9" x2="8" y2="13" stroke={color || "currentColor"} strokeWidth="2.2" strokeLinecap="round" />
      <line x1="16" y1="9" x2="24" y2="13" stroke={color || "currentColor"} strokeWidth="2.2" strokeLinecap="round" />
      <line x1="16" y1="15" x2="6" y2="19" stroke={color || "currentColor"} strokeWidth="2.2" strokeLinecap="round" />
      <line x1="16" y1="15" x2="26" y2="19" stroke={color || "currentColor"} strokeWidth="2.2" strokeLinecap="round" />
      <line x1="16" y1="21" x2="5" y2="25" stroke={color || "currentColor"} strokeWidth="2.2" strokeLinecap="round" />
      <line x1="16" y1="21" x2="27" y2="25" stroke={color || "currentColor"} strokeWidth="2.2" strokeLinecap="round" />
      <line x1="12" y1="11" x2="10" y2="8" stroke={color || "currentColor"} strokeWidth="1.8" strokeLinecap="round" />
      <line x1="20" y1="11" x2="22" y2="8" stroke={color || "currentColor"} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function WaveUnderline({ className = "w-full h-3 text-[#C5A880]", color }: SvgAccentProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M2 9C20 3 35 14 55 9C75 4 90 14 110 9C130 4 145 14 165 9C185 4 195 10 198 8"
        stroke={color || "currentColor"}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TaperedGoldUnderline({ className = "w-full h-3 text-[#C5A880]", color }: SvgAccentProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 280 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="themaGoldGradLine" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#C5A880" stopOpacity="0.2" />
          <stop offset="35%" stopColor="#E6D5B8" />
          <stop offset="65%" stopColor="#C5A880" />
          <stop offset="100%" stopColor="#C5A880" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      <path
        d="M2 8C50 4 110 3 140 7C170 11 220 5 278 8"
        stroke={color || "url(#themaGoldGradLine)"}
        strokeWidth="3.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CrestDivider({ className = "w-full max-w-md h-8 text-[#C5A880]", color }: SvgAccentProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 320 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="themaGoldCrest" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#C5A880" stopOpacity="0" />
          <stop offset="35%" stopColor="#C5A880" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#E6D5B8" />
          <stop offset="65%" stopColor="#C5A880" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#C5A880" stopOpacity="0" />
        </linearGradient>
      </defs>
      <line x1="10" y1="12" x2="135" y2="12" stroke="url(#themaGoldCrest)" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="120" cy="12" r="1.5" fill="#C5A880" opacity="0.7" />
      <circle cx="128" cy="12" r="2.2" fill="#C5A880" opacity="0.95" />
      <circle cx="138" cy="12" r="3.2" fill="#E6D5B8" />

      <g transform="translate(160, 12)">
        <polygon points="0,-9 6,0 0,9 -6,0" fill="#E6D5B8" />
        <polygon points="0,-6 4,0 0,6 -4,0" fill="#C5A880" />
        <line x1="0" y1="-11" x2="0" y2="11" stroke="#C5A880" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="-11" y1="0" x2="11" y2="0" stroke="#C5A880" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="0" cy="0" r="1.8" fill="#FFFFFF" />
      </g>

      <circle cx="182" cy="12" r="3.2" fill="#E6D5B8" />
      <circle cx="192" cy="12" r="2.2" fill="#C5A880" opacity="0.95" />
      <circle cx="200" cy="12" r="1.5" fill="#C5A880" opacity="0.7" />
      <line x1="185" y1="12" x2="310" y2="12" stroke="url(#themaGoldCrest)" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function GoldStarOrnament({ className = "w-4 h-4 text-[#C5A880]" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <polygon points="12,2 15,9 22,9 17,14 19,21 12,17 5,21 7,14 2,9 9,9" />
    </svg>
  );
}

export function AyurvedaLotus({ className = "w-6 h-6 text-[#2D5A43]", color }: SvgAccentProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M16 4 C14 12 10 16 4 18 C10 20 14 24 16 28 C18 24 22 20 28 18 C22 16 18 12 16 4 Z" fill={color || "currentColor"} fillOpacity="0.25" stroke={color || "currentColor"} strokeWidth="1.5" />
      <circle cx="16" cy="16" r="3" fill={color || "currentColor"} />
    </svg>
  );
}

export function EcoLeaf({ className = "w-6 h-6 text-[#2D5A43]", color }: SvgAccentProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 2L9.5 7.5L4 10L8.5 14L8 20L13.5 17L19 20L17.5 14L22 10L16 8L12 2Z"
        fill={color || "currentColor"}
        fillOpacity="0.2"
        stroke={color || "currentColor"}
        strokeWidth="1.5"
      />
      <path d="M12 7V16" stroke={color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function CartoucheBadge({ className = "w-auto h-auto", children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={`relative inline-flex items-center justify-center px-6 py-2 rounded-full bg-white/95 border border-[#C5A880]/50 shadow-sm ${className}`}>
      {children}
    </div>
  );
}

export function BotanicalOliveBranch({ className = "w-5 h-5 text-[#2D5A43]" }: SvgAccentProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M3 21C6 16 11 11 21 3" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M6 18C4 16 4 13 7 12C10 11 11 13 9 16C8 17.5 7 18 6 18Z" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="1.25" />
      <path d="M11 13C10 10 12 7 15 7C18 7 18 10 16 12C14.5 13.5 12.5 13.5 11 13Z" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="9.5" cy="16.5" r="1.5" fill="#2D5A43" />
      <circle cx="14.5" cy="11.5" r="1.5" fill="#2D5A43" />
    </svg>
  );
}

export function LeafAccent({ className = "w-6 h-6 text-[#2D5A43]", color }: SvgAccentProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M3 21C3 21 5.5 13.5 11 9C16.5 4.5 21 3 21 3C21 3 19.5 7.5 15 13C10.5 18.5 3 21 3 21Z" stroke={color || "currentColor"} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 21C8 17 14 12 21 3" stroke={color || "currentColor"} strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  );
}

export function SunAccent({ className = "w-8 h-8 text-[#C5A880]", color }: SvgAccentProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="16" cy="16" r="6.5" stroke={color || "currentColor"} strokeWidth="1.5" strokeDasharray="2 2" />
      <path d="M16 2V5M16 27V30M2 16H5M27 16H30M6.1 6.1L8.2 8.2M23.8 23.8L25.9 25.9M6.1 25.9L8.2 23.8M23.8 8.2L25.9 6.1" stroke={color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function OrganicCircle({ className = "w-10 h-10 text-[#163022]", color }: SvgAccentProps) {
  return (
    <svg className={className} viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M25 4C36.5 3.5 46.5 13.5 46 25C45.5 36.5 35.5 46.5 24 46C12.5 45.5 3.5 35.5 4 24C4.5 12.5 13.5 4.5 25 4Z" stroke={color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function BrushUnderline({ className = "w-full h-2.5 text-[#C5A880]", color }: SvgAccentProps) {
  return (
    <svg className={className} viewBox="0 0 240 14" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" aria-hidden="true">
      <path d="M3 8.5C45 4.5 90 11.5 135 7.5C175 3.5 210 10.5 237 6" stroke={color || "currentColor"} strokeWidth="3.5" strokeLinecap="round" strokeOpacity="0.85" />
    </svg>
  );
}
