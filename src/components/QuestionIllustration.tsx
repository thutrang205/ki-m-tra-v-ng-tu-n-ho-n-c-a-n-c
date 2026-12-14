import React, { useState } from 'react';
import q1EvaporationImg from '../assets/images/scene_evaporation_q1_1797275764392.jpg';
import q4CloudImg from '../assets/images/scene_cloud_condensation_q4_1797275763114.jpg';
import { Droplets } from 'lucide-react';

interface QuestionIllustrationProps {
  questionId: number;
  className?: string;
}

export const QuestionIllustration: React.FC<QuestionIllustrationProps> = ({
  questionId,
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  // Q1 (16:9 landscape raster) and Q4 (1:1 square raster)
  if (questionId === 1 || questionId === 4) {
    const src = questionId === 1 ? q1EvaporationImg : q4CloudImg;
    const alt =
      questionId === 1
        ? 'Hình minh họa nước bay hơi từ hồ dưới ánh nắng Mặt Trời'
        : 'Hình minh họa các giọt nước nhỏ ngưng tụ tạo thành đám mây';

    return (
      <div
        className={`flex w-full items-center justify-center overflow-hidden rounded-2xl border-2 border-sky-200 bg-sky-50/90 p-1.5 shadow-inner ${className}`}
      >
        {!imgFailed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="block max-h-full max-w-full h-full w-full object-contain object-center rounded-xl"
          />
        ) : (
          <div className="flex flex-col items-center justify-center gap-1 text-sky-700">
            <Droplets className="h-8 w-8" />
            <span className="text-xs font-bold">{alt}</span>
          </div>
        )}
      </div>
    );
  }

  // Natural viewBox per question so no SVG scene is stretched or cropped (xMidYMid meet)
  const getViewBox = () => {
    if (questionId === 6) return '0 0 360 250'; // 4:3 style diagram
    if (questionId === 2) return '0 0 560 185'; // Wide 3-panel comparison
    if (questionId === 8) return '0 0 560 165'; // Compact 4-card overview
    if (questionId === 9) return '0 0 460 175'; // Cycle overview
    return '0 0 520 190';
  };

  return (
    <div
      className={`flex w-full items-center justify-center overflow-hidden rounded-2xl border-2 border-sky-200 bg-sky-50/90 p-1 shadow-inner ${className}`}
    >
      <svg
        viewBox={getViewBox()}
        preserveAspectRatio="xMidYMid meet"
        className="block h-full w-full max-h-full max-w-full rounded-xl"
        role="img"
        aria-label={`Hình minh họa khoa học câu ${questionId}`}
      >
        <defs>
          <linearGradient id="skyDay" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="65%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#e0f2fe" />
          </linearGradient>
          <linearGradient id="skyRain" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#64748b" />
            <stop offset="60%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#cbd5e1" />
          </linearGradient>
          <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="1" />
            <stop offset="45%" stopColor="#fde047" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="lakeGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
        </defs>

        {/* Q2: Three Real-World Phenomena Comparison */}
        {questionId === 2 && (
          <g>
            <rect width="560" height="185" rx="12" fill="#e0f2fe" />
            <g transform="translate(18, 12)">
              <rect width="164" height="160" rx="14" fill="#f8fafc" stroke="#93c5fd" strokeWidth="2" />
              <path d="M58 44 L106 44 L100 118 L64 118 Z" fill="#bae6fd" stroke="#0284c7" strokeWidth="2.5" />
              <path d="M62 72 L102 72 L98 114 L66 114 Z" fill="#38bdf8" />
              <rect x="68" y="52" width="14" height="14" rx="3" fill="#ffffff" opacity="0.85" />
              <rect x="84" y="58" width="12" height="12" rx="3" fill="#ffffff" opacity="0.8" />
              <circle cx="52" cy="82" r="3" fill="#0ea5e9" />
              <circle cx="111" cy="94" r="3" fill="#0ea5e9" />
              <circle cx="54" cy="103" r="2.5" fill="#0ea5e9" />
              <text x="82" y="144" textAnchor="middle" fill="#0f294a" fontSize="13" fontWeight="700">Cốc nước lạnh</text>
            </g>
            <g transform="translate(198, 12)">
              <rect width="164" height="160" rx="14" fill="#fefce8" stroke="#fcd34d" strokeWidth="2" />
              <circle cx="128" cy="34" r="18" fill="#fbbf24" />
              <rect x="14" y="100" width="136" height="28" rx="6" fill="#e2e8f0" />
              <ellipse cx="82" cy="114" rx="46" ry="10" fill="#38bdf8" stroke="#0284c7" strokeWidth="1.5" />
              <ellipse cx="82" cy="114" rx="30" ry="6" fill="none" stroke="#bae6fd" strokeWidth="1.5" strokeDasharray="4 3" />
              <path d="M64 94 Q68 78 64 62" stroke="#0ea5e9" strokeWidth="3" fill="none" strokeLinecap="round" className="animate-vapor-rise" />
              <path d="M84 92 Q88 76 84 60" stroke="#0ea5e9" strokeWidth="3" fill="none" strokeLinecap="round" className="animate-vapor-rise" style={{ animationDelay: '0.4s' }} />
              <path d="M102 94 Q106 78 102 62" stroke="#0ea5e9" strokeWidth="3" fill="none" strokeLinecap="round" className="animate-vapor-rise" style={{ animationDelay: '0.8s' }} />
              <text x="82" y="144" textAnchor="middle" fill="#0f294a" fontSize="13" fontWeight="700">Vũng nước dưới nắng</text>
            </g>
            <g transform="translate(378, 12)">
              <rect width="164" height="160" rx="14" fill="#f0f9ff" stroke="#93c5fd" strokeWidth="2" />
              <rect x="52" y="52" width="38" height="38" rx="8" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
              <rect x="76" y="70" width="38" height="38" rx="8" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="2" />
              <path d="M58 62 L72 62" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
              <path d="M84 80 L98 80" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
              <text x="82" y="144" textAnchor="middle" fill="#0f294a" fontSize="13" fontWeight="700">Nước đóng đá</text>
            </g>
          </g>
        )}

        {/* Q3: Vapor Rising into Cold High-Altitude Air */}
        {questionId === 3 && (
          <g>
            <rect width="520" height="190" rx="12" fill="url(#skyDay)" />
            <rect width="520" height="72" fill="#93c5fd" opacity="0.45" />
            <text x="415" y="34" textAnchor="middle" fill="#0369a1" fontSize="13" fontWeight="800">Không khí lạnh trên cao</text>
            <polygon points="0,190 115,92 235,190" fill="#64748b" />
            <polygon points="89,113 115,92 141,113" fill="#ffffff" />
            <rect x="0" y="156" width="520" height="34" fill="url(#lakeGrad)" />
            {[255, 325, 395].map((xPos, i) => (
              <g key={xPos} className="animate-vapor-rise" style={{ animationDelay: `${i * 0.4}s` }}>
                <path d={`M${xPos} 152 Q${xPos - 10} 122 ${xPos} 92`} stroke="#ffffff" strokeWidth="4" fill="none" strokeLinecap="round" strokeDasharray="6 4" />
                <polygon points={`${xPos - 6},94 ${xPos},80 ${xPos + 6},94`} fill="#ffffff" />
              </g>
            ))}
            <g className="animate-cloud-drift">
              <ellipse cx="325" cy="54" rx="92" ry="26" fill="#ffffff" opacity="0.9" />
              <circle cx="285" cy="54" r="4" fill="#38bdf8" />
              <circle cx="310" cy="48" r="5" fill="#0ea5e9" />
              <circle cx="335" cy="58" r="4.5" fill="#38bdf8" />
              <circle cx="362" cy="50" r="4" fill="#0ea5e9" />
              <circle cx="375" cy="60" r="3.5" fill="#38bdf8" />
            </g>
          </g>
        )}

        {/* Q5: Rain Falling from Atmosphere to Ground */}
        {questionId === 5 && (
          <g>
            <rect width="520" height="190" rx="12" fill="url(#skyRain)" />
            <text x="72" y="34" fill="#ffffff" fontSize="13" fontWeight="800">Khí quyển</text>
            <g className="animate-cloud-drift">
              <path d="M115 78 H395 A28 28 0 0 0 395 26 A42 42 0 0 0 315 16 A46 46 0 0 0 225 22 A32 32 0 0 0 115 78 Z" fill="#cbd5e1" stroke="#64748b" strokeWidth="2.5" />
            </g>
            {[155, 205, 255, 305, 355, 390].map((x, idx) => (
              <g key={x} className="animate-rain-fall" style={{ animationDelay: `${idx * 0.22}s` }}>
                <path
                  d={`M${x} 84 C${x} 84, ${x - 6} 94, ${x - 6} 98 A6 6 0 0 0 ${x + 6} 98 C${x + 6} 94, ${x} 84, ${x} 84 Z`}
                  fill="#38bdf8"
                />
              </g>
            ))}
            <path d="M0 148 Q260 134 520 148 L520 190 L0 190 Z" fill="#22c55e" />
            <text x="455" y="174" fill="#ffffff" fontSize="13" fontWeight="800">Mặt đất</text>
          </g>
        )}

        {/* Q6: 4:3 Ratio — Droplets Merging and Growing Heavy inside Cloud */}
        {questionId === 6 && (
          <g>
            <rect width="360" height="250" rx="14" fill="url(#skyRain)" />
            <path d="M34 114 H326 A34 34 0 0 0 326 42 A46 46 0 0 0 245 28 A52 52 0 0 0 142 36 A38 38 0 0 0 34 114 Z" fill="#f1f5f9" stroke="#64748b" strokeWidth="2.5" />
            <circle cx="80" cy="78" r="7" fill="#7dd3fc" />
            <circle cx="102" cy="68" r="8" fill="#38bdf8" />
            <path d="M122 76 H152" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" />
            <polygon points="150,70 160,76 150,82" fill="#0284c7" />
            <path d="M188 54 C188 54, 174 73, 174 82 A14 14 0 0 0 202 82 C202 73, 188 54, 188 54 Z" fill="#0ea5e9" />
            <path d="M214 76 H244" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" />
            <polygon points="242,70 252,76 242,82" fill="#0284c7" />
            <g className="animate-rain-fall">
              <path d="M282 72 C282 72, 260 104, 260 118 A22 22 0 0 0 304 118 C304 104, 282 72, 282 72 Z" fill="#0284c7" stroke="#ffffff" strokeWidth="2.5" />
              <path d="M282 148 V178 M273 169 L282 180 L291 169" stroke="#38bdf8" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <rect x="0" y="218" width="360" height="32" fill="#22c55e" />
          </g>
        )}

        {/* Q7: Rainwater Flowing to River, Lake, Ocean & Soaking into Soil */}
        {questionId === 7 && (
          <g>
            <rect width="520" height="190" rx="12" fill="url(#skyDay)" />
            <ellipse cx="140" cy="34" rx="72" ry="20" fill="#cbd5e1" />
            {[100, 140, 180].map((x, idx) => (
              <line key={x} x1={x} y1="54" x2={x - 6} y2="74" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" className="animate-rain-fall" style={{ animationDelay: `${idx * 0.3}s` }} />
            ))}
            <polygon points="0,160 108,68 240,160" fill="#4ade80" />
            <rect x="0" y="156" width="520" height="34" fill="#92400e" />
            <rect x="0" y="148" width="300" height="14" fill="#22c55e" />
            <path d="M118 82 Q168 124 265 148 L520 148 L520 190 L280 190 Q235 162 118 82 Z" fill="url(#lakeGrad)" />
            <path d="M142 96 L202 132" stroke="#ffffff" strokeWidth="3" strokeDasharray="5 3" strokeLinecap="round" />
            <path d="M88 154 L88 180 M82 174 L88 182 L94 174" stroke="#38bdf8" strokeWidth="3" fill="none" strokeLinecap="round" />
            <text x="88" y="140" textAnchor="middle" fill="#0f294a" fontSize="11" fontWeight="800">Thấm xuống đất</text>
            <text x="405" y="172" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">Sông, hồ &amp; biển cả</text>
          </g>
        )}

        {/* Q8: Compact 4-Phenomena Visual Key */}
        {questionId === 8 && (
          <g>
            <rect width="560" height="165" rx="12" fill="#eff6ff" />
            {[
              { x: 18, title: 'Bay hơi', color: '#fef3c7', stroke: '#f59e0b' },
              { x: 152, title: 'Ngưng tụ', color: '#e0f2fe', stroke: '#0284c7' },
              { x: 286, title: 'Mưa', color: '#e0e7ff', stroke: '#4f46e5' },
              { x: 420, title: 'Dòng chảy', color: '#dcfce7', stroke: '#10b981' },
            ].map((card) => (
              <g key={card.title} transform={`translate(${card.x}, 14)`}>
                <rect width="122" height="136" rx="14" fill={card.color} stroke={card.stroke} strokeWidth="2.5" />
                <text x="61" y="118" textAnchor="middle" fill="#0f294a" fontSize="14" fontWeight="800">{card.title}</text>
              </g>
            ))}
            <circle cx="79" cy="58" r="18" fill="#fbbf24" />
            <path d="M68 94 Q72 78 68 64 M90 94 Q94 78 90 64" stroke="#0284c7" strokeWidth="3" fill="none" strokeLinecap="round" />
            <ellipse cx="213" cy="62" rx="34" ry="18" fill="#ffffff" stroke="#0284c7" strokeWidth="2" />
            <circle cx="203" cy="62" r="4" fill="#38bdf8" />
            <circle cx="222" cy="60" r="4" fill="#0ea5e9" />
            <ellipse cx="347" cy="52" rx="34" ry="16" fill="#94a3b8" />
            <line x1="335" y1="74" x2="331" y2="90" stroke="#2563eb" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="355" y1="74" x2="351" y2="90" stroke="#2563eb" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M442 86 Q480 52 520 86" fill="none" stroke="#0ea5e9" strokeWidth="10" strokeLinecap="round" />
          </g>
        )}

        {/* Q9: Full Water Cycle Diagram Overview */}
        {questionId === 9 && (
          <g>
            <rect width="460" height="175" rx="12" fill="url(#skyDay)" />
            <circle cx="62" cy="42" r="20" fill="#fbbf24" />
            <polygon points="275,136 355,60 440,136" fill="#64748b" />
            <polygon points="332,81 355,60 378,81" fill="#ffffff" />
            <rect x="0" y="136" width="460" height="39" fill="url(#lakeGrad)" />
            <path d="M105 122 Q105 64 170 52" fill="none" stroke="#ffffff" strokeWidth="4" strokeDasharray="7 5" strokeLinecap="round" />
            <ellipse cx="235" cy="48" rx="60" ry="20" fill="#ffffff" stroke="#bae6fd" strokeWidth="2" />
            <path d="M298 58 Q345 68 352 104" fill="none" stroke="#1d4ed8" strokeWidth="4" strokeDasharray="7 5" strokeLinecap="round" />
            <path d="M332 132 Q272 150 185 150" fill="none" stroke="#e0f2fe" strokeWidth="4" strokeDasharray="7 5" strokeLinecap="round" />
            <text x="122" y="90" fill="#0f294a" fontSize="13" fontWeight="800">1</text>
            <text x="235" y="53" textAnchor="middle" fill="#0369a1" fontSize="13" fontWeight="800">2</text>
            <text x="348" y="96" fill="#1e3a8a" fontSize="13" fontWeight="800">3</text>
            <text x="260" y="162" fill="#ffffff" fontSize="13" fontWeight="800">4</text>
          </g>
        )}

        {/* Q10: Schoolyard Puddle Shrinking on Sunny Days */}
        {questionId === 10 && (
          <g>
            <rect width="520" height="190" rx="12" fill="url(#skyDay)" />
            <circle cx="445" cy="44" r="46" fill="url(#sunGlow)" />
            <circle cx="445" cy="44" r="22" fill="#fde047" />
            <rect x="0" y="118" width="520" height="72" fill="#cbd5e1" />
            <rect x="26" y="56" width="128" height="66" rx="4" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
            <polygon points="16,58 90,26 164,58" fill="#ef4444" />
            <rect x="42" y="76" width="24" height="22" fill="#93c5fd" />
            <rect x="78" y="76" width="24" height="46" fill="#b45309" />
            <rect x="114" y="76" width="24" height="22" fill="#93c5fd" />
            <ellipse cx="305" cy="158" rx="112" ry="20" fill="none" stroke="#64748b" strokeWidth="2" strokeDasharray="6 4" />
            <ellipse cx="305" cy="158" rx="68" ry="12" fill="#38bdf8" stroke="#0284c7" strokeWidth="2" />
            {[275, 305, 335].map((xPos, idx) => (
              <path
                key={xPos}
                d={`M${xPos} 142 Q${xPos - 7} 120 ${xPos} 96`}
                stroke="#ffffff"
                strokeWidth="3.5"
                fill="none"
                strokeLinecap="round"
                className="animate-vapor-rise"
                style={{ animationDelay: `${idx * 0.4}s` }}
              />
            ))}
          </g>
        )}
      </svg>
    </div>
  );
};
