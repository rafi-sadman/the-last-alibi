import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Eye, Gavel, Lock, XCircle } from 'lucide-react';
import { AccusationEvaluation, AccusationSubmission, GameState, SuspectId } from '../types/game';
import {
  HIDDEN_TRUTH,
  METHOD_OPTIONS,
  MOTIVE_OPTIONS,
  OPPORTUNITY_OPTIONS
} from '../data/mysteryTruth';
import { SUSPECT_LIST, SUSPECTS_DATA } from '../data/suspects';
import { EVIDENCE_CATALOG } from '../data/evidence';
import { TIMELINE_EVENTS } from '../data/timeline';

interface FinalAccusationViewProps {
  state: GameState;
  onSubmitAccusation: (submission: AccusationSubmission) => AccusationEvaluation;
  onReturnToInvestigation: () => void;
  onRestartCase: () => void;
}

export const FinalAccusationView: React.FC<FinalAccusationViewProps> = ({
  state,
  onSubmitAccusation,
  onReturnToInvestigation,
  onRestartCase
}) => {
  const [suspectId, setSuspectId] = useState<SuspectId | ''>('');
  const [motiveKey, setMotiveKey] = useState<string>('');
  const [methodKey, setMethodKey] = useState<string>('');
  const [opportunityKey, setOpportunityKey] = useState<string>('');
  const [selectedAnchors, setSelectedAnchors] = useState<string[]>([]);
  const [selectedEvidence, setSelectedEvidence] = useState<string[]>([]);
  const [selectedRedHerrings, setSelectedRedHerrings] = useState<string[]>([]);
  const [writtenExplanation, setWrittenExplanation] = useState<string>('');
  const [forceUnsealTruth, setForceUnsealTruth] = useState(false);

  const latestEval = state.accusationHistory[state.accusationHistory.length - 1] ?? null;
  const isSolved = state.accusationHistory.some((a) => a.isSolved);
  const showFullTruth = isSolved || forceUnsealTruth;

  const discoveredItems = state.discoveredEvidenceIds
    .map((id) => EVIDENCE_CATALOG[id])
    .filter(Boolean);

  const visibleTimelineAnchors = TIMELINE_EVENTS.filter(
    (ev) => !ev.requiredEvidenceId || state.discoveredEvidenceIds.includes(ev.requiredEvidenceId)
  );

  const toggleItem = (list: string[], setList: (next: string[]) => void, id: string) => {
    setList(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!suspectId || !motiveKey || !methodKey || !opportunityKey) return;
    onSubmitAccusation({
      suspectId,
      motiveKey,
      methodKey,
      opportunityKey,
      selectedTimelineAnchors: selectedAnchors,
      supportingEvidenceIds: selectedEvidence,
      selectedRedHerrings,
      writtenExplanation
    });
  };

  const canSubmit = Boolean(suspectId && motiveKey && methodKey && opportunityKey);

  return (
    <div className="space-y-8">
      {/* Evaluation Result Banner (shown after submitting) */}
      {latestEval && (
        <section
          className={`rounded-md border p-6 space-y-5 ${
            latestEval.isSolved
              ? 'bg-[#101a16] border-[#4c8c72]'
              : 'bg-[#1d1215] border-[#8b2635]'
          }`}
        >
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[rgba(231,226,216,0.12)] pb-4">
            <div className="space-y-1">
              <div className="text-xs font-mono-tabular text-[#c49a52]">
                PROSECUTOR REVIEW · SUBMITTED AT {latestEval.submittedAt}
              </div>
              <h2 className="font-display text-3xl font-semibold text-[#f5efe6]">
                {latestEval.prosecutorVerdictTitle}
              </h2>
            </div>
            <div className="text-right font-mono-tabular">
              <div className="text-xs text-[#9c9488]">INVESTIGATION SCORE</div>
              <div className="text-3xl font-bold text-[#f5efe6]">{latestEval.score} / 100</div>
            </div>
          </div>

          <p className="text-sm text-[#e2dcd0] leading-relaxed">
            {latestEval.prosecutorVerdictSummary}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="bg-[#0e1014]/70 p-4 rounded border border-[rgba(231,226,216,0.1)] space-y-2">
              <div className="font-semibold text-[#8ec9a9] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>Correct Deductions</span>
              </div>
              {latestEval.correctDeductions.length === 0 ? (
                <p className="text-[#8f877c]">None established in this submission.</p>
              ) : (
                <ul className="space-y-1.5 text-[#d6cec2] list-disc pl-4">
                  {latestEval.correctDeductions.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}
            </div>

            <div className="bg-[#0e1014]/70 p-4 rounded border border-[rgba(231,226,216,0.1)] space-y-2">
              <div className="font-semibold text-[#ff9ea8] flex items-center gap-1.5">
                <XCircle className="w-4 h-4" />
                <span>Incorrect Deductions &amp; Flaws</span>
              </div>
              {latestEval.incorrectDeductions.length === 0 ? (
                <p className="text-[#8f877c]">No flawed primary claims detected.</p>
              ) : (
                <ul className="space-y-1.5 text-[#e8ccd0] list-disc pl-4">
                  {latestEval.incorrectDeductions.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}
            </div>

            <div className="bg-[#0e1014]/70 p-4 rounded border border-[rgba(231,226,216,0.1)] space-y-2">
              <div className="font-semibold text-[#c49a52] flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" />
                <span>Missing Evidence &amp; Gaps</span>
              </div>
              {latestEval.missingEvidence.length === 0 ? (
                <p className="text-[#8f877c]">All critical evidence links included.</p>
              ) : (
                <ul className="space-y-1.5 text-[#d6cec2] list-disc pl-4">
                  {latestEval.missingEvidence.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}
            </div>

            <div className="bg-[#0e1014]/70 p-4 rounded border border-[rgba(231,226,216,0.1)] space-y-2">
              <div className="font-semibold text-[#c49a52] flex items-center gap-1.5">
                <Lock className="w-4 h-4" />
                <span>Unsupported Assumptions</span>
              </div>
              {latestEval.unsupportedAssumptions.length === 0 ? (
                <p className="text-[#8f877c]">No unsupported red herrings cited as murder proof.</p>
              ) : (
                <ul className="space-y-1.5 text-[#d6cec2] list-disc pl-4">
                  {latestEval.unsupportedAssumptions.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {!latestEval.isSolved && !showFullTruth && (
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onReturnToInvestigation}
                className="px-4 py-2 bg-[#c49a52] hover:bg-[#d5aa61] text-[#14120f] text-xs font-semibold rounded cursor-pointer"
              >
                Return to Investigation
              </button>
              <button
                onClick={() => setForceUnsealTruth(true)}
                className="px-4 py-2 border border-[rgba(231,226,216,0.22)] text-[#bcb4a8] hover:text-[#f5efe6] text-xs rounded flex items-center gap-1.5 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Concede &amp; Unseal Master Case File</span>
              </button>
            </div>
          )}
        </section>
      )}

      {/* Unsealed Truth (ONLY visible once solved or explicitly conceded after failed attempt) */}
      {showFullTruth && (
        <section className="paper-dossier rounded-md p-6 md:p-8 border border-[#c8b99f] space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#b9aa90] pb-3">
            <div>
              <div className="font-mono-tabular text-xs font-semibold text-[#661f29]">
                UNSEALED MASTER CASE TRUTH · BLACKWOOD MANOR
              </div>
              <h2 className="font-display text-3xl font-bold text-[#1d1a16]">
                Murderer: {SUSPECTS_DATA[HIDDEN_TRUTH.murdererId].name}
              </h2>
            </div>
            <button
              onClick={onRestartCase}
              className="px-4 py-2 bg-[#1d1a16] text-[#f5efe6] text-xs font-medium rounded cursor-pointer"
            >
              Start Fresh Case
            </button>
          </div>

          <p className="text-sm text-[#2c251e] leading-relaxed">
            {HIDDEN_TRUTH.fullCaseExplanation}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-[#2d2720]">
            <div className="p-4 bg-[#dfd2bc] rounded border border-[#baa98c] space-y-1.5">
              <div className="font-bold text-[#5f1d27]">Real Time of Death &amp; TOD Manipulation</div>
              <p className="font-semibold">{HIDDEN_TRUTH.realTimeOfDeath}</p>
              <p>{HIDDEN_TRUTH.timeOfDeathManipulation}</p>
            </div>
            <div className="p-4 bg-[#dfd2bc] rounded border border-[#baa98c] space-y-1.5">
              <div className="font-bold text-[#5f1d27]">Locked-Room Method</div>
              <p>{HIDDEN_TRUTH.lockedRoomExplanation}</p>
            </div>
          </div>

          <div className="space-y-2 text-xs text-[#2d2720]">
            <div className="font-bold text-[#5f1d27]">Two Major Case Twists</div>
            {HIDDEN_TRUTH.twists.map((t, i) => (
              <p key={i} className="leading-relaxed">
                • {t}
              </p>
            ))}
          </div>

          <div className="space-y-2 border-t border-[#b9aa90] pt-4">
            <div className="font-bold text-xs text-[#5f1d27]">Complete Hidden Chronology</div>
            <div className="space-y-1.5 text-xs text-[#2d2720]">
              {HIDDEN_TRUTH.realChronology.map((item, idx) => (
                <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <span className="sm:col-span-2 font-mono-tabular font-semibold">{item.time}</span>
                  <span className="sm:col-span-3 font-semibold">{item.actor}</span>
                  <span className="sm:col-span-7">{item.event}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7-Part Formal Indictment Form */}
      {!isSolved && (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-[#14161b] border border-[rgba(231,226,216,0.12)] rounded-md p-6 space-y-6">
            <div className="space-y-1 border-b border-[rgba(231,226,216,0.1)] pb-4">
              <div className="flex items-center gap-2">
                <Gavel className="w-5 h-5 text-[#c49a52]" />
                <h2 className="font-display text-3xl font-semibold text-[#f5efe6]">
                  Formal Homicide Indictment Dossier
                </h2>
              </div>
              <p className="text-xs text-[#9c9488]">
                The Grand Jury evaluates your complete reasoning—not merely a guess at the culprit.
                Complete all seven sections before submitting.
              </p>
            </div>

            {/* 1. Suspected Murderer */}
            <div className="space-y-2.5">
              <label className="block text-sm font-semibold text-[#f5efe6]">
                1. Suspected Murderer
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
                {SUSPECT_LIST.map((s) => (
                  <button
                    type="button"
                    key={s.id}
                    onClick={() => setSuspectId(s.id)}
                    className={`p-3 rounded border text-left transition-colors cursor-pointer ${
                      suspectId === s.id
                        ? 'bg-[#8b2635]/25 border-[#c49a52] text-[#f5efe6]'
                        : 'bg-[#0e1014] border-[rgba(231,226,216,0.12)] text-[#cbc3b6] hover:border-[rgba(231,226,216,0.28)]'
                    }`}
                  >
                    <div className="text-xs font-semibold">{s.name}</div>
                    <div className="text-[11px] text-[#8f877c]">{s.role}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Primary Motive */}
            <div className="space-y-2.5">
              <label className="block text-sm font-semibold text-[#f5efe6]">
                2. Primary Motive
              </label>
              <div className="space-y-2">
                {MOTIVE_OPTIONS.map((opt) => (
                  <button
                    type="button"
                    key={opt.id}
                    onClick={() => setMotiveKey(opt.id)}
                    className={`w-full text-left p-3 rounded border text-xs transition-colors cursor-pointer ${
                      motiveKey === opt.id
                        ? 'bg-[#8b2635]/20 border-[#c49a52] text-[#f5efe6]'
                        : 'bg-[#0e1014] border-[rgba(231,226,216,0.1)] text-[#cbc3b6]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Murder Method & Locked-Room Concealment */}
            <div className="space-y-2.5">
              <label className="block text-sm font-semibold text-[#f5efe6]">
                3. Murder Method &amp; Locked-Room Explanation
              </label>
              <div className="space-y-2">
                {METHOD_OPTIONS.map((opt) => (
                  <button
                    type="button"
                    key={opt.id}
                    onClick={() => setMethodKey(opt.id)}
                    className={`w-full text-left p-3 rounded border text-xs transition-colors cursor-pointer ${
                      methodKey === opt.id
                        ? 'bg-[#8b2635]/20 border-[#c49a52] text-[#f5efe6]'
                        : 'bg-[#0e1014] border-[rgba(231,226,216,0.1)] text-[#cbc3b6]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Window of Opportunity */}
            <div className="space-y-2.5">
              <label className="block text-sm font-semibold text-[#f5efe6]">
                4. Genuine Opportunity &amp; Time-of-Death Window
              </label>
              <div className="space-y-2">
                {OPPORTUNITY_OPTIONS.map((opt) => (
                  <button
                    type="button"
                    key={opt.id}
                    onClick={() => setOpportunityKey(opt.id)}
                    className={`w-full text-left p-3 rounded border text-xs transition-colors cursor-pointer ${
                      opportunityKey === opt.id
                        ? 'bg-[#8b2635]/20 border-[#c49a52] text-[#f5efe6]'
                        : 'bg-[#0e1014] border-[rgba(231,226,216,0.1)] text-[#cbc3b6]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 5. Reconstructed Timeline Anchors */}
            <div className="space-y-2.5">
              <label className="block text-sm font-semibold text-[#f5efe6]">
                5. Key Reconstructed Timeline Anchors (Select pivotal milestones)
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {visibleTimelineAnchors.map((ev) => {
                  const checked = selectedAnchors.includes(ev.id);
                  return (
                    <button
                      type="button"
                      key={ev.id}
                      onClick={() => toggleItem(selectedAnchors, setSelectedAnchors, ev.id)}
                      className={`text-left p-2.5 rounded border text-xs transition-colors cursor-pointer ${
                        checked
                          ? 'bg-[#1f2622] border-[#6ea88f] text-[#f5efe6]'
                          : 'bg-[#0e1014] border-[rgba(231,226,216,0.1)] text-[#aba396]'
                      }`}
                    >
                      <span className="font-mono-tabular text-[#c49a52]">{ev.time}</span> ·{' '}
                      {ev.title}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 6. Supporting Evidence */}
            <div className="space-y-2.5">
              <label className="block text-sm font-semibold text-[#f5efe6]">
                6. Primary Supporting Exhibits (Select from your logged Evidence Room)
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 max-h-64 overflow-y-auto pr-1">
                {discoveredItems.map((item) => {
                  const checked = selectedEvidence.includes(item.id);
                  return (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => toggleItem(selectedEvidence, setSelectedEvidence, item.id)}
                      className={`text-left p-2.5 rounded border text-xs transition-colors cursor-pointer ${
                        checked
                          ? 'bg-[#1f2622] border-[#6ea88f] text-[#f5efe6]'
                          : 'bg-[#0e1014] border-[rgba(231,226,216,0.1)] text-[#aba396]'
                      }`}
                    >
                      <div className="font-medium truncate">{item.title}</div>
                      <div className="text-[11px] text-[#8f877c]">
                        {item.category} · {item.reliability}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 7. Red Herrings & Contradiction Explanation */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-[#f5efe6]">
                7. Identify Major Red Herrings &amp; Explain Contradictions
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 max-h-48 overflow-y-auto pr-1">
                {discoveredItems.map((item) => {
                  const checked = selectedRedHerrings.includes(item.id);
                  return (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() =>
                        toggleItem(selectedRedHerrings, setSelectedRedHerrings, item.id)
                      }
                      className={`text-left p-2 rounded border text-xs transition-colors cursor-pointer ${
                        checked
                          ? 'bg-[#2a1f16] border-[#c49a52] text-[#f5efe6]'
                          : 'bg-[#0e1014] border-[rgba(231,226,216,0.1)] text-[#aba396]'
                      }`}
                    >
                      {item.title}
                    </button>
                  );
                })}
              </div>

              <textarea
                value={writtenExplanation}
                onChange={(e) => setWrittenExplanation(e.target.value)}
                rows={4}
                placeholder="Explain how the sealed study (oak door & sash window), 10:04 PM safe PIN, clean brandy screen, 9:15–10:15 PM chess alibi, and unrelated secrets fit together..."
                className="w-full bg-[#0e1014] border border-[rgba(231,226,216,0.16)] rounded p-3.5 text-xs text-[#e7e2d8] leading-relaxed focus:outline-none focus:border-[#c49a52]"
              />
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(231,226,216,0.1)]">
              <div className="text-xs text-[#9c9488]">
                {!canSubmit
                  ? 'Select Suspect, Motive, Method, and Opportunity to enable filing.'
                  : 'Ready for Crown Prosecutor review.'}
              </div>
              <button
                type="submit"
                disabled={!canSubmit}
                className="px-6 py-3 bg-[#8b2635] hover:bg-[#a12d3e] disabled:opacity-40 text-[#f5efe6] text-sm font-medium rounded transition-colors cursor-pointer"
              >
                Submit Final Indictment
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
};
