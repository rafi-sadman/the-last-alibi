import { TimelineConflictPair, TimelineEvent } from '../types/game';

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 'tl_afternoon_exam',
    time: '4:00 PM',
    sortMinutes: -240,
    title: 'Afternoon Medical Check & Capsule Refill',
    location: 'Private Study',
    involvedSuspects: ['victor'],
    sourceType: 'Physical',
    description: 'Dr. Hale performs a routine afternoon blood-pressure exam; Adrian’s #0 reflux capsules are intact.'
  },
  {
    id: 'tl_yew_cook',
    time: '7:15–7:45 PM',
    sortMinutes: -45,
    title: 'Kitchen Copper Pan Yew Reduction',
    location: 'Garden -> Kitchen',
    involvedSuspects: ['arthur'],
    sourceType: 'Forensic',
    requiredEvidenceId: 'ev_sink_trap_match',
    description: 'Clipped Taxus baccata (English Yew) shoots reduced with ethanol in the scullery copper pan into crude Taxine B powder.'
  },
  {
    id: 'tl_hale_insurance_row',
    time: '7:40 PM',
    sortMinutes: -20,
    title: 'Pre-Dinner Insurance Dispute',
    location: 'Private Study',
    involvedSuspects: ['victor'],
    sourceType: 'Physical',
    requiredEvidenceId: 'ev_hale_note',
    description: 'Adrian warns Dr. Hale he will report Hale’s falsified 2024 cardiac insurance clearance to underwriters at 9:00 AM.'
  },
  {
    id: 'tl_hargrave_confrontation',
    time: '8:20–8:31 PM',
    sortMinutes: 20,
    title: 'Hargrave Audit Confrontation & Safe Lock',
    location: 'Private Study',
    involvedSuspects: ['arthur'],
    sourceType: 'Digital',
    requiredEvidenceId: 'ev_safe_audit',
    description: 'Hargrave audit exposes £340,000 in Trust Vault replicas under Custodian Key-Token #02; Adrian locks audit in safe at 8:31 PM.'
  },
  {
    id: 'tl_usb_copy',
    time: '8:47 PM',
    sortMinutes: 47,
    title: 'Foundry Term Sheet Copied to USB',
    location: 'Private Study -> Library',
    involvedSuspects: ['margaret'],
    sourceType: 'Digital',
    requiredEvidenceId: 'ev_usb_audit',
    description: 'Margaret downloads Adrian’s secret offshore Foundry sale terms onto a silver USB and hides it in the Library.'
  },
  {
    id: 'tl_tonic_tray',
    time: '8:55 PM',
    sortMinutes: 55,
    title: 'Nightly Water & Pill Tray Delivered',
    location: 'Kitchen -> Private Study',
    involvedSuspects: ['arthur'],
    sourceType: 'Physical',
    requiredEvidenceId: 'ev_pillbox_trace',
    description: 'Arthur brings the clean decanter and water tray; Friday’s #0 capsule in Adrian’s brass pillbox is swapped with Taxine B & starch.'
  },
  {
    id: 'tl_hale_hearth',
    time: '9:12 PM',
    sortMinutes: 72,
    title: '2024 Insurance Copy Burned in Hearth',
    location: 'Private Study',
    involvedSuspects: ['victor'],
    sourceType: 'Physical',
    requiredEvidenceId: 'ev_fireplace_scrap',
    description: 'Dr. Hale enters the study briefly before chess and burns his 2024 underwriting clearance in the hearth.'
  },
  {
    id: 'tl_chess_alibi',
    time: '9:15–10:15 PM',
    sortMinutes: 75,
    title: 'Library Chess Match (Arthur & Dr. Hale)',
    location: 'Library',
    involvedSuspects: ['arthur', 'victor'],
    sourceType: 'Claimed',
    description: 'Arthur plays chess with Dr. Hale for a full hour across the hall, creating a visible alibi while the pre-planted trap runs.'
  },
  {
    id: 'tl_daniel_row',
    time: '9:18–9:32 PM',
    sortMinutes: 78,
    title: 'Daniel’s Debt Argument & Banister Punch',
    location: 'Private Study -> Main Hall',
    involvedSuspects: ['daniel'],
    sourceType: 'Physical',
    requiredEvidenceId: 'ev_daniel_knuckle',
    description: 'Daniel argues loudly over £120k debts, storms out at 9:32 PM, punches the stair post, and keeps dry mud-free boots.'
  },
  {
    id: 'tl_capsule_swallowed',
    time: '~9:35 PM',
    sortMinutes: 95,
    title: 'Doctored #0 Capsule Swallowed',
    location: 'Private Study',
    involvedSuspects: [],
    sourceType: 'Forensic',
    requiredEvidenceId: 'ev_coroner_autopsy',
    description: 'Autopsy gastric timing confirms Adrian swallowed the tasteless #0 gelatin capsule ~39 minutes prior to 10:14 PM arrest.'
  },
  {
    id: 'tl_eleanor_gate',
    time: '9:52–10:03 PM',
    sortMinutes: 112,
    title: 'Rear Gate Portfolio Handoff & Kitchen Return',
    location: 'Garden Gate -> Kitchen',
    involvedSuspects: ['eleanor', 'margaret'],
    sourceType: 'Digital',
    requiredEvidenceId: 'ev_gate_sensor',
    description: 'Eleanor slips out the Rear Iron Gate to pass her separation bag to a driver, returning via Kitchen at 10:03 PM.'
  },
  {
    id: 'tl_safe_opened',
    time: '10:04 PM',
    sortMinutes: 124,
    title: 'Safe Reopened & Fraud Memo Typed (Sealed Room)',
    location: 'Private Study',
    involvedSuspects: [],
    sourceType: 'Digital',
    requiredEvidenceId: 'ev_safe_audit',
    description: 'Having locked both oak door (9:58 PM) and window, Adrian opens his safe with his personal PIN—proving he survived past 9:32 PM.'
  },
  {
    id: 'tl_collapse',
    time: '~10:14 PM',
    sortMinutes: 134,
    title: 'Sudden Taxine Collapse & Tumbler Shattered',
    location: 'Private Study',
    involvedSuspects: [],
    sourceType: 'Physical',
    requiredEvidenceId: 'ev_brandy_glass',
    description: 'Delayed Taxine B triggers acute ventricular fibrillation inside the locked study, dragging pen across ledger and shattering the clean tumbler.'
  },
  {
    id: 'tl_hale_wifi',
    time: '10:18–10:40 PM',
    sortMinutes: 138,
    title: 'Dr. Hale Active on Guest Room Wi-Fi',
    location: 'Guest Bedroom',
    involvedSuspects: ['victor'],
    sourceType: 'Digital',
    requiredEvidenceId: 'ev_pbx_log',
    description: 'Router telemetry verifies Dr. Hale stayed upstairs conducting a 22-minute call with his solicitor until Arthur knocked.'
  },
  {
    id: 'tl_arthur_mop',
    time: '10:25–10:28 PM',
    sortMinutes: 145,
    title: 'Hallway Parquet Mopped Outside Study',
    location: 'Main Hall',
    involvedSuspects: ['arthur'],
    sourceType: 'Forensic',
    requiredEvidenceId: 'ev_soil_fiber_match',
    description: 'Arthur checks the locked study door in muddy greenhouse Wellingtons, then hastily mops peat & yew grit off the parquet.'
  },
  {
    id: 'tl_discovery',
    time: '10:45 PM',
    sortMinutes: 165,
    title: 'Bolted Door Forced & Misleading Mop Claim',
    location: 'Private Study',
    involvedSuspects: ['arthur', 'daniel', 'victor'],
    sourceType: 'Claimed',
    description: 'Arthur & Daniel break down the deadbolted door; Hale guesses natural cardiac arrest while Arthur claims he mopped Daniel’s mud earlier.'
  }
];

