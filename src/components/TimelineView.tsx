import React, { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Clock, GitCompare } from 'lucide-react';
import { GameState } from '../types/game';
import { TIMELINE_CONFLICT_PAIRS, TIMELINE_EVENTS } from '../data/timeline';
import { SUSPECT_LIST, SUSPECTS_DATA } from '../data/suspects';

interface TimelineViewProps {
  state: GameState;
  onVerifyConflict: (conflictId: string) => void;
  onSetTodChoice: (choice: string) => void;
}

const TOD_CHOICES = [
  { id: '9:32', label: '~9:32 PM (Immediately following Daniel’s heated argument)' },
  { id: '9:52', label: '~9:52 PM (During the Rear Iron Gate perimeter trip)' },
  {
    id: '10:14',
    label: '~10:12–10:15 PM (After 10:04 PM safe PIN opening, matching gastric & desk ink evidence)'
  },
  { id: '10:40', label: '~10:40 PM (Moments before Arthur knocked on the study door)' }
];

export const TimelineView: React.FC<TimelineViewProps> = ({
  state,
  onVerifyConflict,
  onSetTodChoice
}) => {
  const visibleEvents = useMemo(
    () =>
      TIMELINE_EVENTS.filter(
        (ev) => !ev.requiredEvidenceId || state.discoveredEvidenceIds.includes(ev.requiredEvidenceId)
      ).sort((a, b) => a.sortMinutes - b.sortMinutes),
    [state.discoveredEvidenceIds]
  );

  const [eventAId, setEventAId] = useState<string>(visibleEvents[0]?.id ?? '');
  const [eventBId, setEventBId] = useState<string>(visibleEvents[1]?.id ?? '');
  const [compareResult, setCompareResult] = useState<{
    isConflict: boolean;
    message: string;
  } | null>(null);

  const effectiveEventAId = visibleEvents.some((e) => e.id === eventAId)
    ? eventAId
    : visibleEvents[0]?.id ?? '';
  const effectiveEventBId = visibleEvents.some((e) => e.id === eventBId)
    ? eventBId
    : visibleEvents[1]?.id ?? visibleEvents[0]?.id ?? '';

  const handleCompare = () => {
    if (!effectiveEventAId || !effectiveEventBId || effectiveEventAId === effectiveEventBId) {
      setCompareResult({
        isConflict: false,
        message: 'Select two distinct timeline events to test for physical or chronological impossibility.'
      });
      return;
    }

    const isDiscoveryVsSafe =
      (effectiveEventAId === 'tl_discovery' && effectiveEventBId === 'tl_safe_opened') ||
      (effectiveEventBId === 'tl_discovery' && effectiveEventAId === 'tl_safe_opened');

    const isDiscoveryVsMop =
      (effectiveEventAId === 'tl_discovery' && effectiveEventBId === 'tl_arthur_mop') ||
      (effectiveEventBId === 'tl_discovery' && effectiveEventAId === 'tl_arthur_mop');

    const isCapsuleVsChess =
      (effectiveEventAId === 'tl_capsule_swallowed' && effectiveEventBId === 'tl_chess_alibi') ||
      (effectiveEventBId === 'tl_capsule_swallowed' && effectiveEventAId === 'tl_chess_alibi');

    const match =
      TIMELINE_CONFLICT_PAIRS.find(
        (pair) =>
          (pair.eventAId === effectiveEventAId && pair.eventBId === effectiveEventBId) ||
          (pair.eventBId === effectiveEventAId && pair.eventAId === effectiveEventBId)
      ) ??
      (isDiscoveryVsSafe
        ? TIMELINE_CONFLICT_PAIRS.find((pair) => pair.id === 'conf_daniel_vs_safe')
        : isDiscoveryVsMop
        ? TIMELINE_CONFLICT_PAIRS.find((pair) => pair.id === 'conf_mop_vs_dry_boots')
        : isCapsuleVsChess
        ? TIMELINE_CONFLICT_PAIRS.find((pair) => pair.id === 'conf_chess_vs_capsule')
        : undefined);

    if (match) {
      onVerifyConflict(match.id);
      setCompareResult({
        isConflict: true,
        message: match.explanation
      });
    } else {
      setCompareResult({
        isConflict: false,
        message:
          'No direct chronological impossibility detected between those two specific entries. Try comparing Daniel’s row, the chess alibi, or hallway mopping against safe telemetry and trace forensics.'
      });
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Row: Event Conflict Comparator + Time of Death Hypothesis */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <section className="lg:col-span-7 bg-[#14161b] border border-[rgba(231,226,216,0.12)] rounded-md p-6 space-y-4">
          <div className="flex items-center gap-2">
            <GitCompare className="w-4 h-4 text-[#c49a52]" />
            <h2 className="font-display text-2xl font-semibold text-[#f5efe6]">
              Timeline Conflict Comparator
            </h2>
          </div>
          <p className="text-xs text-[#aba396] leading-relaxed">
            Cross-examine two logged events to expose impossible alibis or contradictory claims.
            Discovering digital safe logs, pillbox evidence, and trace comparisons unlocks decisive
            pairs.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <select
              value={effectiveEventAId}
              onChange={(e) => setEventAId(e.target.value)}
              aria-label="First timeline event"
              className="bg-[#0e1014] border border-[rgba(231,226,216,0.16)] rounded px-3 py-2 text-xs text-[#e7e2d8]"
            >
              {visibleEvents.map((ev) => (
                <option key={ev.id} value={ev.id}>
                  [{ev.time}] {ev.title}
                </option>
              ))}
            </select>

            <select
              value={effectiveEventBId}
              onChange={(e) => setEventBId(e.target.value)}
              aria-label="Second timeline event"
              className="bg-[#0e1014] border border-[rgba(231,226,216,0.16)] rounded px-3 py-2 text-xs text-[#e7e2d8]"
            >
              {visibleEvents.map((ev) => (
                <option key={ev.id} value={ev.id}>
                  [{ev.time}] {ev.title}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={handleCompare}
              className="px-4 py-2 bg-[#8b2635] hover:bg-[#9f2d3e] text-[#f5efe6] text-xs font-medium rounded transition-colors cursor-pointer"
            >
              Compare Selected Events
            </button>
            <span className="text-xs font-mono-tabular text-[#9c9488]">
              Verified Impossibilities: {state.verifiedTimelineConflicts.length}/
              {TIMELINE_CONFLICT_PAIRS.length}
            </span>
          </div>

          {compareResult && (
            <div
              className={`p-3.5 rounded border text-xs leading-relaxed flex items-start gap-2.5 ${
                compareResult.isConflict
                  ? 'bg-[#211316] border-[#8b2635] text-[#f4e2e5]'
                  : 'bg-[#0e1014] border-[rgba(231,226,216,0.12)] text-[#cbc3b6]'
              }`}
            >
              {compareResult.isConflict ? (
                <AlertTriangle className="w-4 h-4 text-[#c49a52] shrink-0 mt-0.5" />
              ) : (
                <Clock className="w-4 h-4 text-[#8f877c] shrink-0 mt-0.5" />
              )}
              <span>{compareResult.message}</span>
            </div>
          )}

          {state.verifiedTimelineConflicts.length > 0 && (
            <div className="space-y-2 pt-2 border-t border-[rgba(231,226,216,0.1)]">
              <div className="text-[11px] font-mono-tabular text-[#8ec9a9]">
                CONFIRMED TIMELINE CONTRADICTIONS
              </div>
              {TIMELINE_CONFLICT_PAIRS.filter((p) =>
                state.verifiedTimelineConflicts.includes(p.id)
              ).map((p) => (
                <div
                  key={p.id}
                  className="text-xs text-[#e2dcd0] bg-[#101614] border border-[#3a6354] rounded p-2.5 flex items-start gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#8ec9a9] shrink-0 mt-0.5" />
                  <span>{p.explanation}</span>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Working Time of Death Selector */}
        <section className="lg:col-span-5 bg-[#14161b] border border-[rgba(231,226,216,0.12)] rounded-md p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <h2 className="font-display text-2xl font-semibold text-[#f5efe6]">
              Working Time-of-Death Determination
            </h2>
            <p className="text-xs text-[#aba396] leading-relaxed">
              Record your working conclusion for when Adrian Blackwood actually died. Cross-check
              initial guesses against digital safe activity, gastric pathology, and desk ink clues.
            </p>

            <div className="space-y-2 pt-1">
              {TOD_CHOICES.map((c) => {
                const selected = state.playerTimeOfDeathChoice === c.id;
                return (
                  <button
                    key={c.id}
                    onClick={() => onSetTodChoice(c.id)}
                    className={`w-full text-left p-3 rounded border text-xs transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#8b2635]/20 border-[#c49a52] text-[#f5efe6] font-medium'
                        : 'bg-[#0e1014] border-[rgba(231,226,216,0.1)] text-[#bcb4a8] hover:border-[rgba(231,226,216,0.28)]'
                    }`}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      {/* Chronological Event Feed */}
      <section className="bg-[#14161b] border border-[rgba(231,226,216,0.12)] rounded-md p-6 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#f5efe6]">
              Reconstructed Chronology (4:00 PM – 10:50 PM)
            </h2>
            <p className="text-xs text-[#9c9488]">
              Shows {visibleEvents.length} of {TIMELINE_EVENTS.length} milestone events unlocked by
              your current discoveries.
            </p>
          </div>
        </div>

        <div className="divide-y divide-[rgba(231,226,216,0.08)]">
          {visibleEvents.map((ev) => (
            <div
              key={ev.id}
              className="py-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-start"
            >
              <div className="md:col-span-2 font-mono-tabular text-sm font-semibold text-[#c49a52]">
                {ev.time}
              </div>
              <div className="md:col-span-3 space-y-0.5">
                <div className="text-sm font-semibold text-[#f5efe6]">{ev.title}</div>
                <div className="text-xs text-[#8f877c]">
                  {ev.location} · {ev.sourceType}
                </div>
              </div>
              <div className="md:col-span-5 text-xs text-[#d1c9bd] leading-relaxed">
                {ev.description}
              </div>
              <div className="md:col-span-2 text-xs text-[#9c9488] md:text-right">
                {ev.involvedSuspects.length > 0
                  ? ev.involvedSuspects.map((sid) => SUSPECTS_DATA[sid].name.split(' ')[0]).join(', ')
                  : 'Telemetry / Victim'}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Suspect Alibi Matrix */}
      <section className="bg-[#14161b] border border-[rgba(231,226,216,0.12)] rounded-md p-6 space-y-4 overflow-x-auto">
        <h2 className="font-display text-2xl font-semibold text-[#f5efe6]">
          Suspect Movement &amp; Alibi Matrix
        </h2>
        <table className="w-full text-left border-collapse min-w-[760px]">
          <thead>
            <tr className="border-b border-[rgba(231,226,216,0.14)] text-xs font-mono-tabular text-[#c49a52]">
              <th className="py-3 pr-4">Suspect</th>
              <th className="py-3 px-4">8:15 – 9:15 PM</th>
              <th className="py-3 px-4">9:15 – 10:00 PM</th>
              <th className="py-3 pl-4">10:00 – 10:45 PM</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[rgba(231,226,216,0.08)] text-xs">
            {SUSPECT_LIST.map((s) => {
              const asked1 = (state.askedTopics[s.id] ?? []).includes('alibi_20:15_21:15');
              const asked2 = (state.askedTopics[s.id] ?? []).includes('alibi_21:15_22:00');
              const asked3 = (state.askedTopics[s.id] ?? []).includes('alibi_22:00_22:45');

              return (
                <tr key={s.id} className="align-top">
                  <td className="py-3.5 pr-4 font-semibold text-[#f5efe6] whitespace-nowrap">
                    {s.name}
                    <div className="text-[11px] font-normal text-[#8f877c]">{s.role}</div>
                  </td>
                  <td className="py-3.5 px-4 text-[#cbc3b6] leading-relaxed">
                    {asked1 ? s.alibiResponses['20:15_21:15'] : 'Probe 8:15–9:15 PM in Suspects view.'}
                  </td>
                  <td className="py-3.5 px-4 text-[#cbc3b6] leading-relaxed">
                    {asked2 ? s.alibiResponses['21:15_22:00'] : 'Probe 9:15–10:00 PM in Suspects view.'}
                  </td>
                  <td className="py-3.5 pl-4 text-[#cbc3b6] leading-relaxed">
                    {asked3 ? s.alibiResponses['22:00_22:45'] : 'Probe 10:00–10:45 PM in Suspects view.'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
    </div>
  );
};
