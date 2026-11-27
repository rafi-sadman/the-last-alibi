import { HiddenTruth } from '../types/game';

/**
 * IMMUTABLE PREDETERMINED CASE TRUTH
 * Established prior to gameplay start. Never altered during investigation.
 * Must NEVER be surfaced in the UI until the player solves the case or explicitly unseals the master file.
 */
export const HIDDEN_TRUTH: HiddenTruth = {
  murdererId: 'victor',
  realTimeOfDeath: '10:13 PM – 10:14 PM (22:13 – 22:14)',
  motiveSummary:
    'Adrian Blackwood planned to hand Dr. Victor Hale’s falsified Foundry medical clearances to federal regulators at 9:00 AM on November 18, shifting full criminal liability for toxic solvent poisonings onto Victor.',
  methodSummary:
    'While Adrian was heavily sedated from non-lethal lorazepam secretly placed in his brandy by Eleanor, Dr. Hale injected a lethal dose of succinylcholine (stored in his chilled medical sleeve) directly into Adrian’s pre-existing 4:00 PM venipuncture bruise to conceal the fresh needle track, then burned the incriminating medical clearances in the study hearth.',
  lockedRoomExplanation:
    'Adrian had already deadbolted the oak hall door from inside at 9:43 PM after his row with Daniel. At 10:06 PM, Adrian unlatched the garden sash window to admit his trusted physician from the terrace. After the murder, Hale climbed back out onto the terrace at 10:16 PM and pulled the weighted sash firmly shut from outside, engaging the automatic brass spring-latch.',
  timeOfDeathManipulation:
    'Daniel had shattered the mantel clock at 9:42 PM during their argument, giving Hale a convenient false anchor while Hale had an alibi playing chess with Arthur (9:30–9:58 PM). At 10:15 PM, Hale opened the chimney flue and dropped the study smart thermostat from 21.5°C to 11.0°C to accelerate post-mortem cooling, then verbally pronounced time of death as ~9:42 PM before resetting the thermostat at 10:55 PM.',
  twists: [
    'Twist 1 — The 9:42 PM Illusion: The stopped clock and Daniel’s shouting match only marked the end of an argument. The electronic safe audit log proves Adrian opened his wall safe at 10:01 PM, shattering both Daniel’s culpability and Victor Hale’s 9:30–9:58 PM chess alibi.',
    'Twist 2 — Three Separate Intrusions: Eleanor really did spike Adrian’s brandy with lorazepam (non-lethal, to search his safe), and Margaret really did copy the Foundry audit files onto a hidden USB drive (seeking justice for her brother Thomas Hayes), yet neither killed him.'
  ],
  realChronology: [
    {
      time: '4:00 PM',
      actor: 'Dr. Victor Hale & Adrian',
      event: 'Routine blood draw in the study using a 21G vacutainer, leaving a visible antecubital bruise on Adrian’s left arm.'
    },
    {
      time: '7:30 PM',
      actor: 'Adrian & Dr. Victor Hale',
      event: 'Private pre-dinner confrontation: Adrian informs Victor he is turning over Victor’s forged Foundry clearances to regulators tomorrow morning.'
    },
    {
      time: '8:32 PM',
      actor: 'Daniel Blackwood',
      event: 'Slips out to the rear Garden gate (tripping the motion sensor) to hand a stolen vintage watch to a gambling debt courier.'
    },
    {
      time: '8:50 PM',
      actor: 'Margaret Hayes',
      event: 'Enters the empty study during dinner, copies the Foundry Toxicology Audit onto a silver USB drive, and hides it inside a hollowed book in the Library.'
    },
    {
      time: '9:10 PM',
      actor: 'Eleanor Blackwood',
      event: 'Dissolves two 1mg lorazepam tablets into Adrian’s crystal brandy glass so he will sleep early and let her recover her passport from his safe.'
    },
    {
      time: '9:22 PM – 9:42 PM',
      actor: 'Daniel & Adrian',
      event: 'Furious argument over Daniel’s disinheritance. Adrian drinks half the sedated brandy. Daniel hurls a brass paperweight, smashing the mantel clock at 9:42 PM, then storms upstairs and punches the oak banister.'
    },
    {
      time: '9:30 PM – 9:58 PM',
      actor: 'Dr. Victor Hale & Arthur Collins',
      event: 'Play chess and drink tea in the Library; both hear the 9:42 PM crash down the hall. At 9:45 PM, Arthur secretly mops up Daniel’s muddy bootprints outside the study.'
    },
    {
      time: '9:43 PM',
      actor: 'Adrian Blackwood',
      event: 'Locks the oak study door from the inside with the brass key to ensure privacy as drowsiness sets in.'
    },
    {
      time: '9:50 PM – 10:03 PM',
      actor: 'Eleanor Blackwood',
      event: 'Walks into the Garden greenhouse to dispose of her empty lorazepam blister pack; Margaret spots her returning via the Kitchen at 10:03 PM.'
    },
    {
      time: '10:01 PM',
      actor: 'Adrian Blackwood',
      event: 'Uses his personal PIN to open the electronic wall safe and pulls out Dr. Hale’s signed Foundry Medical Clearances.'
    },
    {
      time: '10:04 PM – 10:06 PM',
      actor: 'Dr. Victor Hale',
      event: 'Retrieves succinylcholine and a 30G syringe from his chilled Gladstone bag in the Guest Bedroom, walks outside around the Garden terrace, and taps on the study sash window; groggy Adrian unlatches it.'
    },
    {
      time: '10:12 PM – 10:14 PM',
      actor: 'Dr. Victor Hale',
      event: 'Injects succinylcholine directly into Adrian’s 4:00 PM arm bruise. Adrian suffers rapid hypoxic respiratory arrest and dies at ~10:14 PM.'
    },
    {
      time: '10:15 PM – 10:18 PM',
      actor: 'Dr. Victor Hale',
      event: 'Burns the Foundry clearances in the hearth (leaving one charred corner), drops the smart thermostat to 11.0°C, exits through the sash window snapping the spring-latch shut, buries the snapped glass ampoule under a terrace flagstone, and returns inside.'
    },
    {
      time: '10:45 PM – 10:55 PM',
      actor: 'Arthur, Daniel, & Dr. Hale',
      event: 'Arthur and Daniel force the locked oak door at 10:45 PM. Hale examines Adrian, falsely declares natural coronary arrest at ~9:42 PM, and quietly resets the thermostat to 21.5°C at 10:55 PM.'
    }
  ],
  fullCaseExplanation:
    'Dr. Victor Hale exploited two independent private intrusions at Blackwood Manor to execute a near-perfect medical murder. Eleanor Blackwood’s non-lethal lorazepam in the brandy left Adrian heavily groggy, while Daniel Blackwood’s 9:42 PM clock-smashing argument—overheard while Hale sat playing chess with Arthur Collins—provided a ready-made false time of death. After Adrian opened his electronic safe at 10:01 PM to retrieve Victor’s forged Foundry clearances, Hale stepped outside onto the wet limestone terrace, convinced his drowsy patient to unlatch the study sash window, and injected succinylcholine into Adrian’s existing 4:00 PM blood-draw bruise. He burned the clearances in the hearth, opened the flue and dropped the digital thermostat to 11.0°C to accelerate post-mortem cooling, exited via the window whose weighted brass spring-latch locked itself from outside, and concealed the snapped ampoule beneath a terrace stone.'
};

