import React, { useMemo, useState } from 'react';
import { CheckCircle2, FlaskConical, Search, Tag } from 'lucide-react';
import {
  EvidenceCategory,
  EvidenceTag,
  GameState,
  ReliabilityLevel
} from '../types/game';
import { EVIDENCE_CATALOG } from '../data/evidence';
import { FORENSIC_REQUESTS } from '../data/forensics';
import { EvidencePlateSVG } from './EvidencePlateSVG';

interface EvidenceRoomViewProps {
  state: GameState;
  onUpdateNote: (evidenceId: string, note: string) => void;
  onUpdateTag: (evidenceId: string, tag: EvidenceTag) => void;
  onRunForensic: (forensicId: string) => void;
}

const CATEGORIES: ('All' | EvidenceCategory)[] = [
  'All',
  'Physical',
  'Document',
  'Digital',
  'Forensic',
  'Photograph',
  'Testimony'
];

const RELIABILITIES: ('All' | ReliabilityLevel)[] = ['All', 'Verified', 'High', 'Medium', 'Low'];

const TAG_LABELS: { id: EvidenceTag; label: string }[] = [
  { id: 'unmarked', label: 'Unmarked' },
  { id: 'key_evidence', label: 'Key Evidence' },
  { id: 'red_herring', label: 'Red Herring' },
  { id: 'needs_verification', label: 'Needs Verification' }
];

