import { ForensicRequest } from '../types/game';

export const FORENSIC_REQUESTS: ForensicRequest[] = [
  {
    id: 'for_coroner_autopsy',
    title: 'Independent Autopsy & Gastric Capsule Exam',
    department: 'County Medical Examiner',
    requiredEvidenceId: 'ev_autopsy_prelim',
    requestSummary: 'Verify Dr. Hale’s preliminary cardiac assumption with a complete pathological autopsy and gastric lavage.',
    findings:
      'Coronary arteries are unobstructed and there are ZERO needle punctures or blunt-trauma injuries. Gastric exam recovers fragments of a blue-and-white #0 gelatin capsule taken ~35–40 minutes before sudden ventricular fibrillation (~10:14 PM), pinching a stray white cotton fiber.',
    limitations:
      'LIMITATION: Establishes oral capsule timing (~9:35 PM ingestion) and eliminates injection/blunt assault, but does not identify the toxin or who filled the capsule.',
    unlockedEvidenceId: 'ev_coroner_autopsy',
    turnaroundLabel: 'Report Ready (#ME-914)'
  },
  {
    id: 'for_tumbler_tox',
    title: 'Brandy Decanter & Shattered Tumbler Screen',
    department: 'County Toxicology Unit',
    requiredEvidenceId: 'ev_brandy_glass',
    requestSummary: 'Screen liquid from the crystal decanter and shattered desk tumbler shards for poisons or sedatives.',
    findings:
      'LC-MS/MS confirms both the decanter and shattered tumbler held ONLY pure single-malt brandy and water—zero sedatives, zero cyanide, and zero plant alkaloids.',
    limitations:
      'LIMITATION: Eliminates the brandy decanter and glass as the murder vehicle, indicating the fatal toxin bypassed the drink inside solid oral medication.',
    unlockedEvidenceId: 'ev_brandy_tox',
    turnaroundLabel: 'Report Ready (#TOX-518)'
  },
  {
    id: 'for_capsule_botany',
    title: 'Capsule Residue & Botanical Mass-Spec',
    department: 'Forensic Pharmacology Lab',
    requiredEvidenceId: 'ev_pillbox_trace',
    requestSummary: 'Analyze the cornstarch/gelatin residue in Adrian’s Friday pillbox slot alongside gastric contents.',
    findings:
      'Mass spectrometry identifies crude Taxus baccata (English Yew) Taxine B alkaloid bound with cornstarch and copper-oxide salts—NOT any commercial pharmaceutical from Dr. Hale’s medical kit.',
    limitations:
      'LIMITATION: Proves crude botanical reduction in an unlined copper vessel rather than medical-grade drugs, requiring physical match to Kitchen cookware and yew hedge access.',
    unlockedEvidenceId: 'ev_toxicology_botanical',
    turnaroundLabel: 'Report Ready (#PHM-942)'
  },
  {
    id: 'for_sink_copper',
    title: 'Copper Pan & Utility Sink P-Trap Micro-Exam',
    department: 'Forensic Micro-Trace Lab',
    requiredEvidenceId: 'ev_copper_pan',
    requestSummary: 'Swab the scrubbed scullery copper pan and sink P-trap for plant pulp, solvents, and glove fibers.',
    findings:
      'Recovers macerated Taxus baccata needle fragments, ethanol residue, copper-oxide scale matching Adrian’s stomach capsule, and a bleached white cotton fiber matching butler’s silver-polishing gloves.',
    limitations:
      'LIMITATION: Confirms Kitchen preparation and white cotton glove handling, requiring footwear trace and Vault Custodian records to prove who planted the dose.',
    unlockedEvidenceId: 'ev_sink_trap_match',
    turnaroundLabel: 'Report Ready (#MT-317)'
  },
  {
    id: 'for_boot_soil',
    title: 'Wellington Tread, Greenhouse Soil & Hall Grit Match',
    department: 'Forensic Trace & Botany Unit',
    requiredEvidenceId: 'ev_arthur_boots',
    requestSummary: 'Compare soil and plant fragments on Arthur’s Wellingtons against the yew hedge and Main Hall mop grit.',
    findings:
      'Palynology and microscopy match Taxus baccata fragments and greenhouse peat across Arthur’s rubber Wellingtons, the rear yew shears, and the pine-mopped patch outside the study door—while Daniel’s Chelsea boots are dry/clean and Eleanor’s heels carry only gate cinder.',
    limitations:
      'LIMITATION: Links Arthur directly to the yew hedge and outside the study door, requiring Custodian Key-Token #02 records and pill-tray access for full motive and opportunity.',
    unlockedEvidenceId: 'ev_soil_fiber_match',
    turnaroundLabel: 'Report Ready (#TR-204)'
  }
];
