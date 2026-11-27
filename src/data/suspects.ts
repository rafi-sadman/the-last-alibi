import { SuspectId, SuspectProfile } from '../types/game';

export const SUSPECTS_DATA: Record<SuspectId, SuspectProfile> = {
  eleanor: {
    id: 'eleanor',
    name: 'Eleanor Blackwood',
    age: 51,
    role: 'Wife',
    portrait: '/src/assets/images/portrait_eleanor_blackwood_1795780096455.jpg',
    personality:
      'Composed, guarded, aristocratic poise honed over a cold marriage. Speaks in clipped, deliberate sentences and rarely volunteers more than asked.',
    personalHistory:
      'Former London gallery curator who married Adrian twelve years ago. Signed a stringent prenuptial agreement that left her financially constrained despite the manor’s opulence.',
    relationshipWithVictim:
      'Strained and adversarial. Weeks ago she quietly began arranging a separation while Adrian prepared an amended codicil cutting her discretionary allowance.',
    knownMotiveLead:
      'Facing a punitive separation agreement while standing to inherit £1.8M under the existing will.',
    openingStatement:
      'Adrian’s temper and blood pressure were bound to catch up with him, Detective. I withdrew upstairs after coffee and never left the manor all evening until Arthur raised the alarm at quarter to eleven.',
    initialStatements: [
      {
        id: 'el_st_1',
        timeWindow: '8:30 PM – 9:30 PM',
        claim: 'Remained in the drawing room and upstairs gallery after dinner; never touched Adrian’s study desk or decanter.',
        status: 'Unverified'
      },
      {
        id: 'el_st_2',
        timeWindow: '9:30 PM – 10:45 PM',
        claim: 'Stayed upstairs reading alone; never stepped outdoors through the Garden or Rear Iron Gate.',
        status: 'Unverified'
      }
    ],
    topicResponses: {
      whereabouts:
        'After dinner service cleared around quarter past eight, I went up to my suite with a book. I heard Daniel roaring downstairs just after nine-twenty, kept my door shut, and stayed in until Arthur knocked at ten-forty-five.',
      relationship:
        'Our marriage became a cold business contract years ago, Detective. Yes, we were heading toward separation, and yes, Adrian threatened to tighten the purse strings. That still does not make me a poisoner.',
      last_seen:
        'Leaving the dining room around eight-fifteen. He looked furious—not just at Daniel, either. Earlier he had snapped at Dr. Hale before dinner and then shut himself inside his study with a thick courier envelope.',
      secret_probe:
        'My private financial arrangements and whom I speak with about leaving this house are my business, Detective—not evidence of murder.',
      others_opinion:
        'Daniel bellows when cornered, though he lacks the patience for quiet plotting. Margaret watches every ledger in this house like a hawk. As for Dr. Hale, he looked distinctly pale when we sat down to dinner.'
    },
    alibiResponses: {
      '20:15_21:15':
        'I lingered briefly in the drawing room after coffee, then went upstairs around nine o’clock. Everyone seemed unusually tense tonight.',
      '21:15_22:00':
        'Upstairs in my suite—or briefly in the corridor listening to Daniel lose his temper downstairs around nine-twenty-five.',
      '22:00_22:45':
        'In my bedroom preparing for bed. If anyone thinks they heard footsteps near the rear service hall around ten, look closely at the staff or guests.'
    },
    evidenceReactions: [
      {
        evidenceId: 'ev_brandy_tox',
        response:
          'Pure single-malt brandy and water? Then perhaps everyone can stop assuming someone laced his glass. Whatever stopped his heart was not in that crystal decanter.'
      },
      {
        evidenceId: 'ev_eleanor_shoes',
        response:
          '(Her jaw tightens slightly.) Very well—I stepped out briefly to smoke a cigarette by the back path because I could not bear listening to Daniel shout indoors. Cinder gravel on my heels is scarcely a felony.'
      },
      {
        evidenceId: 'ev_gate_sensor',
        response:
          '(Eleanor exhales slowly, dropping the icy mask.) All right, Detective. At 9:52 PM I slipped out the Rear Iron Gate in my satin heels to hand my packed separation portfolio and jewelry valuations to my gallery partner’s driver waiting outside the lane. I smoked one cigarette near the greenhouse and came back in through the Kitchen at 10:03 PM—Margaret saw me! I never went near the study window or the yew hedge.',
        revealsNewFact:
          'Admits exiting Rear Iron Gate at 9:52 PM to pass her separation bag to a driver and returning via the Kitchen at 10:03 PM.'
      },
      {
        evidenceId: 'ev_safe_audit',
        response:
          'Opened at 10:04 PM with Adrian’s own PIN? Good heavens—then he was alive and locking himself in while I was walking back from the gate! And £340,000 missing from the Trust Vault under Custodian #02... who held that token?'
      },
      {
        evidenceId: 'ev_coroner_autopsy',
        response:
          'No trauma, no injection, and a swallowed capsule? Adrian took his evening reflux capsules like clockwork—nearly always with water from the tray Arthur brought him.'
      }
    ],
    defaultEvidenceResponse:
      'That has nothing to do with me, Detective. Check who actually handled Adrian’s evening service tray and Trust Vault keys.',
    contradictions: [
      {
        id: 'con_eleanor_gate',
        suspectId: 'eleanor',
        claimedStatementId: 'el_st_2',
        contradictingEvidenceIds: ['ev_eleanor_shoes', 'ev_gate_sensor'],
        contradictionTitle: 'Concealed 9:52–10:03 PM Rear Gate Handoff',
        confrontationPrompt:
          'You swore you never left your upstairs suite or stepped outdoors after 9:30 PM—yet footwear and garden perimeter evidence places you outside by the Rear Iron Gate.',
        suspectReaction:
          'Yes, I lied about staying upstairs! At 9:52 PM I slipped out the Rear Gate to pass my separation portfolio to my partner’s driver so Adrian couldn’t freeze my assets, then hurried back inside through the Kitchen at 10:03 PM. Check my heels—there’s only driveway cinder and cigarette ash, nothing near that study!',
        loggedNote:
          'Eleanor admitted slipping out the Rear Gate (9:52–10:02 PM) for a separation handoff and returning via Kitchen at 10:03 PM.'
      }
    ]
  },

  daniel: {
    id: 'daniel',
    name: 'Daniel Blackwood',
    age: 28,
    role: 'Son',
    portrait: '/src/assets/images/portrait_daniel_blackwood_1795780096610.jpg',
    personality:
      'Volatile, defensive, quick to flare when cornered, haunted by a desperate need for his father’s approval despite years of bitter resentment.',
    personalHistory:
      'Adrian’s only son from his first marriage. Holds a nominal board seat at Blackwood Precision Foundry while nursing £120,000 in London high-stakes gambling debts.',
    relationshipWithVictim:
      'Explosive. Earlier in the week Adrian refused to bail out Daniel’s Mayfair markers and threatened to strip his board stipend.',
    knownMotiveLead:
      'Pressured by £120,000 in London gambling debts after an angry 9:18–9:32 PM study confrontation.',
    openingStatement:
      'Look, we had a shouting match—half the house heard it! I walked out of that study at nine-thirty-two, went straight up the stairs, and never touched him or stepped outside in the rain. He was alive and swearing at me when I left!',
    initialStatements: [
      {
        id: 'da_st_1',
        timeWindow: '9:18 PM – 9:32 PM',
        claim: 'Admits arguing loudly with Adrian, then insists he left calmly upstairs without striking anything or hiding any theft.',
        status: 'Unverified'
      },
      {
        id: 'da_st_2',
        timeWindow: '9:32 PM – 10:45 PM',
        claim: 'Remained indoors upstairs until Arthur woke him at 10:43 PM; never stepped outdoors in his boots tonight.',
        status: 'Unverified'
      }
    ],
    topicResponses: {
      whereabouts:
        'I went into the study around nine-eighteen to beg my father one last time to cover my Mayfair debts. He told me to rot. I walked out at nine-thirty-two, went straight upstairs to cool off, and stayed there until Arthur knocked at ten-forty-three to help break down the locked door.',
      relationship:
        'My father measured people like balance sheets. Nothing I ever did was good enough, and tonight he practically enjoyed telling me I was cut off.',
      last_seen:
        'At 9:32 PM, standing behind his desk alive and furious. He hadn’t touched his evening drink yet—just poured a measure while telling me to get out.',
      secret_probe:
        'Everyone knows I owe money in London—that’s no secret. I pawned an old watch of his earlier this week to stall my bookie, all right? I didn’t steal bullion from any vault, and I sure didn’t kill him.',
      others_opinion:
        'Arthur’s practically raised me since I was a kid—though he did act oddly jumpy when he came upstairs at ten-forty-three. Eleanor’s been planning her exit for weeks. And Victor? Odd how fast he wanted to write it off as a heart attack.'
    },
    alibiResponses: {
      '20:15_21:15':
        'Upstairs in the billiards room smoking and nursing a whisky while trying to work up the nerve to talk to him.',
      '21:15_22:00':
        'In the study arguing from 9:18 to 9:32 PM, then straight up the grand staircase. My Chelsea boots stayed under the hall bench the whole evening.',
      '22:00_22:45':
        'In my upstairs room pacing and icing my hand until Arthur knocked on my door at ten-forty-three.'
    },
    evidenceReactions: [
      {
        evidenceId: 'ev_daniel_knuckle',
        response:
          '(Daniel winces, glancing at his bruised right hand.) Fine—when I stormed out at 9:32 PM I slammed my fist into the oak stair post because I was shaking with rage! And look at my Chelsea boots: bone dry, not a speck of mud. I never went outdoors tonight!'
      },
      {
        evidenceId: 'ev_safe_audit',
        response:
          '10:04 PM?! Hold on—if Adrian used his own PIN inside that study at 10:04 PM, he was ALIVE thirty-two minutes after our fight ended! And what’s this about £340,000 missing under Custodian Key-Token #02? That wasn’t me—I couldn’t even tell you where the vault token is kept!'
      },
      {
        evidenceId: 'ev_coroner_autopsy',
        response:
          'Zero blunt trauma, zero bruises—just a swallowed capsule around 9:35 PM? That completely clears me of laying a hand on him!'
      },
      {
        evidenceId: 'ev_mop_streak',
        response:
          'Wait—Arthur told you he mopped up MY muddy bootprints outside the study?! That’s impossible! I never set foot outside tonight—check my Chelsea boots by the stairs, they’re completely dry!'
      },
      {
        evidenceId: 'ev_soil_fiber_match',
        response:
          '(Daniel stares in disbelief.) Arthur’s own Wellingtons?! He blamed the mud on me at ten-forty-five while hiding his own boots behind the mop bucket?!'
      }
    ],
    defaultEvidenceResponse:
      'I know how my temper looks, Detective, and pawning that spare watch was stupid—but I didn’t poison my father.',
    contradictions: [
      {
        id: 'con_daniel_stair',
        suspectId: 'daniel',
        claimedStatementId: 'da_st_1',
        contradictingEvidenceIds: ['ev_daniel_knuckle'],
        contradictionTitle: 'Staircase Banister Strike & Pawning Secret (Boots Dry)',
        confrontationPrompt:
          'You claimed you walked out calmly at 9:32 PM—yet physical marks on the oak stair post match your bruised right knuckles.',
        suspectReaction:
          'All right, I punched the stair post because I was furious at him! And earlier this week I pawned his spare pocket watch to hold off my Mayfair bookie. Look at my Chelsea boots right there under the bench, though—they’re bone dry! Whoever left mud outside that study door, it wasn’t me!',
        loggedNote:
          'Daniel admitted punching the stair post at 9:32 PM and pawning a spare watch earlier, while his bone-dry boots contradict Arthur’s mop claim.'
      }
    ]
  },

  margaret: {
    id: 'margaret',
    name: 'Margaret Hayes',
    age: 39,
    role: 'Personal Secretary',
    portrait: '/src/assets/images/portrait_margaret_hayes_1795780098070.jpg',
    personality:
      'Crisp, hyper-observant, emotionally disciplined, speaks with legal precision. Notices household routines, smells, and schedules down to the minute.',
    personalHistory:
      'Adrian’s executive secretary for nine years. Meticulously managed his private correspondence and board agendas, though her Trust Vault key-token was revoked in 2023 after an internal restructuring.',
    relationshipWithVictim:
      'Outwardly loyal and indispensable; privately furious since discovering Adrian’s secret plan to sell Blackwood Precision Foundry offshore and cancel long-term staff severances.',
    knownMotiveLead:
      'Possessed historical vault access and was secretly copying confidential Foundry liquidation records tonight.',
    openingStatement:
      'I finished transcribing Mr. Blackwood’s evening correspondence before dinner, stayed upstairs reviewing board binders until ten, and came down to the Kitchen around ten o’clock for chamomile tea.',
    initialStatements: [
      {
        id: 'ma_st_1',
        timeWindow: '8:30 PM – 9:30 PM',
        claim: 'Remained upstairs in the secretary’s office all evening after dinner; never entered Adrian’s study or accessed his workstation.',
        status: 'Unverified'
      },
      {
        id: 'ma_st_2',
        timeWindow: '9:55 PM – 10:15 PM',
        claim: 'Walked to the Kitchen around 10:00 PM for chamomile tea before retiring to bed.',
        status: 'Unverified'
      }
    ],
    topicResponses: {
      whereabouts:
        'After dinner cleared, I spent the late evening organizing tomorrow’s board dossiers upstairs. Around 9:58 PM I walked down to the Kitchen to steep chamomile tea, returned upstairs around ten-ten, and stayed there until Arthur knocked.',
      relationship:
        'Nine years of unblemished service. Mr. Blackwood could be ruthless in business—earlier this week I learned he intended to liquidate the Foundry offshore without notifying the minority directors or protecting pension severances.',
      last_seen:
        'At 8:15 PM leaving the dining room. He seemed distracted and snapped at Arthur a moment later near the hall, carrying a sealed Hargrave & Finch courier packet into his study.',
      secret_probe:
        'Having access to corporate files does not make someone a killer, Detective. If I wanted to stop Mr. Blackwood from gutting the Foundry, I needed him alive in front of the board tomorrow morning.',
      others_opinion:
        'Daniel is loud and predictable. Eleanor seemed desperate enough to sneak around tonight. Dr. Hale looked rattled at dinner, though he and Arthur sat in plain sight playing chess from nine-fifteen onward. Wait—when I made tea in the Kitchen around ten o’clock, the scullery smelled faintly of warmed spirits and pine cleanser, and one small copper saucepan by the sink was still warm.'
    },
    alibiResponses: {
      '20:15_21:15':
        'Upstairs sorting board agendas... though I stepped downstairs briefly before nine to fetch an archive binder.',
      '21:15_22:00':
        'In my upstairs office listening to Daniel shout in the study between nine-twenty and nine-thirty-two, then heading down toward the Kitchen just before ten.',
      '22:00_22:45':
        'In the Kitchen steeping chamomile tea from 9:58 to 10:10 PM. Wait—while rinsing my spoon at 10:03 PM, I saw Mrs. Blackwood slipping quietly back inside through the Kitchen garden door in satin heels, and noticed the scullery sink smelled sharply of pine soap and warmed spirits.'
    },
    evidenceReactions: [
      {
        evidenceId: 'ev_tea_kettle',
        response:
          'Yes, that is my chamomile mug—confirming I was in the Kitchen at 10:00 PM. Did you notice the service slate too? Arthur brought Adrian’s nightly water, pill tray, and decanter at 8:55 PM. And while I stood by that range, the scullery felt oddly warm.'
      },
      {
        evidenceId: 'ev_usb_audit',
        response:
          '(Margaret’s posture freezes, her voice dropping an octave.) You found the hollowed ledger. Yes—at 8:47 PM I copied Adrian’s secret offshore Foundry liquidation term sheet onto that silver USB so I could leak it to the minority directors at tomorrow’s board meeting and block the sale! Why on earth would I murder Adrian when a dead chairman freezes the board vote?!',
        revealsNewFact:
          'Confirms she copied the Foundry sale terms at 8:47 PM to leak at tomorrow’s board meeting—requiring Adrian alive.'
      },
      {
        evidenceId: 'ev_key_register',
        response:
          'Look at the date beside my line: Token #03 — REVOKED May 2023 when Adrian moved the Trust Vault keys strictly to himself and Arthur Collins. Only Token #01 and Token #02 remain active!'
      },
      {
        evidenceId: 'ev_copper_pan',
        response:
          'That exact copper reduction pan! Nobody was cooking sauces after dinner—yet when I steeped my tea at 10:00 PM it had just been scrubbed out and was still faintly warm!'
      },
      {
        evidenceId: 'ev_safe_audit',
        response:
          '£340,000 in Trust Vault gold swapped for brass under Custodian Key-Token #02, with County Fraud due at 9:00 AM... My God. Arthur Collins held Token #02, and Adrian carried that Hargrave envelope into his study right after dinner!'
      }
    ],
    defaultEvidenceResponse:
      'I deal in corporate records, Detective, not botany or scullery pans. Check who held active Trust Vault Custodian #02.',
    contradictions: [
      {
        id: 'con_margaret_usb',
        suspectId: 'margaret',
        claimedStatementId: 'ma_st_1',
        contradictingEvidenceIds: ['ev_usb_audit'],
        contradictionTitle: 'Unauthorized 8:47 PM Foundry File Copy',
        confrontationPrompt:
          'You claimed you never entered Adrian’s study after dinner—yet a silver USB hidden in the Library holds Foundry liquidation files copied from his workstation at 8:47 PM.',
        suspectReaction:
          'Yes, I slipped into his study at 8:47 PM and hid that USB inside the Library ledger! Adrian was selling the Foundry offshore and wiping out 400 workers’ severances. I wanted to ambush him before the board tomorrow morning—and while I made tea at 10:00 PM, someone had already been boiling something in the scullery copper pan!',
        loggedNote:
          'Margaret admitted copying Foundry sale terms at 8:47 PM to leak at tomorrow’s board; noted a recently scrubbed warm copper pan in the Kitchen at 10:00 PM.'
      }
    ]
  },

  arthur: {
    id: 'arthur',
    name: 'Arthur Collins',
    age: 67,
    role: 'Butler',
    portrait: '/src/assets/images/portrait_arthur_collins_1795780098039.jpg',
    personality:
      'Immaculately composed, deferential, soft-spoken steward of thirty-eight years. Uses lifelong household loyalty and an unhurried demeanor to deflect scrutiny onto louder guests.',
    personalHistory:
      'Served Blackwood Manor since Daniel was an infant. Holds Trust Vault Custodian Key-Token #02 as Chief Steward while quietly nursing mounting debt from failed private speculative holdings.',
    relationshipWithVictim:
      'Appeared devoted and indispensable for decades. Privately confronted by Adrian at 8:20 PM tonight over missing sovereigns and bearer bonds in the Blackwood Trust Vault.',
    knownMotiveLead:
      'Served 38 years as Chief Steward with direct household access—and recently learned Adrian planned to tighten estate oversight.',
    openingStatement:
      'I brought Mr. Blackwood his nightly water tray and decanter at five to nine, sir, then played an uninterrupted game of chess with Dr. Hale in the Library from nine-fifteen until quarter past ten. When I received no answer at ten-forty, Master Daniel and I forced the locked door.',
    initialStatements: [
      {
        id: 'ar_st_1',
        timeWindow: '9:15 PM – 10:15 PM',
        claim: 'Played chess continuously face-to-face with Dr. Victor Hale in the Library for the entire hour.',
        status: 'Corroborated'
      },
      {
        id: 'ar_st_2',
        timeWindow: '7:00 PM – 10:45 PM',
        claim: 'Claims he never stepped outside into the Garden after dinner and only mopped Daniel’s muddy bootprints outside the study door.',
        status: 'Unverified'
      },
      {
        id: 'ar_st_3',
        timeWindow: '8:20 PM – 8:55 PM',
        claim: 'Maintains he merely delivered a routine water tray and decanter at 8:55 PM and knows nothing of Trust Vault discrepancies or doctored capsules.',
        status: 'Unverified'
      }
    ],
    topicResponses: {
      whereabouts:
        'Dinner cleared at eight-fifteen, I carried Mr. Blackwood’s nightly water, pill tray, and decanter into the study at five to nine, and at quarter past nine I sat down with Dr. Hale in the Library for chess until quarter past ten. Afterwards I tidied the hall and scullery before waking Master Daniel at ten-forty-three.',
      relationship:
        'Thirty-eight years under this roof, Detective. One grows accustomed to Mr. Blackwood’s sharp tongue, though tonight at dinner he seemed unusually cold—perhaps preoccupied with his solicitors.',
      last_seen:
        'At 8:55 PM when I set his nightly decanter and pillbox tray beside the desk lamp. He barely glanced up from his blotter.',
      secret_probe:
        'A butler’s duty is discretion, sir. If I tidied a muddy smear in the hallway later on, it was purely to spare young Master Daniel unnecessary suspicion after his argument.',
      others_opinion:
        'Master Daniel has a terrible temper, as everyone heard after nine-fifteen, and I fear his boots tracked half the damp drive into the hall. Dr. Hale seemed remarkably distracted during our chess game—kept checking his watch before hurrying upstairs at ten-fifteen. And Mrs. Blackwood was certainly restless tonight.'
    },
    alibiResponses: {
      '20:15_21:15':
        'Clearing the dining room silver, rinsing glassware in the scullery, and delivering Mr. Blackwood’s nightly tray to the study at 8:55 PM.',
      '21:15_22:00':
        'Seated across from Dr. Victor Hale in the Library from 9:15 PM straight through 10:15 PM—twenty-eight moves of chess, sir. Ask the doctor himself.',
      '22:00_22:45':
        'I finished chess with Dr. Hale at 10:15 PM, wiped up a muddy smear outside the study door, checked the scullery, and knocked on the study at 10:40 PM before fetching Master Daniel.'
    },
    evidenceReactions: [
      {
        evidenceId: 'ev_chess_board',
        response:
          'Twenty-eight moves, sir—9:15 PM to 10:15 PM without leaving the baize table once. Whatever happened inside that locked room happened while Dr. Hale sat directly opposite me.'
      },
      {
        evidenceId: 'ev_mop_streak',
        response:
          '(Arthur inclines his head apologetically.) I admit I ran the pine mop across that parquet after chess, Detective. Master Daniel had stormed out earlier, and I assumed the damp mud outside the threshold belonged to his boots.'
      },
      {
        evidenceId: 'ev_arthur_boots',
        response:
          '(A brief stillness settles behind Arthur’s polite expression.) My Wellingtons? I wear them most afternoons tending the conservatory borders before dusk, sir. Damp soil clings in the rain.'
      },
      {
        evidenceId: 'ev_soil_fiber_match',
        response:
          '(Arthur’s weathered fingers tighten stiffly against his cuffs.) ...That is impossible. I wiped the hall for Master Daniel—I had no reason to walk out behind the yew hedge tonight...',
        breaksAlibi: true
      },
      {
        evidenceId: 'ev_key_register',
        response:
          'Custodian Key-Token #02 is standard for the Chief Steward so silver and plate can be inventoried when the family travels. Having a key does not prove wrongdoing.'
      },
      {
        evidenceId: 'ev_safe_audit',
        response:
          '(For the first time, Arthur’s pallor visibly drains.) A Hargrave & Finch audit? I... Mr. Blackwood mentioned nothing of missing bullion to me—someone must have duplicated Token #02 without my knowledge!'
      },
      {
        evidenceId: 'ev_copper_pan',
        response:
          'Scullery pans are scoured nightly with pine soap and hot water, Detective. Nothing unusual about a warm saucepan.'
      },
      {
        evidenceId: 'ev_sink_trap_match',
        response:
          '(Arthur’s composure cracks—his voice dropping to a brittle whisper.) Copper-oxide and cotton silver-glove weave... I decline to speculate on kitchen plumbing without counsel.',
        breaksAlibi: true
      },
      {
        evidenceId: 'ev_broker_receipt',
        response:
          '(Arthur stares silently at the Hatton Garden slip wrapped in his stained cotton gloves, every muscle in his jaw locked.) ...Where did you find that tin?',
        breaksAlibi: true
      },
      {
        evidenceId: 'ev_pillbox_trace',
        response:
          'I set the brass pillbox beside his water carafe at 8:55 PM just as I do every Friday evening, sir. I never open the compartments.'
      },
      {
        evidenceId: 'ev_botany_volume',
        response:
          'A pantry slip inside an estate gardening book? The kitchen staff often borrows scrap paper for shopping lists.'
      }
    ],
    defaultEvidenceResponse:
      'I served this house faithfully for thirty-eight years, Detective. Look at the people who fought with Mr. Blackwood in that study tonight.',
    contradictions: [
      {
        id: 'con_arthur_mop',
        suspectId: 'arthur',
        claimedStatementId: 'ar_st_2',
        contradictingEvidenceIds: ['ev_arthur_boots', 'ev_soil_fiber_match'],
        contradictionTitle: 'Refuted Hallway Mop Excuse & Yew-Stained Wellingtons',
        confrontationPrompt:
          'You swore you never went into the Garden tonight and only mopped Daniel’s muddy boots—yet physical and trace evidence directly ties the mopped greenhouse peat and yew grit to your own hidden Wellingtons.',
        suspectReaction:
          '(Arthur’s deferential mask slips into cold stillness.) I stepped out once by the conservatory before chess, nothing more! You cannot turn muddy Wellingtons into murder when I sat across from Dr. Hale from nine-fifteen to ten-fifteen!',
        loggedNote:
          'CONFRONTED: Arthur’s hidden Wellingtons and trace soil match disprove his claim that he stayed indoors and mopped Daniel’s mud.'
      },
      {
        id: 'con_arthur_capsule',
        suspectId: 'arthur',
        claimedStatementId: 'ar_st_3',
        contradictingEvidenceIds: ['ev_toxicology_botanical', 'ev_sink_trap_match', 'ev_broker_receipt'],
        contradictionTitle: 'Taxine B Copper Reduction, Glove Fiber & £185k Broker Slip',
        confrontationPrompt:
          'You claimed your 8:55 PM tray service was routine and denied Vault theft—yet forensic chemistry, scullery trap fibers, and a hidden Hatton Garden bullion receipt trace both the fatal Taxine B capsule and Custodian #02 directly to you.',
        suspectReaction:
          '(Arthur sits rigidly upright, staring past you toward the hallway.) Thirty-eight years keeping their silver shining while they squandered fortunes... I will say nothing further without a solicitor present, Detective.',
        loggedNote:
          'CONFRONTED: Forensic Taxine B copper-oxide trace, cotton glove fiber, and Hatton Garden Custodian #02 receipt dismantle Arthur’s denial.'
      }
    ]
  },

  victor: {
    id: 'victor',
    name: 'Dr. Victor Hale',
    age: 54,
    role: 'Family Physician',
    portrait: '/src/assets/images/portrait_victor_hale_1795780098609.jpg',
    personality:
      'Measured, articulate, radiating quiet clinical authority—yet noticeably tense tonight over a private professional transgression unrelated to homicide.',
    personalHistory:
      'Blackwood family physician for eighteen years. Two years ago he bowed to Adrian’s pressure and signed a lenient 2024 cardiac stress clearance for Adrian’s personal life-insurance policy.',
    relationshipWithVictim:
      'Longtime physician caught in a pre-dinner dispute at 7:40 PM when Adrian threatened to retract the 2024 insurance clearance tomorrow morning.',
    knownMotiveLead:
      'Had a tense 7:40 PM dispute with Adrian over a 2024 cardiac insurance document.',
    openingStatement:
      'I played chess with Arthur Collins in the Library from 9:15 until 10:15 PM, then went straight up to the Guest Bedroom and stayed on a private call with my solicitor until Arthur knocked. When we forced the door at 10:45, my initial impression was natural cardiac arrest—though I welcome a full coroner’s exam.',
    initialStatements: [
      {
        id: 'vi_st_1',
        timeWindow: '7:40 PM – 9:15 PM',
        claim: 'Claims dinner conversation was routine and he never stepped into Adrian’s study before sitting down for chess at 9:15 PM.',
        status: 'Unverified'
      },
      {
        id: 'vi_st_2',
        timeWindow: '9:15 PM – 10:44 PM',
        claim: 'Played chess with Arthur in the Library (9:15–10:15 PM), then stayed upstairs in the Guest Bedroom until 10:44 PM.',
        status: 'Corroborated'
      },
      {
        id: 'vi_st_3',
        timeWindow: '10:48 PM',
        claim: 'Initially guessed Adrian suffered a sudden natural cardiac arrest inside the locked study based on his hypertension.',
        status: 'Unverified'
      }
    ],
    topicResponses: {
      whereabouts:
        'I checked Adrian’s blood pressure at four o’clock—everything was ordinary, including his prescription reflux capsules. After dinner I entered the Library just before nine-fifteen, played chess with Arthur until ten-fifteen, and went straight up to the Guest Bedroom where I remained on a legal phone call until quarter to eleven.',
      relationship:
        'Eighteen years as family physician. Adrian could be domineering—especially tonight before dinner—but my medical bag and my own room will show you I never harmed him.',
      last_seen:
        'Leaving the dining room at eight-fifteen... well, briefly in his study shortly after nine, if I’m being candid, before heading into the Library to meet Arthur for chess at nine-fifteen.',
      secret_probe:
        'If I sought legal advice by phone after ten o’clock, it was over a professional underwriting dispute from 2024—not murder. Test every ampoule in my bag and check my dress shoes if you doubt me.',
      others_opinion:
        'Arthur was remarkably insistent on playing a full hour of chess from nine-fifteen to ten-fifteen—keep watching his moves—even though he normally clears the scullery until ten. And when we found Adrian at ten-forty-five, Arthur immediately began explaining why he had mopped the hall outside.'
    },
    alibiResponses: {
      '20:15_21:15':
        'Finishing coffee in the drawing room, then stepping into the Library around 9:14 PM to set up the chess board before Arthur joined me.',
      '21:15_22:00':
        'Across the chess board from Arthur Collins in the Library for the entire window—twenty-eight moves recorded on my pocket score pad.',
      '22:00_22:45':
        'I wrapped up chess with Arthur at 10:15 PM, walked straight upstairs to the Guest Bedroom, and spent 10:18 to 10:40 PM on an encrypted call with my solicitor over Wi-Fi. My shoes never touched damp soil.'
    },
    evidenceReactions: [
      {
        evidenceId: 'ev_hale_note',
        response:
          '(Hale exhales heavily, pinching the bridge of his nose.) All right, Detective. At 7:40 PM Adrian threatened to retract the lenient 2024 cardiac clearance I signed for his private insurance policy—meaning my medical license faced suspension. That’s why I wanted my copy destroyed and why I telephoned my solicitor upstairs at 10:18 PM.',
        revealsNewFact:
          'Admits 7:40 PM insurance clearance dispute and confirms why he called his solicitor from the Guest Bedroom (10:18–10:40 PM).'
      },
      {
        evidenceId: 'ev_fireplace_scrap',
        response:
          'Yes—at 9:12 PM, right before chess, I slipped into Adrian’s unlocked study while he was down the hall, pulled my 2024 underwriting sheet from his desk tray, and burned it in his grate. Foolish, unethical—yes. Murder? No. Three minutes later I sat down to chess with Arthur for an hour.'
      },
      {
        evidenceId: 'ev_medical_bag',
        response:
          'Every vial seal in my Gladstone bag is unbroken, and my Oxfords by the radiator are bone dry. Look at my prescription sample bottle too—standard commercial #0 blue-and-white reflux capsules. If Adrian died of an unusual toxin, it didn’t come out of my bag.'
      },
      {
        evidenceId: 'ev_pbx_log',
        response:
          'Thank heaven for router logs. From 10:18 PM to 10:40 PM I was upstairs in the Guest Bedroom speaking with my solicitor—while Arthur sat downstairs alone after our chess match ended at 10:15.'
      },
      {
        evidenceId: 'ev_coroner_autopsy',
        response:
          '(Hale leans forward, genuinely shaken as a physician.) Zero needle marks and half-dissolved #0 capsule fragments in his stomach thirty-nine minutes before ventricular fibrillation?! My God... 10:14 PM minus 39 minutes puts ingestion around 9:35 PM—meaning someone doctored his evening capsule BEFORE our 9:15 PM chess game!'
      },
      {
        evidenceId: 'ev_toxicology_botanical',
        response:
          'Taxine B from English Yew reduced with copper-oxide?! That explains why it mimicked sudden ventricular arrest without leaving needle marks! And notice—no physician boils crude yew leaves in a kitchen pan when clinical drugs exist!'
      },
      {
        evidenceId: 'ev_chess_board',
        response:
          'Look at who proposed the match, Detective: Arthur specifically knocked on the Library door at 9:14 PM insisting we finish an hour-long game right then—after he had already carried in the 8:55 PM tray!'
      }
    ],
    defaultEvidenceResponse:
      'Examine my sealed medical bag, my dry shoes, and the Guest Room router log—then ask yourself who had both yew access and the 8:55 PM tray.',
    contradictions: [
      {
        id: 'con_victor_insurance',
        suspectId: 'victor',
        claimedStatementId: 'vi_st_1',
        contradictingEvidenceIds: ['ev_hale_note', 'ev_fireplace_scrap'],
        contradictionTitle: 'Admitted 9:12 PM Hearth Burning of 2024 Insurance Clearance',
        confrontationPrompt:
          'You claimed dinner was routine and you never entered the study before 9:15 PM—yet your own nightstand note and charred paper from the study hearth prove you had a 7:40 PM dispute and burned a 2024 clearance tonight.',
        suspectReaction:
          'Yes, I slipped into the study at 9:12 PM and burned my copy of that 2024 insurance clearance—Adrian was threatening my license! Ask the coroner, though: zero needle marks, every vial in my bag is sealed, my shoes are dry, and your router log proves I was upstairs on the phone from 10:18 to 10:40!',
        loggedNote:
          'Dr. Hale admitted burning his 2024 insurance clearance at 9:12 PM; cleared of murder by intact vials, dry Oxfords, crude botanical toxin, and 10:18–10:40 Wi-Fi call.'
      }
    ]
  }
};

export const SUSPECT_LIST: SuspectProfile[] = [
  SUSPECTS_DATA.eleanor,
  SUSPECTS_DATA.daniel,
  SUSPECTS_DATA.margaret,
  SUSPECTS_DATA.arthur,
  SUSPECTS_DATA.victor
];