export const EvidenceRoomView: React.FC<EvidenceRoomViewProps> = ({
  state,
  onUpdateNote,
  onUpdateTag,
  onRunForensic
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | EvidenceCategory>('All');
  const [reliabilityFilter, setReliabilityFilter] = useState<'All' | ReliabilityLevel>('All');
  const [selectedId, setSelectedId] = useState<string>(state.discoveredEvidenceIds[0] ?? '');

  const discoveredItems = useMemo(
    () =>
      state.discoveredEvidenceIds
        .map((id) => EVIDENCE_CATALOG[id])
        .filter(Boolean)
        .filter((item) => {
          if (categoryFilter !== 'All' && item.category !== categoryFilter) return false;
          if (reliabilityFilter !== 'All' && item.reliability !== reliabilityFilter) return false;
          if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase();
            return (
              item.title.toLowerCase().includes(q) ||
              item.summary.toLowerCase().includes(q) ||
              item.locationFound.toLowerCase().includes(q)
            );
          }
          return true;
        }),
    [state.discoveredEvidenceIds, categoryFilter, reliabilityFilter, searchQuery]
  );

  const selectedItem =
    discoveredItems.find((i) => i.id === selectedId) ?? discoveredItems[0] ?? null;

  return (
    <div className="space-y-6">
      {/* Filter Toolbar */}
      <div className="bg-[#14161b] border border-[rgba(231,226,216,0.12)] rounded-md p-4 space-y-3">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#8f877c] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search exhibits, locations, or descriptions..."
              aria-label="Search evidence"
              className="w-full bg-[#0e1014] border border-[rgba(231,226,216,0.14)] rounded pl-9 pr-3 py-2 text-xs text-[#e7e2d8] focus:outline-none focus:border-[#c49a52]"
            />
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-[#9c9488]">Reliability:</span>
            <select
              value={reliabilityFilter}
              onChange={(e) => setReliabilityFilter(e.target.value as 'All' | ReliabilityLevel)}
              aria-label="Filter by reliability"
              className="bg-[#0e1014] border border-[rgba(231,226,216,0.14)] rounded px-2.5 py-1.5 text-xs text-[#e7e2d8]"
            >
              {RELIABILITIES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded text-xs font-medium transition-colors cursor-pointer ${
                categoryFilter === cat
                  ? 'bg-[#8b2635] text-[#f5efe6]'
                  : 'bg-[#1a1d24] text-[#aba396] hover:text-[#f5efe6]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split: Inventory List + Detailed Exhibit Dossier */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 space-y-2.5">
          {discoveredItems.length === 0 ? (
            <div className="bg-[#14161b] border border-[rgba(231,226,216,0.1)] rounded-md p-6 text-sm text-[#9c9488]">
              No logged exhibits match the current filter. Inspect rooms in the Crime Scene view to
              uncover more evidence.
            </div>
          ) : (
            discoveredItems.map((item) => {
              const isSelected = selectedItem?.id === item.id;
              const tag = state.evidenceTags[item.id] ?? 'unmarked';
              const tagLabel = TAG_LABELS.find((t) => t.id === tag)?.label;

              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full text-left p-4 rounded-md border transition-colors cursor-pointer space-y-1.5 ${
                    isSelected
                      ? 'bg-[#1b181b] border-[#c49a52]'
                      : 'bg-[#14161b] border-[rgba(231,226,216,0.12)] hover:border-[rgba(231,226,216,0.28)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono-tabular text-[#9c9488]">
                    <span>
                      {item.category} · {item.locationFound}
                    </span>
                    <span
                      className={
                        item.reliability === 'Verified'
                          ? 'text-[#8ec9a9]'
                          : item.reliability === 'Low'
                          ? 'text-[#e39aa5]'
                          : 'text-[#c49a52]'
                      }
                    >
                      {item.reliability}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold text-[#f5efe6]">
                      {item.title}
                    </h3>
                    {tag !== 'unmarked' && (
                      <span className="text-[11px] text-[#c49a52] font-mono-tabular shrink-0">
                        [{tagLabel}]
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-[#bcb4a8] leading-relaxed">{item.summary}</p>
                </button>
              );
            })
          )}
        </div>

        {/* Right Detail Dossier */}
        <aside className="lg:col-span-6 bg-[#14161b] border border-[rgba(231,226,216,0.12)] rounded-md p-6 space-y-5 sticky top-20">
          {selectedItem ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div className="sm:col-span-5 h-32">
                  <EvidencePlateSVG
                    plateType={selectedItem.plateType}
                    title={selectedItem.title}
                  />
                </div>
                <div className="sm:col-span-7 space-y-2">
                  <div className="text-xs font-mono-tabular text-[#c49a52]">
                    {selectedItem.category.toUpperCase()} EXHIBIT · {selectedItem.reliability.toUpperCase()} RELIABILITY
                  </div>
                  <h2 className="font-display text-2xl font-semibold text-[#f5efe6]">
                    {selectedItem.title}
                  </h2>
                  <div className="text-xs text-[#9c9488] space-y-0.5">
                    <div>Location: {selectedItem.locationFound}</div>
                    <div>Source: {selectedItem.source}</div>
                  </div>
                </div>
              </div>

              <div className="space-y-3 border-t border-[rgba(231,226,216,0.1)] pt-4">
                <div>
                  <div className="text-xs font-semibold text-[#e7e2d8] mb-1">
                    Forensic &amp; Physical Description
                  </div>
                  <p className="text-sm text-[#d6cec2] leading-relaxed">
                    {selectedItem.detailedDescription}
                  </p>
                </div>

                <div className="text-xs text-[#aba396] bg-[#0e1014] p-3 rounded border border-[rgba(231,226,216,0.08)]">
                  <span className="font-semibold text-[#c49a52]">Reliability Basis: </span>
                  {selectedItem.reliabilityReason}
                </div>
              </div>

              {/* Forensic Hook if applicable */}
              {(() => {
                if (!selectedItem.forensicRequestId) return null;
                const req = FORENSIC_REQUESTS.find((r) => r.id === selectedItem.forensicRequestId);
                if (
                  !req ||
                  req.requiredEvidenceId !== selectedItem.id ||
                  !state.discoveredEvidenceIds.includes(req.requiredEvidenceId)
                ) {
                  return null;
                }
                return (
                  <div className="pt-1">
                    {state.completedForensicIds.includes(req.id) ? (
                      <div className="flex items-center gap-2 text-xs text-[#8ec9a9]">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Forensic Lab analysis completed and logged in Evidence Room.</span>
                      </div>
                    ) : (
                      <button
                        onClick={() => onRunForensic(req.id)}
                        className="px-4 py-2 bg-[#8b2635] hover:bg-[#9f2d3e] text-[#f5efe6] text-xs font-medium rounded transition-colors flex items-center gap-2 cursor-pointer"
                      >
                        <FlaskConical className="w-4 h-4" />
                        <span>Request Specialist Forensic Analysis</span>
                      </button>
                    )}
                  </div>
                );
              })()}

              {/* Detective Classification Tagging */}
              <div className="space-y-2 border-t border-[rgba(231,226,216,0.1)] pt-4">
                <div className="flex items-center gap-1.5 text-xs text-[#9c9488]">
                  <Tag className="w-3.5 h-3.5" />
                  <span>Detective Classification</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {TAG_LABELS.map((t) => {
                    const active = (state.evidenceTags[selectedItem.id] ?? 'unmarked') === t.id;
                    return (
                      <button
                        key={t.id}
                        onClick={() => onUpdateTag(selectedItem.id, t.id)}
                        className={`px-3 py-1.5 rounded text-xs transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#c49a52] text-[#14120f] font-semibold'
                            : 'bg-[#1b1e26] text-[#cbc3b6] hover:bg-[#252934]'
                        }`}
                      >
                        {t.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Player Annotations */}
              <div className="space-y-2">
                <label
                  htmlFor={`note_${selectedItem.id}`}
                  className="block text-xs text-[#9c9488]"
                >
                  Detective’s Exhibit Notes
                </label>
                <textarea
                  id={`note_${selectedItem.id}`}
                  value={state.evidenceNotes[selectedItem.id] ?? ''}
                  onChange={(e) => onUpdateNote(selectedItem.id, e.target.value)}
                  placeholder="Annotate how this exhibit connects to alibis, timelines, or contradictions..."
                  rows={3}
                  className="w-full bg-[#0e1014] border border-[rgba(231,226,216,0.14)] rounded p-3 text-xs text-[#e7e2d8] leading-relaxed focus:outline-none focus:border-[#c49a52] resize-none"
                />
              </div>
            </>
          ) : (
            <div className="text-sm text-[#9c9488]">Select an exhibit to inspect its dossier.</div>
          )}
        </aside>
      </div>
    </div>
  );
};
