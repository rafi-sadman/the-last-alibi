import React, { useRef, useState } from 'react';
import { Link2, Plus, Trash2 } from 'lucide-react';
import {
  BoardLink,
  BoardNode,
  BoardRelationType,
  GameState,
  Hypothesis,
  SuspectId
} from '../types/game';
import { EVIDENCE_CATALOG } from '../data/evidence';
import { SUSPECT_LIST, SUSPECTS_DATA } from '../data/suspects';
import { ROOMS_DATA } from '../data/locations';

interface DeductionBoardViewProps {
  state: GameState;
  onAddNode: (node: BoardNode) => void;
  onMoveNode: (nodeId: string, x: number, y: number) => void;
  onRemoveNode: (nodeId: string) => void;
  onAddLink: (link: BoardLink) => void;
  onRemoveLink: (linkId: string) => void;
  onSaveHypothesis: (hypothesis: Hypothesis) => void;
  onDeleteHypothesis: (id: string) => void;
}

const RELATIONS: BoardRelationType[] = [
  'Contradicts',
  'Supports Motive',
  'Establishes Opportunity',
  'Proves Method',
  'Red Herring'
];

export const DeductionBoardView: React.FC<DeductionBoardViewProps> = ({
  state,
  onAddNode,
  onMoveNode,
  onRemoveNode,
  onAddLink,
  onRemoveLink,
  onSaveHypothesis,
  onDeleteHypothesis
}) => {
  const boardRef = useRef<HTMLDivElement | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState<{ dx: number; dy: number }>({ dx: 0, dy: 0 });

  // Add node controls
  const [pinKind, setPinKind] = useState<'suspect' | 'evidence' | 'location'>('suspect');
  const [pinRefId, setPinRefId] = useState<string>('eleanor');

  // Link controls
  const [linkFromId, setLinkFromId] = useState<string>(state.boardNodes[0]?.id ?? '');
  const [linkToId, setLinkToId] = useState<string>(state.boardNodes[1]?.id ?? '');
  const [linkRelation, setLinkRelation] = useState<BoardRelationType>('Contradicts');
  const [linkNote, setLinkNote] = useState<string>('');

  // Hypothesis builder
  const [hypTitle, setHypTitle] = useState('');
  const [hypSuspect, setHypSuspect] = useState<SuspectId | ''>('');
  const [hypNotes, setHypNotes] = useState('');
  const [hypConfidence, setHypConfidence] = useState<Hypothesis['confidence']>('Strong');

  const handleKindChange = (kind: 'suspect' | 'evidence' | 'location') => {
    setPinKind(kind);
    if (kind === 'suspect') setPinRefId(SUSPECT_LIST[0].id);
    if (kind === 'evidence') setPinRefId(state.discoveredEvidenceIds[0] ?? '');
    if (kind === 'location') setPinRefId(ROOMS_DATA[0].id);
  };

  const effectivePinRefId =
    pinKind === 'suspect'
      ? SUSPECT_LIST.some((s) => s.id === pinRefId)
        ? pinRefId
        : SUSPECT_LIST[0].id
      : pinKind === 'evidence'
      ? state.discoveredEvidenceIds.includes(pinRefId)
        ? pinRefId
        : state.discoveredEvidenceIds[0] ?? ''
      : ROOMS_DATA.some((r) => r.id === pinRefId)
      ? pinRefId
      : ROOMS_DATA[0].id;

  const handlePinNode = () => {
    if (!effectivePinRefId) return;
    let label = '';
    let sublabel = '';
    if (pinKind === 'suspect') {
      const s = SUSPECTS_DATA[effectivePinRefId as SuspectId];
      label = s.name;
      sublabel = `Suspect · ${s.role}`;
    } else if (pinKind === 'evidence') {
      if (!state.discoveredEvidenceIds.includes(effectivePinRefId)) return;
      const ev = EVIDENCE_CATALOG[effectivePinRefId];
      if (!ev) return;
      label = ev.title;
      sublabel = `${ev.category} · ${ev.reliability}`;
    } else {
      const rm = ROOMS_DATA.find((r) => r.id === effectivePinRefId);
      if (!rm) return;
      label = rm.name;
      sublabel = rm.floor;
    }

    const offset = (state.boardNodes.length % 5) * 42;
    onAddNode({
      id: `node_${pinKind}_${effectivePinRefId}_${Date.now()}`,
      kind: pinKind,
      refId: effectivePinRefId,
      label,
      sublabel,
      x: 80 + offset,
      y: 70 + ((state.boardNodes.length % 3) * 115)
    });
  };

  const effectiveFromId = state.boardNodes.some((n) => n.id === linkFromId)
    ? linkFromId
    : state.boardNodes[0]?.id ?? '';
  const effectiveToId = state.boardNodes.some((n) => n.id === linkToId)
    ? linkToId
    : state.boardNodes[1]?.id ?? state.boardNodes[0]?.id ?? '';

  const handleCreateLink = () => {
    if (!effectiveFromId || !effectiveToId || effectiveFromId === effectiveToId) return;
    onAddLink({
      id: `link_${Date.now()}`,
      fromNodeId: effectiveFromId,
      toNodeId: effectiveToId,
      relation: linkRelation,
      note: linkNote.trim() || linkRelation
    });
    setLinkNote('');
  };

  const handlePointerDownNode = (e: React.PointerEvent, node: BoardNode) => {
    const rect = boardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setDraggingId(node.id);
    setDragOffset({
      dx: e.clientX - rect.left - node.x,
      dy: e.clientY - rect.top - node.y
    });
  };

  const handlePointerMoveBoard = (e: React.PointerEvent) => {
    if (!draggingId || !boardRef.current) return;
    const rect = boardRef.current.getBoundingClientRect();
    const x = Math.max(12, Math.min(rect.width - 210, e.clientX - rect.left - dragOffset.dx));
    const y = Math.max(12, Math.min(rect.height - 90, e.clientY - rect.top - dragOffset.dy));
    onMoveNode(draggingId, Math.round(x), Math.round(y));
  };

  const handleCreateHypothesis = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hypTitle.trim() || !hypNotes.trim()) return;
    onSaveHypothesis({
      id: `hyp_${Date.now()}`,
      title: hypTitle.trim(),
      suspectId: hypSuspect,
      notes: hypNotes.trim(),
      linkedEvidenceIds: [],
      markedContradictions: state.unlockedContradictionIds,
      confidence: hypConfidence,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    setHypTitle('');
    setHypNotes('');
  };

  const getRelationStroke = (rel: BoardRelationType) => {
    if (rel === 'Contradicts') return '#d95363';
    if (rel === 'Proves Method') return '#8ec9a9';
    if (rel === 'Red Herring') return '#6e7687';
    return '#c49a52';
  };

  return (
    <div className="space-y-8">
      {/* Board Controls */}
      <div className="bg-[#14161b] border border-[rgba(231,226,216,0.12)] rounded-md p-4 grid grid-cols-1 xl:grid-cols-12 gap-4 items-end">
        {/* Pin Card */}
        <div className="xl:col-span-5 space-y-1.5">
          <div className="text-xs font-mono-tabular text-[#c49a52]">PIN CARD TO BOARD</div>
          <div className="flex flex-wrap sm:flex-nowrap gap-2">
            <select
              value={pinKind}
              onChange={(e) => handleKindChange(e.target.value as 'suspect' | 'evidence' | 'location')}
              aria-label="Pin card type"
              className="bg-[#0e1014] border border-[rgba(231,226,216,0.16)] rounded px-2.5 py-2 text-xs text-[#e7e2d8]"
            >
              <option value="suspect">Suspect</option>
              <option value="evidence">Evidence</option>
              <option value="location">Location</option>
            </select>

            <select
              value={effectivePinRefId}
              onChange={(e) => setPinRefId(e.target.value)}
              aria-label="Select item to pin"
              className="flex-1 min-w-0 bg-[#0e1014] border border-[rgba(231,226,216,0.16)] rounded px-2.5 py-2 text-xs text-[#e7e2d8]"
            >
              {pinKind === 'suspect' &&
                SUSPECT_LIST.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              {pinKind === 'evidence' &&
                state.discoveredEvidenceIds.map((id) => (
                  <option key={id} value={id}>
                    {EVIDENCE_CATALOG[id]?.title ?? id}
                  </option>
                ))}
              {pinKind === 'location' &&
                ROOMS_DATA.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
            </select>

            <button
              onClick={handlePinNode}
              className="px-3.5 py-2 bg-[#c49a52] hover:bg-[#d5aa61] text-[#14120f] text-xs font-semibold rounded flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Pin Card</span>
            </button>
          </div>
        </div>

        {/* Connect Two Nodes */}
        <div className="xl:col-span-7 space-y-1.5">
          <div className="text-xs font-mono-tabular text-[#c49a52]">DRAW LOGICAL CONNECTION</div>
          <div className="flex flex-wrap gap-2">
            <select
              value={effectiveFromId}
              onChange={(e) => setLinkFromId(e.target.value)}
              aria-label="Source card"
              className="flex-1 min-w-[130px] bg-[#0e1014] border border-[rgba(231,226,216,0.16)] rounded px-2.5 py-2 text-xs text-[#e7e2d8]"
            >
              {state.boardNodes.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.label}
                </option>
              ))}
            </select>

            <select
              value={linkRelation}
              onChange={(e) => setLinkRelation(e.target.value as BoardRelationType)}
              aria-label="Connection type"
              className="bg-[#0e1014] border border-[rgba(231,226,216,0.16)] rounded px-2.5 py-2 text-xs text-[#e7e2d8]"
            >
              {RELATIONS.map((rel) => (
                <option key={rel} value={rel}>
                  {rel}
                </option>
              ))}
            </select>

            <select
              value={effectiveToId}
              onChange={(e) => setLinkToId(e.target.value)}
              aria-label="Target card"
              className="flex-1 min-w-[130px] bg-[#0e1014] border border-[rgba(231,226,216,0.16)] rounded px-2.5 py-2 text-xs text-[#e7e2d8]"
            >
              {state.boardNodes.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.label}
                </option>
              ))}
            </select>

            <input
              type="text"
              value={linkNote}
              onChange={(e) => setLinkNote(e.target.value)}
              placeholder="Optional note..."
              className="w-36 bg-[#0e1014] border border-[rgba(231,226,216,0.16)] rounded px-2.5 py-2 text-xs text-[#e7e2d8]"
            />

            <button
              onClick={handleCreateLink}
              className="px-3.5 py-2 bg-[#8b2635] hover:bg-[#9f2d3e] text-[#f5efe6] text-xs font-medium rounded flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Link2 className="w-3.5 h-3.5" />
              <span>Connect</span>
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Investigation Corkboard */}
      <div
        ref={boardRef}
        onPointerMove={handlePointerMoveBoard}
        onPointerUp={() => setDraggingId(null)}
        onPointerLeave={() => setDraggingId(null)}
        className="relative w-full h-[500px] cork-board-bg rounded-md border border-[rgba(231,226,216,0.14)] overflow-hidden select-none"
      >
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {state.boardLinks.map((lnk) => {
            const from = state.boardNodes.find((n) => n.id === lnk.fromNodeId);
            const to = state.boardNodes.find((n) => n.id === lnk.toNodeId);
            if (!from || !to) return null;
            const x1 = from.x + 95;
            const y1 = from.y + 34;
            const x2 = to.x + 95;
            const y2 = to.y + 34;
            const mx = (x1 + x2) / 2;
            const my = (y1 + y2) / 2;
            const stroke = getRelationStroke(lnk.relation);

            return (
              <g key={lnk.id}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={stroke}
                  strokeWidth="2"
                  strokeDasharray={lnk.relation === 'Red Herring' ? '5 4' : undefined}
                />
                <rect
                  x={mx - 58}
                  y={my - 10}
                  width="116"
                  height="20"
                  rx="3"
                  fill="#0f1116"
                  stroke={stroke}
                  strokeWidth="1"
                />
                <text
                  x={mx}
                  y={my + 4}
                  textAnchor="middle"
                  fill="#e7e2d8"
                  fontSize="9.5"
                  fontFamily="sans-serif"
                >
                  {lnk.relation}
                </text>
              </g>
            );
          })}
        </svg>

        {state.boardNodes.map((node) => (
          <div
            key={node.id}
            onPointerDown={(e) => handlePointerDownNode(e, node)}
            style={{ left: node.x, top: node.y }}
            className="absolute w-[190px] bg-[#181b22] border border-[rgba(231,226,216,0.22)] hover:border-[#c49a52] rounded p-3 shadow-lg cursor-grab active:cursor-grabbing"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="text-[10px] font-mono-tabular uppercase text-[#c49a52]">
                {node.kind}
              </div>
              <button
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => onRemoveNode(node.id)}
                aria-label={`Remove ${node.label}`}
                className="text-[#7d776e] hover:text-[#e39aa5] cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="text-xs font-semibold text-[#f5efe6] mt-0.5 leading-snug">
              {node.label}
            </div>
            <div className="text-[11px] text-[#9c9488] mt-0.5 truncate">{node.sublabel}</div>
          </div>
        ))}
      </div>

      {/* Active Links List + Hypothesis Builder */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-5 bg-[#14161b] border border-[rgba(231,226,216,0.12)] rounded-md p-5 space-y-4">
          <h2 className="font-display text-2xl font-semibold text-[#f5efe6]">
            Save Working Hypothesis
          </h2>
          <form onSubmit={handleCreateHypothesis} className="space-y-3">
            <input
              type="text"
              value={hypTitle}
              onChange={(e) => setHypTitle(e.target.value)}
              placeholder="Hypothesis title (e.g., Sealed study contradicts physical assault)"
              className="w-full bg-[#0e1014] border border-[rgba(231,226,216,0.14)] rounded px-3 py-2 text-xs text-[#e7e2d8]"
            />

            <div className="grid grid-cols-2 gap-2">
              <select
                value={hypSuspect}
                onChange={(e) => setHypSuspect(e.target.value as SuspectId | '')}
                aria-label="Suspected culprit"
                className="bg-[#0e1014] border border-[rgba(231,226,216,0.14)] rounded px-2.5 py-2 text-xs text-[#e7e2d8]"
              >
                <option value="">Suspect (Optional)</option>
                {SUSPECT_LIST.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>

              <select
                value={hypConfidence}
                onChange={(e) => setHypConfidence(e.target.value as Hypothesis['confidence'])}
                aria-label="Confidence level"
                className="bg-[#0e1014] border border-[rgba(231,226,216,0.14)] rounded px-2.5 py-2 text-xs text-[#e7e2d8]"
              >
                <option value="Tentative">Tentative</option>
                <option value="Strong">Strong</option>
                <option value="Primary Theory">Primary Theory</option>
              </select>
            </div>

            <textarea
              value={hypNotes}
              onChange={(e) => setHypNotes(e.target.value)}
              rows={3}
              placeholder="Summarize motive, method, and how contradictions support this theory..."
              className="w-full bg-[#0e1014] border border-[rgba(231,226,216,0.14)] rounded p-3 text-xs text-[#e7e2d8] resize-none"
            />

            <button
              type="submit"
              className="px-4 py-2 bg-[#8b2635] hover:bg-[#9f2d3e] text-[#f5efe6] text-xs font-medium rounded cursor-pointer"
            >
              Record Hypothesis
            </button>
          </form>
        </section>

        <section className="lg:col-span-7 space-y-4">
          {/* Saved Hypotheses */}
          <div className="bg-[#14161b] border border-[rgba(231,226,216,0.12)] rounded-md p-5 space-y-3">
            <h2 className="font-display text-2xl font-semibold text-[#f5efe6]">
              Saved Hypotheses &amp; Board Connections
            </h2>

            {state.hypotheses.length === 0 ? (
              <p className="text-xs text-[#9c9488]">
                No saved hypotheses yet. Use the form on the left to record theories as your
                evidence grows.
              </p>
            ) : (
              <div className="space-y-2.5">
                {state.hypotheses.map((h) => (
                  <div
                    key={h.id}
                    className="bg-[#0e1014] border border-[rgba(231,226,216,0.1)] rounded p-3.5 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-sm font-semibold text-[#f5efe6]">{h.title}</div>
                      <div className="flex items-center gap-3 text-xs font-mono-tabular text-[#c49a52]">
                        <span>{h.confidence}</span>
                        <button
                          onClick={() => onDeleteHypothesis(h.id)}
                          aria-label="Delete hypothesis"
                          className="text-[#8f877c] hover:text-[#e39aa5] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    {h.suspectId && (
                      <div className="text-xs text-[#e39aa5]">
                        Prime Suspect: {SUSPECTS_DATA[h.suspectId].name}
                      </div>
                    )}
                    <p className="text-xs text-[#cbc3b6] leading-relaxed">{h.notes}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Active Connections Table */}
            {state.boardLinks.length > 0 && (
              <div className="pt-3 border-t border-[rgba(231,226,216,0.1)] space-y-2">
                <div className="text-xs font-mono-tabular text-[#9c9488]">
                  BOARD CONNECTIONS ({state.boardLinks.length})
                </div>
                {state.boardLinks.map((lnk) => {
                  const from = state.boardNodes.find((n) => n.id === lnk.fromNodeId);
                  const to = state.boardNodes.find((n) => n.id === lnk.toNodeId);
                  if (!from || !to) return null;
                  return (
                    <div
                      key={lnk.id}
                      className="flex items-center justify-between gap-3 text-xs bg-[#0e1014] px-3 py-2 rounded border border-[rgba(231,226,216,0.08)]"
                    >
                      <span className="text-[#ddd6ca] truncate">
                        {from.label} <span className="text-[#c49a52]">—[{lnk.relation}]→</span>{' '}
                        {to.label}
                      </span>
                      <button
                        onClick={() => onRemoveLink(lnk.id)}
                        className="text-[#8f877c] hover:text-[#e39aa5] cursor-pointer shrink-0"
                        aria-label="Delete connection"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
