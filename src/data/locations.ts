import { RoomData } from '../types/game';

export const ROOMS_DATA: RoomData[] = [
  {
    id: 'study',
    name: 'Private Study',
    subtitle: 'Ground Floor West · Primary Crime Scene',
    floor: 'Ground Floor',
    atmosphereDescription:
      'Rain streaks the tall garden-facing sash window. Warm light from the brass banker lamp falls across a shattered crystal tumbler, upright brandy decanter, and ink-smudged leather blotter.',
    heroImage: '/src/assets/images/manor_study_crime_scene_1795780096103.jpg',
    objects: [
      {
        id: 'obj_study_door',
        locationId: 'study',
        name: 'Oak Hall Door & Brass Deadbolt',
        shortLabel: 'Oak Door',
        x: 16,
        y: 62,
        surfaceDescription:
          'Splintered brass keeper plate where Arthur Collins and Daniel Blackwood forced entry at 10:45 PM.',
        surfaceOutcome:
          'You confirm the deadbolt was genuinely thrown from inside, with the sole brass key still seated in the interior keyhole. No hidden corridor or transom exists above the frame.',
        surfaceEvidenceId: 'ev_oak_door'
      },
      {
        id: 'obj_study_window',
        locationId: 'study',
        name: 'Tall Garden Sash Window',
        shortLabel: 'Sash Window',
        x: 28,
        y: 26,
        surfaceDescription:
          'Double-hung tall sash window overlooking the wet limestone terrace and dark manor garden.',
        surfaceOutcome:
          'The manual brass turn-catch on the meeting rail is firmly bolted from the inside.',
        deepInspectionPrompt: 'Inspect the exterior sash seams and outer stone sill',
        deepOutcome:
          'Dust and delicate cobwebs spanning the exterior meeting rail are completely unbroken—proving nobody opened or climbed through this window tonight. Both door and window were genuinely sealed from inside.',
        deepEvidenceId: 'ev_sash_window'
      },
      {
        id: 'obj_study_desk',
        locationId: 'study',
        name: 'Mahogany Desk, Tumbler & Safe',
        shortLabel: 'Desk & Tumbler',
        x: 50,
        y: 56,
        surfaceDescription:
          'Banker lamp glowing over Adrian’s ledger, upright crystal decanter, and a shattered crystal tumbler across the blotter.',
        surfaceOutcome:
          'Adrian’s fountain-pen ink cuts across an unfinished fraud memo ("County Fraud 9:00 AM — Custodian #02..."), knocked sideways when the crystal tumbler shattered during sudden collapse. You seal both decanter and shards for toxicology.',
        surfaceEvidenceId: 'ev_brandy_glass',
        deepInspectionPrompt: 'Inspect the wall paneling behind the mahogany desk',
        deepOutcome:
          'Behind an oil portrait sits a recessed Chubb electronic wall safe. EEPROM memory logs [20:31:05 — OPENED (Adrian PIN)] and [22:04:11 — OPENED (Adrian PIN)], proving Adrian was alive at 10:04 PM! Inside lies a Hargrave & Finch Forensic Audit exposing £340,000 in Trust Vault replicas accessed via Custodian Key-Token #02.',
        deepEvidenceId: 'ev_safe_audit'
      },
      {
        id: 'obj_study_pillbox',
        locationId: 'study',
        name: 'Desk Side Drawer & Brass Pill-Case',
        shortLabel: 'Pill-Case',
        x: 68,
        y: 38,
        surfaceDescription:
          'Small walnut side organizer holding Adrian’s spectacles, pocket knife, and a 7-day brass prescription pill-case.',
        surfaceOutcome:
          'The brass pillbox holds blue-and-white #0 reflux capsules for Saturday and Sunday, while Friday (Nov 17) is empty.',
        deepInspectionPrompt: 'Examine the Friday compartment lining under a magnifier',
        deepOutcome:
          'Inside the empty Friday (Nov 17) slot sit loose grains of off-white cornstarch powder and a torn flake of blue gelatin—unlike the smooth factory-sealed capsules in Saturday and Sunday. Requires Botanical Mass-Spec.',
        deepEvidenceId: 'ev_pillbox_trace'
      },
      {
        id: 'obj_study_hearth',
        locationId: 'study',
        name: 'Fireplace Hearth & Grate Ash',
        shortLabel: 'Hearth Ash',
        x: 84,
        y: 72,
        surfaceDescription:
          'Low dying embers inside the iron grate beneath the carved stone mantel.',
        surfaceOutcome:
          'Freshly burned paper ash curls atop the warm coal bed, separate from the charred wood.',
        deepInspectionPrompt: 'Recover unburned document fragments from the hearth ash',
        deepOutcome:
          'Tucked beneath the grate sits a scorched corner of insurance underwriting paper stamped: "...HALE, V. — CARDIAC STRESS CLEARANCE 2024 / POLICY #881". Someone burned Dr. Hale’s 2024 clearance here tonight.',
        deepEvidenceId: 'ev_fireplace_scrap'
      }
    ]
  },
  {
    id: 'main_hall',
    name: 'Main Hall',
    subtitle: 'Ground Floor Center · Corridor & Grand Staircase',
    floor: 'Ground Floor',
    atmosphereDescription:
      'Dark oak wainscoting leads past the grand staircase toward the study door. A walnut console cabinet and brass coat rack stand opposite the network alcove.',
    objects: [
      {
        id: 'obj_hall_floor',
        locationId: 'main_hall',
        name: 'Parquet Threshold Outside Study',
        shortLabel: 'Damp Parquet',
        x: 22,
        y: 72,
        surfaceDescription:
          'Polished herringbone oak flooring directly outside the forced study door.',
        surfaceOutcome:
          'While the rest of the hallway is dry, a four-foot arc directly outside the study door remains tacky with pine disinfectant and holds two specks of dark peat and a crushed evergreen needle tip.',
        surfaceEvidenceId: 'ev_mop_streak'
      },
      {
        id: 'obj_hall_stairs',
        locationId: 'main_hall',
        name: 'Oak Staircase Post & Boot Bench',
        shortLabel: 'Stair & Boots',
        x: 52,
        y: 44,
        surfaceDescription:
          'Carved oak balustrade rising toward the upper suites, with Daniel’s size 11 Chelsea boots resting beneath the bench.',
        surfaceOutcome:
          'A fresh crescent dent marks the oak newel post matching Daniel Blackwood’s scraped right knuckles—and his lug-soled Chelsea boots below are completely dry and free of any mud or peat.',
        surfaceEvidenceId: 'ev_daniel_knuckle'
      },
      {
        id: 'obj_hall_pbx',
        locationId: 'main_hall',
        name: 'Telephone & Manor Router Alcove',
        shortLabel: 'PBX & Router',
        x: 78,
        y: 58,
        surfaceDescription:
          'House landline switchboard and estate fiber router console tucked inside a walnut cabinet.',
        surfaceOutcome:
          'Adrian’s study landline ended its last call at 9:05 PM. Meanwhile, the Guest Bedroom router records Dr. Hale’s devices sustaining an active encrypted VoIP call from 10:18 PM to 10:40 PM.',
        surfaceEvidenceId: 'ev_pbx_log'
      },
      {
        id: 'obj_hall_coat_rack',
        locationId: 'main_hall',
        name: 'Coat Rack & Steward’s Hall Console',
        shortLabel: 'Hall Console',
        x: 86,
        y: 30,
        surfaceDescription:
          'Wool overcoats hanging beside a locked mahogany steward’s key console.',
        surfaceOutcome:
          'All overcoats on the rack are dry. Behind the coats sits a latched key register drawer.',
        deepInspectionPrompt: 'Inspect the Manor Trust Vault Custodian Register inside the console',
        deepOutcome:
          'The signed estate security ledger lists Vault Key-Token assignments: Token #01 — Adrian Blackwood; Token #02 — Arthur Collins (Chief Steward & Butler); Token #03 — Margaret Hayes (Marked REVOKED May 2023).',
        deepEvidenceId: 'ev_key_register'
      }
    ]
  },
  {
    id: 'library',
    name: 'Library',
    subtitle: 'Ground Floor East · Chess Parlour & Archive',
    floor: 'Ground Floor',
    atmosphereDescription:
      'Floor-to-ceiling mahogany shelves surround a quiet green-baize chess table and east bay reading stand lit by a single corner lamp.',
    objects: [
      {
        id: 'obj_lib_chess',
        locationId: 'library',
        name: 'Baize Chess Table & Score Pad',
        shortLabel: 'Chess Table',
        x: 46,
        y: 62,
        surfaceDescription:
          'An unfinished chess game beside two porcelain cups and a handwritten match tally.',
        surfaceOutcome:
          'Twenty-eight moves in a Queen’s Gambit sit beside two cooled cups and a tally dated Nov 17 ("9:15–10:15 PM — A.C. vs V.H."), confirming Arthur Collins and Dr. Hale sat here together for that full hour.',
        surfaceEvidenceId: 'ev_chess_board'
      },
      {
        id: 'obj_lib_shelf',
        locationId: 'library',
        name: 'Industrial Archive Shelf (Section C)',
        shortLabel: 'Archive Shelf',
        x: 20,
        y: 34,
        surfaceDescription:
          'Bound ledgers, maritime engineering manuals, and Foundry annual reports.',
        surfaceOutcome:
          'Most volumes sit undisturbed, except for "Maritime Ledger Vol. IX", whose spine sits slightly proud of the row.',
        deepInspectionPrompt: 'Pull out "Maritime Ledger Vol. IX" and inspect inside',
        deepOutcome:
          'Hollowed pages conceal a silver USB drive! Metadata shows Margaret Hayes copied Adrian’s confidential offshore Foundry liquidation term sheets at 8:47 PM tonight to leak to minority directors tomorrow.',
        deepEvidenceId: 'ev_usb_audit'
      },
      {
        id: 'obj_lib_alcove',
        locationId: 'library',
        name: 'East Drive Bay Window & Reading Stand',
        shortLabel: 'Reading Stand',
        x: 80,
        y: 36,
        surfaceDescription:
          'Leaded bay window overlooking the empty front gravel turnaround beside a brass reading stand.',
        surfaceOutcome:
          'The front driveway sits dark and empty. On the lower tray of the reading stand rests a heavy estate horticultural manual.',
        deepInspectionPrompt: 'Open the bookmarked horticultural compendium on the stand',
        deepOutcome:
          'A folded pantry slip marks the chapter on Taxus baccata (English Yew): detailing ethanol alkaloid extraction, bitter taste requiring gelatin encapsulation, and sudden cardiac arrest 30–45 minutes after swallowing.',
        deepEvidenceId: 'ev_botany_volume'
      }
    ]
  },
  {
    id: 'kitchen',
    name: 'Kitchen',
    subtitle: 'Ground Floor Rear · Service Wing & Conservatory Door',
    floor: 'Ground Floor',
    atmosphereDescription:
      'Copper pans hang above a slate prep island beside the scullery sink. A timber door opens toward the rear garden and conservatory.',
    objects: [
      {
        id: 'obj_kitchen_kettle',
        locationId: 'kitchen',
        name: 'Stovetop Kettle & Service Slate',
        shortLabel: 'Kettle & Slate',
        x: 34,
        y: 52,
        surfaceDescription:
          'Copper kettle resting on the range beside a chamomile mug and the butler’s chalk schedule.',
        surfaceOutcome:
          'The kettle remains warm with Margaret’s lipstick trace on a steeped chamomile mug (~10:00 PM). The adjacent chalk slate logs dinner cleared at 8:15 PM and "8:55 PM — Nightly water, pill tray & decanter to Study (A.C.)".',
        surfaceEvidenceId: 'ev_tea_kettle'
      },
      {
        id: 'obj_kitchen_tray',
        locationId: 'kitchen',
        name: 'Garden-Door Boot Tray & Utility Rack',
        shortLabel: 'Boot Tray',
        x: 76,
        y: 68,
        surfaceDescription:
          'Footwear neatly aligned beside the service door leading out to the conservatory.',
        surfaceOutcome:
          'Eleanor Blackwood’s burgundy satin heels sit on the front mat speckled with east-gate cinder gravel and cigarette ash—zero dark peat or yew needles.',
        surfaceEvidenceId: 'ev_eleanor_shoes',
        deepInspectionPrompt: 'Inspect the rubber boots pushed behind the mop bucket',
        deepOutcome:
          'Hidden behind the wrung-out pine mop sit Arthur Collins’s size 9 rubber Wellingtons, their heel cleats caked with wet greenhouse peat and crushed evergreen needles. Requires Footwear Soil Match.',
        deepEvidenceId: 'ev_arthur_boots'
      },
      {
        id: 'obj_kitchen_log',
        locationId: 'kitchen',
        name: 'Scullery Cabinet & Utility Sink',
        shortLabel: 'Scullery Sink',
        x: 56,
        y: 34,
        surfaceDescription:
          'Deep porcelain utility sink and low scullery storage cabinet behind the prep island.',
        surfaceOutcome:
          'A faint aroma of pine soap and warmed spirits lingers around the utility drain.',
        deepInspectionPrompt: 'Search inside the low scullery cabinet and check the sink P-trap',
        deepOutcome:
          'Inside the cabinet sits a freshly scoured, unlined copper reduction pan still slightly warm to the touch, and the utility sink P-trap holds dark green macerated plant pulp. Requires Copper & Sink Micro-Exam.',
        deepEvidenceId: 'ev_copper_pan'
      }
    ]
  },
  {
    id: 'guest_bedroom',
    name: 'Guest Bedroom',
    subtitle: 'First Floor East · Assigned to Dr. Victor Hale',
    floor: 'First Floor',
    atmosphereDescription:
      'A quiet mahogany-furnished suite assigned to Dr. Victor Hale. Polished dress Oxfords sit dry beside the radiator; an en-suite bathroom door stands ajar.',
    objects: [
      {
        id: 'obj_guest_bag',
        locationId: 'guest_bedroom',
        name: 'Leather Physician’s Gladstone Bag',
        shortLabel: 'Medical Bag',
        x: 30,
        y: 58,
        surfaceDescription:
          'Dr. Victor Hale’s latched leather medical bag resting on the wardrobe bench.',
        surfaceOutcome:
          'Every injectable emergency ampoule inside retains unbroken factory crimp seals—ruling out injection theft. His pocket prescription case carries standard commercial #0 blue-and-white reflux capsules matching Adrian’s legitimate prescription.',
        surfaceEvidenceId: 'ev_medical_bag'
      },
      {
        id: 'obj_guest_nightstand',
        locationId: 'guest_bedroom',
        name: 'Nightstand, Dry Oxfords & Journal',
        shortLabel: 'Nightstand',
        x: 68,
        y: 50,
        surfaceDescription:
          'Brass reading lamp, cardiology journal, and Dr. Hale’s dark brown dress Oxfords beside the radiator.',
        surfaceOutcome:
          'Dr. Hale’s leather Oxfords are bone dry and mirror-polished, showing zero sign of outdoor mud or rain.',
        deepInspectionPrompt: 'Flip through the cardiology journal on the nightstand',
        deepOutcome:
          'Tucked inside page 84 is a handwritten margin memo from Hale: "7:40 PM — Adrian threatening to report my 2024 insurance cardiac clearance to underwriters tomorrow 9 AM. Must pull and burn my copy tonight."',
        deepEvidenceId: 'ev_hale_note'
      },
      {
        id: 'obj_guest_bath',
        locationId: 'guest_bedroom',
        name: 'En-Suite Vanity & Wastebasket',
        shortLabel: 'Bath Wastebasket',
        x: 84,
        y: 72,
        surfaceDescription:
          'Porcelain washbasin and small brass wastebasket tucked beneath the towel rail.',
        surfaceOutcome:
          'Only damp hand towels and ordinary shaving tissue rest inside—zero pill foils, syringe wrappers, or chemical containers are present.'
      }
    ]
  },
  {
    id: 'garden',
    name: 'Garden',
    subtitle: 'Exterior Grounds · Limestone Terrace, Greenhouse & Rear Gate',
    floor: 'Exterior',
    atmosphereDescription:
      'Cold November drizzle glistens across pale crushed-limestone terrace gravel beneath the study window. Behind the conservatory greenhouse grows an ancient English Yew hedge.',
    objects: [
      {
        id: 'obj_garden_terrace',
        locationId: 'garden',
        name: 'Limestone Terrace Beneath Study Window',
        shortLabel: 'Study Terrace',
        x: 24,
        y: 44,
        surfaceDescription:
          'Narrow pale-limestone border directly beneath the study’s tall sash window.',
        surfaceOutcome:
          'The rain-softened limestone border directly below the study window is completely smooth and unmarked—zero shoe impressions exist along the terrace wall, confirming nobody approached or exited the study window.'
      },
      {
        id: 'obj_garden_greenhouse',
        locationId: 'garden',
        name: 'Conservatory Greenhouse & Rear Yew Hedge',
        shortLabel: 'Yew & Greenhouse',
        x: 64,
        y: 40,
        surfaceDescription:
          'Glass potting shed bordering an ancient Taxus baccata (English Yew) hedge.',
        surfaceOutcome:
          'Two young branches on the toxic English Yew hedge have been cleanly snipped tonight; steel pruning shears tucked behind compost sacks carry wet green yew sap beside damp Wellington tracks.',
        surfaceEvidenceId: 'ev_yew_shears',
        deepInspectionPrompt: 'Search inside the waterproof biscuit tin behind the potting bench',
        deepOutcome:
          'Concealed in the tin lies a £185,000 Hatton Garden bullion broker settlement ("Bearer Payout — Custodian #02") wrapped inside white cotton silver-polishing gloves—one thumb stained amber-green with a frayed seam thread.',
        deepEvidenceId: 'ev_broker_receipt'
      },
      {
        id: 'obj_garden_gate',
        locationId: 'garden',
        name: 'Rear Iron Gate & Security Sensor',
        shortLabel: 'Rear Gate',
        x: 84,
        y: 72,
        surfaceDescription:
          'Wrought-iron estate boundary gate fitted with an infrared driveway motion logger.',
        surfaceOutcome:
          'Infrared perimeter log captures a brief 21:52–22:02 handoff at the gate (matching Eleanor passing her separation bag to her driver), with zero outside entries into the manor.',
        surfaceEvidenceId: 'ev_gate_sensor'
      }
    ]
  }
];
