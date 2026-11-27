import React from 'react';
import { EvidenceItem } from '../types/game';

interface EvidencePlateSVGProps {
  plateType: EvidenceItem['plateType'];
  title: string;
}

export const EvidencePlateSVG: React.FC<EvidencePlateSVGProps> = ({ plateType, title }) => {
  const renderGraphic = () => {
    switch (plateType) {
      case 'medical_report':
        return (
          <g>
            <rect x="28" y="14" width="104" height="78" rx="3" fill="#17191f" stroke="#7d725f" strokeWidth="1.5" />
            <rect x="28" y="14" width="104" height="16" fill="#5f1d27" fillOpacity="0.6" />
            <text x="80" y="25" textAnchor="middle" fill="#f2d6b3" fontSize="7.5" fontFamily="monospace">
              PRELIM MEDICAL NOTE
            </text>
            <path d="M36 52 L56 52 L62 40 L68 62 L74 46 L80 52 L124 52" fill="none" stroke="#c49a52" strokeWidth="1.6" />
            <text x="80" y="76" textAnchor="middle" fill="#d1c7b8" fontSize="7.5" fontFamily="monospace">
              HALE: CARDIAC ~22:15
            </text>
            <text x="80" y="102" textAnchor="middle" fill="#9aa3b2" fontSize="7.5" fontFamily="monospace">
              UNVERIFIED ON-SCENE
            </text>
          </g>
        );
      case 'door_lock':
        return (
          <g>
            <rect x="34" y="16" width="92" height="72" rx="4" fill="#1b1815" stroke="#856542" strokeWidth="1.8" />
            <rect x="44" y="34" width="52" height="24" fill="#3a2c1e" stroke="#c49a52" strokeWidth="1.4" />
            <rect x="96" y="40" width="24" height="12" fill="#c49a52" />
            <circle cx="64" cy="46" r="5" fill="#0e1014" stroke="#c49a52" strokeWidth="1.2" />
            <rect x="62" y="48" width="4" height="9" fill="#0e1014" />
            <text x="80" y="101" textAnchor="middle" fill="#c49a52" fontSize="7.5" fontFamily="monospace">
              BOLTED · INTERIOR KEY
            </text>
          </g>
        );
      case 'sash_window':
        return (
          <g>
            <rect x="34" y="14" width="92" height="76" fill="#10151d" stroke="#7d725f" strokeWidth="2" />
            <line x1="34" y1="52" x2="126" y2="52" stroke="#c49a52" strokeWidth="3" />
            <line x1="80" y1="14" x2="80" y2="90" stroke="#474d59" strokeWidth="1.5" />
            <rect x="74" y="47" width="12" height="9" rx="1.5" fill="#8b2635" stroke="#e8decb" strokeWidth="0.8" />
            <path d="M104 42 Q112 52 122 50 M108 58 Q116 50 124 44" stroke="#9aa3b2" strokeWidth="0.9" fill="none" opacity="0.75" />
            <text x="80" y="102" textAnchor="middle" fill="#c49a52" fontSize="7.5" fontFamily="monospace">
              BOLTED · INTACT COBWEBS
            </text>
          </g>
        );
      case 'brandy_glass':
        return (
          <g>
            <rect x="30" y="28" width="30" height="48" rx="3" fill="#232c36" fillOpacity="0.45" stroke="#a8c7d1" strokeWidth="1.5" />
            <rect x="38" y="18" width="14" height="10" fill="#c49a52" fillOpacity="0.6" stroke="#a8c7d1" strokeWidth="1" />
            <rect x="32" y="46" width="26" height="28" fill="#8c5424" fillOpacity="0.65" />
            <polygon points="82,72 108,58 118,74 90,82" fill="#a8c7d1" fillOpacity="0.28" stroke="#a8c7d1" strokeWidth="1.2" />
            <polygon points="114,50 126,64 116,68" fill="#a8c7d1" fillOpacity="0.35" stroke="#a8c7d1" strokeWidth="1" />
            <path d="M74 84 L126 74" stroke="#4b7bec" strokeWidth="1.4" strokeDasharray="3 2" />
            <text x="80" y="101" textAnchor="middle" fill="#d1c7b8" fontSize="7.5" fontFamily="monospace">
              DECANTER + SHATTERED GLASS
            </text>
          </g>
        );
      case 'toxicology_chart':
        return (
          <g>
            <rect x="18" y="16" width="124" height="72" fill="#111419" stroke="#394150" strokeWidth="1.2" />
            <line x1="26" y1="76" x2="136" y2="76" stroke="#525b6d" strokeWidth="1" />
            <path
              d="M28 75 L54 75 L59 32 L64 75 L96 75 L100 54 L104 75 L132 75"
              fill="none"
              stroke="#c49a52"
              strokeWidth="2"
            />
            <text x="80" y="99" textAnchor="middle" fill="#8ec9a9" fontSize="7.5" fontFamily="monospace">
              PURE BRANDY · ZERO TOXIN
            </text>
          </g>
        );
      case 'safe_log':
        return (
          <g>
            <rect x="16" y="14" width="128" height="76" rx="4" fill="#13161b" stroke="#464d5b" strokeWidth="1.5" />
            <text x="24" y="30" fill="#8b95a5" fontSize="7.5" fontFamily="monospace">CHUBB AUDIT + HARGRAVE</text>
            <text x="24" y="45" fill="#a8b2c1" fontSize="8" fontFamily="monospace">20:31 OPEN [AB PIN]</text>
            <rect x="21" y="51" width="118" height="16" fill="#8b2635" fillOpacity="0.32" />
            <text x="24" y="62" fill="#f2d6b3" fontSize="8" fontFamily="monospace" fontWeight="bold">
              22:04 OPEN [AB PIN]
            </text>
            <text x="24" y="81" fill="#c49a52" fontSize="7.5" fontFamily="monospace">£340K · CUSTODIAN #02</text>
          </g>
        );
      case 'pill_case':
        return (
          <g>
            <rect x="20" y="26" width="120" height="44" rx="4" fill="#2b2419" stroke="#c49a52" strokeWidth="1.6" />
            {[0, 1, 2, 3, 4].map((i) => (
              <rect
                key={i}
                x={26 + i * 22}
                y="34"
                width="18"
                height="28"
                rx="2"
                fill={i === 3 ? '#1a1417' : '#181b22'}
                stroke={i === 3 ? '#8b2635' : '#6c6457'}
                strokeWidth="1.2"
              />
            ))}
            <ellipse cx="123" cy="48" rx="5" ry="9" fill="#3a6ea5" stroke="#e8decb" strokeWidth="1" />
            <circle cx="101" cy="49" r="1.5" fill="#e8decb" />
            <circle cx="98" cy="54" r="1.2" fill="#e8decb" />
            <text x="80" y="92" textAnchor="middle" fill="#e5b8b8" fontSize="7.5" fontFamily="monospace">
              FRI SLOT: STARCH + #0 FLAKE
            </text>
          </g>
        );
      case 'mass_spec':
        return (
          <g>
            <rect x="18" y="16" width="124" height="72" fill="#111419" stroke="#394150" strokeWidth="1.2" />
            <line x1="26" y1="76" x2="136" y2="76" stroke="#525b6d" strokeWidth="1" />
            <path
              d="M28 75 L46 75 L50 48 L54 75 L74 75 L80 23 L86 75 L106 75 L110 52 L114 75 L132 75"
              fill="none"
              stroke="#d96b78"
              strokeWidth="2"
            />
            <text x="80" y="99" textAnchor="middle" fill="#ff9ea8" fontSize="7.5" fontFamily="monospace">
              TAXINE B PEAK · CU-OXIDE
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
            <text x="42" y="57" fill="#6b1d28" fontSize="7.2" fontFamily="monospace">CARDIAC INS. 2024</text>
            <text x="42" y="69" fill="#473e36" fontSize="7" fontFamily="monospace">POLICY #881</text>
          </g>
        );
      case 'autopsy_diagram':
        return (
          <g>
            <path d="M36 32 Q80 24 124 34 L124 72 Q80 62 36 72 Z" fill="#261a1d" stroke="#7d4a52" strokeWidth="1.5" />
            <ellipse cx="80" cy="52" rx="22" ry="11" fill="#5e232c" opacity="0.7" />
            <ellipse cx="80" cy="52" rx="8" ry="4" fill="#3a6ea5" stroke="#e8decb" strokeWidth="1" />
            <text x="80" y="88" textAnchor="middle" fill="#8ec9a9" fontSize="7.5" fontFamily="monospace">
              NO PUNCTURE · #0 CAPSULE
            </text>
            <text x="80" y="100" textAnchor="middle" fill="#ff9ea8" fontSize="7.2" fontFamily="monospace">
              V. FIBRILLATION ~22:14
            </text>
          </g>
        );
      case 'mop_floor':
        return (
          <g>
            <rect x="24" y="20" width="112" height="64" rx="3" fill="#211913" stroke="#5d4633" strokeWidth="1.5" />
            <ellipse cx="80" cy="52" rx="40" ry="18" fill="#28423f" fillOpacity="0.65" stroke="#70a39d" strokeWidth="1.2" />
            <circle cx="72" cy="50" r="2" fill="#18120c" />
            <line x1="86" y1="47" x2="94" y2="53" stroke="#6aa36a" strokeWidth="1.8" />
            <text x="80" y="99" textAnchor="middle" fill="#c49a52" fontSize="7.5" fontFamily="monospace">
              PINE MOP · PEAT &amp; NEEDLE
            </text>
          </g>
        );
      case 'knuckle_photo':
        return (
          <g>
            <rect x="26" y="18" width="46" height="68" rx="3" fill="#2d1e15" stroke="#785239" strokeWidth="1.5" />
            <path d="M44 42 Q54 50 44 58" fill="none" stroke="#c49a52" strokeWidth="2.2" />
            <path d="M88 64 L88 38 L106 38 L112 58 L132 62 L132 74 L88 74 Z" fill="#1c1f24" stroke="#8b95a5" strokeWidth="1.5" />
            <text x="80" y="100" textAnchor="middle" fill="#8ec9a9" fontSize="7.5" fontFamily="monospace">
              NEWEL DENT · BOOTS DRY
            </text>
          </g>
        );
      case 'pbx_log':
        return (
          <g>
            <rect x="18" y="16" width="124" height="72" rx="4" fill="#11151b" stroke="#464d5b" strokeWidth="1.4" />
            <text x="26" y="33" fill="#8b95a5" fontSize="7.5" fontFamily="monospace">MANOR PBX &amp; WIFI LOG</text>
            <text x="26" y="49" fill="#a8b2c1" fontSize="7.5" fontFamily="monospace">STUDY PHONE: IDLE &gt;21:05</text>
            <rect x="23" y="55" width="114" height="16" fill="#23483b" fillOpacity="0.45" />
            <text x="26" y="66" fill="#8ec9a9" fontSize="7.5" fontFamily="monospace">
              GUEST AP: 22:18–22:40 VOIP
            </text>
            <text x="80" y="100" textAnchor="middle" fill="#9aa3b2" fontSize="7.2" fontFamily="monospace">
              HALE UPSTAIRS AFTER CHESS
            </text>
          </g>
        );
      case 'key_register':
        return (
          <g>
            <rect x="20" y="16" width="120" height="72" rx="3" fill="#e4d6bd" stroke="#5d4c3b" strokeWidth="1.6" />
            <text x="28" y="31" fill="#2c241d" fontSize="7.5" fontFamily="monospace" fontWeight="bold">CUSTODIAN KEY REGISTER</text>
            <text x="28" y="46" fill="#3a322a" fontSize="7.2" fontFamily="monospace">#01 · A. BLACKWOOD (ACT)</text>
            <text x="28" y="60" fill="#8b2635" fontSize="7.5" fontFamily="monospace" fontWeight="bold">#02 · A. COLLINS (ACT)</text>
            <text x="28" y="74" fill="#6e655b" fontSize="7.2" fontFamily="monospace">#03 · M. HAYES [REVOKED]</text>
            <text x="80" y="101" textAnchor="middle" fill="#c49a52" fontSize="7.5" fontFamily="monospace">
              TOKEN #02 = A. COLLINS
            </text>
          </g>
        );
      case 'chess_board':
        return (
          <g>
            <rect x="44" y="16" width="72" height="68" fill="#182b22" stroke="#c49a52" strokeWidth="1.8" />
            {[0, 1, 2, 3].map((r) =>
              [0, 1, 2, 3].map((c) => (
                <rect
                  key={`${r}_${c}`}
                  x={50 + c * 15}
                  y={22 + r * 14}
                  width="15"
                  height="14"
                  fill={(r + c) % 2 === 0 ? '#e4d6bd' : '#2a332d'}
                  fillOpacity="0.75"
                />
              ))
            )}
            <circle cx="65" cy="43" r="4" fill="#f5efe6" stroke="#1d1a16" strokeWidth="1" />
            <circle cx="95" cy="57" r="4" fill="#1a1a1d" stroke="#c49a52" strokeWidth="1" />
            <text x="80" y="99" textAnchor="middle" fill="#c49a52" fontSize="7.5" fontFamily="monospace">
              28 MOVES · 21:15–22:15
            </text>
          </g>
        );
      case 'usb_drive':
        return (
          <g>
            <rect x="40" y="32" width="56" height="28" rx="3" fill="#8b95a5" stroke="#d1d5db" strokeWidth="1.5" />
            <rect x="96" y="38" width="18" height="16" fill="#c49a52" />
            <rect x="102" y="42" width="5" height="3" fill="#1e1b18" />
            <rect x="102" y="47" width="5" height="3" fill="#1e1b18" />
            <text x="80" y="84" textAnchor="middle" fill="#c49a52" fontSize="7.5" fontFamily="monospace">
              FOUNDRY M&amp;A · 20:47 COPY
            </text>
          </g>
        );
      case 'botany_book':
        return (
          <g>
            <path d="M26 22 L80 28 L134 22 L134 80 L80 86 L26 80 Z" fill="#dfd2bc" stroke="#5d4633" strokeWidth="1.8" />
            <line x1="80" y1="28" x2="80" y2="86" stroke="#785239" strokeWidth="1.5" />
            <rect x="98" y="16" width="12" height="34" fill="#8b2635" />
            <path d="M40 50 Q55 36 68 54 M44 58 Q56 44 64 62" stroke="#2c5e3b" strokeWidth="2" fill="none" />
            <text x="80" y="100" textAnchor="middle" fill="#ff9ea8" fontSize="7.5" fontFamily="monospace">
              TAXUS BACCATA (30–45M)
            </text>
          </g>
        );
      case 'tea_kettle':
        return (
          <g>
            <ellipse cx="62" cy="56" rx="22" ry="18" fill="#8c5424" stroke="#c49a52" strokeWidth="1.5" />
            <path d="M48 40 C48 26, 76 26, 76 40" fill="none" stroke="#c49a52" strokeWidth="2.5" />
            <rect x="98" y="44" width="22" height="24" rx="2" fill="#dfd2bc" stroke="#8b2635" strokeWidth="1.2" />
            <text x="80" y="96" textAnchor="middle" fill="#c49a52" fontSize="7.5" fontFamily="monospace">
              MUG 22:00 · TRAY SLATE 20:55
            </text>
          </g>
        );
      case 'satin_shoes':
        return (
          <g>
            <path d="M36 66 Q66 64 84 48 L92 54 Q76 74 36 74 Z" fill="#6b1d28" stroke="#c49a52" strokeWidth="1.3" />
            <rect x="38" y="68" width="5" height="14" fill="#6b1d28" />
            <circle cx="110" cy="64" r="2" fill="#8b95a5" />
            <circle cx="116" cy="68" r="1.5" fill="#8b95a5" />
            <circle cx="104" cy="70" r="1.5" fill="#d1d5db" />
            <text x="80" y="99" textAnchor="middle" fill="#d1c7b8" fontSize="7.5" fontFamily="monospace">
              CINDER GRIT · NO YEW
            </text>
          </g>
        );
      case 'wellingtons':
        return (
          <g>
            <path d="M48 22 L72 22 L76 62 L114 66 L114 78 L44 78 Z" fill="#1e2724" stroke="#70a39d" strokeWidth="1.6" />
            <ellipse cx="62" cy="80" rx="18" ry="4" fill="#3a2c1e" />
            <line x1="88" y1="77" x2="96" y2="81" stroke="#4f8f5b" strokeWidth="2" />
            <text x="80" y="100" textAnchor="middle" fill="#ff9ea8" fontSize="7.5" fontFamily="monospace">
              WELLINGTONS · PEAT &amp; YEW
            </text>
          </g>
        );
      case 'tread_match':
        return (
          <g>
            <ellipse cx="52" cy="48" rx="16" ry="24" fill="#1e2724" stroke="#c49a52" strokeWidth="1.5" />
            <line x1="76" y1="48" x2="96" y2="48" stroke="#8ec9a9" strokeWidth="2" strokeDasharray="3 2" />
            <circle cx="114" cy="48" r="18" fill="#1a1614" stroke="#ff9ea8" strokeWidth="1.5" />
            <path d="M106 52 L120 42 M109 44 L122 52" stroke="#4f8f5b" strokeWidth="2" />
            <text x="80" y="98" textAnchor="middle" fill="#ff9ea8" fontSize="7.5" fontFamily="monospace">
              BOOT = HEDGE = HALL MOP
            </text>
          </g>
        );
      case 'copper_pan':
        return (
          <g>
            <ellipse cx="64" cy="54" rx="28" ry="14" fill="#9c5a2d" stroke="#dfb56b" strokeWidth="1.8" />
            <line x1="92" y1="54" x2="132" y2="46" stroke="#c49a52" strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="64" cy="51" rx="21" ry="8" fill="#2d4a36" fillOpacity="0.6" />
            <text x="80" y="96" textAnchor="middle" fill="#e5b8b8" fontSize="7.5" fontFamily="monospace">
              WARM PAN · P-TRAP PULP
            </text>
          </g>
        );
      case 'sink_trap':
        return (
          <g>
            <path d="M40 22 L40 58 Q40 78 62 78 Q84 78 84 58 L84 44 Q84 28 106 28 L124 28" fill="none" stroke="#8b95a5" strokeWidth="7" />
            <circle cx="62" cy="76" r="6" fill="#4f8f5b" />
            <path d="M104 62 C110 54, 120 56, 126 66" stroke="#ffffff" strokeWidth="1.8" fill="none" />
            <text x="80" y="100" textAnchor="middle" fill="#ff9ea8" fontSize="7.5" fontFamily="monospace">
              YEW + CU-OX + COTTON FIBER
            </text>
          </g>
        );
      case 'medical_bag':
        return (
          <g>
            <rect x="32" y="26" width="96" height="54" rx="5" fill="#2a1d19" stroke="#7c5646" strokeWidth="2" />
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i}>
                <rect x={42 + i * 16} y="40" width="10" height="26" rx="2" fill="#4b6b7a" />
                <rect x={42 + i * 16} y="38" width="10" height="4" fill="#c49a52" />
              </g>
            ))}
            <text x="80" y="97" textAnchor="middle" fill="#8ec9a9" fontSize="7.5" fontFamily="monospace">
              ALL VIAL SEALS INTACT
            </text>
          </g>
        );
      case 'appointment_note':
        return (
          <g>
            <rect x="28" y="18" width="104" height="66" rx="3" fill="#e4d6bd" stroke="#5d4c3b" strokeWidth="1.5" />
            <text x="36" y="34" fill="#6b1d28" fontSize="7.5" fontFamily="monospace" fontWeight="bold">19:40 MARGIN NOTE</text>
            <text x="36" y="48" fill="#2c241d" fontSize="7" fontFamily="monospace">A.B. RETRACTING 2024</text>
            <text x="36" y="60" fill="#2c241d" fontSize="7" fontFamily="monospace">CARDIAC CLEARANCE 9AM</text>
            <text x="36" y="72" fill="#4a3828" fontSize="7" fontFamily="monospace">MUST BURN MY COPY</text>
          </g>
        );
      case 'yew_shears':
        return (
          <g>
            <line x1="40" y1="36" x2="112" y2="62" stroke="#9aa3b2" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="40" y1="62" x2="112" y2="36" stroke="#9aa3b2" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="96" cy="44" r="3.5" fill="#4f8f5b" />
            <circle cx="102" cy="54" r="3" fill="#4f8f5b" />
            <text x="80" y="96" textAnchor="middle" fill="#c49a52" fontSize="7.5" fontFamily="monospace">
              YEW SAP · WELLINGTON PRINT
            </text>
          </g>
        );
      case 'broker_receipt':
        return (
          <g>
            <rect x="22" y="18" width="116" height="68" rx="3" fill="#e4d6bd" stroke="#5d4c3b" strokeWidth="1.6" />
            <text x="30" y="34" fill="#2c241d" fontSize="7.5" fontFamily="monospace" fontWeight="bold">HATTON GARDEN SLIP</text>
            <text x="30" y="48" fill="#6b1d28" fontSize="8" fontFamily="monospace" fontWeight="bold">£185,000 BEARER</text>
            <text x="30" y="61" fill="#3a322a" fontSize="7.2" fontFamily="monospace">ACCT: CUSTODIAN #02</text>
            <text x="30" y="74" fill="#4a5d3b" fontSize="7" fontFamily="monospace">+ STAINED COTTON GLOVES</text>
            <text x="80" y="100" textAnchor="middle" fill="#ff9ea8" fontSize="7.5" fontFamily="monospace">
              GREENHOUSE TIN · FRAYED CUFF
            </text>
          </g>
        );
      case 'gate_sensor':
        return (
          <g>
            <rect x="18" y="16" width="124" height="72" rx="4" fill="#11151b" stroke="#464d5b" strokeWidth="1.4" />
            <text x="26" y="32" fill="#8b95a5" fontSize="7.5" fontFamily="monospace">REAR IRON GATE SENSOR</text>
            <rect x="24" y="40" width="112" height="16" fill="#2c2317" />
            <text x="28" y="51" fill="#c49a52" fontSize="7.5" fontFamily="monospace">21:52–22:02 OUT/IN</text>
            <text x="26" y="72" fill="#8ec9a9" fontSize="7.5" fontFamily="monospace">ZERO INTRUSION AFTER</text>
            <text x="80" y="100" textAnchor="middle" fill="#9aa3b2" fontSize="7.2" fontFamily="monospace">
              ELEANOR HANDOFF ONLY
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
