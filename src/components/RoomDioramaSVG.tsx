import React from 'react';
import { InteractiveObject, LocationId } from '../types/game';

interface RoomDioramaSVGProps {
  locationId: LocationId;
  objects: InteractiveObject[];
  selectedObjectId: string | null;
  inspectedStages: Record<string, 1 | 2>;
  onSelectObject: (obj: InteractiveObject) => void;
}

export const RoomDioramaSVG: React.FC<RoomDioramaSVGProps> = ({
  locationId,
  objects,
  selectedObjectId,
  inspectedStages,
  onSelectObject
}) => {
  const renderArchitecture = () => {
    switch (locationId) {
      case 'study':
        return (
          <g>
            {/* Floor & Rug */}
            <rect x="40" y="40" width="720" height="360" fill="#15171c" stroke="#36322d" strokeWidth="3" />
            <rect x="190" y="120" width="380" height="210" fill="#2c161b" stroke="#5b2832" strokeWidth="2" />
            <rect x="210" y="138" width="340" height="174" fill="none" stroke="#855b38" strokeWidth="1" strokeDasharray="6 4" />
            {/* Oak Hall Door (left) */}
            <rect x="34" y="210" width="16" height="84" fill="#4f3524" stroke="#c49a52" strokeWidth="1.5" />
            <text x="64" y="256" fill="#7d776e" fontSize="11" fontFamily="monospace">OAK DOOR</text>
            {/* Garden Sash Window (top-left) */}
            <rect x="130" y="34" width="170" height="16" fill="#1c2a3a" stroke="#7d93ab" strokeWidth="2" />
            <text x="215" y="26" textAnchor="middle" fill="#8299b0" fontSize="11" fontFamily="monospace">GARDEN TERRACE WINDOW</text>
            {/* Mahogany Desk */}
            <rect x="310" y="175" width="170" height="86" rx="4" fill="#3a2419" stroke="#785239" strokeWidth="2" />
            <circle cx="395" cy="145" r="22" fill="#231c1a" stroke="#5d4c45" strokeWidth="1.5" />
            {/* Fireplace & Mantel (right) */}
            <rect x="650" y="100" width="110" height="220" fill="#1d1a19" stroke="#534942" strokeWidth="2" />
            <rect x="680" y="170" width="60" height="90" fill="#100f10" stroke="#7a3b2e" strokeWidth="1.5" />
            {/* Banker Lamp Glow */}
            <circle cx="400" cy="215" r="75" fill="url(#lampGlow)" pointerEvents="none" />
          </g>
        );
      case 'main_hall':
        return (
          <g>
            <rect x="40" y="40" width="720" height="360" fill="#14161b" stroke="#36322d" strokeWidth="3" />
            {/* Parquet pattern */}
            <line x1="40" y1="220" x2="760" y2="220" stroke="#252831" strokeWidth="1.5" />
            {/* Study Doorway (left) */}
            <rect x="34" y="240" width="16" height="84" fill="#4f3524" stroke="#c49a52" strokeWidth="1.5" />
            <ellipse cx="145" cy="285" rx="52" ry="20" fill="#1c2a30" opacity="0.7" stroke="#476670" strokeWidth="1" />
            {/* Grand Staircase */}
            <g fill="#261b14" stroke="#624632" strokeWidth="1.2">
              <rect x="320" y="65" width="190" height="22" />
              <rect x="320" y="87" width="190" height="22" />
              <rect x="320" y="109" width="190" height="22" />
              <rect x="320" y="131" width="190" height="22" />
              <rect x="320" y="153" width="190" height="22" />
            </g>
            <circle cx="415" cy="182" r="10" fill="#4f3524" stroke="#c49a52" strokeWidth="1.5" />
            {/* PBX Alcove & Coat Rack */}
            <rect x="575" y="205" width="95" height="62" fill="#1b2029" stroke="#4a5568" strokeWidth="1.5" />
            <circle cx="690" cy="115" r="24" fill="#231c19" stroke="#856542" strokeWidth="1.5" />
          </g>
        );
      case 'library':
        return (
          <g>
            <rect x="40" y="40" width="720" height="360" fill="#14161b" stroke="#36322d" strokeWidth="3" />
            {/* Bookshelves */}
            <rect x="55" y="55" width="220" height="38" fill="#322017" stroke="#6d4933" strokeWidth="1.5" />
            <rect x="55" y="95" width="38" height="250" fill="#322017" stroke="#6d4933" strokeWidth="1.5" />
            {/* Green Baize Chess Table */}
            <circle cx="370" cy="245" r="68" fill="#173828" stroke="#785239" strokeWidth="4" />
            <rect x="342" y="217" width="56" height="56" fill="#e8decb" fillOpacity="0.2" stroke="#c49a52" strokeWidth="1" />
            {/* Bay Window (East) */}
            <polygon points="620,60 740,110 740,240 620,280" fill="#16212e" stroke="#627890" strokeWidth="2" />
          </g>
        );
      case 'kitchen':
        return (
          <g>
            <rect x="40" y="40" width="720" height="360" fill="#14171c" stroke="#353b45" strokeWidth="3" />
            {/* Slate Prep Island */}
            <rect x="170" y="160" width="210" height="110" rx="4" fill="#22262f" stroke="#586173" strokeWidth="2" />
            {/* Range */}
            <rect x="360" y="52" width="160" height="58" fill="#191c22" stroke="#636b7a" strokeWidth="1.5" />
            {/* Garden Door & Boot Tray */}
            <rect x="640" y="230" width="115" height="90" fill="#1d2228" stroke="#53685c" strokeWidth="1.5" />
            <rect x="746" y="235" width="12" height="80" fill="#3b4d42" stroke="#90b09d" strokeWidth="1.5" />
          </g>
        );
      case 'guest_bedroom':
        return (
          <g>
            <rect x="40" y="40" width="720" height="360" fill="#15161b" stroke="#36322d" strokeWidth="3" />
            {/* Four-poster / Double Bed */}
            <rect x="330" y="90" width="190" height="210" rx="4" fill="#241b1e" stroke="#6b444b" strokeWidth="2" />
            <rect x="345" y="102" width="75" height="42" rx="3" fill="#cfc7b8" opacity="0.25" />
            <rect x="430" y="102" width="75" height="42" rx="3" fill="#cfc7b8" opacity="0.25" />
            {/* Nightstand */}
            <rect x="545" y="175" width="60" height="55" fill="#322017" stroke="#785239" strokeWidth="1.5" />
            {/* Wardrobe Bench & Bag */}
            <rect x="160" y="205" width="110" height="65" fill="#2b1c15" stroke="#785239" strokeWidth="1.5" />
            {/* En-Suite Bath */}
            <rect x="610" y="245" width="140" height="145" fill="#181d24" stroke="#4f5b6b" strokeWidth="1.5" />
            <text x="680" y="266" textAnchor="middle" fill="#818d9e" fontSize="10" fontFamily="monospace">EN-SUITE BATH</text>
          </g>
        );
      case 'garden':
        return (
          <g>
            <rect x="40" y="40" width="720" height="360" fill="#0f1514" stroke="#2d3c36" strokeWidth="3" />
            {/* Manor Exterior Wall (Top-Left) */}
            <rect x="40" y="40" width="260" height="80" fill="#1f1e22" stroke="#5b5752" strokeWidth="2" />
            <text x="170" y="84" textAnchor="middle" fill="#b4aa9a" fontSize="11" fontFamily="monospace">STUDY WINDOW EXTERIOR</text>
            {/* Crushed Limestone Terrace */}
            <rect x="50" y="122" width="250" height="120" fill="#272b2e" stroke="#7e8285" strokeWidth="1.5" strokeDasharray="5 4" />
            {/* Conservatory Greenhouse */}
            <rect x="420" y="80" width="200" height="135" fill="#172b25" fillOpacity="0.55" stroke="#5c8a79" strokeWidth="2" />
            <line x1="420" y1="147" x2="620" y2="147" stroke="#5c8a79" strokeWidth="1" />
            <line x1="520" y1="80" x2="520" y2="215" stroke="#5c8a79" strokeWidth="1" />
            {/* Rear Iron Gate */}
            <line x1="600" y1="330" x2="730" y2="275" stroke="#858c99" strokeWidth="4" />
            <circle cx="670" cy="300" r="14" fill="none" stroke="#c49a52" strokeWidth="1.5" strokeDasharray="3 3" />
          </g>
        );
    }
  };

  return (
    <div className="relative w-full aspect-[16/9] bg-[#0c0d10] rounded-lg border border-[rgba(231,226,216,0.14)] overflow-hidden">
      <svg viewBox="0 0 800 440" className="w-full h-full select-none">
        <defs>
          <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#c49a52" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#c49a52" stopOpacity="0" />
          </radialGradient>
          <pattern id="floorBlueprint" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(231,226,216,0.035)" strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect width="800" height="440" fill="url(#floorBlueprint)" />
        {renderArchitecture()}

        {/* Interactive Hotspots */}
        {objects.map((obj, index) => {
          const cx = (obj.x / 100) * 800;
          const cy = (obj.y / 100) * 440;
          const isSelected = selectedObjectId === obj.id;
          const stage = inspectedStages[obj.id] ?? 0;
          const hasMore = Boolean(obj.deepInspectionPrompt) && stage < 2;
          const fullySearched = stage === 2 || (stage === 1 && !obj.deepInspectionPrompt);

          return (
            <g
              key={obj.id}
              onClick={() => onSelectObject(obj)}
              className="cursor-pointer group"
              role="button"
              tabIndex={0}
              aria-label={`Inspect ${obj.name}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectObject(obj);
                }
              }}
            >
              {/* Outer selection ring */}
              <circle
                cx={cx}
                cy={cy}
                r={isSelected ? 24 : 18}
                fill={isSelected ? 'rgba(139,38,53,0.32)' : 'rgba(15,17,22,0.75)'}
                stroke={
                  isSelected
                    ? '#e8decb'
                    : fullySearched
                    ? '#52796f'
                    : hasMore
                    ? '#c49a52'
                    : '#8b2635'
                }
                strokeWidth={isSelected ? 2.5 : 1.8}
              />
              <text
                x={cx}
                y={cy + 4}
                textAnchor="middle"
                fill="#f5efe6"
                fontSize="12"
                fontFamily="monospace"
                fontWeight="bold"
              >
                {fullySearched ? '✓' : `0${index + 1}`}
              </text>

              {/* Label plate below marker */}
              <rect
                x={cx - 56}
                y={cy + 24}
                width="112"
                height="20"
                rx="3"
                fill="#111318"
                fillOpacity="0.92"
                stroke={isSelected ? '#c49a52' : 'rgba(231,226,216,0.22)'}
                strokeWidth="1"
              />
              <text
                x={cx}
                y={cy + 37}
                textAnchor="middle"
                fill="#e7e2d8"
                fontSize="10"
                fontFamily="sans-serif"
                fontWeight="500"
              >
                {obj.shortLabel}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
