import { EvidenceItem } from '../types/game';

export const EVIDENCE_CATALOG: Record<string, EvidenceItem> = {
  ev_autopsy_prelim: {
    id: 'ev_autopsy_prelim',
    title: 'Dr. Hale’s On-Scene Pronouncement',
    category: 'Testimony',
    locationFound: 'Private Study (Initial Briefing)',
    source: 'Dr. Victor Hale (10:48 PM)',
    reliability: 'Low',
    reliabilityReason: 'Verbal assessment made hastily before independent autopsy or toxicology.',
    summary: 'Dr. Hale initially attributed Adrian’s death to acute natural cardiac arrest inside a double-locked room.',
    detailedDescription:
      'Upon forced entry at 10:45 PM, Dr. Victor Hale checked Adrian’s carotid pulse and pupils, announcing to Arthur Collins and Daniel Blackwood that Adrian appeared to have suffered a sudden coronary arrest around 10:15 PM—citing Adrian’s history of mild hypertension.',
    plateType: 'medical_report',
    forensicRequestId: 'for_coroner_autopsy'
  },
  ev_coroner_autopsy: {
    id: 'ev_coroner_autopsy',
    title: 'Independent Autopsy & Gastric Capsule Exam',
    category: 'Forensic',
    locationFound: 'County Medical Examiner',
    source: 'Dr. R. Patel (ME Report #ME-914)',
    reliability: 'Verified',
    reliabilityReason: 'Independent pathological autopsy and gastric microscopy.',
    summary: 'Zero needle marks, zero blunt trauma, clear arteries. Half-dissolved #0 gelatin capsule shell found in stomach; fatal ventricular fibrillation ~10:14 PM.',
    detailedDescription:
      'Coronary arteries are unobstructed and cranial/facial exam reveals zero blunt trauma—clearing any physical assault. Crucially, skin inspection confirms ZERO fresh needle punctures. Gastric lavage recovers fragments of a blue-and-white #0 gelatin capsule consumed ~35–40 minutes prior to acute ventricular fibrillation around 10:12–10:15 PM, containing a pinched white cotton textile fiber.',
    plateType: 'autopsy_diagram',
    incriminatesMurderer: true
  },
  ev_oak_door: {
    id: 'ev_oak_door',
    title: 'Forced Oak Study Door & Interior Key',
    category: 'Physical',
    locationFound: 'Private Study — Hall Threshold',
    source: 'Crime Scene Inspection',
    reliability: 'High',
    reliabilityReason: 'Physical lock geometry and splintered brass keeper verified on scene.',
    summary: 'Heavy oak door was genuinely deadbolted from inside with the sole brass key resting in the interior keyhole.',
    detailedDescription:
      'The heavy brass mortise bolt was thrown from inside before Arthur Collins and Daniel forced the door jamb at 10:45 PM. No hidden hallway or transom exists, and the interior key stem blocked the keyhole—confirming Adrian sealed the door himself.',
    plateType: 'door_lock'
  },
  ev_sash_window: {
    id: 'ev_sash_window',
    title: 'Interior-Bolted Sash Window & Unbroken Cobwebs',
    category: 'Physical',
    locationFound: 'Private Study — Garden-Facing Wall',
    source: 'Crime Scene Deep Inspection',
    reliability: 'High',
    reliabilityReason: 'Interior turn-catch and intact exterior sill cobwebs observed directly.',
    summary: 'Brass window catch was latched from inside, and dusty exterior cobwebs along the outer meeting rail remain completely unbroken.',
    detailedDescription:
      'Unlike an automatic spring-latch, this heavy sash uses a manual brass turn-catch bolted firmly from inside. Inspection of the exterior stone sill reveals undisturbed dust and delicate cobwebs spanning the lower sash seam—proving nobody climbed in or out via the window.',
    plateType: 'sash_window'
  },
  ev_brandy_glass: {
    id: 'ev_brandy_glass',
    title: 'Shattered Tumbler, Decanter & 10:14 PM Ink Streak',
    category: 'Physical',
    locationFound: 'Private Study — Mahogany Desk',
    source: 'Crime Scene Inspection',
    reliability: 'High',
    reliabilityReason: 'Physical desk arrangement and fountain-pen blotter smudge photographed at 11:05 PM.',
    summary: 'Crystal tumbler lies shattered across Adrian’s ink ledger beside an upright decanter; wet ink dragged off the page during sudden collapse.',
    detailedDescription:
      'Adrian’s cut-crystal tumbler lies tipped and shattered across the leather blotter while the stoppered crystal decanter stands upright beside the banker lamp. A fresh fountain-pen ink trail cuts diagonally across his unfinished memo ("County Fraud 9:00 AM — Custodian #02..."), marking the instant sudden collapse swept the glass off the desk. Requires Forensic Toxicology.',
    plateType: 'brandy_glass',
    forensicRequestId: 'for_tumbler_tox'
  },
  ev_brandy_tox: {
    id: 'ev_brandy_tox',
    title: 'Decanter & Tumbler Shards Toxicology Screen',
    category: 'Forensic',
    locationFound: 'Forensic Toxicology Lab',
    source: 'County Lab Report #TOX-518',
    reliability: 'Verified',
    reliabilityReason: 'LC-MS/MS chemical screen of glass shards and decanter liquid.',
    summary: 'Both the crystal decanter and shattered tumbler contain ONLY pure single-malt brandy and water—ZERO poison or sedatives.',
    detailedDescription:
      'Mass spectrometry of the brandy decanter and residual moisture on the shattered crystal shards detects pure aged Cognac/brandy and mineral water with zero pharmaceutical sedatives, zero cyanide, and zero plant alkaloids. Lab Limitation: Eliminates the decanter and glass as the poison delivery vehicle; focus must shift to solid oral medication.',
    plateType: 'toxicology_chart',
    isRedHerring: true
  },
  ev_safe_audit: {
    id: 'ev_safe_audit',
    title: 'Wall Safe Telemetry & Hargrave Valuation Audit',
    category: 'Digital',
    locationFound: 'Private Study — Concealed Wall Safe',
    source: 'Digital Forensics & Document Extraction',
    reliability: 'Verified',
    reliabilityReason: 'Tamper-evident EEPROM audit memory and sealed Hargrave & Finch accounting report.',
    summary: 'Safe opened by Adrian’s PIN at 8:31 PM and again at 10:04 PM; holds Hargrave Audit exposing £340,000 Trust Vault theft by Custodian Key-Token #02.',
    detailedDescription:
      'Safe controller memory logs [20:31:05 — OPENED (Adrian Personal PIN)] and [22:04:11 — OPENED (Adrian Personal PIN)], proving Adrian was alive inside his locked study at 10:04 PM. Inside rests a couriered Hargrave & Finch Forensic Valuation Audit (received 6:45 PM) documenting £340,000 in Trust Vault gold sovereigns and 1890 bearer bonds swapped for brass-plated replicas—all accessed under Custodian Key-Token #02, with County Fraud inspection set for 9:00 AM Nov 18.',
    plateType: 'safe_log',
    incriminatesMurderer: true
  },
  ev_pillbox_trace: {
    id: 'ev_pillbox_trace',
    title: 'Brass Desk Pill-Case & #0 Capsule Residue',
    category: 'Physical',
    locationFound: 'Private Study — Desk Organizer',
    source: 'Crime Scene Deep Inspection',
    reliability: 'High',
    reliabilityReason: 'Physical residue recovered directly from the Friday Nov 17 compartment.',
    summary: 'Friday (Nov 17) slot is empty; velvet lining holds loose cornstarch powder and a blue gelatin flake.',
    detailedDescription:
      'Tucked inside Adrian’s desk drawer sits his 7-day brass prescription case for evening reflux/hypertension capsules. Monday–Thursday slots are empty, Saturday–Sunday hold intact blue-and-white #0 capsules, and Friday (Nov 17) is empty—leaving fine off-white starch grains and a torn gelatin speck along the brass rim. Requires Botanical Mass-Spec.',
    plateType: 'pill_case',
    forensicRequestId: 'for_capsule_botany',
    incriminatesMurderer: true
  },
  ev_toxicology_botanical: {
    id: 'ev_toxicology_botanical',
    title: 'Botanical Alkaloid & Copper-Oxide Mass-Spec',
    category: 'Forensic',
    locationFound: 'Forensic Pharmacology Lab',
    source: 'Lab Report #PHM-942',
    reliability: 'Verified',
    reliabilityReason: 'Direct mass-spectrometry profile of gastric contents and pillbox starch residue.',
    summary: 'Fatal capsule held crude Taxus baccata (English Yew) Taxine B alkaloid mixed with copper-oxide salts—NOT any clinic drug.',
    detailedDescription:
      'Targeted mass spectrometry identifies Taxine B (cardiotoxic alkaloid from English Yew, Taxus baccata) bound with cornstarch filler and trace copper-oxide salts characteristic of boiling down plant material in an unlined copper kitchen pan. Zero synthetic pharmaceuticals from Dr. Hale’s medical kit are present.',
    plateType: 'mass_spec',
    incriminatesMurderer: true
  },
  ev_fireplace_scrap: {
    id: 'ev_fireplace_scrap',
    title: 'Charred 2024 Insurance Clearance ("...HALE, V.")',
    category: 'Physical',
    locationFound: 'Private Study — Fireplace Grate',
    source: 'Crime Scene Deep Inspection',
    reliability: 'High',
    reliabilityReason: 'Physical charred paper corner recovered from study hearth.',
    summary: 'Partially burned underwriting sheet reading "...HALE, V. — CARDIAC STRESS CLEARANCE 2024 / POLICY #881".',
    detailedDescription:
      'Nestled under dark coal ash in the study hearth lies a scorched corner of insurance underwriting stationery bearing Dr. Victor Hale’s partial signature and "CARDIAC CLEARANCE 2024". Someone burned this personal document in the grate tonight.',
    plateType: 'charred_paper',
    isRedHerring: true
  },
  ev_mop_streak: {
    id: 'ev_mop_streak',
    title: 'Pine-Scented Mop Streak Outside Study Door',
    category: 'Physical',
    locationFound: 'Main Hall — Outside Study Door',
    source: 'Crime Scene Inspection',
    reliability: 'High',
    reliabilityReason: 'Physical floor residue and trapped botanical grit.',
    summary: 'A 4-foot parquet patch right outside the study door was hastily mopped tonight, leaving damp pine odor and dark peat/evergreen grit.',
    detailedDescription:
      'While the surrounding Main Hall oak parquet is bone dry, a four-foot arc directly outside the study threshold remains tacky with pine disinfectant and holds two microscopic fragments of dark greenhouse peat and a crushed evergreen needle tip.',
    plateType: 'mop_floor',
    incriminatesMurderer: true
  },
  ev_daniel_knuckle: {
    id: 'ev_daniel_knuckle',
    title: 'Banister Dent & Daniel’s Dry Chelsea Boots',
    category: 'Photograph',
    locationFound: 'Main Hall — Oak Staircase',
    source: 'Scene Documentation',
    reliability: 'High',
    reliabilityReason: 'Wood splinter impression and footwear moisture check documented directly.',
    summary: 'Stair newel dent matches Daniel’s scraped right knuckles—and his size 11 Chelsea boots beside the lower coat bench are completely dry and mud-free.',
    detailedDescription:
      'A fresh crescent dent on the oak staircase post contains skin flakes matching Daniel Blackwood’s bruised right knuckles from storming upstairs. Crucially, the lug-soled Chelsea boots Daniel wore this evening sit completely dry and spotless of garden mud or peat.',
    plateType: 'knuckle_photo',
    isRedHerring: true
  },
  ev_pbx_log: {
    id: 'ev_pbx_log',
    title: 'Manor PBX & Guest Bedroom Wi-Fi Log',
    category: 'Digital',
    locationFound: 'Main Hall — Communications Alcove',
    source: 'Manor Network Console',
    reliability: 'Verified',
    reliabilityReason: 'Hardware router & PBX call timestamp log.',
    summary: 'Study landline idle after 9:05 PM; Guest Bedroom router shows continuous VoIP/web activity by Dr. Hale from 10:18 PM to 10:40 PM.',
    detailedDescription:
      'Switchboard telemetry logs Adrian’s final call ending at 9:05 PM. Meanwhile, the upstairs Guest Bedroom access point records Dr. Hale’s tablet and phone conducting a continuous 22-minute encrypted legal call from 10:18 PM to 10:40 PM—confirming Hale remained upstairs after chess ended.',
    plateType: 'pbx_log'
  },
  ev_key_register: {
    id: 'ev_key_register',
    title: 'Manor Trust Vault Custodian Register',
    category: 'Document',
    locationFound: 'Main Hall — Console Drawer',
    source: 'Deep Console Inspection',
    reliability: 'Verified',
    reliabilityReason: 'Official signed estate security log.',
    summary: 'Assigns Vault Custodian Key-Token #01 to Adrian Blackwood, Key-Token #02 to Arthur Collins, and Key-Token #03 to Margaret Hayes (Revoked 2023).',
    detailedDescription:
      'Locked inside the Main Hall console ledger, the estate vault access registry lists active hardware token assignments: Token #01 (Adrian Blackwood), Token #02 (Arthur Collins — Butler & Chief Steward), and Token #03 (Margaret Hayes — Marked REVOKED May 2023).',
    plateType: 'key_register',
    incriminatesMurderer: true
  },
  ev_chess_board: {
    id: 'ev_chess_board',
    title: 'Library Chess Board & 9:15–10:15 PM Match Log',
    category: 'Physical',
    locationFound: 'Library — Center Table',
    source: 'Crime Scene Inspection',
    reliability: 'High',
    reliabilityReason: '28-move game state and Dr. Hale’s pocket-watch note confirm full-hour match.',
    summary: 'Unfinished 28-move Queen’s Gambit and two drained teacups corroborate Arthur & Dr. Hale’s 9:15–10:15 PM chess session.',
    detailedDescription:
      'Twenty-eight moves stand undisturbed beside two cooled teacups and a handwritten score pad dated Nov 17 ("9:15–10:15 PM — A.C. vs V.H."). Arthur invited Dr. Hale to play for the exact hour during which Adrian swallowed his evening capsule and succumbed inside the study.',
    plateType: 'chess_board',
    incriminatesMurderer: true
  },
  ev_usb_audit: {
    id: 'ev_usb_audit',
    title: 'Hidden Silver USB Drive (Foundry Sale Terms)',
    category: 'Digital',
    locationFound: 'Library — Hollowed Maritime Ledger',
    source: 'Deep Bookcase Search',
    reliability: 'Verified',
    reliabilityReason: 'Workstation file metadata and download timestamp.',
    summary: 'Copied at 8:47 PM by Margaret Hayes; holds Adrian’s secret offshore Foundry sale term sheet threatening 400 jobs and severance.',
    detailedDescription:
      'Concealed inside a hollowed ledger on the Industrial Archive shelf, the silver USB contains confidential M&A term sheets downloaded at 8:47 PM tonight. Margaret intended to leak the proposed liquidation to minority board directors at tomorrow’s meeting—requiring Adrian alive to face the board.',
    plateType: 'usb_drive',
    isRedHerring: true
  },
  ev_botany_volume: {
    id: 'ev_botany_volume',
    title: 'Bookmarked Botanical Compendium (Taxus baccata)',
    category: 'Document',
    locationFound: 'Library — Bay Window Reading Stand',
    source: 'Deep Reading Stand Search',
    reliability: 'High',
    reliabilityReason: 'Physical volume left open with a pressed household paper bookmark.',
    summary: 'Opened to "Taxus baccata (English Yew): Ethanol Extraction & Delayed Cardiac Toxicity (30–45 min)".',
    detailedDescription:
      'Tucked on the lower shelf of the Library reading stand sits an estate horticultural manual marked with a folded pantry shopping slip at the chapter on English Yew: detailing ethanol reduction of Taxine B alkaloids, intense bitterness requiring encapsulation, and abrupt ventricular arrest 30–45 minutes post-ingestion.',
    plateType: 'botany_book',
    incriminatesMurderer: true
  },
  ev_tea_kettle: {
    id: 'ev_tea_kettle',
    title: 'Warm Kettle, Chamomile Mug & Service Slate',
    category: 'Physical',
    locationFound: 'Kitchen — Prep Counter',
    source: 'Crime Scene Inspection',
    reliability: 'Medium',
    reliabilityReason: 'Residual kettle heat and chalk service schedule confirm timing.',
    summary: 'Warm kettle and chamomile mug corroborate Margaret’s 10:00 PM tea; chalk slate logs "8:55 PM — Nightly Tonic & Decanter to Study (A.C.)".',
    detailedDescription:
      'A stoneware mug with Margaret’s lipstick trace sits beside the warm copper kettle, confirming she stood by the Kitchen range around 10:00 PM. Beside the doorway, the butler’s chalk schedule logs dinner cleared at 8:15 PM and "8:55 PM — Nightly water, pill tray & decanter to Study (A.C.)".',
    plateType: 'tea_kettle'
  },
  ev_eleanor_shoes: {
    id: 'ev_eleanor_shoes',
    title: 'Gravel-Dusted Satin Evening Heels',
    category: 'Physical',
    locationFound: 'Kitchen — Garden Door Boot Tray',
    source: 'Crime Scene Inspection',
    reliability: 'High',
    reliabilityReason: 'East-gate cinder gravel and menthol cigarette ash on heels.',
    summary: 'Eleanor’s burgundy satin heels tucked near the door carry east-gate cinder gravel and cigarette ash—zero yew needles or greenhouse peat.',
    detailedDescription:
      'Resting beside the service door, Eleanor Blackwood’s heels show damp cinder grit matching the Rear Iron Gate pathway and fine cigarette ash from smoking outside—distinct from the dark peat compost and yew clippings near the rear hedge.',
    plateType: 'satin_shoes',
    isRedHerring: true
  },
  ev_arthur_boots: {
    id: 'ev_arthur_boots',
    title: 'Arthur’s Mud-Caked Rubber Wellingtons',
    category: 'Physical',
    locationFound: 'Kitchen — Rear Boot Rack',
    source: 'Deep Boot Tray Search',
    reliability: 'High',
    reliabilityReason: 'Physical rubber tread wedged with dark peat and evergreen needles.',
    summary: 'Arthur’s heavy rubber Wellingtons hidden behind the mop bucket carry damp greenhouse peat and crushed evergreen needles in the heel cleats.',
    detailedDescription:
      'Pushed to the back of the Kitchen utility rack beside the wrung-out pine mop sit Arthur Collins’s size 9 rubber Wellingtons. Wet dark peat soil and clipped evergreen needle fragments cling inside the heel grooves. Requires Footwear Soil & Needle Match.',
    plateType: 'wellingtons',
    forensicRequestId: 'for_boot_soil',
    incriminatesMurderer: true
  },
  ev_soil_fiber_match: {
    id: 'ev_soil_fiber_match',
    title: 'Forensic Soil & Botanical Boot Match',
    category: 'Forensic',
    locationFound: 'Forensic Trace Lab',
    source: 'Lab Report #TR-204',
    reliability: 'Verified',
    reliabilityReason: 'Palynology, soil mineral, and Taxus leaf-cuticle microscopy.',
    summary: 'Arthur’s Wellingtons match BOTH the yew-hedge soil and the grit mopped outside the study door—refuting his claim about Daniel’s boots.',
    detailedDescription:
      'Microscopic soil and cuticle analysis confirms identical Taxus baccata fragments and greenhouse peat across: (1) Arthur’s rubber Wellingtons, (2) the Garden yew-shears soil, and (3) the damp pine-mopped patch outside the study door. Eliminates Daniel’s dry boots and Eleanor’s gate-gravel heels.',
    plateType: 'tread_match',
    incriminatesMurderer: true
  },
  ev_copper_pan: {
    id: 'ev_copper_pan',
    title: 'Scrubbed Copper Reduction Pan & Sink P-Trap',
    category: 'Physical',
    locationFound: 'Kitchen — Scullery & Utility Sink',
    source: 'Deep Scullery Search',
    reliability: 'High',
    reliabilityReason: 'Physical cookware and plumbing trap isolated behind scullery door.',
    summary: 'A small unlined copper sauce pan sits freshly scrubbed yet warm beneath the scullery counter; sink drain smells of spirits & pine soap.',
    detailedDescription:
      'Tucked inside the low scullery cabinet sits an unlined hammered copper reduction pan recently scoured with pine cleanser, matching Margaret’s observation of a warm pan near 10:00 PM. Swabbing the utility sink P-trap recovers dark green plant pulp. Requires Copper & Sink Micro-Exam.',
    plateType: 'copper_pan',
    forensicRequestId: 'for_sink_copper',
    incriminatesMurderer: true
  },
  ev_sink_trap_match: {
    id: 'ev_sink_trap_match',
    title: 'Copper Pan, Sink Trap & Glove Fiber Match',
    category: 'Forensic',
    locationFound: 'Forensic Micro-Trace Lab',
    source: 'Lab Report #MT-317',
    reliability: 'Verified',
    reliabilityReason: 'SEM-EDS copper oxide profile, botanical histology, and textile fiber match.',
    summary: 'Sink P-trap yields crushed Taxus needles, ethanol, copper-oxide identical to Adrian’s stomach capsule, and a matching white cotton glove fiber.',
    detailedDescription:
      'Electron microscopy and chromatography match crushed Taxus baccata pulp and copper-oxide scale from the Kitchen copper pan & utility P-trap directly to the lethal capsule residue in Adrian’s stomach—alongside a bleached white cotton weave fiber identical to butler’s silver-polishing gloves.',
    plateType: 'sink_trap',
    incriminatesMurderer: true
  },
  ev_medical_bag: {
    id: 'ev_medical_bag',
    title: 'Dr. Hale’s Gladstone Bag (All Vials Intact)',
    category: 'Physical',
    locationFound: 'Guest Bedroom — Wardrobe Bench',
    source: 'Crime Scene Inspection',
    reliability: 'High',
    reliabilityReason: 'Sealed factory crimp caps on all injectable emergency vials verified.',
    summary: 'Every sedative and cardiac ampoule inside Hale’s bag has unbroken factory crimp seals; carries standard #0 reflux capsule sample bottle.',
    detailedDescription:
      'Inspection of Dr. Victor Hale’s leather physician case shows all injectable vials (epinephrine, atropine, diazepam) carry intact factory metal seals—contradicting any injection theory. His prescription pocket kit contains standard commercial #0 blue-and-white omeprazole/reflux capsules matching Adrian’s regular dose.',
    plateType: 'medical_bag'
  },
  ev_hale_note: {
    id: 'ev_hale_note',
    title: 'Dr. Hale’s 2024 Insurance Margin Note',
    category: 'Document',
    locationFound: 'Guest Bedroom — Nightstand Journal',
    source: 'Deep Journal Inspection',
    reliability: 'High',
    reliabilityReason: 'Handwritten note in Hale’s clinical pocket pad.',
    summary: 'Note reads: "A.B. 7:40 PM — threatens retracting 2024 insurance cardiac clearance 9 AM. Must recover copy before underwriters see."',
    detailedDescription:
      'Folded inside Hale’s cardiology journal is a hastily scribbled clinic memo: "7:40 PM — Adrian threatening to report my 2024 insurance cardiac clearance to underwriters tomorrow 9 AM. Must pull and burn my copy tonight." Explains why Hale visited the study hearth at 9:12 PM.',
    plateType: 'appointment_note',
    isRedHerring: true
  },
  ev_yew_shears: {
    id: 'ev_yew_shears',
    title: 'Freshly Clipped Yew Hedge & Sap-Stained Shears',
    category: 'Physical',
    locationFound: 'Garden — Rear Greenhouse Hedge',
    source: 'Crime Scene Inspection',
    reliability: 'High',
    reliabilityReason: 'Freshly severed evergreen shoots and wet green sap on steel blades.',
    summary: 'Two bare twigs clipped cleanly from the toxic English Yew (Taxus baccata) hedge behind the greenhouse; sticky green sap coats shears.',
    detailedDescription:
      'Behind the glass conservatory sits an ancient English Yew border showing freshly severed young shoots. Resting behind compost sacks, steel pruning shears retain wet resinous green sap and yew pollen—placed directly beside damp Wellington boot impressions.',
    plateType: 'yew_shears',
    incriminatesMurderer: true
  },
  ev_broker_receipt: {
    id: 'ev_broker_receipt',
    title: 'Hidden Bullion Broker Slip & Cotton Gloves',
    category: 'Document',
    locationFound: 'Garden — Greenhouse Waterproof Tin',
    source: 'Deep Greenhouse Search',
    reliability: 'Verified',
    reliabilityReason: 'Hatton Garden broker receipt and stained cotton silver gloves sealed in tin.',
    summary: 'Tin hidden behind compost holds a £185,000 Hatton Garden receipt for "Custodian #02" and white cotton silver-polishing gloves with a torn cuff.',
    detailedDescription:
      'Buried inside a waterproof biscuit tin behind the potting bench sits a Hatton Garden bullion broker settlement ("£185,000 Bearer Payout — Custodian #02, 14 Gold Sovereigns & Rail Bonds") wrapped in a pair of white cotton butler’s silver-polishing gloves—one thumb stained faint amber-green with a frayed thread matching the capsule seam.',
    plateType: 'broker_receipt',
    incriminatesMurderer: true
  },
  ev_gate_sensor: {
    id: 'ev_gate_sensor',
    title: 'Rear Iron Gate Infrared Motion Log',
    category: 'Digital',
    locationFound: 'Garden — Rear Iron Gate',
    source: 'Security Controller Extraction',
    reliability: 'Verified',
    reliabilityReason: 'Battery-backed infrared perimeter counter.',
    summary: 'Gate tripped 9:52 PM – 10:02 PM (Eleanor’s separation portfolio handoff), with ZERO outside entries before or after.',
    detailedDescription:
      'Perimeter sensor records an interior exit and immediate return between 21:52:10 and 22:02:04—corroborating Eleanor Blackwood passing her packed separation bag to her gallery partner’s driver at the gate without anyone entering the manor grounds.',
    plateType: 'gate_sensor'
  }
};

export const EVIDENCE_LIST: EvidenceItem[] = Object.values(EVIDENCE_CATALOG);
