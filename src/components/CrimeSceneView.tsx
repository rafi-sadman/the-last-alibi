import React, { useEffect, useState } from 'react';
import { CheckCircle2, Eye, FlaskConical, Search } from 'lucide-react';
import { GameState, InteractiveObject, LocationId, NavTabId } from '../types/game';
import { ROOMS_DATA } from '../data/locations';
import { EVIDENCE_CATALOG } from '../data/evidence';
import { FORENSIC_REQUESTS } from '../data/forensics';
import { RoomDioramaSVG } from './RoomDioramaSVG';

interface CrimeSceneViewProps {
  state: GameState;
  onSelectLocation: (loc: LocationId) => void;
  onInspectObject: (objectId: string, stage: 1 | 2, evidenceId?: string) => void;
  onRunForensic: (forensicId: string) => void;
  onNavigateTab: (tab: NavTabId) => void;
}

export const CrimeSceneView: React.FC<CrimeSceneViewProps> = ({
  state,
  onSelectLocation,
  onInspectObject,
  onRunForensic,
  onNavigateTab
}) => {
  const activeRoom = ROOMS_DATA.find((r) => r.id === state.activeLocation) ?? ROOMS_DATA[0];
  const [selectedObjId, setSelectedObjId] = useState<string | null>(
    activeRoom.objects[0]?.id ?? null
  );
  const [heroError, setHeroError] = useState(false);

  useEffect(() => {
    const room = ROOMS_DATA.find((r) => r.id === state.activeLocation) ?? ROOMS_DATA[0];
    setSelectedObjId((prev) =>
      room.objects.some((o) => o.id === prev) ? prev : (room.objects[0]?.id ?? null)
    );
  }, [state.activeLocation]);

  const handleRoomSwitch = (locId: LocationId) => {
    onSelectLocation(locId);
    const nextRoom = ROOMS_DATA.find((r) => r.id === locId);
    setSelectedObjId(nextRoom?.objects[0]?.id ?? null);
  };

  const selectedObj: InteractiveObject | undefined =
    activeRoom.objects.find((o) => o.id === selectedObjId) ?? activeRoom.objects[0];

  const currentStage = selectedObj ? state.inspectedObjectStages[selectedObj.id] ?? 0 : 0;
  const surfaceEv =
    selectedObj?.surfaceEvidenceId ? EVIDENCE_CATALOG[selectedObj.surfaceEvidenceId] : undefined;
  const deepEv =
    selectedObj?.deepEvidenceId ? EVIDENCE_CATALOG[selectedObj.deepEvidenceId] : undefined;

  const renderForensicAction = (evidenceId?: string) => {
    if (!evidenceId) return null;
    const item = EVIDENCE_CATALOG[evidenceId];
    if (!item?.forensicRequestId) return null;
    const req = FORENSIC_REQUESTS.find((r) => r.id === item.forensicRequestId);
    if (
      !req ||
      req.requiredEvidenceId !== evidenceId ||
      !state.discoveredEvidenceIds.includes(req.requiredEvidenceId)
    ) {
      return null;
    }
    const reqId = req.id;
    const done = state.completedForensicIds.includes(reqId);
    if (done) {
      return (
        <button
          onClick={() => onNavigateTab('evidence_room')}
          className="text-xs text-[#8ec9a9] hover:underline flex items-center gap-1.5 cursor-pointer pt-1"
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Forensic lab report completed — view in Evidence Room</span>
        </button>
      );
    }
    return (
      <button
        onClick={() => onRunForensic(reqId)}
        className="mt-2 px-3 py-1.5 bg-[#8b2635]/25 hover:bg-[#8b2635]/40 border border-[#8b2635] text-[#f5efe6] text-xs font-medium rounded flex items-center gap-2 transition-colors cursor-pointer"
      >
        <FlaskConical className="w-3.5 h-3.5 text-[#c49a52]" />
        <span>Submit Exhibit for Forensic Lab Analysis</span>
      </button>
    );
  };

  return (
    <div className="space-y-6">
      {/* Segmented Location Tabs */}
      <div
        role="tablist"
        aria-label="Manor locations"
        className="flex flex-wrap items-center gap-2 bg-[#14161b] p-1.5 rounded-md border border-[rgba(231,226,216,0.1)]"
      >
        {ROOMS_DATA.map((room) => {
          const isActive = room.id === activeRoom.id;
          const total = room.objects.reduce(
            (acc, o) => acc + (o.deepInspectionPrompt ? 2 : 1),
            0
          );
          const done = room.objects.reduce(
            (acc, o) => acc + (state.inspectedObjectStages[o.id] ?? 0),
            0
          );

          return (
            <button
              key={room.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => handleRoomSwitch(room.id)}
              className={`px-3.5 py-2 rounded text-xs font-medium transition-colors cursor-pointer whitespace-nowrap flex items-center gap-2 ${
                isActive
                  ? 'bg-[#8b2635] text-[#f5efe6]'
                  : 'text-[#aba396] hover:text-[#f5efe6] hover:bg-[#1c1f27]'
              }`}
            >
              <span>{room.name}</span>
              <span className="font-mono-tabular opacity-80">
                {done}/{total}
              </span>
            </button>
          );
        })}
      </div>

      {/* Room Header + Optional Study Photograph */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <div className="text-xs text-[#c49a52] font-mono-tabular">{activeRoom.subtitle}</div>
              <h2 className="font-display text-3xl font-semibold text-[#f5efe6]">
                {activeRoom.name}
              </h2>
            </div>
            <div className="text-xs text-[#9c9488]">
              Click numbered markers below to examine objects
            </div>
          </div>

          <RoomDioramaSVG
            locationId={activeRoom.id}
            objects={activeRoom.objects}
            selectedObjectId={selectedObj?.id ?? null}
            inspectedStages={state.inspectedObjectStages}
            onSelectObject={(obj) => setSelectedObjId(obj.id)}
          />

          <p className="text-sm text-[#bcb4a8] leading-relaxed">{activeRoom.atmosphereDescription}</p>

          {/* Study Crime Scene Photo */}
          {activeRoom.heroImage && (
            <div className="bg-[#14161b] border border-[rgba(231,226,216,0.12)] rounded-md overflow-hidden">
              <div className="grid grid-cols-1 sm:grid-cols-12 items-stretch">
                <div className="sm:col-span-5 relative min-h-[150px] bg-[#0e1014]">
                  {!heroError ? (
                    <img
                      src={activeRoom.heroImage}
                      alt="Police evidence photograph of Adrian Blackwood’s private study"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-[#8f877c] p-4">
                      Crime Scene Plate — Private Study
                    </div>
                  )}
                </div>
                <div className="sm:col-span-7 p-4 flex flex-col justify-center space-y-1.5">
                  <div className="text-xs font-mono-tabular text-[#c49a52]">
                    CRIME SCENE PHOTOGRAPH · 11:05 PM
                  </div>
                  <p className="text-xs text-[#cbc3b6] leading-relaxed">
                    Wide-angle capture taken immediately after Arthur and Daniel forced the oak
                    door. Note the banker lamp lit over the ink-smudged blotter, the upright
                    stoppered decanter beside a shattered crystal tumbler, and the rain-streaked
                    sash window bolted on the left.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Inspection Drawer */}
        <aside className="lg:col-span-4 bg-[#14161b] border border-[rgba(231,226,216,0.12)] rounded-md p-5 space-y-5">
          <div className="space-y-1 border-b border-[rgba(231,226,216,0.1)] pb-3">
            <div className="text-xs text-[#9c9488] font-mono-tabular">
              OBJECT INSPECTION ({activeRoom.objects.length} POINTS)
            </div>
            {/* Quick object list pills-free */}
            <div className="flex flex-wrap gap-1.5 pt-2">
              {activeRoom.objects.map((o, idx) => {
                const st = state.inspectedObjectStages[o.id] ?? 0;
                const active = selectedObj?.id === o.id;
                return (
                  <button
                    key={o.id}
                    onClick={() => setSelectedObjId(o.id)}
                    className={`px-2.5 py-1 rounded text-xs cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#c49a52] text-[#151310] font-semibold'
                        : 'bg-[#1c1f27] text-[#cbc3b6] hover:bg-[#252934]'
                    }`}
                  >
                    0{idx + 1}. {o.shortLabel}
                    {st > 0 ? ' ✓' : ''}
                  </button>
                );
              })}
            </div>
          </div>

          {selectedObj && (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <h3 className="font-display text-2xl font-semibold text-[#f5efe6]">
                  {selectedObj.name}
                </h3>
                <p className="text-xs text-[#aba396] leading-relaxed">
                  {selectedObj.surfaceDescription}
                </p>
              </div>

              {/* Stage 1: Surface Inspection */}
              {currentStage < 1 ? (
                <button
                  onClick={() =>
                    onInspectObject(selectedObj.id, 1, selectedObj.surfaceEvidenceId)
                  }
                  className="w-full py-2.5 px-4 bg-[#8b2635] hover:bg-[#9f2d3e] text-[#f5efe6] text-xs font-medium rounded transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  <span>Examine Closely</span>
                </button>
              ) : (
                <div className="space-y-2.5 bg-[#0e1014] p-4 rounded border border-[rgba(231,226,216,0.1)]">
                  <div className="text-[11px] font-mono-tabular text-[#c49a52]">
                    SURFACE EXAMINATION RESULT
                  </div>
                  <p className="text-xs text-[#e2dcd0] leading-relaxed">
                    {selectedObj.surfaceOutcome}
                  </p>
                  {surfaceEv && (
                    <div className="pt-1 text-xs text-[#8ec9a9] font-medium">
                      Exhibit Logged: {surfaceEv.title}
                    </div>
                  )}
                  {renderForensicAction(selectedObj.surfaceEvidenceId)}
                </div>
              )}

              {/* Stage 2: Deep / Hidden Inspection */}
              {currentStage >= 1 && selectedObj.deepInspectionPrompt && (
                <>
                  {currentStage < 2 ? (
                    <button
                      onClick={() =>
                        onInspectObject(selectedObj.id, 2, selectedObj.deepEvidenceId)
                      }
                      className="w-full py-2.5 px-4 bg-[#1c2029] hover:bg-[#252a36] border border-[#c49a52]/60 text-[#f5efe6] text-xs font-medium rounded transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Search className="w-4 h-4 text-[#c49a52]" />
                      <span>{selectedObj.deepInspectionPrompt}</span>
                    </button>
                  ) : (
                    <div className="space-y-2.5 bg-[#151215] p-4 rounded border border-[#8b2635]/50">
                      <div className="text-[11px] font-mono-tabular text-[#e39aa5]">
                        CONCEALED FINDING UNCOVERED
                      </div>
                      <p className="text-xs text-[#eee7dc] leading-relaxed">
                        {selectedObj.deepOutcome}
                      </p>
                      {deepEv && (
                        <div className="pt-1 text-xs text-[#8ec9a9] font-medium">
                          Exhibit Logged: {deepEv.title}
                        </div>
                      )}
                      {renderForensicAction(selectedObj.deepEvidenceId)}
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};
