import { ForensicRequest } from '../types/game';

export const FORENSIC_REQUESTS: ForensicRequest[] = [
  {
    id: 'for_brandy_tox',
    title: 'Brandy & Blood Toxicology Screen',
    department: 'County Toxicology Unit',
    requiredEvidenceId: 'ev_brandy_glass',
    requestSummary: 'Analyze crystalline residue in Adrian’s brandy glass and cross-check against gastric/blood samples.',
    findings:
      'LC-MS/MS identifies Lorazepam (Ativan) in both the crystal glass and Adrian’s bloodstream at 0.08 mg/L—a sedating therapeutic level sufficient to induce heavy drowsiness and slowed reflexes.',
    limitations:
      'LIMITATION: Lorazepam at 0.08 mg/L is NOT lethal and cannot produce acute cardiac or respiratory arrest on its own. Something else—or another person—actually caused death.',
    unlockedEvidenceId: 'ev_brandy_tox',
    turnaroundLabel: 'Report Ready (#TOX-441)'
  },
  {
    id: 'for_coroner_autopsy',
    title: 'Full Independent Autopsy & Bruise Histology',
    department: 'County Medical Examiner',
    requiredEvidenceId: 'ev_autopsy_prelim',
    requestSummary: 'Challenge Dr. Hale’s on-scene "heart attack" pronouncement with a complete pathological autopsy.',
    findings:
      'Coronary arteries are clear; there was NO myocardial infarction. Death resulted from silent hypoxic respiratory arrest. Histological sectioning of the left antecubital bruise reveals TWO puncture tracks: one ~6 hours older (4:00 PM draw) and one fresh peri-mortem micro-puncture.',
    limitations:
      'LIMITATION: Standard post-mortem cooling charts are unreliable without verifying whether the room temperature was altered, and routine panels do not detect rapid-degrading paralytic agents unless targeted mass-spec is requested.',
    unlockedEvidenceId: 'ev_coroner_autopsy',
    turnaroundLabel: 'Report Ready (#ME-882)'
  },
  {
    id: 'for_paralytic_spec',
    title: 'Deep-Tissue Paralytic & Ampoule Mass-Spec',
    department: 'Forensic Pharmacology Lab',
    requiredEvidenceId: 'ev_broken_ampoule',
    requestSummary: 'Run targeted mass spectrometry on residue inside the snapped Garden ampoule and compare against the fresh arm puncture.',
    findings:
      'Both samples match Succinylcholine (succinylmonocholine metabolite), an ultra-rapid paralytic requiring 2–8°C cold-chain storage. Trace batch markers link the Garden ampoule directly to the peri-mortem puncture.',
    limitations:
      'LIMITATION: Chemical identification proves weapon and substance, but possession and terrace opportunity must still be tied to a specific suspect’s footwear, medical kit, and timeline.',
    unlockedEvidenceId: 'ev_toxicology_paralytic',
    turnaroundLabel: 'Report Ready (#PHM-909)'
  },
  {
    id: 'for_needle_audit',
    title: '30G Micro-Syringe vs. 4 PM Blood Draw Audit',
    department: 'Forensic Pathology Lab',
    requiredEvidenceId: 'ev_syringe_wrapper',
    requestSummary: 'Compare the 30-gauge 1mL syringe wrapper from the Guest Bath against standard blood-draw equipment.',
    findings:
      'A 4:00 PM venous blood draw requires a 21G–22G vacutainer needle (confirmed present in Dr. Hale’s bag). The ultra-fine 30G 1mL micro-syringe wrapper matches ONLY the diameter of the fresh peri-mortem puncture track.',
    limitations:
      'LIMITATION: Proves a 30G syringe was unwrapped in the Guest Bathroom, not by itself when or where it was injected without autopsy correlation.',
    unlockedEvidenceId: 'ev_needle_comparison',
    turnaroundLabel: 'Report Ready (#FPA-214)'
  },
  {
    id: 'for_shoe_cast',
    title: 'Terrace Footprint & Footwear Tread Cast',
    department: 'Forensic Trace & Footwear Unit',
    requiredEvidenceId: 'ev_terrace_footprints',
    requestSummary: 'Cast the size 10.5 Oxford impressions below the study window and compare against manor residents’ shoes.',
    findings:
      'Dental stone casting captures a Goodyear-welted leather sole (size 10.5) with a unique 4mm diagonal heel nick—an exact match to Dr. Victor Hale’s dark brown Oxfords. Eliminates Daniel’s lug boots and Eleanor’s heels.',
    limitations:
      'LIMITATION: Footprint casting establishes presence outside the study sash window during wet weather, requiring HVAC/safe logs to pin down the exact 10:05–10:16 PM window.',
    unlockedEvidenceId: 'ev_shoe_print_match',
    turnaroundLabel: 'Report Ready (#TR-119)'
  }
];
