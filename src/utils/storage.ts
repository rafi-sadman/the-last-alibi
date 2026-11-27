import { GameState, LocationId, NavTabId, SuspectId } from '../types/game';
import { SUSPECT_LIST } from '../data/suspects';
import { EVIDENCE_CATALOG } from '../data/evidence';
import { FORENSIC_REQUESTS } from '../data/forensics';
import { ROOMS_DATA } from '../data/locations';

const STORAGE_KEY = 'the_last_alibi_case_v2';
const LEGACY_STORAGE_KEY = 'the_last_alibi_case_v1';
const VALID_TABS: NavTabId[] = [
  'case_files',
  'crime_scene',
  'suspects',
  'evidence_room',
  'timeline',
  'deduction_board',
  'final_accusation'
];
const VALID_LOCATIONS: LocationId[] = ROOMS_DATA.map((r) => r.id);
const VALID_SUSPECTS: SuspectId[] = SUSPECT_LIST.map((s) => s.id);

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
        label: 'Hale’s Cardiac Assumption',
        sublabel: 'Claimed Natural Arrest ~10:15 PM',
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
        note: 'Initial claim to test against pathology, safe telemetry & physical trace'
      }
    ],
    hypotheses: [],
    detectiveScratchpad:
      '11:15 PM Arrival Notes:\n- Oak door deadbolted from inside; brass key in interior keyhole.\n- Shattered crystal tumbler across desk blotter; decanter upright.\n- Dr. Hale tentatively estimated natural cardiac arrest (~10:15 PM). Request independent autopsy & examine all 6 manor rooms closely.',
    accusationHistory: [],
    lastSavedAt: new Date().toISOString()
  };
}

export function loadSavedGameState(): GameState | null {
  try {
    localStorage.removeItem(LEGACY_STORAGE_KEY);
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<GameState>;
    if (!parsed || !Array.isArray(parsed.discoveredEvidenceIds)) return null;

    const defaults = createInitialGameState();

    const discoveredSet = new Set(
      parsed.discoveredEvidenceIds.filter((id): id is string => typeof id === 'string' && Boolean(EVIDENCE_CATALOG[id]))
    );
    discoveredSet.add('ev_autopsy_prelim');

    const validForensics = Array.isArray(parsed.completedForensicIds)
      ? Array.from(
          new Set(
            parsed.completedForensicIds.filter((fid) => {
              const req = FORENSIC_REQUESTS.find((r) => r.id === fid);
              return Boolean(req && discoveredSet.has(req.requiredEvidenceId));
            })
          )
        )
      : [];

    for (const fid of validForensics) {
      const req = FORENSIC_REQUESTS.find((r) => r.id === fid);
      if (req) discoveredSet.add(req.unlockedEvidenceId);
    }

    const conversations: GameState['conversations'] = { ...defaults.conversations };
    const askedTopics: GameState['askedTopics'] = { ...defaults.askedTopics };
    for (const s of SUSPECT_LIST) {
      if (parsed.conversations && Array.isArray(parsed.conversations[s.id]) && parsed.conversations[s.id].length > 0) {
        conversations[s.id] = parsed.conversations[s.id];
      }
      if (parsed.askedTopics && Array.isArray(parsed.askedTopics[s.id])) {
        askedTopics[s.id] = Array.from(new Set(parsed.askedTopics[s.id]));
      }
    }

    return {
      ...defaults,
      ...parsed,
      phase:
        parsed.phase === 'PLAYING' || parsed.phase === 'CASE_CLOSED' || parsed.phase === 'TITLE'
          ? parsed.phase
          : 'TITLE',
      activeTab: VALID_TABS.includes(parsed.activeTab as NavTabId)
        ? (parsed.activeTab as NavTabId)
        : defaults.activeTab,
      activeLocation: VALID_LOCATIONS.includes(parsed.activeLocation as LocationId)
        ? (parsed.activeLocation as LocationId)
        : defaults.activeLocation,
      activeSuspect: VALID_SUSPECTS.includes(parsed.activeSuspect as SuspectId)
        ? (parsed.activeSuspect as SuspectId)
        : defaults.activeSuspect,
      discoveredEvidenceIds: Array.from(discoveredSet),
      inspectedObjectStages:
        parsed.inspectedObjectStages && typeof parsed.inspectedObjectStages === 'object'
          ? parsed.inspectedObjectStages
          : defaults.inspectedObjectStages,
      completedForensicIds: validForensics,
      evidenceNotes:
        parsed.evidenceNotes && typeof parsed.evidenceNotes === 'object'
          ? parsed.evidenceNotes
          : defaults.evidenceNotes,
      evidenceTags:
        parsed.evidenceTags && typeof parsed.evidenceTags === 'object'
          ? parsed.evidenceTags
          : defaults.evidenceTags,
      conversations,
      askedTopics,
      unlockedContradictionIds: Array.isArray(parsed.unlockedContradictionIds)
        ? Array.from(new Set(parsed.unlockedContradictionIds))
        : defaults.unlockedContradictionIds,
      verifiedTimelineConflicts: Array.isArray(parsed.verifiedTimelineConflicts)
        ? Array.from(new Set(parsed.verifiedTimelineConflicts))
        : defaults.verifiedTimelineConflicts,
      playerTimeOfDeathChoice:
        typeof parsed.playerTimeOfDeathChoice === 'string'
          ? parsed.playerTimeOfDeathChoice
          : defaults.playerTimeOfDeathChoice,
      boardNodes: Array.isArray(parsed.boardNodes) ? parsed.boardNodes : defaults.boardNodes,
      boardLinks: Array.isArray(parsed.boardLinks) ? parsed.boardLinks : defaults.boardLinks,
      hypotheses: Array.isArray(parsed.hypotheses) ? parsed.hypotheses : defaults.hypotheses,
      detectiveScratchpad:
        typeof parsed.detectiveScratchpad === 'string'
          ? parsed.detectiveScratchpad
          : defaults.detectiveScratchpad,
      accusationHistory: Array.isArray(parsed.accusationHistory)
        ? parsed.accusationHistory
        : defaults.accusationHistory
    };
  } catch {
    return null;
  }
}

export function saveGameState(state: GameState): void {
  try {
    localStorage.removeItem(LEGACY_STORAGE_KEY);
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
    localStorage.removeItem(LEGACY_STORAGE_KEY);
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}
