import React from 'react';

interface SvgProps {
  className?: string;
  color?: string;
}

export function KayaLogo({ className = "w-9 h-9 text-[#183A2E]" }: SvgProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Editorial arch and Ceylon botanical leaf */}
      <path
        d="M20 3C11.1634 3 4 10.1634 4 19V37H36V19C36 10.1634 28.8366 3 20 3Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="20" cy="18" r="7" stroke="#B79B63" strokeWidth="1" strokeDasharray="1.5 1.5" />
      <path
        d="M20 12C18 16 16 18 14 20C17 20 19 19 20 24C21 19 23 20 26 20C24 18 22 16 20 12Z"
        fill="#B79B63"
        opacity="0.85"
      />
      <line x1="20" y1="24" x2="20" y2="33" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function BotanicalPalmLeaf({ className = "w-6 h-6 text-[#B79B63]" }: SvgProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M6 26C12 22 18 16 26 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path d="M12 22C10 18 11 15 15 15C13 18 13 21 12 22Z" fill="currentColor" opacity="0.6" />
      <path d="M17 17C15 13 16 10 20 10C18 13 18 16 17 17Z" fill="currentColor" opacity="0.6" />
      <path d="M22 12C20 8 21 5 25 5C23 8 23 11 22 12Z" fill="currentColor" opacity="0.6" />
    </svg>
  );
}

export function WaveDivider({ className = "w-32 h-3 text-[#B79B63]" }: SvgProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 160 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M2 6C20 2 35 10 55 6C75 2 95 10 115 6C135 2 150 8 158 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CeylonCrest({ className = "w-16 h-5 text-[#B79B63]" }: SvgProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <line x1="2" y1="8" x2="48" y2="8" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
      <circle cx="60" cy="8" r="2.5" fill="currentColor" />
      <circle cx="60" cy="8" r="5.5" stroke="currentColor" strokeWidth="0.8" strokeDasharray="1 1" />
      <line x1="72" y1="8" x2="118" y2="8" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
    </svg>
  );
}
