export type SuspectId = 'eleanor' | 'daniel' | 'margaret' | 'arthur' | 'victor';

export type LocationId =
  | 'study'
  | 'main_hall'
  | 'library'
  | 'kitchen'
  | 'guest_bedroom'
  | 'garden';

export type NavTabId =
  | 'case_files'
  | 'crime_scene'
  | 'suspects'
  | 'evidence_room'
  | 'timeline'
  | 'deduction_board'
  | 'final_accusation';

export type EvidenceCategory =
  | 'Physical'
  | 'Document'
  | 'Digital'
  | 'Forensic'
  | 'Photograph'
  | 'Testimony';

export type ReliabilityLevel = 'Verified' | 'High' | 'Medium' | 'Low';

export type EvidenceTag = 'unmarked' | 'key_evidence' | 'red_herring' | 'needs_verification';

export interface EvidenceItem {
  id: string;
  title: string;
  category: EvidenceCategory;
  locationFound: string;
  source: string;
  reliability: ReliabilityLevel;
  reliabilityReason: string;
  summary: string;
  detailedDescription: string;
  plateType:
    | 'medical_report'
    | 'door_lock'
    | 'clock_face'
    | 'brandy_glass'
    | 'toxicology_chart'
    | 'safe_log'
    | 'hvac_log'
    | 'charred_paper'
    | 'sash_window'
    | 'autopsy_diagram'
    | 'mass_spec'
    | 'mop_floor'
    | 'pbx_log'
    | 'tweed_coat'
    | 'chess_board'
    | 'usb_drive'
    | 'tea_kettle'
    | 'satin_shoes'
    | 'medical_bag'
    | 'appointment_note'
    | 'syringe_wrapper'
    | 'needle_gauge'
    | 'footprints'
    | 'tread_match'
    | 'glass_ampoule'
    | 'pill_blister'
    | 'gate_sensor'
    | 'knuckle_photo';
  forensicRequestId?: string;
  isRedHerring?: boolean;
  incriminatesMurderer?: boolean;
}

export interface InteractiveObject {
  id: string;
  locationId: LocationId;
  name: string;
  shortLabel: string;
  x: number; // Percentage 0-100 on room SVG
  y: number; // Percentage 0-100 on room SVG
  surfaceDescription: string;
  surfaceOutcome: string;
  surfaceEvidenceId?: string;
  deepInspectionPrompt?: string;
  deepOutcome?: string;
  deepEvidenceId?: string;
  requiresToolTip?: string;
}

export interface RoomData {
  id: LocationId;
  name: string;
  subtitle: string;
  floor: string;
  atmosphereDescription: string;
  heroImage?: string;
  objects: InteractiveObject[];
}

export interface ForensicRequest {
  id: string;
  title: string;
  department: string;
  requiredEvidenceId: string;
  requestSummary: string;
  findings: string;
  limitations: string;
  unlockedEvidenceId: string;
  turnaroundLabel: string;
}

export type DialogueTopicId =
  | 'whereabouts'
  | 'relationship'
  | 'last_seen'
  | 'secret_probe'
  | 'others_opinion';

export type TimeBlockId = '20:15_21:15' | '21:15_22:00' | '22:00_22:45';

export interface ContradictionChallenge {
  id: string;
  suspectId: SuspectId;
  claimedStatementId: string;
  contradictingEvidenceIds: string[];
  contradictionTitle: string;
  confrontationPrompt: string;
  suspectReaction: string;
  loggedNote: string;
}

export interface EvidenceReaction {
  evidenceId: string;
  response: string;
  revealsNewFact?: string;
  breaksAlibi?: boolean;
}

export interface SuspectStatement {
  id: string;
  timeWindow: string;
  claim: string;
  status: 'Unverified' | 'Corroborated' | 'Refuted';
  contradictedBy?: string;
}

