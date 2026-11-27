import { GameState, SuspectId } from '../types/game';
import { SUSPECT_LIST } from '../data/suspects';

const STORAGE_KEY = 'the_last_alibi_case_v1';

export function createInitialGameState(): GameState {
  const initialConversations: Record<SuspectId, GameState['conversations']['eleanor']> = {
    eleanor: [],
    daniel: [],
    margaret: [],
    arthur: [],
    victor: []
  };

  for (const s of SUSPECT_LIST) {
    initialConversations[s.id] = [
      {
        id: `init_${s.id}`,
        timestamp: '11:15 PM',
        speaker: s.name,
        kind: 'statement',
        text: s.openingStatement
      }
    ];
  }

  return {
    phase: 'TITLE',
    activeTab: 'case_files',
    activeLocation: 'study',
    activeSuspect: 'eleanor',
    // Detective starts with Dr. Hale's preliminary on-scene pronouncement already logged in the police briefing
    discoveredEvidenceIds: ['ev_autopsy_prelim'],
    inspectedObjectStages: {},
    completedForensicIds: [],
    evidenceNotes: {},
    evidenceTags: {},
    conversations: initialConversations,
    askedTopics: {
      eleanor: [],
      daniel: [],
      margaret: [],
      arthur: [],
      victor: []
    },
    unlockedContradictionIds: [],
    verifiedTimelineConflicts: [],
    playerTimeOfDeathChoice: '',
    boardNodes: [
      {
        id: 'node_vic_adrian',
        kind: 'event',
        refId: 'discovery',
        label: 'Adrian Blackwood (Victim)',
        sublabel: 'Found 10:45 PM · Locked Study',
        x: 340,
        y: 60
      },
      {
        id: 'node_ev_prelim',
        kind: 'evidence',
        refId: 'ev_autopsy_prelim',
        label: 'Hale’s 9:42 PM Pronouncement',
        sublabel: 'Claimed Heart Attack (Unverified)',
        x: 340,
        y: 200
      }
    ],
    boardLinks: [
      {
        id: 'link_init_1',
        fromNodeId: 'node_ev_prelim',
        toNodeId: 'node_vic_adrian',
        relation: 'Establishes Opportunity',
        note: 'Initial claim to verify against physical & digital evidence'
      }
    ],
    hypotheses: [],
    detectiveScratchpad:
      '11:15 PM Arrival Notes:\n- Door deadbolted from inside; key in interior keyhole.\n- Mantel clock shattered at 9:42 PM.\n- Dr. Hale called it a heart attack (~9:42 PM). Verify whether Adrian was actually alive past 9:42 PM and examine all 6 manor rooms carefully.',
    accusationHistory: [],
    lastSavedAt: new Date().toISOString()
  };
}

export function loadSavedGameState(): GameState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as GameState;
    if (!parsed || !Array.isArray(parsed.discoveredEvidenceIds)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveGameState(state: GameState): void {
  try {
    const toSave: GameState = {
      ...state,
      lastSavedAt: new Date().toISOString()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  } catch {
    // Ignore storage quota issues safely
  }
}

export function clearSavedGameState(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}
