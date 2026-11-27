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
      'Former gallery curator who married Adrian twelve years ago. Signed a stringent prenuptial agreement that left her financially dependent despite the manor’s opulence.',
    relationshipWithVictim:
      'Strained and adversarial. Two days ago she formally requested a divorce; Adrian responded by locking her passport and trust-fund paperwork inside his study safe.',
    knownMotiveLead:
      'Facing divorce under a punitive prenup with her passport locked inside Adrian’s wall safe.',
    openingStatement:
      'Adrian’s heart was a ticking bomb fueled by temper and brandy, Detective. I went upstairs to read at half past nine and never stepped back downstairs until Arthur shouted at quarter to eleven.',
    initialStatements: [
      {
        id: 'el_st_1',
        timeWindow: '9:00 PM – 9:30 PM',
        claim: 'Remained in the drawing room and upstairs gallery after dinner; did not enter the study.',
        status: 'Unverified'
      },
      {
        id: 'el_st_2',
        timeWindow: '9:30 PM – 10:45 PM',
        claim: 'Stayed upstairs reading alone; never stepped outdoors into the Garden.',
        status: 'Unverified'
      }
    ],
    topicResponses: {
      whereabouts:
        'After coffee at half past eight I withdrew upstairs to the East Gallery with a novel. Around nine-forty I heard Daniel bellowing downstairs and something shattering—likely glass or timber. I kept my door shut until Arthur roused the house at ten forty-five.',
      relationship:
        'Our marriage became an arrangement of convenience years ago, Detective. Yes, I asked for a divorce on Tuesday. Adrian did not strike me—he preferred quieter cruelties, such as locking my passport in his study safe.',
      last_seen:
        'At the dinner table just after eight. He was irritable, snapping at Victor over some Foundry paperwork and glaring at Daniel. I left him to his brandy.',
      secret_probe:
        'If you are fishing for an affair, save your breath. My private travel plans and whatever jewelry I choose to insure are my own business—not a motive for homicide.',
      others_opinion:
        'Daniel is reckless, though he lacks the cold nerve to kill silently. Margaret watches everyone in this house like an auditor. As for Victor... he has always bent to Adrian’s wallet, until tonight at dinner when he looked distinctly pale.'
    },
    alibiResponses: {
      '20:15_21:15':
        'I lingered in the dining room briefly after coffee, then went upstairs around nine o’clock. Nobody saw me in the corridor? Everyone was skulking in corners tonight.',
      '21:15_22:00':
        'Upstairs in my suite reading. I heard Daniel and Adrian shouting through the floorboards just before nine-forty-five, then a heavy thud.',
      '22:00_22:45':
        'In my bedroom preparing for bed. If anyone claims they saw me near the lower stairs after ten, they are mistaken in the dark.'
    },
    evidenceReactions: [
      {
        evidenceId: 'ev_brandy_tox',
        response:
          '(Her jaw tightens almost imperceptibly.) Lorazepam? I take it for insomnia—half the women in this county do. If Adrian took one of my tablets himself or if someone mixed up his tumbler, you heard the lab: it wasn’t lethal.'
      },
      {
        evidenceId: 'ev_eleanor_shoes',
        response:
          'Potting soil on my heels? Fine—I stepped into the conservatory greenhouse for a cigarette before ten because I couldn’t stand listening to Daniel scream. That is hardly a crime.'
      },
      {
        evidenceId: 'ev_lorazepam_blister',
        response:
          '(She exhales slowly, dropping the icy mask.) All right, Detective. At 9:10 PM, while Adrian stepped into the Library, I dissolved two of my lorazepam tablets into his brandy glass. I only wanted him asleep so I could take back my passport from his safe! I did NOT kill him—and your own toxicology report proves those pills couldn’t stop his heart!',
        revealsNewFact: 'Admits slipping 2mg lorazepam into Adrian’s brandy at 9:10 PM to steal back her passport—non-lethal.'
      },
      {
        evidenceId: 'ev_safe_log',
        response:
          'Opened at 10:01 PM with Adrian’s own PIN? Then thank heaven—he was alive twenty minutes after Daniel’s row, and I was already back inside from the greenhouse by then.'
      },
      {
        evidenceId: 'ev_hale_note',
        response:
          'So that is why Victor looked ghostly at dinner. If Adrian was handing Victor’s Foundry signatures to regulators at nine in the morning, Victor stood to lose his license and his freedom.'
      }
    ],
    defaultEvidenceResponse:
      'I see no connection between that and my whereabouts tonight, Detective. Keep looking at the men who stood to face prison or ruin.',
    contradictions: [
      {
        id: 'con_eleanor_garden',
        suspectId: 'eleanor',
        claimedStatementId: 'el_st_2',
        contradictingEvidenceIds: ['ev_eleanor_shoes', 'ev_lorazepam_blister'],
        contradictionTitle: 'Concealed 9:50 PM Greenhouse Trip & Brandy Sedative',
        confrontationPrompt:
          'You swore you never left your upstairs suite after 9:30 PM—yet your satin heels are caked in greenhouse peat, and your empty lorazepam blister was buried in the greenhouse bin.',
        suspectReaction:
          'Yes, I lied about staying upstairs! I spiked his brandy at 9:10 PM with two sleeping pills so I could recover my passport, and threw the foil in the greenhouse compost at 9:55 PM. Look at the lab report—two milligrams of lorazepam didn’t kill Adrian!',
        loggedNote: 'Eleanor admitted drugging the brandy at 9:10 PM (non-lethal lorazepam) and visiting the greenhouse at 9:50–10:03 PM.'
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
      'Volatile, defensive, quick to anger when cornered, haunted by a desperate need for his father’s approval despite years of bitter resentment.',
    personalHistory:
      'Adrian’s only son from his first marriage. Holds a nominal board title at Blackwood Foundry while accumulating £140,000 in London high-stakes gambling debts.',
    relationshipWithVictim:
      'Explosive. On November 16 Adrian informed Daniel he was revoking his board seat and writing him out of the amended will.',
    knownMotiveLead:
      'Facing £140,000 gambling debt and imminent disinheritance after a violent 9:42 PM shouting match.',
    openingStatement:
      'Yeah, we had a screaming match—Arthur heard half of it! I threw that heavy brass weight and walked out at twenty to ten. He was alive, red-faced, and cursing my name when I slammed the door!',
    initialStatements: [
      {
        id: 'da_st_1',
        timeWindow: '8:15 PM – 9:15 PM',
        claim: 'Claims he stayed inside the upstairs billiards room smoking and nursing a drink before confronting Adrian.',
        status: 'Unverified'
      },
      {
        id: 'da_st_2',
        timeWindow: '9:22 PM – 10:45 PM',
        claim: 'Argued with Adrian until 9:42 PM, smashed the clock accidentally, then went straight upstairs and stayed in his room.',
        status: 'Unverified'
      }
    ],
    topicResponses: {
      whereabouts:
        'I went into the study around nine-twenty to beg him one last time to cover my London marker. He laughed in my face. I lost my temper, hurled the brass paperweight across the room—it clipped the mantel clock—and stormed out at 9:42 PM. I punched the stair post on my way up and stayed in my room until Arthur yelled.',
      relationship:
        'My father treated people like balance sheets. Ever since my mother died, nothing I did was good enough. Yesterday he told me I wasn’t getting a penny of the Foundry.',
      last_seen:
        'At 9:42 PM, standing behind his mahogany desk, alive enough to shout that I was barred from his funeral! He was pouring another splash of brandy when I slammed the door.',
      secret_probe:
        'Look, I owe money in Mayfair—everyone knows I’m broke. That doesn’t make me a killer. Even if he died tonight, the new draft will was already sitting with his lawyers.',
      others_opinion:
        'Arthur’s practically raised me—he wouldn’t hurt a fly in this house. Eleanor’s been packing mentally for Zurich for weeks. And Victor Hale? Funny how quick he was to pronounce it a heart attack without waiting for a proper coroner.'
    },
    alibiResponses: {
      '20:15_21:15':
        'I was upstairs by myself cooling off after dinner. Look, maybe I stepped outside for two minutes to get air—I didn’t go anywhere near the study until 9:22.',
      '21:15_22:00':
        'In the study arguing with him from 9:22 to 9:42 PM, then straight up the grand staircase. Ask Arthur—he saw me storming past the hall!',
      '22:00_22:45':
        'In the upstairs lounge/guest wing nursing my bruised hand with scotch. I never came back downstairs until Arthur knocked for help at 10:44.'
    },
    evidenceReactions: [
      {
        evidenceId: 'ev_stopped_clock',
        response:
          'I told you already—I threw the brass paperweight at the mantelpiece because I was furious! It smashed the clock at 9:42 PM. That proves when I LEFT, not when he died!'
      },
      {
        evidenceId: 'ev_daniel_knuckle',
        response:
          'My knuckles? I slammed my right fist into the oak stair post after leaving the study because I couldn’t hit my own father! Check Adrian’s face—I never laid a finger on him.'
      },
      {
        evidenceId: 'ev_gate_sensor',
        response:
          '(Daniel flinches, running a hand through his hair.) All right—8:32 PM at the rear gate was me. My bookie’s courier came to collect collateral, and I gave him my father’s spare Patek watch through the iron bars. That’s why my boots were muddy—and why Arthur mopped the hall later so you wouldn’t blame me!',
        revealsNewFact: 'Admits meeting a gambling debt courier at the Garden gate at 8:32 PM; confirms he never went to the rear terrace after 9:00 PM.'
      },
      {
        evidenceId: 'ev_safe_log',
        response:
          '10:01 PM?! Wait—if Adrian opened his own wall safe with his personal PIN at 10:01 PM, then he was ALIVE nineteen minutes after I walked out! Do you hear that, Detective? He was alive!'
      },
      {
        evidenceId: 'ev_shoe_print_match',
        response:
          'Size 10.5 leather Oxfords under the study window? I wear size 11 lugged Chelsea boots—and those aren’t mine! Who else wears brown Oxfords in this house? Victor!'
      }
    ],
    defaultEvidenceResponse:
      'I don’t know anything about that, Detective. I made a fool of myself screaming at 9:42, sure—but I didn’t murder my father.',
    contradictions: [
      {
        id: 'con_daniel_gate',
        suspectId: 'daniel',
        claimedStatementId: 'da_st_1',
        contradictingEvidenceIds: ['ev_gate_sensor', 'ev_mop_streak'],
        contradictionTitle: 'Secret 8:32 PM Rear Gate Handoff',
        confrontationPrompt:
          'You claimed you stayed upstairs after dinner—yet the Garden Gate sensor tripped at 8:32 PM, and Arthur mopped muddy bootprints right outside the study.',
        suspectReaction:
          'Fine! I slipped out to the rear gate at 8:32 PM to hand a stolen watch to my bookie’s runner so he wouldn’t break my kneecaps. Arthur saw my muddy boots later and mopped the floor to cover for me. That’s all!',
        loggedNote: 'Daniel admitted the 8:32 PM gate sensor was his debt courier handoff—unrelated to the 10:14 PM murder.'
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
      'Crisp, hyper-observant, emotionally disciplined, speaks with legal precision. Never wastes words and dislikes incompetence.',
    personalHistory:
      'Adrian’s executive secretary for nine years. Meticulously managed his private ledgers, correspondence, and safe schedules. Her older brother, Thomas Hayes, worked as a senior machinist at Blackwood Precision Foundry until his death in 2022.',
    relationshipWithVictim:
      'Outwardly loyal and indispensable; privately cold and determined since uncovering documents linking Adrian and Dr. Hale to her brother’s fatal industrial exposure.',
    knownMotiveLead:
      'Deep secret connection to a 2022 Blackwood Foundry fatality and unauthorized access to Adrian’s confidential files.',
    openingStatement:
      'I finished transcribing Mr. Blackwood’s regulatory correspondence before dinner, stayed upstairs reviewing contracts until ten, and went down to the Kitchen for chamomile tea around ten o’clock.',
    initialStatements: [
      {
        id: 'ma_st_1',
        timeWindow: '8:30 PM – 9:30 PM',
        claim: 'Remained upstairs in the secretary’s office sorting contracts; did not enter the study or Library.',
        status: 'Unverified'
      },
      {
        id: 'ma_st_2',
        timeWindow: '9:55 PM – 10:15 PM',
        claim: 'Walked to the Kitchen alone to steep chamomile tea and noticed nothing unusual downstairs.',
        status: 'Unverified'
      }
    ],
    topicResponses: {
      whereabouts:
        'I cleared my desk around nine-thirty, heard Daniel shouting in the study while I was on the upper landing, and went to the Kitchen at ten to make chamomile tea before retiring to my guest suite.',
      relationship:
        'I was his employee for nine years. Mr. Blackwood valued discretion above morality. When legal trouble approached Blackwood Foundry this autumn, he was quite prepared to let others absorb the fallout.',
      last_seen:
        'At 8:15 PM leaving the dining room. He looked unusually satisfied, telling me he would pull the signed Foundry compliance binder from his safe later that evening for tomorrow’s 9:00 AM handover.',
      secret_probe:
        'Careful, Detective. Having access to a man’s files does not mean I wished him dead in a locked room. Dead men cannot testify under oath—and I wanted accountability in daylight.',
      others_opinion:
        'Daniel is loud and predictable. Eleanor wanted her passport back badly enough to do something foolish, though not violent. Dr. Hale, however, stood directly in the blast radius of tomorrow morning’s regulatory handover.'
    },
    alibiResponses: {
      '20:15_21:15':
        'I was organizing travel itineraries upstairs—or briefly fetching reference binders downstairs before nine. Nothing out of the ordinary.',
      '21:15_22:00':
        'On the upper landing reviewing files. I clearly heard Daniel slam the study door around 9:42 PM and punch the stair post.',
      '22:00_22:45':
        'In the Kitchen steeping chamomile tea from 9:58 to 10:10 PM, then straight up to bed. Wait—now that you press me, while I rinsed my spoon at 10:03 PM, I saw Eleanor slipping quietly back inside through the Kitchen garden door!'
    },
    evidenceReactions: [
      {
        evidenceId: 'ev_tea_kettle',
        response:
          'Yes, that is my chamomile mug. I have no reason to lie about making tea—and as I told you, I saw Mrs. Blackwood returning from the conservatory door at 10:03 PM looking pale.'
      },
      {
        evidenceId: 'ev_usb_audit',
        response:
          '(Margaret’s posture freezes, her voice dropping an octave.) You found the hollowed volume. Look at the date on Thomas Hayes’s death certificate—my brother died of trichloroethylene liver failure in 2022, and Dr. Victor Hale signed the report calling it alcoholism! At 8:53 PM I copied those 42 forged clearances onto my USB drive to hand to the Serious Fraud Office tomorrow. Why would I murder Adrian when I needed his safe’s originals in court?!',
        revealsNewFact: 'Confirms she copied the Foundry audit at 8:53 PM to expose BOTH Adrian and Dr. Hale for her brother Thomas’s death—and confirms Hale faced total ruin.'
      },
      {
        evidenceId: 'ev_fireplace_scrap',
        response:
          'That bond paper header—"CLEARANCE #402 / HALE, V."—that was the exact signed original binder Adrian kept in his study safe! Someone burned Victor Hale’s incriminating pages in that hearth tonight.'
      },
      {
        evidenceId: 'ev_safe_log',
        response:
          '10:01 PM! Adrian told me at dinner he would pull the Foundry binder from his safe tonight for his 9:00 AM lawyer handover. He opened that safe himself at 10:01 PM—minutes before someone came for those files.'
      }
    ],
    defaultEvidenceResponse:
      'I catalogue documents, Detective, not medical tricks. Look at who benefited from burning the Foundry records.',
    contradictions: [
      {
        id: 'con_margaret_usb',
        suspectId: 'margaret',
        claimedStatementId: 'ma_st_1',
        contradictingEvidenceIds: ['ev_usb_audit'],
        contradictionTitle: 'Unauthorized 8:53 PM File Theft & Hidden Brother Connection',
        confrontationPrompt:
          'You claimed you stayed upstairs and never entered the study or Library—yet a silver USB drive hidden inside a hollowed Library book contains files copied from Adrian’s workstation at 8:53 PM, including your late brother’s Foundry inquest.',
        suspectReaction:
          'Yes, I entered his study during dinner at 8:50 PM and hid that drive in the Library! Dr. Hale forged my brother Thomas’s medical inquest to cover up toxic coolant poisoning. I wanted BOTH Adrian and Victor indicted—burning those originals in the fireplace destroys half my prosecution!',
        loggedNote: 'Margaret admitted stealing the Foundry audit at 8:53 PM to prosecute Adrian & Victor for her brother Thomas’s death; she needed the originals intact.'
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
      'Dignified, traditional, intensely protective of the Blackwood household—especially young Daniel. Observant of every draft, footstep, and chime in the manor.',
    personalHistory:
      'Served Blackwood Manor for thirty-eight years since Daniel was an infant. Recently informed that Adrian intended to sell the estate and terminate his residency with a minimal pension.',
    relationshipWithVictim:
      'Deferential on the surface, quietly wounded by Adrian’s planned dismissal and ruthless treatment of Daniel.',
    knownMotiveLead:
      'Facing eviction from his lifelong home and loss of pension after 38 years of service.',
    openingStatement:
      'I played chess with Dr. Hale in the Library from half past nine until nearly ten o’clock, sir. We both heard the crash from the study at nine-forty-two. When I knocked at ten-forty and received no answer, Master Daniel and I forced the locked door.',
    initialStatements: [
      {
        id: 'ar_st_1',
        timeWindow: '9:30 PM – 9:58 PM',
        claim: 'Played chess continuously with Dr. Hale in the Library; heard the 9:42 PM study crash together.',
        status: 'Corroborated'
      },
      {
        id: 'ar_st_2',
        timeWindow: '9:42 PM – 10:45 PM',
        claim: 'Claims he went directly to the Kitchen at 9:58 PM and never noticed any disturbed footprints or unusual temperature in the hall.',
        status: 'Unverified'
      }
    ],
    topicResponses: {
      whereabouts:
        'I cleared coffee at eight-thirty, tended the Library fire, and sat for a game of chess with Dr. Hale at nine-thirty. We broke off just before ten o’clock. I tidied the Kitchen until ten-thirty, noticed the study light still burning at ten-forty, and forced the door with Daniel at ten-forty-five.',
      relationship:
        'Thirty-eight years is a long time to serve one roof, Detective. Yes, Mr. Blackwood gave me notice of the estate sale last week—bitter news, though a butler does not murder his employer over a cottage.',
      last_seen:
        'When I brought his crystal brandy decanter to the study at 8:45 PM. He was brusque and preoccupied with a thick blue Foundry folder on his blotter.',
      secret_probe:
        'If I stepped out into the hall briefly around nine-forty-five to tidy a mess, it was out of habit and loyalty to this family, nothing sinister.',
      others_opinion:
        'Dr. Hale seemed preoccupied during our chess match—kept glancing at his watch before excusing himself at nine-fifty-eight. Wait... come to think of it, when we forced that study door at ten-forty-five, the room felt shockingly ice-cold, almost like a cellar! Dr. Hale told me not to touch anything, then adjusted the wall thermostat himself ten minutes later.'
    },
    alibiResponses: {
      '20:15_21:15':
        'In the Kitchen and dining service area clearing dinner and polishing silver. I carried the brandy decanter to the study at 8:45 PM.',
      '21:15_22:00':
        'In the Library with Dr. Victor Hale from 9:30 to 9:58 PM. Wait—I did step into the corridor for two minutes right after the 9:42 crash when Daniel stormed up the stairs, then returned to finish our tea.',
      '22:00_22:45':
        'In the Kitchen scullery washing the dinner silver. Around ten-eighteen I thought I saw a dark coat crossing the edge of the rear conservatory garden in the rain, though I assumed it was Mrs. Blackwood or Master Daniel.'
    },
    evidenceReactions: [
      {
        evidenceId: 'ev_chess_board',
        response:
          'Just so, Detective—Dr. Hale played White, I played Black. We suspended the match at 9:58 PM when he said he was retiring early to his guest room.'
      },
      {
        evidenceId: 'ev_mop_streak',
        response:
          '(Arthur lowers his gaze, his weathered hands tightening behind his back.) Very well, sir. At 9:45 PM, after Master Daniel stormed out of the study, I spotted muddy bootprints on the parquet outside the study door. Knowing how hot-tempered the boy is, I fetched the pine mop to spare him awkward questions. I had no idea Mr. Blackwood was still alive inside.',
        revealsNewFact: 'Admits mopping Daniel’s earlier muddy tracks outside the study at 9:45 PM out of loyalty.'
      },
      {
        evidenceId: 'ev_hvac_log',
        response:
          'Ten-fifteen dropped to eleven degrees?! That explains why my breath nearly misted when we broke the door at ten-forty-five! And I saw Dr. Hale walk straight to that wall dial at ten-fifty-five saying "let’s take the chill off for Mrs. Blackwood"!'
      },
      {
        evidenceId: 'ev_tweed_coat',
        response:
          'Dr. Hale’s herringbone coat? Why, he hung it up dry at half past three! If the hem is rain-soaked with white terrace gravel... he must have gone out around the study wing after leaving our chess table!'
      }
    ],
    defaultEvidenceResponse:
      'I can only tell you what passed through my pantry and hallway, Detective. Check the study’s chill and Dr. Hale’s movements after ten o’clock.',
    contradictions: [
      {
        id: 'con_arthur_mop',
        suspectId: 'arthur',
        claimedStatementId: 'ar_st_2',
        contradictingEvidenceIds: ['ev_mop_streak'],
        contradictionTitle: 'Concealed 9:45 PM Cleaning Outside Study',
        confrontationPrompt:
          'You claimed nothing unusual happened in the hall after 9:42 PM—yet a pine-scented mop streak sits directly outside the study door, matching your Kitchen mop.',
        suspectReaction:
          'I only wiped away Master Daniel’s muddy bootprints at 9:45 PM because I saw him storming past in a rage and feared the worst! And I swear to you—when we broke into the study at 10:45 PM, the room was freezing cold until Dr. Hale turned the thermostat back up!',
        loggedNote: 'Arthur admitted mopping Daniel’s tracks at 9:45 PM and testified the study was freezing at 10:45 PM until Dr. Hale reset the thermostat.'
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
      'Measured, articulate, radiating quiet clinical authority. Uses medical certainty to steer amateurs away from deeper questions, becoming subtly icy when his integrity is pressed.',
    personalHistory:
      'Blackwood family physician for eighteen years and salaried Chief Medical Officer for Blackwood Precision Foundry, signing off on worker health compliance audits.',
    relationshipWithVictim:
      'Longtime confidant turned desperate liability. At 7:30 PM tonight, Adrian told Victor he was turning over Victor’s forged Foundry clearances to federal prosecutors at 9:00 AM tomorrow.',
    knownMotiveLead:
      'Retained Foundry medical officer facing potential exposure if regulatory audits surface.',
    openingStatement:
      'A tragic but medically straightforward event, Detective. Adrian suffered severe hypertension, had a furious row with Daniel around nine-forty-two—when the mantel clock shattered—and succumbed to acute coronary thrombosis. Arthur and I were playing chess in the Library the entire time.',
    initialStatements: [
      {
        id: 'vi_st_1',
        timeWindow: '9:30 PM – 9:58 PM',
        claim: 'Played chess with Arthur Collins in the Library when the fatal 9:42 PM study disturbance occurred.',
        status: 'Corroborated'
      },
      {
        id: 'vi_st_2',
        timeWindow: '10:00 PM – 10:44 PM',
        claim: 'Retired straight to the Guest Bedroom at 10:00 PM, never left his room, and never stepped outdoors after arriving at 3:30 PM.',
        status: 'Unverified'
      },
      {
        id: 'vi_st_3',
        timeWindow: '4:00 PM & 10:48 PM',
        claim: 'Maintains Adrian died naturally of coronary thrombosis around 9:42 PM and that only a 4:00 PM blood draw occurred today.',
        status: 'Unverified'
      }
    ],
    topicResponses: {
      whereabouts:
        'I arrived at half past three, took Adrian’s routine afternoon blood sample at four, dined cordially with the family, and played chess with Arthur in the Library from nine-thirty until nearly ten. I went directly upstairs to bed at ten o’clock until Arthur knocked at ten-forty-four.',
      relationship:
        'Eighteen years as family physician and corporate medical consultant. Adrian could be abrasive, certainly, but we shared complete professional trust. Tonight at dinner we discussed nothing more urgent than his blood pressure.',
      last_seen:
        'Alive and well at the end of dinner around eight-fifteen. When Arthur and I broke into the study at ten-forty-five, rigor had barely begun and his core cooling suggested death roughly an hour prior—consistent with the 9:42 PM clock.',
      secret_probe:
        'As a physician, I keep confidential clinical notes. Suggesting I would violate medical ethics over routine industrial health screenings is both reckless and defamatory.',
      others_opinion:
        'Daniel was shouting threats at nine-forty and broke the clock himself—need I say more? Eleanor has been on sedatives for months. It takes no great imagination to see who pushed Adrian’s heart past its limit.'
    },
    alibiResponses: {
      '20:15_21:15':
        'Relaxing with brandy in the Library after dinner, reading a cardiology journal before Arthur joined me.',
      '21:15_22:00':
        'Face-to-face across a chess board with Arthur Collins in the Library. We heard the 9:42 PM crash together—an airtight witness, I believe.',
      '22:00_22:45':
        'Asleep—or resting quietly—in the Guest Bedroom from ten o’clock until Arthur rapped on my door at ten-forty-four. My coat never left the hall rack, and I never set foot outside.'
    },
    evidenceReactions: [
      {
        evidenceId: 'ev_safe_log',
        response:
          '(A flicker crosses his eyes before his composure snaps back.) Ten-oh-one PM? Perhaps his electronic clock drifted—or someone else knew his PIN and opened it after Daniel left.'
      },
      {
        evidenceId: 'ev_hale_note',
        response:
          '(His jaw clenches.) Private legal brainstorming is not a crime, Detective. Yes, Adrian and I disagreed sharply at 7:30 PM about how to respond to Foundry regulators—that hardly proves I wished him dead.'
      },
      {
        evidenceId: 'ev_tweed_coat',
        response:
          'Rain on my coat? The hall rack sits near a draughty conservatory door, or perhaps a servant brushed past it in the damp.'
      },
      {
        evidenceId: 'ev_coroner_autopsy',
        response:
          '(He stiffens visibly.) Hypoxic respiratory arrest? On-scene visual exams without an ECG are always preliminary, Detective. As for a second puncture in his antecubital vein—sometimes a patient’s vein rolls and requires a second stick during a 4:00 PM draw!'
      },
      {
        evidenceId: 'ev_needle_comparison',
        response:
          'A 30-gauge wrapper in my guest bathroom? I carry fine insulin-gauge needles for diabetic patients and local anesthetic work. You are building smoke out of routine supplies.'
      },
      {
        evidenceId: 'ev_toxicology_paralytic',
        response:
          '(Victor’s calm fractures—his knuckles whiten against the table.) Succinylcholine?! That is absurd—hundreds of clinics stock emergency intubation vials! Anyone could have walked past my unlocked bag—',
        breaksAlibi: true
      },
      {
        evidenceId: 'ev_shoe_print_match',
        response:
          'My Oxford tread beneath his study window?! I... I stepped outside earlier in the afternoon to smoke a cigarette! You cannot prove I was at that window after ten o’clock!',
        breaksAlibi: true
      }
    ],
    defaultEvidenceResponse:
      'An interesting detail, Detective, though hardly relevant to a straightforward cardiac event witnessed from down the hall at nine-forty-two.',
    contradictions: [
      {
        id: 'con_victor_window_outdoors',
        suspectId: 'victor',
        claimedStatementId: 'vi_st_2',
        contradictingEvidenceIds: ['ev_tweed_coat', 'ev_shoe_print_match', 'ev_sash_window'],
        contradictionTitle: 'Refuted 10:00–10:44 PM Bedroom Alibi (Terrace & Sash Window)',
        confrontationPrompt:
          'You swore you went straight to bed at 10:00 PM and never stepped outdoors—yet your tweed coat hem is soaked with limestone terrace grit, your size 10.5 Oxford heel-nick matches fresh prints under the self-latching study window, and the Guest Room router went dead after 9:59 PM!',
        suspectReaction:
          '(Hale’s clinical mask shatters for a full three seconds before he forces a cold breath.) Watch your tone, Detective. Stepping outside for air—even glancing at his window—does not put a weapon in my hand inside a locked room!',
        loggedNote: 'CONFRONTED: Physical coat gravel and forensic Oxford tread match place Dr. Hale directly outside the study’s self-latching sash window in the rain.'
      },
      {
        id: 'con_victor_medical_lie',
        suspectId: 'victor',
        claimedStatementId: 'vi_st_3',
        contradictingEvidenceIds: ['ev_coroner_autopsy', 'ev_hvac_log', 'ev_toxicology_paralytic'],
        contradictionTitle: 'Falsified Coronary Cause, Chilled Thermostat & Succinylcholine',
        confrontationPrompt:
          'You declared a natural 9:42 PM heart attack—yet the Coroner found clean arteries and TWO punctures in the arm bruise, mass-spec matched succinylcholine from the Garden ampoule to that fresh puncture, and the HVAC log shows someone dropped the room to 11°C at 10:15 PM right before you reset it!',
        suspectReaction:
          '(Dr. Hale sits rigidly silent, refusing to meet your eyes.) I will speak only through counsel from this point forward, Detective.',
        loggedNote: 'CONFRONTED: Forensic autopsy, HVAC tampering, 30G needle gauge, and succinylcholine mass-spec completely refute Hale’s medical cover story.'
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