export interface SuspectProfile {
  id: SuspectId;
  name: string;
  age: number;
  role: string;
  portrait: string;
  personality: string;
  personalHistory: string;
  relationshipWithVictim: string;
  knownMotiveLead: string;
  openingStatement: string;
  initialStatements: SuspectStatement[];
  topicResponses: Record<DialogueTopicId, string>;
  alibiResponses: Record<TimeBlockId, string>;
  evidenceReactions: EvidenceReaction[];
  defaultEvidenceResponse: string;
  contradictions: ContradictionChallenge[];
}

export interface ConversationEntry {
  id: string;
  timestamp: string;
  speaker: 'Detective' | string;
  kind: 'question' | 'alibi' | 'evidence' | 'challenge' | 'statement';
  text: string;
  evidenceId?: string;
  contradictionTriggered?: string;
}

export interface TimelineEvent {
  id: string;
  time: string;
  sortMinutes: number; // minutes from 20:00
  title: string;
  location: string;
  involvedSuspects: SuspectId[];
  sourceType: 'Claimed' | 'Digital' | 'Physical' | 'Forensic';
  requiredEvidenceId?: string;
  description: string;
  isMisleading?: boolean;
}

export interface TimelineConflictPair {
  id: string;
  eventAId: string;
  eventBId: string;
  isGenuineConflict: boolean;
  explanation: string;
}

export interface BoardNode {
  id: string;
  kind: 'suspect' | 'evidence' | 'location' | 'event';
  refId: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
}

export type BoardRelationType =
  | 'Contradicts'
  | 'Supports Motive'
  | 'Establishes Opportunity'
  | 'Proves Method'
  | 'Red Herring';

export interface BoardLink {
  id: string;
  fromNodeId: string;
  toNodeId: string;
  relation: BoardRelationType;
  note: string;
}

export interface Hypothesis {
  id: string;
  title: string;
  suspectId: SuspectId | '';
  notes: string;
  linkedEvidenceIds: string[];
  markedContradictions: string[];
  confidence: 'Tentative' | 'Strong' | 'Primary Theory';
  createdAt: string;
}

export interface AccusationSubmission {
  suspectId: SuspectId | '';
  motiveKey: string;
  methodKey: string;
  opportunityKey: string;
  selectedTimelineAnchors: string[];
  supportingEvidenceIds: string[];
  selectedRedHerrings: string[];
  writtenExplanation: string;
}

export interface AccusationEvaluation {
  submittedAt: string;
  isSolved: boolean;
  score: number;
  prosecutorVerdictTitle: string;
  prosecutorVerdictSummary: string;
  correctDeductions: string[];
  incorrectDeductions: string[];
  missingEvidence: string[];
  unsupportedAssumptions: string[];
  revealedTruth: boolean;
}

export interface HiddenTruth {
  murdererId: SuspectId;
  motiveSummary: string;
  methodSummary: string;
  lockedRoomExplanation: string;
  timeOfDeathManipulation: string;
  realTimeOfDeath: string;
  twists: [string, string];
  realChronology: { time: string; actor: string; event: string }[];
  fullCaseExplanation: string;
}

export interface GameState {
  phase: 'TITLE' | 'PLAYING' | 'CASE_CLOSED';
  activeTab: NavTabId;
  activeLocation: LocationId;
  activeSuspect: SuspectId;
  discoveredEvidenceIds: string[];
  inspectedObjectStages: Record<string, 1 | 2>; // 1 = surface inspected, 2 = deep inspected
  completedForensicIds: string[];
  evidenceNotes: Record<string, string>;
  evidenceTags: Record<string, EvidenceTag>;
  conversations: Record<SuspectId, ConversationEntry[]>;
  askedTopics: Record<SuspectId, string[]>;
  unlockedContradictionIds: string[];
  verifiedTimelineConflicts: string[];
  playerTimeOfDeathChoice: string;
  boardNodes: BoardNode[];
  boardLinks: BoardLink[];
  hypotheses: Hypothesis[];
  detectiveScratchpad: string;
  accusationHistory: AccusationEvaluation[];
  lastSavedAt: string;
}
