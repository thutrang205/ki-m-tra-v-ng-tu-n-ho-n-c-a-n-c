import React from 'react';
import { OptionIconType } from '../data/quizData';

interface OptionIconProps {
  type: OptionIconType;
  className?: string;
}

export const OptionIcon: React.FC<OptionIconProps> = ({ type, className = 'w-7 h-7' }) => {
  switch (type) {
    case 'sun':
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="iconSun" cx="40%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="55%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#f59e0b" />
            </radialGradient>
          </defs>
          <g stroke="#f59e0b" strokeWidth="2.4" strokeLinecap="round">
            <line x1="18" y1="2" x2="18" y2="6" />
            <line x1="18" y1="30" x2="18" y2="34" />
            <line x1="2" y1="18" x2="6" y2="18" />
            <line x1="30" y1="18" x2="34" y2="18" />
            <line x1="6.7" y1="6.7" x2="9.6" y2="9.6" />
            <line x1="26.4" y1="26.4" x2="29.3" y2="29.3" />
            <line x1="29.3" y1="6.7" x2="26.4" y2="9.6" />
            <line x1="9.6" y1="26.4" x2="6.7" y2="29.3" />
          </g>
          <circle cx="18" cy="18" r="9.5" fill="url(#iconSun)" stroke="#d97706" strokeWidth="1.2" />
        </svg>
      );

    case 'snowflake':
    case 'freeze':
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <g stroke="#0284c7" strokeWidth="2.6" strokeLinecap="round" fill="none">
            <line x1="18" y1="4" x2="18" y2="32" />
            <line x1="5.8" y1="11" x2="30.2" y2="25" />
            <line x1="30.2" y1="11" x2="5.8" y2="25" />
            <path d="M14 7 L18 11 L22 7" />
            <path d="M14 29 L18 25 L22 29" />
            <path d="M7 15 L11 14 L9 10" />
            <path d="M29 21 L25 22 L27 26" />
            <path d="M27 10 L25 14 L29 15" />
            <path d="M9 26 L11 22 L7 21" />
          </g>
          <circle cx="18" cy="18" r="3" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
        </svg>
      );

    case 'sun-off':
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <circle cx="18" cy="18" r="8.5" fill="#fde047" stroke="#f59e0b" strokeWidth="1.5" />
          <g stroke="#fbbf24" strokeWidth="2" strokeLinecap="round">
            <line x1="18" y1="4" x2="18" y2="7" />
            <line x1="18" y1="29" x2="18" y2="32" />
            <line x1="4" y1="18" x2="7" y2="18" />
            <line x1="29" y1="18" x2="32" y2="18" />
          </g>
          <line x1="6" y1="6" x2="30" y2="30" stroke="#ef4444" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'cold-glass':
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <path d="M10 8 L26 8 L24 31 L12 31 Z" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" strokeLinejoin="round" />
          <path d="M11.5 16 L24.5 16 L23.5 29.5 L12.5 29.5 Z" fill="#38bdf8" />
          <circle cx="8" cy="20" r="2" fill="#0ea5e9" />
          <circle cx="28" cy="24" r="2" fill="#0ea5e9" />
          <circle cx="9" cy="26" r="1.5" fill="#0ea5e9" />
        </svg>
      );

    case 'puddle-sun':
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <circle cx="25" cy="9" r="5" fill="#fbbf24" />
          <ellipse cx="16" cy="28" rx="12" ry="4.5" fill="#38bdf8" stroke="#0284c7" strokeWidth="1.5" />
          <path d="M11 22 Q13 18 11 14" stroke="#0ea5e9" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M18 21 Q20 17 18 13" stroke="#0ea5e9" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'ice':
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <rect x="7" y="9" width="22" height="20" rx="5" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="2.2" />
          <path d="M11 14 L18 14 L13 22" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'droplets':
    case 'heavy-drops':
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <path d="M12 7 C12 7, 6 15, 6 19 A6 6 0 0 0 18 19 C18 15, 12 7, 12 7 Z" fill="#38bdf8" stroke="#0284c7" strokeWidth="1.5" />
          <path d="M24 14 C24 14, 18 22, 18 26 A6 6 0 0 0 30 26 C30 22, 24 14, 24 14 Z" fill="#0ea5e9" stroke="#0369a1" strokeWidth="1.5" />
        </svg>
      );

    case 'cloud-drops':
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <path d="M9 24 H27 A6 6 0 0 0 27 12 A8 8 0 0 0 12 10 A6 6 0 0 0 9 24 Z" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
          <circle cx="15" cy="18" r="2" fill="#0284c7" />
          <circle cx="21" cy="17" r="2" fill="#0284c7" />
          <circle cx="18" cy="21" r="1.8" fill="#0284c7" />
        </svg>
      );

    case 'factory':
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <path d="M5 31 V17 L13 22 V17 L21 22 V14 H29 V31 Z" fill="#94a3b8" stroke="#475569" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="25" cy="9" r="3" fill="#cbd5e1" />
          <circle cx="29" cy="6" r="2.2" fill="#e2e8f0" />
        </svg>
      );

    case 'dust':
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <circle cx="11" cy="14" r="3" fill="#a8a29e" />
          <circle cx="22" cy="11" r="2.5" fill="#78716c" />
          <circle cx="18" cy="22" r="3.5" fill="#a8a29e" />
          <circle cx="27" cy="21" r="2" fill="#78716c" />
          <circle cx="10" cy="25" r="2" fill="#d6d3d1" />
        </svg>
      );

    case 'vanish':
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <circle cx="18" cy="18" r="11" fill="none" stroke="#94a3b8" strokeWidth="2.4" strokeDasharray="4 4" />
          <path d="M13 13 L23 23 M23 13 L13 23" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case 'check':
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <circle cx="18" cy="18" r="13" fill="#10b981" />
          <path d="M11.5 18.5 L16 23 L25 13.5" fill="none" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'cross':
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <circle cx="18" cy="18" r="13" fill="#f43f5e" />
          <path d="M13 13 L23 23 M23 13 L13 23" fill="none" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      );

    case 'sun-pull':
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <circle cx="18" cy="11" r="6" fill="#fbbf24" />
          <path d="M18 29 V20 M14 23 L18 19 L22 23" fill="none" stroke="#f97316" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'cloud-fade':
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <path d="M9 24 H27 A6 6 0 0 0 27 12 A8 8 0 0 0 12 10 A6 6 0 0 0 9 24 Z" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" strokeDasharray="3 2" />
        </svg>
      );

    case 'river':
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <path d="M5 10 L14 6 L22 12 L31 8 V28 H5 Z" fill="#86efac" />
          <path d="M18 10 C14 16, 23 21, 15 28 H25 C30 22, 20 16, 23 10 Z" fill="#0ea5e9" />
        </svg>
      );

    case 'roof':
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <path d="M5 18 L18 7 L31 18 Z" fill="#f97316" stroke="#c2410c" strokeWidth="1.8" strokeLinejoin="round" />
          <rect x="9" y="18" width="18" height="12" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
        </svg>
      );

    case 'vapor':
    default:
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <path d="M11 28 Q15 21 11 15 Q8 10 12 6" fill="none" stroke="#0ea5e9" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M19 28 Q23 21 19 15 Q16 10 20 6" fill="none" stroke="#38bdf8" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M27 28 Q31 21 27 15 Q24 10 28 6" fill="none" stroke="#0284c7" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
  }
};
