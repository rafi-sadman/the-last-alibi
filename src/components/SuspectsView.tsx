import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, FileText, MessageSquare, ShieldAlert } from 'lucide-react';
import {
  DialogueTopicId,
  GameState,
  SuspectId,
  TimeBlockId
} from '../types/game';
import { SUSPECT_LIST, SUSPECTS_DATA } from '../data/suspects';
import { EVIDENCE_CATALOG } from '../data/evidence';

interface SuspectsViewProps {
  state: GameState;
  onSelectSuspect: (id: SuspectId) => void;
  onAskTopic: (suspectId: SuspectId, topicId: DialogueTopicId, label: string) => void;
  onProbeAlibi: (suspectId: SuspectId, blockId: TimeBlockId, label: string) => void;
  onPresentEvidence: (suspectId: SuspectId, evidenceId: string) => void;
  onChallengeContradiction: (
    suspectId: SuspectId,
    claimedStatementId: string,
    evidenceId: string
  ) => { matched: boolean; message: string };
}

const TOPICS: { id: DialogueTopicId; label: string }[] = [
  { id: 'whereabouts', label: 'Full Evening Movements' },
  { id: 'relationship', label: 'Relationship With Adrian' },
  { id: 'last_seen', label: 'Last Seen Alive' },
  { id: 'secret_probe', label: 'Press Private Motives' },
  { id: 'others_opinion', label: 'Account of Other Suspects' }
];

const TIME_BLOCKS: { id: TimeBlockId; label: string }[] = [
  { id: '20:15_21:15', label: '8:15 – 9:15 PM' },
  { id: '21:15_22:00', label: '9:15 – 10:00 PM' },
  { id: '22:00_22:45', label: '10:00 – 10:45 PM' }
];

