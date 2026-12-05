import { MissionData } from '../types/adventure';

export const TOKYO_SYDNEY_MISSIONS: MissionData[] = [
  /* ===================== TOKYO (3 MISSIONS) ===================== */
  {
    id: 'tok-1',
    cityId: 'tokyo',
    title: 'Lost in Tokyo',
    subtitle: 'Navigating bright Christmas illuminations & finding a friend’s gift spot',
    locationSetting: 'Shiodome & Roppongi Winter Illumination District, Tokyo',
    storyBriefing:
      'You step out of a bustling Tokyo station into a dazzling sea of blue and gold Christmas illuminations for a gift swap—only to realize there are multiple glowing plazas and your phone battery is dropping fast!',
    communicativeGoal:
      'Describe nearby landmarks unambiguously, clarify which plaza you are in, agree on a foolproof meeting point before battery death, and complete the gift swap.',
    roleA: {
      characterName: 'Kenji Sato',
      roleTitle: { ts: 'Student (Lost Traveler)', pair: 'Student A (Lost Traveler)' },
      appearance: { skinTone: '#F5D0B5', hairColor: '#1E1B18', outfitColor: '#2B6CB0', accentColor: '#F43F5E', accessory: 'headphones' },
      situation: 'You emerged from Exit B3 carrying a small wrapped gift bag with a crimson bow, surrounded by glittering LED trees.',
      personalGoal: 'Find your friend without draining your last 8% phone battery or getting swept into the wrong crowd.',
      knows: [
        'You can see a tall glowing red-and-white tower directly to your right, plus a bakery sign reading "Hoshi Bakery".',
        'Your phone battery is at 8%—you have maybe 3 minutes of call time left.',
        'You have a wrapped box of Yuzu-scented hand cream and a holiday card in your bag.',
      ],
      mustDiscover: [
        'Whether your friend is near the same tower or at a different light plaza.',
        'Which exact numbered exit or unmistakable landmark you should walk toward.',
        'A backup plan in case your phone shuts off mid-walk.',
      ],
      secretObjective: 'Agree on a "Wait for 5 minutes at a specific numbered sign" backup rule in case your phone dies, AND ask for a hot green-tea vending machine spot nearby!',
      possibleDifficulty: 'Two different plazas both have blue-and-gold light tunnels, causing initial confusion.',
      roleVocabulary: ['landmark', 'exit sign', 'tower', 'battery', 'light tunnel', 'backup plan'],
    },
    roleB: {
      characterName: 'Yuki Tanaka',
      roleTitle: { ts: 'Teacher (Tokyo Local Friend)', pair: 'Student B (Tokyo Local Friend)' },
      appearance: { skinTone: '#F7D7C2', hairColor: '#1F1B24', outfitColor: '#7E22CE', accentColor: '#38BDF8', accessory: 'scarf' },
      situation: 'You are waiting near the arched violet light tunnel holding a Tokyo Christmas cake box for your friend.',
      personalGoal: 'Diagnose which exit your friend used, give crystal-clear step-by-step directions, and lock in an unmistakable meeting landmark.',
      knows: [
        'Exit B3 opens facing Tokyo Tower and Hoshi Bakery—just 3 minutes south of your arched violet tunnel!',
        'People often confuse the East Blue Tunnel with the South Violet Arch near Exit A1.',
        'A bright clock sculpture ("Starlight Clock") stands right beside Exit A1, plus a warm beverage machine.',
      ],
      mustDiscover: [
        'Every concrete landmark (shop names, tower direction, exit letter/number) your partner can actually see.',
        'How much phone battery they have left.',
        'How fast they can walk through the evening crowd.',
      ],
      secretObjective: 'Guide your partner away from the crowded musical light show bottleneck using the side walkway, and confirm the Starlight Clock at Exit A1 as the final rendezvous.',
      possibleDifficulty: 'A synchronized light-and-music show just started, drawing hundreds of people onto the main path.',
      roleVocabulary: ['concourse', 'side walkway', 'clock sculpture', 'bottleneck', 'exit A1', 'rendezvous'],
    },
    rounds: [
      {
        roundNumber: 1,
        title: 'Start the Conversation',
        objective: 'Connect on the phone quickly, mention the 8% battery urgency, and state where you appear to be.',
        byLevel: {
          A1: {
            instruction: 'Use simple models to say hello, tell your battery level, and describe what you see.',
            ukrainianHint: 'Підказка: Скажіть, що бачите вежу і пекарню, а телефон скоро розрядиться (8%).',
            promptsA: [
              'Hello Yuki! Merī Kurisumasu!',
              'I am lost in the bright Christmas lights!',
              'My phone battery is very low—only 8%!',
              'I see a big tower and Hoshi Bakery.',
            ],
            promptsB: [
              'Hi Kenji! Don’t worry—stay right there!',
              '8%! OK, let’s talk fast and clearly!',
              'Which station exit did you use?',
              'Do you see blue lights or purple lights?',
            ],
            tip: 'Mention the 8% battery immediately so both speakers act fast!',
          },
          A2: {
            instruction: 'Explain the low battery, mention your exit, and start sharing landmarks.',
            promptsA: [
              'Hey! There are so many Christmas lights here that I...',
              'My phone is at 8%, so we need to pick a spot...',
              'I came out of Exit B3, and I can see a...',
              'Where are you waiting right now?',
            ],
            promptsB: [
              'Good thing you called! I’m holding our Christmas cake near...',
              'Don’t look at "blue lights"—tell me shop names and...',
              'Exit B3 is actually very close to me!',
              'Let’s check which path is less crowded.',
            ],
            tip: 'Use concrete landmarks, not just "pretty lights"!',
          },
          B1: {
            instruction: 'Report your disorientation, flag the 8% battery constraint, and cite specific landmarks.',
            promptsA: [
              'Explain you emerged from Exit B3 and list three unmistakable landmarks you can see.',
              'Flag the 8% battery limit so you agree quickly.',
            ],
            promptsB: [
              'Pinpoint their position from Exit B3 + Hoshi Bakery and reject vague light descriptions.',
              'Warn them about the crowded music show ahead.',
            ],
            tip: 'Keep details crisp—no wasted words!',
          },
          B2: {
            instruction: 'Triage spatial disorientation briskly before the battery dies.',
            promptsA: [
              'Establish the 8% battery clock immediately, anchor your location via Exit B3, Tokyo Tower, and Hoshi Bakery, and ask for unambiguous routing.',
            ],
            promptsB: [
              'Cut through visual clutter, triangulate their Exit B3 coordinates, and flag the impending music-show crowd bottleneck.',
            ],
            tip: 'Sound calm, focused, and spatially sharp.',
          },
        },
      },
      {
        roundNumber: 2,
        title: 'Discover the Details',
        objective: 'Clear up the two-tunnel confusion, trace the route to Exit A1, and note the crowd bottleneck.',
        byLevel: {
          A1: {
            instruction: 'Ask clear direction questions and check the meeting landmark.',
            ukrainianHint: 'Підказка: Запитайте, куди повернути (ліворуч/праворуч), щоб знайти годинник біля виходу A1.',
            promptsA: [
              'Is the blue tunnel near you?',
              'Which way do I walk from Hoshi Bakery?',
              'Do I turn left or turn right?',
              'What landmark is next to you?',
            ],
            promptsB: [
              'No! Skip the East Blue Tunnel—wrong place!',
              'Walk straight past Hoshi Bakery, then turn left on the quiet path!',
              'Avoid the big music show crowd!',
              'Meet me at the giant Starlight Clock by Exit A1!',
            ],
            tip: 'Repeat "Exit A1, Starlight Clock" so you don’t forget!',
          },
          A2: {
            instruction: 'Clarify which tunnel is right and ask how to avoid the music show crowd.',
            promptsA: [
              'Wait—there are two light tunnels? Which one are you at?',
              'If I walk straight from Exit B3, how long does it take?',
              'Where is the quiet side walkway you mentioned?',
              'What happens if my phone turns off?',
            ],
            promptsB: [
              'I’m at the South Violet Arch beside Exit A1 and the Starlight Clock.',
              'If you take the main square, the music show will trap you!',
              'Take the narrow side walkway behind the coffee kiosk instead.',
            ],
            tip: 'Check both the route AND the phone-death backup!',
          },
          B1: {
            instruction: 'Ask three clarifying questions to eliminate ambiguity and lock in the side route.',
            promptsA: [
              'Confirm you shouldn’t head toward the East Blue Tunnel.',
              'Ask for exact turns onto the quiet side walkway and walking duration.',
            ],
            promptsB: [
              'Clarify the Starlight Clock at Exit A1 landmark, explain how to bypass the music bottleneck, and confirm the 3-minute walk.',
            ],
            tip: 'Paraphrase the directions back to verify!',
          },
          B2: {
            instruction: 'Eliminate tunnel ambiguity, chart the bottleneck-free detour, and verify landmarks.',
            promptsA: [
              'Clarify the Blue vs. Violet tunnel distinction, trace the side walkway step by step, and double-check visual cues around Exit A1.',
            ],
            promptsB: [
              'Provide unambiguous turn-by-turn routing behind the coffee kiosk, anchor the Starlight Clock landmark, and verify comprehension.',
            ],
            tip: 'Paraphrase: "So past Hoshi Bakery, left behind the kiosk, straight to the Starlight Clock?"',
          },
        },
      },
      {
        roundNumber: 3,
        title: 'Negotiate & Solve the Problem',
        objective: 'Agree on the 5-minute phone-dead backup rule and fulfill both secret objectives.',
        byLevel: {
          A1: {
            instruction: 'Set a 5-minute waiting rule and ask about warm green tea!',
            ukrainianHint: 'Підказка: Домовтеся чекати 5 хвилин біля годинника, якщо телефон сяде, і запитайте про гарячий зелений чай.',
            promptsA: [
              'If my phone dies, wait for me 5 minutes at the Starlight Clock!',
              'I will walk on the quiet side path right now!',
              'Also, is there a hot green-tea machine near Exit A1?',
              'My hands are cold!',
            ],
            promptsB: [
              'Deal! I will stand right under the Starlight Clock for 5+ minutes!',
              'Do not go near the main music crowd!',
              'Yes! There is a warm green-tea vending machine right next to Exit A1!',
              'I’m saving the Christmas cake for us!',
            ],
            tip: 'Make sure the 5-minute backup + quiet walkway + hot tea spot are all clear!',
          },
          A2: {
            instruction: 'Confirm the backup plan, quiet path, and warm drink stop.',
            promptsA: [
              'In case my phone dies, let’s agree to wait five minutes at...',
              'I’ll definitely use the side walkway behind the kiosk.',
              'Could we grab a hot green tea from a machine once I get there?',
            ],
            promptsB: [
              'Great backup rule—I won’t move from the Starlight Clock!',
              'Remember to stay on the side path away from the music crowd.',
              'Yes, the hot beverage machine is right beside the clock!',
            ],
            tip: 'Keep the final check snappy before battery hits 1%!',
          },
          B1: {
            instruction: 'Lock in the phone-off protocol, commit to the side walkway, and confirm the tea stop.',
            promptsA: [
              'Propose the 5-minute wait rule at the Starlight Clock in case the phone shuts off.',
              'Ask where to warm up with hot canned green tea once you meet.',
            ],
            promptsB: [
              'Confirm staying anchored at Exit A1 regardless of battery, reinforce avoiding the main plaza bottleneck, and point out the vending machine.',
            ],
            tip: 'Confirm every detail cleanly in 2–3 exchanges.',
          },
          B2: {
            instruction: 'Establish a bulletproof fail-safe rendezvous protocol and handle environmental friction.',
            promptsA: [
              'Lock in a zero-phone 5-minute anchor rule at the Starlight Clock, confirm side-walkway compliance, and suggest warming up at the hot-tea machine upon arrival.',
            ],
            promptsB: [
              'Commit unconditionally to the Exit A1 clock anchor, double-check they bypass the music crowd, and welcome the green-tea warm-up before the cake.',
            ],
            tip: 'Speak crisply—your battery might drop to 1% any second!',
          },
        },
      },
      {
        roundNumber: 4,
        title: 'Reach an Agreement',
        objective: 'Confirm the final route, say see you in 3 minutes, and recap how you solved the mix-up.',
        byLevel: {
          A1: {
            instruction: 'Repeat the meeting place and hang up before the phone dies!',
            ukrainianHint: 'Підказка: Повторіть «Starlight Clock, Exit A1, 3 хвилини» і попрощайтеся!',
            promptsA: [
              'OK! Past Hoshi Bakery, left on the side path, meet at Starlight Clock, Exit A1!',
              'I have your Christmas gift ready!',
              'See you in three minutes!',
            ],
            promptsB: [
              'Perfect! I’m right under the Starlight Clock with the cake!',
              'Walk safely—see you in three minutes!',
            ],
            tip: 'End clearly and cheerfully!',
          },
          A2: {
            instruction: 'Recap the exact directions and express excitement for the gift swap.',
            promptsA: [
              'So, I’m taking the quiet side walkway to the Starlight Clock at Exit A1.',
              'See you in three minutes for our gift swap and hot tea!',
            ],
            promptsB: [
              'I’ll stay right by the clock—can’t wait to exchange gifts!',
              'Merī Kurisumasu!',
            ],
            tip: 'Repeat the final landmark one last time.',
          },
          B1: {
            instruction: 'Summarize the route, backup rule, and gift exchange smoothly.',
            promptsA: [
              'Recap your step-by-step route and the 5-minute battery-off backup rule.',
            ],
            promptsB: [
              'Confirm the Starlight Clock rendezvous and warm green-tea + cake celebration.',
            ],
            tip: 'Make the sign-off crisp before the screen goes dark!',
          },
          B2: {
            instruction: 'Close with a tight fail-safe confirmation right before battery shutdown.',
            promptsA: [
              'Confirm the exact Exit B3-to-A1 detour, restate the 5-minute anchor rule, and sign off briskly.',
            ],
            promptsB: [
              'Verify landmark lock, promise to hold the spot with the Christmas cake, and wrap up warmly.',
            ],
            tip: 'Keep the final turn ultra-clear.',
          },
        },
      },
    ],
    plotTwists: [
      {
        id: 'tok1-tw1',
        title: 'Phone Battery Hits 1%',
        eventText: 'BEEP! Your phone flashes "1% Battery Remaining — Shutting down in 20 seconds!"',
        taskA: 'Read back the exact landmark and 5-minute wait rule in one crisp sentence!',
        taskB: 'Repeat "Exit A1, Starlight Clock, side walkway behind coffee kiosk" clearly before the line clicks dead.',
      },
      {
        id: 'tok1-tw2',
        title: 'Music Show Surge Blocks Path',
        eventText: 'The synchronized winter light show starts early—hundreds of people stop right in front of the coffee kiosk!',
        taskA: 'Ask your friend if there is an indoor station concourse shortcut underground.',
        taskB: 'Direct them down Exit B3’s underground hallway straight across to Exit A1 indoors!',
      },
      {
        id: 'tok1-tw3',
        title: 'Double Starlight Sculpture',
        eventText: 'Someone tells you there is a "Moonlight Clock" near Exit C2 as well as the "Starlight Clock" at Exit A1!',
        taskA: 'Double-check the exact exit letter and number ("A1, NOT C2!").',
        taskB: 'Describe one extra unmistakable detail beside Exit A1 (e.g., the violet light arch + hot beverage machine).',
      },
    ],
    vocabByLevel: {
      A1: {
        essentialWords: ['lights', 'tower', 'bakery', 'clock', 'left', 'right', 'straight', 'tea'],
        usefulExpressions: ['I am lost!', 'My battery is low!', 'See you soon!'],
        travelPhrases: ['Exit B3', 'Exit A1', 'Side path'],
        topicVocab: ['vending machine', 'gift bag', 'cake'],
        challengeExpressions: ['Meet at the clock!'],
      },
      A2: {
        essentialWords: ['battery', 'tunnel', 'crowd', 'landmark', 'walkway', 'kiosk', 'swap', 'meet'],
        usefulExpressions: ['In case my phone dies...', 'Avoid the crowd', 'Turn left behind...'],
        travelPhrases: ['Underground hallway', 'Station exit', 'Three-minute walk'],
        topicVocab: ['Violet Arch', 'Starlight Clock', 'hot green tea'],
        challengeExpressions: ['Wait five minutes', 'Unmistakable spot'],
      },
      B1: {
        essentialWords: ['disoriented', 'unambiguous', 'bottleneck', 'concourse', 'bypass', 'backup rule', 'synchronized', 'navigation'],
        usefulExpressions: ['Just to confirm...', 'Don’t rely on...', 'Stay anchored at...'],
        travelPhrases: ['Indoor concourse', 'Exit B3 to A1', 'Synchronized display'],
        topicVocab: ['crimson bow', 'vending spot', 'plaza'],
        challengeExpressions: ['Beat the bottleneck', 'Fail-safe plan'],
      },
      B2: {
        essentialWords: ['visual clutter', 'triangulate', 'rendezvous', 'fail-safe', 'ambiguous', 'imperative', 'concourse', 'debrief'],
        usefulExpressions: ['Cut through visual clutter', 'Lock in an anchor', 'In the event of battery loss'],
        travelPhrases: ['Subterranean corridor', 'Illumination plaza', 'Station perimeter'],
        topicVocab: ['pedestrian surge', 'yuzu gift bag', 'violet canopy'],
        challengeExpressions: ['Crystal-clear routing', 'Zero guesswork'],
      },
    },
    grammarMission: {
      primaryTarget: 'Imperatives & Prepositions of Movement/Place (walk past, turn left behind, across from)',
      secondaryTarget: 'Zero/First Conditional for Backup Plans (In case..., If my phone dies...)',
      explanation: 'When guiding a lost friend with 8% battery, crisp directional prepositions and "in case" backup rules prevent confusion.',
      structures: [
        'Walk straight past ... and turn left behind ...',
        'In case my phone dies, wait at ... for ...',
        'Avoid ... because ...',
      ],
      examples: [
        'Walk straight past Hoshi Bakery and turn left behind the coffee kiosk.',
        'In case my phone dies, meet me right under the Starlight Clock at Exit A1.',
        'Take the underground concourse so you avoid the crowd bottleneck.',
      ],
      speakingTask: 'Give or confirm at least three clear movement directions and one "in case / if" backup rule.',
    },
    followUpQuestions: [
      { id: 'tok1-q1', type: 'Personal Experience', byLevel: { A1: 'Did you ever get lost in a big city or shop?', A2: 'Have you ever lost your way while meeting a friend? What happened?', B1: 'Tell about a time navigation went wrong or your phone battery died at an awkward moment.', B2: 'Describe a moment when navigating an unfamiliar city taught you to rely on observation over GPS.' } },
      { id: 'tok1-q2', type: 'Preferences', byLevel: { A1: 'Do you like big cities or small towns?', A2: 'Do you prefer using phone maps or asking local people for directions?', B1: 'When exploring a huge city like Tokyo, do you enjoy the bright energy or find crowds tiring?', B2: 'Do you prefer navigating independently with maps or planning exact landmark meetups beforehand?' } },
      { id: 'tok1-q3', type: 'Reasons', byLevel: { A1: 'Why is "near the blue lights" a bad meeting spot?', A2: 'Why is a numbered station exit better than "near the Christmas lights"?', B1: 'Why do people underestimate how confusing crowded festivals look at night?', B2: 'Why is establishing a "no-phone backup protocol" smart in massive transit hubs?' } },
      { id: 'tok1-q4', type: 'Comparisons', byLevel: { A1: 'Is daytime easier than nighttime to find places?', A2: 'Compare giving directions in your hometown with giving directions in a huge station.', B1: 'Compare navigating outdoors in winter illuminations versus using indoor underground walkways.', B2: 'Contrast modern GPS-dependent travel with landmark-based spatial awareness.' } },
      { id: 'tok1-q5', type: 'Hypothetical', byLevel: { A1: 'What do you do if your phone stops?', A2: 'If your phone died completely in a foreign city, how would you find your hotel or friend?', B1: 'If you met a lost tourist who didn’t speak the local language well, how would you help them?', B2: 'Suppose two friends entered a crowded plaza from opposite ends with zero cell signal—how could they maximize their chance of meeting?' } },
      { id: 'tok1-q6', type: 'Opinions', byLevel: { A1: 'Are hot drink machines good in winter?', A2: 'Do you think hot canned drinks in Tokyo vending machines are a clever idea?', B1: 'Should big public light festivals mark clear color-coded meeting zones for families?', B2: 'Do massive urban light displays enhance community joy or create stressful sensory overload?' } },
      { id: 'tok1-q7', type: 'Recommendations', byLevel: { A1: 'What should you carry when you travel?', A2: 'What advice would you give a friend before going to a huge city at night?', B1: 'What three habits keep friends from losing each other at busy concerts or markets?', B2: 'What practical navigation strategies should travelers use in mega-stations like Tokyo or Shinjuku?' } },
      { id: 'tok1-q8', type: 'Future Plans', byLevel: { A1: 'Do you want to visit Tokyo in winter?', A2: 'What famous place in Tokyo would you like to visit first?', B1: 'If you visited Tokyo next December, what gift would you bring for a local friend?', B2: 'How would you prepare for an evening exploring Tokyo’s winter illumination districts?' } },
    ],
    finalChallenge: {
      title: 'Tokyo Navigation & Meetup Debrief',
      objective: 'Explain where you started, why the light tunnels caused confusion, and the exact route & backup plan that reunited you.',
      requiredVocabNote: 'Use at least 4 navigation words (e.g. Exit B3, bottleneck, Starlight Clock, side walkway, battery).',
      requiredGrammar: 'Include 2 directional prepositions and 1 "in case / if" backup sentence.',
      minIdeas: 3,
      suggestedTime: '45–60 seconds',
      byLevel: {
        A1: 'Tell the story in 4–5 simple sentences: Exit B3, 8% battery, quiet path, Starlight Clock, and hot tea.',
        A2: 'Give a 45-second recap of how you solved the two-tunnel confusion and met at Exit A1.',
        B1: 'Deliver a 1-minute debrief detailing landmark triangulation, crowd-avoidance routing, and the phone-off protocol.',
        B2: 'Present a crisp 90-second summary highlighting unambiguous spatial cues, bottleneck detouring, and fail-safe planning.',
      },
    },
    teacherGuide: {
      lessonObjective: 'Practise urgent landmark clarification, directional prepositions, and fail-safe meetup agreements.',
      targetVocabulary: 'Urban landmarks, station exits, crowds, directions, battery urgency.',
      grammarFocus: 'Imperatives, prepositions of movement, and "in case / if" backup clauses.',
      expectedOutcome: 'Students reject vague light descriptions, use Exit B3 -> side path/underground -> Exit A1 Starlight Clock, and set a 5-min battery-off rule.',
      suggestedTiming: '2m Role Prep · 5m 4-Round Call · 2m Twist · 2m Debrief',
      commonMistakes: ['Saying "Go straightly"', 'Confusing "left" and "right" under fast speech', 'Giving vague directions ("near the pretty lights")'],
      extensionActivity: 'Draw a 30-second quick map of Exit B3, Hoshi Bakery, the bottleneck, and Exit A1 on scratch paper.',
      easierAdaptation: 'Write "Exit B3 -> Bakery -> Side Path -> Exit A1 Clock" as 4 stepping stones for A1.',
      challengingAdaptation: 'Trigger "Phone Battery Hits 1%" mid-Round 2 at B2!',
      assessmentFocus: 'Precision of landmarks, clear movement prepositions, and calm urgency.',
    },
  },
  {
    id: 'tok-2',
    cityId: 'tokyo',
    title: 'The Mystery Food Challenge',
    subtitle: 'Sampling festive Japanese Christmas treats & guessing flavors',
    locationSetting: 'Festive Depachika Basement Food Hall, Ginza, Tokyo',
    storyBriefing:
      'In a sparkling Tokyo department-store food hall, you play a blindfolded/mystery tasting game with seasonal Japanese Christmas sweets—and you can only pick ONE final full box to take back to your party!',
    communicativeGoal:
      'Describe tastes, textures, and aromas vividly without spoiling labels, deduce mystery ingredients, negotiate one shared gift box, and give a verdict.',
    roleA: {
      characterName: 'Hana Kobayashi',
      roleTitle: { ts: 'Student (Food Explorer)', pair: 'Student A (Food Explorer)' },
      appearance: { skinTone: '#F7D8C4', hairColor: '#1E1B18', outfitColor: '#D94862', accentColor: '#FBBF24', accessory: 'beret' },
      situation: 'You love festive desserts and volunteered to taste two mystery sample bites and guess what’s inside before choosing a box for tonight’s gathering.',
      personalGoal: 'Describe each mystery bite accurately, discover the hidden surprise ingredients, and pick a treat all your friends will enjoy.',
      knows: [
        'You adore light, fluffy sponge cake with fresh strawberries and sweet whipped cream.',
        'You are curious about Japanese matcha (green tea) and yuzu (bright citrus), though one friend dislikes super bitter flavors.',
        'You only have budget and bag space for ONE gift box (¥2,200).',
      ],
      mustDiscover: [
        'What ingredients are hidden inside Sample A and Sample B.',
        'Whether the party box stays fresh during a 40-minute train ride.',
        'Which treat the food vendor recommends most to international guests.',
      ],
      secretObjective: 'Ask if the vendor includes an ice pack for the train ride, AND describe at least two textures (like "airy", "crispy", or "creamy") before naming the flavor!',
      possibleDifficulty: 'Sample B has an unexpected bright citrus twist that takes a moment to recognize.',
      roleVocabulary: ['texture', 'fluffy', 'citrus', 'whipped cream', 'ice pack', 'flavor'],
    },
    roleB: {
      characterName: 'Daichi Fujimoto',
      roleTitle: { ts: 'Teacher (Festive Food Host / Vendor)', pair: 'Student B (Festive Food Host / Vendor)' },
      appearance: { skinTone: '#F3CCB0', hairColor: '#242428', outfitColor: '#1F7A5C', accentColor: '#F43F5E', accessory: 'apron' },
      situation: 'You run the seasonal Christmas pastry counter in Ginza’s famous underground food hall, offering two secret holiday tasting bites.',
      personalGoal: 'Give sensory hints without giving away the answers immediately, help the taster deduce the flavors, and recommend the best travel-safe box.',
      knows: [
        'Sample A is Tokyo’s iconic Christmas Shortcake—ultra-light sponge, fresh sweet strawberries, and cloud-like whipped cream.',
        'Sample B is a crispy holiday choux puff filled with creamy white chocolate and tangy yuzu-citrus + mild sweet matcha.',
        'Christmas Shortcake needs a 1-hour cold pack (included free!), whereas the yuzu-white-chocolate tarts travel well too.',
      ],
      mustDiscover: [
        'What tastes and textures the explorer notices in each bite.',
        'Whether anyone in their friend group dislikes bitter or tart flavors.',
        'How long the box needs to travel before the party.',
      ],
      secretObjective: 'Challenge the taster to guess the hidden citrus/tea note in Sample B using clues BEFORE revealing "yuzu", and ask which treat they’d recommend to other travelers!',
      possibleDifficulty: 'Both boxes look gorgeous, yet you must steer them toward the one that suits both their friends’ tastes and train travel.',
      roleVocabulary: ['shortcake', 'yuzu citrus', 'choux puff', 'sensory hint', 'cold pack', 'verdict'],
    },
    rounds: [
      {
        roundNumber: 1,
        title: 'Start the Conversation',
        objective: 'Step up to the festive tasting counter, set the mystery game rules, and taste Sample A.',
        byLevel: {
          A1: {
            instruction: 'Use simple sentences to start the tasting game and describe Sample A.',
            ukrainianHint: 'Підказка: Спробуйте перший шматочок (торт із полуницею) і опишіть, який він на смак.',
            promptsA: [
              'Hello! I am ready for the Mystery Food Challenge!',
              'Mmm! Sample A is very soft and sweet!',
              'I taste fresh strawberries and white cream!',
              'Is it Japanese Christmas cake?',
            ],
            promptsB: [
              'Irasshaimase! Welcome to our Christmas counter!',
              'Try Sample A first—don’t look at the label!',
              'Yes! Fluffy sponge and sweet strawberries!',
              'Now are you ready for Sample B?',
            ],
            tip: 'Use expressive taste words: "soft", "sweet", "creamy"!',
          },
          A2: {
            instruction: 'Describe Sample A using "It tastes like..." and ask about Sample B.',
            promptsA: [
              'This looks amazing! Let’s try Sample A first.',
              'It feels super soft and tastes like...',
              'I think this is Japan’s famous strawberry...',
              'What makes Sample B different?',
            ],
            promptsB: [
              'Welcome! Here’s the rule: describe the texture and taste before I...',
              'Spot on! That’s our classic Christmas Shortcake.',
              'Sample B has a crispy shell and a surprise filling inside!',
            ],
            tip: 'Remember to describe textures before guessing!',
          },
          B1: {
            instruction: 'Establish the tasting challenge rules and analyze Sample A’s texture and flavor.',
            promptsA: [
              'Explain your group’s tastes and budget, then describe Sample A’s airy sponge, cream, and berry notes.',
            ],
            promptsB: [
              'Lay out the blind-tasting rules, confirm the Strawberry Shortcake, and tease Sample B’s hidden filling.',
            ],
            tip: 'Contrast texture ("airy", "light") with flavor ("sweet", "fresh").',
          },
          B2: {
            instruction: 'Set a lively culinary-tasting dynamic and evaluate Sample A like a food critic.',
            promptsA: [
              'Frame the one-box budget/travel constraint, then critique Sample A’s delicate sponge balance and light whipped cream without guessing abruptly.',
            ],
            promptsB: [
              'Set playful tasting criteria (aroma, texture, balance) and pivot smoothly from the iconic Strawberry Shortcake to the mystery Sample B.',
            ],
            tip: 'Use refined food adjectives ("airy", "delicate", "balanced").',
          },
        },
      },
      {
        roundNumber: 2,
        title: 'Discover the Details',
        objective: 'Taste Sample B, deduce the yuzu-citrus & matcha notes through clues, and check travel freshness.',
        byLevel: {
          A1: {
            instruction: 'Describe Sample B, guess the citrus/tea flavor, and ask about the train ride.',
            ukrainianHint: 'Підказка: Опишіть хрустке тістечко і вгадайте кислинку цитруса юдзу та зелений чай!',
            promptsA: [
              'Ooh! Sample B is crispy outside and creamy inside!',
              'It tastes sweet AND a little sour like lemon!',
              'Wait—is it yuzu fruit and green tea?',
              'Does the cake stay fresh on a 40-minute train?',
            ],
            promptsB: [
              'Good guess! Describe the texture—is it crispy or soft?',
              'Yes! White chocolate, bright yuzu citrus, and sweet matcha!',
              'We give a free ice pack for 60 minutes!',
              'Which one do your friends prefer?',
            ],
            tip: 'Describe TWO textures ("crispy", "creamy") before naming the flavor!',
          },
          A2: {
            instruction: 'Use sensory clues to deduce yuzu & matcha and ask about packing.',
            promptsA: [
              'Sample B is crispy on the outside and smooth inside!',
              'It has a bright lemon-like taste—is it yuzu citrus?',
              'Is the green tea flavor very bitter, or sweet?',
              'Can we carry a shortcake box on a 40-minute train?',
            ],
            promptsB: [
              'Close! Think of a fragrant Japanese winter citrus fruit!',
              'Don’t worry—our matcha cream is mild and sweet, not bitter.',
              'We include a free cold pack good for one hour!',
            ],
            tip: 'Check whether your friend who dislikes bitter tastes can eat Sample B!',
          },
          B1: {
            instruction: 'Analyze Sample B’s contrasting textures and ask three questions about ingredients and travel.',
            promptsA: [
              'Describe the crisp shell and creamy surprise before guessing yuzu + mild matcha.',
              'Check bitterness levels for your friend and ask about train refrigeration.',
            ],
            promptsB: [
              'Drop citrus hints until they identify yuzu, explain the mild white-chocolate balance, and clarify the 1-hour ice pack.',
            ],
            tip: 'Keep the guessing interactive—don’t spoil "yuzu" too fast!',
          },
          B2: {
            instruction: 'Unpack Sample B’s layered flavor profile and evaluate transport logistics.',
            promptsA: [
              'Break down mouthfeel (crisp choux vs. silky filling), deduce the aromatic yuzu zest and mellow matcha undertone, and probe cold-chain travel stability.',
            ],
            promptsB: [
              'Guide their deduction with aromatic clues, reassure them on matcha sweetness, and detail complimentary 60-minute ice-pack insulation.',
            ],
            tip: 'Use precise sensory vocabulary ("undertone", "zest", "mouthfeel").',
          },
        },
      },
      {
        roundNumber: 3,
        title: 'Negotiate & Solve the Problem',
        objective: 'Choose ONE ¥2,200 box for the party, secure the ice pack, and share your traveler recommendation.',
        byLevel: {
          A1: {
            instruction: 'Pick ONE favorite box, ask for an ice pack, and say why visitors will love it.',
            ukrainianHint: 'Підказка: Оберіть одну коробку для друзів, попросіть пакет із льодом і порадьте її туристам.',
            promptsA: [
              'We only have room for ONE box!',
              'I choose the classic Strawberry Christmas Cake!',
              'Please put a free ice pack in the bag!',
              'Visitors should try it because it is light and sweet!',
            ],
            promptsB: [
              'Great choice! Everyone loves Tokyo Strawberry Shortcake!',
              'One ice pack is inside—fresh for 60 minutes!',
              'What would you tell other Christmas visitors about our treats?',
            ],
            tip: 'Check both secret objectives: ice pack asked + visitor recommendation shared!',
          },
          A2: {
            instruction: 'Compare both options for your friends and lock in one box.',
            promptsA: [
              'Since we can only buy one box, I think we should choose...',
              'Every friend likes strawberries, whereas yuzu might surprise...',
              'Could you please pack a cold pack for our 40-minute train?',
              'I’d tell travelers to try the yuzu puff first, or the cake!',
            ],
            promptsB: [
              'That fits your ¥2,200 budget and keeps everyone happy!',
              'I’ll wrap the box with a festive ribbon and ice pack right now.',
              'Thanks for sharing your honest recommendation!',
            ],
            tip: 'Explain why your final pick works for the whole group.',
          },
          B1: {
            instruction: 'Weigh crowd-pleasing safety vs. adventurous novelty and finalize your single-box pick.',
            promptsA: [
              'Compare Strawberry Shortcake (universally loved, iconic Tokyo Christmas) vs. Yuzu-Matcha Choux (memorable twist).',
              'Request an ice pack for the 40-minute train and give a helpful traveler recommendation.',
            ],
            promptsB: [
              'Validate their group-friendly reasoning, pack the complimentary cold pack, and ask for their top tip for visiting foodies.',
            ],
            tip: 'Defend your choice using clear criteria.',
          },
          B2: {
            instruction: 'Synthesize group tastes, novelty, and travel reliability into one decisive box choice.',
            promptsA: [
              'Balance the adventurous appeal of yuzu-matcha against the iconic crowd-pleasing reliability of Strawberry Shortcake, request cold-pack wrapping, and deliver a traveler verdict.',
            ],
            promptsB: [
              'Confirm the ¥2,200 festive packaging with 60-minute cold insulation and invite a nuanced endorsement for future winter visitors.',
            ],
            tip: 'Justify why the winning treat captures Christmas in Tokyo.',
          },
        },
      },
      {
        roundNumber: 4,
        title: 'Reach an Agreement',
        objective: 'Confirm your wrapped box, ice pack, and final Tokyo flavor verdict.',
        byLevel: {
          A1: {
            instruction: 'Take your cake box and say Merī Kurisumasu!',
            ukrainianHint: 'Підказка: Підсумуйте свій вибір, подякуйте за пакет із льодом і побажайте веселого Різдва.',
            promptsA: [
              'So, one Strawberry Christmas Cake with an ice pack!',
              'Sample B was a fun yuzu surprise too!',
              'Arigatō! Merī Kurisumasu!',
            ],
            promptsB: [
              'Enjoy your train ride and party!',
              'Come taste more Tokyo sweets next year!',
              'Merī Kurisumasu!',
            ],
            tip: 'End cheerfully!',
          },
          A2: {
            instruction: 'Recap both mystery flavors and your final box.',
            promptsA: [
              'So, we guessed both strawberry cake and yuzu-matcha puff, and chose our favorite box!',
              'Thank you for the free ice pack and fun tasting game!',
            ],
            promptsB: [
              'Safe train ride home—your friends are going to love it!',
            ],
            tip: 'Name both flavors in your closing.',
          },
          B1: {
            instruction: 'Deliver a crisp wrap-up naming both treats, your final pick, and travel readiness.',
            promptsA: [
              'Recap the textures and flavors you discovered, why your chosen box wins for the party, and thank the vendor.',
            ],
            promptsB: [
              'Confirm the sealed box and cold pack, and wish them a festive Tokyo evening.',
            ],
            tip: 'Keep the close lively and appreciative.',
          },
          B2: {
            instruction: 'Conclude with a polished culinary takeaway ready for the train ride.',
            promptsA: [
              'Summarize the sensory contrast between both treats, confirm your group-smart pick, and sign off warmly.',
            ],
            promptsB: [
              'Ensure safe cold-packed handover and offer a gracious Ginza send-off.',
            ],
            tip: 'Leave with a vivid closing line.',
          },
        },
      },
    ],
    plotTwists: [
      {
        id: 'tok2-tw1',
        title: 'Two-Bite Mini Assortment',
        eventText: 'The vendor notices a special Holiday Duo Box (¥2,200): half Strawberry Shortcake slices + two Yuzu-Matcha Choux puffs!',
        taskA: 'Decide instantly if the Duo Box solves the "classic vs. adventurous" debate for your friends.',
        taskB: 'Explain how both parts are packed side-by-side so flavors don’t mix.',
      },
      {
        id: 'tok2-tw2',
        title: 'Longer Train Delay',
        eventText: 'A station alert on your phone says your train back to the party now takes 65 minutes instead of 40!',
        taskA: 'Check if a 60-minute ice pack is still enough or ask for an extra cold pack.',
        taskB: 'Offer a double ice-pack pouch (good for 90 minutes) or suggest the sturdier choux puffs.',
      },
      {
        id: 'tok2-tw3',
        title: 'Secret Ingredient Allergen Check',
        eventText: 'Right before wrapping, you remember one party guest avoids almonds/nuts!',
        taskA: 'Ask politely whether either Sample A or Sample B contains almond flour or nut oil.',
        taskB: 'Check the ingredient card carefully and confirm which treat is completely nut-free.',
      },
    ],
    vocabByLevel: {
      A1: {
        essentialWords: ['cake', 'strawberry', 'cream', 'sweet', 'lemon', 'green tea', 'box', 'ice'],
        usefulExpressions: ['It tastes like...', 'Soft and sweet!', 'One box, please!'],
        travelPhrases: ['On the train', 'In the bag', 'To the party'],
        topicVocab: ['crispy', 'flavor', 'yuzu'],
        challengeExpressions: ['Free ice pack!'],
      },
      A2: {
        essentialWords: ['texture', 'fluffy', 'crispy', 'citrus', 'bitter', 'matcha', 'ice pack', 'recommend'],
        usefulExpressions: ['Crispy outside, creamy inside', 'Surprise inside', 'Stays fresh'],
        travelPhrases: ['40-minute train', 'Food hall', 'Party guests'],
        topicVocab: ['Christmas shortcake', 'choux puff', 'white chocolate'],
        challengeExpressions: ['Best for everyone!', 'Light and fresh'],
      },
      B1: {
        essentialWords: ['sensory', 'sponge', 'tangy', 'balanced', 'portion', 'travel-safe', 'verdict', 'novelty'],
        usefulExpressions: ['Before naming the flavor...', 'On the other hand...', 'Worth recommending because...'],
        travelPhrases: ['Ginza food hall', 'Cold insulation', 'Evening commute'],
        topicVocab: ['yuzu zest', 'mild matcha', 'duo assortment'],
        challengeExpressions: ['Crowd-pleasing classic', 'Unexpected twist'],
      },
      B2: {
        essentialWords: ['palate', 'mouthfeel', 'undertone', 'delicate', 'signature', 'cold-chain', 'indulgent', 'endorsement'],
        usefulExpressions: ['Beneath the airy cream...', 'Strike a balance between...', 'From a travel standpoint...'],
        travelPhrases: ['Depachika basement', '90-minute chill pack', 'Festive counter'],
        topicVocab: ['cloud-like sponge', 'aromatic citrus', 'choux pastry'],
        challengeExpressions: ['Culinary verdict', 'Zero flavor clash'],
      },
    },
    grammarMission: {
      primaryTarget: 'Verbs of Perception + Adjectives (tastes like, feels, smells, looks)',
      secondaryTarget: 'Contrast Connectors (whereas, however, on the other hand)',
      explanation: 'Food reviewers use perception verbs ("tastes like", "feels") plus contrast words to describe mystery bites accurately.',
      structures: [
        'It tastes / smells / feels + adjective (sweet, crispy, airy).',
        'It tastes like + noun (fresh strawberries, citrus).',
        'Sample A is ..., whereas Sample B has ...',
      ],
      examples: [
        'Sample A feels super airy and tastes like fresh strawberries and cream.',
        'Sample B tastes bright and tangy like lemon, with a mild tea finish.',
        'The shortcake is classic and gentle, whereas the choux puff has a bold citrus twist.',
      ],
      speakingTask: 'Use at least three perception phrases ("tastes like", "feels", "looks") and one contrast word.',
    },
    followUpQuestions: [
      { id: 'tok2-q1', type: 'Personal Experience', byLevel: { A1: 'What is your favorite sweet dessert?', A2: 'Have you ever tried a new food from another country and been surprised?', B1: 'Describe a memorable dessert or snack from a trip or celebration.', B2: 'Tell about a dish whose texture or unexpected ingredient completely changed your first impression.' } },
      { id: 'tok2-q2', type: 'Preferences', byLevel: { A1: 'Do you like sweet cakes or sour fruit?', A2: 'Do you prefer classic flavors like strawberry/chocolate or unusual new flavors?', B1: 'When ordering at a café or bakery, do you stick to favorites or test seasonal specials?', B2: 'Do you value texture or flavor balance more when judging a great pastry?' } },
      { id: 'tok2-q3', type: 'Reasons', byLevel: { A1: 'Why is strawberry cake popular in Tokyo?', A2: 'Why is it helpful to taste a small sample before buying a whole box?', B1: 'Why do red-and-white strawberry cakes fit Japanese Christmas aesthetics so well?', B2: 'Why do Japanese bakeries emphasize lightness and delicate sweetness over heavy sugar?' } },
      { id: 'tok2-q4', type: 'Comparisons', byLevel: { A1: 'Is Japanese cake lighter than heavy chocolate cake?', A2: 'Compare a light creamy cake with a rich heavy Christmas pudding.', B1: 'Compare choosing food for yourself alone versus buying one shared box for six friends.', B2: 'Contrast how festive sweets reflect local culture in Vienna, Paris, and Tokyo.' } },
      { id: 'tok2-q5', type: 'Hypothetical', byLevel: { A1: 'What flavor cake would you invent?', A2: 'If you created a mystery Christmas snack, what two ingredients would you hide inside?', B1: 'If you ran a holiday bakery stall, how would you design a blind-tasting game for customers?', B2: 'Suppose you had to represent winter in your home country as a single pastry—what flavors and textures would it use?' } },
      { id: 'tok2-q6', type: 'Opinions', byLevel: { A1: 'Are food markets fun?', A2: 'Do you think food traditions are the best part of travelling?', B1: 'Is sharing local treats with friends better than buying souvenir keychains?', B2: 'Why do edible cultural traditions often linger in memory longer than physical souvenirs?' } },
      { id: 'tok2-q7', type: 'Recommendations', byLevel: { A1: 'What sweet food should a tourist try in your country?', A2: 'What snack or dessert from your country would you recommend to a visitor from Japan?', B1: 'What tips help travelers buy fresh bakery gifts safely for long train or plane rides?', B2: 'How should food lovers explore bustling local food halls like Tokyo’s depachika without feeling overwhelmed?' } },
      { id: 'tok2-q8', type: 'Past Experiences', byLevel: { A1: 'Did you eat birthday or holiday cake recently?', A2: 'What was the tastiest holiday dessert you ate last year?', B1: 'Recall a celebration where a cake or dessert became the highlight of the evening.', B2: 'Reflect on a childhood treat that still instantly triggers holiday nostalgia for you.' } },
    ],
    finalChallenge: {
      title: 'Tokyo Food Hall Verdict',
      objective: 'Summarize the two mystery flavors you tasted, compare them, and explain which box you chose for the party.',
      requiredVocabNote: 'Use at least 4 sensory/food words (e.g. fluffy, crispy, yuzu, matcha, ice pack).',
      requiredGrammar: 'Include 2 perception sentences ("tastes like / feels") and 1 contrast ("whereas / however").',
      minIdeas: 3,
      suggestedTime: '45–60 seconds',
      byLevel: {
        A1: 'Describe your tasting in 4–5 simple sentences: Sample A, Sample B, your favorite box, and the ice pack.',
        A2: 'Give a 45-second food report describing both treats, why you picked one box, and a tip for travelers.',
        B1: 'Deliver a 1-minute culinary verdict contrasting textures, flavor surprises, and travel practicality.',
        B2: 'Present a vivid 90-second food-critic summary uniting mouthfeel, flavor undertones, group fit, and cold-pack logistics.',
      },
    },
    teacherGuide: {
      lessonObjective: 'Practise sensory food vocabulary, perception verbs, deduction from clues, and group-minded decision-making.',
      targetVocabulary: 'Tastes, textures, Japanese holiday treats (shortcake, yuzu, matcha), packaging.',
      grammarFocus: 'Perception verbs (tastes like / feels) and contrast connectors.',
      expectedOutcome: 'Students describe textures before guessing, deduce yuzu + matcha on Sample B, secure an ice pack, and share a traveler recommendation.',
      suggestedTiming: '2m Role Prep · 5m 4-Round Tasting · 2m Twist · 2m Verdict',
      commonMistakes: ['Saying "It tastes like sweet" (adjective needs no "like")', 'Forgetting the difference between "sour/tangy" and "bitter"', 'Choosing without checking train travel freshness'],
      extensionActivity: 'Write a 2-sentence Ginza bakery review tag to attach to the gift box.',
      easierAdaptation: 'List 6 taste/texture cards (sweet, soft, crispy, sour, creamy, fresh) for A1 pointing.',
      challengingAdaptation: 'Combine "Longer Train Delay" and "Secret Ingredient Allergen Check" at B2.',
      assessmentFocus: 'Vivid sensory phrasing, clue-based deduction, and reasoned final selection.',
    },
  },
  {
    id: 'tok-3',
    cityId: 'tokyo',
    title: 'The Future City Challenge',
    subtitle: 'Designing a smart, eco-friendly Christmas surprise in Tokyo',
    locationSetting: 'Shibuya Eco-Innovation Pop-Up Studio, Tokyo',
    storyBriefing:
      'Tokyo’s Winter Innovation Council wants a brand-new smart Christmas installation for families—combining glowing light magic, interactive fun, and strict eco-friendly power limits.',
    communicativeGoal:
      'Brainstorm futuristic holiday features, balance excitement against energy limits, cut or adapt one flashy feature, and pitch your final smart installation.',
    roleA: {
      characterName: 'Riku Takahashi',
      roleTitle: { ts: 'Student (Holiday Innovator)', pair: 'Student A (Holiday Innovator)' },
      appearance: { skinTone: '#F6D3B8', hairColor: '#1E1B18', outfitColor: '#7E22CE', accentColor: '#34D399', accessory: 'glasses' },
      situation: 'You are a young creative designer dreaming up an unforgettable interactive Christmas experience for kids and travelers in Shibuya.',
      personalGoal: 'Make sure the installation feels genuinely magical, interactive, and warm—not cold or robotic.',
      knows: [
        'Your top three ideas are: (1) a Voice-Activated Wish Wall that blooms with LED stars when children speak a kind wish, (2) a giant musical hologram tree, and (3) kinetic step-pads that generate electricity when people jump/walk!',
        'Children love hearing soft music chimes when their star appears.',
        'The pitch presentation to Tokyo’s council is due in 5 minutes.',
      ],
      mustDiscover: [
        'How strict the city’s eco-energy rules are tonight.',
        'Which of your flashy features uses too much power or creates noise.',
        'How motion sensors and kinetic pads can work together.',
      ],
      secretObjective: 'Protect the Voice-Activated Wish Wall at all costs (children will adore it!), even if you have to sacrifice or shrink the giant hologram tree.',
      possibleDifficulty: 'You really loved the giant musical hologram tree, so letting go of a flashy feature feels tough.',
      roleVocabulary: ['interactive', 'wish wall', 'kinetic pads', 'hologram', 'eco-friendly', 'chime'],
    },
    roleB: {
      characterName: 'Dr. Mei Fujisawa',
      roleTitle: { ts: 'Teacher (Smart City Engineer)', pair: 'Student B (Smart City Engineer)' },
      appearance: { skinTone: '#F4CEB2', hairColor: '#2B2118', outfitColor: '#0284C7', accentColor: '#F59E0B', accessory: 'scarf' },
      situation: 'You oversee Shibuya’s sustainable public energy grid and love smart ideas that respect both power budgets and neighborhood peace.',
      personalGoal: 'Keep the display 100% solar/kinetic powered and peaceful after 9:00 PM while keeping the holiday joy alive.',
      knows: [
        'City grid rule: The installation must run solely on daytime solar batteries + footstep kinetic power (no grid drain!).',
        'A 20-meter nonstop musical hologram tree burns 3x the battery budget AND annoys nearby apartments with bass speakers.',
        'Low-energy motion sensors can dim lights automatically when nobody is walking past.',
      ],
      mustDiscover: [
        'Which interactive features the innovator proposed.',
        'Which one feature matters most emotionally to families.',
        'How the design stays quiet and sustainable late at night.',
      ],
      secretObjective: 'Convince the innovator to cut or replace the power-hungry hologram tree, AND suggest adding a gentle "Quiet Glow Mode" after 9:00 PM.',
      possibleDifficulty: 'You must reject the hologram gently without killing creative enthusiasm!',
      roleVocabulary: ['solar battery', 'motion sensor', 'power budget', 'sustainable', 'quiet mode', 'trade-off'],
    },
    rounds: [
      {
        roundNumber: 1,
        title: 'Start the Conversation',
        objective: 'Introduce your creative holiday vision and establish Tokyo’s eco-energy goals.',
        byLevel: {
          A1: {
            instruction: 'Use simple models to share your fun Christmas ideas and ask about energy.',
            ukrainianHint: 'Підказка: Запропонуйте чарівну стіну бажань, голограму дерева та килимки, які виробляють світло від кроків.',
            promptsA: [
              'Hello! Let’s build a smart Christmas tree in Tokyo!',
              'I have three cool ideas for kids!',
              'Idea 1: A talking Wish Wall with stars!',
              'Idea 2: A huge music hologram! Idea 3: Step-pads!',
            ],
            promptsB: [
              'Konnichiwa! Your ideas sound very creative!',
              'Tokyo loves smart ideas, AND we must save energy!',
              'We only have solar and kinetic power tonight.',
              'Let’s check which idea uses too much power!',
            ],
            tip: 'Sound excited about mixing magic and eco-tech!',
          },
          A2: {
            instruction: 'Pitch your initial concepts and learn the eco-city constraints.',
            promptsA: [
              'I want our Tokyo Christmas display to feel magical and...',
              'Kids can speak a kind wish and light up a...',
              'What do you think of a giant musical hologram and step-pads?',
              'How much electricity can we use?',
            ],
            promptsB: [
              'I love the Wish Wall and kinetic step-pads because...',
              'However, our city rule says zero extra grid power—only...',
              'Let’s check how much power the giant hologram uses.',
            ],
            tip: 'Praise good parts of each idea before critiquing.',
          },
          B1: {
            instruction: 'Present the three interactive concepts and ask for an engineering feasibility check.',
            promptsA: [
              'Pitch the Wish Wall, hologram tree, and kinetic pads clearly.',
              'Ask how they fit Shibuya’s eco-friendly guidelines.',
            ],
            promptsB: [
              'Explain the 100% solar + kinetic constraint and neighborhood noise rules.',
              'Flag the hologram’s energy/sound issue constructively.',
            ],
            tip: 'Use First Conditional ("If we use step-pads, people will generate...").',
          },
          B2: {
            instruction: 'Open a collaborative design sprint balancing emotional wonder with zero-grid sustainability.',
            promptsA: [
              'Pitch your three-part interactive concept, emphasizing warmth and child engagement rather than cold tech gimmicks.',
            ],
            promptsB: [
              'Establish the zero-grid solar/kinetic ceiling and noise-sensitive urban context, then invite an energy audit of the three proposals.',
            ],
            tip: 'Keep creative partnership constructive and forward-looking.',
          },
        },
      },
      {
        roundNumber: 2,
        title: 'Discover the Details',
        objective: 'Audit power usage, spot why the hologram drains the battery, and explore motion sensors.',
        byLevel: {
          A1: {
            instruction: 'Compare power use and learn how motion sensors help.',
            ukrainianHint: 'Підказка: Дізнайтеся, що голограма бере забагато енергії і шумить, а датчики руху заощаджують світло.',
            promptsA: [
              'Oh no! Does the huge hologram take too much power?',
              'Does the Wish Wall take a lot of electricity?',
              'What do motion sensors do?',
              'How do the step-pads help?',
            ],
            promptsB: [
              'Yes—the hologram takes three times more power and is too loud!',
              'The LED Wish Wall uses very little power!',
              'Motion sensors turn lights brighter ONLY when people walk past!',
              'And jumping on step-pads charges the battery!',
            ],
            tip: 'Notice how Wish Wall + Step-Pads + Motion Sensors fit together!',
          },
          A2: {
            instruction: 'Ask follow-up questions about energy, noise, and late-night hours.',
            promptsA: [
              'Why is the hologram tree a problem for the neighborhood?',
              'Wait—if we use kinetic step-pads, can kids help power the...?',
              'How can motion sensors save energy when streets are empty?',
            ],
            promptsB: [
              'Neighbors sleep near Shibuya, so loud bass speakers won’t work after...',
              'Motion sensors dim the lights automatically when nobody is...',
              'Which feature do you think families will love most?',
            ],
            tip: 'Connect kids’ footsteps directly to powering the Wish Wall!',
          },
          B1: {
            instruction: 'Ask three analytical questions about power draw, noise limits, and sensor automation.',
            promptsA: [
              'Compare power consumption of the hologram vs. LED Wish Wall.',
              'Ask how footstep kinetic energy and motion sensors can work as one loop.',
            ],
            promptsB: [
              'Explain the 3x battery drain and 9:00 PM neighborhood noise limit.',
              'Ask which feature matters most emotionally so you know what to protect.',
            ],
            tip: 'Use "whereas" or "compared to" when auditing features.',
          },
          B2: {
            instruction: 'Evaluate energy budgets, acoustic footprint, and human-centered engagement.',
            promptsA: [
              'Interrogate the power/noise penalty of the hologram tree, explore kinetic-to-LED energy loops, and champion the emotional value of the Wish Wall.',
            ],
            promptsB: [
              'Quantify the 3x hologram draw, introduce adaptive motion-dimming sensors, and probe which interactive element is non-negotiable.',
            ],
            tip: 'Spot the synergy: footsteps power the wishes!',
          },
        },
      },
      {
        roundNumber: 3,
        title: 'Negotiate & Solve the Problem',
        objective: 'Cut the hologram tree, protect the Wish Wall, and add Quiet Glow Mode after 9:00 PM.',
        byLevel: {
          A1: {
            instruction: 'Agree to cut the hologram, keep the Wish Wall + step-pads, and add Quiet Mode!',
            ukrainianHint: 'Підказка: Відмовтеся від голограми, залиште Стіну Бажань + килимки і додайте Тихий режим після 21:00.',
            promptsA: [
              'OK! Let’s cut the big hologram tree!',
              'Please keep the Voice Wish Wall—kids will love it!',
              'Kids step on kinetic pads to light up their Christmas wish!',
              'Is Quiet Mode at 9:00 PM good?',
            ],
            promptsB: [
              'Deal! Cutting the hologram saves 70% power!',
              'Yes! Keeping the Wish Wall + step-pads is smart and human!',
              'After 9:00 PM, Quiet Glow Mode turns off chimes and dims softly!',
              'That is peaceful for Tokyo neighbors!',
            ],
            tip: 'Check both secret objectives: Wish Wall saved + hologram cut + Quiet Glow Mode added!',
          },
          A2: {
            instruction: 'Make the trade-off calmly and finalize the eco-friendly design.',
            promptsA: [
              'I’m happy to cut the hologram tree as long as we keep the...',
              'If kids step on the kinetic pads to power the Wish Wall, they’ll feel...',
              'What happens to the sound after 9:00 PM?',
            ],
            promptsB: [
              'I completely agree—saving the Wish Wall makes it warm and personal.',
              'Why don’t we add a "Quiet Glow Mode" after nine with zero loud chimes?',
              'Motion sensors will keep it glowing only when walkers pass by!',
            ],
            tip: 'Use "as long as" or "if" to express your smart trade-off.',
          },
          B1: {
            instruction: 'Negotiate cutting the hologram in exchange for full support on the Wish Wall + Quiet Mode.',
            promptsA: [
              'Let go of the hologram tree gracefully while defending the Voice-Activated Wish Wall.',
              'Show how kinetic step-pads turn children’s play into green power for the stars.',
            ],
            promptsB: [
              'Accept the Wish Wall + kinetic loop and secure agreement on Quiet Glow Mode after 9:00 PM with motion-dimming sensors.',
            ],
            tip: 'Explain why less flashy tech creates a warmer human moment.',
          },
          B2: {
            instruction: 'Strike a purposeful design compromise uniting playful interactivity with urban restraint.',
            promptsA: [
              'Trade the power-hungry hologram for an uncluttered sculptural pine silhouette lit by the Wish Wall, powered by kinetic pads and daytime solar.',
            ],
            promptsB: [
              'Endorse the kinetic-to-wish-wall concept, lock in 9:00 PM Quiet Glow Mode + motion dimming, and refine the council pitch.',
            ],
            tip: 'Frame cutting the hologram as an aesthetic upgrade, not a loss!',
          },
        },
      },
      {
        roundNumber: 4,
        title: 'Reach an Agreement',
        objective: 'Present your crisp council pitch summary for Smart Eco-Christmas Tokyo.',
        byLevel: {
          A1: {
            instruction: 'Name the final features and why Tokyo will love it!',
            ukrainianHint: 'Підказка: Підсумуйте проєкт: Стіна Бажань + килимки + датчики руху + Тихий режим.',
            promptsA: [
              'Our Tokyo design has: 1. Voice Wish Wall, 2. Kinetic step-pads!',
              '3. Motion sensors and Quiet Glow Mode at nine!',
              'No wasted power, lots of Christmas magic!',
            ],
            promptsB: [
              'The Tokyo Council will love this green holiday project!',
              'Merī Kurisumasu!',
            ],
            tip: 'Keep the final pitch clear and proud!',
          },
          A2: {
            instruction: 'Recap what you kept, what you cut, and how it saves power.',
            promptsA: [
              'So, we cut the loud hologram and kept the interactive Wish Wall powered by solar and kinetic pads.',
              'At 9:00 PM it switches to Quiet Glow Mode—magical and eco-friendly!',
            ],
            promptsB: [
              'That’s a clever, sustainable pitch for Shibuya!',
              'Let’s present it to the council!',
            ],
            tip: 'Mention both the magic and the energy savings.',
          },
          B1: {
            instruction: 'Summarize the finalized design, trade-off reasoning, and neighborhood care.',
            promptsA: [
              'Pitch how the Wish Wall, kinetic pads, and motion sensors deliver festive magic without grid strain.',
            ],
            promptsB: [
              'Confirm Quiet Glow Mode compliance and celebrate a human-centered smart city design.',
            ],
            tip: 'Keep the pitch focused and persuasive.',
          },
          B2: {
            instruction: 'Deliver an executive-ready green holiday pitch balancing wonder, energy autonomy, and urban peace.',
            promptsA: [
              'Synthesize the kinetic-wish synergy, sculptural restraint after dropping the hologram, and emotional resonance for families.',
            ],
            promptsB: [
              'Confirm 100% solar/kinetic autonomy, sensor efficiency, and post-9:00 PM acoustic courtesy.',
            ],
            tip: 'Close with a memorable tagline for Tokyo.',
          },
        },
      },
    ],
    plotTwists: [
      {
        id: 'tok3-tw1',
        title: 'Cloudy Winter Solar Drop',
        eventText: 'Two cloudy Tokyo days left the daytime solar batteries at only 65% capacity tonight!',
        taskA: 'Make the Wish Wall stars shine for 10 seconds instead of staying lit all night, OR boost kinetic pad fun!',
        taskB: 'Adjust sensor dimming thresholds so the display still lasts smoothly until midnight.',
      },
      {
        id: 'tok3-tw2',
        title: 'Multilingual Wish Wall Request',
        eventText: 'The Tokyo Tourism Board asks: "Can travelers speak Christmas wishes in English, Japanese, and Ukrainian too?"',
        taskA: 'Design a simple visual star-color reaction so every language blooms into glowing lights without needing translation!',
        taskB: 'Confirm that simple audio-wave lighting uses almost zero extra battery power.',
      },
      {
        id: 'tok3-tw3',
        title: 'Sudden Rainproof Check',
        eventText: 'Evening weather radar shows light winter sleet—all outdoor pads and microphones need weatherproofing!',
        taskA: 'Suggest placing the Voice Wish microphone under a curved translucent canopy.',
        taskB: 'Confirm sealed waterproof step-pads so kinetic energy keeps flowing safely in wet shoes.',
      },
    ],
    vocabByLevel: {
      A1: {
        essentialWords: ['smart', 'star', 'wall', 'light', 'music', 'jump', 'save', 'quiet'],
        usefulExpressions: ['Cool idea!', 'Save power!', 'Kids will love it!'],
        travelPhrases: ['In Tokyo', 'At nine o’clock', 'On the street'],
        topicVocab: ['step-pads', 'solar', 'wish'],
        challengeExpressions: ['Eco-friendly Christmas!'],
      },
      A2: {
        essentialWords: ['interactive', 'sensor', 'hologram', 'energy', 'battery', 'neighbor', 'feature', 'bright'],
        usefulExpressions: ['Cut one feature', 'As long as...', 'Quiet Glow Mode'],
        travelPhrases: ['City council', 'Shibuya street', 'Walk past'],
        topicVocab: ['kinetic pads', 'solar power', 'loud speaker'],
        challengeExpressions: ['Save 70% power!', 'Warm and human'],
      },
      B1: {
        essentialWords: ['sustainable', 'eco-friendly', 'motion sensor', 'trade-off', 'grid', 'chime', 'budget', 'practical'],
        usefulExpressions: ['If kids step on...', 'Whereas the hologram...', 'Power-hungry feature'],
        travelPhrases: ['Pop-up studio', 'Public plaza', 'Late-night quiet'],
        topicVocab: ['voice-activated', 'LED stars', 'energy loop'],
        challengeExpressions: ['Human-centered tech', 'Smart compromise'],
      },
      B2: {
        essentialWords: ['autonomous', 'kinetic', 'acoustic', 'synergy', 'threshold', 'gimmick', 'immersive', 'scalable'],
        usefulExpressions: ['Strike a balance between...', 'Zero grid drain', 'Aesthetic restraint'],
        travelPhrases: ['Shibuya district', 'Urban residential zone', 'Public installation'],
        topicVocab: ['adaptive dimming', 'solar storage', 'translucent canopy'],
        challengeExpressions: ['Wonder without waste', 'Executive pitch'],
      },
    },
    grammarMission: {
      primaryTarget: 'Zero & First Conditionals with "as long as / provided that / when"',
      secondaryTarget: 'Passive Voice for System Design (is powered by, is activated when)',
      explanation: 'Engineers and designers use conditionals and simple passive structures to explain how smart installations work.',
      structures: [
        'The lights turn on / are activated when ...',
        'We can keep ... as long as we cut ...',
        'It is powered by ... instead of ...',
      ],
      examples: [
        'The Wish Wall stars are activated when a child speaks a kind wish.',
        'We can keep the interactive chimes as long as Quiet Mode starts at 9:00 PM.',
        'The whole display is powered by solar batteries and kinetic step-pads.',
      ],
      speakingTask: 'Explain how your smart display works using at least one passive phrase ("is powered by / is activated when") and one conditional.',
    },
    followUpQuestions: [
      { id: 'tok3-q1', type: 'Personal Experience', byLevel: { A1: 'Do you like bright city lights?', A2: 'Have you ever seen an interactive light show or smart museum display?', B1: 'Describe a creative piece of technology or light art that impressed you.', B2: 'What differentiates thoughtful public interactive art from noisy technological gimmicks?' } },
      { id: 'tok3-q2', type: 'Preferences', byLevel: { A1: 'Do you like quiet lights or loud music?', A2: 'Do you prefer big flashy decorations or simple, peaceful lights?', B1: 'Would you rather visit a high-tech winter illumination in Tokyo or a wooden craft market in Vienna?', B2: 'As a designer, would you prioritize visual spectacle or hands-on participatory magic?' } },
      { id: 'tok3-q3', type: 'Reasons', byLevel: { A1: 'Why should cities save electricity?', A2: 'Why is saving energy important even during fun holiday festivals?', B1: 'Why do motion sensors and kinetic pads make public displays smarter?', B2: 'Why must urban designers consider nearby residents’ sleep and noise tolerance?' } },
      { id: 'tok3-q4', type: 'Comparisons', byLevel: { A1: 'Is solar power cleaner than old power?', A2: 'Compare traditional Christmas tree lights with solar-powered smart lights.', B1: 'Compare passive holiday displays you just look at with interactive ones you participate in.', B2: 'Contrast the sustainability footprint of 20th-century festive spectacles with modern circular energy design.' } },
      { id: 'tok3-q5', type: 'Hypothetical', byLevel: { A1: 'What wish would you speak to the Wish Wall?', A2: 'If your school or town built a smart Christmas tree, what cool eco-feature would you add?', B1: 'If you had to cut electricity use in a winter festival by half, where would you save energy?', B2: 'Suppose a city banned all grid electricity for outdoor holiday decor—how could communities still celebrate vibrantly?' } },
      { id: 'tok3-q6', type: 'Opinions', byLevel: { A1: 'Can technology make holidays fun?', A2: 'Do you think high-tech decorations still feel warm and traditional?', B1: 'Can futuristic smart-city tech keep genuine holiday warmth, or does it feel too artificial?', B2: 'Should major cities enforce strict energy caps on seasonal commercial light displays?' } },
      { id: 'tok3-q7', type: 'Recommendations', byLevel: { A1: 'How can you save electricity at home?', A2: 'What easy ways can families save energy with holiday lights at home?', B1: 'What principles should guide eco-friendly public events in big cities?', B2: 'What design checklist ensures public tech installations remain inclusive across ages and languages?' } },
      { id: 'tok3-q8', type: 'Future Plans', byLevel: { A1: 'What smart things will cities have in the future?', A2: 'How do you think winter city celebrations will look twenty years from now?', B1: 'What eco-friendly change would you like to see in your own city’s winter celebrations?', B2: 'How might renewable micro-grids transform public cultural festivals over the next decade?' } },
    ],
    finalChallenge: {
      title: 'Shibuya Smart Christmas Pitch',
      objective: 'Pitch your finalized eco-friendly Tokyo installation to the Innovation Council, explaining what you kept, cut, and why.',
      requiredVocabNote: 'Use at least 5 innovation words (e.g. Wish Wall, kinetic, motion sensor, Quiet Mode, solar).',
      requiredGrammar: 'Include 1 passive description ("is powered by / is activated when") and 1 conditional.',
      minIdeas: 3,
      suggestedTime: '60 seconds',
      byLevel: {
        A1: 'Pitch your idea in 4–5 simple sentences: Wish Wall, step-pads, no hologram, and Quiet Mode at nine.',
        A2: 'Give a 45-second pitch explaining how the display works, saves power, and respects neighbors.',
        B1: 'Deliver a 1-minute council pitch outlining the kinetic-Wish Wall loop, hologram trade-off, and sensor efficiency.',
        B2: 'Present a polished 90-second innovation pitch balancing human wonder, zero-grid energy autonomy, and urban quietude.',
      },
    },
    teacherGuide: {
      lessonObjective: 'Practise creative brainstorming, evaluating sustainability trade-offs, and pitching a unified design.',
      targetVocabulary: 'Eco-technology, energy budgets, interactive art, urban design.',
      grammarFocus: 'Conditionals (as long as / when) and simple passive for mechanisms.',
      expectedOutcome: 'Students sacrifice the power-hungry hologram, connect kinetic pads + solar to the Voice Wish Wall, and add 9:00 PM Quiet Glow Mode.',
      suggestedTiming: '2m Role Prep · 5m 4-Round Design Sprint · 2m Twist · 2m Council Pitch',
      commonMistakes: ['Saying "is power by" instead of "is powered by"', 'Using "will" after "as long as"', 'Keeping all 3 features instead of making a real energy cut'],
      extensionActivity: 'Have students invent a 2-word bilingual slogan for the Shibuya Wish Wall sign.',
      easierAdaptation: 'Draw 3 feature icons on paper and cross out the hologram visually for A1.',
      challengingAdaptation: 'Introduce "Cloudy Winter Solar Drop" (65% capacity) during Round 3 at B2.',
      assessmentFocus: 'Persuasive trade-off reasoning, clear mechanism explanation, and active teamwork.',
    },
  },

  /* ===================== SYDNEY (3 MISSIONS) ===================== */
  {
    id: 'syd-1',
    cityId: 'sydney',
    title: 'Christmas in Summer',
    subtitle: 'Adapting snowy Christmas traditions to a hot sunny Sydney day',
    locationSetting: 'Centennial Park & Bondi Beach Picnic Lawn, Sydney',
    storyBriefing:
      'You just stepped off your Christmas Airlines flight in Sydney expecting snow—and walked straight into 32°C sunshine, surfboards, mango pavlova, and a Christmas Eve park barbecue!',
    communicativeGoal:
      'Contrast snowy winter customs with Australian summer traditions, fix packing & clothing mistakes, protect food and guests from midday heat, and plan a safe sunny Christmas.',
    roleA: {
      characterName: 'Emma Carter',
      roleTitle: { ts: 'Student (Winter-Packed Traveler)', pair: 'Student A (Winter-Packed Traveler)' },
      appearance: { skinTone: '#FADCCB', hairColor: '#C25E28', outfitColor: '#E11D48', accentColor: '#FBBF24', accessory: 'beanie' },
      situation: 'You flew directly from freezing Europe wearing thermal socks and carrying a thick wool Santa sweater in your carry-on.',
      personalGoal: 'Adapt quickly to a 32°C sunny Christmas without sunburn or overheating while keeping festive holiday joy.',
      knows: [
        'You packed warm boots, a heavy wool Santa jumper, and zero sunscreen or sunglasses.',
        'You really still want ONE classic holiday touch (like Christmas music or wearing a Santa hat) in your summer photos.',
        'You have AUD $40 to grab light summer essentials or picnic treats.',
      ],
      mustDiscover: [
        'What Australians eat and wear for Christmas in summer.',
        'Why midday sun (12:00–3:00 PM) is dangerous without shade and water.',
        'Where you can buy light festive gear and sunscreen nearby.',
      ],
      secretObjective: 'Persuade your host to include one classic carol playlist during the picnic, AND find a lightweight Aussie Christmas outfit (like a breezy Santa hat + shorts) within your $40!',
      possibleDifficulty: 'You secretly feel shy about giving up cozy winter sweaters until you see how fun summer Christmas can be.',
      roleVocabulary: ['sunscreen', 'wool jumper', '32 degrees', 'shade', 'playlist', 'adapt'],
    },
    roleB: {
      characterName: 'Jack Cooper',
      roleTitle: { ts: 'Teacher (Sydney Local Host)', pair: 'Student B (Sydney Local Host)' },
      appearance: { skinTone: '#E8B89A', hairColor: '#5C3A21', outfitColor: '#0284C7', accentColor: '#F59E0B', accessory: 'sunhat' },
      situation: 'You’re hosting a sunny coastal Christmas barbecue & picnic under big shaded fig trees near Bondi.',
      personalGoal: 'Welcome the winter-dressed traveler, introduce Australian summer customs, and protect everyone from midday UV heat.',
      knows: [
        'Today’s UV index is extreme between 11:30 AM and 3:30 PM—shaded trees, wide hats, SPF 50 sunscreen, and cold water are essential.',
        'Aussie summer Christmas favorites include fresh mango, cherries, chilled prawns or veggie skewers, and crispy berry pavlova.',
        'A surf-shop corner store 5 minutes away sells SPF 50 sunscreen ($14), breezy linen Santa caps ($10), and sunglasses ($12).',
      ],
      mustDiscover: [
        'What heavy winter clothes the traveler brought by mistake.',
        'How much budget the traveler has for sun gear.',
        'Which holiday traditions still matter to the traveler emotionally.',
      ],
      secretObjective: 'Convince the traveler to take off the thick wool jumper BEFORE going into the sun, AND shift the main outdoor games to 4:30 PM when the ocean breeze cools down.',
      possibleDifficulty: 'You want to keep the afternoon cool without making the traveler feel homesick for winter snow.',
      roleVocabulary: ['UV index', 'pavlova', 'barbecue', 'ocean breeze', 'fig tree shade', 'SPF 50'],
    },
    rounds: [
      {
        roundNumber: 1,
        title: 'Start the Conversation',
        objective: 'React to the 32°C Christmas heat in winter clothes and greet your Sydney host.',
        byLevel: {
          A1: {
            instruction: 'Use simple models to say it is hot and talk about your clothes.',
            ukrainianHint: 'Підказка: Скажіть, що у светрі дуже жарко (+32°C), і запитайте, як святкують Різдво влітку.',
            promptsA: [
              'Whoa! Merry Christmas! It is SO hot in Sydney!',
              'I am wearing a thick winter sweater and boots!',
              'I have no sunglasses or sunscreen.',
              'What do you do for Christmas in summer?',
            ],
            promptsB: [
              'G’day! Merry Christmas! Welcome to sunny Sydney!',
              'Take off that wool sweater right now—it’s 32 degrees!',
              'In Australia, Christmas is in summer!',
              'We sit under shady trees and eat fresh fruit!',
            ],
            tip: 'Sound surprised and cheerful about the summer sun!',
          },
          A2: {
            instruction: 'Explain your winter packing mistake and ask about Australian customs.',
            promptsA: [
              'I can’t believe it’s 32 degrees on Christmas Eve!',
              'I packed heavy boots and a wool jumper by mistake, and...',
              'How do people celebrate Christmas without snow here?',
              'I have $40 to buy some lighter clothes.',
            ],
            promptsB: [
              'Welcome to the Southern Hemisphere!',
              'First, let’s get you out of that wool jumper before...',
              'Here we do shaded barbecues, fresh mango, and...',
              'Let’s check what sun gear you need from the corner shop.',
            ],
            tip: 'Laugh gently about the winter boots!',
          },
          B1: {
            instruction: 'Contrast your winter expectations with Sydney’s summer reality and share your packing snag.',
            promptsA: [
              'Describe arriving in thermal gear at 32°C, mention your $40 budget, and confess you still want some classic Christmas spirit.',
            ],
            promptsB: [
              'Introduce Australian summer Christmas customs warmly, flag the midday UV danger, and offer practical shop tips.',
            ],
            tip: 'Use contrast words ("Although I expected snow...", "Instead of...").',
          },
          B2: {
            instruction: 'Contrast hemispheres lively yet warmly and audit sun-safety readiness immediately.',
            promptsA: [
              'Express culture-shock amusement at stepping into 32°C sunshine in thermal gear, clarify your $40 budget, and share your nostalgia for traditional carols.',
            ],
            promptsB: [
              'Bridge winter nostalgia with Southern Hemisphere festivity, prioritize immediate wool-removal and UV safety, and preview the local food and shop options.',
            ],
            tip: 'Keep the tone culturally curious and upbeat.',
          },
        },
      },
      {
        roundNumber: 2,
        title: 'Discover the Details',
        objective: 'Learn about Aussie summer Christmas foods, UV timing, and the $40 corner-shop options.',
        byLevel: {
          A1: {
            instruction: 'Ask about food, sun protection, and shop prices.',
            ukrainianHint: 'Підказка: Запитайте, що їдять на пікніку і скільки коштують сонцезахисний крем та легка шапка Санти.',
            promptsA: [
              'What food do we eat at the picnic?',
              'When is the sun too hot?',
              'How much are sunscreen and a light Santa hat?',
              'Do I have enough with $40?',
            ],
            promptsB: [
              'We eat mango, cherries, barbecue skewers, and berry pavlova!',
              'From 11:30 to 3:30 the sun is super strong!',
              'Sunscreen is $14, a breezy Santa hat is $10, and sunglasses are $12!',
              'Total is $36—under $40!',
            ],
            tip: 'Do the quick budget math together: $14 + $10 + $12 = $36!',
          },
          A2: {
            instruction: 'Ask about midday heat risks, menu items, and timing outdoor games.',
            promptsA: [
              'What happens if we stay in the sun at 1:00 PM?',
              'What is "pavlova"? Is it sweet and cold?',
              'Can we buy sunscreen, sunglasses, and a light Santa hat for $40?',
              'When is the coolest time for beach games?',
            ],
            promptsB: [
              'Midday UV is extreme, so we stay under the fig trees and drink cold water.',
              'Pavlova is crispy meringue with whipped cream and fresh fruit!',
              'At 4:30 PM, the cool ocean breeze starts—perfect for outdoor games!',
            ],
            tip: 'Notice why 4:30 PM works so much better than 1:00 PM!',
          },
          B1: {
            instruction: 'Ask three clarifying questions about UV safety, Aussie dishes, and the shop budget.',
            promptsA: [
              'Ask about the UV peak window, what pavlova & picnic skewers include, and corner-store prices.',
            ],
            promptsB: [
              'Explain extreme UV hours, outline the $36 essentials bundle, and pitch 4:30 PM ocean-breeze games.',
            ],
            tip: 'Use "Whereas in winter we..., in Sydney you..."',
          },
          B2: {
            instruction: 'Probe thermal/UV timing, culinary contrasts, and exact essentials pricing.',
            promptsA: [
              'Question midday UV exposure, explore how pavlova and chilled seafood/skewers replace heavy roasts, and verify the $40 gear math.',
            ],
            promptsB: [
              'Detail the 11:30–3:30 UV window, explain the fig-tree shade setup, break down the $36 shop kit, and advocate shifting games to 4:30 PM.',
            ],
            tip: 'Show genuine curiosity about Australian food culture.',
          },
        },
      },
      {
        roundNumber: 3,
        title: 'Negotiate & Solve the Problem',
        objective: 'Swap out the wool jumper, grab the $36 summer kit, add a carol playlist, and lock in 4:30 PM games.',
        byLevel: {
          A1: {
            instruction: 'Agree on clothes, shade picnic, music playlist, and 4:30 PM games!',
            ukrainianHint: 'Підказка: Зніміть вовняний светр, купіть крем від сонця + легкий ковпак Санти і ввімкніть різдвяні пісні о 16:30.',
            promptsA: [
              'OK! No wool sweater in the sun! I will wear a breezy Santa hat!',
              'Let’s buy sunscreen, sunglasses, and the hat for $36!',
              'Can we play classic Christmas songs on a playlist?',
              'Yes! Let’s play games at 4:30 when it is cool!',
            ],
            promptsB: [
              'Awesome! You look super festive and cool now!',
              'Classic Christmas carols under the shady fig trees—great idea!',
              'Let’s eat chilled mango and pavlova in the shade first!',
              'Then at 4:30, ocean breeze games!',
            ],
            tip: 'Check all secret goals: wool off + $36 breezy outfit + carol playlist + 4:30 PM games!',
          },
          A2: {
            instruction: 'Compromise between winter nostalgia and smart summer timing.',
            promptsA: [
              'I’ll swap the wool sweater for the light Santa hat so I stay...',
              'If we play classic Christmas carols during the shaded picnic, it’ll still feel like...',
              '4:30 PM for games sounds much safer than...',
            ],
            promptsB: [
              'Yes! A carol playlist blends traditional spirit with Sydney’s sunny vibe!',
              'Let’s keep water and fruit in the cooler until 4:30 PM.',
              'You’ll love Christmas photos with sunglasses and a Santa hat!',
            ],
            tip: 'Highlight how carols + breezy Santa hat satisfy both cultures!',
          },
          B1: {
            instruction: 'Blend traditional holiday music with summer sun safety and commit to the 4:30 PM schedule.',
            promptsA: [
              'Agree to shed the wool jumper and pick up the $36 summer kit.',
              'Persuade the host to queue classic holiday carols so the afternoon keeps familiar warmth.',
            ],
            promptsB: [
              'Embrace the carol playlist enthusiastically while keeping outdoor games strictly after 4:30 PM under the ocean breeze.',
            ],
            tip: 'Show how tradition adapts without disappearing.',
          },
          B2: {
            instruction: 'Harmonize winter nostalgia with Southern Hemisphere pragmatism.',
            promptsA: [
              'Concede the heavy wool jumper willingly, invest $36 in the breezy festive kit, and anchor emotional continuity via a classic carol playlist in the shade.',
            ],
            promptsB: [
              'Welcome the carol soundtrack under the fig trees, lock in cooler storage and hydration, and schedule active coastal games for the 4:30 PM breeze.',
            ],
            tip: 'Celebrate cultural fusion rather than treating summer as "less Christmassy".',
          },
        },
      },
      {
        roundNumber: 4,
        title: 'Reach an Agreement',
        objective: 'Recap your safe, cheerful Sydney summer Christmas plan.',
        byLevel: {
          A1: {
            instruction: 'Summarize what you wear, eat, listen to, and play!',
            ukrainianHint: 'Підказка: Назвіть легкий одяг, тінь дерев, павлову і пісні, і скажіть «Merry Christmas!».',
            promptsA: [
              'So: no wool sweater! Breezy Santa hat, sunglasses, and SPF 50!',
              'Shaded picnic with mango, pavlova, and Christmas songs!',
              'Cool games at 4:30! Merry Christmas, Sydney!',
            ],
            promptsB: [
              'Best summer Christmas plan ever!',
              'Grab a cold mango drink and enjoy!',
              'Merry Christmas!',
            ],
            tip: 'Smile and wrap up brightly!',
          },
          A2: {
            instruction: 'Summarize how you fixed the packing mistake and planned a cool day.',
            promptsA: [
              'So, I changed out of winter gear for $36, we’re eating in the shade with carols, and playing at 4:30.',
              'Summer Christmas in Sydney is awesome!',
            ],
            promptsB: [
              'You’re officially an Aussie Christmas pro now!',
              'Let’s head to the fig trees!',
            ],
            tip: 'Include one contrast with snowy Europe.',
          },
          B1: {
            instruction: 'Summarize the cultural adaptation, sun safety choices, and afternoon flow.',
            promptsA: [
              'Recap how you adapted winter packing, stayed under $40, and blended carols with shade and 4:30 PM breeze.',
            ],
            promptsB: [
              'Confirm cooler food safety and welcome the traveler into Sydney’s holiday spirit.',
            ],
            tip: 'Keep the final summary natural and upbeat.',
          },
          B2: {
            instruction: 'Deliver an insightful wrap-up celebrating how Christmas spirit adapts across hemispheres.',
            promptsA: [
              'Synthesize the shift from wool-clad winter shock to UV-smart, music-filled summer festivity under $40.',
            ],
            promptsB: [
              'Confirm midday shade, chilled pavlova timing, and 4:30 PM coastal games with warm Australian cheer.',
            ],
            tip: 'Close on a vivid cross-cultural takeaway.',
          },
        },
      },
    ],
    plotTwists: [
      {
        id: 'syd1-tw1',
        title: 'Melting Pavlova Cream',
        eventText: 'The thermometer climbs to 34°C and the whipped cream on the berry pavlova starts softening fast!',
        taskA: 'Suggest eating pavlova sooner or moving the dessert box straight into the ice cooler.',
        taskB: 'Reorganize the cooler with ice packs and keep cold drinks separate from delicate fruit.',
      },
      {
        id: 'syd1-tw2',
        title: 'Sold-Out Breezy Santa Hats',
        eventText: 'The corner surf shop sold out of breezy Santa hats—only bright red surf caps and tinsel clips remain!',
        taskA: 'Improvise a festive summer look with a red surf cap + tinsel clip or sunglasses.',
        taskB: 'Help them stay sun-safe (wide brim!) while keeping the cheerful red holiday look.',
      },
      {
        id: 'syd1-tw3',
        title: 'Noisy Beach Cricket Challenge',
        eventText: 'Friendly neighbors invite your group to join a lively 2:00 PM beach cricket match right in the blazing midday sun!',
        taskA: 'Respond politely—accept the invitation ONLY if it moves to 4:30 PM or under shade.',
        taskB: 'Invite the neighbors to share cold watermelon first and schedule the cricket match for 4:30 PM.',
      },
    ],
    vocabByLevel: {
      A1: {
        essentialWords: ['sun', 'hot', 'hat', 'sunglasses', 'water', 'fruit', 'shade', 'music'],
        usefulExpressions: ['Take off the sweater!', 'In the shade', 'So hot!'],
        travelPhrases: ['Corner shop', 'Under the trees', 'At 4:30'],
        topicVocab: ['sunscreen', 'mango', 'summer'],
        challengeExpressions: ['Summer Christmas is fun!'],
      },
      A2: {
        essentialWords: ['sunscreen', 'breezy', 'pavlova', 'barbecue', 'cooler', 'breeze', 'jumper', 'adapt'],
        usefulExpressions: ['Instead of snow...', 'By mistake', 'Wait until 4:30'],
        travelPhrases: ['Southern Hemisphere', 'Ocean breeze', 'Fig trees'],
        topicVocab: ['SPF 50', 'berry meringue', 'carol playlist'],
        challengeExpressions: ['Beat the heat!', 'Under $40'],
      },
      B1: {
        essentialWords: ['UV index', 'sunburn', 'overheat', 'hydration', 'contrast', 'custom', 'coastal', 'nostalgia'],
        usefulExpressions: ['Whereas in winter...', 'Although there’s no snow...', 'Blend both traditions'],
        travelPhrases: ['Bondi lawn', 'Shaded picnic', 'Late afternoon'],
        topicVocab: ['chilled skewers', 'thermal socks', 'surf cap'],
        challengeExpressions: ['Cultural fusion', 'Sun-smart celebration'],
      },
      B2: {
        essentialWords: ['hemisphere', 'scorching', 'pragmatism', 'continuity', 'al fresco', 'adaptable', 'exposure', 'respite'],
        usefulExpressions: ['Flip expectations on their head', 'Preserve emotional continuity', 'Schedule around the UV peak'],
        travelPhrases: ['Coastal reserve', 'Canopy shade', 'Southern solstice'],
        topicVocab: ['crisp meringue', 'thermal wear', 'UV window'],
        challengeExpressions: ['Festive without the frost', 'Seamless adaptation'],
      },
    },
    grammarMission: {
      primaryTarget: 'Contrast Structures (whereas, although, instead of, unlike)',
      secondaryTarget: 'Imperatives & Modals for Safety Advice (mustn’t, had better, should)',
      explanation: 'Comparing winter and summer Christmases calls for clear contrast words alongside urgent sun-safety advice.',
      structures: [
        'Instead of ..., people in Sydney ...',
        'Although it is 32°C, we can still ...',
        'In Europe it snows, whereas here ...',
      ],
      examples: [
        'Instead of heavy roast dinners, Sydney families love fresh mango, skewers, and pavlova.',
        'Although there is no snow, playing carols under the fig trees feels wonderfully festive.',
        'In Europe we wear wool jumpers, whereas in Australia you had better wear SPF 50 and a wide hat.',
      ],
      speakingTask: 'Use at least two contrast structures ("instead of", "although", "whereas") and two safety recommendations.',
    },
    followUpQuestions: [
      { id: 'syd1-q1', type: 'Personal Experience', byLevel: { A1: 'Is Christmas hot or cold in your country?', A2: 'What is the hottest outdoor picnic or trip you remember?', B1: 'Have you ever travelled somewhere with completely opposite weather to what you packed?', B2: 'Describe a cultural experience that challenged what you thought a holiday "had" to look like.' } },
      { id: 'syd1-q2', type: 'Preferences', byLevel: { A1: 'Do you like snow holidays or beach holidays?', A2: 'Would you rather celebrate Christmas in snow or on a warm sunny beach?', B1: 'Do you prefer cold-weather hot drinks or fresh tropical summer desserts at parties?', B2: 'When travelling in December, are you drawn to classic wintry aesthetics or sunny summer escapes?' } },
      { id: 'syd1-q3', type: 'Reasons', byLevel: { A1: 'Why do we need sunscreen and water?', A2: 'Why is midday sun dangerous even on a cheerful holiday?', B1: 'Why does food like cream or seafood spoil so fast at summer picnics?', B2: 'Why do cultural traditions survive so strongly even when transplanted to opposite climates?' } },
      { id: 'syd1-q4', type: 'Comparisons', byLevel: { A1: 'Is mango different from apple pie?', A2: 'Compare a winter indoor Christmas dinner with an outdoor summer barbecue.', B1: 'Compare preparing for extreme cold in Lapland versus extreme UV heat in Sydney.', B2: 'Contrast the emotional mood of cozy candlelight winter holidays with open-air summer coastal gatherings.' } },
      { id: 'syd1-q5', type: 'Hypothetical', byLevel: { A1: 'What do you wear on a hot Christmas?', A2: 'If your friend visited your town in the wrong clothes for the weather, how would you help them?', B1: 'If you hosted a "Summer Christmas" party in July, what food, music, and games would you plan?', B2: 'Suppose you had to redesign all your family’s holiday traditions for a 35°C island—what would change and what would stay?' } },
      { id: 'syd1-q6', type: 'Opinions', byLevel: { A1: 'Are Christmas hats funny in summer?', A2: 'Do you think Christmas songs about snow sound funny on a hot beach?', B1: 'Does weather change the real meaning of a holiday, or stay purely on the surface?', B2: 'Why are people sometimes surprised to learn how deeply Christmas is celebrated across the Southern Hemisphere?' } },
      { id: 'syd1-q7', type: 'Recommendations', byLevel: { A1: 'What should you pack for Australia?', A2: 'What four items must a traveler pack for a sunny Australian December?', B1: 'What practical tips keep outdoor summer picnics safe for both people and food?', B2: 'What packing strategy helps globe-trotting travelers jump across opposing seasonal climates?' } },
      { id: 'syd1-q8', type: 'Future Plans', byLevel: { A1: 'Do you want to see Sydney one day?', A2: 'What summer outdoor activity would you like to try in Sydney?', B1: 'If you flew to Sydney next December, how would you spend Christmas afternoon?', B2: 'Which global holiday tradition outside your own climate would you most like to experience firsthand?' } },
    ],
    finalChallenge: {
      title: 'Sydney Summer Christmas Report',
      objective: 'Explain how a Sydney Christmas differs from winter, how you solved the packing/UV challenge, and your final picnic plan.',
      requiredVocabNote: 'Use at least 4 Sydney/summer words (e.g. sunscreen, shade, pavlova, ocean breeze, contrast).',
      requiredGrammar: 'Include 2 contrast expressions (instead of / whereas / although) and 1 safety advice modal.',
      minIdeas: 3,
      suggestedTime: '45–60 seconds',
      byLevel: {
        A1: 'Tell the plan in 4–5 simple sentences: hot sun, no sweater, new hat & sunscreen, mango/pavlova, and 4:30 games.',
        A2: 'Give a 45-second comparison explaining your $36 summer kit, shaded carol picnic, and afternoon timing.',
        B1: 'Deliver a 1-minute report contrasting Northern vs. Southern Hemisphere customs and justifying your sun-safe schedule.',
        B2: 'Present a lively 90-second cultural report highlighting smart climate adaptation, budget discipline, and cross-hemisphere holiday spirit.',
      },
    },
    teacherGuide: {
      lessonObjective: 'Practise contrasting cultural traditions, handling packing mistakes, and negotiating sun-safe scheduling.',
      targetVocabulary: 'Australian summer foods, UV safety, clothing, hemisphere contrasts.',
      grammarFocus: 'Contrast linkers (whereas, although, instead of) and safety advice.',
      expectedOutcome: 'Students shed the wool jumper, budget the $36 summer kit, schedule games at 4:30 PM, and blend carols with shaded picnic food.',
      suggestedTiming: '2m Role Prep · 5m 4-Round Picnic Plan · 2m Twist · 2m Report',
      commonMistakes: ['Saying "Although..., but..." (double conjunction)', 'Forgetting "$36" leaves $4 from $40', 'Scheduling outdoor sports during 12–3 PM peak UV'],
      extensionActivity: 'Invent 2 humorous new lines for an Australian "Sunny Jingle Bells" verse.',
      easierAdaptation: 'Show a sunny beach icon vs. snowflake icon to visually anchor "whereas" contrasts for A1/A2.',
      challengingAdaptation: 'Combine "Melting Pavlova Cream" and "Noisy Beach Cricket Challenge" at B2.',
      assessmentFocus: 'Accurate contrast grammar, logical heat-safety choices, and lively cultural engagement.',
    },
  },
  {
    id: 'syd-2',
    cityId: 'sydney',
    title: 'The Great Harbour Adventure',
    subtitle: 'A festive ferry crossing & a surprise holiday message by the water',
    locationSetting: 'Circular Quay to Manly Holiday Ferry Deck, Sydney Harbour',
    storyBriefing:
      'Crossing sparkling Sydney Harbour aboard a green-and-gold ferry, you spot decorated holiday yachts and discover half of a waterproof holiday invitation tucked inside a life-jacket bench pocket!',
    communicativeGoal:
      'Describe live harbour sights, navigate wind/deck vs. cabin comfort, decode the invitation timing, and choose your waterfront stop before dusk.',
    roleA: {
      characterName: 'Maya Chen',
      roleTitle: { ts: 'Student (Harbour Explorer)', pair: 'Student A (Harbour Explorer)' },
      appearance: { skinTone: '#F5D3B8', hairColor: '#1E1B18', outfitColor: '#0284C7', accentColor: '#FBBF24', accessory: 'sunhat' },
      situation: 'You are sitting on the breezy upper ferry deck with binoculars and your camera, soaking in views of the Opera House sails and Harbour Bridge.',
      personalGoal: 'Get great harbour photos, decode the surprise waterproof card you spotted, and reach the evening waterfront event on time.',
      knows: [
        'Tucked beside the bench, you spotted a ribboned card reading: "Free Sunset Carols & Lantern Parade — Pier 4 Lawn, 6:15 PM! Bring a picnic mat."',
        'You have binoculars and a small foldable travel mat in your backpack.',
        'Sea spray splashes slightly when the ferry turns past the Opera House.',
      ],
      mustDiscover: [
        'Which pier the ferry reaches next and when it arrives.',
        'Whether your companion prefers staying on the windy outer deck or moving inside.',
        'Where Pier 4 Lawn is located once you step off the boat.',
      ],
      secretObjective: 'Spot a yacht decorated with a glowing inflatable kangaroo-and-sleigh through your binoculars, AND convince your partner to stay outside just long enough for one Harbour Bridge photo!',
      possibleDifficulty: 'The ocean breeze turns brisk and chilly once the ferry crosses the main channel.',
      roleVocabulary: ['ferry deck', 'binoculars', 'Harbour Bridge', 'Opera House', 'waterfront', 'picnic mat'],
    },
    roleB: {
      characterName: 'Liam Gallagher',
      roleTitle: { ts: 'Teacher (Harbour Crew / Companion)', pair: 'Student B (Harbour Crew / Companion)' },
      appearance: { skinTone: '#F6D1B8', hairColor: '#6D3B24', outfitColor: '#1F7A5C', accentColor: '#38BDF8', accessory: 'glasses' },
      situation: 'You know Sydney Harbour ferries well and are keeping an eye on both the ferry timetable and evening dusk.',
      personalGoal: 'Enjoy the crossing safely, protect cameras from sea spray, and time your disembarkation for the best waterfront evening.',
      knows: [
        'The ferry makes an extra 5-minute celebratory loop past the Opera House sails before docking at Pier 4 at 6:05 PM.',
        'Inside the lower cabin there are big clean windows, dry seats, and a small snack kiosk.',
        'Pier 4 Lawn is a 3-minute walk along the boardwalk right past the ferry gate.',
      ],
      mustDiscover: [
        'What the surprise waterfront card says (time, place, and what to bring).',
        'What interesting boats or sights the explorer spotted through binoculars.',
        'Whether the explorer wants warm tea/snacks before walking to the lawn.',
      ],
      secretObjective: 'Protect the explorer’s camera from sea spray near the open bow, AND check that you have a picnic mat before committing to the lawn carols!',
      possibleDifficulty: 'A sudden gust makes hats fly unless everyone holds onto their sunhats or steps back.',
      roleVocabulary: ['sea spray', 'lower cabin', 'boardwalk', 'dusk', 'celebratory loop', 'disembark'],
    },
    rounds: [
      {
        roundNumber: 1,
        title: 'Start the Conversation',
        objective: 'Point out harbour landmarks from the ferry and share the mystery card find.',
        byLevel: {
          A1: {
            instruction: 'Use simple models to describe the water, sails, and the invitation card.',
            ukrainianHint: 'Підказка: Покажіть Оперний театр і міст, а також знайдену листівку-запрошення на пірс 4.',
            promptsA: [
              'Look at the blue water and white Opera House sails!',
              'I have binoculars and my camera!',
              'Oh! Look at this holiday card by the seat!',
              'It says: "Sunset Carols at Pier 4, 6:15!"',
            ],
            promptsB: [
              'Isn’t Sydney Harbour amazing at Christmas?',
              'Hold onto your hat—the wind is strong here!',
              'A surprise carol invitation! What else does it say?',
              'Let’s check what time our ferry arrives!',
            ],
            tip: 'Use enthusiastic Present Continuous ("We are sailing", "Boats are waving")!',
          },
          A2: {
            instruction: 'Describe the view, react to the wind, and read the card details.',
            promptsA: [
              'We’re sailing right past the Opera House sails and...',
              'Wait—I just spotted a ribboned card that invites us to...',
              'It says to bring a picnic mat at 6:15 PM!',
              'Which pier does this ferry dock at?',
            ],
            promptsB: [
              'Good timing! We dock at Pier 4 at 6:05, just after...',
              'Watch your camera—sea spray is splashing the front deck!',
              'Do we actually have a picnic mat with us?',
            ],
            tip: 'Share the card’s exact time (6:15) and requirement (picnic mat).',
          },
          B1: {
            instruction: 'Set the lively harbour scene, report the invitation details, and check arrival timing.',
            promptsA: [
              'Describe the harbour sights and read out the Pier 4 Sunset Carols & Lantern Parade invitation.',
            ],
            promptsB: [
              'Explain the 5-minute celebratory loop, 6:05 PM arrival, and sea-spray warning for electronics.',
            ],
            tip: 'Check how 6:05 arrival fits a 6:15 event.',
          },
          B2: {
            instruction: 'Establish maritime atmosphere, present the discovered invite, and align deck safety with timing.',
            promptsA: [
              'Capture the visual sweep of the harbour at dusk, introduce the Pier 4 invitation, and ask about docking schedules.',
            ],
            promptsB: [
              'Explain the celebratory loop timing (6:05 PM dock), flag sea-spray risks for the camera, and verify picnic-mat readiness.',
            ],
            tip: 'Keep the dialogue breezy and observant.',
          },
        },
      },
      {
        roundNumber: 2,
        title: 'Discover the Details',
        objective: 'Spot the decorated holiday yacht, weigh outer deck vs. lower cabin, and confirm Pier 4 logistics.',
        byLevel: {
          A1: {
            instruction: 'Use binoculars, describe the funny boat, and talk about wind vs. cabin.',
            ukrainianHint: 'Підказка: Подивіться в бінокль на прикрашений катер з кенгуру і вирішіть, де стояти безпечніше від бризок.',
            promptsA: [
              'Look through my binoculars! That boat has a glowing kangaroo and sleigh!',
              'Haha! A Christmas kangaroo on a yacht!',
              'I have a small picnic mat in my backpack!',
              'Can I take ONE quick photo of the Bridge first?',
            ],
            promptsB: [
              'Haha! Only in Sydney! A surfing Santa kangaroo!',
              'Awesome—you have a picnic mat!',
              'Take one quick photo from the middle deck, then let’s step inside away from spray!',
              'Pier 4 Lawn is just three minutes from the gate!',
            ],
            tip: 'Make sure you both mention the binoculars sight and the picnic mat!',
          },
          A2: {
            instruction: 'Share what you spot through binoculars and negotiate deck comfort vs. photography.',
            promptsA: [
              'Look through the binoculars—there’s a yacht with a...',
              'Could we stay outside just for one photo of the Harbour Bridge?',
              'I actually packed a foldable travel mat in my bag!',
              'Is the lower cabin dry and warm?',
            ],
            promptsB: [
              'Haha, a glowing kangaroo-and-sleigh yacht—classic Sydney!',
              'If you stand near the sheltered middle railing, spray won’t hit your lens.',
              'Then we can grab tea in the lower cabin until 6:05!',
            ],
            tip: 'Notice the smart compromise: sheltered railing photo -> dry cabin!',
          },
          B1: {
            instruction: 'Ask three clarifying questions about shelter, Pier 4 boardwalk, and snack options.',
            promptsA: [
              'Point out the decorated kangaroo-sleigh yacht through the binoculars.',
              'Confirm you have a foldable mat and ask for 2 minutes outside for a Bridge shot.',
            ],
            promptsB: [
              'Recommend a sheltered spot to avoid spray, explain the lower cabin windows/kiosk, and trace the 3-minute boardwalk to Pier 4 Lawn.',
            ],
            tip: 'Balance view quality against gear protection.',
          },
          B2: {
            instruction: 'Trade colourful maritime observations, resolve camera-exposure risk, and verify boardwalk logistics.',
            promptsA: [
              'Spot the whimsical kangaroo-sleigh yacht via binoculars, reveal your compact travel mat, and negotiate a brief sheltered Harbour Bridge photo window.',
            ],
            promptsB: [
              'Direct them away from bow spray to the leeward mid-deck rail, confirm the lower cabin tea kiosk, and detail the crisp 10-minute Pier 4 transfer.',
            ],
            tip: 'Keep the 6:05 dock -> 6:15 carol timeline realistic.',
          },
        },
      },
      {
        roundNumber: 3,
        title: 'Negotiate & Solve the Problem',
        objective: 'Protect the camera & hats in the wind, enjoy the photo, and commit to Pier 4 Sunset Carols.',
        byLevel: {
          A1: {
            instruction: 'Hold hats, snap the Bridge photo safely, and step inside.',
            ukrainianHint: 'Підказка: Зробіть швидке фото мосту, зайдіть у суху каюту і підготуйте килимок до пірсу 4.',
            promptsA: [
              'Click! Got a great Harbour Bridge photo!',
              'My camera is dry and my hat is safe!',
              'Let’s go inside the cabin now for warm tea.',
              'We are going to Pier 4 Sunset Carols!',
            ],
            promptsB: [
              'Great shot! Good job holding your sunhat in the wind!',
              'Come inside—the boat is docking at Pier 4 soon!',
              'Get your picnic mat ready for the carol lawn!',
            ],
            tip: 'Check all secret goals: binoculars yacht + Bridge photo + camera dry + picnic mat!',
          },
          A2: {
            instruction: 'Carry out your photo-and-shelter compromise and prepare to disembark.',
            promptsA: [
              'Got the photo! Now let’s step into the lower cabin so...',
              'Should we grab a quick snack before walking to the lawn?',
              'I’m so glad I packed this foldable mat!',
            ],
            promptsB: [
              'Wait until we dock—there’s a snack kiosk right by Pier 4 too!',
              'Keep your bag zipped as we walk down the gangway.',
              'We’ll arrive on the lawn with five minutes to spare!',
            ],
            tip: 'Use "while" and "as soon as" to time the arrival.',
          },
          B1: {
            instruction: 'Execute the dry-photo transition, manage snack timing, and commit to Pier 4 Lawn.',
            promptsA: [
              'Snap the Harbour Bridge photo safely, retreat to the cabin, and suggest grabbing water/snacks along the boardwalk.',
            ],
            promptsB: [
              'Confirm camera safety, keep disembarkation brisk at 6:05, and guide them to a great spot on Pier 4 Lawn.',
            ],
            tip: 'Highlight why this waterfront stop caps off the day perfectly.',
          },
          B2: {
            instruction: 'Coordinate photo capture, weather protection, and swift disembarkation at Pier 4.',
            promptsA: [
              'Capture the dusk Bridge shot spray-free, transition indoors for warmth, and decide cleanly whether to grab refreshments post-docking.',
            ],
            promptsB: [
              'Ensure safe lens/hat handling, streamline gangway exit at 6:05 PM, and pick a prime lantern-parade spot on Pier 4 Lawn.',
            ],
            tip: 'Keep momentum brisk so you don’t miss the 6:15 start.',
          },
        },
      },
      {
        roundNumber: 4,
        title: 'Reach an Agreement',
        objective: 'Step off at Pier 4 and summarize your Harbour crossing & evening carols plan.',
        byLevel: {
          A1: {
            instruction: 'Step off the boat and recap your harbour adventure!',
            ukrainianHint: 'Підказка: Підсумуйте прогулянку на паромі: опера, катер з кенгуру, фото мосту і вечірні пісні на пірсі 4.',
            promptsA: [
              'Here we are at Pier 4!',
              'We saw the Opera House, a kangaroo yacht, and the Harbour Bridge!',
              'Now let’s spread our mat for Sunset Carols!',
            ],
            promptsB: [
              'What a great Sydney Harbour trip!',
              'Let’s sing along under the lanterns! Merry Christmas!',
            ],
            tip: 'End with festive waterfront energy!',
          },
          A2: {
            instruction: 'Recap your ferry highlights and evening plan.',
            promptsA: [
              'So, we spotted a holiday yacht, got a dry Harbour Bridge photo, and made it to Pier 4 on time!',
              'Now it’s time for Sunset Carols and lanterns!',
            ],
            promptsB: [
              'Let’s walk along the boardwalk and pick a great lawn spot!',
            ],
            tip: 'Name the specific time and place.',
          },
          B1: {
            instruction: 'Deliver a lively summary of the crossing, comfort compromise, and evening carols.',
            promptsA: [
              'Recap how you balanced deck photography with cabin shelter and reached Pier 4 right before 6:15.',
            ],
            promptsB: [
              'Confirm boardwalk arrival and set the festive tone for the Lantern Parade & Carols.',
            ],
            tip: 'Keep the close vivid and natural.',
          },
          B2: {
            instruction: 'Conclude with a crisp coastal narrative uniting harbour views, smart timing, and evening festivities.',
            promptsA: [
              'Summarize the ferry crossing from whimsical yacht sightings and spray-safe Bridge photography to landing right on cue at Pier 4.',
            ],
            promptsB: [
              'Direct them onto the boardwalk lawn and toast a quintessential Sydney harbour dusk.',
            ],
            tip: 'Capture the sea-air and lantern atmosphere.',
          },
        },
      },
    ],
    plotTwists: [
      {
        id: 'syd2-tw1',
        title: 'Flying Sunhat Alert',
        eventText: 'A sudden gust sweeps across the upper deck—your wide sunhat nearly flies straight into Sydney Harbour!',
        taskA: 'Grab your hat quickly and tuck it away or switch to a chin-strap / indoor cabin.',
        taskB: 'Remind everyone to secure loose scarves, hats, and paper invitations before walking forward.',
      },
      {
        id: 'syd2-tw2',
        title: 'Pier 4 Berthing Change',
        eventText: 'The captain announces over the speaker: "Due to the Lantern Boat Parade, this ferry will dock at Pier 5 instead of Pier 4!"',
        taskA: 'Ask how much extra walking time Pier 5 adds to reaching Pier 4 Lawn by 6:15.',
        taskB: 'Reassure them Pier 5 is right next door—only 2 extra minutes along the boardwalk.',
      },
      {
        id: 'syd2-tw3',
        title: 'Crowded Lantern Lawn',
        eventText: 'When you glance toward Pier 4 Lawn through binoculars, families have already filled the front rows!',
        taskA: 'Suggest sitting on the slightly raised grassy bank at the back for a great lantern view.',
        taskB: 'Agree and suggest grabbing snacks only AFTER claiming your spot with the travel mat.',
      },
    ],
    vocabByLevel: {
      A1: {
        essentialWords: ['boat', 'ferry', 'water', 'blue', 'bridge', 'photo', 'wind', 'song'],
        usefulExpressions: ['Look through here!', 'Hold your hat!', 'Time to sing!'],
        travelPhrases: ['On the deck', 'Inside the cabin', 'At Pier 4'],
        topicVocab: ['binoculars', 'picnic mat', 'kangaroo'],
        challengeExpressions: ['Great photo!'],
      },
      A2: {
        essentialWords: ['harbour', 'sails', 'sea spray', 'yacht', 'boardwalk', 'dusk', 'shelter', 'lantern'],
        usefulExpressions: ['Stay outside just for...', 'Keep it dry', 'Five minutes to spare'],
        travelPhrases: ['Opera House', 'Harbour Bridge', 'Lower cabin'],
        topicVocab: ['foldable mat', 'inflatable sleigh', 'kiosk'],
        challengeExpressions: ['Safe and dry!', 'Classic Sydney'],
      },
      B1: {
        essentialWords: ['disembark', 'waterfront', 'celebratory', 'gust', 'gangway', 'sheltered', 'berthing', 'timeline'],
        usefulExpressions: ['Long enough for...', 'Away from the spray', 'With minutes to spare'],
        travelPhrases: ['Circular Quay ferry', 'Boardwalk transfer', 'Raised grassy bank'],
        topicVocab: ['Sunset Carols', 'Lantern Parade', 'windward bow'],
        challengeExpressions: ['Balance view and comfort', 'Right on cue'],
      },
      B2: {
        essentialWords: ['maritime', 'panorama', 'brisk', 'leeward', 'promenade', 'whimsical', 'unfold', 'coincide'],
        usefulExpressions: ['Duck into shelter', 'Keep electronics spray-free', 'Prime vantage point'],
        travelPhrases: ['Leeward railing', 'Main harbour channel', 'Waterfront promenade'],
        topicVocab: ['harbour loop', 'lantern flotilla', 'compact travel mat'],
        challengeExpressions: ['Quintessential harbour dusk', 'Seamless transfer'],
      },
    },
    grammarMission: {
      primaryTarget: 'Present Continuous for Live Action & Immediate Future (We are passing..., The ferry is docking...)',
      secondaryTarget: 'Time Clauses with "just until / as soon as / before"',
      explanation: 'On a moving ferry, speakers describe live sights with Present Continuous and coordinate quick moves using time clauses.',
      structures: [
        'We are passing / sailing past ... right now.',
        'Let’s stay outside just until we pass ...',
        'As soon as the ferry docks at Pier 4, we’ll ...',
      ],
      examples: [
        'We are sailing right past the white Opera House sails at sunset.',
        'Let’s stand by the middle railing just until I get one clear Harbour Bridge photo.',
        'As soon as we disembark at 6:05, we’ll spread our mat on the carol lawn.',
      ],
      speakingTask: 'Use at least two Present Continuous descriptions of harbour sights and two time clauses ("until", "as soon as").',
    },
    followUpQuestions: [
      { id: 'syd2-q1', type: 'Personal Experience', byLevel: { A1: 'Did you ever ride a big boat or ferry?', A2: 'Have you ever travelled by boat or ferry? Did you sit inside or outside?', B1: 'Describe a memorable boat, train, or scenic ride you have taken.', B2: 'How does arriving in a city by water feel different from arriving by car or highway?' } },
      { id: 'syd2-q2', type: 'Preferences', byLevel: { A1: 'Do you like sitting outside or inside a boat?', A2: 'On a ferry, do you prefer the windy open deck or warm inside seats?', B1: 'When attending outdoor sunset events, do you prefer front-row energy or a quieter view from behind?', B2: 'Do you prefer discovering surprises spontaneously like the card on the bench, or sticking to booked plans?' } },
      { id: 'syd2-q3', type: 'Reasons', byLevel: { A1: 'Why can ocean wind be bad for cameras?', A2: 'Why is sea spray a problem for phones and cameras on boats?', B1: 'Why are public ferries one of the best budget sightseeing options in coastal cities?', B2: 'Why do waterfront festivals create such strong community spirit compared to indoor halls?' } },
      { id: 'syd2-q4', type: 'Comparisons', byLevel: { A1: 'Is a ferry slower than a train?', A2: 'Compare riding a ferry across water with taking an underground train.', B1: 'Compare celebrating near a sunlit harbour with celebrating inside a historic European hall.', B2: 'Contrast the logistics of outdoor waterfront events with ticketed indoor concerts.' } },
      { id: 'syd2-q5', type: 'Hypothetical', byLevel: { A1: 'What would you decorate a Christmas boat with?', A2: 'If you decorated a holiday boat in Sydney Harbour, what funny or festive theme would you choose?', B1: 'If your ferry got delayed by 20 minutes before a sunset concert, how would you adapt your evening?', B2: 'Suppose sudden wind forced an outdoor carol concert indoors—how could organizers keep the lantern magic alive?' } },
      { id: 'syd2-q6', type: 'Opinions', byLevel: { A1: 'Are free outdoor concerts good for cities?', A2: 'Do you think free community carols in parks bring neighbors closer together?', B1: 'Should cities prioritize free public cultural events like waterfront carols during holidays?', B2: 'How do free waterfront gatherings help bridge tourists and local residents?' } },
      { id: 'syd2-q7', type: 'Recommendations', byLevel: { A1: 'What should you bring on a boat ride?', A2: 'What three items should someone pack for an evening ferry and park concert?', B1: 'What practical tips protect cameras and hats during windy coastal boat trips?', B2: 'What timing advice ensures a smooth transition from public transit to popular free festivals?' } },
      { id: 'syd2-q8', type: 'Future Plans', byLevel: { A1: 'Where do you want to ride a boat next?', A2: 'Which famous harbour, river, or lake would you love to cross by boat?', B1: 'If you visited Sydney next December, what harbour activity would be top of your list?', B2: 'How would you plan a full coastal evening in Sydney around twilight ferry schedules?' } },
    ],
    finalChallenge: {
      title: 'Sydney Harbour Voyage Recap',
      objective: 'Describe what you saw from the ferry, how you handled the windy sea spray, and your Pier 4 carols arrival.',
      requiredVocabNote: 'Use at least 4 harbour words (e.g. ferry, binoculars, sea spray, boardwalk, Pier 4).',
      requiredGrammar: 'Include 2 Present Continuous sight descriptions and 1 time clause ("as soon as / until").',
      minIdeas: 3,
      suggestedTime: '45–60 seconds',
      byLevel: {
        A1: 'Tell the trip in 4–5 simple sentences: the boat, Opera House, kangaroo yacht, Bridge photo, and Pier 4 carols.',
        A2: 'Give a 45-second recap describing the views, your shelter compromise, and the 6:15 carol lawn.',
        B1: 'Deliver a 1-minute story combining live sights, camera protection, and Pier 4 disembarkation.',
        B2: 'Present a vivid 90-second maritime recap balancing sensory harbour detail with practical crowd and weather timing.',
      },
    },
    teacherGuide: {
      lessonObjective: 'Practise live Present Continuous narration, weather/gear compromise, and rapid arrival coordination.',
      targetVocabulary: 'Ferry transport, harbour landmarks, coastal weather, waterfront events.',
      grammarFocus: 'Present Continuous for live scenes and time clauses (until, as soon as).',
      expectedOutcome: 'Students spot the kangaroo yacht, get a sheltered Bridge shot, move inside from sea spray, confirm the travel mat, and reach Pier 4 before 6:15.',
      suggestedTiming: '2m Role Prep · 5m 4-Round Crossing · 2m Twist · 2m Voyage Recap',
      commonMistakes: ['Using Simple Present for live boat sights ("We pass the bridge now")', 'Forgetting "will" isn’t used after "as soon as"', 'Ignoring camera safety in bow spray'],
      extensionActivity: 'Role-play choosing the best spot on Pier 4 Lawn and greeting another family.',
      easierAdaptation: 'Sketch a ferry, bridge, and Opera House triangle on paper for A1 pointing.',
      challengingAdaptation: 'Combine "Pier 4 Berthing Change" and "Crowded Lantern Lawn" at B2.',
      assessmentFocus: 'Natural Present Continuous pacing, time-clause accuracy, and cooperative compromises.',
    },
  },
  {
    id: 'syd-3',
    cityId: 'sydney',
    title: 'Wildlife Rescue Mission',
    subtitle: 'Helping coastal wildlife stay safe during summer holiday celebrations',
    locationSetting: 'Shelly Beach Coastal Bushland Reserve, Sydney',
    storyBriefing:
      'Near a sunny coastal reserve in Sydney where families are enjoying Christmas picnics, you spot tangled nylon fishing line and plastic wrappers near a resting seabird and fairy penguin burrow—while a group nearby prepares to release helium balloons!',
    communicativeGoal:
      'Assess the wildlife hazard safely without touching wild animals, persuade partygoers politely to swap balloons for eco-friendly bunting, and organize a quick reserve cleanup.',
    roleA: {
      characterName: 'Chloe Bennett',
      roleTitle: { ts: 'Student (Coastal Wildlife Helper)', pair: 'Student A (Coastal Wildlife Helper)' },
      appearance: { skinTone: '#F9DFCC', hairColor: '#8B4513', outfitColor: '#1F7A5C', accentColor: '#FBBF24', accessory: 'sunhat' },
      situation: 'You are walking the coastal path with a reusable tote bag when you notice a tangled seabird wing/foot hazard near picnic wrappers AND a party group tying up 20 shiny balloons.',
      personalGoal: 'Keep the resting seabird and coastal bushland safe without picking up wild animals directly or starting an angry argument.',
      knows: [
        'You carry a large reusable canvas bag and biodegradable gloves for picking up plastic litter.',
        'Wildlife rules strictly warn: NEVER touch or chase wild birds or koalas directly—give them 5 meters of quiet space or call a ranger.',
        'Helium balloons often blow straight over the ocean where turtles and seabirds mistake popped pieces for jellyfish.',
      ],
      mustDiscover: [
        'Whether the nearby picnickers have a safer decoration option.',
        'Where the closest recycling and general waste bins are located.',
        'Whether a park ranger needs to inspect the tangled fishing line.',
      ],
      secretObjective: 'Persuade the picnicker politely WITHOUT sounding bossy—praise their festive spirit first before explaining the ocean-turtle risk—and secure 5 meters of quiet space around the bushland!',
      possibleDifficulty: 'People celebrating Christmas hate being lectured, so tact and warmth are everything.',
      roleVocabulary: ['wildlife', 'tangled', 'reusable bag', 'balloons', '5 meters', 'tactful'],
    },
    roleB: {
      characterName: 'Sam Rivera',
      roleTitle: { ts: 'Teacher (Holiday Picnicker / Reserve Volunteer)', pair: 'Student B (Holiday Picnicker / Reserve Volunteer)' },
      appearance: { skinTone: '#E8B89A', hairColor: '#1E1B18', outfitColor: '#D94862', accentColor: '#38BDF8', accessory: 'scarf' },
      situation: 'You helped set up a family Christmas picnic near the reserve and also volunteer locally, carrying extra colourful fabric bunting and knowing the ranger station layout.',
      personalGoal: 'Respond constructively to the wildlife concern, protect the coastal reserve, and keep everyone’s Christmas celebration joyful.',
      knows: [
        'Your picnic group had no idea balloons harm marine animals—they just wanted the table to look bright and festive.',
        'Inside your picnic crate is 6 meters of reusable red-and-green fabric bunting!',
        'Closed wildlife-proof recycling bins sit 30 meters past the boardwalk, and Ranger Maya is patrolling near the headland.',
      ],
      mustDiscover: [
        'Exactly what litter or wildlife hazard the helper spotted.',
        'Why helium balloons pose a danger right next to the ocean.',
        'Whether the seabird appears injured or simply resting near litter.',
      ],
      secretObjective: 'Offer the reusable red-and-green fabric bunting as a cheerful substitute for balloons, AND verify the seabird moves safely into shaded bushland before leaving!',
      possibleDifficulty: 'Two kids in your picnic group are disappointed at first about losing the balloons unless you make bunting sound super fun.',
      roleVocabulary: ['fabric bunting', 'wildlife-proof bin', 'marine life', 'ranger', 'bushland', 'substitute'],
    },
    rounds: [
      {
        roundNumber: 1,
        title: 'Start the Conversation',
        objective: 'Approach the picnickers warmly, compliment their holiday setup, and raise the wildlife concern gently.',
        byLevel: {
          A1: {
            instruction: 'Use kind, polite sentences to greet and point out the danger.',
            ukrainianHint: 'Підказка: Похваліть святковий стіл і ввічливо скажіть про сміття та небезпеку кульок для птахів і черепах.',
            promptsA: [
              'Hello! Merry Christmas! Your picnic looks very nice!',
              'Excuse me—can I show you something?',
              'There is fishing line and plastic near that resting seabird!',
              'Please don’t let balloons fly near the ocean!',
            ],
            promptsB: [
              'Merry Christmas! Oh—what happened?',
              'We didn’t see that fishing line near the bird!',
              'Why are balloons bad for the ocean?',
              'We just wanted bright Christmas colors!',
            ],
            tip: 'Start with a warm smile so nobody feels attacked!',
          },
          A2: {
            instruction: 'Praise the festive mood first, then explain the litter and balloon risk clearly.',
            promptsA: [
              'Merry Christmas! Your picnic looks so cheerful!',
              'I noticed some plastic wrappers and fishing line near a...',
              'Also, I wanted to ask politely about those balloons because...',
              'We shouldn’t touch the bird directly, so let’s...',
            ],
            promptsB: [
              'Oh thank you—wait, we had no idea there was litter by the...',
              'Could you explain why balloons are dangerous here?',
              'We definitely want to keep coastal animals safe!',
            ],
            tip: 'Compliment first -> explain problem calmly!',
          },
          B1: {
            instruction: 'Open tactfully, describe the bushland litter hazard, and raise the balloon issue constructively.',
            promptsA: [
              'Compliment the Christmas setup warmly, point out the litter/fishing line near the seabird, and explain why wildlife needs 5 meters of space.',
            ],
            promptsB: [
              'Welcome the feedback openly, express concern for the bird, and ask why the balloons pose a risk.',
            ],
            tip: 'Use softeners like "Would you mind if I mentioned...?"',
          },
          B2: {
            instruction: 'Use diplomatic environmental persuasion without dampening holiday cheer.',
            promptsA: [
              'Open with genuine appreciation for their festive spirit before tactfully flagging both the nearby tangled fishing line and marine risks of outdoor balloons.',
            ],
            promptsB: [
              'Respond non-defensively, inquire into the marine-hazard mechanism, and express readiness to celebrate responsibly.',
            ],
            tip: 'Frame wildlife care as part of a joyful Christmas.',
          },
        },
      },
      {
        roundNumber: 2,
        title: 'Discover the Details',
        objective: 'Explain the ocean-turtle risk, inspect the bird from 5m back, and discover the fabric bunting & bins.',
        byLevel: {
          A1: {
            instruction: 'Explain why turtles eat popped balloons and learn about the cloth bunting!',
            ukrainianHint: 'Підказка: Поясніть, що морські черепахи плутають кульки з медузами, а тканинові прапорці безпечні!',
            promptsA: [
              'Popped balloons fall in the sea—turtles think they are jellyfish!',
              'We must stay 5 meters back from the bird!',
              'I have a reusable bag and gloves for the trash.',
              'Where are the bins?',
            ],
            promptsB: [
              'Oh no! Poor turtles! No balloons outside today!',
              'Look in my crate—I have colorful red-and-green cloth bunting!',
              'The closed bins are 30 meters past the path!',
              'Is the bird hurt, or just resting?',
            ],
            tip: 'Keep 5 meters back while checking the bird!',
          },
          A2: {
            instruction: 'Ask about the bird, bins, and the eco-friendly bunting swap.',
            promptsA: [
              'When balloons pop over water, sea turtles mistake them for...',
              'From five meters away, the bird isn’t tangled—just sitting next to...',
              'Where can we throw away the wrappers safely?',
              'Wait—what else do you have to decorate the table?',
            ],
            promptsB: [
              'I’m so glad you told us! We have 6 meters of red-and-green fabric bunting!',
              'Wildlife-proof closed bins are just past the boardwalk.',
              'Should we call Ranger Maya just to check the fishing line?',
            ],
            tip: 'Notice that the bird is safe once litter is cleared carefully!',
          },
          B1: {
            instruction: 'Clarify marine risks, non-touch observation rules, and the bunting + bin solution.',
            promptsA: [
              'Explain the balloon-to-jellyfish danger clearly.',
              'Confirm from 5 meters back that the bird isn’t wrapped, though wrappers and fishing line need safe removal.',
            ],
            promptsB: [
              'Offer the 6m fabric bunting alternative, locate the closed wildlife-proof bins, and note Ranger Maya nearby.',
            ],
            tip: 'Explain why closed bins matter (wind and curious birds!).',
          },
          B2: {
            instruction: 'Clarify ecological impact, non-invasive observation protocol, and sustainable alternatives.',
            promptsA: [
              'Explain marine ingestion risks concisely, verify from a respectful 5-meter buffer that the seabird is uninjured, and organize litter pickup with your canvas bag.',
            ],
            promptsB: [
              'Pivot straight to the 6-meter reusable festive bunting, point out wildlife-proof bins, and coordinate checking in with Ranger Maya if needed.',
            ],
            tip: 'Show practical stewardship in action.',
          },
        },
      },
      {
        roundNumber: 3,
        title: 'Negotiate & Solve the Problem',
        objective: 'Swap balloons for colorful bunting, clear the litter safely, and watch the bird move safely into shade.',
        byLevel: {
          A1: {
            instruction: 'Hang the bunting, put trash in the closed bin, and watch the bird walk to shade!',
            ukrainianHint: 'Підказка: Замініть кульки на святкові прапорці, зберіть сміття і переконайтеся, що птах у безпеці в тіні.',
            promptsA: [
              'Let’s hang the red-and-green bunting instead of balloons!',
              'Kids can help tie the pretty bunting!',
              'I picked up the fishing line and wrappers in my bag.',
              'Look! The seabird walked safely into the shady bushes!',
            ],
            promptsB: [
              'The kids love hanging the colorful Christmas bunting!',
              'Let’s drop the bag in the closed bin 30 meters away.',
              'Hooray! The bird is safe and shaded now!',
              'Thank you for being so kind!',
            ],
            tip: 'Verify the bird reaches shaded bushland safely!',
          },
          A2: {
            instruction: 'Get the kids excited about bunting, clean the path, and verify the bird is safe.',
            promptsA: [
              'Why don’t we ask the kids to help string up the fabric bunting?',
              'While you hang it, I’ll clear the fishing line without...',
              'Look over there—the bird just moved quietly into the...',
            ],
            promptsB: [
              'That makes the kids feel like Christmas heroes!',
              'Let’s seal the trash inside the wildlife-proof bin.',
              'Seeing the bird hop safely into the shaded bushland is the best gift!',
            ],
            tip: 'Keep voices calm so the bird moves naturally.',
          },
          B1: {
            instruction: 'Turn the swap into a fun kids’ activity, clear hazards, and confirm wildlife safety.',
            promptsA: [
              'Use your gloves and reusable bag to remove the fishing line and wrappers safely.',
              'Stay 5 meters clear until the bird moves peacefully into the shaded bushland.',
            ],
            promptsB: [
              'Involve the kids in hanging the red-and-green bunting so nobody misses the balloons.',
              'Dispose of collected waste in the closed wildlife-proof bin and confirm the area is clear.',
            ],
            tip: 'Show positive teamwork rather than scolding.',
          },
          B2: {
            instruction: 'Engage young partygoers positively, execute hazard removal, and confirm habitat restoration.',
            promptsA: [
              'Collect the nylon line and plastic debris safely while maintaining the 5-meter quiet perimeter until the seabird retreats comfortably into bush shade.',
            ],
            promptsB: [
              'Enlist the children in draping festive bunting as a joyful substitute, secure waste in wildlife-proof bins, and confirm coastal safety.',
            ],
            tip: 'Celebrate turning potential conflict into shared stewardship.',
          },
        },
      },
      {
        roundNumber: 4,
        title: 'Reach an Agreement',
        objective: 'Confirm the reserve is clean, the bird is safe, and summarize why eco-friendly holidays matter.',
        byLevel: {
          A1: {
            instruction: 'Wave goodbye and recap how you helped nature!',
            ukrainianHint: 'Підказка: Підсумуйте: жодних кульок, чистий пляж, безпечний птах, красиві прапорці!',
            promptsA: [
              'Clean beach, safe seabird, happy turtles!',
              'Your bunting looks so festive!',
              'Merry Christmas!',
            ],
            promptsB: [
              'Thank you for teaching us kindly!',
              'Enjoy the rest of your Sydney adventure!',
              'Merry Christmas!',
            ],
            tip: 'End warmly!',
          },
          A2: {
            instruction: 'Recap the cleanup, the bunting swap, and your takeaway.',
            promptsA: [
              'So, we swapped balloons for cloth bunting, cleared the fishing line, and watched the bird reach shade.',
              'Protecting nature makes Christmas feel even better!',
            ],
            promptsB: [
              'We’ll use reusable bunting every summer from now on!',
              'Safe travels!',
            ],
            tip: 'Mention why kindness worked.',
          },
          B1: {
            instruction: 'Summarize the hazard solved, diplomatic persuasion, and eco-friendly celebration.',
            promptsA: [
              'Recap how tactful teamwork protected both sea turtles and the resting seabird without spoiling anyone’s party.',
            ],
            promptsB: [
              'Confirm zero loose litter remains and commit to reusable holiday decorations in future summers.',
            ],
            tip: 'Keep the close uplifting and clear.',
          },
          B2: {
            instruction: 'Conclude with a thoughtful reflection on mindful coastal celebration and stewardship.',
            promptsA: [
              'Synthesize how diplomacy, non-invasive care, and reusable alternatives preserved both festive joy and coastal wildlife.',
            ],
            promptsB: [
              'Express gratitude for the gentle intervention and celebrate a cleaner, wildlife-safe Christmas on Shelly Beach.',
            ],
            tip: 'Leave a lasting eco-positive message.',
          },
        },
      },
    ],
    plotTwists: [
      {
        id: 'syd3-tw1',
        title: 'Disappointed Little Cousin',
        eventText: 'A six-year-old at the picnic starts tearing up: "But I wanted shiny red balloons for Santa’s beach party!"',
        taskA: 'Kneel kindly and explain how saving sea turtles makes them an official Ocean Elf!',
        taskB: 'Let the child be "Captain of the Bunting" to hang the bright red-and-green fabric flags.',
      },
      {
        id: 'syd3-tw2',
        title: 'Overflowing Regular Bin',
        eventText: 'The first open trash bin near the path is overflowing—seagulls are already pulling wrappers back out!',
        taskA: 'Keep the litter tied safely inside your reusable canvas bag until reaching the closed bin.',
        taskB: 'Guide everyone 30 meters further to the locked wildlife-proof bin by the ranger kiosk.',
      },
      {
        id: 'syd3-tw3',
        title: 'Ranger Maya Arrives',
        eventText: 'Ranger Maya walks by on patrol and asks what happened near the fairy-penguin & seabird bushes!',
        taskA: 'Give a crisp 2-sentence report of the fishing line found and the 5-meter quiet perimeter.',
        taskB: 'Show off the balloon-to-bunting swap and ask if the bushes need a temporary rope marker.',
      },
    ],
    vocabByLevel: {
      A1: {
        essentialWords: ['bird', 'turtle', 'trash', 'bag', 'bin', 'clean', 'safe', 'kind'],
        usefulExpressions: ['Be kind to animals!', 'Put it in the bin!', 'Keep 5 meters back!'],
        travelPhrases: ['Near the beach', 'In the bushes', 'Along the path'],
        topicVocab: ['balloons', 'jellyfish', 'bunting'],
        challengeExpressions: ['Safe in the shade!'],
      },
      A2: {
        essentialWords: ['wildlife', 'litter', 'reusable', 'bunting', 'gloves', 'protect', 'fishing line', 'bushland'],
        usefulExpressions: ['We shouldn’t touch...', 'Instead of balloons...', 'Without getting angry'],
        travelPhrases: ['Coastal reserve', 'Closed bin', 'Shaded bushes'],
        topicVocab: ['sea turtle', 'seabird', 'picnic crate'],
        challengeExpressions: ['Ocean heroes!', 'Tactful and kind'],
      },
      B1: {
        essentialWords: ['habitat', 'tactful', 'persuade', 'mistake for', 'dispose', 'wildlife-proof', 'steward', 'sustainable'],
        usefulExpressions: ['Would you mind if...?', 'Presents a risk to...', 'Turn into a win'],
        travelPhrases: ['Headland boardwalk', 'Ranger kiosk', 'Five-meter buffer'],
        topicVocab: ['nylon fishing line', 'biodegradable gloves', 'marine life'],
        challengeExpressions: ['Celebrate responsibly', 'Protect without lecturing'],
      },
      B2: {
        essentialWords: ['ecosystem', 'stewardship', 'ingestion', 'entanglement', 'diplomatic', 'non-invasive', 'mindful', 'legacy'],
        usefulExpressions: ['Appreciate the festive spirit before...', 'Maintain a respectful perimeter', 'Shared stewardship'],
        travelPhrases: ['Coastal sanctuary', 'Patrol headland', 'Marine boundary'],
        topicVocab: ['helium debris', 'reusable fabric bunting', 'bush canopy'],
        challengeExpressions: ['Joy and conservation together', 'Constructive persuasion'],
      },
    },
    grammarMission: {
      primaryTarget: 'Polite Persuasion & Diplomatic Modals (Would you mind...?, Could we try...?, We had better not...)',
      secondaryTarget: 'Infinitives of Purpose (to protect..., in order to keep...)',
      explanation: 'Changing someone’s habits works best with warm, polite modals and clear "to + verb" purpose explanations.',
      structures: [
        'Would you mind using ... instead of ...?',
        'We shouldn’t ... in order to protect ...',
        'How about hanging ... so that ...?',
      ],
      examples: [
        'Would you mind hanging fabric bunting instead of releasing balloons to protect sea turtles?',
        'We shouldn’t approach the seabird directly in order to keep it calm.',
        'Let’s use the closed bin further down the path so seagulls can’t pull the wrappers out.',
      ],
      speakingTask: 'Use at least two diplomatic persuasion questions and two purpose clauses ("to / in order to / so that").',
    },
    followUpQuestions: [
      { id: 'syd3-q1', type: 'Personal Experience', byLevel: { A1: 'Do you help keep parks or beaches clean?', A2: 'Have you ever joined a park cleanup or helped protect an animal?', B1: 'Describe an outdoor spot in your area that suffers from litter after busy weekends.', B2: 'Tell about a time you spoke up politely to prevent harm or protect a public space.' } },
      { id: 'syd3-q2', type: 'Preferences', byLevel: { A1: 'Do you like paper flags or plastic balloons?', A2: 'Do you prefer reusable cloth decorations or throwaway party items?', B1: 'When celebrating outdoors, what eco-friendly habits do you find easiest to keep?', B2: 'Would you rather volunteer on a coastal wildlife reserve or organize zero-waste community festivals?' } },
      { id: 'syd3-q3', type: 'Reasons', byLevel: { A1: 'Why shouldn’t we touch wild birds?', A2: 'Why are lost fishing lines and balloons so dangerous near beaches?', B1: 'Why is polite praise often more effective than anger when asking strangers to change behavior?', B2: 'Why do single-use festive traditions often create unintended ecological costs?' } },
      { id: 'syd3-q4', type: 'Comparisons', byLevel: { A1: 'Is a closed bin better than an open bin?', A2: 'Compare plastic party decorations with reusable fabric bunting.', B1: 'Compare lecturing someone about rules versus offering them an easy, fun alternative.', B2: 'Contrast individual eco-friendly habits at picnics with city-wide bans on single-use plastics.' } },
      { id: 'syd3-q5', type: 'Hypothetical', byLevel: { A1: 'What do you say if someone drops trash?', A2: 'If you saw tourists feeding junk food to wild birds, what would you say politely?', B1: 'If a child was upset about giving up balloons at a beach party, how would you cheer them up?', B2: 'Suppose you designed "Zero-Waste Guidelines" for Sydney beach celebrations—what three realistic rules would lead?' } },
      { id: 'syd3-q6', type: 'Opinions', byLevel: { A1: 'Should beaches ban balloons?', A2: 'Do you think beach parks should ban balloons completely?', B1: 'Are reusable decorations just as festive as traditional disposable ones?', B2: 'Where should cities draw the line between public freedom in parks and wildlife conservation laws?' } },
      { id: 'syd3-q7', type: 'Recommendations', byLevel: { A1: 'What bag is good for a picnic?', A2: 'What three tips make any park or beach picnic cleaner and greener?', B1: 'What practical advice helps families celebrate birthdays or holidays outdoors with zero litter?', B2: 'How can conservation groups communicate with holidaymakers in a way that inspires cooperation?' } },
      { id: 'syd3-q8', type: 'Future Plans', byLevel: { A1: 'Will you use cloth decorations next party?', A2: 'What small eco-friendly change will you try at your next family celebration?', B1: 'If you organized a holiday picnic next year, how would you make it wildlife-safe from the start?', B2: 'How might holiday traditions evolve over the next generation to become truly regenerative for nature?' } },
    ],
    finalChallenge: {
      title: 'Shelly Beach Conservation Debrief',
      objective: 'Explain the wildlife hazards you spotted, how you persuaded the picnic group gently, and why eco-decorations saved the day.',
      requiredVocabNote: 'Use at least 4 wildlife/eco words (e.g. fishing line, sea turtles, bunting, 5 meters, closed bin).',
      requiredGrammar: 'Include 1 diplomatic persuasion phrasing and 2 purpose phrases ("to / in order to / so that").',
      minIdeas: 3,
      suggestedTime: '45–60 seconds',
      byLevel: {
        A1: 'Tell the story in 4–5 simple sentences: the bird & litter, no balloons for turtles, pretty bunting, and clean beach.',
        A2: 'Give a 45-second summary explaining what danger you saw, how you replaced balloons with bunting, and what happened to the bird.',
        B1: 'Deliver a 1-minute conservation debrief highlighting tactful persuasion, non-touch rules, and closed-bin disposal.',
        B2: 'Present a polished 90-second summary uniting marine risk awareness, constructive diplomacy, and joyful zero-waste celebration.',
      },
    },
    teacherGuide: {
      lessonObjective: 'Practise tactful persuasion, purpose clauses, and constructive environmental problem-solving.',
      targetVocabulary: 'Coastal wildlife, litter hazards, reusable party swaps, polite diplomacy.',
      grammarFocus: 'Diplomatic modals (Would you mind...?) and infinitives/clauses of purpose.',
      expectedOutcome: 'Students praise before advising, avoid touching the seabird, explain the turtle-jellyfish risk, swap balloons for 6m fabric bunting, and use closed bins.',
      suggestedTiming: '2m Role Prep · 5m 4-Round Diplomacy · 2m Twist · 2m Debrief',
      commonMistakes: ['Sounding demanding ("You must stop balloons!")', 'Confusing "in order to" + verb with "in order that"', 'Forgetting to verify the bird retreats safely'],
      extensionActivity: 'Design a friendly 3-bullet "Green Beach Christmas" sign for Shelly Beach.',
      easierAdaptation: 'Practise the 2-step "Praise + Ask" formula before Round 1 for A1/A2.',
      challengingAdaptation: 'Run "Disappointed Little Cousin" and "Overflowing Regular Bin" together at B2.',
      assessmentFocus: 'Empathy & tact in persuasion, accurate purpose clauses, and ecological logic.',
    },
  },
];
