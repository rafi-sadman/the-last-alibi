import { RoomData } from '../types/game';

export const ROOMS_DATA: RoomData[] = [
  {
    id: 'study',
    name: 'Private Study',
    subtitle: 'Ground Floor West · Primary Crime Scene',
    floor: 'Ground Floor',
    atmosphereDescription:
      'Rain drums against the tall garden-facing sash window. Mahogany bookshelves smell of cold pipe tobacco and damp wool; the air still carries an inexplicable chill despite the heavy radiator.',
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
          'You confirm the deadbolt was thrown from the inside, with the only brass key still seated in the interior keyhole. No hidden corridor or transom exists above the doorframe.',
        surfaceEvidenceId: 'ev_oak_door'
      },
      {
        id: 'obj_study_clock',
        locationId: 'study',
        name: 'Shattered Mantel Clock & Paperweight',
        shortLabel: 'Mantel Clock',
        x: 78,
        y: 35,
        surfaceDescription:
          'A heavy walnut mantel timepiece lies tilted near the hearth, glass face spiderwebbed.',
        surfaceOutcome:
          'The pendulum has jammed, freezing the brass hands at 9:42 PM. Eighteen inches away sits a cast-brass maritime paperweight bearing smudged thumb and palm impressions matching Daniel Blackwood.',
        surfaceEvidenceId: 'ev_stopped_clock'
      },
      {
        id: 'obj_study_desk',
        locationId: 'study',
        name: 'Mahogany Desk & Crystal Brandy Glass',
        shortLabel: 'Desk & Brandy',
        x: 50,
        y: 56,
        surfaceDescription:
          'Adrian’s leather blotter, fountain pen, and a half-empty cut-crystal brandy tumbler beneath the brass banker lamp.',
        surfaceOutcome:
          'Tilting the crystal tumbler beneath the banker lamp reveals fine, slow-dissolving white crystalline sediment settled along the bottom edge. You seal the glass for forensic toxicology.',
        surfaceEvidenceId: 'ev_brandy_glass',
        deepInspectionPrompt: 'Inspect the wall paneling behind the mahogany desk',
        deepOutcome:
          'Behind an oil portrait of Blackwood Foundry sits a recessed Chubb electronic wall safe. Extracting its EEPROM audit log reveals the safe was opened with Adrian’s personal 6-digit PIN at 10:01:14 PM—nineteen minutes AFTER the clock stopped. The folder slot labeled "FOUNDRY COMPLIANCE — HALE" is empty.',
        deepEvidenceId: 'ev_safe_log'
      },
      {
        id: 'obj_study_hearth',
        locationId: 'study',
        name: 'Fireplace Hearth & Wall Thermostat',
        shortLabel: 'Hearth & HVAC',
        x: 84,
        y: 72,
        surfaceDescription:
          'Cold black grate, iron flue lever, and a wall-mounted digital smart thermostat beside the mantel.',
        surfaceOutcome:
          'Pulling the manor smart-HVAC history off the wall controller exposes a startling manual override: the study setpoint was plunged from 21.5°C to 11.0°C at 10:15 PM, then quietly restored to 21.5°C at 10:55 PM.',
        surfaceEvidenceId: 'ev_hvac_log',
        deepInspectionPrompt: 'Sift through the cold fireplace ash and open flue',
        deepOutcome:
          'The cast-iron chimney flue damper was cranked wide open, drafting freezing November air down the chimney. Tucked under cold cinders rests one unburned corner of heavyweight bond paper stamped: "...HALE, V. — CLEARANCE #402 / FOUNDRY".',
        deepEvidenceId: 'ev_fireplace_scrap'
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
          'At first glance the window appears securely bolted from inside—yet dark velvet curtains hang slightly damp at the hem.',
        deepInspectionPrompt: 'Test the meeting-rail brass latch and examine the exterior sill',
        deepOutcome:
          'The meeting rail uses a bevelled automatic brass spring-latch: pulling the upper/lower sash shut from outside causes the spring bolt to snap locked by itself! Fresh horizontal scrape marks and damp rainwater smudges line the outer sill.',
        deepEvidenceId: 'ev_sash_window'
      }
    ]
  },
  {
    id: 'main_hall',
    name: 'Main Hall',
    subtitle: 'Ground Floor Center · Corridor & Grand Staircase',
    floor: 'Ground Floor',
    atmosphereDescription:
      'Dark oak wainscoting stretches toward the study door. A grandfather chime stands silent against the far wall beside the coat rack and network alcove.',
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
          'A four-foot patch right outside the study threshold is faintly damp and smells sharply of pine disinfectant—someone hurriedly mopped up mud or footprints earlier tonight.',
        surfaceEvidenceId: 'ev_mop_streak'
      },
      {
        id: 'obj_hall_stairs',
        locationId: 'main_hall',
        name: 'Oak Staircase Newel Post',
        shortLabel: 'Stair Banister',
        x: 52,
        y: 44,
        surfaceDescription:
          'Carved oak balustrade rising toward the Guest Bedroom wing.',
        surfaceOutcome:
          'A fresh crescent dent marks the polished oak post at waist height, with tiny varnish flakes caught in a faint skin scuff—consistent with a bare fist striking the wood in anger.',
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
          'Call logs confirm Adrian’s last phone call ended at 9:05 PM with corporate legal counsel. Furthermore, Guest Bedroom Wi-Fi telemetry shows zero device activity between 9:59 PM and 10:44 PM.',
        surfaceEvidenceId: 'ev_pbx_log'
      },
      {
        id: 'obj_hall_coat_rack',
        locationId: 'main_hall',
        name: 'Brass Coat Rack & Umbrella Stand',
        shortLabel: 'Coat Rack',
        x: 86,
        y: 30,
        surfaceDescription:
          'Heavy wool overcoats, mackintoshes, and walking canes hung near the side conservatory passage.',
        surfaceOutcome:
          'Four dry coats hang beside a dark herringbone tweed overcoat belonging to Dr. Victor Hale.',
        deepInspectionPrompt: 'Feel the shoulders and inspect the lower hem of Dr. Hale’s coat',
        deepOutcome:
          'Despite Dr. Hale insisting he never stepped outdoors after 3:30 PM, the tweed shoulders are cold and rain-damp, and fine crushed white limestone grit clings to the lower cuff—matching only the rear study terrace.',
        deepEvidenceId: 'ev_tweed_coat'
      }
    ]
  },
  {
    id: 'library',
    name: 'Library',
    subtitle: 'Ground Floor East · Chess Parlour & Archive',
    floor: 'Ground Floor',
    atmosphereDescription:
      'Floor-to-ceiling mahogany shelves tower above a quiet green-baize chess table. Only a single reading lamp glows in the corner.',
    objects: [
      {
        id: 'obj_lib_chess',
        locationId: 'library',
        name: 'Baize Chess Table & Tea Tray',
        shortLabel: 'Chess Table',
        x: 46,
        y: 62,
        surfaceDescription:
          'An unfinished chess game beside two porcelain cups and a silver teapot.',
        surfaceOutcome:
          'Twenty-four moves played in an even Queen’s Gambit; latent prints on the pieces and cups confirm Arthur Collins and Dr. Victor Hale sat here together until roughly 9:58 PM.',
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
          'Most volumes are dusty and untouched, except for "Metallurgical Compendium Vol. IV", whose spine sits half an inch proud of the shelf.',
        deepInspectionPrompt: 'Pull out "Metallurgical Compendium Vol. IV" and inspect inside',
        deepOutcome:
          'The pages have been neatly hollowed out to conceal a silver USB drive! Its encrypted directory contains 42 falsified Foundry worker health clearances signed by Dr. Victor Hale, plus the 2022 death inquest of machinist Thomas Hayes—Margaret Hayes’s brother.',
        deepEvidenceId: 'ev_usb_audit'
      },
      {
        id: 'obj_lib_alcove',
        locationId: 'library',
        name: 'East Drive Bay Window',
        shortLabel: 'Driveway Bay',
        x: 80,
        y: 36,
        surfaceDescription:
          'Leaded window overlooking the gravel front drive and rain-slicked iron archway.',
        surfaceOutcome:
          'From here you can clearly see the front gravel turnaround—empty all evening—and verify that the rear Garden terrace sits completely out of sight on the opposite side of the house.'
      }
    ]
  },
  {
    id: 'kitchen',
    name: 'Kitchen',
    subtitle: 'Ground Floor Rear · Service Wing & Conservatory Door',
    floor: 'Ground Floor',
    atmosphereDescription:
      'Copper pans hang above a slate prep island. A narrow timber door leads directly into the conservatory greenhouse and rear gardens.',
    objects: [
      {
        id: 'obj_kitchen_kettle',
        locationId: 'kitchen',
        name: 'Stovetop Kettle & Chamomile Mug',
        shortLabel: 'Kettle & Mug',
        x: 34,
        y: 52,
        surfaceDescription:
          'Copper kettle resting on the range beside a stoneware mug.',
        surfaceOutcome:
          'The kettle still radiates residual warmth at 11:20 PM, and a steeped chamomile bag sits in the mug with faint lipstick—corroborating Margaret Hayes’s claim that she made tea here around 10:00 PM.',
        surfaceEvidenceId: 'ev_tea_kettle'
      },
      {
        id: 'obj_kitchen_tray',
        locationId: 'kitchen',
        name: 'Garden-Door Boot Tray',
        shortLabel: 'Boot Tray',
        x: 76,
        y: 68,
        surfaceDescription:
          'Rubber Wellingtons lined neatly beside the service door leading out to the greenhouse.',
        surfaceOutcome:
          'Tucked behind Arthur’s muddy Wellingtons sit Eleanor Blackwood’s burgundy satin heels. They are speckled with dark potting compost and cigarette ash—matching the greenhouse, NOT the white limestone terrace.',
        surfaceEvidenceId: 'ev_eleanor_shoes'
      },
      {
        id: 'obj_kitchen_log',
        locationId: 'kitchen',
        name: 'Butler’s Service Slate & Pantry Sink',
        shortLabel: 'Service Slate',
        x: 56,
        y: 34,
        surfaceDescription:
          'Chalkboard schedule of evening service and a wrung-out string mop leaning by the utility sink.',
        surfaceOutcome:
          'The slate records dinner cleared at 8:15 PM, brandy decanter delivered at 8:45 PM, and "4:00 PM — Dr. Hale routine blood draw (Study)". The string mop smells strongly of pine disinfectant, matching the streak outside the study.'
      }
    ]
  },
  {
    id: 'guest_bedroom',
    name: 'Guest Bedroom',
    subtitle: 'First Floor East · Assigned to Dr. Victor Hale',
    floor: 'First Floor',
    atmosphereDescription:
      'A quiet mahogany-furnished guest suite assigned to Dr. Victor Hale for the weekend. The bedcover is neatly turned down; an en-suite bathroom door stands ajar.',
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
          'Inside sits a blood pressure cuff, stethoscope, a used 21G vacutainer hub (for the 4:00 PM draw), and an insulated cold-chain vial sleeve (2–8°C) with a spent chemical ice pack. Four slots hold emergency vials; the fifth 2mL ampoule slot is empty.',
        surfaceEvidenceId: 'ev_medical_bag'
      },
      {
        id: 'obj_guest_nightstand',
        locationId: 'guest_bedroom',
        name: 'Nightstand & Medical Journal',
        shortLabel: 'Nightstand',
        x: 68,
        y: 50,
        surfaceDescription:
          'Brass reading lamp, neatly folded silk dressing gown, and a hardcover cardiology journal.',
        surfaceOutcome:
          'Dr. Hale’s dressing gown looks hastily tossed over the chair rather than slept in, and his size 10.5 brown Oxfords sit drying beside the radiator.',
        deepInspectionPrompt: 'Flip through the cardiology journal on the nightstand',
        deepOutcome:
          'Folded inside page 114 is a torn clinic memo in Hale’s own handwriting: "7:30 PM talk — A.B. refuses joint counsel. Intends full regulator disclosure 09:00 AM Nov 18. Personal exposure: falsified clearances = 18–20 yrs."',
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
          'Porcelain sink and small brass wastebasket tucked beneath the towel rail.',
        surfaceOutcome:
          'Only damp hand towels lie on top.',
        deepInspectionPrompt: 'Empty and examine the bottom of the wastebasket',
        deepOutcome:
          'Buried beneath balled tissues lies a freshly torn sterile blister wrapper for an ultra-fine 30-gauge 1mL micro-syringe—far too narrow for drawing venous blood.',
        deepEvidenceId: 'ev_syringe_wrapper'
      }
    ]
  },
  {
    id: 'garden',
    name: 'Garden',
    subtitle: 'Exterior Grounds · Limestone Terrace, Greenhouse & Rear Gate',
    floor: 'Exterior',
    atmosphereDescription:
      'Cold November drizzle glistens across pale crushed-limestone terrace gravel beneath the study window. Twenty yards away, glass panes glow dimly inside the potting greenhouse.',
    objects: [
      {
        id: 'obj_garden_terrace',
        locationId: 'garden',
        name: 'Limestone Terrace Beneath Study Window',
        shortLabel: 'Study Terrace',
        x: 24,
        y: 44,
        surfaceDescription:
          'Narrow crushed-limestone border directly beneath the study’s tall sash window.',
        surfaceOutcome:
          'Rain-softened mulch right below the sill holds two crisp impressions of a men’s size 10.5 Goodyear-welted dress Oxford—not heavy hiking or Chelsea boots.',
        surfaceEvidenceId: 'ev_terrace_footprints',
        deepInspectionPrompt: 'Lift the tilted limestone flagstone four paces from the window',
        deepOutcome:
          'Wedged underneath the loose stone lies a snapped 2mL clear glass pharmaceutical ampoule and a bent 30G needle cap! The rain-blurred label reads "...CCINYL... 20mg/mL / COLD CHAIN".',
        deepEvidenceId: 'ev_broken_ampoule'
      },
      {
        id: 'obj_garden_greenhouse',
        locationId: 'garden',
        name: 'Conservatory Greenhouse & Compost Bin',
        shortLabel: 'Greenhouse Bin',
        x: 64,
        y: 40,
        surfaceDescription:
          'Glass potting shed smelling of damp peat, geraniums, and stale menthol tobacco.',
        surfaceOutcome:
          'Two freshly crushed Virginia Slims cigarette butts sit atop the workbench soil.',
        deepInspectionPrompt: 'Dig through the damp geranium clippings in the compost bin',
        deepOutcome:
          'Wrapped inside damp potting leaves is an empty foil blister strip for Lorazepam 1mg prescribed to "E. Blackwood", with two tablets punched out tonight.',
        deepEvidenceId: 'ev_lorazepam_blister'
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
          'Pulling the infrared perimeter log shows a single gate crossing at 8:32 PM (4 minutes duration), followed by ZERO perimeter motion from 8:40 PM through 10:50 PM—ruling out an outside intruder.',
        surfaceEvidenceId: 'ev_gate_sensor'
      }
    ]
  }
];
