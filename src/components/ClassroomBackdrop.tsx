import React from 'react';

export const ClassroomBackdrop: React.FC = () => {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Base sunlit classroom sky/wall gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(135deg, #dff1ff 0%, #c5e2fa 38%, #d7ecfb 68%, #bce0fd 100%)',
        }}
      />

      {/* SVG Classroom Environment */}
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="wallGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e8f5ff" />
            <stop offset="55%" stopColor="#cde7fd" />
            <stop offset="100%" stopColor="#b2d9fb" />
          </linearGradient>
          <linearGradient id="sunBeam" x1="0" y1="0" x2="1" y2="0.8">
            <stop offset="0%" stopColor="#fffbeb" stopOpacity="0.58" />
            <stop offset="60%" stopColor="#fef3c7" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="woodShelf" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e6a96b" />
            <stop offset="100%" stopColor="#bd7c40" />
          </linearGradient>
          <linearGradient id="deskTop" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f4c78d" />
            <stop offset="55%" stopColor="#e1a463" />
            <stop offset="100%" stopColor="#c58141" />
          </linearGradient>
          <radialGradient id="globeGrad" cx="38%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#7dd3fc" />
            <stop offset="60%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#0369a1" />
          </radialGradient>
          <filter id="softBlur" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="2.5" />
          </filter>
          <filter id="bokehBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>

        {/* Classroom Wall */}
        <rect width="1600" height="900" fill="url(#wallGrad)" />

        {/* Subtle wall wainscoting */}
        <rect x="0" y="540" width="1600" height="220" fill="#b7daf7" opacity="0.55" />
        <rect x="0" y="535" width="1600" height="10" fill="#9bc9f2" opacity="0.6" />

        {/* Left Sunlit Window */}
        <g opacity="0.92">
          <rect x="-10" y="65" width="250" height="410" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="8" />
          <rect x="8" y="82" width="102" height="175" rx="6" fill="#bae6fd" />
          <rect x="122" y="82" width="102" height="175" rx="6" fill="#bae6fd" />
          <rect x="8" y="272" width="102" height="182" rx="6" fill="#d9f99d" opacity="0.7" />
          <rect x="122" y="272" width="102" height="182" rx="6" fill="#d9f99d" opacity="0.7" />
          {/* Clouds outside */}
          <ellipse cx="62" cy="140" rx="34" ry="16" fill="#ffffff" opacity="0.9" />
          <ellipse cx="165" cy="160" rx="40" ry="18" fill="#ffffff" opacity="0.85" />
        </g>

        {/* Sunbeam casting across classroom */}
        <polygon points="0,70 240,70 840,760 0,760" fill="url(#sunBeam)" />

        {/* Desk near left window with Globe & Potted Plant */}
        <g filter="url(#softBlur)" opacity="0.9">
          <rect x="0" y="510" width="240" height="22" rx="6" fill="#d69153" />
          {/* Globe */}
          <path d="M52 480 L76 480 M64 468 L64 480" stroke="#92400e" strokeWidth="5" strokeLinecap="round" />
          <circle cx="64" cy="422" r="46" fill="url(#globeGrad)" />
          <path d="M40 404 Q60 392 75 410 Q85 426 65 442 Q46 435 40 404 Z" fill="#4ade80" opacity="0.85" />
          <path d="M82 414 Q98 418 96 436 Q84 446 76 432 Z" fill="#4ade80" opacity="0.8" />
          {/* Small plant */}
          <rect x="126" y="472" width="44" height="38" rx="6" fill="#f97316" />
          <ellipse cx="148" cy="460" rx="28" ry="18" fill="#22c55e" />
          <ellipse cx="136" cy="450" rx="18" ry="14" fill="#4ade80" />
          <ellipse cx="160" cy="448" rx="18" ry="14" fill="#16a34a" />
        </g>

        {/* Center-Left Blurred Wooden Bookshelf & Science Flasks */}
        <g filter="url(#softBlur)" opacity="0.88">
          <rect x="520" y="135" width="265" height="465" rx="10" fill="#c68649" />
          <rect x="536" y="155" width="233" height="125" rx="6" fill="#a56831" />
          <rect x="536" y="298" width="233" height="125" rx="6" fill="#a56831" />
          <rect x="536" y="441" width="233" height="125" rx="6" fill="#a56831" />
          {/* Shelf 1: Books */}
          <rect x="550" y="185" width="22" height="92" rx="3" fill="#38bdf8" />
          <rect x="576" y="195" width="24" height="82" rx="3" fill="#fbbf24" />
          <rect x="604" y="178" width="20" height="99" rx="3" fill="#f87171" />
          <rect x="628" y="190" width="26" height="87" rx="3" fill="#34d399" />
          <rect x="665" y="196" width="22" height="81" rx="3" fill="#a78bfa" transform="rotate(-8 665 277)" />
          {/* Shelf 2: Science Flasks */}
          <path d="M565 368 L585 368 L595 415 L555 415 Z" fill="#38bdf8" opacity="0.85" />
          <rect x="570" y="346" width="10" height="24" fill="#e0f2fe" opacity="0.8" />
          <circle cx="645" cy="395" r="24" fill="#4ade80" opacity="0.8" />
          <rect x="639" y="352" width="12" height="24" fill="#dcfce7" opacity="0.85" />
          <rect x="700" y="362" width="32" height="54" rx="5" fill="#7dd3fc" opacity="0.75" />
          {/* Shelf 3: Beakers */}
          <rect x="560" y="505" width="42" height="52" rx="6" fill="#93c5fd" opacity="0.8" />
          <rect x="625" y="510" width="38" height="47" rx="6" fill="#fde047" opacity="0.8" />
          <path d="M695 495 L725 495 L736 557 L684 557 Z" fill="#67e8f9" opacity="0.8" />
        </g>

        {/* Potted Plant near center floor */}
        <g filter="url(#softBlur)" opacity="0.9">
          <ellipse cx="475" cy="480" rx="52" ry="38" fill="#16a34a" />
          <ellipse cx="445" cy="495" rx="44" ry="28" fill="#22c55e" />
          <ellipse cx="505" cy="492" rx="42" ry="26" fill="#4ade80" />
          <rect x="445" y="545" width="60" height="65" rx="8" fill="#ea580c" />
        </g>

        {/* Right Wall: Framed Water Cycle Poster & Bookshelf */}
        <g filter="url(#softBlur)" opacity="0.9">
          {/* Poster */}
          <rect x="1420" y="160" width="160" height="225" rx="10" fill="#ffffff" stroke="#60a5fa" strokeWidth="6" />
          <rect x="1434" y="176" width="132" height="192" rx="6" fill="#e0f2fe" />
          <circle cx="1465" cy="208" r="18" fill="#fbbf24" />
          <ellipse cx="1520" cy="215" rx="28" ry="14" fill="#ffffff" />
          <polygon points="1450,315 1500,255 1550,315" fill="#64748b" />
          <path d="M1434 328 Q1495 316 1566 340 L1566 368 L1434 368 Z" fill="#38bdf8" />

          {/* Lower right shelf */}
          <rect x="1430" y="470" width="170" height="190" rx="8" fill="url(#woodShelf)" />
          <rect x="1448" y="492" width="18" height="68" rx="3" fill="#60a5fa" />
          <rect x="1470" y="498" width="20" height="62" rx="3" fill="#f472b6" />
          <rect x="1494" y="490" width="20" height="70" rx="3" fill="#fbbf24" />
          <rect x="1518" y="496" width="22" height="64" rx="3" fill="#34d399" />

          {/* Top-right shelf plant */}
          <rect x="1465" y="90" width="44" height="32" rx="5" fill="#22c55e" />
          <ellipse cx="1487" cy="78" rx="32" ry="18" fill="#16a34a" />
        </g>

        {/* Foreground Wooden Classroom Table */}
        <path d="M0 715 Q800 690 1600 715 L1600 900 L0 900 Z" fill="url(#deskTop)" />
        <path d="M0 715 Q800 690 1600 715" stroke="#fde68a" strokeWidth="4" fill="none" opacity="0.65" />

        {/* Subtle round blue coaster/mat on foreground table */}
        <ellipse cx="660" cy="825" rx="185" ry="44" fill="#38bdf8" opacity="0.32" />
        <ellipse cx="660" cy="825" rx="145" ry="30" fill="#0284c7" opacity="0.22" />

        {/* Soft blurred foreground leaf bokeh matching reference image */}
        <g filter="url(#bokehBlur)" opacity="0.72">
          <ellipse cx="35" cy="885" rx="75" ry="36" fill="#22c55e" transform="rotate(-18 35 885)" />
          <ellipse cx="145" cy="895" rx="65" ry="30" fill="#4ade80" transform="rotate(14 145 895)" />
          <ellipse cx="1495" cy="885" rx="85" ry="36" fill="#22c55e" transform="rotate(16 1495 885)" />
          <ellipse cx="1370" cy="898" rx="60" ry="26" fill="#4ade80" transform="rotate(-12 1370 898)" />
        </g>
      </svg>
    </div>
  );
};