export const TIMELINE_CONFLICT_PAIRS: TimelineConflictPair[] = [
  {
    id: 'conf_daniel_vs_safe',
    eventAId: 'tl_daniel_row',
    eventBId: 'tl_safe_opened',
    isGenuineConflict: true,
    explanation:
      'CLEARS 9:32 PM ASSAULT THEORY: Daniel’s loud argument ended at 9:32 PM, yet Adrian’s personal PIN unlocked the electronic wall safe inside the locked study at 10:04 PM—32 minutes later.'
  },
  {
    id: 'conf_chess_vs_capsule',
    eventAId: 'tl_chess_alibi',
    eventBId: 'tl_tonic_tray',
    isGenuineConflict: true,
    explanation:
      'PRE-PLANTED ALIBI PARADOX: Sitting across from Dr. Hale at chess (9:15–10:15 PM) does not clear Arthur—because the doctored #0 capsule was planted at 8:55 PM and engineered for a ~39-minute delayed cardiac arrest.'
  },
  {
    id: 'conf_mop_vs_dry_boots',
    eventAId: 'tl_daniel_row',
    eventBId: 'tl_arthur_mop',
    isGenuineConflict: true,
    explanation:
      'HALLWAY MOP LIE EXPOSED: Arthur claimed he mopped Daniel’s muddy bootprints outside the study, yet Daniel stayed indoors with bone-dry boots—while the mopped peat and yew grit match ONLY Arthur’s own Wellingtons.'
  }
];
