import { AccusationEvaluation, AccusationSubmission, GameState } from '../types/game';
import { EVIDENCE_CATALOG } from '../data/evidence';
import { SUSPECTS_DATA } from '../data/suspects';

const KEY_INCRIMINATING_EVIDENCE = [
  'ev_safe_log',
  'ev_hvac_log',
  'ev_fireplace_scrap',
  'ev_sash_window',
  'ev_coroner_autopsy',
  'ev_toxicology_paralytic',
  'ev_tweed_coat',
  'ev_medical_bag',
  'ev_hale_note',
  'ev_needle_comparison',
  'ev_shoe_print_match',
  'ev_broken_ampoule'
];

const CORE_TIMELINE_ANCHORS = ['tl_safe_opened', 'tl_hvac_drop', 'tl_chess_alibi'];
const GENUINE_RED_HERRINGS = ['ev_stopped_clock', 'ev_brandy_tox', 'ev_lorazepam_blister', 'ev_daniel_knuckle', 'ev_eleanor_shoes'];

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
  const rightSuspect = submission.suspectId === 'victor';
  if (rightSuspect) {
    score += 25;
    correctDeductions.push('Correctly identified Dr. Victor Hale as the murderer.');
  } else if (submission.suspectId) {
    const named = SUSPECTS_DATA[submission.suspectId].name;
    incorrectDeductions.push(`Wrongful suspect named: ${named}.`);
  }

  // 2. Motive (15 pts)
  if (submission.motiveKey === 'motive_foundry_scapegoat') {
    score += 15;
    correctDeductions.push(
      'Correctly identified the Foundry regulator handover motive (Adrian turning over Hale’s forged clearances at 9:00 AM).'
    );
  } else {
    incorrectDeductions.push('Selected motive does not match the actual fatal trigger for tonight’s murder.');
  }

  // 3. Method & Locked-Room Concealment (15 pts)
  if (submission.methodKey === 'method_succinylcholine_window') {
    score += 15;
    correctDeductions.push(
      'Accurately reconstructed the medical & physical method: succinylcholine injected into the 4 PM bruise, self-latching sash window exit, and HVAC manipulation.'
    );
  } else {
    incorrectDeductions.push(
      'Murder method fails forensic autopsy findings (no coronary event, non-lethal lorazepam, no blunt trauma) or fails the locked-room mechanics.'
    );
  }

  // 4. Opportunity Window (15 pts)
  if (submission.opportunityKey === 'opp_1005_1016') {
    score += 15;
    correctDeductions.push(
      'Correctly isolated the 10:05–10:16 PM murder window after the 10:01 PM safe opening and after the 9:30–9:58 PM Library chess session.'
    );
  } else {
    incorrectDeductions.push(
      'Selected opportunity window conflicts with digital safe/gate records or the 9:30–9:58 PM corroborated chess alibi.'
    );
  }

  // 5. Reconstructed Timeline Anchors (10 pts)
  const matchedAnchors = CORE_TIMELINE_ANCHORS.filter((id) =>
    submission.selectedTimelineAnchors.includes(id)
  );
  if (matchedAnchors.length === CORE_TIMELINE_ANCHORS.length) {
    score += 10;
    correctDeductions.push(
      'Reconstructed the pivotal timeline reversal: 9:30–9:58 PM chess alibi vs. 10:01 PM safe PIN opening vs. 10:15 PM thermostat drop.'
    );
  } else {
    score += Math.round((matchedAnchors.length / CORE_TIMELINE_ANCHORS.length) * 10);
    if (!submission.selectedTimelineAnchors.includes('tl_safe_opened')) {
      missingEvidence.push('Missed the 10:01 PM Electronic Safe opening proving Adrian survived past 9:42 PM.');
    }
    if (!submission.selectedTimelineAnchors.includes('tl_hvac_drop')) {
      missingEvidence.push('Missed the 10:15 PM Smart Thermostat drop explaining the skewed body temperature.');
    }
  }

  // 6. Supporting Evidence Rigor (10 pts)
  const selectedIncriminating = submission.supportingEvidenceIds.filter((id) =>
    KEY_INCRIMINATING_EVIDENCE.includes(id)
  );
  const selectedUndiscovered = submission.supportingEvidenceIds.filter(
    (id) => !state.discoveredEvidenceIds.includes(id)
  );
  const selectedRedHerringsAsProof = submission.supportingEvidenceIds.filter((id) =>
    GENUINE_RED_HERRINGS.includes(id)
  );

  if (selectedIncriminating.length >= 5) {
    score += 10;
    correctDeductions.push(
      `Cited ${selectedIncriminating.length} decisive physical, digital, and forensic proofs linking the killer to the scene.`
    );
  } else {
    score += Math.min(8, selectedIncriminating.length * 2);
    missingEvidence.push(
      `Only ${selectedIncriminating.length} decisive proofs cited; a conviction requires combining forensic pathology, footwear/coat trace, and digital telemetry.`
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
    unsupportedAssumptions.push('Cited evidence not yet properly logged in the case file.');
  }

  // Check critical missing forensic links even if player hasn't discovered them
  const crucialMissingIds = ['ev_safe_log', 'ev_coroner_autopsy', 'ev_toxicology_paralytic', 'ev_shoe_print_match'].filter(
    (id) => !submission.supportingEvidenceIds.includes(id)
  );
  for (const mId of crucialMissingIds) {
    missingEvidence.push(`Key proof not presented in indictment: ${EVIDENCE_CATALOG[mId].title}.`);
  }

  // 7. Contradictions & Red Herring Explanation (10 pts)
  const redHerringCount = submission.selectedRedHerrings.filter((id) =>
    GENUINE_RED_HERRINGS.includes(id)
  ).length;
  const explainedText = submission.writtenExplanation.toLowerCase();
  const mentionsKeyConcepts =
    (explainedText.includes('clock') || explainedText.includes('9:42') || explainedText.includes('10:01')) &&
    (explainedText.includes('lorazepam') || explainedText.includes('brandy') || explainedText.includes('window') || explainedText.includes('thermostat') || explainedText.includes('chess'));

  let contradictionPts = Math.min(6, redHerringCount * 2);
  if (mentionsKeyConcepts) contradictionPts += 4;
  else if (submission.writtenExplanation.trim().length > 25) contradictionPts += 2;
  score += contradictionPts;

  if (redHerringCount >= 2) {
    correctDeductions.push(
      'Properly separated non-lethal/unrelated secrets (Eleanor’s lorazepam, Daniel’s 9:42 PM row) from the actual murder.'
    );
  } else {
    missingEvidence.push(
      'Failed to clearly discount at least two major red herrings (e.g., non-lethal lorazepam, Daniel’s 9:42 PM argument).'
    );
  }

  const finalScore = Math.max(0, Math.min(100, score));
  const isSolved = rightSuspect && finalScore >= 65;

  // Prosecutor feedback — NEVER spoil the real killer if wrong!
  let prosecutorVerdictTitle = '';
  let prosecutorVerdictSummary = '';

  if (isSolved) {
    prosecutorVerdictTitle = 'INDICTMENT ACCEPTED — GRAND JURY WARRANT ISSUED';
    prosecutorVerdictSummary =
      'Your evidentiary chain is watertight. Combining digital safe/HVAC telemetry with forensic pathology, footwear trace, and the self-latching sash window dismantles Dr. Hale’s alibi and exposes both the motive and the staged time of death.';
  } else if (!rightSuspect) {
    prosecutorVerdictTitle = 'INDICTMENT REJECTED — WRONGFUL ACCUSATION';
    if (submission.suspectId === 'daniel') {
      prosecutorVerdictSummary =
        'The Crown Prosecutor refuses to file charges against Daniel Blackwood. Forensic pathology found zero blunt trauma on the victim, and if you inspect the study’s digital records closely, there is proof Adrian was still alive after Daniel stormed out at 9:42 PM.';
    } else if (submission.suspectId === 'eleanor') {
      prosecutorVerdictSummary =
        'The Crown Prosecutor rejects charges against Eleanor Blackwood. Even if she tampered with the brandy or visited the greenhouse, toxicology proves the lorazepam dose was non-lethal—meaning another agent actually stopped Adrian’s breathing.';
    } else if (submission.suspectId === 'margaret') {
      prosecutorVerdictSummary =
        'The Crown Prosecutor rejects charges against Margaret Hayes. While she had a personal grievance and copied files earlier in the evening, burning the original Foundry pages in the study hearth actively harmed her own regulatory case—and Kitchen evidence places her elsewhere around 10:00 PM.';
    } else if (submission.suspectId === 'arthur') {
      prosecutorVerdictSummary =
        'The Crown Prosecutor rejects charges against Arthur Collins. His 9:30–9:58 PM Library presence is corroborated, he lacks medical access to restricted paralytics, and his suspicious hallway activity has a far simpler protective explanation.';
    } else {
      prosecutorVerdictSummary =
        'No suspect was formally named. Review your Evidence Room, Forensic Lab reports, and Timeline conflicts before resubmitting.';
    }
  } else {
    prosecutorVerdictTitle = 'INDICTMENT DEFERRED — INSUFFICIENT EVIDENTIARY PROOF';
    prosecutorVerdictSummary =
      'You named the right suspect, Detective, yet your current dossier leaves too many forensic and physical gaps for a locked-room conviction. Gather the missing lab comparisons, digital logs, and window mechanics before the defense tears this apart.';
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