export const MOTIVE_OPTIONS = [
  {
    id: 'motive_inheritance',
    label: 'Imminent disinheritance and £140,000 London gambling debt'
  },
  {
    id: 'motive_divorce',
    label: 'Ironclad prenuptial freeze, confiscated passport, and secret Zurich flight'
  },
  {
    id: 'motive_foundry_scapegoat',
    label: 'Preventing Adrian from handing forged Foundry medical clearances to federal regulators at 9:00 AM'
  },
  {
    id: 'motive_brother_revenge',
    label: 'Retaliation for the 2022 cover-up of Thomas Hayes’s fatal toxic exposure'
  },
  {
    id: 'motive_pension',
    label: 'Losing lifelong manor home and pension due to estate liquidation'
  }
];

export const METHOD_OPTIONS = [
  {
    id: 'method_brandy_lorazepam',
    label: 'Fatal lorazepam overdose dissolved into the crystal brandy glass'
  },
  {
    id: 'method_blunt_paperweight',
    label: 'Blunt-force strike with the brass paperweight disguised as a fall'
  },
  {
    id: 'method_succinylcholine_window',
    label: 'Succinylcholine injection disguised inside the 4 PM venipuncture bruise, escaping via the self-latching sash window and dropping HVAC temp to fake TOD'
  },
  {
    id: 'method_carbon_monoxide',
    label: 'Closed fireplace damper causing asphyxiation while Adrian slept'
  }
];

export const OPPORTUNITY_OPTIONS = [
  {
    id: 'opp_942_window',
    label: 'Between 9:22 PM and 9:42 PM during the argument before the mantel clock stopped'
  },
  {
    id: 'opp_910_window',
    label: 'At 9:10 PM while Adrian briefly stepped out to the Library'
  },
  {
    id: 'opp_1005_1016',
    label: 'Between 10:05 PM and 10:16 PM after leaving the Library chess game—post-10:01 PM safe opening and before 10:45 PM discovery'
  },
  {
    id: 'opp_external_intruder',
    label: 'An outside intruder entered through the rear garden gate after 10:00 PM'
  }
];