export const SuspectsView: React.FC<SuspectsViewProps> = ({
  state,
  onSelectSuspect,
  onAskTopic,
  onProbeAlibi,
  onPresentEvidence,
  onChallengeContradiction
}) => {
  const suspect = SUSPECTS_DATA[state.activeSuspect];
  const [portraitErrors, setPortraitErrors] = useState<Record<string, boolean>>({});
  const [interrogationMode, setInterrogationMode] = useState<
    'topics' | 'alibis' | 'evidence' | 'challenge'
  >('topics');
  const [selectedEvidenceId, setSelectedEvidenceId] = useState<string>(
    state.discoveredEvidenceIds[0] ?? ''
  );
  const [challengeStatementId, setChallengeStatementId] = useState<string>(
    suspect.initialStatements[0]?.id ?? ''
  );
  const [challengeEvidenceId, setChallengeEvidenceId] = useState<string>(
    state.discoveredEvidenceIds[0] ?? ''
  );
  const [challengeFeedback, setChallengeFeedback] = useState<string | null>(null);

  const handleSuspectChange = (id: SuspectId) => {
    onSelectSuspect(id);
    const next = SUSPECTS_DATA[id];
    setChallengeStatementId(next.initialStatements[0]?.id ?? '');
    setChallengeFeedback(null);
  };

  const conversation = state.conversations[suspect.id] ?? [];
  const discoveredItems = state.discoveredEvidenceIds
    .map((id) => EVIDENCE_CATALOG[id])
    .filter(Boolean);

  const effectiveSelectedEvidenceId = discoveredItems.some((i) => i.id === selectedEvidenceId)
    ? selectedEvidenceId
    : discoveredItems[0]?.id ?? '';
  const effectiveChallengeStatementId = suspect.initialStatements.some(
    (s) => s.id === challengeStatementId
  )
    ? challengeStatementId
    : suspect.initialStatements[0]?.id ?? '';
  const effectiveChallengeEvidenceId = discoveredItems.some((i) => i.id === challengeEvidenceId)
    ? challengeEvidenceId
    : discoveredItems[0]?.id ?? '';

  const suspectContradictions = suspect.contradictions.filter((c) =>
    state.unlockedContradictionIds.includes(c.id)
  );

  const handleChallengeSubmit = () => {
    if (!effectiveChallengeStatementId || !effectiveChallengeEvidenceId) return;
    const result = onChallengeContradiction(
      suspect.id,
      effectiveChallengeStatementId,
      effectiveChallengeEvidenceId
    );
    setChallengeFeedback(result.message);
  };

  return (
    <div className="space-y-6">
      {/* 5 Suspect Selector Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {SUSPECT_LIST.map((s) => {
          const isActive = s.id === suspect.id;
          const brokenCount = s.contradictions.filter((c) =>
            state.unlockedContradictionIds.includes(c.id)
          ).length;

          return (
            <button
              key={s.id}
              onClick={() => handleSuspectChange(s.id)}
              className={`text-left rounded-md border p-3 transition-colors cursor-pointer flex items-center gap-3 ${
                isActive
                  ? 'bg-[#8b2635]/20 border-[#8b2635] text-[#f5efe6]'
                  : 'bg-[#14161b] border-[rgba(231,226,216,0.12)] hover:border-[rgba(231,226,216,0.28)] text-[#cbc3b6]'
              }`}
            >
              <div className="w-11 h-14 rounded overflow-hidden bg-[#0e1014] shrink-0 border border-[rgba(231,226,216,0.14)]">
                {!portraitErrors[s.id] ? (
                  <img
                    src={s.portrait}
                    alt={s.name}
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitErrors((prev) => ({ ...prev, [s.id]: true }))}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs font-display text-[#c49a52]">
                    {s.name[0]}
                  </div>
                )}
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold truncate">{s.name}</div>
                <div className="text-xs text-[#9c9488] truncate">{s.role}</div>
                {brokenCount > 0 && (
                  <div className="text-[11px] text-[#e39aa5] font-mono-tabular pt-0.5">
                    {brokenCount} contradicted
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Split: Suspect Dossier vs Interrogation Chamber */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Suspect Intelligence Profile */}
        <section className="lg:col-span-5 bg-[#14161b] border border-[rgba(231,226,216,0.12)] rounded-md p-5 space-y-5">
          <div className="flex gap-4 items-start">
            <div className="w-28 h-36 rounded overflow-hidden bg-[#0e1014] border border-[rgba(231,226,216,0.16)] shrink-0">
              {!portraitErrors[suspect.id] ? (
                <img
                  src={suspect.portrait}
                  alt={`Portrait of ${suspect.name}`}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setPortraitErrors((prev) => ({ ...prev, [suspect.id]: true }))
                  }
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center font-display text-3xl text-[#c49a52]">
                  {suspect.name[0]}
                </div>
              )}
            </div>

            <div className="space-y-1.5 min-w-0">
              <div className="text-xs font-mono-tabular text-[#c49a52]">
                AGE {suspect.age} · {suspect.role.toUpperCase()}
              </div>
              <h2 className="font-display text-2xl font-semibold text-[#f5efe6]">
                {suspect.name}
              </h2>
              <p className="text-xs text-[#bcb4a8] leading-relaxed">{suspect.personality}</p>
            </div>
          </div>

          <div className="space-y-3 text-xs border-t border-[rgba(231,226,216,0.1)] pt-4">
            <div>
              <div className="font-semibold text-[#e7e2d8] mb-0.5">Personal History</div>
              <p className="text-[#aba396] leading-relaxed">{suspect.personalHistory}</p>
            </div>
            <div>
              <div className="font-semibold text-[#e7e2d8] mb-0.5">Relationship With Victim</div>
              <p className="text-[#aba396] leading-relaxed">{suspect.relationshipWithVictim}</p>
            </div>
            <div>
              <div className="font-semibold text-[#c49a52] mb-0.5">Known Motive Lead</div>
              <p className="text-[#d6cec2] leading-relaxed">{suspect.knownMotiveLead}</p>
            </div>
          </div>

          {/* Recorded Statement Ledger */}
          <div className="space-y-2.5 border-t border-[rgba(231,226,216,0.1)] pt-4">
            <div className="text-xs font-mono-tabular text-[#9c9488]">
              OFFICIAL STATEMENT RECORD
            </div>
            <div className="space-y-2">
              {suspect.initialStatements.map((st) => {
                const brokenBy = suspect.contradictions.find(
                  (c) =>
                    c.claimedStatementId === st.id &&
                    state.unlockedContradictionIds.includes(c.id)
                );
                const statusLabel = brokenBy ? 'Refuted' : st.status;

                return (
                  <div
                    key={st.id}
                    className={`p-3 rounded border text-xs space-y-1 ${
                      brokenBy
                        ? 'bg-[#211316] border-[#8b2635]/70'
                        : 'bg-[#0e1014] border-[rgba(231,226,216,0.1)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 font-mono-tabular">
                      <span className="text-[#c49a52]">{st.timeWindow}</span>
                      <span
                        className={
                          statusLabel === 'Refuted'
                            ? 'text-[#ff9ea8] font-semibold'
                            : statusLabel === 'Corroborated'
                            ? 'text-[#8ec9a9]'
                            : 'text-[#9c9488]'
                        }
                      >
                        {statusLabel}
                      </span>
                    </div>
                    <p className="text-[#ddd6ca] leading-relaxed">{st.claim}</p>
                    {brokenBy && (
                      <p className="text-[#e39aa5] pt-1 text-[11px]">
                        Contradiction Exposed: {brokenBy.loggedNote}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Right: Interrogation Chamber */}
        <section className="lg:col-span-7 bg-[#14161b] border border-[rgba(231,226,216,0.12)] rounded-md flex flex-col overflow-hidden">
          {/* Controls Header */}
          <div className="p-4 border-b border-[rgba(231,226,216,0.1)] space-y-4 bg-[#171a21]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#c49a52]" />
                <h3 className="font-display text-xl font-semibold text-[#f5efe6]">
                  Interrogation Transcript — {suspect.name}
                </h3>
              </div>
              <span className="text-xs text-[#9c9488] font-mono-tabular">
                {conversation.length} exchanges
              </span>
            </div>

            {/* Action Mode Segmented Tabs */}
            <div className="flex flex-wrap gap-1.5 bg-[#0e1014] p-1 rounded border border-[rgba(231,226,216,0.1)]">
              {(
                [
                  { id: 'topics', label: 'Question Topics' },
                  { id: 'alibis', label: 'Probe Alibi Windows' },
                  { id: 'evidence', label: 'Present Evidence' },
                  { id: 'challenge', label: 'Challenge Statement' }
                ] as const
              ).map((mode) => (
                <button
                  key={mode.id}
                  onClick={() => {
                    setInterrogationMode(mode.id);
                    setChallengeFeedback(null);
                  }}
                  className={`px-3 py-1.5 rounded text-xs font-medium transition-colors cursor-pointer ${
                    interrogationMode === mode.id
                      ? 'bg-[#8b2635] text-[#f5efe6]'
                      : 'text-[#aba396] hover:text-[#f5efe6]'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>

            {/* Active Mode Controls */}
            {interrogationMode === 'topics' && (
              <div className="flex flex-wrap gap-2">
                {TOPICS.map((t) => {
                  const asked = (state.askedTopics[suspect.id] ?? []).includes(`topic_${t.id}`);
                  return (
                    <button
                      key={t.id}
                      onClick={() => onAskTopic(suspect.id, t.id, t.label)}
                      className={`px-3 py-1.5 rounded text-xs border transition-colors cursor-pointer ${
                        asked
                          ? 'bg-[#1c1f27] border-[rgba(231,226,216,0.1)] text-[#8f877c]'
                          : 'bg-[#1e222b] hover:bg-[#272c38] border-[#c49a52]/40 text-[#f5efe6]'
                      }`}
                    >
                      {t.label} {asked ? '✓' : ''}
                    </button>
                  );
                })}
              </div>
            )}

            {interrogationMode === 'alibis' && (
              <div className="flex flex-wrap gap-2">
                {TIME_BLOCKS.map((b) => {
                  const asked = (state.askedTopics[suspect.id] ?? []).includes(`alibi_${b.id}`);
                  return (
                    <button
                      key={b.id}
                      onClick={() => onProbeAlibi(suspect.id, b.id, b.label)}
                      className={`px-3 py-1.5 rounded text-xs font-mono-tabular border transition-colors cursor-pointer ${
                        asked
                          ? 'bg-[#1c1f27] border-[rgba(231,226,216,0.1)] text-[#8f877c]'
                          : 'bg-[#1e222b] hover:bg-[#272c38] border-[#c49a52]/40 text-[#f5efe6]'
                      }`}
                    >
                      {b.label} {asked ? '✓' : ''}
                    </button>
                  );
                })}
              </div>
            )}

            {interrogationMode === 'evidence' && (
              <div className="flex flex-col sm:flex-row gap-2">
                <select
                  value={effectiveSelectedEvidenceId}
                  onChange={(e) => setSelectedEvidenceId(e.target.value)}
                  aria-label="Select discovered evidence to present"
                  className="flex-1 bg-[#0e1014] border border-[rgba(231,226,216,0.18)] rounded px-3 py-2 text-xs text-[#e7e2d8] focus:outline-none focus:border-[#c49a52]"
                >
                  {discoveredItems.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.title} ({item.category})
                    </option>
                  ))}
                </select>
                <button
                  onClick={() =>
                    effectiveSelectedEvidenceId &&
                    onPresentEvidence(suspect.id, effectiveSelectedEvidenceId)
                  }
                  disabled={!effectiveSelectedEvidenceId}
                  className="px-4 py-2 bg-[#c49a52] hover:bg-[#d5aa61] disabled:opacity-40 text-[#14120f] text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Present Exhibit</span>
                </button>
              </div>
            )}

            {interrogationMode === 'challenge' && (
              <div className="space-y-2.5 bg-[#111318] p-3.5 rounded border border-[rgba(231,226,216,0.12)]">
                <div className="text-xs text-[#c49a52]">
                  Select a statement to refute and pair it with contradicting discovered evidence:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <select
                    value={effectiveChallengeStatementId}
                    onChange={(e) => setChallengeStatementId(e.target.value)}
                    aria-label="Select suspect claim to challenge"
                    className="bg-[#0e1014] border border-[rgba(231,226,216,0.18)] rounded px-2.5 py-2 text-xs text-[#e7e2d8]"
                  >
                    {suspect.initialStatements.map((st) => (
                      <option key={st.id} value={st.id}>
                        [{st.timeWindow}] {st.claim.slice(0, 56)}...
                      </option>
                    ))}
                  </select>
                  <select
                    value={effectiveChallengeEvidenceId}
                    onChange={(e) => setChallengeEvidenceId(e.target.value)}
                    aria-label="Select contradicting evidence"
                    className="bg-[#0e1014] border border-[rgba(231,226,216,0.18)] rounded px-2.5 py-2 text-xs text-[#e7e2d8]"
                  >
                    {discoveredItems.map((item) => (
                      <option key={item.id} value={item.id}>
                        Exhibit: {item.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <button
                    onClick={handleChallengeSubmit}
                    className="px-4 py-2 bg-[#8b2635] hover:bg-[#a12c3d] text-[#f5efe6] text-xs font-medium rounded transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Confront Contradiction</span>
                  </button>
                  {suspectContradictions.length > 0 && (
                    <span className="text-xs text-[#8ec9a9] flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{suspectContradictions.length} contradiction(s) logged</span>
                    </span>
                  )}
                </div>
                {challengeFeedback && (
                  <div className="text-xs text-[#e7d8c3] bg-[#1a1618] p-2.5 rounded border border-[#c49a52]/40">
                    {challengeFeedback}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Scrollable Transcript */}
          <div className="p-5 space-y-4 max-h-[520px] overflow-y-auto bg-[#0f1115]">
            {conversation.map((entry) => {
              const isDetective = entry.speaker === 'Detective';
              return (
                <div
                  key={entry.id}
                  className={`flex flex-col space-y-1 ${
                    isDetective ? 'items-end' : 'items-start'
                  }`}
                >
                  <div className="flex items-center gap-2 text-[11px] text-[#8f877c] font-mono-tabular">
                    <span>{entry.speaker}</span>
                    <span aria-hidden="true">·</span>
                    <span>{entry.timestamp}</span>
                    {entry.contradictionTriggered && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#ff9ea8]">CONTRADICTION EXPOSED</span>
                      </>
                    )}
                  </div>
                  <div
                    className={`max-w-[90%] rounded-md px-4 py-3 text-xs md:text-sm leading-relaxed border ${
                      entry.contradictionTriggered
                        ? 'bg-[#241317] border-[#8b2635] text-[#f7e7ea]'
                        : isDetective
                        ? 'bg-[#1d212a] border-[rgba(231,226,216,0.16)] text-[#e7e2d8]'
                        : 'bg-[#15181f] border-[rgba(231,226,216,0.1)] text-[#dad3c7]'
                    }`}
                  >
                    {entry.text}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Knowledge Boundary Notice */}
          <div className="px-5 py-2.5 bg-[#121419] border-t border-[rgba(231,226,216,0.08)] flex items-center gap-2 text-[11px] text-[#8f877c]">
            <ShieldAlert className="w-3.5 h-3.5 text-[#c49a52] shrink-0" />
            <span>
              Suspects only react to exhibits you have physically logged in the Evidence Room.
            </span>
          </div>
        </section>
      </div>
    </div>
  );
};
