import { AccusationEvaluation, AccusationSubmission, GameState } from '../types/game';
import { EVIDENCE_CATALOG } from '../data/evidence';
import { SUSPECTS_DATA } from '../data/suspects';
import { TIMELINE_EVENTS } from '../data/timeline';

const KEY_INCRIMINATING_EVIDENCE = [
  'ev_coroner_autopsy',
  'ev_safe_audit',
  'ev_pillbox_trace',
  'ev_toxicology_botanical',
  'ev_mop_streak',
  'ev_key_register',
  'ev_chess_board',
  'ev_botany_volume',
  'ev_arthur_boots',
  'ev_soil_fiber_match',
  'ev_copper_pan',
  'ev_sink_trap_match',
  'ev_yew_shears',
  'ev_broker_receipt'
];

const CORE_TIMELINE_ANCHORS = ['tl_safe_opened', 'tl_tonic_tray', 'tl_arthur_mop'];
const GENUINE_RED_HERRINGS = [
  'ev_brandy_tox',
  'ev_fireplace_scrap',
  'ev_daniel_knuckle',
  'ev_usb_audit',
  'ev_eleanor_shoes',
  'ev_hale_note'
];

export function evaluateAccusation(
  submission: AccusationSubmission,
  state: GameState
): AccusationEvaluation {
  let score = 0;
  const correctDeductions: string[] = [];
  const incorrectDeductions: string[] = [];
  const missingEvidence: string[] = [];
  const unsupportedAssumptions: string[] = [];

  // 1. Suspected Murderer (25 pts)
  const rightSuspect = submission.suspectId === 'arthur';
  if (rightSuspect) {
    score += 25;
    correctDeductions.push('Correctly identified Arthur Collins as the murderer.');
  } else if (submission.suspectId) {
    const named = SUSPECTS_DATA[submission.suspectId].name;
    incorrectDeductions.push(`Wrongful suspect named: ${named}.`);
  }

  // 2. Motive (15 pts)
  if (submission.motiveKey === 'motive_vault_embezzlement') {
    score += 15;
    correctDeductions.push(
      'Correctly identified the Trust Vault embezzlement motive (£340,000 Hargrave audit under Custodian Key-Token #02 and 9:00 AM County Fraud summons).'
    );
  } else {
    incorrectDeductions.push(
      'Selected motive does not match the actual fatal trigger uncovered inside the study safe and vault registry.'
    );
  }

  // 3. Method & Locked-Room Concealment (15 pts)
  if (submission.methodKey === 'method_yew_capsule_sealed') {
    score += 15;
    correctDeductions.push(
      'Accurately reconstructed the sealed-room method: crude Taxus baccata (Taxine B) reduced in the copper pan and swapped into Adrian’s Friday #0 capsule.'
    );
  } else {
    incorrectDeductions.push(
      'Murder method conflicts with forensic pathology (no needle marks, no trauma), pure brandy screens, or unbroken exterior cobwebs.'
    );
  }

  // 4. Opportunity Window (15 pts)
  if (submission.opportunityKey === 'opp_855_plant_915_alibi') {
    score += 15;
    correctDeductions.push(
      'Correctly isolated the 8:55 PM capsule swap during tray service paired with the 9:15–10:15 PM Library chess alibi while delayed Taxine B acted at ~10:14 PM.'
    );
  } else {
    incorrectDeductions.push(
      'Selected opportunity window conflicts with the 10:04 PM safe PIN opening, the Rear Gate log, or the 39-minute oral capsule timing.'
    );
  }

  // 5. Reconstructed Timeline Anchors (10 pts) — only count unlocked anchors
  const visibleAnchorIds = TIMELINE_EVENTS.filter(
    (ev) => !ev.requiredEvidenceId || state.discoveredEvidenceIds.includes(ev.requiredEvidenceId)
  ).map((ev) => ev.id);
  const validTimelineAnchors = Array.from(new Set(submission.selectedTimelineAnchors)).filter((id) =>
    visibleAnchorIds.includes(id)
  );
  const matchedAnchors = CORE_TIMELINE_ANCHORS.filter((id) =>
    validTimelineAnchors.includes(id)
  );
  if (matchedAnchors.length === CORE_TIMELINE_ANCHORS.length) {
    score += 10;
    correctDeductions.push(
      'Reconstructed the decisive timeline: 8:55 PM capsule swap, 10:04 PM safe PIN opening inside the sealed room, and 10:28 PM hallway mop cover-up.'
    );
  } else {
    score += Math.round((matchedAnchors.length / CORE_TIMELINE_ANCHORS.length) * 10);
    if (!validTimelineAnchors.includes('tl_tonic_tray')) {
      missingEvidence.push('Missed the 8:55 PM water & pill tray delivery where the Friday capsule was swapped.');
    }
    if (!validTimelineAnchors.includes('tl_safe_opened')) {
      missingEvidence.push('Missed the 10:04 PM Electronic Safe PIN opening proving Adrian locked himself in alive.');
    }
    if (!validTimelineAnchors.includes('tl_arthur_mop')) {
      missingEvidence.push('Missed the 10:25–10:28 PM hallway mopping that exposed the muddy Wellingtons lie.');
    }
  }

  // 6. Supporting Evidence Rigor (10 pts) — strictly limited to discovered exhibits
  const uniqueSubmittedEvidence = Array.from(new Set(submission.supportingEvidenceIds));
  const validSupportingEvidence = uniqueSubmittedEvidence.filter((id) =>
    state.discoveredEvidenceIds.includes(id)
  );
  const selectedUndiscovered = uniqueSubmittedEvidence.filter(
    (id) => !state.discoveredEvidenceIds.includes(id)
  );
  const selectedIncriminating = validSupportingEvidence.filter((id) =>
    KEY_INCRIMINATING_EVIDENCE.includes(id)
  );
  const selectedRedHerringsAsProof = validSupportingEvidence.filter((id) =>
    GENUINE_RED_HERRINGS.includes(id)
  );

  if (selectedIncriminating.length >= 5) {
    score += 10;
    correctDeductions.push(
      `Cited ${selectedIncriminating.length} decisive physical, botanical, trace, and financial proofs linking the killer to the crime.`
    );
  } else {
    score += Math.min(8, selectedIncriminating.length * 2);
    missingEvidence.push(
      `Only ${selectedIncriminating.length} decisive proofs cited; a conviction requires uniting pathology, botanical mass-spec, scullery/soil trace, and Vault Token #02 records.`
    );
  }

  if (selectedRedHerringsAsProof.length > 0) {
    score = Math.max(0, score - selectedRedHerringsAsProof.length * 2);
    unsupportedAssumptions.push(
      `Relied on ${selectedRedHerringsAsProof.length} red herring item(s) (${selectedRedHerringsAsProof
        .map((id) => EVIDENCE_CATALOG[id]?.title ?? id)
        .join(', ')}) as primary murder proof.`
    );
  }
  if (selectedUndiscovered.length > 0) {
    score = Math.max(0, score - selectedUndiscovered.length * 3);
    unsupportedAssumptions.push('Cited evidence not yet discovered and logged in the case file.');
  }

  const crucialMissingIds = [
    'ev_safe_audit',
    'ev_coroner_autopsy',
    'ev_toxicology_botanical',
    'ev_soil_fiber_match'
  ].filter((id) => !validSupportingEvidence.includes(id));
  for (const mId of crucialMissingIds) {
    missingEvidence.push(`Key proof not presented in indictment: ${EVIDENCE_CATALOG[mId].title}.`);
  }

  // 7. Contradictions & Red Herring Explanation (10 pts) — strictly limited to discovered exhibits
  const validSelectedRedHerrings = Array.from(new Set(submission.selectedRedHerrings)).filter((id) =>
    state.discoveredEvidenceIds.includes(id)
  );
  const redHerringCount = validSelectedRedHerrings.filter((id) =>
    GENUINE_RED_HERRINGS.includes(id)
  ).length;
  const explainedText = submission.writtenExplanation.toLowerCase();
  const hasSealedOrSafe =
    explainedText.includes('10:04') ||
    explainedText.includes('safe') ||
    explainedText.includes('locked') ||
    explainedText.includes('window') ||
    explainedText.includes('sealed');
  const hasBotanicalOrAlibi =
    explainedText.includes('yew') ||
    explainedText.includes('taxine') ||
    explainedText.includes('capsule') ||
    explainedText.includes('chess') ||
    explainedText.includes('mop') ||
    explainedText.includes('wellington') ||
    explainedText.includes('copper') ||
    explainedText.includes('token');

  let contradictionPts = Math.min(6, redHerringCount * 2);
  if (hasSealedOrSafe && hasBotanicalOrAlibi) contradictionPts += 4;
  else if (submission.writtenExplanation.trim().length > 25) contradictionPts += 2;
  score += contradictionPts;

  if (redHerringCount >= 2) {
    correctDeductions.push(
      'Properly separated unrelated secrets (clean brandy, burned insurance note, dry-boot row, USB leak, Rear Gate handoff) from the actual murder.'
    );
  } else {
    missingEvidence.push(
      'Failed to clearly discount at least two major red herrings (e.g., clean brandy toxicology, burned 2024 insurance sheet, USB copy, or Rear Gate handoff).'
    );
  }

  const finalScore = Math.max(0, Math.min(100, score));
  const isSolved = rightSuspect && finalScore >= 65 && selectedIncriminating.length >= 3;

  // Prosecutor feedback — NEVER spoil the real killer if wrong!
  let prosecutorVerdictTitle = '';
  let prosecutorVerdictSummary = '';

  if (isSolved) {
    prosecutorVerdictTitle = 'INDICTMENT ACCEPTED — GRAND JURY WARRANT ISSUED';
    prosecutorVerdictSummary =
      'Your evidentiary chain is watertight. Combining the Hargrave Vault audit and Custodian Key-Token #02 with botanical Taxine B mass-spec, scullery copper/glove fibers, and soil matching dismantles Arthur Collins’s chess alibi and explains the genuinely sealed study.';
  } else if (!rightSuspect) {
    prosecutorVerdictTitle = 'INDICTMENT REJECTED — WRONGFUL ACCUSATION';
    if (submission.suspectId === 'victor') {
      prosecutorVerdictSummary =
        'The Crown Prosecutor refuses to indict Dr. Victor Hale. Every injectable ampoule in his Gladstone bag carries unbroken factory seals, his dress Oxfords are bone dry, router logs place him on a Guest Room call from 10:18 to 10:40 PM, and forensic chemistry shows crude botanical extraction rather than clinical medicine.';
    } else if (submission.suspectId === 'daniel') {
      prosecutorVerdictSummary =
        'The Crown Prosecutor refuses to indict Daniel Blackwood. Pathology confirms zero blunt trauma, Daniel’s Chelsea boots remained completely dry indoors, and digital safe telemetry proves Adrian was alive inside his study at 10:04 PM—half an hour after their shouting match ended.';
    } else if (submission.suspectId === 'eleanor') {
      prosecutorVerdictSummary =
        'The Crown Prosecutor refuses to indict Eleanor Blackwood. Toxicology proves both the crystal decanter and shattered tumbler held pure brandy and water, while Rear Gate logs and cinder-dusted heels corroborate her brief portfolio handoff well clear of the study and yew hedge.';
    } else if (submission.suspectId === 'margaret') {
      prosecutorVerdictSummary =
        'The Crown Prosecutor refuses to indict Margaret Hayes. Her Trust Vault key-token was revoked in 2023, her 8:47 PM file copy aimed to confront Adrian before tomorrow’s board vote, and Kitchen evidence corroborates her making chamomile tea around 10:00 PM.';
    } else {
      prosecutorVerdictSummary =
        'No suspect was formally named. Review your Evidence Room, Forensic Lab reports, and Timeline conflicts before resubmitting.';
    }
  } else {
    prosecutorVerdictTitle = 'INDICTMENT DEFERRED — INSUFFICIENT EVIDENTIARY PROOF';
    prosecutorVerdictSummary =
      'You named the right suspect, Detective, yet your current dossier leaves too many forensic and physical gaps for a sealed-room conviction. Gather the missing botanical lab screens, scullery trap fibers, Wellington soil comparisons, and Vault Token records before trial.';
  }

  return {
    submittedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    isSolved,
    score: finalScore,
    prosecutorVerdictTitle,
    prosecutorVerdictSummary,
    correctDeductions,
    incorrectDeductions,
    missingEvidence,
    unsupportedAssumptions,
    revealedTruth: isSolved
  };
}
