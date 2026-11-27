import { useEffect, useState } from 'react';
import {
  AccusationEvaluation,
  AccusationSubmission,
  BoardLink,
  BoardNode,
  DialogueTopicId,
  EvidenceTag,
  GameState,
  Hypothesis,
  LocationId,
  NavTabId,
  SuspectId,
  TimeBlockId
} from './types/game';
import {
  clearSavedGameState,
  createInitialGameState,
  loadSavedGameState,
  saveGameState
} from './utils/storage';
import { FORENSIC_REQUESTS } from './data/forensics';
import { SUSPECTS_DATA } from './data/suspects';
import { EVIDENCE_CATALOG } from './data/evidence';
import { evaluateAccusation } from './utils/evaluation';
import { TitleScreen } from './components/TitleScreen';
import { NavigationShell } from './components/NavigationShell';
import { CaseFilesView } from './components/CaseFilesView';
import { CrimeSceneView } from './components/CrimeSceneView';
import { SuspectsView } from './components/SuspectsView';
import { EvidenceRoomView } from './components/EvidenceRoomView';
import { TimelineView } from './components/TimelineView';
import { DeductionBoardView } from './components/DeductionBoardView';
import { FinalAccusationView } from './components/FinalAccusationView';

function currentTimeLabel() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function App() {
  const [savedSnapshot, setSavedSnapshot] = useState<GameState | null>(() => loadSavedGameState());
  const [gameState, setGameState] = useState<GameState>(() => {
    const existing = loadSavedGameState();
    return existing ? { ...existing, phase: 'TITLE' } : createInitialGameState();
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (gameState.phase !== 'TITLE') {
      saveGameState(gameState);
      setSavedSnapshot(gameState);
    }
  }, [gameState]);

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 4200);
    return () => clearTimeout(t);
  }, [toastMessage]);

  const showToast = (msg: string) => setToastMessage(msg);

  const handleStartNew = () => {
    clearSavedGameState();
    const fresh = { ...createInitialGameState(), phase: 'PLAYING' as const };
    setGameState(fresh);
    setSavedSnapshot(fresh);
    saveGameState(fresh);
  };

  const handleResume = () => {
    if (savedSnapshot) {
      const alreadySolved = savedSnapshot.accusationHistory.some((a) => a.isSolved);
      setGameState({ ...savedSnapshot, phase: alreadySolved ? 'CASE_CLOSED' : 'PLAYING' });
    } else {
      setGameState((prev) => ({
        ...prev,
        phase: prev.accusationHistory.some((a) => a.isSolved) ? 'CASE_CLOSED' : 'PLAYING'
      }));
    }
  };

  const handleRestartCase = () => {
    clearSavedGameState();
    const fresh = { ...createInitialGameState(), phase: 'PLAYING' as const };
    setGameState(fresh);
    setSavedSnapshot(fresh);
    saveGameState(fresh);
    showToast('Investigation reset. Starting fresh at 11:15 PM.');
  };

  const handleInspectObject = (objectId: string, stage: 1 | 2, evidenceId?: string) => {
    const validEvidenceId = evidenceId && EVIDENCE_CATALOG[evidenceId] ? evidenceId : undefined;
    const isNewEvidence = Boolean(
      validEvidenceId && !gameState.discoveredEvidenceIds.includes(validEvidenceId)
    );

    setGameState((prev) => {
      const nextStages = {
        ...prev.inspectedObjectStages,
        [objectId]: Math.max(prev.inspectedObjectStages[objectId] ?? 0, stage) as 1 | 2
      };
      const alreadyHas = validEvidenceId
        ? prev.discoveredEvidenceIds.includes(validEvidenceId)
        : true;
      const nextEvidence =
        validEvidenceId && !alreadyHas
          ? [...prev.discoveredEvidenceIds, validEvidenceId]
          : prev.discoveredEvidenceIds;

      return {
        ...prev,
        inspectedObjectStages: nextStages,
        discoveredEvidenceIds: nextEvidence
      };
    });

    if (isNewEvidence && validEvidenceId) {
      const ev = EVIDENCE_CATALOG[validEvidenceId];
      if (ev) showToast(`New Exhibit Logged: ${ev.title}`);
    }
  };

  const handleRunForensic = (forensicId: string) => {
    const req = FORENSIC_REQUESTS.find((r) => r.id === forensicId);
    if (!req) return;

    if (!gameState.discoveredEvidenceIds.includes(req.requiredEvidenceId)) {
      const prereq = EVIDENCE_CATALOG[req.requiredEvidenceId];
      showToast(`Requires logged exhibit first: ${prereq?.title ?? req.requiredEvidenceId}`);
      return;
    }

    if (gameState.completedForensicIds.includes(forensicId)) return;

    setGameState((prev) => {
      if (!prev.discoveredEvidenceIds.includes(req.requiredEvidenceId)) return prev;
      if (prev.completedForensicIds.includes(forensicId)) return prev;
      const nextForensics = [...prev.completedForensicIds, forensicId];
      const nextEv = prev.discoveredEvidenceIds.includes(req.unlockedEvidenceId)
        ? prev.discoveredEvidenceIds
        : [...prev.discoveredEvidenceIds, req.unlockedEvidenceId];
      return {
        ...prev,
        completedForensicIds: nextForensics,
        discoveredEvidenceIds: nextEv
      };
    });
    const unlocked = EVIDENCE_CATALOG[req.unlockedEvidenceId];
    showToast(`Forensic Report Ready: ${unlocked?.title ?? req.title}`);
  };

  const handleAskTopic = (suspectId: SuspectId, topicId: DialogueTopicId, label: string) => {
    const suspect = SUSPECTS_DATA[suspectId];
    const reply = suspect.topicResponses[topicId];
    const time = currentTimeLabel();

    setGameState((prev) => ({
      ...prev,
      askedTopics: {
        ...prev.askedTopics,
        [suspectId]: Array.from(new Set([...(prev.askedTopics[suspectId] ?? []), `topic_${topicId}`]))
      },
      conversations: {
        ...prev.conversations,
        [suspectId]: [
          ...(prev.conversations[suspectId] ?? []),
          {
            id: `q_${Date.now()}`,
            timestamp: time,
            speaker: 'Detective',
            kind: 'question',
            text: `Asked about: ${label}`
          },
          {
            id: `a_${Date.now() + 1}`,
            timestamp: time,
            speaker: suspect.name,
            kind: 'question',
            text: reply
          }
        ]
      }
    }));
  };

  const handleProbeAlibi = (suspectId: SuspectId, blockId: TimeBlockId, label: string) => {
    const suspect = SUSPECTS_DATA[suspectId];
    const reply = suspect.alibiResponses[blockId];
    const time = currentTimeLabel();

    setGameState((prev) => ({
      ...prev,
      askedTopics: {
        ...prev.askedTopics,
        [suspectId]: Array.from(new Set([...(prev.askedTopics[suspectId] ?? []), `alibi_${blockId}`]))
      },
      conversations: {
        ...prev.conversations,
        [suspectId]: [
          ...(prev.conversations[suspectId] ?? []),
          {
            id: `q_alibi_${Date.now()}`,
            timestamp: time,
            speaker: 'Detective',
            kind: 'alibi',
            text: `Where exactly were you between ${label}?`
          },
          {
            id: `a_alibi_${Date.now() + 1}`,
            timestamp: time,
            speaker: suspect.name,
            kind: 'alibi',
            text: reply
          }
        ]
      }
    }));
  };

  const handlePresentEvidence = (suspectId: SuspectId, evidenceId: string) => {
    // Enforce knowledge boundary: cannot present undiscovered evidence
    if (!gameState.discoveredEvidenceIds.includes(evidenceId)) return;
    const suspect = SUSPECTS_DATA[suspectId];
    const exhibit = EVIDENCE_CATALOG[evidenceId];
    const reaction = suspect.evidenceReactions.find((r) => r.evidenceId === evidenceId);
    const reply = reaction ? reaction.response : suspect.defaultEvidenceResponse;
    const time = currentTimeLabel();

    setGameState((prev) => ({
      ...prev,
      conversations: {
        ...prev.conversations,
        [suspectId]: [
          ...(prev.conversations[suspectId] ?? []),
          {
            id: `q_ev_${Date.now()}`,
            timestamp: time,
            speaker: 'Detective',
            kind: 'evidence',
            evidenceId,
            text: `Presented Exhibit: ${exhibit?.title ?? evidenceId}`
          },
          {
            id: `a_ev_${Date.now() + 1}`,
            timestamp: time,
            speaker: suspect.name,
            kind: 'evidence',
            evidenceId,
            text: reply
          }
        ]
      }
    }));
  };

  const handleChallengeContradiction = (
    suspectId: SuspectId,
    claimedStatementId: string,
    evidenceId: string
  ): { matched: boolean; message: string } => {
    if (!gameState.discoveredEvidenceIds.includes(evidenceId)) {
      return { matched: false, message: 'You have not logged that exhibit yet.' };
    }

    const suspect = SUSPECTS_DATA[suspectId];
    const match = suspect.contradictions.find(
      (c) =>
        c.claimedStatementId === claimedStatementId &&
        c.contradictingEvidenceIds.includes(evidenceId)
    );

    const time = currentTimeLabel();

    if (!match) {
      return {
        matched: false,
        message:
          'That specific exhibit does not directly refute the chosen statement. Try pairing a different claim or stronger physical/digital proof.'
      };
    }

    const presentedTitle = EVIDENCE_CATALOG[evidenceId]?.title ?? evidenceId;
    const otherDiscoveredTitles = match.contradictingEvidenceIds
      .filter((id) => id !== evidenceId && gameState.discoveredEvidenceIds.includes(id))
      .map((id) => EVIDENCE_CATALOG[id]?.title)
      .filter(Boolean);
    const citedTitles = [presentedTitle, ...otherDiscoveredTitles].join('; ');
    const confrontationText = `${match.confrontationPrompt} (Cited Exhibit: ${citedTitles})`;

    setGameState((prev) => {
      const nextUnlocked = prev.unlockedContradictionIds.includes(match.id)
        ? prev.unlockedContradictionIds
        : [...prev.unlockedContradictionIds, match.id];

      return {
        ...prev,
        unlockedContradictionIds: nextUnlocked,
        conversations: {
          ...prev.conversations,
          [suspectId]: [
            ...(prev.conversations[suspectId] ?? []),
            {
              id: `ch_q_${Date.now()}`,
              timestamp: time,
              speaker: 'Detective',
              kind: 'challenge',
              evidenceId,
              text: confrontationText,
              contradictionTriggered: match.id
            },
            {
              id: `ch_a_${Date.now() + 1}`,
              timestamp: time,
              speaker: suspect.name,
              kind: 'challenge',
              text: match.suspectReaction,
              contradictionTriggered: match.id
            }
          ]
        }
      };
    });

    showToast(`Contradiction Exposed: ${match.contradictionTitle}`);
    return {
      matched: true,
      message: `Contradiction exposed and logged: ${match.contradictionTitle}`
    };
  };

  const handleSubmitAccusation = (submission: AccusationSubmission): AccusationEvaluation => {
    const evalResult = evaluateAccusation(submission, gameState);
    setGameState((prev) => ({
      ...prev,
      phase: evalResult.isSolved ? 'CASE_CLOSED' : prev.phase,
      accusationHistory: [...prev.accusationHistory, evalResult]
    }));
    return evalResult;
  };

  if (gameState.phase === 'TITLE') {
    return (
      <TitleScreen
        savedState={savedSnapshot}
        onStartNew={handleStartNew}
        onResume={handleResume}
      />
    );
  }

  const isSolved = gameState.accusationHistory.some((a) => a.isSolved);

  return (
    <>
      <NavigationShell
        activeTab={gameState.activeTab}
        discoveredCount={gameState.discoveredEvidenceIds.length}
        forensicCount={gameState.completedForensicIds.length}
        contradictionCount={gameState.unlockedContradictionIds.length}
        isSolved={isSolved}
        onSelectTab={(tab: NavTabId) => setGameState((p) => ({ ...p, activeTab: tab }))}
        onReturnTitle={() => setGameState((p) => ({ ...p, phase: 'TITLE' }))}
        onRestartCase={handleRestartCase}
      >
        {gameState.activeTab === 'case_files' && (
          <CaseFilesView
            state={gameState}
            onJumpToLocation={(loc: LocationId) =>
              setGameState((p) => ({ ...p, activeLocation: loc, activeTab: 'crime_scene' }))
            }
            onNavigateTab={(tab: NavTabId) => setGameState((p) => ({ ...p, activeTab: tab }))}
            onRunForensic={handleRunForensic}
            onUpdateScratchpad={(text: string) =>
              setGameState((p) => ({ ...p, detectiveScratchpad: text }))
            }
          />
        )}

        {gameState.activeTab === 'crime_scene' && (
          <CrimeSceneView
            state={gameState}
            onSelectLocation={(loc: LocationId) =>
              setGameState((p) => ({ ...p, activeLocation: loc }))
            }
            onInspectObject={handleInspectObject}
            onRunForensic={handleRunForensic}
            onNavigateTab={(tab: NavTabId) => setGameState((p) => ({ ...p, activeTab: tab }))}
          />
        )}

        {gameState.activeTab === 'suspects' && (
          <SuspectsView
            state={gameState}
            onSelectSuspect={(id: SuspectId) =>
              setGameState((p) => ({ ...p, activeSuspect: id }))
            }
            onAskTopic={handleAskTopic}
            onProbeAlibi={handleProbeAlibi}
            onPresentEvidence={handlePresentEvidence}
            onChallengeContradiction={handleChallengeContradiction}
          />
        )}

        {gameState.activeTab === 'evidence_room' && (
          <EvidenceRoomView
            state={gameState}
            onUpdateNote={(evidenceId: string, note: string) =>
              setGameState((p) => ({
                ...p,
                evidenceNotes: { ...p.evidenceNotes, [evidenceId]: note }
              }))
            }
            onUpdateTag={(evidenceId: string, tag: EvidenceTag) =>
              setGameState((p) => ({
                ...p,
                evidenceTags: { ...p.evidenceTags, [evidenceId]: tag }
              }))
            }
            onRunForensic={handleRunForensic}
          />
        )}

        {gameState.activeTab === 'timeline' && (
          <TimelineView
            state={gameState}
            onVerifyConflict={(conflictId: string) =>
              setGameState((p) => ({
                ...p,
                verifiedTimelineConflicts: p.verifiedTimelineConflicts.includes(conflictId)
                  ? p.verifiedTimelineConflicts
                  : [...p.verifiedTimelineConflicts, conflictId]
              }))
            }
            onSetTodChoice={(choice: string) =>
              setGameState((p) => ({ ...p, playerTimeOfDeathChoice: choice }))
            }
          />
        )}

        {gameState.activeTab === 'deduction_board' && (
          <DeductionBoardView
            state={gameState}
            onAddNode={(node: BoardNode) =>
              setGameState((p) => ({ ...p, boardNodes: [...p.boardNodes, node] }))
            }
            onMoveNode={(nodeId: string, x: number, y: number) =>
              setGameState((p) => ({
                ...p,
                boardNodes: p.boardNodes.map((n) => (n.id === nodeId ? { ...n, x, y } : n))
              }))
            }
            onRemoveNode={(nodeId: string) =>
              setGameState((p) => ({
                ...p,
                boardNodes: p.boardNodes.filter((n) => n.id !== nodeId),
                boardLinks: p.boardLinks.filter(
                  (l) => l.fromNodeId !== nodeId && l.toNodeId !== nodeId
                )
              }))
            }
            onAddLink={(link: BoardLink) =>
              setGameState((p) => ({ ...p, boardLinks: [...p.boardLinks, link] }))
            }
            onRemoveLink={(linkId: string) =>
              setGameState((p) => ({
                ...p,
                boardLinks: p.boardLinks.filter((l) => l.id !== linkId)
              }))
            }
            onSaveHypothesis={(hypothesis: Hypothesis) =>
              setGameState((p) => ({ ...p, hypotheses: [hypothesis, ...p.hypotheses] }))
            }
            onDeleteHypothesis={(id: string) =>
              setGameState((p) => ({
                ...p,
                hypotheses: p.hypotheses.filter((h) => h.id !== id)
              }))
            }
          />
        )}

        {gameState.activeTab === 'final_accusation' && (
          <FinalAccusationView
            state={gameState}
            onSubmitAccusation={handleSubmitAccusation}
            onReturnToInvestigation={() =>
              setGameState((p) => ({ ...p, activeTab: 'case_files' }))
            }
            onRestartCase={handleRestartCase}
          />
        )}
      </NavigationShell>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 bg-[#1c1618] border border-[#c49a52] text-[#f5efe6] px-4 py-3 rounded-md shadow-2xl text-xs font-medium max-w-sm"
        >
          {toastMessage}
        </div>
      )}
    </>
  );
}
