import { TimelineConflictPair, TimelineEvent } from '../types/game';

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 'tl_blood_draw',
    time: '4:00 PM',
    sortMinutes: -240,
    title: 'Routine Venous Blood Draw',
    location: 'Private Study',
    involvedSuspects: ['victor'],
    sourceType: 'Physical',
    description: 'Dr. Hale performs a routine 21G blood draw on Adrian, leaving an antecubital bruise on his left arm.'
  },
  {
    id: 'tl_dinner_confrontation',
    time: '7:30 PM',
    sortMinutes: -30,
    title: 'Private Pre-Dinner Exchange',
    location: 'Private Study',
    involvedSuspects: ['victor'],
    sourceType: 'Physical',
    requiredEvidenceId: 'ev_hale_note',
    description: 'Hale’s margin note reveals Adrian refused joint counsel and set 9:00 AM Nov 18 to turn over forged Foundry clearances.'
  },
  {
    id: 'tl_gate_trigger',
    time: '8:32 PM',
    sortMinutes: 32,
    title: 'Rear Iron Gate Motion Trigger',
    location: 'Garden Gate',
    involvedSuspects: ['daniel'],
    sourceType: 'Digital',
    requiredEvidenceId: 'ev_gate_sensor',
    description: 'Perimeter sensor records Daniel meeting a debt courier for 4 minutes; zero exterior crossings occur after 8:40 PM.'
  },
  {
    id: 'tl_usb_copy',
    time: '8:53 PM',
    sortMinutes: 53,
    title: 'Foundry Audit Copied to USB',
    location: 'Private Study -> Library',
    involvedSuspects: ['margaret'],
    sourceType: 'Digital',
    requiredEvidenceId: 'ev_usb_audit',
    description: 'Margaret downloads 42 falsified Foundry clearances & Thomas Hayes’s inquest onto a silver USB and hides it in the Library.'
  },
  {
    id: 'tl_eleanor_brandy',
    time: '9:10 PM',
    sortMinutes: 70,
    title: 'Lorazepam Dissolved in Brandy',
    location: 'Private Study',
    involvedSuspects: ['eleanor'],
    sourceType: 'Forensic',
    requiredEvidenceId: 'ev_brandy_tox',
    description: 'Eleanor slips two non-lethal 1mg lorazepam tablets into Adrian’s brandy tumbler hoping he falls asleep early.'
  },
  {
    id: 'tl_daniel_row',
    time: '9:22–9:42 PM',
    sortMinutes: 82,
    title: 'Violent Argument & Clock Shattered',
    location: 'Private Study',
    involvedSuspects: ['daniel'],
    sourceType: 'Physical',
    requiredEvidenceId: 'ev_stopped_clock',
    description: 'Daniel argues over disinheritance, hurls brass paperweight smashing the mantel clock at 9:42 PM, then punches the hall banister.'
  },
  {
    id: 'tl_chess_alibi',
    time: '9:30–9:58 PM',
    sortMinutes: 90,
    title: 'Library Chess Session',
    location: 'Library',
    involvedSuspects: ['victor', 'arthur'],
    sourceType: 'Physical',
    requiredEvidenceId: 'ev_chess_board',
    description: 'Arthur Collins and Dr. Victor Hale play chess together in the Library and hear the 9:42 PM crash down the hall.'
  },
  {
    id: 'tl_arthur_mop',
    time: '9:45 PM',
    sortMinutes: 105,
    title: 'Hallway Footprints Mopped',
    location: 'Main Hall',
    involvedSuspects: ['arthur'],
    sourceType: 'Physical',
    requiredEvidenceId: 'ev_mop_streak',
    description: 'Arthur quietly mops up Daniel’s muddy bootprints outside the study door to shield Daniel from suspicion.'
  },
  {
    id: 'tl_eleanor_greenhouse',
    time: '9:50–10:03 PM',
    sortMinutes: 110,
    title: 'Greenhouse Blister Disposal',
    location: 'Garden -> Kitchen',
    involvedSuspects: ['eleanor', 'margaret'],
    sourceType: 'Physical',
    requiredEvidenceId: 'ev_lorazepam_blister',
    description: 'Eleanor smokes in the greenhouse and buries the empty lorazepam blister; Margaret spots her returning at 10:03 PM.'
  },
  {
    id: 'tl_hale_claimed_sleep',
    time: '10:00–10:44 PM',
    sortMinutes: 120,
    title: 'CLAIMED: Hale Asleep in Guest Room',
    location: 'Guest Bedroom',
    involvedSuspects: ['victor'],
    sourceType: 'Claimed',
    description: 'Dr. Hale claims he retired directly to the Guest Bedroom at 10:00 PM and never left until Arthur knocked at 10:44 PM.',
    isMisleading: true
  },
  {
    id: 'tl_safe_opened',
    time: '10:01 PM',
    sortMinutes: 121,
    title: 'Electronic Safe Opened (Adrian PIN)',
    location: 'Private Study',
    involvedSuspects: [],
    sourceType: 'Digital',
    requiredEvidenceId: 'ev_safe_log',
    description: 'Adrian uses his personal 6-digit PIN to open his study safe—proving he was ALIVE 19 minutes after the stopped clock!'
  },
  {
    id: 'tl_hvac_drop',
    time: '10:15 PM',
    sortMinutes: 135,
    title: 'Study Thermostat Plunged to 11.0°C',
    location: 'Private Study',
    involvedSuspects: ['victor'],
    sourceType: 'Digital',
    requiredEvidenceId: 'ev_hvac_log',
    description: 'Radiator shut off and HVAC setpoint dropped to 11.0°C right after the real time of death (~10:14 PM) to skew body cooling.'
  },
  {
    id: 'tl_discovery',
    time: '10:45 PM',
    sortMinutes: 165,
    title: 'Study Door Forced & False 9:42 PM TOD',
    location: 'Private Study',
    involvedSuspects: ['arthur', 'daniel', 'victor'],
    sourceType: 'Claimed',
    description: 'Arthur and Daniel force the locked oak door. Dr. Hale pronounces a "9:42 PM coronary thrombosis" and later resets HVAC at 10:55 PM.'
  }
];

export const TIMELINE_CONFLICT_PAIRS: TimelineConflictPair[] = [
  {
    id: 'conf_tod_vs_safe',
    eventAId: 'tl_daniel_row',
    eventBId: 'tl_safe_opened',
    isGenuineConflict: true,
    explanation:
      'IMPOSSIBLE 9:42 PM TOD: The shattered clock and Hale’s pronouncement place death at 9:42 PM, yet Adrian’s personal PIN unlocked the electronic wall safe at 10:01:14 PM.'
  },
  {
    id: 'conf_hale_sleep_vs_hvac',
    eventAId: 'tl_hale_claimed_sleep',
    eventBId: 'tl_hvac_drop',
    isGenuineConflict: true,
    explanation:
      'SUSPICIOUS ROOM CHILL: Someone inside the locked study dropped the thermostat to 11.0°C at 10:15 PM (and Hale later pushed to warm it back at 10:55 PM), destroying the natural cooling baseline.'
  },
  {
    id: 'conf_chess_vs_safe',
    eventAId: 'tl_chess_alibi',
    eventBId: 'tl_safe_opened',
    isGenuineConflict: true,
    explanation:
      'ALIBI NULLIFIED: Hale’s 9:30–9:58 PM chess game with Arthur only covers the false 9:42 PM clock crash—it leaves him completely unaccounted for during the actual 10:01–10:16 PM murder window.'
  }
];
