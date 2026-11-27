import React from 'react';
import { ArrowRight, FlaskConical, MapPin, ShieldAlert } from 'lucide-react';
import { GameState, LocationId, NavTabId } from '../types/game';
import { ROOMS_DATA } from '../data/locations';
import { FORENSIC_REQUESTS } from '../data/forensics';
import { EVIDENCE_CATALOG } from '../data/evidence';

interface CaseFilesViewProps {
  state: GameState;
  onJumpToLocation: (locationId: LocationId) => void;
  onNavigateTab: (tab: NavTabId) => void;
  onRunForensic: (forensicId: string) => void;
  onUpdateScratchpad: (text: string) => void;
}

export const CaseFilesView: React.FC<CaseFilesViewProps> = ({
  state,
  onJumpToLocation,
  onNavigateTab,
  onRunForensic,
  onUpdateScratchpad
}) => {
  return (
    <div className="space-y-8">
      {/* Top 2-column briefing: Victim Dossier + Working Scratchpad */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <section className="lg:col-span-7 paper-dossier rounded-md p-6 md:p-7 border border-[#c8b99f] flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#baa98c] pb-3">
              <span className="font-mono-tabular text-xs font-semibold tracking-wider text-[#661f29]">
                CASE DOSSIER BM-1117 · BLACKWOOD MANOR
              </span>
              <span className="font-mono-tabular text-xs text-[#544a3f]">
                DISCOVERY: 10:45 PM · NOV 17
              </span>
            </div>

            <div className="space-y-2">
              <h2 className="font-display text-3xl font-bold text-[#1d1a16]">
                Adrian Blackwood (58) — Suspicious Death
              </h2>
              <p className="text-sm text-[#352e27] leading-relaxed">
                Found slumped behind his mahogany desk inside his locked ground-floor Private
                Study. Butler Arthur Collins and son Daniel Blackwood forced the heavy oak door at
                10:45 PM after receiving no response. The brass key remained in the interior keyhole.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs text-[#3a332b]">
              <div className="border-t border-[#c4b49a] pt-2.5 space-y-1">
                <div className="font-semibold text-[#1d1a16]">Initial Scene Claim</div>
                <p>
                  Dr. Victor Hale initially attributed death to sudden natural cardiac arrest
                  (~10:15 PM) inside the double-locked study.
                </p>
              </div>
              <div className="border-t border-[#c4b49a] pt-2.5 space-y-1">
                <div className="font-semibold text-[#1d1a16]">Investigative Standard</div>
                <p>
                  Treat all verbal assumptions as unverified. Verify independent pathology,
                  toxicology, digital safe telemetry, and physical trace before filing charges.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => onJumpToLocation('study')}
              className="px-4 py-2 bg-[#1d1a16] hover:bg-[#312b25] text-[#f5efe6] text-xs font-medium rounded transition-colors flex items-center gap-2 cursor-pointer"
            >
              <span>Inspect Private Study</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onNavigateTab('suspects')}
              className="px-4 py-2 border border-[#7c6f5d] text-[#2c251e] hover:bg-[#d8cbb4] text-xs font-medium rounded transition-colors cursor-pointer"
            >
              Question 5 Suspects
            </button>
          </div>
        </section>

        <section className="lg:col-span-5 bg-[#14161b] rounded-md border border-[rgba(231,226,216,0.12)] p-6 flex flex-col space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold text-[#f5efe6]">
              Detective’s Field Notebook
            </h2>
            <span className="text-xs text-[#8f877c] font-mono-tabular">Auto-saved locally</span>
          </div>
          <textarea
            value={state.detectiveScratchpad}
            onChange={(e) => onUpdateScratchpad(e.target.value)}
            aria-label="Detective field notebook"
            placeholder="Record contradictions, alibi gaps, and physical anomalies..."
            className="flex-1 min-h-[210px] w-full bg-[#0e1014] border border-[rgba(231,226,216,0.12)] rounded p-3.5 text-sm text-[#ddd6ca] leading-relaxed focus:outline-none focus:border-[#c49a52] resize-none"
          />
        </section>
      </div>

      {/* Manor Location Directory */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#f5efe6]">
              Blackwood Manor — 6 Explorable Locations
            </h2>
            <p className="text-sm text-[#9c9488]">
              Select any wing to examine architectural layouts, surface clues, and concealed compartments.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ROOMS_DATA.map((room) => {
            const totalChecks = room.objects.reduce(
              (acc, obj) => acc + (obj.deepInspectionPrompt ? 2 : 1),
              0
            );
            const completedChecks = room.objects.reduce(
              (acc, obj) => acc + (state.inspectedObjectStages[obj.id] ?? 0),
              0
            );

            return (
              <button
                key={room.id}
                onClick={() => onJumpToLocation(room.id)}
                className="text-left bg-[#14161b] hover:bg-[#191c23] border border-[rgba(231,226,216,0.12)] hover:border-[#c49a52]/60 rounded-md p-5 transition-colors flex flex-col justify-between gap-4 cursor-pointer"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#9c9488] font-mono-tabular">
                    <span>{room.floor}</span>
                    <span>
                      {completedChecks}/{totalChecks} inspections
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#c49a52] shrink-0" />
                    <h3 className="font-display text-xl font-semibold text-[#f5efe6]">
                      {room.name}
                    </h3>
                  </div>
                  <p className="text-xs text-[#aba396] leading-relaxed line-clamp-2">
                    {room.atmosphereDescription}
                  </p>
                </div>

                <div className="text-xs font-medium text-[#c49a52] flex items-center gap-1.5">
                  <span>Enter {room.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Forensic Laboratory Desk */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-semibold text-[#f5efe6]">
            Forensic Laboratory — Examination Requests
          </h2>
          <p className="text-sm text-[#9c9488]">
            Submit physical exhibits for specialist analysis. Note every lab report’s forensic
            limitations—no single test identifies the killer on its own.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {FORENSIC_REQUESTS.map((req) => {
            const hasPrereq = state.discoveredEvidenceIds.includes(req.requiredEvidenceId);
            const isCompleted = state.completedForensicIds.includes(req.id);
            const prereqItem = EVIDENCE_CATALOG[req.requiredEvidenceId];

            return (
              <div
                key={req.id}
                className="bg-[#14161b] border border-[rgba(231,226,216,0.12)] rounded-md p-5 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="text-xs text-[#9c9488] font-mono-tabular">
                      {req.department} · {isCompleted ? req.turnaroundLabel : 'Pending Submission'}
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#f5efe6]">
                      {req.title}
                    </h3>
                  </div>
                  <FlaskConical
                    className={`w-5 h-5 shrink-0 ${
                      isCompleted ? 'text-[#8ec9a9]' : hasPrereq ? 'text-[#c49a52]' : 'text-[#595e69]'
                    }`}
                  />
                </div>

                <p className="text-xs text-[#bcb4a8] leading-relaxed">{req.requestSummary}</p>

                {!hasPrereq ? (
                  <div className="text-xs text-[#7e776d] pt-1">
                    Requires discovery of: <span className="text-[#aba396]">{prereqItem?.title}</span>
                  </div>
                ) : !isCompleted ? (
                  <button
                    onClick={() => onRunForensic(req.id)}
                    className="px-4 py-2 bg-[#8b2635] hover:bg-[#9f2d3e] text-[#f5efe6] text-xs font-medium rounded transition-colors cursor-pointer"
                  >
                    Authorize Forensic Exam ({prereqItem?.title})
                  </button>
                ) : (
                  <div className="space-y-2.5 pt-2 border-t border-[rgba(231,226,216,0.1)]">
                    <div className="text-xs text-[#e7e2d8] leading-relaxed">
                      <span className="font-semibold text-[#8ec9a9]">Findings: </span>
                      {req.findings}
                    </div>
                    <div className="flex items-start gap-2 text-xs text-[#d6b172] bg-[#1d1914] p-2.5 rounded border border-[#c49a52]/30">
                      <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{req.limitations}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
