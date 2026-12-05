import { MissionData } from '../types/adventure';

export const VIENNA_LAPLAND_MISSIONS: MissionData[] = [
  /* ===================== VIENNA (3 MISSIONS) ===================== */
  {
    id: 'vie-1',
    cityId: 'vienna',
    title: 'The Christmas Market Mystery',
    subtitle: 'A custom-carved holiday ornament has a missing gift tag',
    locationSetting: 'Rathausplatz Christkindlmarkt Wooden Stall #14, Vienna',
    storyBriefing:
      'Lanterns glow across Vienna’s Rathausplatz Christmas Market! A hand-carved wooden angel ornament ordered weeks ago sits on the stall shelf without its personalized ribbon tag—and two different families claim the last hand-painted angel before tonight’s closing bell.',
    communicativeGoal:
      'Ask polite descriptive questions, compare order receipts and engraving details, solve the tag mix-up fairly, and confirm festive gift wrapping.',
    roleA: {
      characterName: 'Jonas Gruber',
      roleTitle: { ts: 'Student (Gift Buyer)', pair: 'Student A (Gift Buyer)' },
      appearance: { skinTone: '#F6D6BD', hairColor: '#4B3621', outfitColor: '#B91C1C', accentColor: '#F59E0B', accessory: 'scarf' },
      situation: 'You came in the freezing evening snow to collect a special hand-carved wooden angel ordered for your grandmother’s 70th birthday.',
      personalGoal: 'Prove which wooden angel belongs to your grandmother’s order and carry it away safely wrapped before the 8:30 PM tram.',
      knows: [
        'Your order slip (#WIEN-108) requested a wooden angel holding a tiny golden flute.',
        'The initials "E.G." should be carved discreetly under the wooden base.',
        'You also hoped to pick up two small cinnamon-dough stars if time permits.',
      ],
      mustDiscover: [
        'Why the stall tag fell off the angel.',
        'Which wooden ornament on the top shelf matches the flute + "E.G." clue.',
        'How long custom velvet box wrapping takes.',
      ],
      secretObjective: 'Ask the woodcarver to tie a dark green velvet ribbon around the gift box AND slip a handwritten German greeting ("Frohe Weihnachten!") inside.',
      possibleDifficulty: 'A second hurried customer already offered extra euros to buy the only remaining carved angel.',
      roleVocabulary: ['ornament', 'carved', 'initials', 'receipt', 'ribbon', 'wooden'],
    },
    roleB: {
      characterName: 'Lukas Wagner',
      roleTitle: { ts: 'Teacher (Master Woodcarver)', pair: 'Student B (Master Woodcarver)' },
      appearance: { skinTone: '#FADCCB', hairColor: '#6B7280', outfitColor: '#92400E', accentColor: '#10B981', accessory: 'apron' },
      situation: 'You run historic Stall #14 at Rathausplatz, carving pinewood angels and nutcrackers while crowds sip spiced punch beside your counter.',
      personalGoal: 'Match each handmade ornament to its rightful owner using physical carving clues and protect your workshop reputation.',
      knows: [
        'Two carved angels remain: one holding a golden flute (with "E.G." underneath!) and one holding a silver star (for another buyer!).',
        'Steaming wind from the punch stall blew three paper order tags off this morning.',
        'Velvet gift wrapping takes 6 minutes, whereas a padded paper bag takes 1 minute.',
      ],
      mustDiscover: [
        'The buyer’s exact receipt number and distinctive details on the carving.',
        'Whether they checked under the base for carved initials.',
        'How urgent their evening tram schedule is.',
      ],
      secretObjective: 'Refuse any bribe from hurried shoppers politely, verify at least two matching details before handing over #WIEN-108, and check the velvet wrap timing.',
      possibleDifficulty: 'A thick glove makes handling tiny brass gift tags tricky in the 2°C cold.',
      roleVocabulary: ['woodcarver', 'match', 'verify', 'bribe', 'velvet box', 'initials'],
    },
    rounds: [
      {
        roundNumber: 1,
        title: 'Start the Conversation',
        objective: 'Greet politely at Vienna’s market stall, introduce your missing gift tag problem, and start checking.',
        byLevel: {
          A1: {
            instruction: 'Use complete simple sentences to begin checking the Christmas ornament order.',
            ukrainianHint: 'Підказка: Привітайтеся біля ятки у Відні і скажіть, що загубився ярлик від різдвяного ангела.',
            promptsA: [
              'Hello! Merry Christmas! Can you help me?',
              'I ordered a small wooden angel for my grandmother.',
              'Here is my paper ticket number 108.',
              'Where is my Christmas gift?',
            ],
            promptsB: [
              'Frohe Weihnachten! Welcome to my wooden stall!',
              'Oh no, the winter wind blew some paper tags away!',
              'Let’s look at the two angels on the shelf.',
              'What does your angel look like?',
            ],
            tip: 'Use warm market greetings—Vienna stalls are cozy and friendly!',
          },
          A2: {
            instruction: 'Use the sentence starters to explain your pickup and the wind mishap.',
            promptsA: [
              'Good evening! I’m here to pick up an order under...',
              'It’s a special birthday gift for my grandmother, and my slip says...',
              'Wait—why doesn’t that angel have a name tag on...?',
              'Could we check which one matches my...?',
            ],
            promptsB: [
              'Welcome! I’m really glad you came with your receipt because...',
              'Earlier today, wind blew off a few paper tags near...',
              'Before I wrap anything, could you describe two details on...?',
              'Someone else also asked about the angels, so let’s verify...',
            ],
            tip: 'Keep the receipt details clear right from the start.',
          },
          B1: {
            instruction: 'Open the interaction using these communicative cues.',
            promptsA: [
              'Greet the woodcarver, explain the grandmother birthday order (#WIEN-108), and ask why the shelf angel looks untagged.',
            ],
            promptsB: [
              'Acknowledge the wind-blown tags, mention a rival buyer offered cash, and politely request physical verification details.',
            ],
            tip: 'Establish fairness before revealing all clues at once.',
          },
          B2: {
            instruction: 'Set a courteous, trustworthy Viennese craft-market tone amid holiday rush.',
            promptsA: [
              'Introduce yourself warmly despite the chilly market rush, present receipt #WIEN-108, and express concern over the untagged display.',
            ],
            promptsB: [
              'Maintain craft-artisan integrity despite tempting cash offers from passers-by, calmly explaining the tag mishap and requesting verification.',
            ],
            tip: 'Build mutual trust right in the opening exchange.',
          },
        },
      },
      {
        roundNumber: 2,
        title: 'Discover the Details',
        objective: 'Compare the flute vs. silver star carvings, base initials ("E.G."), and velvet wrap timing.',
        byLevel: {
          A1: {
            instruction: 'Ask short clear questions to check the carving clues and wrapping time.',
            ukrainianHint: 'Підказка: Спитайте про золоту флейту, літери "E.G." під низом та оксамитову коробку.',
            promptsA: [
              'Does my angel hold a flute or a star?',
              'Look under the angel—are there letters "E.G."?',
              'How long does the nice gift box take?',
              'Can I buy two cinnamon star cookies too?',
            ],
            promptsB: [
              'Aha! This angel holds a golden flute—not a star!',
              'Yes! I see the tiny carved letters "E.G." right here!',
              'A velvet box takes six minutes; a padded bag takes one minute.',
              'Do you have time before your tram?',
            ],
            tip: 'Match two clues (flute + initials) to be 100% certain!',
          },
          A2: {
            instruction: 'Use the starters to confirm physical clues and wrapping speed.',
            promptsA: [
              'My order specifically asked for a tiny golden...',
              'Could you turn the wooden base over to check for...?',
              'How many minutes do I need if I choose the velvet...?',
              'By the way, my tram leaves at 8:30, so...',
            ],
            promptsB: [
              'That matches perfectly! The other angel holds a silver star, whereas yours has...',
              'And yes, the initials "E.G." are carved neatly underneath!',
              'Just to clarify, velvet gift wrapping takes 6 minutes—will you make your...?',
              'Are you hoping to add any small market treats while I wrap?',
            ],
            tip: 'Check how much time remains before the 8:30 PM tram.',
          },
          B1: {
            instruction: 'Ask 3 follow-up questions and confirm physical details + wrapping constraints.',
            promptsA: [
              'Verify the golden flute motif vs. the rival star angel.',
              'Have the woodcarver confirm the "E.G." initials beneath the base.',
              'Check how velvet wrapping + a handwritten card fit your tram schedule.',
            ],
            promptsB: [
              'Confirm both verification clues calmly.',
              'Explain the 6-minute velvet box vs. 1-minute padded bag trade-off and double-check their departure margin.',
            ],
            tip: 'Do not rush past the verification check—accuracy matters!',
          },
          B2: {
            instruction: 'Verify provenance cleanly, weigh presentation quality against transit pressure, and weave in personal wishes.',
            promptsA: [
              'Cross-check both bespoke identifiers (flute icon and concealed "E.G." monogram), inquire about gift-box turnaround, and test readiness for a green ribbon + German card.',
            ],
            promptsB: [
              'Validate provenance rigorously to justify rejecting the rival buyer, explain the 6-minute velvet presentation time, and clarify tram margin.',
            ],
            tip: 'Use precise descriptive language ("monogrammed base", "bespoke commission").',
          },
        },
      },
      {
        roundNumber: 3,
        title: 'Negotiate and Solve the Problem',
        objective: 'Protect the rightful order from the rival shopper, agree on green-velvet wrapping, and manage the tram clock.',
        byLevel: {
          A1: {
            instruction: 'Agree kindly on wrapping, ribbon colour, and greeting card.',
            ukrainianHint: 'Підказка: Попросіть зелену стрічку, листівку «Frohe Weihnachten!» і домовтеся встигнути на трамвай.',
            promptsA: [
              'I have ten minutes before my tram—six minutes is OK!',
              'Please use a dark green ribbon around the velvet box.',
              'Could you write "Frohe Weihnachten!" on a small card inside?',
              'Thank you for keeping my angel safe from the other buyer!',
            ],
            promptsB: [
              'I never sell someone else’s custom gift for extra money!',
              'Green velvet ribbon looks beautiful with pinewood!',
              'Let me write "Frohe Weihnachten!" neatly while it dries.',
              'Here are two free cinnamon stars for your grandmother too!',
            ],
            tip: 'Saying please and thank you earns warm market kindness!',
          },
          A2: {
            instruction: 'Negotiate presentation details and handle cold-weather packing smoothly.',
            promptsA: [
              'Even though the padded bag is faster, I really prefer the velvet box because...',
              'Would it be possible to tie a dark green ribbon and tuck in a...',
              'Since your hands are cold in gloves, I can hold the box lid while you...',
              'Do you think 6 minutes still gives me enough time to reach the tram?',
            ],
            promptsB: [
              'I’ll decline the other customer immediately—your receipt matches every clue.',
              'If you hold the lid steady, wrapping with green ribbon takes only 4 minutes!',
              'I’ll write "Frohe Weihnachten!" inside with pleasure.',
              'Keep the box upright inside your coat bag on the snowy walk to the tram.',
            ],
            tip: 'Working together saves 2 minutes on wrapping!',
          },
          B1: {
            instruction: 'Handle the rival buyer tension, fulfill secret ribbon/card goals, and trim wrapping delay.',
            promptsA: [
              'Insist kindly on the velvet presentation box with a dark green ribbon and handwritten German greeting card.',
              'Offer to steady the ribbon/card while gloved hands wrap so you don’t miss the 8:30 tram.',
            ],
            promptsB: [
              'Firmly turn down higher cash offers on principle.',
              'Negotiate cooperative hands-on wrapping to cut 6 minutes down to 4 minutes.',
            ],
            tip: 'Solve the cold-gloves difficulty cooperatively!',
          },
          B2: {
            instruction: 'Resolve artisan ethics, bespoke presentation wishes, and winter-glove dexterity smoothly.',
            promptsA: [
              'Lobby politely for the full velvet presentation, green ribbon, and German greeting note without missing your tram—offering practical assistance with the ribbon.',
            ],
            promptsB: [
              'Uphold bespoke-order ethics despite lucrative walk-up cash, coordinate tandem wrapping to overcome winter gloves, and ensure protective transit tips.',
            ],
            tip: 'Show practical empathy across the market counter.',
          },
        },
      },
      {
        roundNumber: 4,
        title: 'Reach an Agreement',
        objective: 'Confirm the verified angel is safely boxed, exchange German holiday wishes, and catch the 8:30 tram.',
        byLevel: {
          A1: {
            instruction: 'Finish your Vienna market visit with happy thanks.',
            ukrainianHint: 'Підказка: Подякуйте майстру за подарунок і побажайте «Frohe Weihnachten!»',
            promptsA: [
              'The green ribbon and card look amazing!',
              'Thank you so much! My grandmother will love this angel!',
              'Frohe Weihnachten and goodbye!',
            ],
            promptsB: [
              'Hold the box flat in the snow!',
              'Happy 70th birthday to your grandmother!',
              'Frohe Weihnachten!',
            ],
            tip: 'Say "Frohe Weihnachten!" clearly at the end!',
          },
          A2: {
            instruction: 'Summarize what you received and thank the carver warmly.',
            promptsA: [
              'Thank you for checking the flute and initials and keeping my grandmother’s gift safe!',
              'Green ribbon, German note inside, and still four minutes early for my tram!',
              'Frohe Weihnachten!',
            ],
            promptsB: [
              'It was a pleasure serving an appreciative customer—safe tram ride home!',
              'Let me tuck two warm cinnamon stars in your pocket for the cold walk.',
              'Frohe Weihnachten in Wien!',
            ],
            tip: 'Mention the grandmother’s 70th birthday wish!',
          },
          B1: {
            instruction: 'Summarize the verification win, bespoke finish, and tram readiness.',
            promptsA: [
              'Recap confirming the golden-flute "E.G." angel, cooperative wrapping with green ribbon and card, and smooth tram departure.',
            ],
            promptsB: [
              'Verify safe snow packaging, deliver birthday wishes for the grandmother, and close warmly.',
            ],
            tip: 'Natural, festive Viennese close.',
          },
          B2: {
            instruction: 'Conclude gracefully affirming craftsmanship, integrity, and punctual transit.',
            promptsA: [
              'Express genuine gratitude for both ethical honesty and the refined green-ribbon presentation, noting your crisp tram departure margin.',
            ],
            promptsB: [
              'Close with artisan pride, remind them to shield the pinewood from damp snow on the tram, and extend warm Viennese holiday greetings.',
            ],
            tip: 'Reflective, polite, and celebratory.',
          },
        },
      },
    ],
    plotTwists: [
      {
        id: 'vie1-tw1',
        title: 'Rival Shopper Offers Double Price!',
        eventText: 'A hurried visitor pushes up to the stall waving €50 cash—double the original price—for the carved angel right now!',
        taskA: 'Present receipt #WIEN-108 visibly and calmly ask the woodcarver to honour custom advance orders.',
        taskB: 'Refuse the €50 politely with Viennese dignity, explaining that promises to families matter more than double cash.',
      },
      {
        id: 'vie1-tw2',
        title: 'The Green Ribbon Roll Ends!',
        eventText: 'There is only half a green ribbon left—not enough for a huge bow—plus plenty of sparkling crimson-and-gold market twine!',
        taskA: 'Suggest a smart compromise: wrap the green ribbon neatly around the card inside, or combine thin green + gold ribbons on top.',
        taskB: 'Craft a double-strand green-and-gold bow so the signature dark green colour still shines proudly on the box.',
      },
      {
        id: 'vie1-tw3',
        title: 'Rathaus Clock Chimes 8:20 PM!',
        eventText: 'The giant town hall bells chime 8:20—your tram leaves across the icy plaza in just 10 minutes!',
        taskA: 'Ask for the fastest shortcut past the skating path so you don’t slip while carrying the delicate box.',
        taskB: 'Finish writing "Frohe Weihnachten!" in 15 seconds and point directly to the cleared salted path behind the punch booth.',
      },
    ],
    vocabByLevel: {
      A1: {
        essentialWords: ['angel', 'wood', 'gift', 'tag', 'flute', 'box', 'ribbon', 'tram'],
        usefulExpressions: ['Can you help me?', 'Look underneath!', 'Thank you so much!'],
        travelPhrases: ['At the stall', 'In the snow', 'Ten minutes'],
        topicVocab: ['Christmas market', 'cinnamon', 'Frohe Weihnachten'],
        challengeExpressions: ['Right gift, right person!'],
      },
      A2: {
        essentialWords: ['ornament', 'carved', 'receipt', 'initials', 'velvet', 'wind', 'gloves', 'wrap'],
        usefulExpressions: ['Could you check...', 'Matches my order', 'Hold the lid steady'],
        travelPhrases: ['Wooden market stall', 'Catch the tram', 'Salted path'],
        topicVocab: ['woodcarver', 'pinewood', 'handwritten note'],
        challengeExpressions: ['Fairness comes first', 'Safe for Grandma!'],
      },
      B1: {
        essentialWords: ['provenance', 'verify', 'discreet', 'bribe', 'bespoke', 'monogram', 'artisan', 'turnaround'],
        usefulExpressions: ['Match at least two clues', 'Honour advance orders', 'Just to clarify...'],
        travelPhrases: ['Town hall square', 'Slippery cobbles', 'Gift presentation'],
        topicVocab: ['nutcracker', 'spiced punch', 'gold-and-green bow'],
        challengeExpressions: ['Keep promises over profit', 'Teamwork beats cold fingers'],
      },
      B2: {
        essentialWords: ['integrity', 'lucrative', 'commission', 'dexterity', 'reputation', 'authenticate', 'dignity', 'punctuality'],
        usefulExpressions: ['Validate ownership beyond doubt', 'Decline gracefully on principle', 'Bridge the timing pinch'],
        travelPhrases: ['Illuminated Rathausplatz', 'Pedestrian shortcut', 'Transit deadline'],
        topicVocab: ['heirloom craftsmanship', 'double-strand ribbon', 'festive inscription'],
        challengeExpressions: ['Craftsmanship meets integrity', 'Worth waiting for'],
      },
    },
    grammarMission: {
      primaryTarget: 'Describing & Identifying Objects (It is made of... / The one holding... / Relative Clauses)',
      secondaryTarget: 'Polite Requests & Offers (Could you check...? / Would you like me to...?)',
      explanation: 'When solving lost-tag mysteries at markets, relative clauses ("the angel that holds a flute") distinguish identical-looking items accurately.',
      structures: [
        'The ornament that / which holds a ...',
        'It has + feature + underneath / inside',
        'Could you check if ...? / Let me help you ...',
      ],
      examples: [
        'My grandmother’s ornament is the wooden angel that holds a tiny golden flute.',
        'It has the initials "E.G." which are carved right underneath the base.',
        'Could you tie a green ribbon around the box if I hold the lid steady?',
      ],
      speakingTask: 'Use at least two identifying phrases ("the one holding..." / "which has...") and two polite requests/offers.',
    },
    followUpQuestions: [
      { id: 'vie1-q1', type: 'Personal Experience', byLevel: { A1: 'Do you like wooden Christmas toys?', A2: 'Have you ever bought a handmade gift at a winter market?', B1: 'Describe the most meaningful handmade or personalized gift you have given or received.', B2: 'Why do handmade craft gifts often carry deeper emotional value than mass-produced online orders?' } },
      { id: 'vie1-q2', type: 'Preferences', byLevel: { A1: 'Do you like big stores or small markets?', A2: 'Do you prefer choosing small meaningful gifts or useful practical gifts?', B1: 'When shopping for family birthdays, do you prefer commissioning custom items or buying ready-made gifts?', B2: 'How much extra time and care are you willing to invest for an aesthetic ribbon, card, and personal touch?' } },
      { id: 'vie1-q3', type: 'Reasons', byLevel: { A1: 'Why was it smart to check under the angel?', A2: 'Why did the woodcarver say no to double money?', B1: 'Why are clear receipts and identifying details crucial when ordering custom gifts?', B2: 'Why does refusing lucrative last-minute bribes strengthen a small business’s long-term trust?' } },
      { id: 'vie1-q4', type: 'Comparisons', byLevel: { A1: 'Is a market stall warmer or colder than a big mall?', A2: 'Compare shopping at an outdoor Viennese Christmas market with shopping in London.', B1: 'Compare the atmosphere of an evening wooden craft stall with a busy indoor department store.', B2: 'Contrast the sensory appeal of historic European Christkindlmarkts with sleek modern retail hubs.' } },
      { id: 'vie1-q5', type: 'Hypothetical', byLevel: { A1: 'What do you do if a shop gives you the wrong bag?', A2: 'What would you do if your grandmother’s custom gift was accidentally sold to someone else?', B1: 'If you ran a market stall and two customers claimed the same unique piece without receipts, how would you resolve it?', B2: 'Suppose a sudden storm knocked out power at an entire Christmas market—how could artisans keep sales fair and festive?' } },
      { id: 'vie1-q6', type: 'Opinions', byLevel: { A1: 'Are handwritten cards nice inside gifts?', A2: 'Do you think people care too much about fancy gift wrapping, or does wrapping matter?', B1: 'Should historic city markets protect spots exclusively for local hand-crafters instead of commercial resellers?', B2: 'As holiday markets grow hugely commercialized, how can cities preserve genuine artisan heritage?' } },
      { id: 'vie1-q7', type: 'Recommendations', byLevel: { A1: 'What warm snack is good at a winter market?', A2: 'What two tips help someone pick great handmade gifts without getting cold or lost?', B1: 'What practical advice would you share with tourists buying fragile wooden crafts to carry home on flights?', B2: 'What verification and wrapping habits should artisans adopt to avoid mix-ups during peak December rushes?' } },
      { id: 'vie1-q8', type: 'Future Plans', byLevel: { A1: 'Who will you give a special card to this winter?', A2: 'If you opened a holiday market stall, what handmade thing would you sell?', B1: 'Design a custom Christmas ornament for someone special in your life—describe its shape, colours, and secret message.', B2: 'If you curated a three-stall artisan corner representing your own culture in Vienna, what crafts and stories would headline it?' } },
    ],
    finalChallenge: {
      title: 'Stall #14 Mystery Solved Report',
      objective: 'Summarize clearly how you proved ownership of the wooden angel, protected fairness, and packed it before the tram.',
      requiredVocabNote: 'Include at least 4 market/craft terms (ornament, carved, initials, receipt, velvet box, ribbon).',
      requiredGrammar: 'Use at least 2 identifying relative/descriptive phrases ("the angel that holds...").',
      minIdeas: 3,
      suggestedTime: '45–60 seconds',
      byLevel: {
        A1: 'Tell the story in 4–5 clear sentences: flute angel, "E.G." letters, green ribbon card, and 8:30 tram!',
        A2: 'Give a 45-second summary explaining the wind-blown tags, how you matched two clues, and how cooperative wrapping saved time.',
        B1: 'Deliver a 1-minute recap covering provenance clues, declining the rival offer, green-ribbon personalization, and salted-path tram escape.',
        B2: 'Present a polished 90-second narrative highlighting physical verification, artisan integrity, collaborative timing under pressure, and presentation details.',
      },
    },
    teacherGuide: {
      lessonObjective: 'Practise identifying objects with relative/descriptive language and handling customer-service ethics politely.',
      targetVocabulary: 'Crafts, materials, verification clues, gift wrapping, weather.',
      grammarFocus: 'Relative clauses (which/that) + descriptive prepositions + polite requests.',
      expectedOutcome: 'Students verify golden flute + "E.G." initials, reject the rival cash offer, wrap cooperatively with green ribbon & German note, and catch the 8:30 tram.',
      suggestedTiming: '2m Prep · 4–6m Roleplay · 2m Twist · 2m Mystery Report',
      commonMistakes: ['Omitting relative pronouns awkwardly or saying "what" instead of "which/that"', 'Confusing "wooden" (adj) and "wood" (noun)', 'Skipping the double verification step'],
      extensionActivity: 'Have students write the 2-sentence handwritten birthday note ("Frohe Weihnachten...") in English + German!',
      easierAdaptation: 'Draw a tiny quick sketch on paper showing Angle 1 (flute + E.G.) vs. Angel 2 (star) for A1 learners.',
      challengingAdaptation: 'Trigger Twist 1 ("€50 cash rival") during Round 2 before the initials are checked.',
      assessmentFocus: 'Clarity of object descriptions and persuasive ethical reasoning.',
    },
  },
  {
    id: 'vie-2',
    cityId: 'vienna',
    title: 'The Lost Concert Tickets',
    subtitle: 'Two holiday concert tickets & a sudden seating puzzle',
    locationSetting: 'Vienna Musikverein Golden Hall Box Office, Vienna',
    storyBriefing:
      'Golden chandeliers shimmer inside Vienna’s famous Musikverein before tonight’s Mozart & Christmas Carol Gala! One printed paper ticket was left back at the hotel, and the remaining seats are scattered across two different levels—unless you negotiate a clever seating swap with the box office.',
    communicativeGoal:
      'Explain a missing printed ticket calmly, verify digital confirmation, solve a split-seating puzzle, and agree on concert dress/bag rules before the 7:00 PM downbeat.',
    roleA: {
      characterName: 'Elena Novak',
      roleTitle: { ts: 'Student (Music Lover)', pair: 'Student A (Music Lover)' },
      appearance: { skinTone: '#F7D8C0', hairColor: '#3B281E', outfitColor: '#7C3AED', accentColor: '#FBBF24', accessory: 'glasses' },
      situation: 'You arrived excited for the 7:00 PM Christmas Gala only to realize your printed Seat 14B paper ticket slipped out onto your hotel desk!',
      personalGoal: 'Get both you and your travel companion admitted together smoothly without paying full price for a brand-new ticket.',
      knows: [
        'You have the original email PDF confirmation on your phone battery (currently at 8%!).',
        'Seat 14A is yours, and you hate sitting completely separated from your partner for a special concert.',
        'You also brought a bulky camera backpack that might need coat-check storage.',
      ],
      mustDiscover: [
        'Whether the box office accepts phone PDFs or can reprint Seat 14B before the battery dies.',
        'Whether two seats together exist if someone upgraded or cancelled.',
        'How much coat-check costs and whether cameras are allowed inside the Golden Hall.',
      ],
      secretObjective: 'Charge or show your PDF fast before your phone dies, sit together in the same row (even in the balcony!), and ask whether photos are allowed during final applause.',
      possibleDifficulty: 'A tour group already took the spare aisle seats beside Row 14, leaving 14A alone.',
      roleVocabulary: ['box office', 'reprint', 'seat number', 'balcony', 'cloakroom', 'applause'],
    },
    roleB: {
      characterName: 'Klara Hofstätter',
      roleTitle: { ts: 'Teacher (Musikverein Box Office Manager)', pair: 'Student B (Musikverein Box Office Manager)' },
      appearance: { skinTone: '#FADCCB', hairColor: '#1E293B', outfitColor: '#1E3A8A', accentColor: '#F59E0B', accessory: 'scarf' },
      situation: 'You run the prestigious evening box office at 6:42 PM while bells chime for guests to take their seats in the Golden Hall.',
      personalGoal: 'Verify genuine ticket ownership cleanly, follow Musikverein cloakroom/camera rules, and seat the pair together harmoniously.',
      knows: [
        'You CAN reprint Seat 14B free if they show matching PDF order ID (#MV-904) + photo ID—provided you read it before their phone dies!',
        'Better yet: two cancelled pairs just opened up in Balcony Center Row 2 (amazing acoustics, together!) for zero extra fee if they swap out of Row 14.',
        'Backpacks must go into the free ground-floor cloakroom; flash photography is strictly forbidden during music, though curtain-call photos without flash are fine.',
      ],
      mustDiscover: [
        'Exact booking ID and matching ID card.',
        'Whether they are willing to move from stalls Row 14 to Balcony Center Row 2 just to sit together.',
        'Whether they are carrying any large bags or cameras.',
      ],
      secretObjective: 'Convince the guests to switch cheerfully into Balcony Center Row 2 together (freeing Row 14A for a solo wheelchair companion!), and check their backpack calmly.',
      possibleDifficulty: 'First violin tuning chimes sound in 15 minutes—every minute at the counter counts!',
      roleVocabulary: ['confirmation', 'acoustics', 'swap', 'cloakroom', 'no flash', 'downbeat'],
    },
    rounds: [
      {
        roundNumber: 1,
        title: 'Start the Conversation',
        objective: 'Hurry up to the Musikverein box office at 6:42 PM, explain the missing paper ticket, and check options.',
        byLevel: {
          A1: {
            instruction: 'Use complete sentences to report the missing ticket and low phone battery.',
            ukrainianHint: 'Підказка: Скажіть на касі, що ви забули паперовий квиток у готелі, а телефон скоро сяде.',
            promptsA: [
              'Hello! Merry Christmas! Please help me!',
              'I forgot my paper ticket in my hotel room!',
              'I have the ticket on my phone, but my battery is only 8%!',
              'Can we still go inside the concert at seven?',
            ],
            promptsB: [
              'Good evening! Stay calm—we can check your order.',
              'Show me your phone PDF and your ID card fast!',
              'What is your booking number, please?',
              'Do you also have a big bag with you tonight?',
            ],
            tip: 'Sound urgent yet polite—concert halls love calm manners!',
          },
          A2: {
            instruction: 'Use these starters to explain your ticket issue before your phone battery dies.',
            promptsA: [
              'Excuse me, I have a small problem—I left one paper ticket at...',
              'Could you check my PDF confirmation quickly because my phone...',
              'We also really want to sit together rather than...',
              'Is it possible to reprint our tickets without buying...?',
            ],
            promptsB: [
              'Good evening! Welcome to the Golden Hall—let’s fix that right away!',
              'As long as you have your ID and order code, I can...',
              'Actually, we also have an interesting seating option if you want to sit...',
              'Before we print, I just need to check that large backpack and...',
            ],
            tip: 'Show the PDF immediately before your battery drops further!',
          },
          B1: {
            instruction: 'Open the dialogue naturally using these communicative prompts.',
            promptsA: [
              'Explain leaving Seat 14B at the hotel, flag your dying 8% battery, and ask about sitting together with your companion.',
            ],
            promptsB: [
              'Reassure the guest, verify PDF + ID urgently, introduce the Row 14 split issue, and preview a Balcony Center swap.',
            ],
            tip: 'Establish both ticket verification and seating together right away.',
          },
          B2: {
            instruction: 'Set a composed, refined Vienna concert-hall register under an 18-minute curtain clock.',
            promptsA: [
              'Explain the misplaced physical ticket succinctly without flustering, hand over the dying phone confirmation + ID, and voice your strong desire to sit together.',
            ],
            promptsB: [
              'Project warm Viennese box-office mastery: verify #MV-904 fast, diagnose the Row 14 split complication, and float a mutually beneficial Balcony Center swap.',
            ],
            tip: 'Notice how calm clarity speeds up service far more than panic.',
          },
        },
      },
      {
        roundNumber: 2,
        title: 'Discover the Details',
        objective: 'Verify booking #MV-904, understand why Row 14 split occurred, check Balcony acoustics, and learn bag/photo rules.',
        byLevel: {
          A1: {
            instruction: 'Ask short questions about Balcony seats, backpacks, and photos.',
            ukrainianHint: 'Підказка: Спитайте про балкон, гардероб для рюкзака та чи можна робити фото наприкінці.',
            promptsA: [
              'Here is #MV-904 and my ID! Are the balcony seats good?',
              'Can we sit side by side in the balcony?',
              'Can I take my camera backpack inside?',
              'Can I take one photo at the very end when people clap?',
            ],
            promptsB: [
              'Thank you! Order #MV-904 matches perfectly!',
              'Yes! Balcony Center Row 2 has wonderful music sound and two seats together!',
              'No big backpacks inside—the cloakroom downstairs is completely free!',
              'No photos during music, please! One no-flash photo during final clapping is OK.',
            ],
            tip: 'Balcony Center has great sound AND keeps partners together!',
          },
          A2: {
            instruction: 'Exchange details on the seat swap, cloakroom cost, and photo policy.',
            promptsA: [
              'Does moving to Balcony Center Row 2 cost any extra money?',
              'Why did Row 14 end up split when we booked early?',
              'Where do I leave my heavy camera bag, and how much does it cost?',
              'Are we allowed to take quiet photos after the orchestra finishes?',
            ],
            promptsB: [
              'The balcony swap is completely free—and in fact it helps a wheelchair companion sit by...',
              'The Golden Hall sound rises right up to Balcony Center, so acoustics are...',
              'Check your backpack free at the ground cloakroom—flash is strictly off during music, though...',
              'Just remember the first bell rings in twelve minutes!',
            ],
            tip: 'Check both acoustics and helping another concertgoer!',
          },
          B1: {
            instruction: 'Ask 3 follow-up questions and clarify one misconception about balcony value or photography.',
            promptsA: [
              'Question whether Balcony Center gives worse sound/view than downstairs Row 14.',
              'Clarify cloakroom cost and pickup queue time after the show.',
              'Verify exact photography limits during applause.',
            ],
            promptsB: [
              'Dispel the myth about balcony seats in the Musikverein—explain sound acoustics AND the helpful accessibility reason for Row 14.',
              'Clarify free cloakroom rules and strict flash ban.',
            ],
            tip: 'Use "Just to make sure I understood—you mean..."',
          },
          B2: {
            instruction: 'Evaluate acoustic trade-offs, seating ethics, and venue protocol with discernment.',
            promptsA: [
              'Scrutinize moving from downstairs orchestra rows to upper balcony, check cloakroom logistics for valuable camera gear, and probe final-bow photo etiquette.',
            ],
            promptsB: [
              'Explain Musikverein’s famed reverberation from Center Balcony, reveal how freeing Row 14 accommodates a wheelchair companion, and define strict silent/flash-free protocol.',
            ],
            tip: 'Notice how empathy makes the swap feel generous rather than a downgrade.',
          },
        },
      },
      {
        roundNumber: 3,
        title: 'Negotiate and Solve the Problem',
        objective: 'Accept the Balcony Center swap happily, solve camera safety at coat check, and get reprinted tickets before 6:55 PM.',
        byLevel: {
          A1: {
            instruction: 'Agree kindly on the balcony swap, coat check, and no-flash photo rule.',
            ukrainianHint: 'Підказка: Погодьтеся на балкон разом, здайте рюкзак у гардероб і подякуйте за перегляд квитків.',
            promptsA: [
              'OK! Two seats together in Balcony Center Row 2 sounds wonderful!',
              'I am happy to help the wheelchair guest sit in Row 14!',
              'I will take out my small phone and put the big bag in the free cloakroom.',
              'We promise—no flash and no photos during the music!',
            ],
            promptsB: [
              'Thank you for being so kind! Here are your two new paper tickets!',
              'Your camera stays safe and locked in the attended cloakroom.',
              'Walk up the marble stairs—Door 4 leads right to Balcony Center!',
              'Enjoy Mozart and the Christmas choir!',
            ],
            tip: 'Remember to take your phone or small wallet out before checking the backpack!',
          },
          A2: {
            instruction: 'Use compromise starters to lock the seat swap and safe bag handling.',
            promptsA: [
              'Knowing it helps another guest and puts us side-by-side makes the swap...',
              'What if I check the bulky backpack and only carry my tiny...',
              'Could you please print paper copies for BOTH seats so we don’t depend on my 5% phone?',
              'Which staircase goes fastest up to Balcony Center?',
            ],
            promptsB: [
              'Printing two crisp paper tickets right now—zero battery stress!',
              'Yes, pocket your phone on silent/airplane mode and leave the heavy pack downstairs.',
              'Door 4 on the grand marble stairs puts you right in Balcony Center Row 2!',
              'Let’s hurry—you have 10 cozy minutes before downbeat!',
            ],
            tip: 'Printing BOTH tickets removes the dead-battery risk forever!',
          },
          B1: {
            instruction: 'Finalize the Row 14 -> Balcony swap, resolve camera storage worry, and secure full paper reprints.',
            promptsA: [
              'Accept Balcony Center Row 2 enthusiastically once acoustics and accessibility benefits are clear.',
              'Request paper reprints for both seats, check the bulky backpack, and clarify zero-flash applause photo etiquette.',
            ],
            promptsB: [
              'Reprint both passes cleanly, reassure the guest on attended cloakroom security, and give exact Door 4 directions before 6:55 PM.',
            ],
            tip: 'Confirm phone goes on silent mode before doors shut!',
          },
          B2: {
            instruction: 'Harmonize personal seat preference, equipment security, and generous concert-hall courtesy decisively.',
            promptsA: [
              'Embrace the Balcony Center Row 2 swap graciously, safeguard your camera inside the staffed cloakroom while requesting physical reprints for both seats, and pledge impeccable etiquette.',
            ],
            promptsB: [
              'Issue dual paper reprints swiftly, reinforce security guarantees at the attended cloakroom, and route the guests gracefully up Staircase Door 4 before the final bell.',
            ],
            tip: 'High-polish diplomatic exchange.',
          },
        },
      },
      {
        roundNumber: 4,
        title: 'Reach an Agreement',
        objective: 'Confirm tickets in hand, cloakroom step, silent phone, and Balcony Row 2 seats before 7:00 PM.',
        byLevel: {
          A1: {
            instruction: 'Confirm everything and hurry happily to your concert seats.',
            ukrainianHint: 'Підказка: Підсумуйте: нові паперові квитки, гардероб, тихий телефон і балкон ряд 2!',
            promptsA: [
              'Two paper tickets for Balcony Center Row 2—check!',
              'Free cloakroom downstairs, Door 4 upstairs, phone off!',
              'Thank you so much! Merry Christmas!',
            ],
            promptsB: [
              'Everything is solved with eight minutes to spare!',
              'Have a magical evening in the Golden Hall!',
              'Frohe Weihnachten!',
            ],
            tip: 'Leave the counter smiling and unhurried!',
          },
          A2: {
            instruction: 'Recap your reprinted passes, cloakroom plan, and photo promise.',
            promptsA: [
              'So: two paper tickets in Balcony Center Row 2, bag in free cloakroom, silent phone, and no flash during music!',
              'Thank you for turning a panic moment into an even better evening.',
              'Enjoy your Christmas Eve night at the Musikverein!',
            ],
            promptsB: [
              'You’re very welcome—remember Door 4 at the top of the stairs!',
              'First violin note begins in just a few minutes—enjoy every song!',
            ],
            tip: 'State the staircase number cleanly.',
          },
          B1: {
            instruction: 'Confirm the complete resolution, next immediate steps, and curtain etiquette.',
            promptsA: [
              'Recap dual paper passes, Balcony Center Row 2 location, cloakroom deposit, and final-applause-only photo rule.',
            ],
            promptsB: [
              'Confirm Door 4 directions, coat-check ticket reminder, and wish them a transcendent Vienna gala.',
            ],
            tip: 'Keep the close crisp—the concert starts any minute.',
          },
          B2: {
            instruction: 'Close cleanly with refined Viennese courtesy and complete logistical clarity.',
            promptsA: [
              'Confirm tickets, cloakroom check, silent device protocol, and genuine appreciation for transforming a split-seat hiccup into a generous balcony upgrade.',
            ],
            promptsB: [
              'Verify Staircase Door 4 access, mention the golden intermission lounge if they need water later, and offer a warm seasonal farewell.',
            ],
            tip: 'Smooth, cultured, and decisive.',
          },
        },
      },
    ],
    plotTwists: [
      {
        id: 'vie2-tw1',
        title: 'Phone Battery Hits 1%!',
        eventText: 'Your phone screen flashes red at 1% battery and goes completely black right before the box office clerk reads the 6-digit code!',
        taskA: 'Remember your surname + booking email address or last 4 digits of the payment card immediately so the clerk can look it up manually!',
        taskB: 'Stay calm, search your guest list by surname + photo ID card in 10 seconds, and plug their phone briefly behind your desk if needed.',
      },
      {
        id: 'vie2-tw2',
        title: 'Cloakroom Queue Looks Long',
        eventText: 'Thirty coats are queued at the ground-floor cloakroom with only 6 minutes left until the orchestra tunes!',
        taskA: 'Offer to leave your camera safely in a zipped coat pocket if jackets go faster at the express bag shelf, or ask which cloakroom wing is quieter.',
        taskB: 'Point them straight to the East Side cloakroom window (zero queue!) reserved for Balcony guests.',
      },
      {
        id: 'vie2-tw3',
        title: 'Surprise Encore Invitation!',
        eventText: 'Tonight’s Gala includes a surprise audience sing-along of "Silent Night" (Stille Nacht) during the finale!',
        taskA: 'Ask excitedly whether English/German lyric sheets are placed on Balcony seats so everyone can join in.',
        taskB: 'Hand over two gold-trimmed printed Gala lyric cards right at the box office counter with a warm smile.',
      },
    ],
    vocabByLevel: {
      A1: {
        essentialWords: ['ticket', 'concert', 'phone', 'bag', 'balcony', 'photo', 'seat', 'music'],
        usefulExpressions: ['Forgot at hotel', 'Sit together', 'No flash!'],
        travelPhrases: ['Box office', 'Downstairs', 'Up the stairs'],
        topicVocab: ['Mozart', 'clap', 'choir'],
        challengeExpressions: ['Just in time for music!'],
      },
      A2: {
        essentialWords: ['reprint', 'battery', 'cloakroom', 'backpack', 'camera', 'acoustics', 'swap', 'curtain'],
        usefulExpressions: ['As long as...', 'For free', 'Side by side'],
        travelPhrases: ['Golden Hall', 'Door 4', 'Hotel desk'],
        topicVocab: ['orchestra', 'applause', 'ID card'],
        challengeExpressions: ['No battery panic!', 'Even better sound'],
      },
      B1: {
        essentialWords: ['confirmation', 'accessible', 'reverberation', 'attended', 'strictly', 'etiquette', 'downbeat', 'misplaced'],
        usefulExpressions: ['Free up Row 14 for...', 'Zero extra charge', 'Put your device on silent'],
        travelPhrases: ['Grand marble stairs', 'Balcony Center', 'Express coat check'],
        topicVocab: ['curtain call', 'wheelchair companion', 'first bell'],
        challengeExpressions: ['Turn stress into kindness', 'Crisp paper pass'],
      },
      B2: {
        essentialWords: ['acoustics', 'prestigious', 'provenance', 'courtesy', 'attended', 'dispel', 'harmoniously', 'reverberate'],
        usefulExpressions: ['Mutually beneficial swap', 'Safeguard valuable equipment', 'Strict flash-free protocol'],
        travelPhrases: ['Musikverein Golden Hall', 'East Wing cloakroom', 'Curtain-call ovation'],
        topicVocab: ['symphony gala', 'acoustic projection', 'lyric programme'],
        challengeExpressions: ['Grace under a ticking clock', 'Refined concert etiquette'],
      },
    },
    grammarMission: {
      primaryTarget: 'Zero, First & Mixed Conditionals with Provided / As Long As',
      secondaryTarget: 'Modal Verbs of Rule & Permission (must / aren’t allowed to / can)',
      explanation: 'At concert halls and box offices, rules and solutions rely heavily on conditional conditions ("As long as you show ID, I can reprint...") and permission modals.',
      structures: [
        'As long as / Provided (that) you have ..., we can ...',
        'Guests aren’t allowed to + verb / Backpacks must + passive',
        'If we swap seats, another guest will be able to ...',
      ],
      examples: [
        'As long as you show your photo ID and order number, I can reprint both tickets for free.',
        'Large backpacks must go in the cloakroom, and guests aren’t allowed to use camera flash.',
        'If we move to Balcony Center Row 2, we can sit side by side with better acoustics!',
      ],
      speakingTask: 'Use at least one "As long as / Provided..." condition and two venue rules with "must / aren’t allowed to / can".',
    },
    followUpQuestions: [
      { id: 'vie2-q1', type: 'Personal Experience', byLevel: { A1: 'Do you like classical music or holiday songs?', A2: 'Have you ever lost or forgotten a ticket right before an event?', B1: 'Describe a live concert or show where the hall itself felt just as special as the music.', B2: 'What live musical memory stays sharpest in your mind—and what role did the venue’s atmosphere play?' } },
      { id: 'vie2-q2', type: 'Preferences', byLevel: { A1: 'Do you like sitting close to the front or high on a balcony?', A2: 'Would you swap closer seats just to sit next to your friend?', B1: 'In a theatre or concert hall, do you prioritize view closeness, acoustic balance, or sitting with friends?', B2: 'Do you prefer spontaneous ticket-booth moments or triple-checked paper-and-digital redundancy days ahead?' } },
      { id: 'vie2-q3', type: 'Reasons', byLevel: { A1: 'Why shouldn’t phones ring or flash at concerts?', A2: 'Why must big backpacks stay outside a crowded concert hall?', B1: 'Why do historic concert halls enforce strict flash-photography and noise etiquette?', B2: 'Why is acoustic architecture like Vienna’s Golden Hall celebrated around the world centuries later?' } },
      { id: 'vie2-q4', type: 'Comparisons', byLevel: { A1: 'Is a classical concert quieter than a pop concert?', A2: 'Compare a formal classical music gala with a street Christmas choir.', B1: 'Compare the experience of attending a classical gala in Vienna versus a Broadway musical in New York.', B2: 'Contrast the unwritten rules of etiquette at a pop stadium tour versus an acoustic European concert hall.' } },
      { id: 'vie2-q5', type: 'Hypothetical', byLevel: { A1: 'What do you do if your phone battery dies at a station?', A2: 'What would you do if your friend couldn’t sit next to you at a special concert?', B1: 'If a venue told you no cameras or phones could enter the hall at all, how would that change your evening?', B2: 'Suppose classic concert halls banned smartphones completely inside seating areas—would audiences enjoy concerts more or less?' } },
      { id: 'vie2-q6', type: 'Opinions', byLevel: { A1: 'Are free cloakrooms good for visitors?', A2: 'Do you think people spend too much time filming concerts instead of listening?', B1: 'Should concert halls allow photos during the final applause, or keep concerts screen-free?', B2: 'How has constant smartphone filming altered collective presence at live arts events?' } },
      { id: 'vie2-q7', type: 'Recommendations', byLevel: { A1: 'What should you always check before leaving a hotel?', A2: 'Give two smart tips for someone attending a famous concert in Europe for the first time.', B1: 'What backup habits prevent smartphone-battery disasters while travelling abroad?', B2: 'What combination of preparation and venue flexibility helps tourists get the most out of sold-out cultural performances?' } },
      { id: 'vie2-q8', type: 'Future Plans', byLevel: { A1: 'What music concert do you want to visit one day?', A2: 'If you went to Vienna next winter, what classical piece or holiday concert would you pick?', B1: 'Plan a dream music-themed evening in any city—from dress code and transport to dinner after applause.', B2: 'If you redesigned digital ticketing for heritage halls, how would you keep accessibility seamless without tech failures?' } },
    ],
    finalChallenge: {
      title: 'Golden Hall Pre-Curtain Briefing',
      objective: 'Summarize clearly how you rescued the missing ticket, solved the split-seat puzzle, and secured your Balcony Center evening.',
      requiredVocabNote: 'Use at least 4 concert terms (box office, reprint, balcony, acoustics, cloakroom, no flash).',
      requiredGrammar: 'Include at least 1 "As long as / Provided..." clause + 2 modal rules (must / allowed to).',
      minIdeas: 3,
      suggestedTime: '45–60 seconds',
      byLevel: {
        A1: 'Tell your concert rescue story in 4–5 sentences: phone ticket, balcony together, free bag room, and Door 4!',
        A2: 'Give a 45-second summary explaining the 8% battery panic, the Balcony Row 2 swap, and why you won’t use flash.',
        B1: 'Deliver a 1-minute debrief highlighting manual #MV-904 verification, helping the wheelchair companion via the swap, cloakroom care, and Door 4 route.',
        B2: 'Present a polished 90-second summary balancing acoustic merit, accessibility courtesy, physical ticket security, and refined concert-hall protocol.',
      },
    },
    teacherGuide: {
      lessonObjective: 'Manage real-world venue emergencies calmly using conditional conditions (as long as) and polite modal etiquette.',
      targetVocabulary: 'Concert venues, ticketing, acoustics, storage & photography rules.',
      grammarFocus: 'As long as / Provided that + modals of rule/permission.',
      expectedOutcome: 'Students verify #MV-904 before battery failure, cheerfully accept Balcony Center Row 2 together, check backpack at free cloakroom, and follow no-flash protocol.',
      suggestedTiming: '2m Prep · 5m Roleplay · 2m 1%-Battery Twist · 2m Briefing',
      commonMistakes: ['Saying "allowed for taking photos" instead of "allowed to take photos"', 'Using "mustn’t" when meaning "don’t have to"', 'Forgetting to ask for BOTH paper copies'],
      extensionActivity: 'Have pairs act out whispering "Quietly, Door 4!" and asking an usher politely to find Row 2 inside the darkened hall.',
      easierAdaptation: 'Give A1 students a visual 4-step icon flow: Phone -> ID -> Balcony Card -> Coat Check.',
      challengingAdaptation: 'Combine Twist 1 (1% battery dies) and Twist 2 (express East cloakroom) cleanly.',
      assessmentFocus: 'Polite urgency under pressure and accurate conditional/modal grammar.',
    },
  },
  {
    id: 'vie-3',
    cityId: 'vienna',
    title: 'The Perfect Viennese Café',
    subtitle: 'Choosing warm holiday treats & planning a cozy Christmas break',
    locationSetting: 'Historic Kaffeehaus Pastry Counter & Marble Window Table, Vienna',
    storyBriefing:
      'Snowflakes drift softly past tall arched café windows while trays of steaming Apfelstrudel, Sachertorte, and spiced hot chocolate pass by! You have 45 relaxing minutes in an iconic Viennese coffeehouse—yet two very different cravings, one nut allergy check, and the last cozy marble window booth need sorting out.',
    communicativeGoal:
      'Discuss sweet & warm drink preferences, verify food ingredients politely, compare table etiquette in a traditional Viennese café, and plan a leisurely 45-minute break.',
    roleA: {
      characterName: 'Hanna Weber',
      roleTitle: { ts: 'Student (Pastry & Café Explorer)', pair: 'Student A (Pastry Explorer)' },
      appearance: { skinTone: '#F9DEC9', hairColor: '#8B4513', outfitColor: '#E11D48', accentColor: '#FDE68A', accessory: 'beret' },
      situation: 'After walking three snowy kilometres around Vienna, your toes are freezing and you are craving a classic pastry plus a peaceful seat by the window.',
      personalGoal: 'Choose two delicious holiday treats to share, guarantee nothing contains hazelnuts, and spend 45 unhurried minutes journaling and warming up.',
      knows: [
        'You have a mild hazelnut allergy—so checking pastry fillings matters before ordering!',
        'Sharing one warm Apfelstrudel and one rich slice of Sachertorte lets you taste both legends.',
        'In Viennese cafés, guests can linger slowly over one drink without waiters rushing them out.',
      ],
      mustDiscover: [
        'Which pastries contain zero hazelnuts or almond marzipan.',
        'What warm seasonal drinks are non-caffeinated or cozy for late afternoon.',
        'Whether the marble window booth is reserved or free to take right now.',
      ],
      secretObjective: 'Order one hot spiced apple-cinnamon drink OR decaf Melange AND check that BOTH desserts are 100% nut-free before sitting down.',
      possibleDifficulty: 'Only one corner window table sits beside the cozy radiator—and a polite gentleman is holding the doorway.',
      roleVocabulary: ['allergy', 'apfelstrudel', 'window booth', 'spiced', 'unhurried', 'ingredients'],
    },
    roleB: {
      characterName: 'Moritz Lindner',
      roleTitle: { ts: 'Teacher (Head Waiter / Ober)', pair: 'Student B (Head Waiter)' },
      appearance: { skinTone: '#F4CEB3', hairColor: '#2D3748', outfitColor: '#0F172A', accentColor: '#F59E0B', accessory: 'glasses' },
      situation: 'You are a proud traditional Viennese café waiter wearing a crisp black waistcoat, carrying silver water-and-coffee trays.',
      personalGoal: 'Provide attentive, knowledgeable heritage hospitality, protect guests from allergens, and guide them smoothly to the cozy window booth.',
      knows: [
        'Warm Apfelstrudel with vanilla sauce is 100% nut-free (only apples, cinnamon, raisins, butter pastry)!',
        'Today’s seasonal Hazelnut Praline Torte HAS nuts, whereas Classic Sachertorte (dark chocolate + apricot jam) is safe and nut-free!',
        'The corner radiator window booth is unreserved! Every café drink comes automatically with a complimentary cold glass of Vienna mountain spring water on a silver tray.',
      ],
      mustDiscover: [
        'Exact allergen details (hazelnuts vs. all nuts/dairy).',
        'Whether your guests prefer sweet chocolate, fruity warm strudel, or both shared.',
        'Whether they know café tipping/lingering customs and need time for postcards.',
      ],
      secretObjective: 'Recommend pairing nut-free Apfelstrudel + Sachertorte to share, serve complimentary silver-tray spring water proudly, and invite them to linger 45 minutes without rushing.',
      possibleDifficulty: 'Fresh Apfelstrudel takes 8 extra minutes to warm through in the oven if they want hot vanilla sauce.',
      roleVocabulary: ['nut-free', 'apricot jam', 'silver tray', 'complimentary', 'linger', 'vanilla sauce'],
    },
    rounds: [
      {
        roundNumber: 1,
        title: 'Start the Conversation',
        objective: 'Step out of snowy Vienna into the warm café, request the window booth, and ask for menu guidance.',
        byLevel: {
          A1: {
            instruction: 'Use complete sentences to greet the waiter and ask for a warm window seat.',
            ukrainianHint: 'Підказка: Привітайтеся у віденській кав’ярні, попросіть теплий столик біля вікна і запитайте про торти.',
            promptsA: [
              'Hello! It is very snowy outside! Happy Christmas!',
              'Is that warm table by the window free?',
              'We want hot drinks and Christmas cake, please.',
              'Wait—I cannot eat hazelnuts. Can you help us choose?',
            ],
            promptsB: [
              'Grüß Gott and welcome inside from the snow!',
              'Yes! That warm corner table by the window is free for you!',
              'Do not worry—I know all cake ingredients carefully.',
              'Do you like hot apple pie or chocolate cake?',
            ],
            tip: 'Tell the waiter about the allergy right away!',
          },
          A2: {
            instruction: 'Use the sentence starters to request the booth and check café offerings.',
            promptsA: [
              'Good afternoon! What a cozy café—is the marble booth near the...',
              'We’d love to warm up for 45 minutes with hot drinks and...',
              'Before we look closely, I should mention I have an allergy to...',
              'What holiday pastries and warm drinks do you recommend today?',
            ],
            promptsB: [
              'Welcome in! Please sit right by the sunny radiator window—it’s...',
              'Thank you for telling me about your hazelnut allergy right away!',
              'First, let me explain which cakes are 100% nut-free and which...',
              'Would you prefer something fruity and warm, or rich dark chocolate?',
            ],
            tip: 'Sound relaxed—Viennese cafés are made for lingering warmly.',
          },
          B1: {
            instruction: 'Open the café interaction smoothly using these speaking cues.',
            promptsA: [
              'Greet the waiter out of the snow, ask if the radiator window booth is unreserved, and state your hazelnut allergy clearly.',
            ],
            promptsB: [
              'Offer warm heritage hospitality, confirm the window table is free, and invite their taste and temperature preferences.',
            ],
            tip: 'Highlight both comfort (45-minute break) and allergy safety.',
          },
          B2: {
            instruction: 'Adopt warm, unhurried Viennese Kaffeehaus charm while flagging dietary safety cleanly.',
            promptsA: [
              'Step in from snowy streets, inquire gracefully after the corner radiator booth, share your wish for a restful 45-minute stop, and disclose a strict hazelnut allergy upfront.',
            ],
            promptsB: [
              'Deliver poised Ober-waiter hospitality—welcoming them into the unreserved booth, treating the allergy check with reassuring precision, and previewing house classics.',
            ],
            tip: 'Vienna waiters are famous for warm formality ("May I take your coats?").',
          },
        },
      },
      {
        roundNumber: 2,
        title: 'Discover the Details',
        objective: 'Check cake ingredients (Apfelstrudel & Sachertorte vs. Hazelnut Torte), warm-up times, drinks, and silver-tray water.',
        byLevel: {
          A1: {
            instruction: 'Ask short clear questions about nuts, warm sauce, drinks, and café rules.',
            ukrainianHint: 'Підказка: Перевірте, чи є горіхи у штруделі й Захері, та спитайте про гарячі напої без кофеїну.',
            promptsA: [
              'Does the apple strudel have any nuts?',
              'What is inside the famous Sachertorte cake?',
              'What warm drink has no coffee in it?',
              'Why is there a glass of cold water on the coffee tray?',
            ],
            promptsB: [
              'Apple strudel has ONLY apples, cinnamon, raisins—zero nuts!',
              'Sachertorte has dark chocolate and sweet apricot jam—zero nuts too!',
              'Try warm spiced apple-cinnamon juice, or decaf Viennese coffee with milk!',
              'In Vienna, cold mountain water is always free—so you can sit and talk slowly!',
            ],
            tip: 'Learn about the free Vienna silver-tray water tradition!',
          },
          A2: {
            instruction: 'Compare safe cakes, oven wait times, and drink options carefully.',
            promptsA: [
              'What about the Hazelnut Praline Torte—should I avoid that one completely?',
              'How long does warm Apfelstrudel with vanilla sauce take to arrive?',
              'Could you tell me what’s in a Melange versus hot apple-cinnamon tea?',
              'Is it rude if we stay at this window table for 45 minutes just talking?',
            ],
            promptsB: [
              'Definitely skip the Praline Torte! Both Apfelstrudel and classic Sachertorte are 100% nut-free.',
              'Freshly warmed strudel with hot vanilla sauce takes eight minutes in our oven.',
              'We can make a gentle decaf Melange, or rich cinnamon-apple infusion if you want zero caffeine.',
              'Never rude! In a true Viennese café, guests are welcome to read, write postcards, and stay all afternoon!',
            ],
            tip: 'Notice how both safe cakes can be ordered cleanly!',
          },
          B1: {
            instruction: 'Ask 3 follow-up questions covering allergens, timing, and Viennese café culture.',
            promptsA: [
              'Verify nut-free separation in the kitchen between Hazelnut Torte and Sachertorte/Apfelstrudel.',
              'Ask about the 8-minute strudel wait vs. immediate service.',
              'Clarify caffeine-free festive drink choices and whether lingering 45 minutes feels polite.',
            ],
            promptsB: [
              'Confirm strict kitchen safety for Apfelstrudel and Sachertorte.',
              'Explain the heritage silver-tray water custom and why 8 minutes lets them settle in comfortably.',
            ],
            tip: 'Check kitchen cross-contact reassuringly.',
          },
          B2: {
            instruction: 'Probe allergen protocols, pastry preparation pacing, and authentic Kaffeehaus etiquette with nuance.',
            promptsA: [
              'Inquire closely into nut-free kitchen prep alongside the Praline Torte, weigh the 8-minute strudel warm-up against a 45-minute break, and ask about traditional seating expectations.',
            ],
            promptsB: [
              'Explain ingredient profiles (apples/cinnamon vs. dark chocolate/apricot jam) cleanly, position the 8-minute oven pause as part of unhurried Kaffeehaus rhythm, and celebrate the silver-tray water tradition.',
            ],
            tip: 'Sound genuinely curious about Vienna’s UNESCO-listed coffeehouse culture.',
          },
        },
      },
      {
        roundNumber: 3,
        title: 'Negotiate and Solve the Problem',
        objective: 'Agree on sharing Apfelstrudel + Sachertorte safely, choose cozy drinks, and enjoy 8-minute cozy pacing.',
        byLevel: {
          A1: {
            instruction: 'Pick safe cakes and warm drinks together happily.',
            ukrainianHint: 'Підказка: Замовте разом яблучний штрудель, торт Захер і теплий яблучний напій або каву без кофеїну.',
            promptsA: [
              'Let’s share ONE warm Apfelstrudel and ONE Sachertorte!',
              'That way we taste both famous Vienna cakes—zero nuts!',
              'Can I have hot spiced apple-cinnamon juice, please?',
              'Waiting eight minutes is great—we can warm our hands by the window!',
            ],
            promptsB: [
              'A classic combination! Two forks, two legends, 100% nut-free!',
              'Hot spiced apple-cinnamon drink plus one decaf Melange coming right up!',
              'I will bring cold Vienna water right now while your strudel warms.',
              'Take all forty-five minutes—no rush at all!',
            ],
            tip: 'Sharing two cakes with two forks gives you the best of Vienna!',
          },
          A2: {
            instruction: 'Use negotiation phrases to blend dessert sharing, safe drinks, and unhurried comfort.',
            promptsA: [
              'Since I’m not sure whether I want fruity or chocolate, how about sharing...?',
              'I’m completely fine waiting 8 minutes for hot vanilla sauce if you bring drinks first!',
              'I’d prefer the hot spiced apple-cinnamon drink because caffeine keeps me...',
              'Can you also bring two clean napkins and a small café postcard if you have any?',
            ],
            promptsB: [
              'Serving drinks and cold mountain water immediately while the strudel warms is our standard!',
              'And cutting Sachertorte cleanly with a fresh nut-free knife keeps everything extra safe.',
              'Here are two vintage café postcards on the house while you watch the snow!',
              'Just call softly when you are ready for the bill—never any hurry.',
            ],
            tip: 'Mentioning a clean separate pastry knife shows real allergen care!',
          },
          B1: {
            instruction: 'Coordinate shared tasting, allergen safety precision, and pacing effortlessly.',
            promptsA: [
              'Propose splitting both nut-free icons (Apfelstrudel + Sachertorte) to experience both textures.',
              'Request drinks immediately while the strudel warms for 8 minutes, ordering spiced apple cider or decaf Melange.',
            ],
            promptsB: [
              'Confirm a fresh nut-free knife and dedicated plating for Sachertorte/Apfelstrudel.',
              'Deliver silver-tray water and vintage café postcards promptly so the 45-minute break begins cleanly.',
            ],
            tip: 'Balance indulgence, safety, and Vienna’s slow rhythm.',
          },
          B2: {
            instruction: 'Orchestrate a restorative 45-minute café pause uniting gastronomy, allergen certainty, and unhurried grace.',
            promptsA: [
              'Negotiate a shared two-cake tasting board—balancing warm spiced strudel against bittersweet apricot-chocolate Sachertorte—paired with caffeine-free seasonal warmth and 8-minute drink-first pacing.',
            ],
            promptsB: [
              'Guarantee spotless cross-contamination safeguards (fresh slicing knife, separate tray), confirm immediate silver-tray water + drinks delivery, and preserve unhurried Austrian hospitality.',
            ],
            tip: 'Notice how food safety and hospitality elevate each other.',
          },
        },
      },
      {
        roundNumber: 4,
        title: 'Reach an Agreement',
        objective: 'Confirm the nut-free feast order, settle into the warm window booth, and toast 45 cozy minutes in Vienna.',
        byLevel: {
          A1: {
            instruction: 'Confirm your cozy order and relax by the snowy window.',
            ukrainianHint: 'Підказка: Підтвердіть безпечне замовлення і насолоджуйтеся затишним відпочинком у Відні!',
            promptsA: [
              'One warm Apfelstrudel, one Sachertorte, two hot drinks—no nuts!',
              'Thank you! This window booth is so warm and peaceful!',
              'Happy holidays in Vienna!',
            ],
            promptsB: [
              'Drinks and fresh water are coming right away!',
              'Warm strudel arrives in eight minutes!',
              'Enjoy your cozy afternoon and Frohe Weihnachten!',
            ],
            tip: 'Say the order cleanly one final time.',
          },
          A2: {
            instruction: 'Recap your safe order, silver-tray service, and 45-minute plan.',
            promptsA: [
              'So: drinks and cold mountain water first, then hot nut-free Apfelstrudel and Sachertorte to share!',
              'Forty-five peaceful minutes writing postcards by the snow-covered window—pure bliss!',
              'Thank you for checking ingredients so carefully!',
            ],
            promptsB: [
              'Freshly sliced with a clean knife—everything will be completely safe and delicious.',
              'Relax as long as you wish—have a magical Viennese holiday!',
            ],
            tip: 'Express genuine warmth for careful allergy service.',
          },
          B1: {
            instruction: 'Summarize the finalized café order, kitchen safety check, and relaxed schedule.',
            promptsA: [
              'Recap shared nut-free desserts, caffeine-free drink choice, 8-minute drinks-first pacing, and unhurried window-booth relaxation.',
            ],
            promptsB: [
              'Confirm separate utensil prep, immediate silver-tray water delivery, and courteous café welcome.',
            ],
            tip: 'End smoothly like seasoned travelers.',
          },
          B2: {
            instruction: 'Close with refined gratitude, clear allergen verification, and savoring the snow-globe window view.',
            promptsA: [
              'Summarize the phased order gracefully—first drinks beside steaming glass windows, then two shared nut-free classics—expressing warmth for thorough dietary care.',
            ],
            promptsB: [
              'Verify spotless preparation, invite unhurried conversation until the evening bells, and bow out warmly as a classic Viennese Ober.',
            ],
            tip: 'Unrushed, warm, and deeply atmospheric.',
          },
        },
      },
    ],
    plotTwists: [
      {
        id: 'vie3-tw1',
        title: 'Fresh Batch Out of Cinnamon?!',
        eventText: 'A busy noon rush just finished the last pot of warm spiced apple-cinnamon drink—only sparkling spiced pear punch or hot white cocoa remain!',
        taskA: 'Ask calmly whether the hot white cocoa or spiced pear punch contains hazelnuts or almond milk before picking!',
        taskB: 'Check the bar label immediately—confirm spiced pear punch is 100% fruit-and-clove nut-free (and zero caffeine!), and offer a tiny lemon twist.',
      },
      {
        id: 'vie3-tw2',
        title: 'Radiator Window Seat Needs Sharing',
        eventText: 'An elderly Viennese musician carrying a violin case politely asks if the small empty two-chair half of the long marble bench is taken.',
        taskA: 'Smile warmly and invite him to sit comfortably—maybe even ask what concert he played earlier!',
        taskB: 'Adjust a spare silver tray smoothly so all guests enjoy elbow room beside the warm radiator.',
      },
      {
        id: 'vie3-tw3',
        title: 'Last Slice of Sachertorte!',
        eventText: 'The pastry chef calls from the back that ONLY ONE slice of Classic Sachertorte remains, OR freshly baked warm Vanillekipferl crescent biscuits just came out!',
        taskA: 'Lock that last Sachertorte slice fast if nut-free, OR ask whether Vanillekipferl contain ground almonds/walnuts (careful—they often do!).',
        taskB: 'Warn gently that traditional Vanillekipferl DO use almonds, and set aside the final nut-free Sachertorte slice immediately for your guest!',
      },
    ],
    vocabByLevel: {
      A1: {
        essentialWords: ['café', 'cake', 'apple', 'chocolate', 'window', 'warm', 'water', 'nuts'],
        usefulExpressions: ['I cannot eat nuts', 'Is this table free?', 'No hurry!'],
        travelPhrases: ['By the window', 'Out of the snow', 'On a tray'],
        topicVocab: ['strudel', 'tea', 'postcards'],
        challengeExpressions: ['Warm and cozy!'],
      },
      A2: {
        essentialWords: ['allergy', 'ingredients', 'share', 'spiced', 'vanilla sauce', 'menu', 'waiter', 'quiet'],
        usefulExpressions: ['100% nut-free', 'On the house', 'Take your time'],
        travelPhrases: ['Corner booth', 'Vienna café', 'Silver tray'],
        topicVocab: ['Sachertorte', 'apricot jam', 'decaf'],
        challengeExpressions: ['Safe and delicious', 'No rush at all'],
      },
      B1: {
        essentialWords: ['allergen', 'cross-contact', 'complimentary', 'linger', 'unhurried', 'caffeine-free', 'heritage', 'plating'],
        usefulExpressions: ['Just to be safe...', 'Cut with a fresh knife', 'Drinks first while we wait'],
        travelPhrases: ['Marble window booth', 'UNESCO coffeehouse', 'Mountain spring water'],
        topicVocab: ['Apfelstrudel', 'Melange', 'praline'],
        challengeExpressions: ['Best of both classics', 'Restorative winter pause'],
      },
      B2: {
        essentialWords: ['hospitality', 'contaminant', 'disclose', 'infusion', 'linger', 'savour', 'reassuring', 'unreserved'],
        usefulExpressions: ['Verified kitchen separation', 'In true Kaffeehaus spirit', 'Paced for genuine rest'],
        travelPhrases: ['Arched frosty windows', 'Silver-tray spring water', 'Dedicated utensil protocol'],
        topicVocab: ['bittersweet apricot glaze', 'Viennese Ober', 'spiced pear punch'],
        challengeExpressions: ['Culinary tradition meets care', 'Unhurried snow-globe afternoon'],
      },
    },
    grammarMission: {
      primaryTarget: 'Countable vs. Uncountable Nouns & Quantifiers (some / any / a slice of / zero)',
      secondaryTarget: 'Polite Dietary Requests & Indirect Checks (Could you tell me if ... contains ...?)',
      explanation: 'Ordering safely in cafés relies on crisp quantifiers ("one slice of Sachertorte", "any nuts?") and polite indirect checks.',
      structures: [
        'Does it contain any + uncountable/plural noun?',
        'Could we share a slice of ... and a cup of ...?',
        'Would you mind checking whether ... is nut-free?',
      ],
      examples: [
        'Could you tell me if classic Sachertorte contains any hazelnuts or almonds?',
        'Let’s share a warm portion of Apfelstrudel and one slice of dark chocolate cake.',
        'Every coffee comes with a complimentary glass of cold spring water.',
      ],
      speakingTask: 'Order using at least three accurate food partitives/quantifiers (a slice of, some, any) and one indirect allergy check.',
    },
    followUpQuestions: [
      { id: 'vie3-q1', type: 'Personal Experience', byLevel: { A1: 'What sweet cake do you like most?', A2: 'Have you ever sat in a cozy café watching snow or rain outside?', B1: 'Describe your favourite place to take a slow warm break during a busy day.', B2: 'What sensory details—lighting, sound, aroma—transform an ordinary café into a true sanctuary?' } },
      { id: 'vie3-q2', type: 'Preferences', byLevel: { A1: 'Do you like apple cake or chocolate cake better?', A2: 'Do you prefer cozy quiet cafés or bright modern smoothie bars?', B1: 'When travelling, do you prefer quick grab-and-go snacks to see more sights, or long slow café breaks?', B2: 'How do you balance checking off famous local pastries against respecting slow local dining etiquette?' } },
      { id: 'vie3-q3', type: 'Reasons', byLevel: { A1: 'Why must cafés check for nut allergies?', A2: 'Why is sharing two different desserts smarter than buying two huge ones of the same kind?', B1: 'Why do Viennese cafés serve a glass of water alongside every drink without charging extra?', B2: 'Why did Viennese coffeehouse culture earn UNESCO heritage status as a social "living room" for thinkers?' } },
      { id: 'vie3-q4', type: 'Comparisons', byLevel: { A1: 'Is a hot Vienna café different from a fast food shop?', A2: 'Compare warm apple strudel in Vienna with fresh macaron pastries in Paris.', B1: 'Compare the relaxed pace of a European café break with bustling Tokyo street-food counters.', B2: 'Contrast traditional waiter-led European hospitality with modern self-service digital-tablet coffee chains.' } },
      { id: 'vie3-q5', type: 'Hypothetical', byLevel: { A1: 'What do you drink if a café runs out of tea?', A2: 'What would you order if your two friends loved spicy food and chocolate, and you had an allergy?', B1: 'If you ran a winter café, what free small gesture (like Vienna’s water glass) would make guests feel welcome?', B2: 'Suppose cities replaced half of fast-turnover tables with "no-laptop, linger-slowly" community tables—how would daily life change?' } },
      { id: 'vie3-q6', type: 'Opinions', byLevel: { A1: 'Are food allergies important to talk about politely?', A2: 'Do you think restaurants clearly label nut and milk ingredients well enough today?', B1: 'Should cafés always guarantee at least two traditional local treats in nut-free or plant-based versions?', B2: 'Do traditional heritage restaurants owe visitors total culinary fidelity, or thoughtful adaptation for modern allergies and diets?' } },
      { id: 'vie3-q7', type: 'Recommendations', byLevel: { A1: 'What warm drink should a visitor try in winter?', A2: 'What three polite questions should someone with a food allergy ask at any bakery?', B1: 'What advice helps budget travelers enjoy famous luxury-looking European cafés politely without overspending?', B2: 'What single hospitality practice should every cafe train staff in regarding allergen cross-contact?' } },
      { id: 'vie3-q8', type: 'Future Plans', byLevel: { A1: 'What dessert will you eat next holiday?', A2: 'If you baked a special winter dessert at home, what flavours would you mix?', B1: 'Imagine designing your dream winter café corner—name three signature warm drinks and two cozy rules.', B2: 'If you had 45 free unhurried minutes tomorrow afternoon with someone dear to you, where would you go and what would you talk about?' } },
    ],
    finalChallenge: {
      title: 'Kaffeehaus Order & Safe Hospitality Toast',
      objective: 'Present your finalized nut-free café order, explain why both classic desserts and pacing fit, and capture the Vienna mood.',
      requiredVocabNote: 'Use at least 4 café/food terms (allergy, nut-free, Apfelstrudel, Sachertorte, silver tray, linger).',
      requiredGrammar: 'Include accurate quantifiers (a slice of / any / some) + 1 indirect dietary check.',
      minIdeas: 3,
      suggestedTime: '45–60 seconds',
      byLevel: {
        A1: 'Describe your café visit in 4–5 clear sentences: window seat, zero-nut strudel and chocolate cake, warm drink, and free water!',
        A2: 'Give a 45-second summary explaining the hazelnut check, why you chose both shared cakes, and how you spent 45 relaxing minutes.',
        B1: 'Deliver a 1-minute spoken summary detailing allergen safety checks, separate slicing, 8-minute drinks-first pacing, and Viennese café customs.',
        B2: 'Present a cultured 90-second reflection combining careful dietary cross-contact communication, classic Viennese pastry pairing, and heritage atmosphere.',
      },
    },
    teacherGuide: {
      lessonObjective: 'Order food safely with allergen awareness, countable/uncountable quantifiers, and polite café table culture.',
      targetVocabulary: 'Desserts, drinks, allergies, kitchen utensils, heritage service.',
      grammarFocus: 'Quantifiers (some/any/a slice of) & indirect embedded checks.',
      expectedOutcome: 'Students reject Hazelnut Torte, verify clean slicing for Apfelstrudel & Sachertorte, choose caffeine-free warm drinks, and enjoy silver-tray slow hospitality.',
      suggestedTiming: '2m Prep · 5m Café Roleplay · 2m Cinnamon/Share Twist · 2m Summary',
      commonMistakes: ['Saying "a water" / "an advice" / "many cake" cleanly corrected via partitives ("a slice of cake", "a glass of water")', 'Forgetting word order in indirect questions ("Could you tell me if it does contain...")'],
      extensionActivity: 'Role-play paying the traditional Viennese bill and deciding whether to round up politely as a small tip.',
      easierAdaptation: 'Use quick 3-card dessert menu prompts (Strudel ✅ / Sachertorte ✅ / Hazelnut Torte ❌) visually.',
      challengingAdaptation: 'Combine Twist 1 (spiced pear punch pivot) + Twist 3 (careful Vanillekipferl nut trap) together.',
      assessmentFocus: 'Polite precision around allergies and natural partitive/quantifier accuracy.',
    },
  },

  /* ===================== LAPLAND (3 MISSIONS) ===================== */
  {
    id: 'lap-1',
    cityId: 'lapland',
    title: 'The Secret of Santa’s Village',
    subtitle: 'Helping elves sort secret Christmas Eve wish-list letters',
    locationSetting: 'Arctic Circle Post Office & Elf Sorting Desk, Rovaniemi, Lapland',
    storyBriefing:
      'Sleigh bells jingle outside Rovaniemi’s snowy log post office right on the Arctic Circle! A snow-dusted sack just dropped off four mysterious hand-written Christmas letters with smudged addresses and unusual secret wishes—and the Head Post Elf needs sharp reading and negotiation help before Santa’s express dispatch leaves in 30 minutes!',
    communicativeGoal:
      'Analyze smudged wish-list clues together, prioritize kindness-over-material-price requests, solve two missing-postal-code puzzles, and seal the dispatch pouch before sleigh takeoff.',
    roleA: {
      characterName: 'Pippin Frost',
      roleTitle: { ts: 'Student (Junior Express Elf)', pair: 'Student A (Junior Express Elf)' },
      appearance: { skinTone: '#F9E0CC', hairColor: '#B45309', outfitColor: '#059669', accentColor: '#DC2626', accessory: 'santa-hat' },
      situation: 'You handle incoming Arctic mail bags and noticed two unusual envelopes—one soaked by melted snow, and one signed only "Little Sister Mira" with a drawing of a wooden bird!',
      personalGoal: 'Decode the mysterious letters accurately using picture clues and ensure kindness/family wishes get fast red-ribbon priority.',
      knows: [
        'Letter #1 has a picture of a lighthouse and warm knitted socks—no city written, just "Windy Baltic Coast"!',
        'Letter #2 comes from twin brothers who didn’t ask for toys—they asked for a warm winter coat for their stray town dog.',
        'The red-ribbon priority sack takes only 10 special envelopes and departs in 25 minutes!',
      ],
      mustDiscover: [
        'Whether the post-office atlas can match the "Windy Baltic Coast" lighthouse drawing to a real town.',
        'How the twin brothers’ animal-care wish should be routed (Workshop vs. Local Kindness Patrol).',
        'Which red-ribbon seal keeps snowflakes out of fragile drawings.',
      ],
      secretObjective: 'Persuade the Head Elf to place the twin brothers’ stray-dog coat wish at the VERY TOP of the priority sack, and tuck a warm peppermint candy seal on each envelope.',
      possibleDifficulty: 'A playful young reindeer chewed half of the return stamp corner off Letter #1!',
      roleVocabulary: ['envelope', 'wish list', 'priority', 'smudged', 'seal', 'dispatch'],
    },
    roleB: {
      characterName: 'Elara Pine',
      roleTitle: { ts: 'Teacher (Head Arctic Post Elf)', pair: 'Student B (Head Arctic Post Elf)' },
      appearance: { skinTone: '#FADCCB', hairColor: '#7C2D12', outfitColor: '#DC2626', accentColor: '#FBBF24', accessory: 'glasses' },
      situation: 'You oversee 10,000 Arctic Circle letters per hour and hold the Master Postmark Map and the Magic Wax-Stamp Key.',
      personalGoal: 'Ensure zero children are missed by decoding damaged addresses properly, balancing workshop rules, and stamping the dispatch bag cleanly.',
      knows: [
        'Your Master Postmark Map matches the twin-tower Baltic lighthouse stamp to Gdansk/Klaipeda coast—Mira’s address is complete once matched!',
        'Workshop elves only build toys—whereas Warm Coats for Animals go to "Santa’s Kindness & Shelter Helpers" (still inside the red priority bag, stamped with a golden paw!).',
        'Beeswax red seals keep snow out far better than sticky paper tape in -18°C cold.',
      ],
      mustDiscover: [
        'All visual clues on the smudged coastal letter.',
        'Why the twin brothers’ envelope matters so much to your junior elf.',
        'How many spaces remain inside the 10-slot red priority pouch.',
      ],
      secretObjective: 'Use the Master Atlas to identify the Baltic coastal town accurately, stamp the stray-dog coat wish with the Golden Paw Kindness Seal, and insist on -18°C beeswax sealing over tape.',
      possibleDifficulty: 'Only 2 slots remain in the priority red pouch while 4 puzzle letters sit on the wooden table!',
      roleVocabulary: ['postmark', 'atlas', 'wax seal', 'shelter', 'frozen tape', 'priority slot'],
    },
    rounds: [
      {
        roundNumber: 1,
        title: 'Start the Conversation',
        objective: 'Open the urgent Arctic Post Office shift, show the mysterious smudged envelopes, and check the 25-minute clock.',
        byLevel: {
          A1: {
            instruction: 'Use complete simple sentences to start sorting the mystery letters.',
            ukrainianHint: 'Підказка: Привітайтеся на пошті Санти і скажіть, що прийшли таємничі мокрі листи без адреси.',
            promptsA: [
              'Merry Christmas in Lapland! Look at these mystery letters!',
              'This envelope is wet from snow and has no city name!',
              'And two brothers wrote a sweet wish for a poor street dog!',
              'We only have twenty-five minutes before the sleigh leaves!',
            ],
            promptsB: [
              'Ho-ho, welcome to the sorting desk! Let’s check fast!',
              'Don’t worry—we have a giant postmark map here!',
              'What pictures or clues do you see on the wet letter?',
              'Remember: our fast red bag only has two spaces left!',
            ],
            tip: 'Hold up the clues excitedly—elf teamwork saves Christmas!',
          },
          A2: {
            instruction: 'Use these starters to describe the puzzle envelopes and space limit.',
            promptsA: [
              'Quick! Four mystery letters just arrived, and two have missing...',
              'Letter one shows a lighthouse and socks, while letter two asks for...',
              'I’m worried a reindeer chewed half the stamp off...',
              'How can we fit these into the fast red pouch in 25 minutes?',
            ],
            promptsB: [
              'Set them right under the warm desk lamp so we can read every...',
              'Good eye! Let me open my Master Postmark Atlas to see if...',
              'Before we seal anything, remember we only have two red-ribbon slots left, so...',
              'Tell me more about the twin brothers’ wish first!',
            ],
            tip: 'Keep focus on the 2-slot limit right away.',
          },
          B1: {
            instruction: 'Launch the mail-sorting challenge using these speaking cues.',
            promptsA: [
              'Present the snow-smudged coastal lighthouse letter and the twin brothers’ unselfish coat wish, noting the 25-minute dispatch clock.',
            ],
            promptsB: [
              'Introduce the Master Atlas and beeswax seals, flag the strict 2-slot priority limit, and probe both letters’ urgency.',
            ],
            tip: 'Balance detective sleuthing with compassion.',
          },
          B2: {
            instruction: 'Open with brisk Arctic dispatch-center urgency blended with storybook charm.',
            promptsA: [
              'Brief the Head Elf rapidly on four damaged/unusual envelopes arriving under a 25-minute sleigh cutoff, spotlighting the Baltic lighthouse clue and the twins’ winter coat plea.',
            ],
            promptsB: [
              'Coordinate triage calmly: match incoming clues against the Master Atlas, impose strict 2-slot priority discipline, and inspect frost-damaged edges.',
            ],
            tip: 'Notice the satisfying blend of operational triage and holiday empathy.',
          },
        },
      },
      {
        roundNumber: 2,
        title: 'Discover the Details',
        objective: 'Decode the Baltic lighthouse via Master Atlas, route the toy vs. coat shelter distinction, and verify frost-proof wax seals.',
        byLevel: {
          A1: {
            instruction: 'Ask short questions to solve the map clue and check the stamps.',
            ukrainianHint: 'Підказка: Спитайте про маяк на карті, печатку з золотою лапкою та віск замість скотчу.',
            promptsA: [
              'Can your big map find this Baltic lighthouse?',
              'Does the toy room make coats for dogs?',
              'Why is sticky tape bad at minus eighteen degrees?',
              'Which letters go into the two red slots?',
            ],
            promptsB: [
              'Aha! Yes—the twin lighthouse matches this Baltic sea town!',
              'Toy elves don’t sew dog coats—our Kindness Shelter team with the Golden Paw stamp does!',
              'Sticky tape freezes and falls off in minus eighteen snow—beeswax seals stay strong!',
              'Let’s choose which two letters need the red priority pouch most!',
            ],
            tip: 'Learn why beeswax beats plastic tape in Lapland!',
          },
          A2: {
            instruction: 'Compare address clues, workshop departments, and cold-weather packaging.',
            promptsA: [
              'Wait—if Toy Workshop elves only build toys, who sends the dog coat?',
              'How did your atlas match the chewed corner and lighthouse drawing?',
              'Is it better to seal the envelopes with red tape or...',
              'Could we still send the other two non-urgent letters in the normal sled?',
            ],
            promptsB: [
              'Look closely at the Baltic coast mark—it matches our coastal archive cleanly!',
              'If we stamp the brothers’ envelope with our Golden Paw Kindness Seal, Shelter Helpers pack it overnight!',
              'At -18°C, regular glue freezes brittle, whereas hot beeswax seals keep snow out.',
              'Yes! Normal express sleds carry clear-address letters cleanly by morning.',
            ],
            tip: 'Check what goes in Priority (2 slots) vs. Regular Sled!',
          },
          B1: {
            instruction: 'Ask 3 follow-up questions and clarify department routing + cold sealing.',
            promptsA: [
              'Verify coastal town identification from the chewed stamp + lighthouse.',
              'Clarify why the twins’ animal-care request belongs to Kindness Helpers instead of Toy Workshop.',
              'Check -18°C beeswax sealing vs. standard tape reliability.',
            ],
            promptsB: [
              'Explain the Baltic atlas match and Golden Paw Kindness routing.',
              'Clarify that other decoded letters don’t get abandoned—they ride the standard overnight mail sleigh.',
            ],
            tip: 'Reassure that standard mail still reaches kids on time!',
          },
          B2: {
            instruction: 'Cross-reference postal clues, clarify specialized routing protocols, and diagnose Arctic material failure.',
            promptsA: [
              'Cross-check lighthouse architecture against Baltic coastal archives, challenge why compassionate shelter requests shouldn’t stall in toy queues, and compare adhesives in sub-zero dispatch.',
            ],
            promptsB: [
              'Unlock the exact coastal destination via postmark geometry, establish Kindness & Shelter Golden Paw clearance inside the red pouch, and mandate -18°C beeswax sealing.',
            ],
            tip: 'Connect sub-zero science (-18°C tape failure) smoothly into the role-play!',
          },
        },
      },
      {
        roundNumber: 3,
        title: 'Negotiate and Solve the Problem',
        objective: 'Rank the 2 red-pouch slots fairly, stamp the Golden Paw Seal, add peppermint seals, and protect fragile drawings.',
        byLevel: {
          A1: {
            instruction: 'Pick the top two red-pouch winners together and seal them safely!',
            ukrainianHint: 'Підказка: Оберіть лист братів про собаку на перше місце, додайте м’ятну наліпку та запечатайте воском.',
            promptsA: [
              'Let’s put the brothers’ dog-coat wish at the VERY TOP of the red pouch!',
              'Slot two goes to Little Sister Mira’s lighthouse town letter because it was late in the snow!',
              'Let’s drip red beeswax so no snowflakes get inside.',
              'May I put one sweet peppermint seal on the corner too?',
            ],
            promptsB: [
              'Agreed! Kindness for the street dog takes Priority Spot #1 with the Golden Paw stamp!',
              'Mira’s coastal letter takes Spot #2 so she isn’t missed!',
              'Hold the drawing straight while I press the hot red beeswax stamp.',
              'A tiny peppermint stamp smells wonderful—just keep it inside so snow stays off!',
            ],
            tip: 'Notice how both partners’ secret wishes fit cleanly!',
          },
          A2: {
            instruction: 'Defend your priority choices and coordinate wax sealing + peppermint details.',
            promptsA: [
              'I think the twin brothers deserve Spot #1 because asking for a stray dog’s coat shows...',
              'Putting Mira’s damaged coastal letter in Spot #2 makes sure nobody loses...',
              'What if we place peppermint stickers inside the flap so moisture can’t soften them?',
              'The remaining two clear letters can ride safely in the regular midnight sleigh!',
            ],
            promptsB: [
              'You argued that beautifully—Spot #1 gets the Golden Paw Kindness Seal right at the top!',
              'Yes, sealing inside the flap prevents peppermint from melting onto ink.',
              'I’ll melt the beeswax over both envelopes—zero frozen tape risks!',
              'Five minutes left—let’s carry the red pouch straight out to the sleigh!',
            ],
            tip: 'Give a heartfelt reason why unselfish kindness wins Spot #1!',
          },
          B1: {
            instruction: 'Justify priority triage among 4 letters, handle cold-weather sealing, and fulfill both secret goals.',
            promptsA: [
              'Argue persuasively for placing the twins’ unselfish stray-dog coat letter at #1 in the red pouch.',
              'Protect smudged artwork with careful drying and add peppermint cheer seals safely.',
            ],
            promptsB: [
              'Verify full Baltic town restoration via Master Atlas, authorize Golden Paw Kindness stamping, and enforce beeswax sealing over frost-prone tape.',
            ],
            tip: 'Make sure every one of the 4 letters has a clear safe home (2 priority + 2 standard).',
          },
          B2: {
            instruction: 'Defend compassionate prioritization under tight capacity while harmonizing cold-climate logistics.',
            promptsA: [
              'Make the moral and logistical case for ranking unselfish shelter aid at Slot #1 and snow-imperiled Mira at Slot #2, tucking peppermint joy seals cleanly beneath wax.',
            ],
            promptsB: [
              'Confirm coastal atlas accuracy, grant Golden Paw Shelter priority clearance, mandate -18°C beeswax weatherproofing, and dispatch standard clear letters to the midnight sleigh.',
            ],
            tip: 'Clear, decisive, and full of Arctic warmth.',
          },
        },
      },
      {
        roundNumber: 4,
        title: 'Reach an Agreement',
        objective: 'Seal the red dispatch pouch, send standard mail to the midnight sleigh, and wrap up shifts in Lapland.',
        byLevel: {
          A1: {
            instruction: 'Confirm all envelopes are safe and celebrate sending the sleigh!',
            ukrainianHint: 'Підказка: Підсумуйте фінальний сортувальний план і почуйте дзвіночки саней!',
            promptsA: [
              'Spot 1: Dog coat with Golden Paw! Spot 2: Mira’s lighthouse letter!',
              'Wax seals are dry, peppermint smells sweet, and sleigh bells are ringing!',
              'Good job, team! Merry Christmas!',
            ],
            promptsB: [
              'And the other two clear letters go onto the midnight sleigh!',
              'Zero children and zero animals forgotten tonight!',
              'Hyvää joulua and Merry Christmas from Lapland!',
            ],
            tip: 'Celebrate saving all four wishes before takeoff!',
          },
          A2: {
            instruction: 'Recap your priority slots, wax sealing, and sleigh dispatch.',
            promptsA: [
              'So: Golden Paw dog-coat letter at the top, Mira’s decoded Baltic letter second, and beeswax seals holding tight!',
              'Thanks for trusting the kindness priority—Santa is going to smile when he reads #1.',
            ],
            promptsB: [
              'Teamwork solved every missing clue in under twenty-five minutes!',
              'Drop the red pouch in the sleigh rack—take a warm berry juice break!',
            ],
            tip: 'Include one warm reflection on Santa’s reaction.',
          },
          B1: {
            instruction: 'Summarize the dispatch ledger, weatherproofing fix, and next step to the sleigh ramp.',
            promptsA: [
              'Recap Baltic address restoration, top-slot Golden Paw kindness ranking, peppermint touch, and beeswax seal completion.',
            ],
            promptsB: [
              'Confirm midnight sleigh backup for remaining letters, verify frost resistance, and praise junior elf initiative.',
            ],
            tip: 'Tight, uplifting wrap-up.',
          },
          B2: {
            instruction: 'Deliver an efficient final Arctic dispatch sign-off capturing precision and festive heart.',
            promptsA: [
              'Confirm physical preservation of all four letters, red-pouch priority order, and clean countdown before reindeer harness chimes.',
            ],
            promptsB: [
              'Sign off the Master Atlas log, verify beeswax cure at -18°C, and celebrate an extraordinary Lapland shift.',
            ],
            tip: 'Crisp storybook polish.',
          },
        },
      },
    ],
    plotTwists: [
      {
        id: 'lap1-tw1',
        title: 'Surprise Express Letter Drops In!',
        eventText: 'A tiny robin taps the icy window carrying one MORE wet letter: an elderly neighbour in Lapland wishes for someone to sing a carol at her door!',
        taskA: 'Find room by pairing Mira’s & the twins’ paper together inside one protective waxed sleeve OR ask elves to stop by her porch on foot tonight!',
        taskB: 'Route a local Rovaniemi Elf Carol Choir walk straight to her cabin so the red sleigh slots stay intact!',
      },
      {
        id: 'lap1-tw2',
        title: 'Wax Stamp Runs Cool!',
        eventText: 'The arctic draft blows out your beeswax candle just before sealing the final envelope—leaving cold hard wax sticks!',
        taskA: 'Hold the brass spoon carefully near the glowing fireplace embers or wrap the paper inside an oiled waterproof parchment sleeve.',
        taskB: 'Use the warm glowing brass radiator by the sorting stove to melt the final drop cleanly in 20 seconds.',
      },
      {
        id: 'lap1-tw3',
        title: 'Twins Wrote Wrong Dog Size!',
        eventText: 'Wait—in the P.S. note at the bottom, the brothers wrote "medium dog, maybe large ears—we aren’t sure what size jacket!"',
        taskA: 'Suggest sending an adjustable fleece-lined dog coat with Velcro straps + a spare small warm blanket!',
        taskB: 'Stamp "ADJUSTABLE FIT + BLANKET" on the Golden Paw Shelter tag so the town stray fits snugly no matter what.',
      },
    ],
    vocabByLevel: {
      A1: {
        essentialWords: ['letter', 'elf', 'snow', 'map', 'stamp', 'dog', 'coat', 'red bag'],
        usefulExpressions: ['Look at this clue!', 'Put it on top!', 'No time to lose!'],
        travelPhrases: ['By the coast', 'In the snow', 'Santa’s sleigh'],
        topicVocab: ['lighthouse', 'reindeer', 'wax'],
        challengeExpressions: ['No wish forgotten!'],
      },
      A2: {
        essentialWords: ['envelope', 'wish list', 'smudged', 'atlas', 'priority', 'chewed', 'tape', 'freeze'],
        usefulExpressions: ['Match the clue', 'Top priority', 'Keep snow out'],
        travelPhrases: ['Arctic Circle', 'Post office', 'Midnight sleigh'],
        topicVocab: ['beeswax seal', 'peppermint', 'stray dog'],
        challengeExpressions: ['Kindness wins first place', 'Smart elf teamwork'],
      },
      B1: {
        essentialWords: ['dispatch', 'postmark', 'route', 'unselfish', 'brittle', 'shelter', 'archive', 'sleeve'],
        usefulExpressions: ['Narrow down the town', 'Route to shelter helpers', 'At minus eighteen'],
        travelPhrases: ['Baltic coastline', 'Red-ribbon pouch', 'Express rack'],
        topicVocab: ['Golden Paw seal', 'adjustable fit', 'parchment'],
        challengeExpressions: ['Every envelope accounted for', 'Sub-zero proofing'],
      },
      B2: {
        essentialWords: ['triage', 'altruistic', 'provenance', 'adhesive', 'sub-zero', 'clearance', 'imperiled', 'weatherproof'],
        usefulExpressions: ['Cross-reference coastal geometry', 'Override routine material requests', 'Zero compromises on frost proofing'],
        travelPhrases: ['Arctic dispatch desk', 'Standard overnight sled', 'Rovaniemi log cabin'],
        topicVocab: ['compassionate aid', 'beeswax cure', 'Master Atlas'],
        challengeExpressions: ['Precision meets holiday heart', 'Seamless dispatch'],
      },
    },
    grammarMission: {
      primaryTarget: 'Modals of Deduction (must be / could be / might come from) + Past Simple Clues',
      secondaryTarget: 'Giving Reasons with Because / Since / So that',
      explanation: 'Detective sorting games use "might be / must come from" to guess damaged addresses and "so that" to justify weatherproofing decisions.',
      structures: [
        'It has a lighthouse drawing, so it must / might come from ...',
        'A reindeer could have + past participle (higher levels) / chewed ...',
        'We use beeswax instead of tape so that snowflakes stay out.',
      ],
      examples: [
        'This letter shows a twin-tower lighthouse, so it must come from the Baltic coast!',
        'Regular tape freezes brittle at -18°C, so we use hot beeswax so that the snow stays out.',
        'The brothers’ wish should go on top because helping a stray dog is so kind.',
      ],
      speakingTask: 'Make at least two logical deductions (might/must) from the smudged clues and explain one priority choice with "because / so that".',
    },
    followUpQuestions: [
      { id: 'lap1-q1', type: 'Personal Experience', byLevel: { A1: 'Did you ever write a holiday wish letter?', A2: 'Have you ever received a handwritten letter or postcard in the mail?', B1: 'Tell about a thoughtful wish or small gift someone asked for that surprised you with its kindness.', B2: 'Why does holding an ink-on-paper letter still feel more personal than sending a digital message?' } },
      { id: 'lap1-q2', type: 'Preferences', byLevel: { A1: 'Do you like big toys or warm useful gifts?', A2: 'If you worked in Santa’s Village, would you rather sort mail, wrap gifts, or feed reindeer?', B1: 'When helping a community in winter, do you prefer donating clothes/food directly or volunteering time?', B2: 'What balance between magical imagination and real-world practical kindness appeals most to you during the holidays?' } },
      { id: 'lap1-q3', type: 'Reasons', byLevel: { A1: 'Why was the twins’ dog wish so special?', A2: 'Why did cold weather break normal sticky tape in Lapland?', B1: 'Why did the elves check visual drawings and postmarks carefully instead of throwing unreadable letters away?', B2: 'Why do stories where children ask for help for animals or neighbours resonate so deeply across cultures?' } },
      { id: 'lap1-q4', type: 'Comparisons', byLevel: { A1: 'Is Lapland colder than your hometown?', A2: 'Compare writing a paper letter by hand with typing an email.', B1: 'Compare sorting lost holiday parcels in London’s Covent Garden with decoding snowy letters in Lapland.', B2: 'Contrast modern automated barcode mail sorting with human detective care at Santa’s Arctic post office.' } },
      { id: 'lap1-q5', type: 'Hypothetical', byLevel: { A1: 'What wish would you write for an animal or friend?', A2: 'What would you do if you found a lost birthday card on the street without a street name?', B1: 'If you received 1,000 holiday wish letters and only had time to grant 3 big community wishes, what criteria would you use?', B2: 'Suppose Santa’s Village switched entirely to paperless QR letters—what magic or practical resilience would be gained or lost?' } },
      { id: 'lap1-q6', type: 'Opinions', byLevel: { A1: 'Should people help street animals in cold winter?', A2: 'Do you agree that kindness wishes deserve top priority over expensive toys?', B1: 'Do you think holiday traditions teach young people empathy better when focused on giving rather than receiving?', B2: 'How can adults balance festive generosity toward strangers in need with everyday community care year-round?' } },
      { id: 'lap1-q7', type: 'Recommendations', byLevel: { A1: 'What clothes keep dogs and people warm in -18° snow?', A2: 'Give two smart tips for mailing a fragile letter in wet or snowy winter weather.', B1: 'What small community actions can students organize before winter breaks to help local shelters?', B2: 'What system would you recommend to any small charity managing limited holiday donations fairly?' } },
      { id: 'lap1-q8', type: 'Future Plans', byLevel: { A1: 'Who will you write a nice note to this week?', A2: 'If you visited real Rovaniemi in Finland next December, what three things would you see?', B1: 'Plan a simple "Secret Kindness Letter" project for your school or friends this winter.', B2: 'If you led a global youth kindness campaign every December, what single practical focus would unify all cities?' } },
    ],
    finalChallenge: {
      title: 'Arctic Circle Dispatch Sign-Off',
      objective: 'Present your final sorting report explaining how you decoded the coastal letter, prioritized kindness, and sealed the sleigh pouch.',
      requiredVocabNote: 'Use at least 4 Lapland post terms (postmark, atlas, beeswax, priority, lighthouse, shelter).',
      requiredGrammar: 'Include 2 clue deductions (must be / might be) + 1 purpose/reason clause (because / so that).',
      minIdeas: 3,
      suggestedTime: '45–60 seconds',
      byLevel: {
        A1: 'Explain your sorting plan in 4–5 clear sentences: lighthouse city, dog coat #1, beeswax seal, and 25-minute sleigh!',
        A2: 'Give a 45-second dispatch report covering the Baltic map clue, Golden Paw stamp, peppermint touch, and frozen-tape fix.',
        B1: 'Deliver a 1-minute elves’ briefing justifying priority ranking among 4 letters, shelter routing, and -18°C weatherproofing.',
        B2: 'Present a crisp 90-second dispatch debrief uniting forensic postmark deduction, altruistic triage, and sub-zero material engineering.',
      },
    },
    teacherGuide: {
      lessonObjective: 'Use modals of deduction (must/might) to interpret clues and justify ethical priorities using sub-zero practical logic.',
      targetVocabulary: 'Mail sorting, deductions, materials (-18°C), empathy/shelter.',
      grammarFocus: 'Modals of deduction (must/might be) + purpose/reason (because/so that).',
      expectedOutcome: 'Students match the lighthouse clue on Master Atlas, route stray-dog coat via Golden Paw at Priority #1, put Mira at #2, and use beeswax seals.',
      suggestedTiming: '2m Prep · 5m Sorting Roleplay · 2m Express/Dog-Size Twist · 2m Dispatch Sign-off',
      commonMistakes: ['Using "must to be" instead of "must be"', 'Forgetting past tense in clue descriptions', 'Leaving regular sleigh letters unexplained'],
      extensionActivity: 'Have students invent a 5th funny mystery envelope clue on a slip of paper and swap pairs to decode it!',
      easierAdaptation: 'Draw the 2 clues (Lighthouse + Twin Dogs) and 2 seals (Wax + Golden Paw) on cards for A1 learners to point to.',
      challengingAdaptation: 'Require B2 learners to adapt mid-conversation for Twist 3 ("unknown dog size") with zero pause.',
      assessmentFocus: 'Logical deduction phrasing and heartfelt ethical justification.',
    },
  },
  {
    id: 'lap-2',
    cityId: 'lapland',
    title: 'The Reindeer Rescue',
    subtitle: 'A snowy trail detour & a caring reindeer rescue mission',
    locationSetting: 'Frozen Pine Ridge & Reindeer Trail Marker #7, Lapland',
    storyBriefing:
      'Thick fresh powder blankets the pine ridge outside Santa’s sanctuary! During a practice winter flight, young Dasher junior strained a front hoof near Trail Marker #7 and got separated from the main herd—you must coordinate calm rescue care, choose a safe sled detour back before dark, and keep the reindeer warm and fearless.',
    communicativeGoal:
      'Assess an injured animal’s condition calmly, compare fast-steep vs. gentle-flat Arctic trails, prepare warm shelter gear, and organize a stress-free rescue.',
    roleA: {
      characterName: 'Nils Korhonen',
      roleTitle: { ts: 'Student (Trail Scout)', pair: 'Student A (Trail Scout)' },
      appearance: { skinTone: '#F8DFCC', hairColor: '#D97706', outfitColor: '#0284C7', accentColor: '#F59E0B', accessory: 'beanie' },
      situation: 'You followed hoofprints through deep snow up to Trail Marker #7 and found young reindeer "Sisu" resting gently under a low spruce tree with a sore front hoof.',
      personalGoal: 'Keep Sisu calm and warm, avoid forcing the sore hoof up steep rocky hills, and guide the rescue sled safely home before polar twilight.',
      knows: [
        'Sisu isn’t bleeding—just limping mildly on his front left hoof and shivering slightly.',
        'The steep Shortcut Ridge trail drops steeply over icy tree roots (dangerous for a heavy rescue sled!).',
        'Sisu calms right down when offered crispy Arctic lichen moss and gentle humming.',
      ],
      mustDiscover: [
        'Which gentle flat route connects Marker #7 back to the warm barn.',
        'What blankets, thermal pads, or sleigh boards the ranger brought.',
        'How long until total Arctic darkness falls (only 35 minutes left!).',
      ],
      secretObjective: 'Insist gently on bringing Sisu’s favourite blue woollen ear-warmer blanket AND feeding a handful of lichen moss BEFORE trying to stand him onto the rescue sled.',
      possibleDifficulty: 'A windy snowdrift just covered two painted trail arrows near the frozen stream.',
      roleVocabulary: ['hoof', 'limping', 'rescue sled', 'trail', 'shivering', 'lichen'],
    },
    roleB: {
      characterName: 'Astrid Lindqvist',
      roleTitle: { ts: 'Teacher (Arctic Vet & Sanctuary Ranger)', pair: 'Student B (Arctic Vet & Ranger)' },
      appearance: { skinTone: '#FCE5D4', hairColor: '#92400E', outfitColor: '#0F766E', accentColor: '#F43F5E', accessory: 'scarf' },
      situation: 'You arrived on the wide low-runner Sanctuary Rescue Sled equipped with wool blankets, hoof wraps, emergency lichen treats, and a bright headlamp.',
      personalGoal: 'Examine Sisu’s hoof carefully without frightening him, reject dangerous icy shortcuts, and haul the sled back safely along the wider River Valley Loop.',
      knows: [
        'Total winter dusk falls in 35 minutes; headlamps keep the River Valley Loop visible, though pace must stay steady.',
        'The River Valley Loop takes 22 minutes (10 minutes longer than Shortcut Ridge) because it is flat, wide, and rock-free—zero tipping risk!',
        'Trying to walk a sprained reindeer down Shortcut Ridge could injure both Sisu and the rescuers.',
      ],
      mustDiscover: [
        'Whether Sisu has any open cut or just a mild snow sprain.',
        'Why the scout looks reluctant to lift Sisu straight onto the sled immediately.',
        'Whether hidden trail signs near the frozen stream make navigation tricky.',
      ],
      secretObjective: 'Firmly veto Shortcut Ridge despite the 35-minute dusk deadline, inspect the hoof carefully while seated in the snow, and verify the River Valley safety rope.',
      possibleDifficulty: 'Low sled traction means sudden jerky pulls could bump Sisu’s sore leg.',
      roleVocabulary: ['sprain', 'veterinary', 'flat loop', 'traction', 'twilight', 'safety rope'],
    },
    rounds: [
      {
        roundNumber: 1,
        title: 'Start the Conversation',
        objective: 'Meet quietly beside Sisu at Trail Marker #7, keep voices gentle, and share quick status facts.',
        byLevel: {
          A1: {
            instruction: 'Use complete soft sentences so you don’t scare the young reindeer.',
            ukrainianHint: 'Підказка: Говоріть тихо! Скажіть ветеринару, що оленя Сісу пошкодило копито і тремтить від холоду.',
            promptsA: [
              'Shh, hello! Thank goodness you are here!',
              'Sisu is under this tree—his front hoof hurts!',
              'He is not bleeding, just cold and scared.',
              'It gets very dark in thirty-five minutes!',
            ],
            promptsB: [
              'Hi, good job finding him! Stay calm and speak softly.',
              'Let me look gently at his front left hoof.',
              'I brought our wide rescue sled, blankets, and treats.',
              'Which way back to the warm barn do you see?',
            ],
            tip: 'Keep voices soft and caring—injured animals get nervous around loud shouting!',
          },
          A2: {
            instruction: 'Use the sentence starters to report Sisu’s condition calmly and start rescue planning.',
            promptsA: [
              'I’m so relieved you made it up to Marker #7! Right now, Sisu is...',
              'He doesn’t have a cut, though he is limping on his...',
              'I noticed dark clouds and twilight coming fast—we only have...',
              'Do we take the steep shortcut over the ridge or...',
            ],
            promptsB: [
              'You kept him super calm—well done! First, let me check whether his hoof is...',
              'Before we decide the route, tell me what the Shortcut Ridge snow looks like right now.',
              'I brought headlamps, wool blankets, and crispy lichen moss inside my...',
              'Let’s make sure we choose the safest route, not just the...',
            ],
            tip: 'Report exact injury facts (no bleeding, mild limp) early.',
          },
          B1: {
            instruction: 'Open the rescue check using these prompts.',
            promptsA: [
              'Brief the vet quietly on Sisu’s mild sprain, shivering, and the 35-minute Arctic dusk window.',
              'Ask about sled space and trail choices.',
            ],
            promptsB: [
              'Acknowledge the calm first-aid setup, begin a calm hoof inspection, and warn against rushing blindly toward dangerous shortcuts.',
            ],
            tip: 'Keep safety and animal stress front-and-center.',
          },
          B2: {
            instruction: 'Establish a calm, clinical-yet-caring emergency wildlife register amid deepening Arctic dusk.',
            promptsA: [
              'Whisper a crisp field triage—non-bleeding front-left limp, mild shivering, buried stream markers, and a hard 35-minute polar dusk cutoff.',
            ],
            promptsB: [
              'Assume calm veterinary leadership—kneel to assess sprain stability, unpack sled rigging, and insist on evaluating trail gradient over raw speed.',
            ],
            tip: 'Calm confidence keeps wildlife stress minimal.',
          },
        },
      },
      {
        roundNumber: 2,
        title: 'Discover the Details',
        objective: 'Compare Shortcut Ridge hazards vs. River Valley Loop (22 min), inspect hoof wrap, and calm Sisu first.',
        byLevel: {
          A1: {
            instruction: 'Ask short questions about the two snowy roads and Sisu’s blanket.',
            ukrainianHint: 'Підказка: Спитайте про безпечну рівну дорогу (22 хвилини), блакитну ковдру і мох для Сісу.',
            promptsA: [
              'Is Shortcut Ridge too steep and icy for the sled?',
              'How long does the flat River Valley road take?',
              'Do you have Sisu’s blue ear blanket and lichen moss?',
              'What happens if wind covered the trail signs?',
            ],
            promptsB: [
              'Yes! Shortcut Ridge has sharp icy tree roots—much too risky!',
              'River Valley takes twenty-two minutes—flat, wide, and safe!',
              'Yes, right here! Give him the lichen moss first before he moves!',
              'We have strong headlamps and bright orange trail flags in my bag!',
            ],
            tip: '22 minutes fits cleanly inside 35 minutes before dark!',
          },
          A2: {
            instruction: 'Exchange details on trail math, medical care, and covered signs.',
            promptsA: [
              'If River Valley takes 22 minutes, do we still arrive before...?',
              'Why shouldn’t we lift Sisu straight onto the sled immediately?',
              'Could you unwrap that blue woollen blanket and some...?',
              'How will we find the path near the frozen stream if snow hid the...?',
            ],
            promptsB: [
              '22 minutes gives us 13 extra minutes before full dark—plus we have bright headlamps!',
              'Sprained animals panic if pulled suddenly; moss + gentle hoof wrap + humming settle him first.',
              'The blue ear-warmer blanket stops cold wind around his antlers!',
              'Let’s check the orange reflector sticks along the frozen riverbank!',
            ],
            tip: 'Check why 22 min < 35 min proves the safe trail ALSO beats twilight!',
          },
          B1: {
            instruction: 'Ask 3 follow-up questions and weigh route safety vs. twilight timing.',
            promptsA: [
              'Confirm why Shortcut Ridge threatens both Sisu’s hoof and sled balance.',
              'Check River Valley timing math (22m vs. 35m dusk) and lost-marker navigation.',
              'Ask to apply Sisu’s favourite blue ear blanket + lichen feeding BEFORE loading.',
            ],
            promptsB: [
              'Deliver calm vet findings (mild sprain, wrap stabilizes it) and veto Shortcut Ridge firmly.',
              'Explain how headlamps + safety rope + wide river trail protect smooth sled glide.',
            ],
            tip: 'Prove gently that "slower is actually faster when nothing tips over".',
          },
          B2: {
            instruction: 'Weigh biomechanical risk, navigation friction, and dusk margins quantitatively.',
            promptsA: [
              'Probe sled-tipping dynamics on rooted Shortcut slopes, confirm 22-minute Valley Loop feasibility despite drifted stream signs, and advocate calming protocols (blue ear-wrap + lichen) prior to boarding.',
            ],
            promptsB: [
              'Veto high-gradient shortcuts decisively using vet triage facts, map out headlamp + reflector navigation along the flat River Valley, and confirm padded wrap + rope stability.',
            ],
            tip: 'Use precise outdoor vocabulary ("gradient", "traction", "drift obscurity").',
          },
        },
      },
      {
        roundNumber: 3,
        title: 'Negotiate and Solve the Problem',
        objective: 'Lock the River Valley Loop, wrap hoof gently, feed moss & blue blanket first, and coordinate steady sled-pulling.',
        byLevel: {
          A1: {
            instruction: 'Agree step-by-step on calm care first, then flat valley sled ride!',
            ukrainianHint: 'Підказка: Спочатку заспокойте оленя мохом і блакитною ковдрою, перев’яжіть копито, а потім — рівною дорогою!',
            promptsA: [
              'Step 1: Feed Sisu green lichen moss and put on his blue blanket!',
              'Step 2: Wrap his front hoof softly and check the sled rope.',
              'Step 3: Take the safe River Valley Loop—NO steep shortcut!',
              'I will walk slowly beside Sisu and hum quietly!',
            ],
            promptsB: [
              'Perfect plan! Sisu is already eating happily and looks braver!',
              'His hoof wrap is snug and comfortable now.',
              'Clip the safety rope—steady, smooth pulls only!',
              'Headlamps on! Twenty-two minutes straight to the warm barn!',
            ],
            tip: 'Walking beside Sisu humming softly keeps his heart calm!',
          },
          A2: {
            instruction: 'Use clear sequencing phrases to unite animal comfort with safe trail navigation.',
            promptsA: [
              'I completely agree—even if River Valley adds ten minutes, zero bumps means...',
              'Let’s make sure Sisu finishes his lichen and wears the blue ear-warmer before...',
              'I’ll walk right beside the sled holding the headlamp so we spot every...',
              'Wait—what if one sled runner hits soft snow near the stream?',
            ],
            promptsB: [
              'Good thinking! Keeping steady weight from both sides stops any sudden jerk on his hoof.',
              'Once he steps gently onto the padded sled bed, fasten the side wool straps.',
              'And let’s hum a gentle winter tune—reindeer love calm rhythmic voices!',
              'Warm barn hay and a checkup await us inside twenty-two minutes!',
            ],
            tip: 'Assign clear physical team roles (who pulls front, who spots/hums beside sled)!',
          },
          B1: {
            instruction: 'Coordinate care sequence, team roles along the frozen river, and secret soothing objects.',
            promptsA: [
              'Lead Sisu calmly onto the low runner sled ONLY after feeding lichen moss and securing his blue ear-warmer blanket.',
              'Volunteer to scout snow-covered stream bends ahead with a bright headlamp while soothing Sisu verbally.',
            ],
            promptsB: [
              'Enforce steady smooth-traction pulling down the wide River Valley Loop, double-check padded hoof wrap + safety rope, and ban jerky turns.',
            ],
            tip: 'Cover every safety check in logical sequence!',
          },
          B2: {
            instruction: 'Execute a disciplined, low-stress Arctic wildlife evacuation with explicit team roles.',
            promptsA: [
              'Sequence pre-loading comfort (lichen treat, blue ear-warmer wrap) deliberately, step forward to spot hidden river-bend markers by headlamp, and maintain calm vocal pacing.',
            ],
            promptsB: [
              'Confirm cushioned hoof compression, calibrate sled-rope balance across wide valley snow, and lock zero-jolt cadence well ahead of complete polar dusk.',
            ],
            tip: 'Calm, authoritative, compassionate teamwork.',
          },
        },
      },
      {
        roundNumber: 4,
        title: 'Reach an Agreement',
        objective: 'Verify Sisu is cozy on the sled, confirm the 22-minute River Valley route, and begin the rescue glide home.',
        byLevel: {
          A1: {
            instruction: 'Confirm the safe rescue start and cheer Sisu on softly.',
            ukrainianHint: 'Підказка: Підтвердіть безпечний старт і побажайте Сісу швидкого одужання!',
            promptsA: [
              'Blue blanket on, lichen eaten, hoof wrapped—Sisu is cozy!',
              'River Valley Loop with headlamps—no risky hills!',
              'Let’s go home slowly and safely!',
            ],
            promptsB: [
              'Safety ropes tight and sled glides smoothly!',
              'Good boy, Sisu—warm hay and barn rest in twenty minutes!',
              'Great teamwork, scout!',
            ],
            tip: 'End gently and steadily.',
          },
          A2: {
            instruction: 'Recap your safe rescue choices and start down the River Valley.',
            promptsA: [
              'So: calm moss & blue blanket first, soft hoof wrap, safe 22-minute River Valley Loop, and steady headlamp guidance!',
              'We arrive with 13 minutes to spare before dark—Sisu will fly again soon!',
            ],
            promptsB: [
              'Zero risky shortcuts and zero panic—that’s how true Arctic rangers work.',
              'Ready? One, two, smooth glide home!',
            ],
            tip: 'Highlight why calm beats speed every time.',
          },
          B1: {
            instruction: 'Recap the animal-first rescue protocol, path math, and role split as you roll out.',
            promptsA: [
              'Summarize Sisu’s comfort checks, safe River Valley trajectory, headlamp stream spotting, and steady cadence.',
            ],
            promptsB: [
              'Confirm barn prep waiting ahead, praise gentle wildlife handling, and lead off cleanly before polar dusk.',
            ],
            tip: 'Crisp, purposeful rescue sign-off.',
          },
          B2: {
            instruction: 'Conclude with a tight veterinary-and-scout consensus as the sled glides safely toward the sanctuary.',
            promptsA: [
              'Verify loaded comfort, riverbank headlamp protocol, and cushioned cadence keeping 13 minutes in hand ahead of darkness.',
            ],
            promptsB: [
              'Confirm barn recovery readiness (warm stall, dry bedding, gentle rest) and commence the steady valley descent.',
            ],
            tip: 'Calm mastery from start to finish.',
          },
        },
      },
    ],
    plotTwists: [
      {
        id: 'lap2-tw1',
        title: 'Snowdrift Hid Trail Arrows!',
        eventText: 'Down by the frozen river bend, deep swirling powder completely buried the wooden trail signposts—left leads toward rocks, right curves along frozen willows!',
        taskA: 'Look for animal tracks or tall orange reflection poles peeking just above drifts—or check which slope stays flatter!',
        taskB: 'Shine your wide-beam headlamp low across the snow to spot reflective willow-bend stakes safely without stopping the sled abruptly.',
      },
      {
        id: 'lap2-tw2',
        title: 'A Herd Mate Trots Over!',
        eventText: 'Sisu’s older sister Vixen trotted back looking for him and begins pawing nervously in the snow beside the sled!',
        taskA: 'Offer Vixen a tiny pinch of lichen moss and speak gently so she walks calmly beside the rescue sled as encouraging company!',
        taskB: 'Use Vixen’s calm presence to reassure Sisu—two reindeer staying side-by-side often lowers heart rates rapidly.',
      },
      {
        id: 'lap2-tw3',
        title: 'Barn Heater Needs Early Call!',
        eventText: 'A snowy gust hits your radio: the sanctuary’s barn helpers want to know whether to open Heated Vet Stall #2 and warm berry-oat mash!',
        taskA: 'Radio back clearly: "Mild sprain, safe on River Valley Loop, arriving in 15 minutes—please warm Vet Stall #2!"',
        taskB: 'Remind the barn team to lay thick dry straw mats near the threshold so Sisu’s hoof steps gently indoors.',
      },
    ],
    vocabByLevel: {
      A1: {
        essentialWords: ['reindeer', 'hoof', 'hurt', 'sled', 'blanket', 'warm', 'dark', 'safe'],
        usefulExpressions: ['Speak softly!', 'Be careful!', 'Slow and safe!'],
        travelPhrases: ['By the river', 'Under the tree', 'Home to the barn'],
        topicVocab: ['moss', 'blue wrap', 'snowdrift'],
        challengeExpressions: ['Safe before dark!'],
      },
      A2: {
        essentialWords: ['limping', 'shivering', 'shortcut', 'valley', 'headlamp', 'steep', 'icy', 'gentle'],
        usefulExpressions: ['Take the safer way', 'Calm him down first', 'No sudden pulls'],
        travelPhrases: ['Trail Marker #7', 'River Valley Loop', 'Twenty-two minutes'],
        topicVocab: ['lichen', 'hoof wrap', 'twilight'],
        challengeExpressions: ['Calm beats rushing', 'Warm barn ahead!'],
      },
      B1: {
        essentialWords: ['sprain', 'traction', 'reflector', 'steep gradient', 'soothe', 'stabilize', 'sanctuary', 'threshold'],
        usefulExpressions: ['Veto the shortcut', 'Walk beside to reassure', 'Arrive with time to spare'],
        travelPhrases: ['Snow-covered signpost', 'Low-runner sled', 'Polar dusk'],
        topicVocab: ['ear-warmer', 'straw bedding', 'veterinary pad'],
        challengeExpressions: ['Zero tipping risk', 'Animal comfort first'],
      },
      B2: {
        essentialWords: ['triage', 'biomechanical', 'obscurity', 'cadence', 'veto', 'cushioned', 'resilient', 'evacuation'],
        usefulExpressions: ['Prioritize gradient stability over raw speed', 'De-escalate wildlife stress', 'Calibrate smooth traction'],
        travelPhrases: ['Polar twilight cutoff', 'Reflective river corridor', 'Sanctuary Vet Stall'],
        topicVocab: ['sprained fetlock', 'thermal wool wrap', 'herd reassurance'],
        challengeExpressions: ['Precision in polar dusk', 'Compassion guides logistics'],
      },
    },
    grammarMission: {
      primaryTarget: 'Giving Calm Instructions & Advice (Should / Shouldn’t / Make sure you...)',
      secondaryTarget: 'Comparatives with Risk & Speed (much safer than / less steep than / too icy to)',
      explanation: 'Animal rescue teamwork relies on calm imperatives and clear safety comparisons explaining why a slightly longer path is far smarter.',
      structures: [
        'We shouldn’t + verb (steep shortcut) because it is too + adj',
        'River Valley is much flatter / safer than Shortcut Ridge',
        'Before we + verb, make sure we + verb',
      ],
      examples: [
        'We shouldn’t take Shortcut Ridge because frozen tree roots are too dangerous for the sled.',
        'The River Valley Loop is ten minutes longer, yet it is much flatter and safer than the ridge.',
        'Before we lift Sisu onto the sled, make sure we wrap his hoof and offer lichen moss.',
      ],
      speakingTask: 'Use at least two safety comparisons (flatter/safer/too icy) and two "Before..., make sure..." rescue instructions.',
    },
    followUpQuestions: [
      { id: 'lap2-q1', type: 'Personal Experience', byLevel: { A1: 'Do you like animals like reindeer or dogs?', A2: 'Have you ever helped care for a hurt or scared pet or wild animal?', B1: 'Tell about a time keeping calm under pressure helped you protect someone or an animal.', B2: 'What experience taught you that rushing during a small emergency only multiplies danger?' } },
      { id: 'lap2-q2', type: 'Preferences', byLevel: { A1: 'Do you like quiet snowy forests or busy sunny beaches?', A2: 'When hiking or walking, do you choose shorter steeper paths or longer easy paths?', B1: 'In outdoor winter adventures, what matters more to you: fast arrival or calm scenic safety?', B2: 'How do you handle a partner who wants a risky shortcut when conditions turn icy or dark?' } },
      { id: 'lap2-q3', type: 'Reasons', byLevel: { A1: 'Why do rescuers speak quietly near hurt animals?', A2: 'Why was taking the 22-minute flat trail smarter than the 12-minute steep hill?', B1: 'Why is feeding moss and putting on a favourite blanket important BEFORE moving an injured animal?', B2: 'Why can ignoring minor weather cues like dusk or drifted signs turn manageable trips into real hazards?' } },
      { id: 'lap2-q4', type: 'Comparisons', byLevel: { A1: 'Is a wide flat trail easier than a steep rocky hill?', A2: 'Compare helping a reindeer in snowy Lapland with helping coastal wildlife in Sydney.', B1: 'Compare preparing a dog or cat for fireworks/cold with caring for working Arctic sleigh animals.', B2: 'Contrast emergency human logistics in crowded cities with remote sub-zero wildlife rescues.' } },
      { id: 'lap2-q5', type: 'Hypothetical', byLevel: { A1: 'What do you do if it gets dark while you walk?', A2: 'What would you pack if you had to hike 30 minutes into cold snow to help a friend?', B1: 'If your rescue headlamp battery died halfway along a dark river path, what steps would you take?', B2: 'Suppose a sudden whiteout reduced visibility to three metres halfway home—would you push forward or set emergency shelter?' } },
      { id: 'lap2-q6', type: 'Opinions', byLevel: { A1: 'Are animal parks and sanctuaries important?', A2: 'Do you think tourists should learn basic wildlife-respect rules before visiting snowy places?', B1: 'Should sled-animal tourism follow strict veterinary rest limits even during busy Christmas weeks?', B2: 'How should Arctic eco-tourism balance magical visitor experiences against genuine animal welfare standards?' } },
      { id: 'lap2-q7', type: 'Recommendations', byLevel: { A1: 'What three warm things help in deep snow?', A2: 'What three rules keep dogs or outdoor pets safe on freezing winter nights?', B1: 'What essential 5-item kit should anyone carry when walking snowy twilight trails?', B2: 'What clear guidelines should guides give guests who encounter stressed or injured wildlife on public trails?' } },
      { id: 'lap2-q8', type: 'Future Plans', byLevel: { A1: 'Would you like to feed friendly reindeer one day?', A2: 'If you volunteered at an animal shelter this winter, what job would you enjoy?', B1: 'Design a cozy sanctuary winter-care routine for young reindeer—covering food, rest, and warm shelter.', B2: 'How would you design a bilingual Arctic trail-safety guide helping international tourists read weather and dusk wisely?' } },
    ],
    finalChallenge: {
      title: 'Vet Stall Radio Rescue Update',
      objective: 'Deliver a clear 45–90 second radio & debrief report summarizing Sisu’s injury care, calm comfort steps, and safe River Valley route.',
      requiredVocabNote: 'Use at least 4 rescue terms (hoof, sprain, River Valley Loop, lichen, blanket, headlamp).',
      requiredGrammar: 'Include 2 safety comparisons (safer/flatter than) + 1 sequenced care instruction.',
      minIdeas: 3,
      suggestedTime: '45–60 seconds',
      byLevel: {
        A1: 'Report Sisu’s rescue in 4–5 clear sentences: front hoof, lichen + blue blanket, safe flat river trail, and warm barn!',
        A2: 'Give a 45-second radio update explaining why you rejected Shortcut Ridge, how you calmed Sisu, and arrival before twilight.',
        B1: 'Deliver a 1-minute rescue briefing covering medical triage, comfort-before-loading order, headlamp stream navigation, and Stall #2 prep.',
        B2: 'Present a composed 90-second sanctuary field report synthesizing animal psychology, terrain risk veto, team cadence, and recovery protocol.',
      },
    },
    teacherGuide: {
      lessonObjective: 'Coach calm emergency decision making, comparative terrain evaluation, and animal-care sequencing.',
      targetVocabulary: 'Wildlife first aid, Arctic terrain, headlamps, safety equipment.',
      grammarFocus: 'Should/shouldn’t + safety comparatives (flatter/safer than / too steep to).',
      expectedOutcome: 'Students reject icy Shortcut Ridge, calm Sisu with lichen moss + blue ear blanket before loading, wrap his hoof, and glide safely along River Valley Loop in 22m.',
      suggestedTiming: '2m Prep · 5m Rescue Roleplay · 2m Herd/Signpost Twist · 2m Radio Update',
      commonMistakes: ['Saying "more safer" double comparatives', 'Confusing "hoof" / "foot" or "shivering" / "shaking"', 'Jumping straight onto the sled without calming Sisu first'],
      extensionActivity: 'Have pairs record or speak a crisp 20-second walkie-talkie message ("Base, this is Marker #7—over!") using realistic radio clarity.',
      easierAdaptation: 'Put two contrasting route arrows on paper: Shortcut (⛰️ 12m Icy!) vs. River Loop (❄️ 22m Flat ✅) for A1/A2 support.',
      challengingAdaptation: 'Combine Twist 1 (buried signs) and Twist 3 (radio barn call) inside Round 3.',
      assessmentFocus: 'Logical calm sequencing and persuasive safety comparisons.',
    },
  },
  {
    id: 'lap-3',
    cityId: 'lapland',
    title: 'The Northern Lights Expedition',
    subtitle: 'Timing an Arctic aurora watch & keeping everyone warm',
    locationSetting: 'Frozen Aurora Lake Lookout & Wooden Kota Hut, Lapland',
    storyBriefing:
      'Green solar forecasts shimmer over Lapland tonight! A small tour group wants to spot the dancing Northern Lights out on Aurora Lake around 10:30 PM, yet temperatures just plunged to -24°C—meaning fingers freeze in minutes without smart layering, thermos timing, and wooden Kota fire-hut shelter.',
    communicativeGoal:
      'Balance thrilling night-sky timing against -24°C frostbite risks, plan smart layered clothing & hot berry tea breaks, settle camera-vs-naked-eye disagreements, and lead a joyful, frost-safe aurora watch.',
    roleA: {
      characterName: 'Mikko Lehto',
      roleTitle: { ts: 'Student (Stargazer & Photographer)', pair: 'Student A (Stargazer & Photographer)' },
      appearance: { skinTone: '#F9DEC9', hairColor: '#4A3222', outfitColor: '#4F46E5', accentColor: '#34D399', accessory: 'beanie' },
      situation: 'You waited years to photograph emerald green Aurora Borealis ribbons above frozen Lapland pines and brought a tripod and camera.',
      personalGoal: 'Stay out on Aurora Lake long enough to witness peak glowing ribbons around 10:30 PM and capture one crisp photo.',
      knows: [
        'Aurora apps predict a strong 20-minute green flare right between 10:35 PM and 10:55 PM!',
        'Camera and phone batteries die in 12 minutes inside exposed -24°C pockets!',
        'Wearing stiff snow gloves makes pressing tiny shutter buttons nearly impossible.',
      ],
      mustDiscover: [
        'How close the warm wooden Kota fire hut is to the frozen lake shore.',
        'Whether layered thin inner liner gloves allow camera setup without bare skin exposure.',
        'When the group needs to step inside for hot cloudberry tea.',
      ],
      secretObjective: 'Wear thin inner liner gloves inside thick mittens so you never expose bare fingers at -24°C, AND keep spare batteries tucked inside a warm inner coat pocket!',
      possibleDifficulty: 'Clouds briefly cover the northern horizon at 10:15 PM, tempting people to pack up early right before the 10:35 PM flare!',
      roleVocabulary: ['aurora', 'tripod', 'battery', 'liner gloves', 'horizon', 'horizon glow'],
    },
    roleB: {
      characterName: 'Freja Holm',
      roleTitle: { ts: 'Teacher (Arctic Expedition Guide)', pair: 'Student B (Arctic Expedition Guide)' },
      appearance: { skinTone: '#FCE5D4', hairColor: '#EAB308', outfitColor: '#E11D48', accentColor: '#38BDF8', accessory: 'scarf' },
      situation: 'You guide Arctic night watches safely and have lit a crackling birchwood fire inside the cozy wooden Kota shelter just 40 metres from the frozen lake edge.',
      personalGoal: 'Keep every participant’s toes, nose, and fingers warm at -24°C while guaranteeing nobody misses the magical aurora burst.',
      knows: [
        'At -24°C, bare fingers risk frostnip in under 4 minutes—thin wool liner gloves under windproof mittens solve camera control safely!',
        'The Kota hut sits only 40 metres off the ice with hot cloudberry juice, roasted marshmallows, and a big clear northern glass skylight!',
        'Smart watches wait INSIDE the warm Kota until 10:30 PM, then rotate 15-minute lake bursts instead of standing frozen for 90 minutes!',
      ],
      mustDiscover: [
        'What time the strongest green solar flare is predicted.',
        'Whether the stargazer packed thin inner liner gloves and insulated boots.',
        'How the stargazer plans to prevent battery freeze.',
      ],
      secretObjective: 'Enforce a strict "warm Kota wait + 15-minute lake window" rule, ban bare-hand camera fiddling at -24°C, and promise to wake/signal everyone instantly when the green glow begins.',
      possibleDifficulty: 'One impatient tourist wants to go back to the hotel at 10:20 PM because only faint grey mist shows early on.',
      roleVocabulary: ['Kota hut', 'frostbite', 'layers', 'mittens', 'cloudberry', 'rotation'],
    },
    rounds: [
      {
        roundNumber: 1,
        title: 'Start the Conversation',
        objective: 'Meet beside the glowing Kota fire shelter at -24°C, compare sky excitement vs. freezing chill, and check timing.',
        byLevel: {
          A1: {
            instruction: 'Use complete sentences to discuss the cold weather and Northern Lights watch.',
            ukrainianHint: 'Підказка: Скажіть про -24° морозу, теплу хатинку біля озера та коли почнеться полярне сяйво.',
            promptsA: [
              'Brrr! Hello! It is minus twenty-four tonight!',
              'Look at my camera—I really want to see the green Northern Lights!',
              'My aurora app says the bright green sky starts around 10:35!',
              'How can we stay warm on the frozen lake?',
            ],
            promptsB: [
              'Welcome! Step closer to the warm birch fire inside the Kota hut!',
              'Yes, -24 is very cold for noses, toes, and camera batteries!',
              'The lake shore is only forty metres outside the door.',
              'Tell me—what gloves and warm clothes are you wearing?',
            ],
            tip: 'Feel that dramatic contrast between crackling firelight and crisp -24°C air!',
          },
          A2: {
            instruction: 'Use these starters to share your 10:35 PM forecast and check shelter safety.',
            promptsA: [
              'Even though it’s freezing out there, my forecast shows a big flare at...',
              'I brought my tripod, though I’m worried about my camera battery in...',
              'If we wait outside on the ice for a whole hour, our...',
              'Could you tell me how warm that wooden Kota hut is?',
            ],
            promptsB: [
              'Smart thinking! Nobody should stand still on frozen ice for an hour at...',
              'Our warm wooden hut sits just 40 metres from the lake with...',
              'Before we head onto the ice, let’s check your gloves, boots, and...',
              'I have a much better way to catch the 10:35 PM flare safely!',
            ],
            tip: 'Connect the 10:35 PM prediction with staying warm UNTIL 10:30!',
          },
          B1: {
            instruction: 'Launch the Arctic watch briefing using these communicative cues.',
            promptsA: [
              'Share your 10:35–10:55 PM green aurora forecast, tripod setup desire, and camera battery/glove dilemma.',
            ],
            promptsB: [
              'Establish strict -24°C safety rules inside the 40-metre Kota hut and probe layering, footwear, and battery care.',
            ],
            tip: 'Turn cold risk into clever rotational planning.',
          },
          B2: {
            instruction: 'Set a crisp sub-zero expedition register balancing astrophotography ambition with Arctic cold physiology.',
            promptsA: [
              'Present the 10:35–10:55 PM geomagnetic flare window enthusiastically while openly admitting sub-zero camera dexterity and battery drain challenges.',
            ],
            promptsB: [
              'Command calm expedition leadership from the firelit Kota (40m off the ice), detailing frostnip limits and advocating smart warm-waiting rotation over stoic freezing.',
            ],
            tip: 'Use accurate cold-weather vocabulary ("dexterity", "frostnip", "40-metre buffer").',
          },
        },
      },
      {
        roundNumber: 2,
        title: 'Discover the Details',
        objective: 'Verify the 4-minute bare-skin rule, thin inner liner + mitten trick, inner-pocket battery trick, and 15-minute lake rotation.',
        byLevel: {
          A1: {
            instruction: 'Ask short clear questions about gloves, batteries, tea, and sky clouds.',
            ukrainianHint: 'Підказка: Спитайте про подвійні рукавички, батарею в теплій кишені, ягідний чай і сірі хмари.',
            promptsA: [
              'Can I take off my big mittens for one quick camera click?',
              'Where should I put my extra camera battery?',
              'When do we drink hot cloudberry juice inside the hut?',
              'Look—there is only grey mist at 10:15. Should we go back to the hotel?',
            ],
            promptsB: [
              'No bare hands! Wear thin wool liner gloves inside big mittens!',
              'Keep spare batteries inside your warm inner coat pocket right near your heart!',
              'Wait inside the Kota with hot cloudberry juice until 10:30 PM!',
              'Wait! Grey mist often turns bright emerald green in ten minutes—don’t give up early!',
            ],
            tip: 'Notice the smart double-glove trick AND inner-pocket battery trick!',
          },
          A2: {
            instruction: 'Exchange practical cold-weather techniques and patience around early grey skies.',
            promptsA: [
              'Why are double-layer liner gloves better than bare fingers for tripod buttons?',
              'How many minutes can we safely stand out on the lake at -24°C?',
              'Wait—what if early clouds cover the north at 10:15 and people get bored?',
              'Can we actually see the sky from inside the wooden Kota while warming up?',
            ],
            promptsB: [
              'At -24°C, bare fingers lose feeling in under 4 minutes; thin liners protect skin while letting thumbs press buttons!',
              'Stand outside in brisk 15-minute bursts, then step back 40 metres to warm up!',
              'Yes—the Kota has a clear roof skylight, AND faint grey arches often look dim before cameras catch emerald flares!',
              'And keep spare batteries clipped inside an inner thermal pocket until showtime.',
            ],
            tip: 'Learn why faint grey mist often signals real aurora about to brighten!',
          },
          B1: {
            instruction: 'Ask 3 follow-up questions covering frostnip safety, equipment prep, and patient sky-watching.',
            promptsA: [
              'Check how thin wool liners + flip-top/outer mittens solve camera control without bare skin.',
              'Verify inner-pocket battery warmth and warm-up rotation duration.',
              'Ask how to keep disappointed early viewers patient during 10:15 PM haze.',
            ],
            promptsB: [
              'Enforce zero bare-skin exposure at -24°C.',
              'Explain the 40m Kota rotation + clear roof lookout + how subtle grey arcs suddenly ignite at 10:35 PM.',
            ],
            tip: 'Explain both physical safety and sky science clearly!',
          },
          B2: {
            instruction: 'Verify thermal layering engineering, battery chemistry, and psychological patience before peak flare.',
            promptsA: [
              'Validate a modular liner-plus-mitten system, warm core-pocket battery insulation, and pre-focus tripod strategy indoors ahead of the 10:35 PM window.',
            ],
            promptsB: [
              'Insist on strict zero-bare-skin protocols (<4 min frostnip threshold), structure 15-minute outdoor intervals anchored to the firelit Kota, and equip the scout to reassure restless tourists during 10:15 haze.',
            ],
            tip: 'Pre-focusing the camera indoors saves huge shivering time outside!',
          },
        },
      },
      {
        roundNumber: 3,
        title: 'Negotiate and Solve the Problem',
        objective: 'Agree on waiting inside the Kota until 10:30 PM, dressing in liner+mitten layers, rallying impatient guests, and balancing photos vs. wonder.',
        byLevel: {
          A1: {
            instruction: 'Agree on the smart warm-wait + 15-minute magic aurora plan!',
            ukrainianHint: 'Підказка: Домовтеся грітися в хатинці з гарячим чаєм до 10:30, одягти тонкі+теплі рукавички і сфотографувати сяйво!',
            promptsA: [
              'Deal! I keep batteries warm in my coat and wear liner gloves inside thick mittens!',
              'Let’s drink hot cloudberry juice inside the warm hut until 10:30!',
              'I will tell tired friends: wait just fifteen more minutes for the green magic!',
              'Then I take two quick photos and just watch with my own eyes!',
            ],
            promptsB: [
              'That is the golden Arctic rule: two photos, then pure eyes and heart!',
              'I will watch the north skylight and whistle softly at 10:30 sharp!',
              'Step out in 15-minute waves—toes stay warm and nobody misses a beam!',
              'Look—through the skylight... a faint green ribbon just started!!',
            ],
            tip: 'Remember to put the camera down after 2 shots to enjoy the sky with your real eyes!',
          },
          A2: {
            instruction: 'Use compromise phrases to balance photography goals, warmth, and group morale.',
            promptsA: [
              'What if I pre-set my tripod indoors at 10:20 so I spend only 3 minutes touching buttons outside?',
              'I promise zero bare skin—liner gloves stay on the entire time!',
              'To cheer up the impatient visitor at 10:15, how about offering roasted marshmallows until...',
              'Once I get one sharp emerald ribbon shot, I’ll zip my camera away and enjoy!',
            ],
            promptsB: [
              'Pre-setting your tripod inside the warm Kota is genius—zero cold frustration on the ice!',
              'Marshmallow roasting buys us an easy twenty minutes until the 10:35 flare hits!',
              'Keep our outdoor bursts to 15 minutes max at -24°C, then swap warm inside!',
              'Everyone out gently—look above the pine ridge right now!',
            ],
            tip: 'Notice how marshmallows keep impatient guests warm and happy until 10:35!',
          },
          B1: {
            instruction: 'Reconcile photography perfection, strict sub-zero safety, and early-exit restlessness decisively.',
            promptsA: [
              'Commit to double-layered liner gloves, body-warmed batteries, and indoor tripod prep.',
              'Agree to 15-minute lake turns and offer to keep impatient guests amused with hot berry tea until 10:35 PM.',
            ],
            promptsB: [
              'Lock in the Kota wait-and-rotate schedule, enforce the zero-bare-fingers pledge, and signal the first emerald shimmer cleanly.',
            ],
            tip: 'Check both physical safety and group morale!',
          },
          B2: {
            instruction: 'Synthesize technical photography, sub-zero physiology, and group diplomacy seamlessly.',
            promptsA: [
              'Eliminate outdoor tinkering by calibrating lens focus indoors, locking spare cells to core body heat, pledging constant inner-liner gloves, and reframing the wait over Kota treats to retain restless guests.',
            ],
            promptsB: [
              'Enforce disciplined 15-minute lakeside rotations anchored 40m from the fire, prohibit bare-skin button pressing, and encourage putting the lens away after crisp capture to experience the aurora directly.',
            ],
            tip: 'Poetic balance of craft, science, and wonder.',
          },
        },
      },
      {
        roundNumber: 4,
        title: 'Reach an Agreement',
        objective: 'Confirm the complete Arctic safety + sky schedule and step cleanly out onto Aurora Lake as emerald waves begin.',
        byLevel: {
          A1: {
            instruction: 'Confirm the layers and timing, then step out to watch the sky!',
            ukrainianHint: 'Підказка: Перевірте рукавички, батарею і час — і виходьте милуватися зеленим небом!',
            promptsA: [
              'Warm batteries in coat, liner gloves on, thick mittens over top!',
              'Fifteen minutes outside, then warm Kota fire and cloudberry tea!',
              'Look up—emerald green lights!! Merry Christmas!',
            ],
            promptsB: [
              'Everyone safe, toes wiggly and warm, eyes on the north!',
              'Take two crisp shots, then enjoy the dancing sky!',
              'What a Lapland miracle—Merry Christmas!',
            ],
            tip: 'End with awe looking up at the green sky!',
          },
          A2: {
            instruction: 'Recap your -24°C checklist and greet the Northern Lights.',
            promptsA: [
              'So: wait warm in the Kota with marshmallows until 10:30, keep spare batteries in my inner coat, wear liner gloves + mittens, and step out in 15-minute turns!',
              'Thank you for teaching me how to photograph the sky safely!',
            ],
            promptsB: [
              'No frozen fingers and a green aurora sky—perfect Arctic ending!',
              'Out the door gently for our 10:35 flare—look at those emerald ribbons!',
            ],
            tip: 'Double-check boots, mittens, and inner battery one final time.',
          },
          B1: {
            instruction: 'Recap the rotational Kota schedule, layering safety, and photography-plus-wonder balance.',
            promptsA: [
              'Summarize indoor tripod setup, body-warmed batteries, double-glove promise, and 15-minute lakeside rotation.',
            ],
            promptsB: [
              'Confirm guest morale stay via berry tea & skylight watch, verify frostbite safety, and welcome the 10:35 PM aurora together.',
            ],
            tip: 'Bright, inspiring close to Lapland!',
          },
          B2: {
            instruction: 'Conclude cleanly with expedition safety confirmed just as the solar curtain ignites.',
            promptsA: [
              'Confirm indoor lens calibration, core-warmed battery discipline, uninterrupted liner protection, and brisk exit for the 10:35 window.',
            ],
            promptsB: [
              'Verify every group member’s layering check, celebrate retaining restless viewers with warm hospitality, and step onto Aurora Lake beneath dancing green sky.',
            ],
            tip: 'Evocative and polished final Lapland sign-off.',
          },
        },
      },
    ],
    plotTwists: [
      {
        id: 'lap3-tw1',
        title: '10:15 PM Cloud Bank Rolls In!',
        eventText: 'Thick grey clouds drift across the northern pine ridge at 10:15 PM—two cold guests groan and put their coats on to catch the hotel van early!',
        taskA: 'Show your live green radar flare prediction (10:35 break!) kindly and promise 20 minutes of cozy fire + marshmallows won’t regret waiting.',
        taskB: 'Serve freshly warmed spiced cloudberry tea inside the firelit Kota and point out the clear breeze clearing the horizon from the west.',
      },
      {
        id: 'lap3-tw2',
        title: 'Camera Tripod Screw Drops in Powder!',
        eventText: 'A tiny black tripod thumbscrew drops right into knee-deep white snow just outside the Kota door!',
        taskA: 'Don’t take gloves off to dig blind in -24° snow! Use a flat steady wooden fence rail OR beanbag coat rest on the Kota porch.',
        taskB: 'Lend your bright wide magnetic flashlight beam cleanly and place a dry woven reindeer-safe felt pad on a flat snow-hut ledge as a rock-steady rest!',
      },
      {
        id: 'lap3-tw3',
        title: 'Pink-Purple Aurora Corona Burst!',
        eventText: 'Unexpectedly, not just green—a rare violet-and-crimson Northern Lights corona explodes directly overhead!',
        taskA: 'Remember your two-photo agreement—snap one wide sky shot fast, then put the lens down cleanly so you don’t watch nature’s miracle solely through a tiny screen!',
        taskB: 'Remind everyone softly to tilt heads back comfortably on the snow-free pine deck for 5 pure unforgettable minutes!',
      },
    ],
    vocabByLevel: {
      A1: {
        essentialWords: ['sky', 'green', 'lights', 'cold', 'fire', 'tea', 'gloves', 'camera'],
        usefulExpressions: ['Wait inside!', 'Too cold!', 'Look up!'],
        travelPhrases: ['On the lake', 'Forty metres', 'At 10:30'],
        topicVocab: ['aurora', 'mitten', 'marshmallows'],
        challengeExpressions: ['Warm hands, green sky!'],
      },
      A2: {
        essentialWords: ['forecast', 'battery', 'tripod', 'layers', 'hut', 'mist', 'frost', 'horizon'],
        usefulExpressions: ['Inner pocket', 'Fifteen-minute turns', 'Don’t give up early'],
        travelPhrases: ['Frozen lake shore', 'Clear skylight', 'Hotel van'],
        topicVocab: ['cloudberry', 'liner gloves', 'Northern Lights'],
        challengeExpressions: ['Two photos, then watch!', 'Stay warm together'],
      },
      B1: {
        essentialWords: ['frostnip', 'dexterity', 'rotation', 'geomagnetic', 'skylight', 'morale', 'emeralds', 'insulation'],
        usefulExpressions: ['Pre-set indoors', 'Zero bare-skin contact', 'Retain impatient guests'],
        travelPhrases: ['40-metre walk', 'Crackling birch fire', 'Northern horizon'],
        topicVocab: ['Kota shelter', 'solar flare', 'ribbon glow'],
        challengeExpressions: ['Patience pays off in emerald', 'Safety enables wonder'],
      },
      B2: {
        essentialWords: ['physiology', 'calibration', 'threshold', 'restless', 'corona', 'stoic', 'resilience', 'luminous'],
        usefulExpressions: ['Core-body battery insulation', 'Modular liner layering', 'Beyond the viewfinder'],
        travelPhrases: ['Sub-zero lookout deck', 'Aurora Lake basin', 'Firelit Kota base'],
        topicVocab: ['aurora borealis', 'crimson corona', 'thermal management'],
        challengeExpressions: ['Craft meets sub-zero wisdom', 'Witness rather than merely film'],
      },
    },
    grammarMission: {
      primaryTarget: 'Zero & First Conditionals with Imperative/Safety Results (If you expose fingers..., you risk...)',
      secondaryTarget: 'Time & Duration Markers (for 15 minutes / until 10:30 / while waiting)',
      explanation: 'Arctic safety guides link temperature thresholds directly to consequences with conditionals and precise duration prepositions ("for 15 minutes", "until 10:30").',
      structures: [
        'If + Present Simple (-24°C risk), + imperative / will / risk ...',
        'Wait inside + until + time, then go out + for + duration',
        'Instead of + -ing (freezing for an hour), let’s + base verb',
      ],
      examples: [
        'If you take off your gloves at -24°C, your fingers risk frostnip in under four minutes.',
        'Let’s wait inside the warm Kota until 10:30 PM, then watch on the ice for 15 minutes.',
        'Instead of leaving early during grey mist, stay for warm berry tea while the clouds clear.',
      ],
      speakingTask: 'Use one "If... risk..." safety warning, one "until / for" schedule, and one "Instead of..." smart alternative.',
    },
    followUpQuestions: [
      { id: 'lap3-q1', type: 'Personal Experience', byLevel: { A1: 'Have you seen pretty coloured skies or sunsets?', A2: 'What is the coldest winter weather you have ever been outside in?', B1: 'Describe a natural sky spectacle (aurora, meteor shower, eclipse, storm sunset) you remember vividly.', B2: 'Have you ever had patience reward you dramatically outdoors after almost giving up too soon?' } },
      { id: 'lap3-q2', type: 'Preferences', byLevel: { A1: 'Do you like taking photos or watching with your own eyes?', A2: 'On a freezing night, would you stay 1 hour for a great photo or only 10 minutes?', B1: 'Do you enjoy photographing special moments carefully, or do cameras sometimes distract from feeling the moment?', B2: 'Where is your personal sweet spot between documenting extreme travel landscapes and absorbing them camera-free?' } },
      { id: 'lap3-q3', type: 'Reasons', byLevel: { A1: 'Why do phone and camera batteries stop working fast in -24° snow?', A2: 'Why is wearing thin gloves inside big mittens better than one giant glove?', B1: 'Why does waiting inside a warm shelter between short outdoor intervals make a cold-night tour far more enjoyable?', B2: 'Why do inexperienced winter tourists often misread faint misty aurora shapes and walk indoors five minutes too early?' } },
      { id: 'lap3-q4', type: 'Comparisons', byLevel: { A1: 'Is a wood Kota hut cozier than an open snowy hill?', A2: 'Compare dressing for -24°C in Lapland with dressing for 32°C Christmas in Sydney.', B1: 'Compare the challenge of organizing a snowy midnight sky-watch with planning a warm Rio beach afternoon.', B2: 'Contrast physical risks and group psychology in extreme sub-zero environments versus tropical summer heat.' } },
      { id: 'lap3-q5', type: 'Hypothetical', byLevel: { A1: 'What hot drink would you pick inside the fire hut?', A2: 'What would you do if your friend dropped a glove in deep snow at night?', B1: 'If clouds stayed totally thick all night on your dream Lapland trip, how would you still make the evening memorable?', B2: 'Suppose you guided ten impatient tourists at -25°C under faint haze—what stories or activities keep spirits lifted without false promises?' } },
      { id: 'lap3-q6', type: 'Opinions', byLevel: { A1: 'Should guides check everyone’s gloves and boots before cold walks?', A2: 'Do you think tourists should sometimes turn phones completely off during big nature shows?', B1: 'Do nature tours benefit from firm guide safety limits even when paying guests want to stay out longer?', B2: 'How has aurora-forecasting app culture shaped unrealistic expectations compared to embracing unpredictable wild skies?' } },
      { id: 'lap3-q7', type: 'Recommendations', byLevel: { A1: 'What warm clothes do you need in Lapland?', A2: 'Give three quick tips for keeping phones, toes, and fingers warm in winter snow.', B1: 'What practical cold-weather packing trick makes winter photography easier and safer?', B2: 'What rotational cadence and clothing design rules would you publish for beginner Arctic night expeditions?' } },
      { id: 'lap3-q8', type: 'Future Plans', byLevel: { A1: 'Would you like to see green Northern Lights one day?', A2: 'If you slept in a glass-roof snow cabin in Finland, what time would you set your sky alarm?', B1: 'Plan your dream 2-day Lapland winter trip—balancing huskies or reindeer, hot Kota meals, and a late aurora watch.', B2: 'If you built a zero-light-pollution astronomy & aurora trail for students, what educational stops would make science come alive?' } },
    ],
    finalChallenge: {
      title: 'Aurora Watch Safety & Sky Plan',
      objective: 'Present your finalized -24°C expedition protocol covering layering, battery warmth, Kota rotation, and enjoying the emerald burst.',
      requiredVocabNote: 'Use at least 4 Arctic night terms (aurora, liner gloves, mittens, Kota hut, battery, rotation).',
      requiredGrammar: 'Include 1 conditional cold risk + 1 "until / for" schedule + 1 "Instead of..." choice.',
      minIdeas: 3,
      suggestedTime: '45–60 seconds',
      byLevel: {
        A1: 'Explain your aurora plan in 4–5 clear sentences: warm fire hut until 10:30, double gloves, warm pocket battery, and 15-minute emerald sky watch!',
        A2: 'Give a 45-second tour briefing covering the 40-metre fire shelter, cloudberry tea wait during early mist, double gloves, and 2-photo rule.',
        B1: 'Deliver a 1-minute expedition plan uniting indoor camera setup, core-pocket battery warmth, 15-minute lake waves, and rallying restless guests.',
        B2: 'Present a crisp 90-second sub-zero expedition debrief aligning thermal physiology, camera pre-calibration, patient sky interpretation, and camera-free wonder.',
      },
    },
    teacherGuide: {
      lessonObjective: 'Coordinate time-boxed cold-weather routines using conditionals, duration markers (for/until), and "Instead of..." alternatives.',
      targetVocabulary: 'Sub-zero layering, astrophotography care, Lapland shelter, sky weather.',
      grammarFocus: 'First/Zero conditionals + for/until durations + Instead of + -ing.',
      expectedOutcome: 'Students wait warmly inside the 40m Kota until 10:30, keep spare batteries in inner coat pockets, use liner gloves + mittens (zero bare hands), rotate 15m outside, and put cameras down after 2 shots.',
      suggestedTiming: '2m Prep · 5m Expedition Roleplay · 2m Cloud/Tripod Twist · 2m Sky Plan',
      commonMistakes: ['Mixing "for" and "until" ("wait for 10:30" vs. "wait until 10:30" / "stay for 15 minutes")', 'Using bare infinitive after "Instead of" ("Instead of leave...") instead of -ing', 'Underestimating -24°C bare-hand speed'],
      extensionActivity: 'Ask pairs to demonstrate setting up an imaginary phone/camera shot in 10 seconds wearing mittens + liners!',
      easierAdaptation: 'Write the 3 safety icons: 🧤 Liners+Mittens · 🔋 Inner Pocket · 🔥 15m Waves + 40m Hut.',
      challengingAdaptation: 'Combine Twist 1 (10:15 restless hotel exit) + Twist 3 (violet corona wonder rule) smoothly.',
      assessmentFocus: 'Accurate "until/for" + "instead of -ing" structures and safety logic.',
    },
  },
];
