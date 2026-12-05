import { MissionData } from '../types/adventure';

export const RIO_NEWYORK_MISSIONS: MissionData[] = [
  /* ===================== RIO DE JANEIRO (3 MISSIONS) ===================== */
  {
    id: 'rio-1',
    cityId: 'rio',
    title: 'The Carnival Countdown',
    subtitle: 'Organizing a colourful tropical Christmas countdown celebration',
    locationSetting: 'Lagoa Floating Christmas Tree Esplanade, Rio de Janeiro',
    storyBriefing:
      'Warm evening breezes sweep across Rodrigo de Freitas Lagoon where hundreds of families are gathering for Rio’s glowing floating Christmas tree countdown—but the main stage schedule and colour-themed lanterns just got mixed up!',
    communicativeGoal:
      'Discuss celebration timings, assign stage & decoration duties, handle a sudden tropical rain threat, and coordinate a vibrant countdown.',
    roleA: {
      characterName: 'Mateus Silva',
      roleTitle: { ts: 'Student (Festival Coordinator)', pair: 'Student A (Festival Coordinator)' },
      appearance: { skinTone: '#C68B59', hairColor: '#1E1B18', outfitColor: '#059669', accentColor: '#FBBF24', accessory: 'sunhat' },
      situation: 'You are organizing the lakeside Christmas countdown show in warm December weather and need the lanterns, sound check, and host speech ready by 8:00 PM.',
      personalGoal: 'Agree on an exciting countdown timeline with music, colourful lights, and a clear family-friendly signal at midnight/8 PM.',
      knows: [
        'Three hundred solar fairy lanterns are stored by the east pier.',
        'The children’s percussion group is warmed up and ready to play for 10 minutes.',
        'A warm summer breeze is blowing off the ocean toward the stage.',
      ],
      mustDiscover: [
        'Which colour theme (gold & emerald vs. rainbow Carnival) your partner prefers for the tree lighting.',
        'Whether the outdoor speakers are waterproof in case a brief shower passes.',
        'What special countdown cheer or Brazilian treat will open the final minute.',
      ],
      secretObjective: 'Convince your partner to include a 30-second joyful samba-jingle clap along with the lights countdown.',
      possibleDifficulty: 'Two rival neighbourhoods want different songs right before the tree turns on.',
      roleVocabulary: ['countdown', 'lantern', 'floating tree', 'lagoon', 'schedule', 'celebration'],
    },
    roleB: {
      characterName: 'Beatriz Costa',
      roleTitle: { ts: 'Teacher (Stage & Sound Producer)', pair: 'Student B (Stage & Sound Producer)' },
      appearance: { skinTone: '#D99B72', hairColor: '#2B1B17', outfitColor: '#F43F5E', accentColor: '#10B981', accessory: 'headphones' },
      situation: 'You manage the lakeside sound booth, lighting cues, and guest performers along the Lagoa promenade.',
      personalGoal: 'Keep the equipment safe from tropical humidity while ensuring the crowd enjoys an unforgettable colourful Christmas countdown.',
      knows: [
        'Two speakers near the water lack rain covers right now.',
        'Gold & emerald lights look brightest against the dark lagoon reflections.',
        'Fresh chilled passionfruit juice and panettone slices arrived for volunteers.',
      ],
      mustDiscover: [
        'How early the children’s percussion group actually needs to take the stage.',
        'Where the 300 solar lanterns are placed and who carries them.',
        'How your partner plans to settle the neighbourhood song choice.',
      ],
      secretObjective: 'Make sure the uncovered speakers are moved under the palm canopy before 7:45 PM without cutting the volume too low.',
      possibleDifficulty: 'Dark clouds are gathering over Corcovado mountain, hinting at a 10-minute tropical shower.',
      roleVocabulary: ['canopy', 'waterproof', 'spotlight', 'reflection', 'microphone', 'cue'],
    },
    rounds: [
      {
        roundNumber: 1,
        title: 'Start the Conversation',
        objective: 'Greet warmly in Rio, introduce the Lagoa countdown event, and share what needs organizing.',
        byLevel: {
          A1: {
            instruction: 'Use these complete sentence models to begin planning the Christmas countdown.',
            ukrainianHint: 'Підказка: Привітайтеся і скажіть, що потрібно підготувати святковий відлік біля великої ялинки.',
            promptsA: [
              'Hello! Merry Christmas in Rio!',
              'We need to plan the Christmas countdown tonight.',
              'The big tree on the water turns on at eight.',
              'Can you help me check the lights and music?',
            ],
            promptsB: [
              'Happy holidays! Yes, I am at the stage!',
              'What time do the children play music?',
              'I am checking the lights right now.',
              'Where are the yellow and green lanterns?',
            ],
            tip: 'Speak cheerfully—Christmas in Rio is warm, musical, and bright!',
          },
          A2: {
            instruction: 'Use the sentence starters to open the countdown coordination.',
            promptsA: [
              'Hey! Let’s check our plan for the...',
              'The lanterns are ready by the pier, and I need to know...',
              'Are we all set for the eight o’clock...?',
              'What do you think we should check first?',
            ],
            promptsB: [
              'Great to see you! Before we start, I want to check...',
              'The stage looks bright, although I’m a little worried about...',
              'Which song should we play right before...?',
              'Let’s compare our timing so nobody...',
            ],
            tip: 'Keep the tone friendly and collaborative.',
          },
          B1: {
            instruction: 'Open the dialogue independently using these communicative prompts.',
            promptsA: [
              'Greet the stage producer and outline your 8:00 PM Lagoa countdown timeline.',
              'Ask about sound readiness and colour themes.',
            ],
            promptsB: [
              'Welcome the coordinator, raise the speaker/weather check early, and ask about the performers.',
            ],
            tip: 'Establish urgency without losing the festive tropical energy.',
          },
          B2: {
            instruction: 'Set a lively, solutions-focused production register for a major waterfront Christmas event.',
            promptsA: [
              'Open crisply with an overview of lantern placement and youth percussion cues, and invite a real-time technical status report.',
            ],
            promptsB: [
              'Deliver a concise stage readiness update highlighting humidity risks near the lagoon and probe for colour/song alignment.',
            ],
            tip: 'Use natural event-production expressions like "Where do we stand on..."',
          },
        },
      },
      {
        roundNumber: 2,
        title: 'Discover the Details',
        objective: 'Exchange details about light colours, waterproof speakers, and song choices.',
        byLevel: {
          A1: {
            instruction: 'Ask and answer clear questions about colours, timing, and weather.',
            ukrainianHint: 'Підказка: Запитайте про кольори ліхтариків, музику і чи готові колонки до дощу.',
            promptsA: [
              'What colour lights look best on the lake?',
              'Are the music speakers safe if it rains?',
              'When do the children play drums?',
              'Can we eat cake after the countdown?',
            ],
            promptsB: [
              'Gold and green lights look amazing on the water!',
              'Two speakers need a roof from the rain.',
              'The children can play for ten minutes.',
              'Yes! We have fruit juice and Christmas cake.',
            ],
            tip: 'Ask one short question at a time and listen carefully.',
          },
          A2: {
            instruction: 'Use the starters to compare details and spot any hidden issues.',
            promptsA: [
              'Which colour theme do you prefer—gold and green or...?',
              'How long will it take to move the...?',
              'Could you explain why the speakers need...?',
              'What happens if two groups want different...?',
            ],
            promptsB: [
              'I recommend gold and emerald because...',
              'The weather forecast shows clouds near...',
              'If we put the speakers under the palm trees...',
              'Could you tell me where the solar lanterns...?',
            ],
            tip: 'Check both equipment safety and crowd atmosphere.',
          },
          B1: {
            instruction: 'Ask three follow-up questions and clarify one timing or technical misunderstanding.',
            promptsA: [
              'Compare lighting colour impacts on the lagoon water.',
              'Clarify whether the 7:45 PM speaker move delays the percussion group.',
              'Ask how to handle the rival song requests fairly.',
            ],
            promptsB: [
              'Explain the lighting contrast and speaker cover gap.',
              'Clarify the solar lantern setup time and check on crowd refreshments.',
            ],
            tip: 'Paraphrase times aloud ("So 7:45 under the palms, then 7:55 drums?").',
          },
          B2: {
            instruction: 'Probe logistics, clarify atmospheric factors, and uncover hidden preferences smoothly.',
            promptsA: [
              'Examine technical constraints around the water’s edge, clarify the acoustic angle under the canopy, and test receptiveness to an interactive crowd rhythm.',
            ],
            promptsB: [
              'Balance aesthetic lighting reflection with rain-shielding physics, and verify how volunteer catering and rival music cues integrate seamlessly.',
            ],
            tip: 'Keep technical trade-offs crisp and visual.',
          },
        },
      },
      {
        roundNumber: 3,
        title: 'Negotiate and Solve the Problem',
        objective: 'Solve the rain-cloud warning, speaker shelter, rival songs, and samba-jingle objective.',
        byLevel: {
          A1: {
            instruction: 'Pick easy solutions together to keep the countdown joyful and safe.',
            ukrainianHint: 'Підказка: Домовтеся сховати колонки під пальмами і додати коротку самба-пісню.',
            promptsA: [
              'Let’s move the speakers under the big tree!',
              'How about gold and green lights plus rainbow stars?',
              'I really want a fun samba clap song at the end!',
              'Let’s play both short songs before eight!',
            ],
            promptsB: [
              'Good idea! Put the speakers under the canopy now.',
              'That sounds fair for both streets.',
              'We can clap together for thirty seconds!',
              'OK, just keep the sound safe and dry.',
            ],
            tip: 'Use "Let’s..." and "Good idea!" to agree kindly.',
          },
          A2: {
            instruction: 'Use negotiation starters to balance rain safety with a lively samba countdown.',
            promptsA: [
              'Why don’t we blend both songs into a...',
              'I think we should add a 30-second samba clap because...',
              'How about placing the lanterns in two...',
              'I prefer moving the speakers now rather than...',
            ],
            promptsB: [
              'If we shelter the speakers by 7:45, then...',
              'That makes sense, as long as the cables...',
              'What if we let the children lead the...',
              'Let’s choose gold and emerald first, and then...',
            ],
            tip: 'Connect safety decisions to crowd excitement.',
          },
          B1: {
            instruction: 'Present a practical compromise, defend your reasoning, and fulfill both secret goals.',
            promptsA: [
              'Propose a medley solving the rival-song dispute.',
              'Persuade the producer to run a 30-second crowd samba-jingle clap right at the final countdown.',
            ],
            promptsB: [
              'Insist on relocating uncovered speakers beneath the palm canopy before 7:45 PM without dropping acoustic reach.',
              'Balance lighting aesthetics with quick waterproof setup.',
            ],
            tip: 'Combine both partners’ priorities into one win-win stage cue sheet.',
          },
          B2: {
            instruction: 'Reconcile artistic flair, rival community tastes, and rain-proofing constraints decisively.',
            promptsA: [
              'Mediate the neighbourhood music deadlock creatively while securing buy-in for an infectious 30-second rhythmic countdown finale.',
            ],
            promptsB: [
              'Refuse compromises that expose live audio to squalls, engineering an acoustically smart canopy placement by 7:45 PM.',
            ],
            tip: 'Frame concessions as ways to elevate the audience experience.',
          },
        },
      },
      {
        roundNumber: 4,
        title: 'Reach an Agreement',
        objective: 'Lock in the Rio countdown run-of-show, assign final jobs, and celebrate.',
        byLevel: {
          A1: {
            instruction: 'Finish your celebration plan with big smiles.',
            ukrainianHint: 'Підказка: Підтвердіть фінальний план і побажайте веселого Різдва!',
            promptsA: [
              'Great! Speakers under the tree, lanterns on the water!',
              'Then we count ten, nine, eight—and clap samba!',
              'Thank you! Merry Christmas!',
            ],
            promptsB: [
              'Everything is ready for eight o’clock!',
              'Let’s enjoy juice and cake after the lights turn on.',
              'Feliz Natal and Merry Christmas!',
            ],
            tip: 'Name the lights, speakers, and countdown claps in your summary.',
          },
          A2: {
            instruction: 'Summarize the final countdown cues clearly.',
            promptsA: [
              'So, by 7:45 we are going to shelter the...',
              'Then the gold and green lights plus our samba clap will...',
              'Thanks for helping make Lagoa sparkle tonight!',
            ],
            promptsB: [
              'All set! Audio stays dry under the canopy, and...',
              'I think this compromise makes every neighbourhood...',
              'Have a wonderful tropical Christmas celebration!',
            ],
            tip: 'Confirm exact cue times cleanly.',
          },
          B1: {
            instruction: 'Summarize the run-of-show, next immediate step, and why the setup works.',
            promptsA: [
              'Recap speaker relocation, solar lantern cue, music medley, and the 30-second countdown clap.',
            ],
            promptsB: [
              'Confirm technical readiness, rain-proofing backup, and post-countdown hospitality for volunteers.',
            ],
            tip: 'Keep the close crisp and celebratory.',
          },
          B2: {
            instruction: 'Conclude with a tight stage-manager sign-off, naming one live weather contingency.',
            promptsA: [
              'Deliver a final run-of-show recap linking lighting, percussion, and crowd clap cues cleanly.',
            ],
            promptsB: [
              'Confirm canopy acoustics, note a quick pause signal if squalls intensify, and close warmly.',
            ],
            tip: 'End with confident showrunner energy.',
          },
        },
      },
    ],
    plotTwists: [
      {
        id: 'rio1-tw1',
        title: 'Brief Tropical Downpour',
        eventText: 'Warm summer raindrops suddenly start tapping the canopy at 7:50 PM—just 10 minutes before countdown!',
        taskA: 'Keep the crowd smiling by turning the quick rain into a cheerful clapped countdown game under umbrellas.',
        taskB: 'Verify plastic speaker wraps and confirm whether electric floating tree lights stay safely lit.',
      },
      {
        id: 'rio1-tw2',
        title: '20 Missing Lantern Batteries',
        eventText: 'A volunteer calls out that 20 electric hand-lanterns near the kids’ row ran flat!',
        taskA: 'Redistribute working solar lanterns evenly so every group holds glowing light.',
        taskB: 'Redirect two warm stage spotlights gently onto the children’s section so nobody feels left in the dark.',
      },
      {
        id: 'rio1-tw3',
        title: 'Surprise Celebrity Drummer',
        eventText: 'A famous Rio samba percussionist strolls up and offers to play a spontaneous 1-minute intro!',
        taskA: 'Fit the guest drummer smoothly into the final minute before the tree switches on.',
        taskB: 'Check spare microphone/amp channels quickly without unbalancing the youth percussion levels.',
      },
    ],
    vocabByLevel: {
      A1: {
        essentialWords: ['countdown', 'lights', 'tree', 'water', 'music', 'green', 'gold', 'clap'],
        usefulExpressions: ['Good idea!', 'Let’s start!', 'Ready at eight!'],
        travelPhrases: ['By the water', 'Under the tree', 'Over there'],
        topicVocab: ['lantern', 'samba', 'warm night'],
        challengeExpressions: ['Ten, nine, eight—go!'],
      },
      A2: {
        essentialWords: ['festival', 'lagoon', 'speaker', 'canopy', 'reflection', 'crowd', 'umbrella', 'juice'],
        usefulExpressions: ['Why don’t we blend...', 'As long as...', 'I’m worried about the clouds'],
        travelPhrases: ['Along the promenade', 'East pier', 'Right on time'],
        topicVocab: ['percussion', 'floating tree', 'panettone'],
        challengeExpressions: ['That makes everyone happy', 'Just before countdown'],
      },
      B1: {
        essentialWords: ['coordinator', 'waterproof', 'medley', 'humidity', 'spotlight', 'relocate', 'rhythm', 'compromise'],
        usefulExpressions: ['How can we settle...', 'Let’s combine both...', 'Provided it stays dry...'],
        travelPhrases: ['Waterfront esplanade', 'Shelter beneath the palms', 'Crowd capacity'],
        topicVocab: ['tropical shower', 'acoustic reach', 'festive sparkle'],
        challengeExpressions: ['A win-win cue sheet', 'Keep the momentum alive'],
      },
      B2: {
        essentialWords: ['logistics', 'contingency', 'squall', 'synchronize', 'resilience', 'ambiance', 'deadlock', 'infectious'],
        usefulExpressions: ['Assuming squalls stay light...', 'Where do we stand on...?', 'For maximum impact...'],
        travelPhrases: ['Lagoon reflection sightlines', 'Perimeter canopy cover', 'Stage turnaround'],
        topicVocab: ['waterfront production', 'percussive finale', 'solar illumination'],
        challengeExpressions: ['Refuse to compromise on safety', 'Turn weather into theatre'],
      },
    },
    grammarMission: {
      primaryTarget: 'Future Time Clauses (when / before / as soon as + Present Simple)',
      secondaryTarget: 'First Conditional (If it rains, we will...)',
      explanation: 'When organizing live events and weather plans, English uses Present Simple after "when", "before", and "if" even for future actions.',
      structures: [
        'Before the countdown starts at 8:00, we will ...',
        'As soon as the lights turn on, the crowd ...',
        'If tropical rain arrives, we should / will ...',
      ],
      examples: [
        'Before the music starts, we will move both speakers under the palm canopy.',
        'If dark clouds bring rain, we can protect the microphones with waterproof covers.',
        'As soon as everyone finishes counting down, the samba drummers will play!',
      ],
      speakingTask: 'Use at least two future time clauses (before / when / as soon as) and one first-conditional plan.',
    },
    followUpQuestions: [
      { id: 'rio1-q1', type: 'Personal Experience', byLevel: { A1: 'Do you like big countdown parties?', A2: 'Have you ever counted down to midnight at a concert or square?', B1: 'What makes a public countdown event exciting rather than stressful?', B2: 'What distinguishes a memorable community celebration from an overly chaotic crowd event?' } },
      { id: 'rio1-q2', type: 'Preferences', byLevel: { A1: 'Do you like hot Christmas weather or snowy winter?', A2: 'Would you prefer celebrating December outdoors in warm weather or inside by a fire?', B1: 'Do you prefer live drums and dancing or quiet choir music during Christmas?', B2: 'How does climate shape your ideal balance between tranquil tradition and energetic public festivity?' } },
      { id: 'rio1-q3', type: 'Reasons', byLevel: { A1: 'Why do people clap at countdowns?', A2: 'Why is music important at a city tree lighting?', B1: 'Why do organizers always need a weather backup plan for outdoor festivals?', B2: 'Why do visual symbols like giant lit trees unite huge urban crowds so effectively?' } },
      { id: 'rio1-q4', type: 'Comparisons', byLevel: { A1: 'How is Rio different from Lapland at Christmas?', A2: 'Compare Christmas decorations in Rio with Christmas in London.', B1: 'Compare summer holiday celebrations in the Southern Hemisphere with snowy Northern winters.', B2: 'Contrast the cultural rhythms of a tropical lakeside celebration with a historic European market.' } },
      { id: 'rio1-q5', type: 'Hypothetical', byLevel: { A1: 'What do you do if the rain starts during a party?', A2: 'What would you do if the music stopped 1 minute before lights-on?', B1: 'If a main speaker failed right before midnight, how would you keep the crowd engaged?', B2: 'Suppose a sudden storm forced you to condense a 30-minute stage show into 5 minutes—what stays?' } },
      { id: 'rio1-q6', type: 'Opinions', byLevel: { A1: 'Are solar lights good for parks?', A2: 'Do you think solar-powered lights are better for big city festivals?', B1: 'Should cities try to make holiday countdowns more eco-friendly?', B2: 'To what extent can large public light spectacles justify their energy use through solar tech and tourism?' } },
      { id: 'rio1-q7', type: 'Recommendations', byLevel: { A1: 'What drink is good on a warm evening?', A2: 'What should visitors bring to an outdoor evening festival in Rio?', B1: 'What tips would you give someone planning their first neighbourhood street party?', B2: 'What single logistical safeguard matters most when coordinating volunteer performers outdoors?' } },
      { id: 'rio1-q8', type: 'Future Plans', byLevel: { A1: 'What song do you want at your next party?', A2: 'How would you decorate a Christmas tree in your own town?', B1: 'If you hosted a warm-weather winter party for friends, what activities would you organize?', B2: 'How would you design a carbon-light, inclusive year-end festival for your local waterfront or square?' } },
    ],
    finalChallenge: {
      title: 'Live Lagoa Countdown Mic Check',
      objective: 'Deliver a 45–90 second live announcer & organizer pitch launching Rio’s floating Christmas tree countdown.',
      requiredVocabNote: 'Use at least 4 celebration/weather terms (countdown, lantern, canopy, reflection, rhythm).',
      requiredGrammar: 'At least 2 time/conditional clauses (Before..., As soon as..., If...).',
      minIdeas: 3,
      suggestedTime: '45–60 seconds',
      byLevel: {
        A1: 'Say 4–5 lively sentences explaining the time, lights, music, and rain safety plan.',
        A2: 'Give a 45-second announcement welcoming families, naming the tree colours, and explaining the samba clap.',
        B1: 'Present a 1-minute stage cue briefing covering rain-proofing, colour lights, rival-song compromise, and countdown beat.',
        B2: 'Deliver an energetic, polished 90-second festival broadcast covering technical safeguards, community inclusivity, and the big countdown climax.',
      },
    },
    teacherGuide: {
      lessonObjective: 'Coordinate event timelines, negotiate competing music requests, and build weather contingencies using time clauses.',
      targetVocabulary: 'Celebration staging, colours, weather safety, music cues, Southern Hemisphere Christmas.',
      grammarFocus: 'Future time clauses (before/when/as soon as + Present Simple) & First Conditional.',
      expectedOutcome: 'Students protect speakers before 7:45 PM, resolve song choices, integrate the 30-second samba clap, and run a smooth countdown.',
      suggestedTiming: '2m Prep · 5m 4-Round Roleplay · 2m Twist · 2m Final Pitch',
      commonMistakes: ['Using "will" inside if/when clauses ("When it will rain...")', 'Confusing "lantern" and "lamp"', 'Omitting future forms in main clauses'],
      extensionActivity: 'Have students write and perform the actual 10-second live multilingual countdown chant for the crowd.',
      easierAdaptation: 'Write the 3 time markers (7:45, 7:50, 8:00) on a shared notepad for A1/A2 learners to anchor their sentences.',
      challengingAdaptation: 'Require B2 learners to negotiate crowd capacity limits without turning families away.',
      assessmentFocus: 'Accuracy of time clauses, cooperative problem solving, and vivid event communication.',
    },
  },
  {
    id: 'rio-2',
    cityId: 'rio',
    title: 'The Beach Day Dilemma',
    subtitle: 'Balancing beach fun, shade, and Christmas snacks on a sunny day',
    locationSetting: 'Ipanema Beach Umbrella Stand & Fruit Kiosk, Rio de Janeiro',
    storyBriefing:
      'Christmas morning in Rio is a blazing 32°C! You and your travel partner want a relaxing festive afternoon on Ipanema Beach, but only one shaded cabana remains and two very different picnic menus are competing for cooler space.',
    communicativeGoal:
      'Compare hot-weather health needs, budget food & shade sharing, negotiate beach activities, and agree on a balanced Christmas picnic plan.',
    roleA: {
      characterName: 'Lucas Rocha',
      roleTitle: { ts: 'Student (Sunny Beach Planner)', pair: 'Student A (Sunny Beach Planner)' },
      appearance: { skinTone: '#D4956A', hairColor: '#3B281E', outfitColor: '#F59E0B', accentColor: '#0EA5E9', accessory: 'sunhat' },
      situation: 'You brought a beach volleyball, extra cold water bottles, and love classic Christmas chocolate panettone—even when it is 32°C outside!',
      personalGoal: 'Keep energy high with a friendly beach volleyball match, save money on umbrella rental, and save cooler room for snacks.',
      knows: [
        'It is 32°C right now, and sand gets burning hot between 1:00 PM and 3:00 PM.',
        'You forgot sunscreen in your hotel bag!',
        'The cooler holds either 6 cold coconuts OR chocolate cake + 3 water bottles.',
      ],
      mustDiscover: [
        'How much the shaded umbrella costs to rent for 3 hours.',
        'Whether your partner prefers swimming, resting, or snacking first.',
        'What sun protection or chilled snacks your partner brought.',
      ],
      secretObjective: 'Borrow high-SPF sunscreen politely without admitting straight away that you forgot yours, and fit at least one slice of chocolate panettone in the cooler so it doesn’t melt!',
      possibleDifficulty: 'A sudden gust of wind keeps blowing loose napkins and paper cups off the small table.',
      roleVocabulary: ['sunscreen', 'shade', 'cooler', 'dehydrated', 'volleyball', 'melt'],
    },
    roleB: {
      characterName: 'Camila Mendes',
      roleTitle: { ts: 'Teacher (Wellness & Kiosk Host)', pair: 'Student B (Wellness & Kiosk Host)' },
      appearance: { skinTone: '#E8B896', hairColor: '#1F1B24', outfitColor: '#0D9488', accentColor: '#F43F5E', accessory: 'glasses' },
      situation: 'You know Rio’s December sun is intense and have extra SPF 50 sunscreen, fresh chilled coconuts, and a voucher for one shared shade umbrella.',
      personalGoal: 'Protect everyone from sunburn, choose refreshing fruit-based holiday snacks, and delay intense sports until the cool late-afternoon breeze.',
      knows: [
        'Sunburn happens fast between noon and 3:00 PM.',
        'Umbrella rental is free for 2 hours if you buy two fresh açai or coconut bowls, or 40 reais for 4 hours.',
        'Chocolate melts into soup in 15 minutes outside a cooler.',
      ],
      mustDiscover: [
        'Whether your partner actually brought sunscreen and enough water.',
        'Why they insist on squeezing chocolate cake into the tiny cooler.',
        'What time they want to play volleyball.',
      ],
      secretObjective: 'Convince your partner to postpone volleyball until 4:00 PM and share the umbrella-plus-fruit deal instead of paying full rental price.',
      possibleDifficulty: 'Only one shaded spot near the palm trees is left before a large tour group arrives.',
      roleVocabulary: ['sunburn', 'umbrella', 'refreshing', 'coconut', 'postpone', 'breeze'],
    },
    rounds: [
      {
        roundNumber: 1,
        title: 'Start the Conversation',
        objective: 'Greet in sunny Ipanema, remark on the hot Christmas sun, and start planning shade and snacks.',
        byLevel: {
          A1: {
            instruction: 'Use these complete sentences to start your sunny beach plan.',
            ukrainianHint: 'Підказка: Привітайтеся на пляжі, скажіть що сьогодні дуже спекотно і треба знайти тінь.',
            promptsA: [
              'Merry Christmas! Wow, it is very hot today!',
              'Let’s find an umbrella and some shade.',
              'I brought a volleyball and Christmas cake.',
              'Are you hungry or thirsty?',
            ],
            promptsB: [
              'Merry Christmas! Yes, it is thirty-two degrees!',
              'There is one good umbrella spot over there.',
              'Wait—do you have sunscreen for the sun?',
              'Let’s sit in the shade and plan first.',
            ],
            tip: 'React naturally to the sunny heat!',
          },
          A2: {
            instruction: 'Use these sentence starters to begin organizing the beach afternoon.',
            promptsA: [
              'Happy holidays! The sun is so strong today, so maybe we should...',
              'I brought a volleyball and some panettone, though I’m not sure...',
              'How much does that shaded spot cost if...?',
              'Do you want to play first or eat...?',
            ],
            promptsB: [
              'It really is blazing hot! Before we run onto the sand, let’s check...',
              'I know a smart deal on that last umbrella near...',
              'By the way, did you remember to pack...?',
              'I think we should think about cooler space for...',
            ],
            tip: 'Sound relaxed yet practical about the heat.',
          },
          B1: {
            instruction: 'Launch the conversation using these situation prompts.',
            promptsA: [
              'Greet your partner at Ipanema and pitch your beach volleyball + panettone plan.',
              'Ask about the remaining shade spot.',
            ],
            promptsB: [
              'Highlight the strong 32°C afternoon sun, mention the one umbrella spot, and ask about sun protection and drinks.',
            ],
            tip: 'Hint at cooler constraints right away.',
          },
          B2: {
            instruction: 'Open with easy-going Brazilian beach warmth while subtly steering into practical trade-offs.',
            promptsA: [
              'Contrast snowy Christmas postcards with 32°C Ipanema sunshine, and propose diving straight into volleyball and festive treats.',
            ],
            promptsB: [
              'Playfully challenge midday sun optimism, flag the scarce cabana spot, and probe for sunscreen and hydration gaps.',
            ],
            tip: 'Use natural conversational contrast ("Forget snow—we’re dealing with...").',
          },
        },
      },
      {
        roundNumber: 2,
        title: 'Discover the Details',
        objective: 'Check umbrella pricing, cooler capacity, midday sun risk, and missing sunscreen.',
        byLevel: {
          A1: {
            instruction: 'Ask short clear questions about price, food, and sunscreen.',
            ukrainianHint: 'Підказка: Запитайте про ціну парасольки, місце в холодильнику і сонцезахисний крем.',
            promptsA: [
              'How much is the big umbrella?',
              'Can we put my chocolate cake in the cold bag?',
              'Um... can I borrow some sunscreen, please?',
              'When is it cooler to play volleyball?',
            ],
            promptsB: [
              'It is free for two hours if we buy two coconuts!',
              'The cold bag is small—chocolate melts fast outside!',
              'Yes, I have SPF 50! Put some on right now.',
              'Four o’clock is much better than one o’clock.',
            ],
            tip: 'Keep questions simple and polite when asking to borrow sunscreen!',
          },
          A2: {
            instruction: 'Exchange practical details about the kiosk deal, cooler limits, and heat.',
            promptsA: [
              'Is it cheaper to rent the umbrella for 4 hours or...?',
              'Wait—is there room for both coconuts and my cake if...?',
              'To be honest, I accidentally left my sunscreen at...',
              'Why is playing volleyball at 1:30 a bad idea?',
            ],
            promptsB: [
              'If we order two chilled coconut or açai bowls, we get...',
              'If chocolate sits in 32°C sand, it will...',
              'No problem, you can use mine—just promise you won’t...',
              'Between noon and three, the sand gets too hot and...',
            ],
            tip: 'Admit the missing sunscreen smoothly when the moment fits.',
          },
          B1: {
            instruction: 'Ask 3 targeted questions and clarify the cooler vs. umbrella cost detail.',
            promptsA: [
              'Check the kiosk umbrella voucher rule vs. 4-hour fee.',
              'Explore how to keep panettone cool without giving up cold water.',
              'Tactfully ask for a splash of sunscreen.',
            ],
            promptsB: [
              'Explain the snack-bundle rental discount clearly.',
              'Clarify why midday volleyball risks dehydration and heat exhaustion.',
            ],
            tip: 'Check real numbers (hours, reais, bottle count).',
          },
          B2: {
            instruction: 'Audit health constraints, cooler space economics, and umbrella deal math seamlessly.',
            promptsA: [
              'Weigh cost-efficiency of kiosk combos against pure rental, fess up tactfully to missing SPF, and defend saving cooler space for chocolate cake.',
            ],
            promptsB: [
              'Lay out midday UV risks persuasively, detail the food-for-shade discount, and press on realistic cooler capacity.',
            ],
            tip: 'Blend humor with sharp cost-benefit reasoning.',
          },
        },
      },
      {
        roundNumber: 3,
        title: 'Negotiate and Solve the Problem',
        objective: 'Compromise on snack packing, activity timing, shade costs, and wind gusts.',
        byLevel: {
          A1: {
            instruction: 'Use friendly phrases to compromise on games, food, and shade.',
            ukrainianHint: 'Підказка: Домовтеся поїсти зараз у тіні, сховати частину торта, а в волейбол пограти о 4 годині.',
            promptsA: [
              'OK, let’s eat cake first so it doesn’t melt!',
              'Let’s buy two cold coconuts and get the free umbrella!',
              'Then we can play volleyball at four o’clock!',
              'I will use your sunscreen too—thank you!',
            ],
            promptsB: [
              'Yes! Two coconuts, shared cake, and free shade!',
              'At four o’clock the wind is lovely for volleyball.',
              'Hold the napkins so the wind doesn’t blow them away!',
              'That is a very smart plan!',
            ],
            tip: 'Notice how eating panettone first solves the cooler problem!',
          },
          A2: {
            instruction: 'Use compromise phrases to split the cooler, schedule, and shade deal.',
            promptsA: [
              'What if we eat half the panettone now and chill the rest with...?',
              'I agree to wait until 4:00 for volleyball as long as...',
              'How about splitting the coconut-and-umbrella deal?',
              'Let’s put heavy water bottles on the napkins so...',
            ],
            promptsB: [
              'Smart thinking—eating a slice early saves cooler space for...',
              'I’ll happily share my SPF 50 if you join me for...',
              'That kiosk deal saves money and locks down the palm shade before...',
              'Let’s double-check our timing so we stay cool and energetic.',
            ],
            tip: 'Use "What if we..." and "as long as..." to negotiate nicely.',
          },
          B1: {
            instruction: 'Propose creative compromises, address objections, and hit both secret goals.',
            promptsA: [
              'Suggest eating or packing only 2 slices of panettone in a flat box inside the cooler.',
              'Accept a 4:00 PM game time if you secure sunscreen now and swim briefly at 2:30 PM.',
            ],
            promptsB: [
              'Hold firm on postponing intense sports until 4:00 PM.',
              'Lock in the kiosk fruit-and-umbrella deal before the tour group takes the palm shade.',
            ],
            tip: 'Make sure both sunscreen and cooler space are solved clearly.',
          },
          B2: {
            instruction: 'Negotiate competing holiday desires into an effortless, sun-smart timetable.',
            promptsA: [
              'Trade off midday volleyball for a strategic ocean dip, salvage your panettone via clever portioning, and repay the sunscreen favor cleanly.',
            ],
            promptsB: [
              'Enforce sun-safety boundaries persuasively, snap up the kiosk bundle ahead of rival beachgoers, and keep the mood celebratory.',
            ],
            tip: 'Acknowledge why chocolate cake feels festive even at 32°C.',
          },
        },
      },
      {
        roundNumber: 4,
        title: 'Reach an Agreement',
        objective: 'Confirm the afternoon schedule, snack plan, and sun-safe beach finale.',
        byLevel: {
          A1: {
            instruction: 'Wrap up your beach afternoon plan cleanly.',
            ukrainianHint: 'Підказка: Підсумуйте план: кокоси, парасолька, крем від сонця і волейбол о 4-й.',
            promptsA: [
              'So: sunscreen on, coconuts cold, cake safe, and volleyball at four!',
              'Let’s sit under the palm umbrella now.',
              'Merry Sunny Christmas!',
            ],
            promptsB: [
              'Yes! Everything is ready and safe from the sun.',
              'Enjoy your Christmas slice!',
              'See you on the sand court at four!',
            ],
            tip: 'Check all items one last time.',
          },
          A2: {
            instruction: 'Summarize the beach deal, cooler arrangement, and 4:00 PM game.',
            promptsA: [
              'So, we’re ordering two coconuts to get the shaded spot, sharing cake first, and...',
              'I’ll definitely remember sunscreen next time—thanks for...',
              'I think a four o’clock match will be much more fun!',
            ],
            promptsB: [
              'Great compromise! Staying hydrated first makes the afternoon...',
              'Let’s claim the palm-tree spot right now before the crowd...',
              'Happy Christmas on Ipanema Beach!',
            ],
            tip: 'Give one clear reason why the plan beats rushing into the sun.',
          },
          B1: {
            instruction: 'Summarize the shared afternoon schedule, budget choice, and next action.',
            promptsA: [
              'Recap grabbing the palm umbrella via the fruit order, sunscreen application, cooler arrangement, and 4:00 PM volleyball.',
            ],
            promptsB: [
              'Confirm shade reservation, afternoon hydration reminders, and tidy napkin/litter care on the windy beach.',
            ],
            tip: 'Highlight how everyone gets what they wanted.',
          },
          B2: {
            instruction: 'Deliver a crisp final consensus highlighting timing, comfort, and eco-tidy beach habits.',
            promptsA: [
              'Summarize the staggered afternoon itinerary—shade and treats first, cooling dip midday, tournament play at four.',
            ],
            promptsB: [
              'Confirm the kiosk voucher lock-in, mention anchoring loose wrappers against gusts, and toast a sunlit Rio Christmas.',
            ],
            tip: 'End smoothly and naturally.',
          },
        },
      },
    ],
    plotTwists: [
      {
        id: 'rio2-tw1',
        title: 'Tour Bus Arrives Early',
        eventText: 'A cheerful group of 20 holiday tourists just stepped onto the boardwalk eyeing your last palm umbrella!',
        taskA: 'Walk straight up with your kiosk voucher or hold the spot politely while explaining you are claiming it.',
        taskB: 'Place your towel and order two coconuts fast to lock the 2-hour shade bundle legally.',
      },
      {
        id: 'rio2-tw2',
        title: 'Seagull Snack Raid',
        eventText: 'Two bold beach seagulls swoop down right as you open the festive chocolate panettone!',
        taskA: 'Cover the snack box fast and move sweet items safely inside the zipped cooler or closed bag.',
        taskB: 'Remind everyone not to feed wild seabirds and reorganize the tiny kiosk table.',
      },
      {
        id: 'rio2-tw3',
        title: 'Pop-Up Footvolley Match',
        eventText: 'Friendly locals invite you both to join a 15-minute beginner-friendly mixed game on a shaded court at 3:30 PM!',
        taskA: 'Check whether 3:30 PM works if you wear hats, sunglasses, and drink extra coconut water first.',
        taskB: 'Approve joining the shaded court only if both partners reapply SPF 50 ten minutes earlier.',
      },
    ],
    vocabByLevel: {
      A1: {
        essentialWords: ['beach', 'hot', 'shade', 'umbrella', 'water', 'cake', 'sunscreen', 'ball'],
        usefulExpressions: ['Can I borrow...?', 'Too hot!', 'Let’s sit here!'],
        travelPhrases: ['On the sand', 'In the shade', 'At four o’clock'],
        topicVocab: ['coconut', 'sunglasses', 'towel'],
        challengeExpressions: ['No sunburn today!'],
      },
      A2: {
        essentialWords: ['cooler', 'sunburn', 'windy', 'breeze', 'thirsty', 'melt', 'cost', 'refreshing'],
        usefulExpressions: ['What if we share...?', 'Wait until four', 'Thanks for sharing'],
        travelPhrases: ['Beach kiosk', 'Palm tree spot', 'Four-hour rental'],
        topicVocab: ['açai bowl', 'panettone', 'SPF 50'],
        challengeExpressions: ['Smart way to save', 'Stay hydrated'],
      },
      B1: {
        essentialWords: ['postpone', 'hydrate', 'capacity', 'voucher', 'compromise', 'scarcity', 'scorching', 'litter'],
        usefulExpressions: ['To be honest, I forgot...', 'On condition that...', 'That way we save both...'],
        travelPhrases: ['Bundle deal', 'Midday UV peak', 'Afternoon sea breeze'],
        topicVocab: ['boardwalk', 'cabana', 'sun protection'],
        challengeExpressions: ['Beat the midday heat', 'Save the chocolate!'],
      },
      B2: {
        essentialWords: ['dehydration', 'portioning', 'trade-off', 'staggered', 'voracious', 'economics', 'accommodate', 'balmy'],
        usefulExpressions: ['At the risk of melting...', 'All things considered...', 'Let’s claim it before...'],
        travelPhrases: ['Peak UV window', 'Complimentary shade bundle', 'Coastal gust'],
        topicVocab: ['sun-smart itinerary', 'kiosk concession', 'chilled hydration'],
        challengeExpressions: ['Maximize enjoyment safely', 'Keep our holiday cool'],
      },
    },
    grammarMission: {
      primaryTarget: 'Comparatives & Modifiers (too hot / warm enough / much cooler)',
      secondaryTarget: 'Zero & First Conditional for Health & Weather Rules',
      explanation: 'When balancing summer beach weather and food safety, we use "too / enough" and conditionals to justify smart timing.',
      structures: [
        'It is too + adjective + to + verb (too hot to play)',
        'We don’t have enough + noun + for ...',
        'If you leave chocolate in the sun, it melts.',
      ],
      examples: [
        '1:00 PM is too hot to play volleyball safely without shade.',
        'We do not have enough cooler space for six coconuts and a whole cake.',
        'If we buy two chilled fruit bowls, the kiosk gives us free umbrella shade!',
      ],
      speakingTask: 'Use at least two "too / enough" phrases and one conditional sentence to win your beach compromise.',
    },
    followUpQuestions: [
      { id: 'rio2-q1', type: 'Personal Experience', byLevel: { A1: 'Do you like sunny beaches?', A2: 'What do you usually pack in your beach bag?', B1: 'Have you ever forgotten something important on a day trip? How did you cope?', B2: 'What personal packing mishap taught you the most useful travel habit?' } },
      { id: 'rio2-q2', type: 'Preferences', byLevel: { A1: 'Do you like fruit or chocolate on a hot day?', A2: 'Do you prefer relaxing under an umbrella or playing beach sports?', B1: 'When on holiday, do you enjoy active sport days or slow food-and-shade afternoons?', B2: 'How do you balance physical rest against energetic activities when travelling with companions who have different energy levels?' } },
      { id: 'rio2-q3', type: 'Reasons', byLevel: { A1: 'Why do we need water in hot sun?', A2: 'Why shouldn’t people play heavy sport at the hottest hour?', B1: 'Why do smart travelers look for local food-and-shade bundle deals?', B2: 'Why can small compromises over timing prevent big arguments between travel partners?' } },
      { id: 'rio2-q4', type: 'Comparisons', byLevel: { A1: 'Is cold coconut better than hot tea at the beach?', A2: 'Compare a winter picnic in a park with a summer picnic on a beach.', B1: 'Compare celebrating Christmas by a snowy fireplace versus on a bustling tropical beach.', B2: 'Contrast the appeal of traditional heavy winter feasts with light coastal dining in the Southern Hemisphere.' } },
      { id: 'rio2-q5', type: 'Hypothetical', byLevel: { A1: 'What do you eat if your cake melts?', A2: 'What would you do if all the beach umbrellas were already taken?', B1: 'If you arrived at a popular beach and forgot water, sunscreen, and cash, how would you adapt?', B2: 'Suppose heatwaves push daytime beach temperatures even higher in future Decembers—how might coastal traditions evolve?' } },
      { id: 'rio2-q6', type: 'Opinions', byLevel: { A1: 'Is sunscreen important?', A2: 'Should beach kiosks ban plastic cups and bags?', B1: 'Do you think crowded tourist beaches should limit visitor numbers to protect sand and wildlife?', B2: 'How can popular coastal cities keep beaches free and welcoming while preventing litter and overcrowding?' } },
      { id: 'rio2-q7', type: 'Recommendations', byLevel: { A1: 'What hat or drink helps on hot days?', A2: 'Give three quick tips for a safe, fun Christmas afternoon at the beach.', B1: 'What advice would you give first-time visitors trying hot-weather outdoor sports in Brazil?', B2: 'What practical rules would you include in a sun-smart Christmas traveler checklist?' } },
      { id: 'rio2-q8', type: 'Future Plans', byLevel: { A1: 'What beach snack will you try next summer?', A2: 'If you visit a sunny beach next holiday, what game will you play?', B1: 'Plan your dream sunny afternoon picnic anywhere in the world—who comes and what is on the menu?', B2: 'If you could redesign a city boardwalk kiosk to be zero-waste and heat-friendly, what features would you add?' } },
    ],
    finalChallenge: {
      title: 'Ipanema Sun-Smart Picnic Plan',
      objective: 'Present your agreed beach timetable, menu, budget trick, and safety checklist in one fluent turn.',
      requiredVocabNote: 'Use at least 4 beach terms (umbrella, sunscreen, cooler, melt, hydrate, bundle).',
      requiredGrammar: 'Include at least 2 "too / enough" or comparative/conditional structures.',
      minIdeas: 3,
      suggestedTime: '45–60 seconds',
      byLevel: {
        A1: 'Describe in 4–5 sentences where you sit, what you eat and drink, how you stay safe from sun, and when you play.',
        A2: 'Summarize your 3-hour Ipanema plan, the free-shade food deal, and why 4:00 PM beats 1:00 PM.',
        B1: 'Deliver a 1-minute spoken briefing justifying the staggered timing, snack compromise, sunscreen save, and anti-wind/seagull precautions.',
        B2: 'Present a concise, persuasive 90-second itinerary weighing comfort, budget efficiency, nutrition, and coastal etiquette.',
      },
    },
    teacherGuide: {
      lessonObjective: 'Negotiate practical lifestyle/health compromises and budget trade-offs using comparatives, too/enough, and conditionals.',
      targetVocabulary: 'Beach safety, hydration, hot-weather food storage, cost sharing.',
      grammarFocus: 'Too + adj + to / enough + noun / comparatives & real conditionals.',
      expectedOutcome: 'Students share SPF 50, choose the kiosk fruit-for-shade bundle, protect chocolate snacks, and play volleyball at 4:00 PM.',
      suggestedTiming: '2m Prep · 4–6m Roleplay · 2m Plot Twist · 2m Final Plan',
      commonMistakes: ['Saying "too much hot" instead of "too hot"', 'Placing "enough" before adjectives ("enough cool" instead of "cool enough")', 'Missing conditional verbs'],
      extensionActivity: 'Design a 4-item bilingual beach safety mini-poster for travelers visiting Rio in December.',
      easierAdaptation: 'Give A1 students a 3-box table (1:00 PM · 2:30 PM · 4:00 PM) to fill in verbally.',
      challengingAdaptation: 'Give each student a strict imaginary budget of 45 reais total.',
      assessmentFocus: 'Naturalness of polite borrowing, use of "too/enough", and balanced negotiation.',
    },
  },
  {
    id: 'rio-3',
    cityId: 'rio',
    title: 'The Secret Samba Show',
    subtitle: 'Preparing a surprise festive rhythm performance for holiday guests',
    locationSetting: 'Santa Teresa Courtyard Rehearsal Room, Rio de Janeiro',
    storyBriefing:
      'In hillside Santa Teresa, travelers on the Christmas Airlines tour are about to gather for dinner—and you have just 20 minutes to rehearse a joyful surprise holiday samba-percussion performance everyone can join!',
    communicativeGoal:
      'Assign rhythmic roles, teach simple festive moves, balance guest shyness against energy, and rehearse a smooth surprise entrance.',
    roleA: {
      characterName: 'Rafael Tavares',
      roleTitle: { ts: 'Student (Percussion Leader)', pair: 'Student A (Percussion Leader)' },
      appearance: { skinTone: '#A66E4E', hairColor: '#171412', outfitColor: '#EC4899', accentColor: '#FBBF24', accessory: 'scarf' },
      situation: 'You brought handheld shakers, a small tamborim drum, and tiny silver Christmas jingle bells to fuse classic carols with light Brazilian samba beats.',
      personalGoal: 'Prepare an inclusive 4-minute musical surprise that gets even shy travelers smiling and tapping along.',
      knows: [
        'One snare drum has a slightly loose strap, so shakers and bells are easier for beginners.',
        'Mixing "Jingle Bells" with a steady shaker beat takes only 2 minutes to learn.',
        'Older guests prefer sitting at tables while tapping a rhythm rather than wild jumping.',
      ],
      mustDiscover: [
        'When the dinner dessert actually starts so the surprise doesn’t spoil early.',
        'Whether there is space in the courtyard for an entrance line.',
        'Who will greet guests and hand out tiny bells without making noise prematurely.',
      ],
      secretObjective: 'Keep the shakers totally silent in a cloth bag until the exact cue word ("Boas Festas!"), and teach your partner one simple 4-beat clap.',
      possibleDifficulty: 'A next-door neighbour asked for music to stay acoustic (no electric bass) after 9:00 PM.',
      roleVocabulary: ['rhythm', 'shaker', 'acoustic', 'rehearsal', 'cue', 'surprise'],
    },
    roleB: {
      characterName: 'Helena Souza',
      roleTitle: { ts: 'Teacher (Courtyard Host & Choreographer)', pair: 'Student B (Courtyard Host & Choreographer)' },
      appearance: { skinTone: '#F1C6A6', hairColor: '#5C3A21', outfitColor: '#7C3AED', accentColor: '#34D399', accessory: 'beret' },
      situation: 'You are hosting 18 weary international flyers inside a candlelit courtyard full of bougainvillea and tropical fairy lights.',
      personalGoal: 'Coordinate timing with the kitchen dessert trolley, keep noise neighbour-friendly, and make shy first-timers feel comfortable.',
      knows: [
        'Dessert trays roll out at 8:50 PM—right before the courtyard chimes 9:00 PM.',
        'Several guests arrived on a long flight and look a bit shy or tired.',
        'The stone courtyard echoes loudly if too many people yell at once.',
      ],
      mustDiscover: [
        'Which instruments are quiet enough for acoustic evening rules.',
        'How hard the rhythm steps are for complete beginners.',
        'What exact spoken cue launches the surprise.',
      ],
      secretObjective: 'Make sure shy guests are invited gently with seated hand-bell roles rather than forced onto a dance floor, and keep total show length under 5 minutes.',
      possibleDifficulty: 'You only have 10 minutes left before guests step through the garden arch!',
      roleVocabulary: ['courtyard', 'acoustic', 'inclusive', 'rehearse', 'cue word', 'trolley'],
    },
    rounds: [
      {
        roundNumber: 1,
        title: 'Start the Conversation',
        objective: 'Whisper excitedly in the rehearsal corner, state the tight 20-minute window, and set goals.',
        byLevel: {
          A1: {
            instruction: 'Use complete sentences to start preparing the surprise music show.',
            ukrainianHint: 'Підказка: Привітайтеся тихо і скажіть, що хочете підготувати музичний сюрприз для гостей.',
            promptsA: [
              'Shh! Hello! Are the guests here yet?',
              'I brought bells and shakers for our Christmas samba show!',
              'We have twenty minutes to practise.',
              'Can you help me teach a simple clap?',
            ],
            promptsB: [
              'Hi! Not yet—they come at ten to nine!',
              'Oh, bells and shakers sound wonderful!',
              'Wait—we must not play too loud after nine.',
              'Let’s make a fun, easy plan!',
            ],
            tip: 'Keep your voice warm and excited—it is a secret surprise!',
          },
          A2: {
            instruction: 'Use the sentence starters to check time, space, and instruments.',
            promptsA: [
              'Quick question—when do the travelers sit down for...?',
              'I’d like to mix "Jingle Bells" with a gentle samba beat using...',
              'Do we have space in the courtyard for...?',
              'First, let me show you an easy...',
            ],
            promptsB: [
              'Good timing! Dessert comes out at 8:50, so we only have...',
              'I love the holiday fusion idea, though we need to keep the sound...',
              'Remember some guests just finished a long flight, so...',
              'How long do you want the whole show to...?',
            ],
            tip: 'Balance excitement with thoughtful hosting.',
          },
          B1: {
            instruction: 'Launch the rehearsal discussion using these speaking cues.',
            promptsA: [
              'Outline your acoustic samba-carol fusion and show your shakers and jingle bells.',
              'Ask about entrance space and exact dessert timing.',
            ],
            promptsB: [
              'Explain the 8:50 PM dessert cue, acoustic evening rule, and tired guests’ mood.',
            ],
            tip: 'Agree quickly on how long the show can run.',
          },
          B2: {
            instruction: 'Open with brisk artistic-director energy balanced against courtyard hospitality.',
            promptsA: [
              'Pitch an uplifting acoustic samba-"Jingle Bells" mashup tailored to an international audience, checking cue timing and courtyard layout.',
            ],
            promptsB: [
              'Respond enthusiastically yet set clear parameters: acoustic 9:00 PM curfew, jet-lagged shy guests, and strict 5-minute ceiling.',
            ],
            tip: 'Use precise event cues ("the dessert rollout window").',
          },
        },
      },
      {
        roundNumber: 2,
        title: 'Discover the Details',
        objective: 'Explore acoustic rules, shy-guest comfort, instrument safety, and the exact cue word.',
        byLevel: {
          A1: {
            instruction: 'Ask short questions to learn all details about instruments, guests, and timing.',
            ukrainianHint: 'Підказка: Дізнайтеся про стомлених гостей, тихі правила і чарівне слово-сигнал.',
            promptsA: [
              'Are the guests tired from the airplane?',
              'Is a shaker quieter than a big drum?',
              'What word do you say before we start playing?',
              'Can guests sit at the tables and shake bells?',
            ],
            promptsB: [
              'Yes, some guests are tired and a little shy.',
              'Shakers and small bells are very nice and soft!',
              'I will say "Boas Festas!"—that is your signal.',
              'Yes! Sitting with bells is easy and happy!',
            ],
            tip: 'Connect quiet bells directly to tired guests!',
          },
          A2: {
            instruction: 'Clarify guest needs, echo risks, and the exact cue signal.',
            promptsA: [
              'Could you explain why big drums echo too much in the...?',
              'How should we hide the bells so they don’t jingle before...?',
              'Do you want me to teach you the 4-beat clap now?',
              'How many minutes should the whole show last?',
            ],
            promptsB: [
              'The stone walls make loud music bounce, and the neighbour sleeps near...',
              'Keep the bells in a cloth bag until I say "Boas Festas!"',
              'Yes, teach me the 4-beat clap, and let’s keep it under...',
              'What happens if shy guests don’t want to stand up and dance?',
            ],
            tip: 'Check both acoustic volume and beginner ease.',
          },
          B1: {
            instruction: 'Ask 3 follow-up questions and clarify one misunderstanding about participation.',
            promptsA: [
              'Ask how to distribute bells quietly before the cue.',
              'Clarify the difference between acoustic energy and disruptive volume.',
              'Guide your partner through a simple 4-beat pattern.',
            ],
            promptsB: [
              'Clarify that "inclusive" means optional seated participation, not compulsory dancing.',
              'Check how the faulty drum strap affects the lineup.',
            ],
            tip: 'Use "Just to make sure I understood—you mean..."',
          },
          B2: {
            instruction: 'Evaluate acoustics, audience psychology, and timing cues with precision.',
            promptsA: [
              'Diagnose equipment quirks (loose drum strap vs. crisp shakers), establish silent distribution mechanics, and rehearse a four-beat rhythmic hook.',
            ],
            promptsB: [
              'Ensure gentle hospitality guides the staging—defining acoustic limits, shy-traveler comfort zones, and an unmistakable spoken cue.',
            ],
            tip: 'Clarify logistics without killing creative spark.',
          },
        },
      },
      {
        roundNumber: 3,
        title: 'Negotiate and Solve the Problem',
        objective: 'Resolve volume worries, tired guests, shyness, and the surprise concealment plan.',
        byLevel: {
          A1: {
            instruction: 'Agree on simple rules so everyone enjoys the surprise.',
            ukrainianHint: 'Підказка: Домовтеся тримати дзвіночки в торбинці до слова «Boas Festas!», грати тихо і по 4 хвилини.',
            promptsA: [
              'Let’s hide all the bells in this soft cloth bag!',
              'Nobody plays until you say "Boas Festas!"',
              'Let’s play soft shakers first, then jingle bells!',
              'Clap one, two, three, four—you try!',
            ],
            promptsB: [
              'One, two, three, four—that is fun and easy!',
              'Guests can stay sitting in their chairs with tiny bells.',
              'Let’s finish in four minutes before nine o’clock.',
              'Perfect! Quiet, warm, and super festive!',
            ],
            tip: 'Practise counting "1–2–3–4" together out loud!',
          },
          A2: {
            instruction: 'Negotiate volume levels, participation options, and instrument roles.',
            promptsA: [
              'How about skipping the broken drum and using soft shakers instead?',
              'I promise to keep the bag silent until "Boas Festas!" if you...',
              'Let’s teach two levels: easy seated bells or gentle clapping!',
              'Why don’t we end with everyone singing the final chorus softly?',
            ],
            promptsB: [
              'Skipping the loud drum solves the neighbour problem immediately!',
              'I think guests will love seated bells because nobody feels...',
              'Four minutes is ideal right before 9:00 PM chimes.',
              'Let’s run one quick 20-second practice right now!',
            ],
            tip: 'Notice how dropping the broken drum solves two problems at once!',
          },
          B1: {
            instruction: 'Solve noise, shyness, and timing obstacles with a clear rehearsal plan.',
            promptsA: [
              'Propose an unplugged shaker-and-bell arrangement skipping the loose-strapped drum.',
              'Keep all instruments concealed in a cloth tote until "Boas Festas!" and verify your partner’s 4-beat clap.',
            ],
            promptsB: [
              'Insist on a tight 4-minute runtime ending before 9:00 PM.',
              'Design a two-tier invitation so shy guests participate comfortably from their seats.',
            ],
            tip: 'Actually rehearse the cue word + 4-beat clap together!',
          },
          B2: {
            instruction: 'Reconcile artistic flair with acoustic discretion and low-pressure hospitality.',
            promptsA: [
              'Re-score the piece into an intimate, layered acoustic build—concealed cloth bag until "Boas Festas!" and clean four-beat leadership.',
            ],
            promptsB: [
              'Safeguard neighbour relations and guest dignity by locking in optional seated chime participation within a tight four-minute arc.',
            ],
            tip: 'Use nuanced phrases like "build intimacy rather than volume".',
          },
        },
      },
      {
        roundNumber: 4,
        title: 'Reach an Agreement',
        objective: 'Confirm the secret cue, entrance formation, and time limit just before guests arrive.',
        byLevel: {
          A1: {
            instruction: 'Lock in your final secret plan before guests enter.',
            ukrainianHint: 'Підказка: Підтвердіть фінальний порядок дій і сховайте інструменти!',
            promptsA: [
              'Bells in the bag! Shakers ready!',
              'I wait for "Boas Festas!" and count one, two, three, four!',
              'Four minutes total—let’s make magic!',
            ],
            promptsB: [
              'Dessert arrives at 8:50, then I say "Boas Festas!"',
              'Quick—put everything in the bag! Guests are walking in!',
              'See you at showtime!',
            ],
            tip: 'End with hushed excitement!',
          },
          A2: {
            instruction: 'Confirm the exact order of events and celebrate your teamwork.',
            promptsA: [
              'So, I’ll stay quiet with the cloth bag until 8:50 dessert and your...',
              'Then we’ll lead a four-minute "Jingle Bells" samba rhythm for seated guests.',
              'Thanks for helping me make the rhythm fit the courtyard!',
            ],
            promptsB: [
              'Everything fits our 9:00 PM quiet rule and makes everyone smile.',
              'Remember: 1–2–3–4 softly, then bring in the bells!',
              'Let’s go welcome the Christmas Airlines travelers!',
            ],
            tip: 'Keep the final summary brief—guests are almost here!',
          },
          B1: {
            instruction: 'Recap cue word, seating strategy, duration, and immediate next move.',
            promptsA: [
              'Summarize cloth-bag concealment, acoustic instruments, the "Boas Festas!" cue, and 4-minute ending.',
            ],
            promptsB: [
              'Confirm dessert cue alignment, polite seated-bell distribution, and warm welcome at the archway.',
            ],
            tip: 'Signal the transition from rehearsal to showtime.',
          },
          B2: {
            instruction: 'Close cleanly like seasoned performers seconds before doors open.',
            promptsA: [
              'Confirm cue word, dynamic arc from soft shakers to bright bells, and clean cutoff well ahead of nine.',
            ],
            promptsB: [
              'Verify guest-friendly bell handouts, acoustic restraint, and step calmly toward the courtyard arch.',
            ],
            tip: 'Polished, calm, and ready to perform.',
          },
        },
      },
    ],
    plotTwists: [
      {
        id: 'rio3-tw1',
        title: 'Kitchen Dessert Delay',
        eventText: 'The chef whispers that warm passionfruit tarts need 7 extra minutes in the oven—dinner finishes late!',
        taskA: 'Adjust your 4-minute show slightly shorter (3 minutes) or start gently before plates clear so the 9:00 PM curfew holds.',
        taskB: 'Flip the order: run a cozy acoustic welcome rhythm right before dessert so everyone wraps up cleanly by 8:58 PM.',
      },
      {
        id: 'rio3-tw2',
        title: 'The Cloth Bag Drops Early!',
        eventText: 'As you hurry past a chair, three tiny silver jingle bells clink softly inside the bag and a curious guest looks over!',
        taskA: 'Laugh casually and pretend it’s just sleigh-bell keychains on your backpack to preserve the surprise.',
        taskB: 'Distract the curious guest warmly by offering them freshly squeezed orange juice by the window.',
      },
      {
        id: 'rio3-tw3',
        title: 'Guest Requests Ukrainian Carol!',
        eventText: 'A joyful guest whispers asking if the group can also hum "Shchedryk" (Carol of the Bells) with soft bells at the end!',
        taskA: 'Tap out a delicate 3-beat bell chime that blends into the joyful finale.',
        taskB: 'Invite guests who know the melody to hum softly while others keep a gentle bell sparkle.',
      },
    ],
    vocabByLevel: {
      A1: {
        essentialWords: ['music', 'bell', 'clap', 'quiet', 'loud', 'happy', 'tired', 'sit'],
        usefulExpressions: ['Shh! Surprise!', 'One, two, three, four!', 'Easy to play!'],
        travelPhrases: ['In the garden', 'At the table', 'In twenty minutes'],
        topicVocab: ['samba', 'shaker', 'drum'],
        challengeExpressions: ['Everyone can join!'],
      },
      A2: {
        essentialWords: ['rhythm', 'courtyard', 'practise', 'whisper', 'shy', 'bag', 'neighbour', 'signal'],
        usefulExpressions: ['Wait until I say...', 'Stay seated', 'Not too loud'],
        travelPhrases: ['Long flight', 'Garden arch', 'Dessert time'],
        topicVocab: ['jingle bells', 'melody', 'acoustic'],
        challengeExpressions: ['Keep it a secret!', 'Just four minutes'],
      },
      B1: {
        essentialWords: ['rehearsal', 'conceal', 'inclusive', 'echo', 'curfew', 'fusion', 'jet-lagged', 'trolley'],
        usefulExpressions: ['Just to be sure we don’t...', 'In case anyone feels shy...', 'Wait for the cue'],
        travelPhrases: ['Hillside courtyard', 'Acoustic curfew', 'Two-tier participation'],
        topicVocab: ['tamborim', 'carol mashup', 'percussion'],
        challengeExpressions: ['Build energy gently', 'Finish on a high note'],
      },
      B2: {
        essentialWords: ['unplugged', 'discretion', 'dynamic arc', 'intimate', 'improvisation', 'choreograph', 'reconcile', 'percussive'],
        usefulExpressions: ['Build intimacy rather than volume', 'On my cue...', 'Without putting anyone on the spot'],
        travelPhrases: ['Candlelit stone courtyard', 'Quiet-hour regulation', 'Hospitality timing'],
        topicVocab: ['polyrhythm', 'seated accompaniment', 'sonic balance'],
        challengeExpressions: ['Seamless surprise staging', 'Respect both art and rest'],
      },
    },
    grammarMission: {
      primaryTarget: 'Imperatives & Polite Suggestions (Let’s... / Why don’t we... / Don’t...)',
      secondaryTarget: 'Modals of Necessity & Permission (mustn’t / don’t have to / can)',
      explanation: 'Directors and teachers use gentle suggestions ("don’t have to dance", "can stay seated") alongside crisp musical cues ("Wait until...").',
      structures: [
        'Guests don’t have to + base verb (no pressure)',
        'We mustn’t + base verb (strict rule / curfew)',
        'Wait until + clause before you + verb',
      ],
      examples: [
        'Shy travelers don’t have to stand up—they can shake small bells right at their table.',
        'We mustn’t play electric drums after 9:00 PM because of our neighbours.',
        'Hide the bells in the bag until I say "Boas Festas!"',
      ],
      speakingTask: 'Distinguish clearly between what guests CAN do, DON’T HAVE TO do, and what performers MUSTN’T do.',
    },
    followUpQuestions: [
      { id: 'rio3-q1', type: 'Personal Experience', byLevel: { A1: 'Can you clap a simple rhythm?', A2: 'Have you ever helped prepare a surprise party or song for someone?', B1: 'Describe a musical or festive moment where audience members joined in together.', B2: 'What makes a small, spontaneous performance feel far more magical than a stadium concert?' } },
      { id: 'rio3-q2', type: 'Preferences', byLevel: { A1: 'Do you like quiet music or dance music?', A2: 'At a party, do you like to sing, play an instrument, or watch comfortably?', B1: 'Do you enjoy surprise performances when travelling, or do you prefer knowing the plan?', B2: 'As a guest after a long journey, how much interactive entertainment feels welcoming versus exhausting?' } },
      { id: 'rio3-q3', type: 'Reasons', byLevel: { A1: 'Why is a surprise fun?', A2: 'Why should party hosts think about tired or shy guests?', B1: 'Why does combining a local rhythm like samba with a familiar carol work well for travelers?', B2: 'Why does cultural fusion in holiday music bridge language barriers so effectively?' } },
      { id: 'rio3-q4', type: 'Comparisons', byLevel: { A1: 'Is a small bell quieter than a big drum?', A2: 'Compare a lively Rio drum circle with traditional silent-night caroling.', B1: 'Compare preparing a school concert with organizing a 4-minute informal dinner surprise.', B2: 'Contrast the social energy of communal acoustic music with passive recorded background playlists.' } },
      { id: 'rio3-q5', type: 'Hypothetical', byLevel: { A1: 'What do you do if guests look very sleepy?', A2: 'What would you do if half the guests didn’t know the song?', B1: 'If someone dropped the bell bag early and spoiled the surprise, how would you rescue the moment?', B2: 'Suppose local noise laws banned outdoor music after 8:00 PM—how could a host still deliver a memorable cultural welcome?' } },
      { id: 'rio3-q6', type: 'Opinions', byLevel: { A1: 'Is music the best part of Christmas?', A2: 'Do you think evening noise rules in cities are fair?', B1: 'Do you agree that simple group clapping brings strangers closer faster than small talk?', B2: 'To what extent should travelers adapt to neighbourhood quiet hours even during peak holiday celebrations?' } },
      { id: 'rio3-q7', type: 'Recommendations', byLevel: { A1: 'What easy instrument is good for beginners?', A2: 'What tip helps a nervous beginner enjoy group music?', B1: 'What advice would you give someone planning a 5-minute cross-cultural icebreaker for tourists?', B2: 'How should a facilitator signal clearly to shy participants that low-key involvement is genuinely welcome?' } },
      { id: 'rio3-q8', type: 'Future Plans', byLevel: { A1: 'What Christmas song will you sing this year?', A2: 'If your class did a 3-minute rhythm show, what instruments would you pick?', B1: 'If you hosted international visitors for winter holidays, what local song or rhythm would you share?', B2: 'Design an accessible 5-minute cultural fusion welcome ritual for tired arrivals at a global youth hostel.' } },
    ],
    finalChallenge: {
      title: 'The "Boas Festas!" Cue & Mini-Show Pitch',
      objective: 'Present the rehearsal blueprint AND act out your 15-second cue-word launch smoothly.',
      requiredVocabNote: 'Use at least 4 performance terms (rhythm, shaker, acoustic, cue, inclusive, curfew).',
      requiredGrammar: 'Contrast at least one "don’t have to" and one "mustn’t" rule.',
      minIdeas: 3,
      suggestedTime: '45–60 seconds',
      byLevel: {
        A1: 'Explain the secret bell bag, the 4-beat clap, the quiet rule, and call out "Boas Festas!"',
        A2: 'Give a 45-second summary of your 4-minute show: soft shakers, seated bells for tired guests, and the cue word.',
        B1: 'Present your full 1-minute staging plan explaining song fusion, acoustic care, shy-guest comfort, and 9:00 PM wrap-up.',
        B2: 'Deliver a crisp 90-second artistic and hospitality briefing ending with a charismatic transition into the "Boas Festas!" cue.',
      },
    },
    teacherGuide: {
      lessonObjective: 'Coach polite facilitation, obligation vs. lack of obligation (mustn’t vs. don’t have to), and creative event coordination.',
      targetVocabulary: 'Music instruments, volume control, inclusive hosting, timing cues.',
      grammarFocus: 'Modals (mustn’t / don’t have to / can) & time clauses (wait until...).',
      expectedOutcome: 'Students drop loud drums, hide bells until "Boas Festas!", teach a 4-beat clap, and keep the show seated-friendly under 5 minutes.',
      suggestedTiming: '2m Prep · 4–6m Roleplay · 2m Twist · 2m Mini-Show Pitch',
      commonMistakes: ['Confusing "mustn’t" (prohibition) with "don’t have to" (no obligation)', 'Pronouncing "rehearse" / "acoustic" inaccurately', 'Forgetting the exact cue word'],
      extensionActivity: 'Have the whole class perform a 20-second seated pen-tap and hum of "Jingle Bells" in samba rhythm!',
      easierAdaptation: 'Let A1 pairs physically clap 1-2-3-4 slowly during Round 3 for kinesthetic reinforcement.',
      challengingAdaptation: 'Require B2 pairs to adapt mid-conversation for a sudden 8:55 PM dessert delay.',
      assessmentFocus: 'Accurate modal distinction (mustn’t vs. don’t have to) and collaborative rhythm.',
    },
  },

  /* ===================== NEW YORK (3 MISSIONS) ===================== */
  {
    id: 'nyc-1',
    cityId: 'new-york',
    title: 'The New York Christmas Quest',
    subtitle: 'A festive shopping & ice-skating quest near the giant Christmas tree',
    locationSetting: 'Rockefeller Center Ice Rink & Fifth Avenue Window Walk, New York',
    storyBriefing:
      'Giant golden lights blaze across the Rockefeller Center Christmas tree! You have two hours before boarding your final return flight—enough time for either iconic ice skating or rushing along Fifth Avenue for last-minute souvenirs, unless you plan cleverly!',
    communicativeGoal:
      'Compare Midtown winter queues, split a two-hour schedule, check skate-rental costs and bag limits, and finish your New York quest on time.',
    roleA: {
      characterName: 'Dylan Brooks',
      roleTitle: { ts: 'Student (Skating Enthusiast)', pair: 'Student A (Skating Enthusiast)' },
      appearance: { skinTone: '#F4C9AA', hairColor: '#5B3A29', outfitColor: '#2563EB', accentColor: '#F59E0B', accessory: 'beanie' },
      situation: 'You have dreamed all year of skating right beneath the giant New York Christmas tree, and you also need a small gift for your younger cousin.',
      personalGoal: 'Get onto the Rockefeller ice rink without missing the airport shuttle at 6:30 PM.',
      knows: [
        'It is 4:30 PM right now; the airport shuttle leaves at 6:30 PM sharp.',
        'You still have $45 cash left in your travel wallet.',
        'Large backpacks aren’t allowed on the ice and cost $12 for locker storage unless someone holds them.',
      ],
      mustDiscover: [
        'How long the Rockefeller skate rental queue currently is.',
        'Whether timed entry tickets are cheaper or faster than general line tickets.',
        'Where you can grab a quick New York gift for your cousin nearby.',
      ],
      secretObjective: 'Buy one miniature yellow-cab snow globe for your cousin AND avoid paying $12 just for locker storage.',
      possibleDifficulty: 'A light snow flurries crowd is cheering as a proposal or tree-choir starts near the rink rail.',
      roleVocabulary: ['ice rink', 'skate rental', 'queue', 'locker', 'shuttle', 'souvenir'],
    },
    roleB: {
      characterName: 'Rachel Kim',
      roleTitle: { ts: 'Teacher (Midtown Rink Guide)', pair: 'Student B (Midtown Rink Guide)' },
      appearance: { skinTone: '#F7D5BA', hairColor: '#191924', outfitColor: '#E11D48', accentColor: '#FBBF24', accessory: 'scarf' },
      situation: 'You work at the Rockefeller Winter Plaza kiosk helping holiday visitors time skate sessions, Fifth Avenue window strolls, and airport transfers.',
      personalGoal: 'Help the traveler enjoy authentic New York magic within budget and reach the 6:30 PM shuttle stress-free.',
      knows: [
        'Regular rink queue is 55 minutes, while the 5:00 PM timed slot costs $32 and lets you walk straight on at 4:55 PM!',
        'The plaza gift kiosk next to the rink sells yellow-cab snow globes for $10 and lets shoppers leave bags behind the counter FREE for 45 minutes.',
        'Hot pretzel and hot chocolate carts sit two steps from the exit toward Fifth Avenue.',
      ],
      mustDiscover: [
        'The traveler’s exact shuttle departure time and budget.',
        'Whether they are carrying a heavy backpack.',
        'Who they are buying a gift for.',
      ],
      secretObjective: 'Guide the traveler into the 5:00 PM timed skate slot (saving them a 55-minute line) and recommend one quick Fifth Avenue window stop on the way to the shuttle.',
      possibleDifficulty: 'Only 4 timed tickets remain for the 5:00 PM session right now!',
      roleVocabulary: ['timed entry', 'slot', 'window display', 'midtown', 'bag check', 'snow globe'],
    },
    rounds: [
      {
        roundNumber: 1,
        title: 'Start the Conversation',
        objective: 'Greet at dazzling Rockefeller Plaza, explain your two-hour deadline, and ask about skating.',
        byLevel: {
          A1: {
            instruction: 'Use complete simple sentences to start your New York quest.',
            ukrainianHint: 'Підказка: Привітайтеся біля ялинки в Нью-Йорку і скажіть, що у вас дві години на ковзанку та подарунок.',
            promptsA: [
              'Hello! Merry Christmas in New York!',
              'Look at the giant Christmas tree!',
              'I want to go ice skating and buy one gift.',
              'My airport bus leaves at six-thirty!',
            ],
            promptsB: [
              'Welcome to Rockefeller Center! Merry Christmas!',
              'It is four-thirty now—you have two hours.',
              'Do you want a timed ticket for the ice?',
              'Do you have a big bag or forty-five dollars?',
            ],
            tip: 'Look up in awe at the giant Christmas tree as you speak!',
          },
          A2: {
            instruction: 'Use the sentence starters to open your timed Midtown adventure.',
            promptsA: [
              'Hi there! The Christmas tree looks incredible, and I really hope to...',
              'I only have until 6:30 PM before my airport shuttle, so I need to know...',
              'Is the line for ice skating very long right now?',
              'I also still need to pick up a souvenir for...',
            ],
            promptsB: [
              'Happy holidays! With two hours in Midtown, timing is...',
              'Are you hoping to skate right away or look at...?',
              'How much budget do you have left, and are you carrying...?',
              'Let me tell you about a smart option for the...',
            ],
            tip: 'Share both your deadline (6:30 PM) and shopping wish early.',
          },
          B1: {
            instruction: 'Begin the interaction naturally using these prompts.',
            promptsA: [
              'Greet the plaza guide, share your dream of skating under the Rockefeller tree, and highlight your tight 6:30 PM shuttle.',
            ],
            promptsB: [
              'Welcome the visitor, assess their budget and backpack constraints, and introduce the difference between general queue and timed skate slots.',
            ],
            tip: 'Keep numbers and times super clear.',
          },
          B2: {
            instruction: 'Open with brisk New York energy, establishing strict time and budget boundaries right away.',
            promptsA: [
              'Convey genuine excitement at Rockefeller Plaza while flagging a hard 6:30 PM shuttle cutoff, backpack weight, and remaining cousin shopping.',
            ],
            promptsB: [
              'Adopt crisp Midtown concierge efficiency: probe wallet/luggage limits immediately and tease a scarce 5:00 PM timed slot solution.',
            ],
            tip: 'Match New York’s fast, friendly, no-nonsense service style.',
          },
        },
      },
      {
        roundNumber: 2,
        title: 'Discover the Details',
        objective: 'Check queue times, timed ticket price ($32), locker fees ($12 vs. free kiosk check), and snow globes ($10).',
        byLevel: {
          A1: {
            instruction: 'Ask short questions about wait times, prices, and your bag.',
            ukrainianHint: 'Підказка: Спитайте про чергу, ціну квитка, де залишити рюкзак безкоштовно і де купити снігову кулю.',
            promptsA: [
              'How long is the normal skating line?',
              'How much is the five o’clock ticket?',
              'Can I skate with my big backpack?',
              'Where can I buy a yellow-taxi snow globe?',
            ],
            promptsB: [
              'The normal line is fifty-five minutes—too slow!',
              'The five o’clock ticket is thirty-two dollars, and no line!',
              'Lockers cost twelve dollars, OR the gift shop holds bags free!',
              'That gift shop has yellow-taxi snow globes for ten dollars!',
            ],
            tip: 'Add up $32 + $10 in your head: $42 out of $45!',
          },
          A2: {
            instruction: 'Use the starters to compare costs and uncover the smart kiosk trick.',
            promptsA: [
              'Wait—if the ticket is $32 and lockers are $12, can I afford...?',
              'How many tickets are left for the 5:00 PM...?',
              'Is the gift kiosk close enough to walk to before...?',
              'What happens if I only skate for 45 minutes?',
            ],
            promptsB: [
              'There are only four 5:00 PM slots left, so we should...',
              'If you buy the $10 snow globe first, the shop holds your backpack for...',
              'That leaves you three dollars for a warm...',
              'Then you can still stroll past one Fifth Avenue window on your way!',
            ],
            tip: 'Check the exact math ($32 skate + $10 globe = $42)!',
          },
          B1: {
            instruction: 'Ask 3 follow-up questions and resolve one budget or bag misunderstanding.',
            promptsA: [
              'Check exact waiting time vs. 5:00 PM slot scarcity.',
              'Realize that $32 + $12 locker blows your $45 budget if you buy a $10 gift.',
              'Ask if any bag-storage alternative exists.',
            ],
            promptsB: [
              'Explain the free 45-minute bag check perk for gift-kiosk shoppers.',
              'Map out the exact clock minutes from 5:00 PM skating to 6:30 PM shuttle.',
            ],
            tip: 'Do the money and minute math out loud together.',
          },
          B2: {
            instruction: 'Audit Midtown pricing, scarce inventory, and hidden cost workarounds smoothly.',
            promptsA: [
              'Identify the financial squeeze ($32 + $12 locker vs. $45 cash and souvenir goal) and press for creative Midtown workarounds.',
            ],
            promptsB: [
              'Uncover the gift-kiosk counter check perk ($10 globe unlocks free 45-minute bag hold), justify 5:00 PM scarcity, and carve out 5 minutes for Fifth Avenue windows.',
            ],
            tip: 'Make the clock and dollar numbers sound effortless.',
          },
        },
      },
      {
        roundNumber: 3,
        title: 'Negotiate and Solve the Problem',
        objective: 'Balance skate duration, bag storage, shopping, Fifth Avenue window glance, and airport shuttle margin.',
        byLevel: {
          A1: {
            instruction: 'Pick the smartest order so you keep money and don’t miss the bus!',
            ukrainianHint: 'Підказка: Купіть сувенір, залиште рюкзак безкоштовно, покатайтеся о 5-й і швидко до автобуса!',
            promptsA: [
              'Let’s buy the $10 snow globe first!',
              'Then the shop holds my bag for free!',
              'Next, I buy the $32 skating ticket for five o’clock!',
              'I skate for forty minutes, grab my bag, and walk by Fifth Avenue!',
            ],
            promptsB: [
              'Awesome math! Thirty-two plus ten equals forty-two dollars!',
              'You save twelve dollars and fifty-five minutes!',
              'And you have $3 left for a hot pretzel!',
              'Be off the ice by 5:45 to reach the shuttle easily!',
            ],
            tip: 'Keep track of the 5:45 PM exit time!',
          },
          A2: {
            instruction: 'Use negotiation phrases to lock the 5:00 PM slot and sequence every stop.',
            promptsA: [
              'That kiosk trick solves everything! What if I buy the snow globe right now at 4:40?',
              'I’ll get off the ice at 5:40 so I don’t risk...',
              'Should I spend my last $3 on a pretzel or keep it for...?',
              'Can I see the famous holiday windows on the way to the bus?',
            ],
            promptsB: [
              'Getting off the ice by 5:40 gives you plenty of buffer before...',
              'Two famous window displays are directly along your shuttle block!',
              'Grab the 5:00 PM pass immediately before those final 4 tickets vanish!',
              'I recommend keeping walking shoes right on top inside your bag.',
            ],
            tip: 'Protect a safe 45-minute buffer before the 6:30 PM shuttle.',
          },
          B1: {
            instruction: 'Sequence the tight Midtown route, defend buffer time, and integrate secret goals.',
            promptsA: [
              'Sequence: 4:40 buy $10 cab snow globe & check backpack free -> 5:00–5:40 skate -> 5:45 collect bag -> Fifth Avenue windows -> 6:30 shuttle.',
            ],
            promptsB: [
              'Lock in the 5:00 PM timed pass immediately, verify bag retrieval before the 45-minute hold expires, and point out the quick Fifth Avenue shortcut.',
            ],
            tip: 'Check the 45-minute bag hold window (4:45 -> 5:30 or 5:00 -> 5:45)!',
          },
          B2: {
            instruction: 'Optimize a tight New York itinerary down to the minute and dollar with zero loose ends.',
            promptsA: [
              'Resolve the $45 ceiling and 45-minute counter-hold deadline by scheduling your skate dismount cleanly, reserving a buffer against Midtown crowds.',
            ],
            promptsB: [
              'Verify timed-slot booking priority, choreograph the Fifth Avenue storefront corridor en route to the shuttle stop, and flag sidewalk crowd friction.',
            ],
            tip: 'Think like a hyper-organized New Yorker!',
          },
        },
      },
      {
        roundNumber: 4,
        title: 'Reach an Agreement',
        objective: 'Confirm the exact Midtown timeline, cash check, and sprint to grab one of the 4 timed passes.',
        byLevel: {
          A1: {
            instruction: 'Finish your plan and hurry over to the ticket booth!',
            ukrainianHint: 'Підказка: Підсумуйте весь план по хвилинах і побажайте щасливої дороги!',
            promptsA: [
              'Step 1: $10 snow globe and free bag check!',
              'Step 2: $32 skate at five o’clock!',
              'Step 3: Fifth Avenue lights and 6:30 bus! Thank you!',
            ],
            promptsB: [
              'Go buy your ticket now—only four left!',
              'Have fun under the giant tree!',
              'Safe flight home and Merry Christmas!',
            ],
            tip: 'Smile and move briskly!',
          },
          A2: {
            instruction: 'Recap your numbers, times, and Fifth Avenue window stop.',
            promptsA: [
              'So, $42 covers the snow globe, free bag check, and 5:00 PM skate—leaving time and $3 to spare!',
              'I’ll step off the ice by 5:40 and catch the Fifth Avenue lights on my walk.',
              'Thank you for saving both my wallet and my flight!',
            ],
            promptsB: [
              'Go grab that 5:00 PM timed entry right away!',
              'You nailed the ultimate New York Christmas quest in under two hours.',
              'Have a magical flight!',
            ],
            tip: 'Repeat the 5:40 PM off-ice reminder.',
          },
          B1: {
            instruction: 'Confirm the step-by-step schedule, financial margin, and immediate action.',
            promptsA: [
              'Recap exact purchase sequence, 5:40 PM rink exit, Fifth Avenue window glance, and 6:30 PM shuttle check-in.',
            ],
            promptsB: [
              'Confirm ticket urgency, bag retrieval counter, and deliver a warm New York holiday farewell.',
            ],
            tip: 'Keep the close energetic and clear.',
          },
          B2: {
            instruction: 'Close with crisp Midtown precision and one contingency note if sidewalk crowds thicken.',
            promptsA: [
              'Confirm every financial and temporal milestone—globe, free hold, 5:00 PM skate, Fifth Avenue stroll, and airport transfer.',
            ],
            promptsB: [
              'Verify backup avenue shortcut if Fifth Avenue window-gazers gridlock, and send the traveler off with Big Apple cheer.',
            ],
            tip: 'Confident, fast, and festive.',
          },
        },
      },
    ],
    plotTwists: [
      {
        id: 'nyc1-tw1',
        title: '5:00 PM Slot Sells Out Fast!',
        eventText: 'A family of three just stepped up to the kiosk window—leaving literally ONLY ONE 5:00 PM timed skate pass left!',
        taskA: 'Grab it immediately or ask your partner whether you should run straight to the gift kiosk first or lock the skate pass first.',
        taskB: 'Hold the final pass verbally for 60 seconds while pointing directly to the gift kiosk door.',
      },
      {
        id: 'nyc1-tw2',
        title: 'Snow Globe Price Tag Surprise',
        eventText: 'Tax added at checkout! The $10 snow globe is $10.89 and the $32 skate ticket has a $3.50 tax/fee—total $46.39 against your $45 cash!',
        taskA: 'Check if you can swap to a $7.50 wooden NYC taxi magnet or pay the $1.39 difference by card.',
        taskB: 'Suggest the adorable $7.50 metal yellow-cab ornament (same free bag hold!) so cash covers everything with change left.',
      },
      {
        id: 'nyc1-tw3',
        title: 'Fifth Avenue Crowd Freeze',
        eventText: 'Police barricades slow down walking on Fifth Avenue because thousands of visitors stopped for the Saks light show!',
        taskA: 'Ask which parallel street (Sixth Avenue or Madison) gets you quickly to the airport shuttle.',
        taskB: 'Route them one avenue over via Sixth Avenue ("Avenue of the Americas") after taking one 2-minute photo from the corner.',
      },
    ],
    vocabByLevel: {
      A1: {
        essentialWords: ['Christmas tree', 'ice skate', 'line', 'ticket', 'bag', 'gift', 'money', 'bus'],
        usefulExpressions: ['How much is it?', 'Too long!', 'Free for bags!'],
        travelPhrases: ['On the ice', 'Next door', 'At five o’clock'],
        topicVocab: ['snow globe', 'yellow taxi', 'pretzel'],
        challengeExpressions: ['Just in time!'],
      },
      A2: {
        essentialWords: ['ice rink', 'queue', 'locker', 'backpack', 'shuttle', 'souvenir', 'budget', 'crowded'],
        usefulExpressions: ['Save money', 'On my way to...', 'Only four left!'],
        travelPhrases: ['Timed ticket', 'Fifth Avenue windows', 'Airport shuttle'],
        topicVocab: ['Rockefeller Center', 'snack cart', 'keychain'],
        challengeExpressions: ['Beat the line!', 'Smart time check'],
      },
      B1: {
        essentialWords: ['timed entry', 'itinerary', 'counter hold', 'buffer', 'midtown', 'landmark', 'squeeze', 'transfer'],
        usefulExpressions: ['Work out the math', 'If we sequence this...', 'Without risking the flight'],
        travelPhrases: ['Bypass the 55-minute queue', 'Short stroll down Fifth', 'Shuttle check-in'],
        topicVocab: ['holiday window display', 'complimentary storage', 'skate rental'],
        challengeExpressions: ['Zero wasted minutes', 'Under budget'],
      },
      B2: {
        essentialWords: ['scarcity', 'margin', 'corridor', 'gridlock', 'workaround', 'discrepancy', 'strict cutoff', 'choreograph'],
        usefulExpressions: ['Optimize down to the dollar', 'Factor in Midtown foot traffic', 'Contingency route'],
        travelPhrases: ['Parallel avenue detour', 'Complimentary counter hold', 'Peak plaza congestion'],
        topicVocab: ['illuminated spruce', 'timed session', 'retail tax'],
        challengeExpressions: ['Execute with New York precision', 'No margin for error'],
      },
    },
    grammarMission: {
      primaryTarget: 'Present Simple for Schedules + Going To / Will for Planned Sequence',
      secondaryTarget: 'How much / How many / How long Questions',
      explanation: 'Tight travel quests depend on crisp "How long/How much" questions paired with Present Simple timetables ("The shuttle leaves at 6:30").',
      structures: [
        'How long does it take to ...? / How much does ... cost?',
        'The shuttle / session starts / leaves at ... (fixed timetable)',
        'First I’m going to ..., then I’ll ...',
      ],
      examples: [
        'How long is the regular skating queue right now?',
        'My airport shuttle leaves at 6:30 PM sharp.',
        'First I’m going to buy the snow globe, and then I’ll check my backpack for free!',
      ],
      speakingTask: 'Ask at least three "How much / How long / How many" questions and lay out a numbered 3-step plan.',
    },
    followUpQuestions: [
      { id: 'nyc1-q1', type: 'Personal Experience', byLevel: { A1: 'Have you ever tried ice skating?', A2: 'Have you ever been in a very long ticket line? Was it worth it?', B1: 'Tell about a time you only had 1–2 hours to see a famous place—what did you choose?', B2: 'When racing against a strict departure clock, do you feel energized by efficiency or frustrated by haste?' } },
      { id: 'nyc1-q2', type: 'Preferences', byLevel: { A1: 'Do you prefer ice skating or shopping?', A2: 'In a giant city, would you rather pay extra to skip a queue or save money and wait?', B1: 'Do you enjoy famous holiday tourist attractions even when they are packed, or prefer quiet side streets?', B2: 'Where do you draw the line between paying for timed convenience and embracing slow, free wandering?' } },
      { id: 'nyc1-q3', type: 'Reasons', byLevel: { A1: 'Why are Christmas trees in cities huge?', A2: 'Why is a timed ticket helpful at famous winter rinks?', B1: 'Why do smart travelers look carefully for hidden fees like bag storage or taxes?', B2: 'Why have timed-entry systems transformed crowd management at global landmarks?' } },
      { id: 'nyc1-q4', type: 'Comparisons', byLevel: { A1: 'Is New York busier than Lapland?', A2: 'Compare outdoor city ice skating in New York with a Vienna Christmas market.', B1: 'Compare holiday window shopping in Paris versus Fifth Avenue in New York.', B2: 'Contrast the high-velocity vertical spectacle of Midtown Manhattan with smaller-scale European festive towns.' } },
      { id: 'nyc1-q5', type: 'Hypothetical', byLevel: { A1: 'What do you do if the ice rink is full?', A2: 'What would you do if you reached the rink and saw only 45 minutes left?', B1: 'If your airport shuttle got delayed by 90 minutes in New York, how would you spend that bonus time?', B2: 'Suppose you lost your wallet right before an airport transfer in a mega-city—what immediate sequence of steps would you take?' } },
      { id: 'nyc1-q6', type: 'Opinions', byLevel: { A1: 'Are yellow-cab snow globes cute gifts?', A2: 'Do you think $32 is fair for 45 minutes of famous ice skating?', B1: 'Do you think holiday gift shops should offer free bag checks or discounted family rates?', B2: 'Do landmark seasonal attractions risk pricing out ordinary local families in favour of affluent tourists?' } },
      { id: 'nyc1-q7', type: 'Recommendations', byLevel: { A1: 'What warm food is nice in cold New York?', A2: 'What advice would you give a tourist visiting Rockefeller Center for the first time?', B1: 'What top 3 time-saving tricks should travelers use in crowded December cities?', B2: 'What single budgeting mindset saves travelers the most stress in notoriously expensive global capitals?' } },
      { id: 'nyc1-q8', type: 'Future Plans', byLevel: { A1: 'What souvenir do you want from New York?', A2: 'If you spent 24 hours in New York in December, what three spots are on your list?', B1: 'Plan a 3-hour budget-friendly winter walking loop in any major city you want to visit.', B2: 'How would you structure a two-day holiday layover in New York to blend iconic clichés with genuine local neighbourhoods?' } },
    ],
    finalChallenge: {
      title: 'Two-Hour Midtown Quest Debrief',
      objective: 'Deliver a fast-paced spoken recap of your winning New York route, budget math, and shuttle finish.',
      requiredVocabNote: 'Use at least 4 quest terms (timed entry, queue, backpack, snow globe, shuttle, Fifth Avenue).',
      requiredGrammar: 'Include Present Simple schedule times + numbered sequence words (First, Next, Finally).',
      minIdeas: 3,
      suggestedTime: '45–60 seconds',
      byLevel: {
        A1: 'Tell your 4-step plan in clear simple English: globe, free bag, 5:00 skating, 6:30 bus!',
        A2: 'Give a 45-second summary proving how $42 and smart timing fit skating, a cousin’s gift, and the shuttle.',
        B1: 'Deliver a 1-minute debrief detailing how you solved the 55-minute queue, $12 locker trap, and Fifth Avenue window stop.',
        B2: 'Present a brisk 90-second itinerary case study balancing timed-entry scarcity, retail workarounds, and departure buffers.',
      },
    },
    teacherGuide: {
      lessonObjective: 'Practise practical time-and-budget problem solving with numbers, timetables, and sequence connectors.',
      targetVocabulary: 'Urban tourism, queues, pricing, lockers, time management.',
      grammarFocus: 'How long/much questions + Present Simple timetables + sequencing.',
      expectedOutcome: 'Students reject the 55-minute line & $12 locker, use the kiosk gift purchase for free bag storage, book 5:00 PM skating, and hit Fifth Ave.',
      suggestedTiming: '2m Prep · 4–6m Roleplay · 2m Tax Twist · 2m Debrief',
      commonMistakes: ['Writing/saying "cost $32 dollars" redundantly', 'Using "will" for fixed bus schedules instead of Present Simple', 'Forgetting to add $32+$10=$42 before ending'],
      extensionActivity: 'Give pairs 1 extra dollar-limit challenge: fit hot chocolate ($5) in by choosing a $7 souvenir instead.',
      easierAdaptation: 'Write "$45 budget · 4:30–6:30" visibly as an anchor on the whiteboard.',
      challengingAdaptation: 'Trigger the Saks Barricade + Tax Twist simultaneously.',
      assessmentFocus: 'Accuracy with numbers/time and rapid logical sequencing.',
    },
  },
  {
    id: 'nyc-2',
    cityId: 'new-york',
    title: 'The Broadway Dream',
    subtitle: 'Choosing a festive holiday show & planning a magical theater evening',
    locationSetting: 'Times Square Red-Steps TKTS Ticket Booth, New York',
    storyBriefing:
      'Neon marquees glow over snowy Times Square! Two travelers want to see a Broadway Christmas musical tonight, yet they have totally different tastes—one wants classic brassy comedy while the other dreams of sweeping ballet-style drama—and budget seats are disappearing fast.',
    communicativeGoal:
      'Compare show genres, seat views, and dinner timings, handle a partial-view ticket dilemma, and agree on one unforgettable Broadway evening.',
    roleA: {
      characterName: 'Maya Brooks',
      roleTitle: { ts: 'Student (Musical Theater Fan)', pair: 'Student A (Musical Theater Fan)' },
      appearance: { skinTone: '#8D5524', hairColor: '#161312', outfitColor: '#9333EA', accentColor: '#FBBF24', accessory: 'beret' },
      situation: 'You grew up singing big upbeat Broadway tap numbers and want high-energy comedy, sparkling costumes, and an early diner burger before curtain.',
      personalGoal: 'Agree on an upbeat festive show with clear full-stage sightlines and get into your seats 15 minutes before curtain.',
      knows: [
        '"Elf the Holiday Musical" has tap-dancing elves, bright jazz horns, and finishes at 9:30 PM.',
        'Waiter service at Ellen’s Stardust singing diner is slow (allow 65 minutes!).',
        'Mezzanine Row A gives a great view of big dance formations.',
      ],
      mustDiscover: [
        'Which show your partner prefers and why.',
        'What seats remain at half-price discount tonight.',
        'Whether there is enough time for a sit-down diner vs. quick Times Square slice before the 7:30 PM curtain.',
      ],
      secretObjective: 'Avoid side "partial-view" orchestra seats even if they are $20 cheaper, and persuade your partner to pick an upbeat comedic show.',
      possibleDifficulty: 'It is already 6:10 PM and shows start at 7:30 PM sharp—doors lock latecomers out during the opening number!',
      roleVocabulary: ['Broadway', 'curtain', 'mezzanine', 'partial view', 'comedy', 'musical'],
    },
    roleB: {
      characterName: 'Jonathan Vance',
      roleTitle: { ts: 'Teacher (Theater Critic & TKTS Advisor)', pair: 'Student B (Theater Critic & TKTS Advisor)' },
      appearance: { skinTone: '#F6D6BD', hairColor: '#4B5563', outfitColor: '#1E293B', accentColor: '#E11D48', accessory: 'glasses' },
      situation: 'You know Times Square theater seating like the back of your hand and love grand romantic winter stories with live symphony orchestras.',
      personalGoal: 'Pick a high-quality production within a sensible budget and ensure the evening isn’t ruined by missing curtain call or starving at intermission.',
      knows: [
        '"Winter Carol Symphony" (a grand holiday drama with snow effects) has 2 center-mezzanine seats at $68 each.',
        '"Elf the Holiday Musical" only has 2 side partial-view orchestra seats at $55—OR 2 full-view rear mezzanine seats at $79.',
        'Two hot classic New York pizza slices nearby take 10 minutes; a singing diner takes over an hour!',
      ],
      mustDiscover: [
        'Whether your partner refuses partial-view seats.',
        'Their strict ceiling price per ticket.',
        'Whether they are willing to trade a slow diner for a fast slice before curtain (or eat dessert after!).',
      ],
      secretObjective: 'Persuade your partner to grab quick NY pizza before the 7:30 PM show (saving time for post-show cheesecake!) and pick full-view seats over risky cheap partial views.',
      possibleDifficulty: 'Both shows sell out completely in 10 minutes as tonight’s queue wraps down the red stairs.',
      roleVocabulary: ['TKTS booth', 'intermission', 'sightline', 'orchestra', 'curtain time', 'sold out'],
    },
    rounds: [
      {
        roundNumber: 1,
        title: 'Start the Conversation',
        objective: 'Meet at the glowing Red Steps in Times Square and share your Broadway show wishes.',
        byLevel: {
          A1: {
            instruction: 'Use complete sentences to compare musical wishes and check the clock.',
            ukrainianHint: 'Підказка: Привітайтеся на Таймс-Сквер і скажіть, яке різдвяне шоу ви хочете подивитися о 7:30.',
            promptsA: [
              'Hello! Wow, Times Square is so bright!',
              'Let’s choose a Christmas show for tonight!',
              'I like funny shows with dancing and happy songs.',
              'It is 6:10 now—the shows start at 7:30!',
            ],
            promptsB: [
              'Hi! Yes, welcome to Broadway!',
              'There are two holiday shows tonight: a funny elf musical and a snowy winter story.',
              'What kind of seats do you want?',
              'Are you hungry before the show starts?',
            ],
            tip: 'Sound excited about the bright Broadway lights!',
          },
          A2: {
            instruction: 'Use the sentence starters to open the show and dinner discussion.',
            promptsA: [
              'I’m so excited to see a Broadway show! I really prefer something...',
              'Since curtain is at 7:30, do we have time to eat at...?',
              'Which shows still have good seats left at...?',
              'How expensive are the discount tickets tonight?',
            ],
            promptsB: [
              'Let’s look at the TKTS board fast before the line...',
              'One show is pure festive comedy, while the other has...',
              'Before we decide, we should think about dinner timing and...',
              'Tell me—do you care more about saving $20 or having a...?',
            ],
            tip: 'Flag both show genre and 7:30 PM timing early.',
          },
          B1: {
            instruction: 'Open the Broadway decision using these cues.',
            promptsA: [
              'Express enthusiasm for a lively tap-dance comedy and propose grabbing a burger at the singing diner first.',
            ],
            promptsB: [
              'Outline the two remaining shows on the TKTS board, raise the 6:10 PM clock pressure, and probe seat/dinner priorities.',
            ],
            tip: 'Highlight why waiting too long risks a sell-out.',
          },
          B2: {
            instruction: 'Launch a lively, culturally informed debate over Broadway taste, sightlines, and pre-theater pacing.',
            promptsA: [
              'Pitch an exuberant musical comedy under the bright Times Square neon while advocating a classic sit-down pre-show diner.',
            ],
            promptsB: [
              'Present tonight’s razor-thin TKTS inventory—contrasting grand orchestral spectacle with upbeat comedy—and quietly challenge the diner timeline.',
            ],
            tip: 'Sound like genuine theater lovers weighing a special night.',
          },
        },
      },
      {
        roundNumber: 2,
        title: 'Discover the Details',
        objective: 'Check partial-view warnings, exact ticket tiers ($55 / $68 / $79), and diner vs. pizza speed.',
        byLevel: {
          A1: {
            instruction: 'Ask short questions about seat views, prices, and restaurant wait times.',
            ukrainianHint: 'Підказка: Запитайте, чи видно всю сцену з дешевих місць, і скільки часу займе вечеря.',
            promptsA: [
              'What is wrong with the $55 seats?',
              'How much are good full-view seats?',
              'Can we eat at the singing restaurant in one hour?',
              'What happens if we arrive at 7:35?',
            ],
            promptsB: [
              'The $55 seats are on the side—you miss some of the stage!',
              'Full-view seats are $79 for the comedy, or $68 for the winter story.',
              'No! That diner is too slow—pizza takes ten minutes!',
              'If you are late at 7:35, the doors stay locked!',
            ],
            tip: 'Compare $55 partial view vs. $79 full view clearly.',
          },
          A2: {
            instruction: 'Exchange details on sightlines, prices, and pre-theater eating times.',
            promptsA: [
              'Could you explain what "partial view" means for a big dance show?',
              'Why is the singing diner risky before a 7:30 curtain?',
              'Does "Winter Carol Symphony" have any funny moments or music?',
              'Is rear mezzanine really good enough to see the costumes?',
            ],
            promptsB: [
              'Partial view means a speaker or wall blocks one side of the stage!',
              'Waiter service takes 65 minutes, so you could get locked out at...',
              'It has a huge live orchestra and snowfall, though it’s more dramatic than...',
              'At $79, rear mezzanine lets you see the whole stage cleanly without...',
            ],
            tip: 'Connect "diner takes 65 mins" to "doors lock at 7:30 PM".',
          },
          B1: {
            instruction: 'Ask 3 targeted questions and clarify one misconception about seating or dining.',
            promptsA: [
              'Probe how severely partial-view seats cut off choreography.',
              'Clarify the price gap ($55 vs. $68 vs. $79) and show end times.',
              'Question why fast food beats a memorable singing diner.',
            ],
            promptsB: [
              'Detail the 65-minute diner bottleneck vs. 10-minute pizza + post-show cheesecake option.',
              'Clarify full-view mezzanine geometry vs. blocked side orchestra seats.',
            ],
            tip: 'Weigh experience quality per dollar, not just raw ticket price.',
          },
          B2: {
            instruction: 'Dissect sightline compromises, late-seating theater rules, and opportunity costs.',
            promptsA: [
              'Scrutinize mezzanine distance against orchestra proximity, challenge whether dramatic fare feels truly festive, and weigh dining rush risks.',
            ],
            promptsB: [
              'Demonstrate why false-economy partial views ruin choreography, argue against pre-curtain diner gridlock, and sweeten the deal with post-show cheesecake.',
            ],
            tip: 'Use theater vocabulary naturally ("sightlines", "late-seating hold", "acoustic sweep").',
          },
        },
      },
      {
        roundNumber: 3,
        title: 'Negotiate and Solve the Problem',
        objective: 'Compromise on show choice, reject partial-view seats, and accept pizza-first / dessert-later timing.',
        byLevel: {
          A1: {
            instruction: 'Compromise happily on food timing and full-view tickets.',
            ukrainianHint: 'Підказка: Домовтеся на добрі місця без перешкод, швидку піцу до шоу і торт після вистави!',
            promptsA: [
              'OK, no partial-view seats—I want to see every dancer!',
              'Let’s eat quick New York pizza now so we aren’t late!',
              'Can we pay $79 for full-view comedy seats?',
              'Then cheesecake after the show at 9:30!',
            ],
            promptsB: [
              'Yes! Full view is much better than missing half the stage!',
              'Pizza now + comedy musical + post-show cheesecake is a dream plan!',
              'We also save time by skipping the slow diner.',
              'Let’s get in line right now!',
            ],
            tip: 'Notice how moving dessert to 9:30 PM satisfies everyone!',
          },
          A2: {
            instruction: 'Use negotiation starters to pick the right show, seats, and two-part food plan.',
            promptsA: [
              'I definitely refuse partial-view seats because dancing needs...',
              'How about splitting the difference: upbeat comedy musical now, if we skip the slow diner for...',
              'I promise to eat fast pizza in 15 minutes so we get to our seats by...',
              'Would you be happy with rear mezzanine if we get cheesecake at 9:45?',
            ],
            promptsB: [
              'Agreed—skipping cheap blocked seats saves the whole evening!',
              'Quick pizza + 7:15 seat arrival removes all late-door stress.',
              'And since comedy ends at 9:30, we can visit a bright Broadway bakery afterwards!',
              'Wait—or what if we look at $68 center mezzanine for the symphony show? Let’s decide cleanly!',
            ],
            tip: 'Stand firm on full-view seats and arriving 15 minutes early!',
          },
          B1: {
            instruction: 'Present a well-reasoned Broadway trade-off, address objections, and lock in a cohesive evening.',
            promptsA: [
              'Justify paying $79 for full-view comedy mezzanine rather than gambling on $55 blocked views.',
              'Accept quick pizza before curtain so you sit peacefully by 7:15 PM.',
            ],
            promptsB: [
              'Confirm rejection of partial-view seats and enforce fast pre-show slices + post-show café dessert.',
              'Test whether comedy brightness or $68 symphony value wins final consensus.',
            ],
            tip: 'State the reason behind every yes or no.',
          },
          B2: {
            instruction: 'Balance budget sensibility, genre preference, sightline integrity, and pacing without stalling in line.',
            promptsA: [
              'Make the persuasive case for lively comic relief on Christmas Eve—paying the modest premium for unobstructed mezzanine views while yielding on the sit-down burger.',
            ],
            promptsB: [
              'Concede the upbeat genre if full-view seats are locked immediately, enforcing strict 10-minute pizza pacing and upgrading the post-curtain finale to late-night cheesecake.',
            ],
            tip: 'Reach decisive consensus before the booth runs out of tickets!',
          },
        },
      },
      {
        roundNumber: 4,
        title: 'Reach an Agreement',
        objective: 'Confirm your exact Broadway tickets, pizza stop, seat-by-7:15 rule, and post-show dessert.',
        byLevel: {
          A1: {
            instruction: 'Summarize your Broadway night clearly before buying tickets.',
            ukrainianHint: 'Підказка: Підсумуйте: повний огляд, швидка піца, в залі о 7:15, солодке після шоу!',
            promptsA: [
              'So: full-view comedy tickets, quick pizza, inside the theater at 7:15!',
              'And cheesecake at 9:30 after the show!',
              'Thank you—this will be magical!',
            ],
            promptsB: [
              'Yes! Great seats, great food, zero stress!',
              'Here comes the ticket window—let’s buy them now!',
              'Enjoy Broadway and Merry Christmas!',
            ],
            tip: 'Keep the close upbeat and clear!',
          },
          A2: {
            instruction: 'Recap your show, seat section, snack timing, and post-show treat.',
            promptsA: [
              'So we’re buying full-view mezzanine tickets for the musical, grabbing fast pizza, and arriving by 7:15.',
              'After curtain call at 9:30, we celebrate with cheesecake!',
              'I’m so glad we avoided partial-view seats!',
            ],
            promptsB: [
              'That balances both our tastes and our schedule perfectly.',
              'Step right up to the TKTS counter before they sell out!',
              'Have a dazzling Broadway night!',
            ],
            tip: 'Confirm both arrival time (7:15) and post-show time (9:30).',
          },
          B1: {
            instruction: 'Summarize the finalized theater evening, financial logic, and immediate counter move.',
            promptsA: [
              'Recap show choice, unobstructed mezzanine seating, 10-minute slice break, 7:15 arrival, and post-show dessert.',
            ],
            promptsB: [
              'Confirm counter urgency, ticket verification, and wish your partner an unforgettable Broadway holiday evening.',
            ],
            tip: 'Double-check every timing milestone cleanly.',
          },
          B2: {
            instruction: 'Deliver a crisp final theater plan noting backup in case mezzanine pairs sell out at the window.',
            promptsA: [
              'Summarize the full arc from TKTS purchase and brisk street-slice fuel to punctual 7:15 seating and 9:30 dessert.',
            ],
            promptsB: [
              'Confirm unobstructed seats first, name the $68 symphony center mezzanine as an instant Plan B at the glass if comedy pairs vanish, and celebrate.',
            ],
            tip: 'Smart theatergoers always keep a split-second Plan B at the TKTS window!',
          },
        },
      },
    ],
    plotTwists: [
      {
        id: 'nyc2-tw1',
        title: 'Last Pair Sells Right Ahead!',
        eventText: 'Two people ahead of you just bought the final full-view seats for "Elf the Holiday Musical"—only $68 center-mezzanine for "Winter Carol Symphony" remains!',
        taskA: 'Pivot smoothly! Ask what makes "Winter Carol Symphony" magical so you still get a joyful Broadway night.',
        taskB: 'Reassure your partner with the sweeping snowfall finale, giant sleigh props, and a promise to find bright festive jazz at the diner after!',
      },
      {
        id: 'nyc2-tw2',
        title: 'Surprise Coat-Check Rule',
        eventText: 'Heavy winter parkas aren’t allowed on laps in the narrow balcony—coat check costs $4 per coat in cash only!',
        taskA: 'Check spare cash or suggest carrying coats neatly folded on your arm unless rules require checking.',
        taskB: 'Verify small bills quickly so you don’t waste 8 minutes at an ATM inside the lobby.',
      },
      {
        id: 'nyc2-tw3',
        title: 'Cash-Only Pizza Oven Line',
        eventText: 'Your usual corner pizza shop has a broken card machine and a 12-person line outside!',
        taskA: 'Suggest a warm pretzel cart or grab-and-go bagel bakery two doors down so 7:15 seating stays safe.',
        taskB: 'Agree immediately and recommend the theater’s own lobby pretzel/hot cocoa option if street lines look slow.',
      },
    ],
    vocabByLevel: {
      A1: {
        essentialWords: ['show', 'stage', 'seat', 'funny', 'dance', 'song', 'pizza', 'late'],
        usefulExpressions: ['I want to see...', 'Too slow!', 'Good seats!'],
        travelPhrases: ['In Times Square', 'Inside the theater', 'After the show'],
        topicVocab: ['Broadway', 'musical', 'cheesecake'],
        challengeExpressions: ['No blocked seats!'],
      },
      A2: {
        essentialWords: ['ticket booth', 'comedy', 'drama', 'diner', 'curtain', 'orchestra', 'discount', 'cheaper'],
        usefulExpressions: ['Waiter service takes...', 'Don’t get locked out', 'Split the difference'],
        travelPhrases: ['Half-price tickets', 'Side seats', 'Before curtain'],
        topicVocab: ['tap dancing', 'balcony', 'intermission'],
        challengeExpressions: ['Worth every dollar', 'Arrive fifteen minutes early'],
      },
      B1: {
        essentialWords: ['mezzanine', 'partial view', 'sightline', 'marquee', 'latecomer', 'bottleneck', 'upbeat', 'orchestral'],
        usefulExpressions: ['A false economy', 'Trade slow dinner for...', 'Before they sell out'],
        travelPhrases: ['Red-steps booth', 'Center mezzanine', 'Pre-theater rush'],
        topicVocab: ['curtain call', 'choreography', 'stardust diner'],
        challengeExpressions: ['Save the best for after', 'Full-stage clarity'],
      },
      B2: {
        essentialWords: ['unobstructed', 'inventory', 'exuberant', 'pacing', 'opportunity cost', 'acoustics', 'spectacle', 'punctual'],
        usefulExpressions: ['At the risk of late-seating lockouts', 'Modest premium for clear sightlines', 'Instant Plan B at the window'],
        travelPhrases: ['Midtown theater district', 'TKTS discount inventory', 'Curtain-up deadline'],
        topicVocab: ['late-seating policy', 'ensemble choreography', 'symphonic score'],
        challengeExpressions: ['Preserve both atmosphere and timing', 'Curtain-side compromise'],
      },
    },
    grammarMission: {
      primaryTarget: 'Preference & Concession Clauses (I’d rather... than... / Even though... / Although...)',
      secondaryTarget: 'Comparatives with Price & Quality',
      explanation: 'Theater fans use "would rather ... than ..." and "although / even though" to weigh ticket price against seat quality and genre.',
      structures: [
        'I’d rather + verb (full-view) + than + verb (miss half the stage)',
        'Even though + X is cheaper, Y is worth it because ...',
        'Although + show A sounds fun, show B ...',
      ],
      examples: [
        'I’d rather pay $79 for clear mezzanine seats than sit in a blocked $55 corner.',
        'Even though the singing diner is famous, we don’t have 65 minutes before a 7:30 curtain.',
        'Although we eat quick pizza now, we can celebrate with cheesecake after the show!',
      ],
      speakingTask: 'Use at least two "I’d rather... than..." or "Even though / Although..." sentences while choosing your show.',
    },
    followUpQuestions: [
      { id: 'nyc2-q1', type: 'Personal Experience', byLevel: { A1: 'Have you ever been to a theater or big concert?', A2: 'What is the best musical, play, or film you watched during winter holidays?', B1: 'Tell about an evening when a live show or concert exceeded your expectations.', B2: 'How does sitting in a live theater audience change your emotional reaction compared to streaming at home?' } },
      { id: 'nyc2-q2', type: 'Preferences', byLevel: { A1: 'Do you like funny shows or serious stories?', A2: 'Would you rather eat a slow nice dinner before a show or dessert afterwards?', B1: 'Do you prefer big lively comedies with dancing or dramatic stories with orchestral music?', B2: 'When buying event tickets on a budget, do you compromise on genre or on seat sightlines first?' } },
      { id: 'nyc2-q3', type: 'Reasons', byLevel: { A1: 'Why are partial-view seats bad?', A2: 'Why do Broadway theaters lock doors when a show begins?', B1: 'Why do holiday musicals sell out faster than ordinary weekends?', B2: 'Why is live-performance etiquette (punctuality, quiet seats) essential for actors and audience alike?' } },
      { id: 'nyc2-q4', type: 'Comparisons', byLevel: { A1: 'Is a musical different from a normal movie?', A2: 'Compare eating fast New York pizza on the street with eating at a slow restaurant.', B1: 'Compare the atmosphere of a Broadway theater in New York with a classical concert hall in Vienna.', B2: 'Contrast commercial spectacle in Times Square musicals with smaller intimate community theatre.' } },
      { id: 'nyc2-q5', type: 'Hypothetical', byLevel: { A1: 'What do you do if the show you want is sold out?', A2: 'What would you do if your friend loved horror shows and you loved comedy?', B1: 'If you arrived in New York with one free evening and $70, how would you choose your entertainment?', B2: 'Suppose live theater tickets became affordable for every student once a month—how would city culture change?' } },
      { id: 'nyc2-q6', type: 'Opinions', byLevel: { A1: 'Are Broadway tickets expensive?', A2: 'Do you think same-day discount ticket booths are a great idea?', B1: 'Is it right to charge slightly lower prices for partial-view seats, or shouldn’t they be sold?', B2: 'Do dynamic ticket prices enrich the arts ecosystem or deepen cultural inequality in major cities?' } },
      { id: 'nyc2-q7', type: 'Recommendations', byLevel: { A1: 'What time should you arrive at a theater?', A2: 'What two rules should first-time Broadway visitors follow?', B1: 'What practical tips prevent dinner-and-a-show timing disasters in a busy city?', B2: 'What strategy gets the sharpest value out of last-minute theater ticket booths without sacrificing quality?' } },
      { id: 'nyc2-q8', type: 'Future Plans', byLevel: { A1: 'What kind of show do you want to watch next year?', A2: 'If you directed a school holiday show, what music and story would you choose?', B1: 'Plan a dream evening out in New York combining food, music, and winter lights.', B2: 'If you created a brand-new multicultural winter musical for Broadway, what themes and music styles would anchor it?' } },
    ],
    finalChallenge: {
      title: 'Broadway Night Pitch & Itinerary',
      objective: 'Present your agreed show, ticket math, pre-show pizza fix, and post-curtain finale smoothly.',
      requiredVocabNote: 'Use at least 4 theater terms (Broadway, mezzanine, partial view, curtain, TKTS, intermission).',
      requiredGrammar: 'Include at least 2 preference/concession structures (I’d rather... than..., Even though...).',
      minIdeas: 3,
      suggestedTime: '45–60 seconds',
      byLevel: {
        A1: 'Describe your final night in 4–5 clear sentences: which show, full-view seats, fast pizza, and 9:30 dessert.',
        A2: 'Give a 45-second summary explaining why you rejected partial views and moved dessert after the 7:30 show.',
        B1: 'Deliver a 1-minute theater briefing comparing both shows, justifying the ticket tier, and detailing the 6:10–9:45 timeline.',
        B2: 'Present a polished 90-second entertainment plan balancing artistic taste, sightline value, strict curtain pacing, and a contingency option.',
      },
    },
    teacherGuide: {
      lessonObjective: 'Weigh tastes, prices, and timing constraints using preference (would rather) and concession (although/even though) clauses.',
      targetVocabulary: 'Theater seating, genres, dining pacing, ticket negotiation.',
      grammarFocus: 'Would rather ... than ... & Although / Even though.',
      expectedOutcome: 'Students reject risky $55 partial-view seats, agree on full-view seats + show genre, swap slow diner for fast pizza + post-show dessert, and sit by 7:15 PM.',
      suggestedTiming: '2m Prep · 5m Roleplay · 2m Sell-Out Twist · 2m Final Pitch',
      commonMistakes: ['Saying "I rather to go" instead of "I’d rather go"', 'Using "but" inside the same sentence as "Although" ("Although it’s cheap, but...")', 'Misreading 7:30 curtain vs. 65m diner time'],
      extensionActivity: 'Role-play stepping up to the actual TKTS booth window and asking clearly for row/view details in 30 seconds.',
      easierAdaptation: 'Give A1/A2 learners the three price cards ($55 partial / $68 symphony / $79 comedy) visually on scrap paper.',
      challengingAdaptation: 'Trigger Twist 1 ("Comedy pairs vanish at the booth!") midway through Round 3 or 4.',
      assessmentFocus: 'Accurate preference/concession syntax and realistic timing negotiation.',
    },
  },
  {
    id: 'nyc-3',
    cityId: 'new-york',
    title: 'The Big City Decision',
    subtitle: 'Deciding how to spend your final Christmas Eve hour in New York',
    locationSetting: 'Grand Central Terminal Main Concourse Clock, New York',
    storyBriefing:
      'It is the final golden hour of the Christmas Airlines around-the-world journey! Snow sparkles outside Grand Central Terminal’s tall arched windows—you have exactly 60 minutes left before boarding the Homeward Sleigh Express, and two partners hold opposite wishes for this unforgettable last hour.',
    communicativeGoal:
      'Evaluate sentimental vs. energetic final-hour wishes, check realistic travel times under snowy Manhattan traffic, and agree on one meaningful New York farewell.',
    roleA: {
      characterName: 'Leo Hartman',
      roleTitle: { ts: 'Student (Memory & Quiet Farewell Seeker)', pair: 'Student A (Memory Seeker)' },
      appearance: { skinTone: '#F7D8C0', hairColor: '#6D4C3D', outfitColor: '#0F766E', accentColor: '#F59E0B', accessory: 'scarf' },
      situation: 'You want a warm, calm, memorable final hour: browsing the Grand Central Holiday Fair, mailing a stamped Christmas postcard home, and sipping cider under the painted star ceiling.',
      personalGoal: 'Spend your last 60 minutes peacefully inside historic Grand Central without risking missed trains or freezing winds.',
      knows: [
        'Grand Central’s Whispering Gallery arch and Holiday Craft Fair are right here inside the warm station.',
        'Your boarding gate is Track 18—only 3 minutes’ walk from the golden four-faced clock!',
        'You still have two postcards waiting to drop into the historic brass mailbox.',
      ],
      mustDiscover: [
        'Why your partner is eager to leave the warm terminal for one last outdoor dash.',
        'Whether riding up to an observation deck or Bryant Park takes too long right now.',
        'How both a little New York skyline sparkle AND warm postcard moments can fit into 60 minutes.',
      ],
      secretObjective: 'Avoid boarding a subway or taxi outside the station (snow traffic is unpredictable!), and mail your two holiday postcards before Track 18 opens.',
      possibleDifficulty: 'A light snow squall just slowed cross-town taxis to a crawl outside.',
      roleVocabulary: ['concourse', 'postcard', 'reliable', 'departure', 'gallery', 'cider'],
    },
    roleB: {
      characterName: 'Sophie Mercer',
      roleTitle: { ts: 'Teacher (Skyline & Park Explorer)', pair: 'Student B (Skyline Explorer)' },
      appearance: { skinTone: '#FBE4D2', hairColor: '#B45309', outfitColor: '#DC2626', accentColor: '#38BDF8', accessory: 'beanie' },
      situation: 'You feel bittersweet leaving New York and crave one last open-air breath of crisp Christmas snow plus a crisp skyline view before flying home.',
      personalGoal: 'Capture one iconic final outdoor memory and feel that electric New York finish without cutting Track 18 boarding dangerously close.',
      knows: [
        'Bryant Park Winter Village (with its lit tree, glass carousel, and Empire State Building view!) is ONLY a 5-minute walk straight down 42nd Street—no taxi or subway needed!',
        'Empire State Building elevator lines take 55+ minutes right now (way too risky!).',
        'A warm corner bakery next to Track 18 closes in 40 minutes.',
      ],
      mustDiscover: [
        'Exact walking time to Bryant Park vs. risky subway/observatory trips.',
        'Where your partner’s postcards need to be mailed.',
        'What time you must stand back at the Grand Central Golden Clock.',
      ],
      secretObjective: 'Walk together 5 minutes out to Bryant Park for ONE skyline photo with the Empire State view in the falling snow, then return cleanly inside with 20 minutes to spare.',
      possibleDifficulty: 'You can’t agree at first whether going outside at all is worth risking cold toes or traffic delays!',
      roleVocabulary: ['skyline', 'walking distance', 'farewell', 'observatory', 'snowfall', 'milestone'],
    },
    rounds: [
      {
        roundNumber: 1,
        title: 'Start the Conversation',
        objective: 'Stand beneath Grand Central’s starry clock, feel the final-hour emotion, and share opposite dreams.',
        byLevel: {
          A1: {
            instruction: 'Use complete sentences to open your last-hour decision in New York.',
            ukrainianHint: 'Підказка: Скажіть, що залишилась одна година до поїзда і запропонуйте, як її провести.',
            promptsA: [
              'We only have sixty minutes left in New York!',
              'Let’s stay inside warm Grand Central Terminal!',
              'I want to send two postcards and drink warm apple juice.',
              'Our train leaves from Track 18 soon.',
            ],
            promptsB: [
              'One last hour! I can’t believe the trip is ending!',
              'I want one last photo outside in the snow!',
              'Can we see the tall glowing city buildings one more time?',
              'How can we choose the best plan for sixty minutes?',
            ],
            tip: 'Make the final hour feel warm and reflective!',
          },
          A2: {
            instruction: 'Use these starters to share both your indoor and outdoor wishes.',
            promptsA: [
              'It’s hard to believe we only have one hour before...',
              'Personally, I’d like to stay warm inside because I need to...',
              'Plus, I’m worried that taking a train or taxi outside could...',
              'What were you hoping to see before we board?',
            ],
            promptsB: [
              'I know it’s snowy outside, yet I really want one last...',
              'Do you think we have time to visit Bryant Park if we just walk...?',
              'I definitely agree we shouldn’t risk going to the Empire State top because...',
              'Let’s compare how many minutes each idea takes!',
            ],
            tip: 'Contrast safety/warmth with one last outdoor photo.',
          },
          B1: {
            instruction: 'Open the final-hour negotiation using these communicative cues.',
            promptsA: [
              'Reflect on the 8-city adventure ending at Grand Central, pitch your warm craft-fair + postcard hour, and warn against snowy transit delays.',
            ],
            promptsB: [
              'Express your desire for one crisp outdoor skyline farewell photo, ruling out slow observatory towers while suggesting a fast nearby park walk.',
            ],
            tip: 'Balance sentimentality and clock discipline.',
          },
          B2: {
            instruction: 'Set a reflective yet crisp final-hour tone balancing nostalgia, winter weather, and tight boarding discipline.',
            promptsA: [
              'Acknowledge the bittersweet milestone at Grand Central’s clock, advocate an unhurried indoor farewell (mailboxes, Whispering Gallery, warm cider), and reject off-site transit risks.',
            ],
            promptsB: [
              'Articulate why one open-air glimpse of Manhattan’s winter skyline matters emotionally, immediately distinguishing reckless cross-town rides from a safe 5-minute walk down 42nd Street.',
            ],
            tip: 'Make both visions sound genuinely appealing.',
          },
        },
      },
      {
        roundNumber: 2,
        title: 'Discover the Details',
        objective: 'Compare risky observatory lines vs. 5-minute Bryant Park walk, mailbox spots, and Track 18 timing.',
        byLevel: {
          A1: {
            instruction: 'Ask short clear questions about walking time, taxis, and the mailbox.',
            ukrainianHint: 'Підказка: Дізнайтеся, скільки йти пішки до парку, чи треба метро і коли закривається пошта або пекарня.',
            promptsA: [
              'Is Bryant Park far from here?',
              'Do we need a taxi or subway?',
              'Is the Empire State Building line short?',
              'Where is the mailbox for my postcards?',
            ],
            promptsB: [
              'No! It is only five minutes on foot!',
              'No taxi, no subway—just walk straight out the door!',
              'Empire State takes almost one hour—way too slow!',
              'The brass mailbox is right here inside the terminal!',
            ],
            tip: 'Notice "5 minutes on foot" needs zero subway or taxi!',
          },
          A2: {
            instruction: 'Check exact walking minutes, observatory waits, and warm indoor stops.',
            promptsA: [
              'Wait—can we really see the Empire State skyline from Bryant Park without...?',
              'How long does it take to walk there and back in the snow?',
              'Remember I still have to drop my two postcards in the...',
              'What happens if we get back here later than 5:45?',
            ],
            promptsB: [
              'Walking there takes 5 minutes, taking photos takes 10 minutes, and walking back takes...',
              'So in just 20–25 minutes we’re back inside warm Grand Central!',
              'That leaves 35 whole minutes for your postcards, the Whispering Gallery, and...',
              'And yes, we stay 100% safe from taxi traffic!',
            ],
            tip: 'Break the 60 minutes into 25 minutes out + 35 minutes in!',
          },
          B1: {
            instruction: 'Ask 3 follow-up questions and resolve the indoor-vs-outdoor fear.',
            promptsA: [
              'Verify that no subway or cab is required to reach Bryant Park.',
              'Clarify whether snow makes the 42nd Street sidewalk slippery or slow.',
              'Ensure enough remaining time for mailbox drop, craft fair, and bakery.',
            ],
            promptsB: [
              'Rule out the 55-minute Empire State deck cleanly.',
              'Present the exact 20–25 minute walking loop leaving a safe indoor buffer before Track 18.',
            ],
            tip: 'Prove with minutes that both wishes fit comfortably!',
          },
          B2: {
            instruction: 'Test timing assumptions, sidewalk snow impact, and emotional payoffs with clarity.',
            promptsA: [
              'Challenge whether 20 minutes outdoors truly satisfies your partner without jeopardizing the Track 18 buffer or bakery closing window.',
            ],
            promptsB: [
              'Prove the math of a brisk 25-minute 42nd Street round-trip to Bryant Park (with full Empire State vista!), guaranteeing 35 unhurried indoor minutes.',
            ],
            tip: 'Let facts dismantle the fear of missing the express!',
          },
        },
      },
      {
        roundNumber: 3,
        title: 'Negotiate and Solve the Problem',
        objective: 'Combine a 20-minute walking skyline farewell with 40 indoor minutes for postcards, cider, and Track 18.',
        byLevel: {
          A1: {
            instruction: 'Agree on the 20-minute outdoor walk + 40-minute warm station finish!',
            ukrainianHint: 'Підказка: Об’єднайте обидві мрії: 20 хвилин на прогулянку до парку для фото, потім 40 хвилин всередині вокзалу!',
            promptsA: [
              'OK! Five minutes to Bryant Park, take one skyline photo, and walk right back!',
              'No taxis and no slow towers!',
              'Then we mail my postcards, try the Whispering Wall, and drink warm cider!',
              'We stand at Track 18 twenty minutes early!',
            ],
            promptsB: [
              'Yes! You keep warm and safe, and I get my snowy skyline photo!',
              'Let’s take the photo first while the snow looks pretty!',
              'Then we relax inside Grand Central before the train.',
              'Best farewell plan ever!',
            ],
            tip: 'Doing the short outdoor walk FIRST guarantees calm warmth at the end!',
          },
          A2: {
            instruction: 'Negotiate the exact split of the 60 minutes so both goals win.',
            promptsA: [
              'If we walk to Bryant Park first for 20 minutes maximum, then...',
              'That way we don’t rush my postcards or warm cider at the end!',
              'Let’s set a phone timer for 20 minutes just to be extra safe.',
              'Wait—don’t forget the bakery next to Track 18 closes in 40 minutes!',
            ],
            promptsB: [
              'Going out first and returning in 20 minutes means we still catch the bakery before it closes!',
              'We drop your postcards at the brass box on our way back to the clock.',
              'What a meaningful way to wrap up all eight Christmas cities!',
              'Zip up your coat—let’s take our final New York snapshot!',
            ],
            tip: 'Remember the bakery closes in 40 minutes—putting the park FIRST solves that too!',
          },
          B1: {
            instruction: 'Agree on sequence order, set a strict return deadline, and unite both secret goals.',
            promptsA: [
              'Accept the Bryant Park walk ONLY on foot with a strict 20-minute turnaround.',
              'Protect final 35–40 minutes inside Grand Central for mailbox drop, cider, and Whispering Gallery before Track 18.',
            ],
            promptsB: [
              'Agree to put the 20-minute Bryant Park photo first so you return comfortably before the bakery closes and give 20 minutes’ boarding cushion.',
            ],
            tip: 'Explain why "out first, in second" beats "in first, out second"!',
          },
          B2: {
            instruction: 'Synthesize two contrasting travel temperaments into a flawless 60-minute grand finale.',
            promptsA: [
              'Turn cautious time-management into harmony: demand a hard 20-minute turnaround and cashless-free pedestrian corridor so indoor postcards and cider unfold stress-free.',
            ],
            promptsB: [
              'Prove that knocking out the Bryant Park snow-skyline vista immediately prevents bakery closure disappointment and preserves a 20-minute golden-clock buffer.',
            ],
            tip: 'Celebrate how neither partner loses their core memory.',
          },
        },
      },
      {
        roundNumber: 4,
        title: 'Reach an Agreement',
        objective: 'Toast your 8-city adventure, confirm the 20/40 timeline, and step toward the snowy Grand Central doors.',
        byLevel: {
          A1: {
            instruction: 'Confirm the final plan and celebrate your trip around the world!',
            ukrainianHint: 'Підказка: Підсумуйте останні 60 хвилин і рушайте до дверей вокзалу!',
            promptsA: [
              'Twenty minutes: walk to Bryant Park and take a skyline photo!',
              'Then back inside for postcards, bakery snacks, and Track 18!',
              'Thank you for a wonderful trip around the world!',
            ],
            promptsB: [
              'All eight cities complete! Ready for one snowy New York photo?',
              'Coats buttoned, scarves on—let’s go!',
              'Merry Christmas around the world!',
            ],
            tip: 'Speak warmly—this is the close of the whole journey!',
          },
          A2: {
            instruction: 'Summarize the 20/40 final hour and reflect on your trip.',
            promptsA: [
              'So: brisk 20-minute walk to Bryant Park first, then 40 cozy minutes for postcards, cider, and Track 18.',
              'No risky traffic and no missing our flight home!',
              'It has been amazing traveling the globe with you!',
            ],
            promptsB: [
              'We get iconic New York snow AND calm Grand Central magic!',
              'Let’s check our watches—20 minutes starting now!',
              'Homeward Sleigh Express, here we come!',
            ],
            tip: 'Include a reflective compliment to your travel partner.',
          },
          B1: {
            instruction: 'Summarize the finalized sequence, buffer safety, and emotional highlight of New York.',
            promptsA: [
              'Recap the 20-minute pedestrian walk to Bryant Park, postcard mail drop, Whispering Gallery moment, bakery pickup, and early Track 18 arrival.',
            ],
            promptsB: [
              'Confirm strict turnaround discipline, reflect briefly on visiting 8 Christmas cities, and step toward 42nd Street together.',
            ],
            tip: 'End with genuine seasonal warmth.',
          },
          B2: {
            instruction: 'Deliver an articulate farewell agreement blending crisp clock awareness with end-of-journey reflection.',
            promptsA: [
              'Confirm the phased 20/40 timetable—zero transit exposure, bakery catch before close, unhurried mail drop, and poised boarding at Track 18.',
            ],
            promptsB: [
              'Seal the deal with a heartfelt reflection on what made this 8-city English journey unforgettable before heading into the 42nd Street snow.',
            ],
            tip: 'A classy, warm ending fitting the final mission of the entire game!',
          },
        },
      },
    ],
    plotTwists: [
      {
        id: 'nyc3-tw1',
        title: 'Whispering Gallery Line',
        eventText: 'A school choir stops right under Grand Central’s famous Whispering Gallery arch for a joyful 10-minute flash carol!',
        taskA: 'Listen for 2 minutes to soak in the magic, then gently nudge your partner toward Track 18 so you still board calmly.',
        taskB: 'Enjoy the surprise harmonies and trade one quick warm postcard wish right beside the arch.',
      },
      {
        id: 'nyc3-tw2',
        title: 'Heavy Snow Gusts Outside',
        eventText: 'Just as you reach the Grand Central doors, snowy gusts pick up—making even 5 blocks feel freezing without gloves!',
        taskA: 'Suggest a 4-minute peek right outside the grand facade steps for a snowy skyline glimpse, then dive straight back into the warm craft fair!',
        taskB: 'Adapt gracefully: snap your snowy street photo right beneath Grand Central’s glowing 42nd Street clock and save toes from the gale.',
      },
      {
        id: 'nyc3-tw3',
        title: 'Bonus Upgrade Voucher!',
        eventText: 'The Homeward Sleigh Express conductor waves and announces a 15-minute bonus boarding lounge with free hot chocolate for anyone already stamped at all 8 cities!',
        taskA: 'Celebrate! Use 5 unhurried minutes at the craft fair for one tiny wooden ornament before heading into the lounge.',
        taskB: 'Enjoy relaxed photo browsing on your phone with warm lounge cocoa waiting ahead at Track 18.',
      },
    ],
    vocabByLevel: {
      A1: {
        essentialWords: ['hour', 'clock', 'train', 'snow', 'warm', 'walk', 'photo', 'postcard'],
        usefulExpressions: ['Five minutes on foot', 'Stay warm!', 'See you on the train!'],
        travelPhrases: ['Grand Central', 'Track 18', 'Out the door'],
        topicVocab: ['skyline', 'mailbox', 'apple juice'],
        challengeExpressions: ['Safe and on time!'],
      },
      A2: {
        essentialWords: ['terminal', 'farewell', 'walking distance', 'traffic', 'bakery', 'craft fair', 'mailbox', 'cider'],
        usefulExpressions: ['On foot is safer', 'In twenty minutes max', 'Don’t miss the train'],
        travelPhrases: ['Straight down 42nd Street', 'Golden clock', 'Boarding gate'],
        topicVocab: ['Empire State view', 'Winter Village', 'souvenir'],
        challengeExpressions: ['Combine both dreams!', 'Twenty minutes early'],
      },
      B1: {
        essentialWords: ['concourse', 'bittersweet', 'turnaround', 'unpredictable', 'buffer', 'milestone', 'observatory', 'pedestrian'],
        usefulExpressions: ['Break the hour into...', 'Zero transit risk', 'On condition that we turn back...'],
        travelPhrases: ['Walking-distance skyline vista', 'Historic brass mailbox', 'Whispering Gallery'],
        topicVocab: ['starry ceiling', 'snow squall', 'final boarding'],
        challengeExpressions: ['A peaceful grand finale', 'Out first, in second'],
      },
      B2: {
        essentialWords: ['bittersweet', 'culmination', 'pedestrian corridor', 'cushion', 'unhurried', 'gridlock', 'temperament', 'vista'],
        usefulExpressions: ['Capture the essence without the risk', 'Hard twenty-minute turnaround', 'Zero subway exposure'],
        travelPhrases: ['42nd Street pedestrian loop', 'Star-vaulted concourse', 'Final boarding threshold'],
        topicVocab: ['architectural landmark', 'holiday craft market', 'seasonal nostalgia'],
        challengeExpressions: ['Harmonize opposite travel instincts', 'Fitting end to eight cities'],
      },
    },
    grammarMission: {
      primaryTarget: 'Second Conditional & Hypothetical Decisions (If we took a cab, we would...)',
      secondaryTarget: 'Time & Sequence Synthesis across Tenses (Past memories + Present choice + Future departure)',
      explanation: 'Evaluating the final hour blends hypothetical risks ("If we went up the tower, we’d miss Track 18") with concrete time plans and past trip reflections.',
      structures: [
        'If we + Past Simple, we would / wouldn’t + base verb',
        'We have already visited ... (Present Perfect reflection)',
        'By doing X first, we will still have time to ...',
      ],
      examples: [
        'If we took a taxi in this snow, we would get stuck in Midtown traffic.',
        'We have already explored seven amazing Christmas cities together!',
        'By walking to Bryant Park first, we will return cleanly before the bakery closes.',
      ],
      speakingTask: 'Combine one reflection about your 8-city journey with one conditional warning and your final 60-minute plan.',
    },
    followUpQuestions: [
      { id: 'nyc3-q1', type: 'Personal Experience', byLevel: { A1: 'Which city in this trip was your favourite?', A2: 'What small travel moment (a postcard, a snack, or a view) stays in your memory longest?', B1: 'Tell about the best final hour you have ever spent before leaving a great city.', B2: 'Why do the final hours of a journey often hold disproportionate emotional weight?' } },
      { id: 'nyc3-q2', type: 'Preferences', byLevel: { A1: 'Do you like quiet stations or snowy parks?', A2: 'At the end of a trip, do you prefer rushing to see one more sight or relaxing calmly?', B1: 'When travelling with a partner, are you usually the cautious planner or the spontaneous explorer?', B2: 'Do souvenirs and postcards still matter in an era of instant smartphone photography?' } },
      { id: 'nyc3-q3', type: 'Reasons', byLevel: { A1: 'Why is walking safer than a car in snow?', A2: 'Why is a 20-minute safety margin important before boarding?', B1: 'Why can trying to pack "one giant attraction" into the final hour ruin an otherwise wonderful trip?', B2: 'Why do physical landmarks like Grand Central’s clock evoke stronger nostalgia than modern airport gates?' } },
      { id: 'nyc3-q4', type: 'Comparisons', byLevel: { A1: 'Compare London’s station with New York’s station.', A2: 'Compare mailing a real paper postcard with sending a photo on your phone.', B1: 'Compare how winter holidays felt across all eight destinations from London to New York.', B2: 'Contrast northern traditional snowy markets (Vienna/Lapland) with southern beach warmth (Sydney/Rio) and neon mega-cities (Tokyo/New York).' } },
      { id: 'nyc3-q5', type: 'Hypothetical', byLevel: { A1: 'What would you buy with your last ten dollars?', A2: 'If you missed the last express train by 5 minutes, what would you do?', B1: 'If you could add a 9th destination to Christmas Airlines, which city would you add and why?', B2: 'Suppose you had to write a 3-sentence postcard summarizing human warmth across all eight holiday destinations—what would it say?' } },
      { id: 'nyc3-q6', type: 'Opinions', byLevel: { A1: 'Is New York a cool place to end a trip?', A2: 'Do you agree that a good friend compromise makes travel better than going alone?', B1: 'Do you think slow indoor experiences (cafés, crafts, postcards) count just as much as famous outdoor viewpoints?', B2: 'What makes someone a genuinely generous travel companion when fatigue and time pressure peak?' } },
      { id: 'nyc3-q7', type: 'Recommendations', byLevel: { A1: 'What advice helps people not miss trains?', A2: 'What one golden rule should travelers follow during their last hour in a big city?', B1: 'What practical habits help different travel personalities enjoy the last day of a shared trip?', B2: 'What blueprint would you recommend to travelers trying to balance "checklist landmarks" against unplanned human connection?' } },
      { id: 'nyc3-q8', type: 'Future Plans', byLevel: { A1: 'Where will you go on your next real holiday?', A2: 'Who would you send a real holiday postcard to next December?', B1: 'Looking ahead to next winter, what English-speaking trip or festival experience would you like to try?', B2: 'Reflecting on your progress across this world adventure, what real-world English speaking situation do you feel readiest to tackle next?' } },
    ],
    finalChallenge: {
      title: 'Grand World-Tour Farewell Toast',
      objective: 'Deliver a heartfelt closing reflection uniting your final 60-minute New York plan with highlights from across the 8-city adventure.',
      requiredVocabNote: 'Use at least 4 New York farewell terms (concourse, walking distance, skyline, postcard, buffer, milestone).',
      requiredGrammar: 'Include 1 Present Perfect memory + 1 Second Conditional + your 20/40 final timetable.',
      minIdeas: 4,
      suggestedTime: '60–90 seconds',
      byLevel: {
        A1: 'Say 5–6 happy sentences: your last-hour plan in New York (park photo + postcards + Track 18) and your favourite city from the trip!',
        A2: 'Give a 45–60 second farewell speech summarizing the 20/40 New York plan and naming 2 favourite cities you visited.',
        B1: 'Deliver a 1-minute farewell toast combining why the Bryant Park + Grand Central compromise works, a key memory from earlier cities, and Track 18 readiness.',
        B2: 'Present a polished 90-second culminating monologue synthesizing traveler temperament compromise, risk management in winter traffic, and thematic reflections across all 8 cities.',
      },
    },
    teacherGuide: {
      lessonObjective: 'Culminate the entire world journey by balancing opposite travel styles, evaluating time risk with conditionals, and reflecting across all 8 cities.',
      targetVocabulary: 'Urban terminals, spatial distance, time buffers, reflective travel memory.',
      grammarFocus: 'Second Conditional (risk), Present Perfect (journey reflection), future sequence.',
      expectedOutcome: 'Students reject high-risk transit/towers, walk 5 minutes to Bryant Park first (20 min max), and reserve 40 warm indoor minutes for postcards, cider, and Track 18.',
      suggestedTiming: '2m Prep · 5m Roleplay · 2m Twist · 3m Grand Farewell Toast',
      commonMistakes: ['Using "would" inside the "if" clause ("If we would take...")', 'Forgetting irregular past participles in Present Perfect ("have saw")', 'Putting indoor calm before outdoor walk and missing bakery cutoff'],
      extensionActivity: 'Have students write an actual 3-line imaginary holiday postcard from Grand Central Terminal to their teacher or classmate.',
      easierAdaptation: 'Provide a visual 60-minute pie/timeline split (20m out · 40m in) to anchor A1/A2 learners.',
      challengingAdaptation: 'Ask B2 learners to weave at least 3 earlier cities (e.g., Vienna, Tokyo, Rio) organically into their final toast.',
      assessmentFocus: 'Fluid transitions across past, present, and conditional reasoning plus heartfelt final fluency.',
    },
  },
];
