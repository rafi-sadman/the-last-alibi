import { HiddenTruth } from '../types/game';

/**
 * IMMUTABLE PREDETERMINED CASE TRUTH
 * Established prior to gameplay start. Never altered during investigation.
 * Must NEVER be surfaced in the UI until the player solves the case or explicitly unseals the master file.
 */
export const HIDDEN_TRUTH: HiddenTruth = {
  murdererId: 'arthur',
  realTimeOfDeath: '10:12 PM – 10:15 PM (22:12 – 22:15)',
  motiveSummary:
    'Arthur Collins had systematically looted £340,000 in rare sovereign bullion and bearer certificates from the Blackwood Trust Vault using Custodian Key-Token #02. At 8:20 PM, Adrian confronted Arthur with the Hargrave & Finch Forensic Audit and scheduled County Fraud detectives for 9:00 AM on November 18.',
  methodSummary:
    'Between 7:15 PM and 7:45 PM, Arthur clipped English Yew (Taxus baccata) shoots behind the Greenhouse and simmered them with ethanol in a small Kitchen copper reduction pan to concentrate crude Taxine B alkaloid powder. At 8:55 PM, while delivering Adrian’s nightly water and decanter tray, Arthur swapped Adrian’s Friday evening #0 blue-and-white gelatin capsule with a doctored capsule packed with Taxine B, cornstarch filler, and a stray white cotton service-glove fiber.',
  lockedRoomExplanation:
    'There was no secret exit or trick latch. Both the oak hall door (deadbolted with the sole brass key inside) and the garden sash window (bolted with unbroken exterior cobwebs) were genuinely sealed by Adrian himself at 9:58 PM. Because Adrian swallowed the tasteless #0 gelatin capsule around 9:35 PM, the delayed cardiotoxic Taxine B triggered fatal ventricular fibrillation ~39 minutes later at 10:14 PM—inside a genuinely locked room.',
  timeOfDeathManipulation:
    'Arthur deliberately challenged Dr. Victor Hale to an hour-long chess game in the Library (9:15–10:15 PM) to manufacture an airtight alibi during the exact window when Adrian swallowed the capsule and collapsed. After chess ended, Arthur checked the study door at 10:25 PM wearing muddy yew-stained Wellingtons, hurriedly mopped the hallway parquet at 10:28 PM, and falsely claimed he had mopped up Daniel’s muddy bootprints earlier.',
  twists: [
    'Twist 1 — The Pure Locked Room & Pre-Planted Alibi: Neither door nor window was rigged. Adrian locked himself in at 9:58 PM and opened his safe alive at 10:04 PM, while Arthur used a 9:15–10:15 PM chess game with Dr. Hale as cover for a capsule he had planted at 8:55 PM.',
    'Twist 2 — Three Separate Innocent Secrets: Dr. Hale burned a forged 2024 insurance clearance in the study hearth at 9:12 PM (cleared by dry shoes, intact clinic vials, and 10:18–10:40 PM Guest Room Wi-Fi), Eleanor slipped out the Rear Gate at 9:52 PM to hand off her separation portfolio, and Margaret copied secret Foundry sale terms onto a Library USB at 8:47 PM.'
  ],
  realChronology: [
    {
      time: '4:00 PM',
      actor: 'Dr. Victor Hale & Adrian',
      event: 'Routine afternoon blood-pressure check in the study; Adrian’s blue-and-white #0 prescription capsules are intact.'
    },
    {
      time: '6:45 PM',
      actor: 'Courier & Adrian',
      event: 'Hargrave & Finch Valuations delivers a sealed forensic audit proving £340,000 in Trust Vault holdings were swapped for brass replicas under Custodian Key-Token #02.'
    },
    {
      time: '7:15 PM – 7:45 PM',
      actor: 'Arthur Collins',
      event: 'Steps out into the Garden yew hedge wearing rubber Wellingtons and white cotton silver gloves, clips Taxus baccata shoots, and reduces them in a small Kitchen copper pan to extract Taxine B powder.'
    },
    {
      time: '7:40 PM',
      actor: 'Adrian & Dr. Victor Hale',
      event: 'Pre-dinner argument: Adrian warns Victor he is retracting Victor’s 2024 life-insurance cardiac clearance at 9:00 AM tomorrow.'
    },
    {
      time: '8:20 PM – 8:31 PM',
      actor: 'Adrian & Arthur Collins',
      event: 'Adrian confronts Arthur privately with the Hargrave Audit and informs him County Fraud will arrest him at 9:00 AM. Adrian locks the audit in his wall safe at 8:31 PM.'
    },
    {
      time: '8:47 PM',
      actor: 'Margaret Hayes',
      event: 'Slips into the study during late coffee to copy Adrian’s secret Foundry sale term sheet onto a silver USB and hides it in a Library ledger.'
    },
    {
      time: '8:55 PM',
      actor: 'Arthur Collins',
      event: 'Delivers the nightly water tray and clean brandy decanter to the study; swaps Adrian’s Friday #0 capsule in the brass desk pillbox with his Taxine B capsule.'
    },
    {
      time: '9:12 PM',
      actor: 'Dr. Victor Hale',
      event: 'Briefly enters the study before chess and burns his 2024 insurance clearance copy in the fireplace hearth.'
    },
    {
      time: '9:15 PM – 10:15 PM',
      actor: 'Arthur Collins & Dr. Hale',
      event: 'Arthur keeps Dr. Hale occupied across a 28-move chess match in the Library while the pre-planted trap unfolds down the hall.'
    },
    {
      time: '9:18 PM – 9:32 PM',
      actor: 'Daniel & Adrian',
      event: 'Loud argument over Daniel’s £120,000 Mayfair debt; Daniel storms out at 9:32 PM and punches the oak stair banister, never stepping outdoors.'
    },
    {
      time: '9:35 PM',
      actor: 'Adrian Blackwood',
      event: 'Swallows his doctored Friday #0 capsule with water/brandy at his desk—masked completely by the gelatin shell.'
    },
    {
      time: '9:52 PM – 10:03 PM',
      actor: 'Eleanor Blackwood',
      event: 'Slips out the Rear Iron Gate in satin heels to pass her separation portfolio to her lover’s driver, smokes in the greenhouse, and returns via the Kitchen (seen by Margaret).'
    },
    {
      time: '9:58 PM – 10:04 PM',
      actor: 'Adrian Blackwood',
      event: 'Deadbolts the oak study door from inside at 9:58 PM (leaving the key in the keyhole), then opens his electronic wall safe at 10:04 PM to log a 9:00 AM fraud memorandum.'
    },
    {
      time: '10:12 PM – 10:15 PM',
      actor: 'Adrian Blackwood',
      event: 'Taxine B triggers abrupt ventricular fibrillation; Adrian collapses at 10:14 PM inside the genuinely sealed study, knocking over and shattering his clean crystal tumbler across his ink ledger.'
    },
    {
      time: '10:18 PM – 10:40 PM',
      actor: 'Dr. Victor Hale & Arthur Collins',
      event: 'Dr. Hale remains upstairs in the Guest Bedroom calling his solicitor over Wi-Fi. At 10:25 PM, Arthur listens outside the study door in yew-stained Wellingtons, then mops his damp peat tracks with pine disinfectant at 10:28 PM before waking Daniel at 10:43 PM.'
    },
    {
      time: '10:45 PM – 10:50 PM',
      actor: 'Arthur, Daniel, & Dr. Hale',
      event: 'Arthur and Daniel force the bolted oak door. Dr. Hale initially guesses natural cardiac arrest, while Arthur blames the hallway mop streak on Daniel.'
    }
  ],
  fullCaseExplanation:
    'Arthur Collins exploited 38 years of unquestioned household trust to conceal a £340,000 Trust Vault bullion theft uncovered by the Hargrave & Finch Forensic Audit (Custodian Key-Token #02). Knowing Adrian would summon County Fraud detectives at 9:00 AM, Arthur harvested English Yew (Taxus baccata) behind the greenhouse, reduced a concentrated Taxine B powder in a Kitchen copper pan, and packed it into a #0 blue-and-white gelatin capsule—leaving behind copper-oxide traces in the utility sink P-trap and a white cotton silver-glove fiber pinched in the capsule seam. Delivering the nightly tray at 8:55 PM, Arthur swapped Adrian’s Friday capsule, then sat Dr. Hale down for an hour-long Library chess match (9:15–10:15 PM) as an alibi. Adrian swallowed the tasteless capsule around 9:35 PM, genuinely deadbolted his study door from inside at 9:58 PM, opened his safe alive at 10:04 PM, and succumbed to sudden Taxine B ventricular fibrillation at 10:14 PM—shattering his clean crystal tumbler across the blotter. Arthur’s subsequent lie that he mopped "Daniel’s muddy boots" outside the study collapsed when forensic soil testing matched the mopped grit and greenhouse yew needles exclusively to Arthur’s own Wellingtons.'
};

