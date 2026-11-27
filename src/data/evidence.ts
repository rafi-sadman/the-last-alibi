import { EvidenceItem } from '../types/game';

export const EVIDENCE_CATALOG: Record<string, EvidenceItem> = {
  ev_autopsy_prelim: {
    id: 'ev_autopsy_prelim',
    title: 'Dr. Hale’s On-Scene Pronouncement',
    category: 'Testimony',
    locationFound: 'Private Study (Initial Briefing)',
    source: 'Dr. Victor Hale (10:48 PM)',
    reliability: 'Low',
    reliabilityReason: 'Verbal assessment made by an interested witness prior to formal forensic examination.',
    summary: 'Dr. Hale attributed Adrian’s death to acute coronary thrombosis occurring around 9:42 PM.',
    detailedDescription:
      'Upon forced entry at 10:45 PM, Dr. Victor Hale checked Adrian’s carotid pulse and pupils, announcing to Arthur Collins and Daniel Blackwood that Adrian had suffered a fatal heart attack roughly an hour earlier—corroborated, he suggested, by the shattered clock stopped at 9:42 PM.',
    plateType: 'medical_report'
  },
  ev_oak_door: {
    id: 'ev_oak_door',
    title: 'Forced Oak Study Door & Interior Key',
    category: 'Physical',
    locationFound: 'Private Study — Hall Threshold',
    source: 'Crime Scene Inspection',
    reliability: 'High',
    reliabilityReason: 'Physical lock geometry verified on scene.',
    summary: 'Heavy oak door was deadbolted from the inside with the sole brass key resting in the interior keyhole.',
    detailedDescription:
      'The heavy brass mortise bolt was thrown from inside before Arthur Collins and Daniel forced the door jamb at 10:45 PM. No secondary hallway entrance exists, and the exterior keyhole remained blocked by the interior key stem.',
    plateType: 'door_lock'
  },
  ev_stopped_clock: {
    id: 'ev_stopped_clock',
    title: 'Shattered Mantel Clock & Brass Paperweight',
    category: 'Physical',
    locationFound: 'Private Study — Desk & Hearth',
    source: 'Crime Scene Inspection',
    reliability: 'High',
    reliabilityReason: 'Physical damage and latent prints recovered cleanly.',
    summary: 'Clock glass shattered with hands frozen at 9:42 PM; nearby brass paperweight bears Daniel’s prints.',
    detailedDescription:
      'A heavy mantle timepiece rests cracked beside the hearth with its brass pendulum jammed at 9:42 PM. A cast-brass maritime paperweight lying 18 inches away carries Daniel Blackwood’s clean thumb and palm prints—consistent with being thrown during an argument.',
    plateType: 'clock_face',
    isRedHerring: true
  },
  ev_brandy_glass: {
    id: 'ev_brandy_glass',
    title: 'Half-Empty Crystal Brandy Glass',
    category: 'Physical',
    locationFound: 'Private Study — Mahogany Desk',
    source: 'Crime Scene Inspection',
    reliability: 'High',
    reliabilityReason: 'Sealed directly into evidence custody.',
    summary: 'Unfinished amber brandy with faint crystalline sediment at the base of the tumbler.',
    detailedDescription:
      'Adrian’s crystal tumbler sits beside his leather blotter, half-drunk. Swirling the remaining 40mL against the banker’s lamp reveals fine, slow-dissolving white particulate settled along the bottom rim. Requires Forensic Toxicology.',
    plateType: 'brandy_glass',
    forensicRequestId: 'for_brandy_tox'
  },
  ev_brandy_tox: {
    id: 'ev_brandy_tox',
    title: 'Brandy & Blood Lorazepam Report',
    category: 'Forensic',
    locationFound: 'Forensic Toxicology Lab',
    source: 'County Lab Report #TOX-441',
    reliability: 'Verified',
    reliabilityReason: 'LC-MS/MS quantitative chemical verification.',
    summary: 'Brandy and blood contain lorazepam at 0.08 mg/L—sedating, but non-lethal.',
    detailedDescription:
      'Mass spectrometry confirms crushed lorazepam (Ativan) dissolved in the brandy tumbler and present in Adrian’s bloodstream at a therapeutic/sedating concentration (0.08 mg/L). Lab Limitation: This dosage causes heavy drowsiness and slurred motor response, NOT fatal respiratory arrest.',
    plateType: 'toxicology_chart',
    isRedHerring: true
  },
  ev_safe_log: {
    id: 'ev_safe_log',
    title: 'Electronic Wall Safe Audit Log',
    category: 'Digital',
    locationFound: 'Private Study — Concealed Wall Safe',
    source: 'Digital Forensics Extraction',
    reliability: 'Verified',
    reliabilityReason: 'Tamper-evident EEPROM audit memory inside safe controller.',
    summary: 'Safe was unlocked with Adrian’s personal 6-digit PIN at 10:01 PM—19 minutes AFTER the clock stopped.',
    detailedDescription:
      'Extracted controller telemetry from the Chubb electronic wall safe records: [20:12 — OPENED (Master PIN)] and [22:01:14 — OPENED (Adrian Personal PIN)]. Inside, the top shelf folder slot labeled "FOUNDRY COMPLIANCE — HALE" is completely empty.',
    plateType: 'safe_log',
    incriminatesMurderer: true
  },
  ev_hvac_log: {
    id: 'ev_hvac_log',
    title: 'Study Smart Thermostat Telemetry',
    category: 'Digital',
    locationFound: 'Private Study — Wall Controller',
    source: 'Manor Building Automation Log',
    reliability: 'Verified',
    reliabilityReason: 'Timestamped solid-state HVAC event history.',
    summary: 'Study setpoint manually dropped from 21.5°C to 11.0°C at 10:15 PM, then raised back to 21.5°C at 10:55 PM.',
    detailedDescription:
      'Building telemetry shows the study radiator valve was shut off and setpoint forced down to 11.0°C at 22:15:09, accelerating room chilling by nearly 10 degrees for 40 minutes before being restored to 21.5°C at 22:55:41—ten minutes after discovery.',
    plateType: 'hvac_log',
    incriminatesMurderer: true
  },
  ev_fireplace_scrap: {
    id: 'ev_fireplace_scrap',
    title: 'Charred Medical Clearance Scrap',
    category: 'Physical',
    locationFound: 'Private Study — Fireplace Grate',
    source: 'Crime Scene Deep Inspection',
    reliability: 'High',
    reliabilityReason: 'Physical document fragment recovered from cold ash.',
    summary: 'Unburned document corner bearing stamped ink: "...HALE, V. — CLEARANCE #402 / FOUNDRY".',
    detailedDescription:
      'Hidden beneath cold cinders inside the study hearth—whose chimney flue damper was cranked fully open—lies a scorched corner of heavyweight bond paper stamped with a Blackwood Precision Foundry header and the partial signature line "...HALE, V. — CLEARANCE #402".',
    plateType: 'charred_paper',
    incriminatesMurderer: true
  },
  ev_sash_window: {
    id: 'ev_sash_window',
    title: 'Self-Latching Sash Window & Sill Smudges',
    category: 'Physical',
    locationFound: 'Private Study — Garden-Facing Wall',
    source: 'Crime Scene Deep Inspection',
    reliability: 'High',
    reliabilityReason: 'Mechanical latch design and physical scuff marks observed directly.',
    summary: 'Weighted sash uses an automatic spring-latch that snaps locked from outside; rain smudges mark the exterior sill.',
    detailedDescription:
      'Although initially appearing bolted from inside, close examination of the meeting rail reveals an automatic bevelled brass spring-catch: pulling the heavy lower sash downward from the exterior terrace causes the bolt to snap shut automatically. Fresh horizontal scrape marks and damp rainwater smears sit along the outer sill.',
    plateType: 'sash_window',
    incriminatesMurderer: true
  },
  ev_coroner_autopsy: {
    id: 'ev_coroner_autopsy',
    title: 'County Coroner Autopsy & Bruise Micro-Exam',
    category: 'Forensic',
    locationFound: 'County Medical Examiner',
    source: 'Dr. R. Patel (ME Report #ME-882)',
    reliability: 'Verified',
    reliabilityReason: 'Independent pathological autopsy and histological cross-section.',
    summary: 'No heart attack. Cause of death: acute hypoxic respiratory arrest. TWO puncture tracks found inside left arm bruise.',
    detailedDescription:
      'Coroner finds clean coronary arteries—ruling out Dr. Hale’s "coronary thrombosis" claim. Pulmonary edema indicates silent respiratory paralysis. Microscopic sectioning of Adrian’s left antecubital bruise reveals TWO distinct needle tracks: one 6–7 hours old (consistent with 4:00 PM blood draw) and a second fresh peri-mortem micro-puncture.',
    plateType: 'autopsy_diagram',
    forensicRequestId: 'for_paralytic_spec',
    incriminatesMurderer: true
  },
  ev_toxicology_paralytic: {
    id: 'ev_toxicology_paralytic',
    title: 'Deep-Tissue Succinylcholine Match',
    category: 'Forensic',
    locationFound: 'Forensic Pharmacology Lab',
    source: 'Lab Report #PHM-909',
    reliability: 'Verified',
    reliabilityReason: 'Direct mass-spectrometry match between tissue trace and Garden glass ampoule.',
    summary: 'Succinylcholine metabolite (succinylmonocholine) at the fresh arm puncture matches residue in the snapped Garden ampoule.',
    detailedDescription:
      'Targeted tissue extraction around the fresh peri-mortem puncture site detects succinylmonocholine—a rapid-acting neuromuscular paralytic requiring cold-chain storage (2–8°C). Chemical batch impurities match residue swabbed from the snapped glass ampoule found beneath the Garden terrace flagstone.',
    plateType: 'mass_spec',
    incriminatesMurderer: true
  },
  ev_mop_streak: {
    id: 'ev_mop_streak',
    title: 'Pine-Scented Damp Streak Outside Study',
    category: 'Physical',
    locationFound: 'Main Hall — Outside Study Door',
    source: 'Crime Scene Inspection',
    reliability: 'Medium',
    reliabilityReason: 'Physical floor trace; motive for cleaning requires witness corroboration.',
    summary: 'Freshly wiped 4-foot parquet streak smelling of pine cleaner right outside the study threshold.',
    detailedDescription:
      'While the rest of the Main Hall parquet is dry and polished, a 4-foot patch directly outside the study door was hastily mopped earlier in the evening, leaving faint pine disinfectant residue and a single stray trace of red clay grit.',
    plateType: 'mop_floor'
  },
  ev_pbx_log: {
    id: 'ev_pbx_log',
    title: 'Manor PBX Telephone & Router Log',
    category: 'Digital',
    locationFound: 'Main Hall — Communications Alcove',
    source: 'Manor Network Console',
    reliability: 'Verified',
    reliabilityReason: 'ISP & local PBX hardware log.',
    summary: 'Adrian’s study extension made zero calls after 9:05 PM; Guest Bedroom Wi-Fi idle after 9:59 PM.',
    detailedDescription:
      'Telephone routing shows Adrian’s last call ended at 9:05 PM (to his corporate counsel, subject line flagged: "Morning Regulator Delivery"). No incoming calls occurred afterward. Notably, Guest Bedroom router telemetry shows zero device activity between 9:59 PM and 10:44 PM.',
    plateType: 'pbx_log'
  },
  ev_tweed_coat: {
    id: 'ev_tweed_coat',
    title: 'Dr. Hale’s Damp Herringbone Overcoat',
    category: 'Physical',
    locationFound: 'Main Hall — Coat Rack',
    source: 'Crime Scene Deep Inspection',
    reliability: 'High',
    reliabilityReason: 'Physical garment in main hall; gravel mineral matches study terrace.',
    summary: 'Shoulder and hem are cold and rain-damp, with crushed white limestone grit clinging to the lower cuff.',
    detailedDescription:
      'Hanging near the rear of the Main Hall rack, Dr. Victor Hale’s dark herringbone tweed overcoat is noticeably damp across the shoulders and hem—despite Hale claiming he never stepped outside after arriving at 3:30 PM. Fine crushed white limestone gravel clings to the lower cuff, matching only the rear study terrace path.',
    plateType: 'tweed_coat',
    incriminatesMurderer: true
  },
  ev_chess_board: {
    id: 'ev_chess_board',
    title: 'Library Chess Game & Two Teacups',
    category: 'Physical',
    locationFound: 'Library — Center Table',
    source: 'Crime Scene Inspection',
    reliability: 'High',
    reliabilityReason: 'Mid-game state corroborates Arthur and Victor’s joint session.',
    summary: 'Unfinished 24-move chess board and two drained Earl Grey cups corroborate Hale & Arthur’s 9:30–9:58 PM session.',
    detailedDescription:
      'A complex mid-game position sits undisturbed beside two cold porcelain teacups and an Ashworth pocket watch memo. Both Arthur and Dr. Hale’s prints appear on the pieces, confirming their alibi window until roughly 9:58 PM.',
    plateType: 'chess_board'
  },
  ev_usb_audit: {
    id: 'ev_usb_audit',
    title: 'Hidden Silver USB Drive (Foundry Audit)',
    category: 'Digital',
    locationFound: 'Library — Hollowed Metallurgical Volume',
    source: 'Deep Bookcase Search',
    reliability: 'Verified',
    reliabilityReason: 'Encrypted internal corporate documents & coroner filings.',
    summary: 'Contains 42 falsified Foundry worker medical clearances signed by Dr. Hale, plus Thomas Hayes’s 2022 inquest.',
    detailedDescription:
      'Concealed inside a hollowed-out Metallurgical Compendium Vol. IV, the silver USB drive holds downloaded PDFs from Adrian’s workstation (timestamped 8:53 PM Nov 17). The files expose systematic trichloroethylene poisoning at Blackwood Foundry, 42 clean medical clearances signed by Dr. Victor Hale, and the 2022 death certificate of machinist Thomas Hayes—Margaret Hayes’s brother.',
    plateType: 'usb_drive',
    incriminatesMurderer: true
  },
  ev_tea_kettle: {
    id: 'ev_tea_kettle',
    title: 'Warm Kettle & Chamomile Cup',
    category: 'Physical',
    locationFound: 'Kitchen — Prep Counter',
    source: 'Crime Scene Inspection',
    reliability: 'Medium',
    reliabilityReason: 'Residual warmth confirms use around 10:00–10:10 PM.',
    summary: 'Stovetop kettle still warm at 11:20 PM; single steeped chamomile mug bearing Margaret’s lipstick trace.',
    detailedDescription:
      'The copper kettle holds tepid water and a fresh chamomile teabag sits in a stoneware mug by the sink, corroborating Margaret Hayes’s presence in the Kitchen around 10:00 PM—where the side window overlooks the rear conservatory door.',
    plateType: 'tea_kettle'
  },
  ev_eleanor_shoes: {
    id: 'ev_eleanor_shoes',
    title: 'Mud-Flecked Satin Evening Heels',
    category: 'Physical',
    locationFound: 'Kitchen — Garden Door Boot Tray',
    source: 'Crime Scene Inspection',
    reliability: 'High',
    reliabilityReason: 'Dark peat soil matches greenhouse floor, not terrace limestone.',
    summary: 'Eleanor’s burgundy satin heels tucked behind boots, caked with dark potting compost and cigarette ash.',
    detailedDescription:
      'Tucked behind Arthur’s rubber Wellingtons beside the Kitchen garden door sit Eleanor Blackwood’s evening heels. Crucially, the heels carry dark greenhouse peat compost rather than the pale crushed limestone of the study terrace.',
    plateType: 'satin_shoes',
    isRedHerring: true
  },
  ev_medical_bag: {
    id: 'ev_medical_bag',
    title: 'Dr. Hale’s Gladstone Bag & Chilled Vial Sleeve',
    category: 'Physical',
    locationFound: 'Guest Bedroom — Wardrobe Shelf',
    source: 'Crime Scene Inspection',
    reliability: 'High',
    reliabilityReason: 'Physical inventory discrepancy inside locked/latched medical case.',
    summary: 'Insulated cold-chain vial sleeve (2–8°C) with chemical cold pack has ONE empty 2mL ampoule slot.',
    detailedDescription:
      'Inside Dr. Hale’s leather physician’s bag sits an insulated thermal sleeve labeled "COLD CHAIN 2–8°C" cooled by a spent chemical ice pack. Four slots hold emergency epinephrine and atropine ampoules; the fifth 2mL slot is conspicuously empty, alongside a 21G vacutainer hub used at 4:00 PM.',
    plateType: 'medical_bag',
    incriminatesMurderer: true
  },
  ev_hale_note: {
    id: 'ev_hale_note',
    title: 'Dr. Hale’s Handwritten Margin Memo',
    category: 'Document',
    locationFound: 'Guest Bedroom — Nightstand',
    source: 'Deep Inspection of Desk Blotter',
    reliability: 'High',
    reliabilityReason: 'Written in Hale’s own handwriting on hotel/clinic stationery.',
    summary: 'Note reads: "A.B. 7:30 PM — Refuses joint counsel. Intends full regulator disclosure 09:00 AM. Exposure: 18–20 yrs."',
    detailedDescription:
      'Folded inside a medical journal on the Guest Bedroom nightstand is a torn sheet from Hale’s pocket pad: "7:30 PM talk — A.B. refuses joint counsel. Intends full regulator disclosure 09:00 AM Nov 18. Personal exposure: falsified clearances = 18–20 yrs." Directly refutes Hale’s claim of relaxed relations.',
    plateType: 'appointment_note',
    incriminatesMurderer: true
  },
  ev_syringe_wrapper: {
    id: 'ev_syringe_wrapper',
    title: 'Crumpled 30G 1mL Syringe Wrapper',
    category: 'Physical',
    locationFound: 'Guest Bedroom — Bathroom Wastebasket',
    source: 'Deep Bathroom Search',
    reliability: 'High',
    reliabilityReason: 'Lot number traceable to Hale’s clinic supply.',
    summary: 'Sterile blister wrapper for an ultra-fine 30-gauge 1mL micro-syringe buried beneath tissues.',
    detailedDescription:
      'Tucked beneath crumpled tissues in the Guest Bathroom bin is a freshly torn paper-plastic peel pouch for a 30G 1mL fine-needle syringe. Requires Forensic Gauge Audit to compare against the 4:00 PM routine blood draw.',
    plateType: 'syringe_wrapper',
    forensicRequestId: 'for_needle_audit'
  },
  ev_needle_comparison: {
    id: 'ev_needle_comparison',
    title: 'Forensic Needle Gauge & Wound Audit',
    category: 'Forensic',
    locationFound: 'Forensic Pathology Lab',
    source: 'Lab Report #FPA-214',
    reliability: 'Verified',
    reliabilityReason: 'Physical gauge diameter matched against dermal wound track.',
    summary: '4:00 PM blood draw used a 21G vacutainer; the 30G wrapper matches ONLY the fresh peri-mortem puncture.',
    detailedDescription:
      'Standard venous blood draws require 21G–22G needles (0.8mm outer diameter), matching the older 4:00 PM puncture and the vacutainer hub in Dr. Hale’s bag. The 30G micro-syringe (0.3mm) cannot draw venous samples—its diameter matches the second, peri-mortem injection track inside Adrian’s arm bruise.',
    plateType: 'needle_gauge',
    incriminatesMurderer: true
  },
  ev_terrace_footprints: {
    id: 'ev_terrace_footprints',
    title: 'Limestone Terrace Shoe Impressions',
    category: 'Physical',
    locationFound: 'Garden — Study Window Terrace',
    source: 'Crime Scene Inspection',
    reliability: 'High',
    reliabilityReason: 'Clear mud/gravel impression beneath study sash window.',
    summary: 'Two men’s size 10.5 dress Oxford prints pressed directly under the study sash window.',
    detailedDescription:
      'Beneath the tall sash window on the pale crushed-limestone terrace, rain-softened mulch preserves two sharp impressions of a sleek men’s Oxford dress sole (approx. size 10.5)—wholly distinct from Daniel’s lug-soled boots. Requires Tread Cast Comparison.',
    plateType: 'footprints',
    forensicRequestId: 'for_shoe_cast'
  },
  ev_shoe_print_match: {
    id: 'ev_shoe_print_match',
    title: 'Forensic Shoe Tread Cast Comparison',
    category: 'Forensic',
    locationFound: 'Forensic Trace Lab',
    source: 'Lab Report #TR-119',
    reliability: 'Verified',
    reliabilityReason: 'High-resolution dental stone cast & outsole wear comparison.',
    summary: 'Terrace prints match Dr. Victor Hale’s size 10.5 leather Oxfords (distinct heel nick), eliminating Daniel and Eleanor.',
    detailedDescription:
      'Casting of the terrace impressions confirms a Goodyear-welted leather sole with a diagonal 4mm heel-edge nick matching Dr. Victor Hale’s size 10.5 dark brown Oxfords recovered from the Guest Bedroom shoe rack.',
    plateType: 'tread_match',
    incriminatesMurderer: true
  },
  ev_broken_ampoule: {
    id: 'ev_broken_ampoule',
    title: 'Snapped 2mL Glass Ampoule ("SUCCINYL...")',
    category: 'Physical',
    locationFound: 'Garden — Beneath Terrace Flagstone',
    source: 'Deep Garden Inspection',
    reliability: 'High',
    reliabilityReason: 'Physical container recovered near window exit path.',
    summary: 'Cracked 2mL clear glass vial hidden under a loose stepping stone; smeared label reads "...CCINYL... 20mg/mL".',
    detailedDescription:
      'Wedged beneath a tilted limestone paver four paces from the study window lies a snapped 2mL pharmaceutical glass ampoule and a bent 30G needle cap. Rain blurred the adhesive label, leaving only "...CCINYL... 20mg/mL / COLD CHAIN". Requires Mass-Spec Match.',
    plateType: 'glass_ampoule',
    forensicRequestId: 'for_paralytic_spec',
    incriminatesMurderer: true
  },
  ev_lorazepam_blister: {
    id: 'ev_lorazepam_blister',
    title: 'Empty Lorazepam Blister Pack (E. Blackwood)',
    category: 'Physical',
    locationFound: 'Garden — Greenhouse Compost Bin',
    source: 'Deep Greenhouse Search',
    reliability: 'High',
    reliabilityReason: 'Pharmacy prescription label intact.',
    summary: 'Two popped 1mg lorazepam foils prescribed to Eleanor Blackwood, buried under damp leaves and cigarette ash.',
    detailedDescription:
      'Beneath wet geranium clippings and two Virginia Slims butts in the greenhouse bin lies an empty foil blister strip for Lorazepam 1mg, dispensed to "E. Blackwood" on November 4. Two tablets are freshly punched out.',
    plateType: 'pill_blister',
    isRedHerring: true
  },
  ev_gate_sensor: {
    id: 'ev_gate_sensor',
    title: 'Driveway & Rear Gate Motion Log',
    category: 'Digital',
    locationFound: 'Garden — Rear Iron Gate',
    source: 'Security Controller Extraction',
    reliability: 'Verified',
    reliabilityReason: 'Infrared perimeter log with battery backup.',
    summary: 'Gate motion tripped at 8:32 PM (Daniel’s courier handoff), then ZERO perimeter crossings from 8:40 PM to 10:50 PM.',
    detailedDescription:
      'Perimeter sensor records an approach at the rear iron gate at 20:32:18 lasting 4 minutes, followed by zero external gate or driveway motion between 20:40 and 22:50—proving no outside assassin entered the estate during the murder window.',
    plateType: 'gate_sensor'
  },
  ev_daniel_knuckle: {
    id: 'ev_daniel_knuckle',
    title: 'Photo: Daniel’s Bruised Knuckle & Banister Dent',
    category: 'Photograph',
    locationFound: 'Main Hall — Oak Staircase',
    source: 'Scene Documentation',
    reliability: 'High',
    reliabilityReason: 'Wood splinter impression & skin abrasion geometry match.',
    summary: 'Fresh dent on the upper staircase newel post matches Daniel’s scraped right knuckles—no blood on Adrian.',
    detailedDescription:
      'A crescent indentation on the oak staircase post matches Daniel Blackwood’s swollen right knuckles, containing microscopic varnish flakes inside his skin abrasion. Together with the autopsy showing zero facial or cranial blunt trauma on Adrian, this confirms Daniel struck wood—not his father.',
    plateType: 'knuckle_photo',
    isRedHerring: true
  }
};

export const EVIDENCE_LIST: EvidenceItem[] = Object.values(EVIDENCE_CATALOG);
