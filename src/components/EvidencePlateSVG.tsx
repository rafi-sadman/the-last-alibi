import React from 'react';
import { EvidenceItem } from '../types/game';

interface EvidencePlateSVGProps {
  plateType: EvidenceItem['plateType'];
  title: string;
}

export const EvidencePlateSVG: React.FC<EvidencePlateSVGProps> = ({ plateType, title }) => {
  const renderGraphic = () => {
    switch (plateType) {
      case 'clock_face':
        return (
          <g>
            <circle cx="80" cy="52" r="32" fill="#18191e" stroke="#c49a52" strokeWidth="2" />
            <circle cx="80" cy="52" r="27" fill="#e8decb" />
            {/* Hour hand near 9, minute hand at 42 */}
            <line x1="80" y1="52" x2="62" y2="56" stroke="#1b1815" strokeWidth="3" strokeLinecap="round" />
            <line x1="80" y1="52" x2="64" y2="38" stroke="#8b2635" strokeWidth="2" strokeLinecap="round" />
            {/* Crack lines */}
            <path d="M58 34 L77 50 L98 42 M77 50 L84 76" stroke="#453f38" strokeWidth="1.2" fill="none" />
            <text x="80" y="96" textAnchor="middle" fill="#c49a52" fontSize="9" fontFamily="monospace">
              STOPPED 21:42
            </text>
          </g>
        );
      case 'safe_log':
        return (
          <g>
            <rect x="20" y="16" width="120" height="74" rx="4" fill="#13161b" stroke="#464d5b" strokeWidth="1.5" />
            <text x="28" y="34" fill="#8b95a5" fontSize="8" fontFamily="monospace">CHUBB EEPROM LOG</text>
            <text x="28" y="50" fill="#a8b2c1" fontSize="8.5" fontFamily="monospace">20:12 OPEN [MASTER]</text>
            <rect x="25" y="57" width="110" height="16" fill="#8b2635" fillOpacity="0.32" />
            <text x="28" y="68" fill="#f2d6b3" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
              22:01 OPEN [AB PIN]
            </text>
            <text x="28" y="84" fill="#7c8596" fontSize="7.5" fontFamily="monospace">SLOT: HALE_COMP EMPTY</text>
          </g>
        );
      case 'hvac_log':
        return (
          <g>
            <rect x="18" y="16" width="124" height="74" rx="4" fill="#13161b" stroke="#464d5b" strokeWidth="1.5" />
            <polyline
              points="26,34 62,34 72,72 114,72 122,36 136,36"
              fill="none"
              stroke="#c49a52"
              strokeWidth="2.2"
            />
            <circle cx="72" cy="72" r="3.5" fill="#8b2635" />
            <text x="26" y="27" fill="#9ca3af" fontSize="8" fontFamily="monospace">STUDY HVAC °C</text>
            <text x="72" y="85" textAnchor="middle" fill="#e5b8b8" fontSize="8" fontFamily="monospace">
              22:15 → 11.0°C
            </text>
          </g>
        );
      case 'charred_paper':
        return (
          <g>
            <path
              d="M36 20 L118 24 L110 48 L124 62 L92 84 L42 78 L30 46 Z"
              fill="#e4d6bd"
              stroke="#4a3828"
              strokeWidth="2"
            />
            <path d="M98 23 C94 42, 114 48, 122 62 L92 84 L74 78 C88 64, 86 40, 98 23 Z" fill="#201b18" opacity="0.82" />
            <text x="42" y="44" fill="#2c241d" fontSize="8" fontFamily="monospace" fontWeight="bold">HALE, V.</text>
            <text x="42" y="57" fill="#6b1d28" fontSize="7.5" fontFamily="monospace">CLEARANCE #402</text>
            <text x="42" y="69" fill="#473e36" fontSize="7" fontFamily="monospace">FOUNDRY COMP.</text>
          </g>
        );
      case 'sash_window':
        return (
          <g>
            <rect x="34" y="14" width="92" height="78" fill="#10151d" stroke="#7d725f" strokeWidth="2" />
            <line x1="34" y1="53" x2="126" y2="53" stroke="#c49a52" strokeWidth="3" />
            <line x1="80" y1="14" x2="80" y2="92" stroke="#474d59" strokeWidth="1.5" />
            <polygon points="80,46 92,52 80,58" fill="#8b2635" />
            <text x="80" y="102" textAnchor="middle" fill="#c49a52" fontSize="8" fontFamily="monospace">
              AUTO SPRING-LATCH
            </text>
          </g>
        );
      case 'autopsy_diagram':
        return (
          <g>
            <path d="M40 34 Q80 26 120 38 L120 72 Q80 62 40 72 Z" fill="#261a1d" stroke="#7d4a52" strokeWidth="1.5" />
            <ellipse cx="80" cy="52" rx="22" ry="11" fill="#5e232c" opacity="0.65" />
            <circle cx="72" cy="50" r="3" fill="#c49a52" />
            <circle cx="88" cy="53" r="3" fill="#ff6b7a" />
            <text x="58" y="88" fill="#c49a52" fontSize="7.5" fontFamily="monospace">4PM (21G)</text>
            <text x="108" y="88" fill="#ff9ea8" fontSize="7.5" fontFamily="monospace">PERI (30G)</text>
          </g>
        );
      case 'mass_spec':
      case 'toxicology_chart':
        return (
          <g>
            <rect x="18" y="16" width="124" height="72" fill="#111419" stroke="#394150" strokeWidth="1.2" />
            <line x1="26" y1="78" x2="136" y2="78" stroke="#525b6d" strokeWidth="1" />
            <path
              d="M28 77 L46 77 L50 48 L54 77 L74 77 L80 24 L86 77 L106 77 L110 56 L114 77 L132 77"
              fill="none"
              stroke={plateType === 'mass_spec' ? '#d96b78' : '#c49a52'}
              strokeWidth="2"
            />
            <text x="80" y="98" textAnchor="middle" fill="#d1c7b8" fontSize="8" fontFamily="monospace">
              {plateType === 'mass_spec' ? 'SUCCINYLCHOLINE PEAK' : 'LORAZEPAM 0.08 mg/L'}
            </text>
          </g>
        );
      case 'glass_ampoule':
        return (
          <g>
            <path d="M44 56 L92 42 L100 48 L96 58 L48 70 Z" fill="#a8c7d1" fillOpacity="0.25" stroke="#a8c7d1" strokeWidth="1.5" />
            <path d="M108 38 L122 33 L125 41 L111 46 Z" fill="#a8c7d1" fillOpacity="0.3" stroke="#a8c7d1" strokeWidth="1.5" />
            <line x1="101" y1="36" x2="107" y2="54" stroke="#8b2635" strokeWidth="1.5" strokeDasharray="2 2" />
            <text x="80" y="92" textAnchor="middle" fill="#c49a52" fontSize="8" fontFamily="monospace">
              ...CCINYL... 20mg/mL
            </text>
          </g>
        );
      case 'tread_match':
      case 'footprints':
        return (
          <g>
            <ellipse cx="78" cy="40" rx="18" ry="26" fill="#23262e" stroke="#c49a52" strokeWidth="1.5" />
            <path d="M64 68 L92 68 L89 88 L67 88 Z" fill="#23262e" stroke="#c49a52" strokeWidth="1.5" />
            <line x1="84" y1="84" x2="91" y2="78" stroke="#ef4444" strokeWidth="2.5" />
            <text x="80" y="102" textAnchor="middle" fill="#e5b8b8" fontSize="7.5" fontFamily="monospace">
              SIZE 10.5 · 4MM HEEL NICK
            </text>
          </g>
        );
      case 'pill_blister':
        return (
          <g>
            <rect x="34" y="22" width="92" height="54" rx="4" fill="#c4c9d4" fillOpacity="0.18" stroke="#9aa3b2" strokeWidth="1.5" />
            <circle cx="56" cy="40" r="8" fill="#181a20" stroke="#8b2635" strokeWidth="1.5" />
            <circle cx="80" cy="40" r="8" fill="#181a20" stroke="#8b2635" strokeWidth="1.5" />
            <circle cx="104" cy="40" r="8" fill="#525a69" />
            <circle cx="56" cy="60" r="8" fill="#525a69" />
            <circle cx="80" cy="60" r="8" fill="#525a69" />
            <circle cx="104" cy="60" r="8" fill="#525a69" />
            <text x="80" y="94" textAnchor="middle" fill="#d1c7b8" fontSize="8" fontFamily="monospace">
              RX: E. BLACKWOOD (2 USED)
            </text>
          </g>
        );
      case 'usb_drive':
        return (
          <g>
            <rect x="44" y="34" width="54" height="28" rx="3" fill="#8b95a5" stroke="#d1d5db" strokeWidth="1.5" />
            <rect x="98" y="40" width="18" height="16" fill="#c49a52" />
            <rect x="104" y="44" width="5" height="3" fill="#1e1b18" />
            <rect x="104" y="49" width="5" height="3" fill="#1e1b18" />
            <text x="80" y="84" textAnchor="middle" fill="#c49a52" fontSize="8" fontFamily="monospace">
              42 FOUNDRY FILES · 20:53
            </text>
          </g>
        );
      case 'medical_bag':
        return (
          <g>
            <rect x="32" y="28" width="96" height="54" rx="5" fill="#2a1d19" stroke="#7c5646" strokeWidth="2" />
            <rect x="44" y="42" width="10" height="26" rx="2" fill="#4b6b7a" />
            <rect x="59" y="42" width="10" height="26" rx="2" fill="#4b6b7a" />
            <rect x="74" y="42" width="10" height="26" rx="2" fill="#4b6b7a" />
            <rect x="89" y="42" width="10" height="26" rx="2" fill="#4b6b7a" />
            <rect x="104" y="42" width="10" height="26" rx="2" fill="none" stroke="#8b2635" strokeWidth="1.5" strokeDasharray="3 2" />
            <text x="80" y="96" textAnchor="middle" fill="#e5b8b8" fontSize="8" fontFamily="monospace">
              COLD CHAIN · 1 SLOT EMPTY
            </text>
          </g>
        );
      default:
        return (
          <g>
            <rect x="28" y="18" width="104" height="66" rx="3" fill="#181b22" stroke="#575d6b" strokeWidth="1.4" />
            <line x1="40" y1="36" x2="120" y2="36" stroke="#c49a52" strokeWidth="1.5" />
            <line x1="40" y1="48" x2="108" y2="48" stroke="#6c7382" strokeWidth="1.2" />
            <line x1="40" y1="60" x2="114" y2="60" stroke="#6c7382" strokeWidth="1.2" />
            <line x1="40" y1="72" x2="88" y2="72" stroke="#6c7382" strokeWidth="1.2" />
            <text x="80" y="98" textAnchor="middle" fill="#9aa3b2" fontSize="7.5" fontFamily="monospace">
              CASE ARCHIVE EXHIBIT
            </text>
          </g>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 160 110"
      role="img"
      aria-label={`Forensic exhibit plate for ${title}`}
      className="w-full h-full bg-[#0e1014] rounded border border-[rgba(231,226,216,0.12)]"
    >
      <defs>
        <pattern id="plateGrid" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M 16 0 L 0 0 0 16" fill="none" stroke="rgba(231,226,216,0.04)" strokeWidth="0.7" />
        </pattern>
      </defs>
      <rect width="160" height="110" fill="url(#plateGrid)" />
      {renderGraphic()}
    </svg>
  );
};