export const MOTIVE_OPTIONS = [
  {
    id: 'motive_vault_embezzlement',
    label: 'Preventing 9:00 AM fraud arrest after the Hargrave audit exposed £340,000 in Trust Vault replicas under Custodian Key-Token #02'
  },
  {
    id: 'motive_insurance_fraud',
    label: 'Covering up a falsified 2024 cardiac life-insurance clearance before morning underwriting disclosure'
  },
  {
    id: 'motive_inheritance_codicil',
    label: 'Securing a £1.8M spousal inheritance before Adrian signed a punitive separation codicil'
  },
  {
    id: 'motive_gambling_debt',
    label: 'Desperation over £120,000 in London gambling debts and accusations of vault coin theft'
  },
  {
    id: 'motive_foundry_sale',
    label: 'Halting a secret offshore Foundry liquidation that threatened executive severance'
  }
];

export const METHOD_OPTIONS = [
  {
    id: 'method_yew_capsule_sealed',
    label: 'Crude Taxus baccata (English Yew) alkaloid cooked in a Kitchen copper pan and packed into Adrian’s Friday #0 capsule at 8:55 PM, causing delayed cardiac arrest after Adrian locked himself in'
  },
  {
    id: 'method_brandy_decanter',
    label: 'Lethal pharmaceutical sedative poured directly into the crystal brandy decanter on the desk'
  },
  {
    id: 'method_window_escape',
    label: 'Silent lethal injection followed by escaping out the garden sash window via an automatic exterior latch'
  },
  {
    id: 'method_blunt_assault',
    label: 'Blunt-force strike during a late-night struggle disguised behind a staged broken glass'
  }
];

export const OPPORTUNITY_OPTIONS = [
  {
    id: 'opp_855_plant_915_alibi',
    label: 'Capsule planted at 8:55 PM during nightly tray service, with the 9:15–10:15 PM Library chess match engineered as alibi cover while delayed Taxine B acted at ~10:14 PM'
  },
  {
    id: 'opp_912_hearth',
    label: 'Administered at 9:12 PM while burning documents in the study hearth right before chess began'
  },
  {
    id: 'opp_918_argument',
    label: 'Between 9:18 PM and 9:32 PM during the heated study argument before the safe was opened'
  },
  {
    id: 'opp_952_gate',
    label: 'Between 9:52 PM and 10:03 PM via an outside accomplice admitted through the Rear Iron Gate'
  }
];
