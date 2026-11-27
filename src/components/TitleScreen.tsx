import React, { useState } from 'react';
import { ArrowRight, BookOpen, RotateCcw } from 'lucide-react';
import { GameState } from '../types/game';
import { EVIDENCE_LIST } from '../data/evidence';

interface TitleScreenProps {
  savedState: GameState | null;
  onStartNew: () => void;
  onResume: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  savedState,
  onStartNew,
  onResume
}) => {
  const [imgError, setImgError] = useState(false);
  const [showBriefing, setShowBriefing] = useState(false);

  const hasMeaningfulProgress = Boolean(
    savedState &&
      (savedState.discoveredEvidenceIds.length > 1 ||
        Object.keys(savedState.inspectedObjectStages).length > 0 ||
        savedState.completedForensicIds.length > 0 ||
        savedState.unlockedContradictionIds.length > 0 ||
        savedState.verifiedTimelineConflicts.length > 0 ||
        savedState.hypotheses.length > 0 ||
        Object.keys(savedState.evidenceNotes).length > 0 ||
        Object.values(savedState.askedTopics).some((arr) => arr.length > 0) ||
        savedState.accusationHistory.length > 0)
  );

  return (
    <div className="min-h-screen bg-[#0d0e11] text-[#e7e2d8] flex flex-col justify-between relative overflow-hidden">
      {/* Background atmospheric hero layer */}
      <div className="absolute inset-0 z-0">
        {!imgError ? (
          <img
            src="/src/assets/images/manor_study_crime_scene_1795780096103.jpg"
            alt="Adrian Blackwood’s locked private study at Blackwood Manor on a rainy November night"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover opacity-35"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#191519] via-[#0d0e11] to-[#1a1316]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0e11] via-[#0d0e11]/85 to-[#0d0e11]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0e11] via-transparent to-[#0d0e11]/70" />
      </div>

      {/* Main Content */}
      <main className="relative z-10 max-w-6xl w-full mx-auto px-6 md:px-12 py-12 md:py-16 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <div className="text-xs tracking-[0.18em] text-[#c49a52] uppercase font-medium">
              Homicide Division · Case Dossier BM-1117
            </div>

            <h1 className="font-display text-5xl md:text-7xl font-semibold tracking-tight text-[#f5efe6] leading-[1.02] text-balance">
              The Last Alibi
            </h1>

            <p className="text-base md:text-lg text-[#cbc3b6] max-w-xl leading-relaxed">
              At 10:45 PM on November 17, industrialist Adrian Blackwood was found dead inside his
              locked private study at Blackwood Manor. Five people were inside the house. Every
              alibi sounds plausible—and at least three of them are hiding secrets.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-[#9c9488] font-mono-tabular">
              <span>6 Explorable Locations</span>
              <span aria-hidden="true">·</span>
              <span>5 Suspect Interrogations</span>
              <span aria-hidden="true">·</span>
              <span>{EVIDENCE_LIST.length} Evidence Exhibits</span>
              <span aria-hidden="true">·</span>
              <span>Forensic &amp; Timeline Analysis</span>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              {hasMeaningfulProgress && (
                <button
                  onClick={onResume}
                  className="px-6 py-3 bg-[#8b2635] hover:bg-[#9f2d3e] text-[#f5efe6] text-sm font-medium rounded-md transition-colors flex items-center gap-2.5 cursor-pointer whitespace-nowrap"
                >
                  <span>Resume Investigation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}

              <button
                onClick={onStartNew}
                className={`px-6 py-3 text-sm font-medium rounded-md transition-colors flex items-center gap-2.5 cursor-pointer whitespace-nowrap ${
                  hasMeaningfulProgress
                    ? 'bg-[#1a1d24] hover:bg-[#232730] text-[#e7e2d8] border border-[rgba(231,226,216,0.2)]'
                    : 'bg-[#8b2635] hover:bg-[#9f2d3e] text-[#f5efe6]'
                }`}
              >
                {hasMeaningfulProgress ? (
                  <>
                    <RotateCcw className="w-4 h-4" />
                    <span>Begin New Case</span>
                  </>
                ) : (
                  <>
                    <span>Open Investigation</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <button
                onClick={() => setShowBriefing((prev) => !prev)}
                className="px-4 py-3 text-sm text-[#c49a52] hover:text-[#dfb56b] transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="w-4 h-4" />
                <span>{showBriefing ? 'Hide Police Briefing' : 'Read Police Briefing'}</span>
              </button>
            </div>

            {hasMeaningfulProgress && savedState && (
              <p className="text-xs text-[#9c9488] font-mono-tabular">
                Saved progress: {savedState.discoveredEvidenceIds.length} of {EVIDENCE_LIST.length}{' '}
                exhibits logged · {savedState.completedForensicIds.length} forensic reports completed
              </p>
            )}
          </div>

          {/* Right Dossier Card */}
          <div className="lg:col-span-5 flex items-center">
            <div className="paper-dossier rounded-md p-6 md:p-8 w-full border border-[#c8b99f] space-y-5">
              <div className="flex items-center justify-between border-b border-[#b9aa90] pb-3">
                <span className="font-mono-tabular text-xs font-semibold tracking-wider text-[#5f1d27]">
                  PRELIMINARY DISPATCH · 11:15 PM
                </span>
                <span className="font-mono-tabular text-xs text-[#595045]">NOV 17</span>
              </div>

              <div className="space-y-2">
                <h2 className="font-display text-2xl font-bold text-[#1d1a16]">
                  Victim: Adrian Blackwood, 58
                </h2>
                <p className="text-sm text-[#39322b] leading-relaxed">
                  Chairman of Blackwood Precision Foundry. Discovered at 10:45 PM after butler
                  Arthur Collins and son Daniel forced the oak study door. The brass key remained in
                  the interior keyhole.
                </p>
              </div>

              <div className="border-t border-[#c4b59b] pt-4 space-y-2 text-xs text-[#3f372f]">
                <div className="flex justify-between gap-4">
                  <span className="font-semibold">Initial Medical Claim</span>
                  <span>Acute Cardiac Arrest (~10:15 PM)</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="font-semibold">Physical Anomaly</span>
                  <span>Shattered crystal tumbler; bolted inside</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="font-semibold">Assigned Suspects</span>
                  <span>Wife, Son, Secretary, Butler, Physician</span>
                </div>
              </div>

              {showBriefing && (
                <div className="border-t border-[#c4b59b] pt-4 text-xs text-[#2d2720] space-y-2 leading-relaxed">
                  <p className="font-semibold text-[#5f1d27]">Detective’s Mandate:</p>
                  <p>
                    Inspect all six manor locations closely—many objects conceal secondary details.
                    Submit physical exhibits to the Forensic Lab, cross-check suspect alibis against
                    digital telemetry, and expose contradictions during interrogation before filing a
                    formal indictment.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
