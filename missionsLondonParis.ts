import { MissionData } from '../types/adventure';

export const LONDON_PARIS_MISSIONS: MissionData[] = [
  /* ===================== LONDON (3 MISSIONS) ===================== */
  {
    id: 'lon-1',
    cityId: 'london',
    title: 'The Regent Street Sleigh Pass',
    subtitle: 'VIP holiday transit & missing Christmas Eve boarding pass',
    locationSetting: 'Piccadilly & Regent Street Station Concierge Desk, London',
    storyBriefing:
      'Christmas Eve is only hours away! Santa’s advance courier arrived in London, but the VIP Holiday Express pass for the Regent Street Christmas lights parade is missing from the station system.',
    communicativeGoal:
      'Ask polite questions, explain the urgent Christmas Eve schedule, compare London transit options, and agree on how to reach the lights switch-on safely and on time.',
    roleA: {
      characterName: 'Oliver Finch',
      roleTitle: { ts: 'Student (Holiday Courier)', pair: 'Student A (Holiday Courier)' },
      appearance: { skinTone: '#F6D2B8', hairColor: '#4A3222', outfitColor: '#D94862', accentColor: '#F59E0B', accessory: 'scarf' },
      situation: 'You just stepped off the train in central London carrying a fragile glass bauble for the Regent Street Christmas display, and the ceremony begins at 6:00 PM.',
      personalGoal: 'Verify your VIP Holiday Express pass and reach Regent Street before 6:00 PM without damaging the fragile ornament.',
      knows: [
        'You have a digital booking code (#XMAS-742) on your phone.',
        'The glass bauble inside your backpack cannot survive a crowded standing bus.',
        'Your onward Christmas Airlines flight departs Heathrow at 9:30 PM.',
      ],
      mustDiscover: [
        'Why the station desk cannot see your surname in the system.',
        'Which transit option (Underground vs. shuttle bus) is fastest right now.',
        'Whether there is a safe way to carry fragile items during the rush.',
      ],
      secretObjective: 'Ask for a quiet side entrance or priority carriage spot so the fragile bauble stays safe, and also ask where to buy a warm mince pie nearby.',
      possibleDifficulty: 'You only have 40 minutes before the ceremony and the clerk initially thinks your ticket is for tomorrow.',
      roleVocabulary: ['boarding pass', 'fragile', 'underground', 'ceremony', 'receipt', 'priority'],
    },
    roleB: {
      characterName: 'Clara Bennett',
      roleTitle: { ts: 'Teacher (Station Concierge)', pair: 'Student B (Station Concierge)' },
      appearance: { skinTone: '#FADCCB', hairColor: '#8B4513', outfitColor: '#2B6CB0', accentColor: '#FBBF24', accessory: 'glasses' },
      situation: 'You run the busy Christmas Eve information desk at the station while crowds gather for the famous Regent Street angel illuminations.',
      personalGoal: 'Follow London holiday safety rules, clear up the booking error, and guide the traveler onto the best route.',
      knows: [
        'The system shows the booking under the first name "Finch" instead of the surname, or for tomorrow by mistake.',
        'The Bakerloo Underground line is running every 3 minutes and avoids street traffic.',
        'Open-top holiday buses are completely packed and bumpy tonight.',
      ],
      mustDiscover: [
        'The traveler’s exact booking reference number and deadline.',
        'Why they are reluctant to take the regular festive bus.',
        'Whether they need onward travel advice after the ceremony.',
      ],
      secretObjective: 'Persuade the traveler to take the Underground instead of the sightseeing bus, and warn them to arrive at the side gate 10 minutes early.',
      possibleDifficulty: 'A choir rehearsal has closed one main street exit, so you must explain a slight detour clearly.',
      roleVocabulary: ['concierge', 'detour', 'platform', 'carriage', 'crowded', 'reissue'],
    },
    rounds: [
      {
        roundNumber: 1,
        title: 'Start the Conversation',
        objective: 'Greet politely, introduce your urgent Christmas Eve situation, and state what you need.',
        byLevel: {
          A1: {
            instruction: 'Use these complete sentence models to start the conversation naturally.',
            ukrainianHint: 'Підказка: Привітайтеся ввічливо і скажіть, що вам потрібна допомога з квитком на святкові вогні.',
            promptsA: [
              'Hello! Can you help me, please?',
              'I am looking for my Christmas pass.',
              'I need to go to Regent Street at six o’clock.',
              'Here is my phone ticket number.',
            ],
            promptsB: [
              'Hello! Merry Christmas! How can I help you?',
              'What is your name and ticket number, please?',
              'Let me check the computer for you.',
              'Where do you want to go tonight?',
            ],
            tip: 'Keep eye contact and smile while greeting!',
          },
          A2: {
            instruction: 'Use the sentence starters to explain your problem and respond politely.',
            promptsA: [
              'Excuse me, could you tell me why my pass isn’t...',
              'I am heading to the Regent Street lights because...',
              'I would like to check my booking code...',
              'Is it possible to reach the ceremony before...?',
            ],
            promptsB: [
              'Good evening! Could you share your booking...?',
              'I can’t seem to find your surname, so let’s check...',
              'Are you travelling alone or with...?',
              'Let’s look at the quickest route for...',
            ],
            tip: 'Use "Excuse me" and "Could you..." to sound polite in a busy London station.',
          },
          B1: {
            instruction: 'Speak independently using these communicative cues.',
            promptsA: [
              'Greet the concierge and explain the missing VIP pass.',
              'Mention the 6:00 PM lights deadline and your onward flight.',
              'Share your booking reference code clearly.',
            ],
            promptsB: [
              'Welcome the traveler and ask for booking details.',
              'Explain that their name isn’t showing up right away.',
              'Ask where they need to be and how urgent it is.',
            ],
            tip: 'Give clear reasons right from the opening turn.',
          },
          B2: {
            instruction: 'Establish a natural, context-appropriate London service register.',
            promptsA: [
              'Open briskly yet courteously, convey time-sensitive urgency without sounding panicked, and present your digital confirmation.',
            ],
            promptsB: [
              'Maintain calm professional hospitality amid Christmas Eve station chaos and probe for booking discrepancies.',
            ],
            tip: 'Use natural softeners like "I’m terribly sorry to bother you during the rush, but..."',
          },
        },
      },
      {
        roundNumber: 2,
        title: 'Discover the Details',
        objective: 'Ask clarifying questions to uncover the booking error, transit speeds, and fragile item constraint.',
        byLevel: {
          A1: {
            instruction: 'Ask and answer simple questions about time, luggage, and transport.',
            ukrainianHint: 'Підказка: Запитайте, який потяг швидший і скільки часу триває дорога.',
            promptsA: [
              'Is my name on the list now?',
              'What time does the train leave?',
              'I have a glass ball in my bag. It can break!',
              'How long does the bus take?',
            ],
            promptsB: [
              'Ah! Your name is under "Finch" on the list!',
              'The bus is very slow and full today.',
              'The Underground train takes ten minutes.',
              'Can you hold your bag carefully?',
            ],
            tip: 'Speak clearly when saying numbers and times.',
          },
          A2: {
            instruction: 'Ask follow-up questions and explain details using "because" and "so".',
            promptsA: [
              'Could you explain why the bus is slower than...?',
              'How long does it take by Underground?',
              'I’m worried about my glass ornament because...',
              'Is there another entrance without big crowds?',
            ],
            promptsB: [
              'It looks like the ticket was saved under...',
              'The main street is busy, so the Underground is...',
              'How fragile is the item inside your...?',
              'If you leave in five minutes, you’ll...',
            ],
            tip: 'Check both the time and the safety of your parcel.',
          },
          B1: {
            instruction: 'Ask at least three follow-up questions and clarify one misunderstanding.',
            promptsA: [
              'Clarify the surname/date mix-up on the system.',
              'Explain why a bumpy, crowded bus won’t work for your parcel.',
              'Ask specific questions about platform, stops, and walking distance.',
            ],
            promptsB: [
              'Clarify the misunderstanding about the booking entry.',
              'Explain the difference between the sightseeing bus and the Bakerloo line.',
              'Find out what else the traveler needs after the ceremony.',
            ],
            tip: 'Use confirmation phrases like "So just to clarify, you mean...?"',
          },
          B2: {
            instruction: 'Exchange precise logistical details, paraphrase to confirm, and react to constraints.',
            promptsA: [
              'Probe into alternative exits, carriage crowding at this hour, and baggage safety without revealing your secret snack stop too abruptly.',
            ],
            promptsB: [
              'Diagnose the booking mismatch, outline exact transfer timings, and spot why the traveler hesitates over the bus.',
            ],
            tip: 'Paraphrase key details ("If I’m following you correctly, the side gate closes at...").',
          },
        },
      },
      {
        roundNumber: 3,
        title: 'Negotiate & Solve the Problem',
        objective: 'Handle the crowd, fragile item risk, and street detour—and work in your secret objective!',
        byLevel: {
          A1: {
            instruction: 'Use simple suggestions to solve the problem together.',
            ukrainianHint: 'Підказка: Погодьтеся поїхати на метро і не забудьте про свою таємну мету (теплий пиріжок!).',
            promptsA: [
              'Let’s take the Underground train!',
              'Can I go through the quiet door?',
              'I don’t want the crowded bus.',
              'Also, where can I buy a warm mince pie?',
            ],
            promptsB: [
              'Yes, the train is a good idea!',
              'Go to the side gate ten minutes early.',
              'Do not take the sightseeing bus tonight.',
              'There is a bakery next to Platform 2!',
            ],
            tip: 'Don’t forget your secret objective!',
          },
          A2: {
            instruction: 'Negotiate a safe plan and fulfill your secret objectives naturally.',
            promptsA: [
              'I prefer the Underground because my ornament is...',
              'Why don’t we check if there is a quiet gate?',
              'Could you also tell me where to get a warm...?',
              'How about I leave right now so I’m not...?',
            ],
            promptsB: [
              'I think you should definitely take the Underground instead of...',
              'Why don’t you arrive at the side gate at 5:45?',
              'If you use the south exit, you’ll avoid...',
              'There’s a great festive stall right outside...',
            ],
            tip: 'Give a clear reason for every suggestion.',
          },
          B1: {
            instruction: 'Present a solution, respond to an objection, and compromise.',
            promptsA: [
              'Object to taking any crowded street bus because of the fragile bauble.',
              'Propose taking the Underground with a quick stop for a warm mince pie.',
              'Ask for priority access or a quieter side entrance.',
            ],
            promptsB: [
              'Persuade the traveler away from the sightseeing bus.',
              'Explain the choir detour and insist on arriving 10 minutes early.',
              'Offer a safe spot near the station bakery before boarding.',
            ],
            tip: 'Balance speed, safety, and your secret objectives.',
          },
          B2: {
            instruction: 'Evaluate trade-offs, challenge assumptions politely, and negotiate priorities.',
            promptsA: [
              'Push back politely on standard queue rules given the fragile display piece, negotiate a sensible buffer, and weave in your mince-pie errand.',
            ],
            promptsB: [
              'Weigh crowd-control policies against VIP urgency, steer the traveler firmly onto the Underground, and justify the 10-minute early buffer.',
            ],
            tip: 'Use diplomatic hedging: "While I appreciate the queue policy, given how delicate..."',
          },
        },
      },
      {
        roundNumber: 4,
        title: 'Reach an Agreement',
        objective: 'Confirm the final London plan, next steps, and exchange warm Christmas wishes.',
        byLevel: {
          A1: {
            instruction: 'Close the conversation clearly and cheerfully.',
            ukrainianHint: 'Підказка: Підсумуйте план і подякуйте за допомогу.',
            promptsA: [
              'OK, I will take the Underground train now!',
              'I will go to the side gate early.',
              'Thank you very much! Merry Christmas!',
              'See you later!',
            ],
            promptsB: [
              'You’re welcome! Here is your new pass.',
              'Have a wonderful time at Regent Street!',
              'Be careful with your glass ornament!',
              'Merry Christmas!',
            ],
            tip: 'Confirm the train and time one last time.',
          },
          A2: {
            instruction: 'Summarize what you agreed to do and thank your partner.',
            promptsA: [
              'So, I’m going to take the Bakerloo line to...',
              'I think this is the best option because...',
              'Thank you so much for fixing my pass!',
              'Have a lovely Christmas Eve!',
            ],
            promptsB: [
              'So, remember to use the side gate at...',
              'That way your parcel stays safe and...',
              'You’re very welcome—enjoy the lights!',
              'Safe travels to your next flight!',
            ],
            tip: 'Include one specific detail in your summary.',
          },
          B1: {
            instruction: 'Summarize the agreement, confirm the next step, and explain your final choice.',
            promptsA: [
              'Recap your transit choice, arrival time, and reason why it beats the bus.',
              'Thank the concierge warmly before heading to the platform.',
            ],
            promptsB: [
              'Confirm the reissued pass, remind them of the detour and early arrival, and wish them a safe flight.',
            ],
            tip: 'Keep the ending concise and natural.',
          },
          B2: {
            instruction: 'Conclude naturally, verify shared understanding, and note one remaining consideration.',
            promptsA: [
              'Wrap up with a concise recap of the contingency route, note the tight 9:30 PM Heathrow turnaround, and express genuine appreciation.',
            ],
            promptsB: [
              'Confirm all boarding details, mention a backup option if crowds swell at Oxford Circus, and deliver a warm seasonal send-off.',
            ],
            tip: 'End with warmth and clarity.',
          },
        },
      },
    ],
    plotTwists: [
      {
        id: 'lon1-tw1',
        title: 'Choir Rehearsal Roadblock',
        eventText: 'A 40-person brass & carol choir rehearsal just closed the main Regent Street pedestrian crossing for 20 minutes!',
        taskA: 'Ask for an alternative side-street walking route from the Underground exit.',
        taskB: 'Guide the traveler via Savile Row / side lanes and warn them to move briskly.',
      },
      {
        id: 'lon1-tw2',
        title: 'Single-Person VIP Pass',
        eventText: 'The reissued golden pass is stamped for 1 person, or requires checking in at the VIP desk 15 minutes earlier.',
        taskA: 'Negotiate a fast-track stamp or explain why you must not wait in the regular line with a fragile bauble.',
        taskB: 'Offer a stamped escort note on condition that the traveler leaves the station within 3 minutes.',
      },
      {
        id: 'lon1-tw3',
        title: 'Sudden London Snow Flurry',
        eventText: 'A rare Christmas Eve snow flurry makes pavements slippery outside the station!',
        taskA: 'Decide how to protect your shoes, phone, and glass bauble from slipping.',
        taskB: 'Recommend the covered arcade walkway near Piccadilly so they stay dry and safe.',
      },
    ],
    vocabByLevel: {
      A1: {
        essentialWords: ['Christmas lights', 'ticket', 'train', 'bus', 'gift', 'bag', 'time', 'street'],
        usefulExpressions: ['Can you help me?', 'Thank you!', 'On time'],
        travelPhrases: ['Where is the train?', 'Go straight', 'Turn left'],
        topicVocab: ['glass ball', 'snow', 'station'],
        challengeExpressions: ['Let’s go by train!'],
      },
      A2: {
        essentialWords: ['boarding pass', 'underground', 'crowded', 'fragile', 'schedule', 'delay', 'bakery', 'platform'],
        usefulExpressions: ['Excuse me, could you...', 'Why don’t we...', 'I’m worried about...'],
        travelPhrases: ['Take the Underground', 'Side entrance', 'Catch a flight'],
        topicVocab: ['illuminations', 'mince pie', 'parcel'],
        challengeExpressions: ['That’s a much safer plan', 'Just to be sure...'],
      },
      B1: {
        essentialWords: ['concierge', 'alternative', 'detour', 'priority', 'reissue', 'congestion', 'punctual', 'departure'],
        usefulExpressions: ['Even though...', 'Just to clarify...', 'How can we compromise?'],
        travelPhrases: ['Transfer to the Bakerloo line', 'Bypass the main crowd', 'Allow extra time'],
        topicVocab: ['ceremony', 'choir rehearsal', 'glass bauble'],
        challengeExpressions: ['Weighing the options', 'In that case, I’d rather...'],
      },
      B2: {
        essentialWords: ['bottleneck', 'contingency', 'turnaround', 'logistical', 'discrepancy', 'workable', 'eschew', 'expedite'],
        usefulExpressions: ['Provided that...', 'If I’m following you correctly...', 'Given the time crunch...'],
        travelPhrases: ['Navigate around the bottleneck', 'Tight airport turnaround', 'Side-gate access'],
        topicVocab: ['festive spectacle', 'escort pass', 'covered arcade'],
        challengeExpressions: ['Salvage the schedule', 'While I appreciate the policy...', 'A sensible buffer'],
      },
    },
    grammarMission: {
      primaryTarget: 'Polite Requests & Indirect Questions',
      secondaryTarget: 'Comparatives & Modals of Advice (should / had better)',
      explanation: 'In busy London travel situations, polite requests and indirect questions soften urgent demands and get faster help.',
      structures: [
        'Could you tell me where / when ...?',
        'Would it be possible to ...?',
        'Do you mind if I ...? / Would you recommend ...?',
      ],
      examples: [
        'Could you tell me which Underground line reaches Regent Street fastest?',
        'Would it be possible to use a quieter side entrance for this fragile parcel?',
        'You had better take the Tube because the bus is much slower tonight.',
      ],
      speakingTask: 'Use at least three polite requests or indirect questions and one comparison during your station role-play.',
    },
    followUpQuestions: [
      { id: 'lon1-q1', type: 'Personal Experience', byLevel: { A1: 'Do you like Christmas lights in your city?', A2: 'Have you ever seen big Christmas lights at night?', B1: 'What is the most memorable winter light display you have visited?', B2: 'How do public winter illuminations change the atmosphere of a major city?' } },
      { id: 'lon1-q2', type: 'Preferences', byLevel: { A1: 'Do you like the train or the bus?', A2: 'Which do you prefer in a big city: the train or the bus? Why?', B1: 'When travelling in a crowded city, do you prefer underground trains or walking?', B2: 'When balancing speed against sightseeing, which mode of city transport wins for you and why?' } },
      { id: 'lon1-q3', type: 'Reasons', byLevel: { A1: 'Why is a glass gift easy to break?', A2: 'Why is it important to arrive early on Christmas Eve?', B1: 'Why do holiday travelers often face unexpected delays?', B2: 'Why do minor administrative errors feel so stressful during peak holiday travel?' } },
      { id: 'lon1-q4', type: 'Comparisons', byLevel: { A1: 'Is London big or small?', A2: 'How is a big bus different from an underground train?', B1: 'Compare celebrating Christmas in a busy capital city versus a quiet town.', B2: 'Contrast the logistics of a classic winter city festival with an intimate local gathering.' } },
      { id: 'lon1-q5', type: 'Hypothetical', byLevel: { A1: 'What do you do if you lose your ticket?', A2: 'What would you do if your train stopped for 20 minutes?', B1: 'If you missed an important holiday ceremony by ten minutes, how would you react?', B2: 'Suppose you lost both your phone battery and paper ticket at a crowded station—what would be your recovery plan?' } },
      { id: 'lon1-q6', type: 'Opinions', byLevel: { A1: 'Are Christmas lights pretty?', A2: 'Do you think cities spend too much or just enough on lights?', B1: 'Do you think winter light festivals are worth the crowds?', B2: 'Should historic city centres close completely to traffic during holiday evenings?' } },
      { id: 'lon1-q7', type: 'Recommendations', byLevel: { A1: 'What warm drink do you like in winter?', A2: 'What tip would you give a tourist visiting London in December?', B1: 'What advice would you give someone carrying fragile gifts on public transport?', B2: 'What practical protocol would you recommend for travelers facing tight Christmas Eve connections?' } },
      { id: 'lon1-q8', type: 'Future Plans', byLevel: { A1: 'Where do you want to travel next Christmas?', A2: 'What festive place would you like to visit next winter?', B1: 'If you visited London next December, what three things would you plan to see?', B2: 'How would you design a stress-free winter city break for yourself next year?' } },
    ],
    finalChallenge: {
      title: 'Regent Street Live Route Briefing',
      objective: 'Deliver a clear spoken briefing summarizing your final London transit plan and how you protected the fragile ornament.',
      requiredVocabNote: 'Include at least 4 mission words (e.g. Underground, fragile, detour, priority).',
      requiredGrammar: 'At least 1 polite request or indirect question + 1 reason/comparison.',
      minIdeas: 3,
      suggestedTime: '45–60 seconds',
      byLevel: {
        A1: 'Say 4–5 simple sentences: where you are going, how you travel (train, not bus), what gift you carry, and what snack you want.',
        A2: 'Give a 45-second plan explaining why you chose the Underground, what happened to your pass, and when you will arrive.',
        B1: 'Deliver a 1-minute spoken briefing detailing the booking fix, your route compromise, and how you adapted to the plot twist.',
        B2: 'Present a polished 90-second logistical debrief justifying your Underground choice, buffer timing, and crowd-avoidance strategy.',
      },
    },
    teacherGuide: {
      lessonObjective: 'Practise polite service inquiries, clarifying booking errors, and negotiating urgent travel alternatives in London.',
      targetVocabulary: 'Transit, fragile items, booking discrepancies, polite requests, priority access.',
      grammarFocus: 'Polite requests (Could you tell me...?) and modals/comparatives for travel advice.',
      expectedOutcome: 'Students uncover the surname mismatch, reject the slow bus, agree on the Bakerloo Underground route, and integrate secret objectives.',
      suggestedTiming: '2m Prep · 4–6m 4-Round Roleplay · 2m Twist · 2m Final Briefing',
      commonMistakes: ['Saying "Say me" instead of "Tell me"', 'Using direct imperatives ("Give me ticket") instead of polite modals', 'Forgetting the 3rd-person -s in Present Simple at A1/A2'],
      extensionActivity: 'Role-play arriving at the Regent Street side gate and explaining the stamped escort pass to security.',
      easierAdaptation: 'Allow A1 students to point to keywords on the Vocabulary Bank and read full Round 1–4 models aloud first.',
      challengingAdaptation: 'Introduce two plot twists back-to-back and require B2 students to paraphrase every instruction.',
      assessmentFocus: 'Polite register, clarity of clarification questions, and responsiveness to the partner’s secret constraints.',
    },
  },
  {
    id: 'lon-2',
    cityId: 'london',
    title: 'The Covent Garden Secret Parcel',
    subtitle: 'A mysterious Christmas tag & two clues in the market',
    locationSetting: 'Covent Garden Piazza & Apple Market, London',
    storyBriefing:
      'Under the giant Covent Garden Christmas tree, you discover a burgundy velvet parcel tagged "For Santa’s London Helper — Open Only Together!" Two people hold different halves of the mystery.',
    communicativeGoal:
      'Describe objects and clues accurately, ask targeted follow-up questions, deduce which recipient owns the parcel, and plan a safe handover.',
    roleA: {
      characterName: 'Maya Patel',
      roleTitle: { ts: 'Student (Holiday Detective)', pair: 'Student A (Holiday Detective)' },
      appearance: { skinTone: '#D99B78', hairColor: '#1E1B18', outfitColor: '#1F7A5C', accentColor: '#FBBF24', accessory: 'beanie' },
      situation: 'You spotted the velvet parcel beneath the 60-foot Covent Garden tree right as the afternoon carolers finished singing.',
      personalGoal: 'Examine the clues on the box and verify the rightful recipient before opening or handing it over.',
      knows: [
        'The velvet box has a gold star wax seal and feels slightly heavy, with a soft chime when tilted.',
        'Ten minutes ago, you saw a helper wearing an emerald scarf hurrying past the Punch & Judy pub.',
        'A tiny handwritten note on the ribbon reads: "Handle gently—glass inside."',
      ],
      mustDiscover: [
        'What items are listed on today’s Covent Garden delivery log.',
        'Whether the green-scarf helper matches the right delivery.',
        'Where the recipient is supposed to pick up their parcel.',
      ],
      secretObjective: 'Make sure the parcel is NOT shaken or opened in the rain, and persuade your partner to leave a quick thank-you note inside.',
      possibleDifficulty: 'A curious tourist nearby claims they dropped a box of gingerbread—you must test whether that matches the clues.',
      roleVocabulary: ['velvet box', 'wax seal', 'chime', 'emerald scarf', 'clue', 'handover'],
    },
    roleB: {
      characterName: 'Arthur Higgins',
      roleTitle: { ts: 'Teacher (Market Elf Scout)', pair: 'Student B (Market Elf Scout)' },
      appearance: { skinTone: '#F7D7C4', hairColor: '#6B4C35', outfitColor: '#7E22CE', accentColor: '#38BDF8', accessory: 'scarf' },
      situation: 'You manage the holiday charity delivery clipboard for Covent Garden Market stalls.',
      personalGoal: 'Cross-check your delivery manifest with the detective’s physical clues so the right gift reaches the right charity stall.',
      knows: [
        'Today’s log lists two velvet parcels: (1) spiced gingerbread biscuits in a tin, and (2) an engraved musical snow globe.',
        'The musical snow globe was ordered by "Evelyn", who always wears an emerald-green scarf.',
        'The gingerbread tin was already signed for at 3:15 PM at the East Colonnade.',
      ],
      mustDiscover: [
        'What the box feels and sounds like when held.',
        'Any details written on the ribbon or seal.',
        'Who the detective saw near the tree earlier.',
      ],
      secretObjective: 'Confirm the recipient’s name ("Evelyn") before leaving the square, and ask your partner to help carry one extra charity ribbon roll.',
      possibleDifficulty: 'Your clipboard ink got smudged by mist, so the time of the snow globe pickup is hard to read.',
      roleVocabulary: ['manifest', 'snow globe', 'gingerbread', 'smudged', 'deduce', 'confirm'],
    },
    rounds: [
      {
        roundNumber: 1,
        title: 'Start the Conversation',
        objective: 'Draw attention to the mysterious velvet box and establish why both speakers need to cooperate.',
        byLevel: {
          A1: {
            instruction: 'Use simple models to show the box and start asking about it.',
            ukrainianHint: 'Підказка: Покажіть знайдену оксамитову коробку і скажіть, що на ній є золота зірка.',
            promptsA: [
              'Look! There is a red box under the tree.',
              'It has a gold star on top.',
              'Who is this Christmas box for?',
              'Can we check your list together?',
            ],
            promptsB: [
              'Hello! Let me see the box.',
              'I have the market delivery list here.',
              'There are two boxes today!',
              'Tell me what you see.',
            ],
            tip: 'Use pointing gestures and clear nouns.',
          },
          A2: {
            instruction: 'Introduce the discovery and start sharing first impressions.',
            promptsA: [
              'I just found a velvet parcel under...',
              'Earlier, I saw a helper wearing...',
              'Could you check if this box is on your...?',
              'The tag says we have to open it...',
            ],
            promptsB: [
              'That looks like one of our charity...',
              'I have a delivery list with two...',
              'Where exactly did you find...?',
              'Let’s compare our clues before we...',
            ],
            tip: 'Use Past Simple ("found", "saw") to describe what just happened.',
          },
          B1: {
            instruction: 'Introduce the discovery and propose a careful joint investigation.',
            promptsA: [
              'Explain where you found the parcel and why the tag looks unusual.',
              'Ask if the market scout has any record of a velvet box.',
            ],
            promptsB: [
              'Explain your role with the market delivery log.',
              'Suggest matching physical clues against the manifest before touching the seal.',
            ],
            tip: 'Keep the tone curious and collaborative.',
          },
          B2: {
            instruction: 'Open with observant clarity and establish an investigative partnership.',
            promptsA: [
              'Present the parcel without jumping to conclusions and invite the scout to cross-reference it with market records.',
            ],
            promptsB: [
              'Acknowledge the two-parcel ambiguity on your manifest and propose a systematic comparison of evidence.',
            ],
            tip: 'Set up a logical deduction workflow right away.',
          },
        },
      },
      {
        roundNumber: 2,
        title: 'Discover the Details',
        objective: 'Exchange observations about sound, weight, ribbon note, and the delivery log.',
        byLevel: {
          A1: {
            instruction: 'Describe the box and ask simple questions about the two gifts.',
            ukrainianHint: 'Підказка: Опишіть звук дзвіночка всередині і запитайте, що записано у списку.',
            promptsA: [
              'The box is heavy. Listen! Music!',
              'It says "glass inside" on the ribbon.',
              'I saw a person in a green scarf.',
              'Is it cookies or a snow globe?',
            ],
            promptsB: [
              'Box 1 is gingerbread cookies.',
              'Box 2 is a musical snow globe.',
              'Evelyn always wears a green scarf!',
              'The cookies went to the East market at 3:15.',
            ],
            tip: 'Match each clue one by one!',
          },
          A2: {
            instruction: 'Ask WH-questions and connect clues using "because" and "so".',
            promptsA: [
              'What does your delivery list say about...?',
              'When I tilted the box, I heard...',
              'Why does the ribbon say "glass inside"?',
              'Who was wearing the emerald scarf?',
            ],
            promptsB: [
              'The cookies were already signed for at...',
              'Could you tell me what sound it...?',
              'My list is smudged, so I can’t read...',
              'I think it belongs to Evelyn because...',
            ],
            tip: 'Eliminate the impossible option clearly.',
          },
          B1: {
            instruction: 'Use modals of deduction (must be, might be, can’t be) to test both possibilities.',
            promptsA: [
              'Share the sound, weight, and "glass inside" note.',
              'Rule out the gingerbread biscuits with a clear reason.',
              'Ask who Evelyn is and where her stall is located.',
            ],
            promptsB: [
              'Provide the delivery log details and explain the smudged pickup time.',
              'Connect the green scarf sighting to Evelyn.',
              'Check whether any other clues remain unclear.',
            ],
            tip: 'Say "It can’t be the cookies because..." and "It must be the snow globe because..."',
          },
          B2: {
            instruction: 'Synthesize physical evidence with written logs and account for the smudged manifest.',
            promptsA: [
              'Detail the acoustic chime, weight distribution, and ribbon warning, then interrogate any gaps in the manifest.',
            ],
            promptsB: [
              'Corroborate the physical clues with the signed-off biscuit entry, admit the smudged timestamp, and link Evelyn’s scarf.',
            ],
            tip: 'Use past modals like "The cookies must have already been delivered..."',
          },
        },
      },
      {
        roundNumber: 3,
        title: 'Negotiate & Solve the Problem',
        objective: 'Handle the false claimant / care rules and complete your secret objectives.',
        byLevel: {
          A1: {
            instruction: 'Agree on how to keep the snow globe safe and add your special idea.',
            ukrainianHint: 'Підказка: Не трясіть коробку під дощем і додайте маленьку листівку подяки.',
            promptsA: [
              'Let’s not shake the box! It is glass.',
              'Can we put a thank-you note inside?',
              'We should keep it dry from the rain.',
              'Let’s find Evelyn now!',
            ],
            promptsB: [
              'Yes! Good idea! Her name is Evelyn.',
              'Let’s write her name on the tag.',
              'Can you help me carry this ribbon roll?',
              'Let’s walk to the warm market roof!',
            ],
            tip: 'Check both secret objectives before moving to Round 4!',
          },
          A2: {
            instruction: 'Discuss how to protect the gift and help each other.',
            promptsA: [
              'We shouldn’t open it in the rain because...',
              'How about writing a short thank-you note to...?',
              'Wait—if someone asks for cookies, we can say...',
              'I’d be happy to help you if...',
            ],
            promptsB: [
              'Let’s make sure we verify her name as Evelyn first.',
              'Why don’t we step under the market roof to...?',
              'Could you also help me carry this extra...?',
              'That solves both problems nicely!',
            ],
            tip: 'Explain why each precaution matters.',
          },
          B1: {
            instruction: 'Resolve how to handle the delivery safely and complete both secret tasks.',
            promptsA: [
              'Insist on keeping the box dry and unshaken.',
              'Persuade your partner to tuck a kind thank-you note under the ribbon.',
            ],
            promptsB: [
              'Agree on verification questions to ask Evelyn before handover.',
              'Ask for help carrying the extra charity ribbon roll to her stall.',
            ],
            tip: 'Negotiate politely when agreeing on the note vs. opening the wax seal.',
          },
          B2: {
            instruction: 'Balance preservation of the wax seal with adding a thoughtful note and verifying identity.',
            promptsA: [
              'Object to breaking the wax seal outdoors, propose tucking a slip under the ribbon instead, and establish proof criteria for claimants.',
            ],
            promptsB: [
              'Require explicit name and scarf/order confirmation before handover and negotiate shared carrying duties for the charity supplies.',
            ],
            tip: 'Reach a practical, considerate compromise.',
          },
        },
      },
      {
        roundNumber: 4,
        title: 'Reach an Agreement',
        objective: 'Lock in the final handover plan and explain your deduction.',
        byLevel: {
          A1: {
            instruction: 'Confirm the owner, the gift, and the next step.',
            ukrainianHint: 'Підказка: Повторіть ім’я (Evelyn), подарунок (snow globe) і куди ви йдете.',
            promptsA: [
              'So, the box is for Evelyn!',
              'It is a musical snow globe.',
              'I will carry the box carefully.',
              'Let’s go to the charity stall!',
            ],
            promptsB: [
              'Yes, and thank you for helping with the ribbon!',
              'Let’s meet Evelyn by the covered stalls.',
              'What a great Christmas detective job!',
              'See you at the stall!',
            ],
            tip: 'Say the final conclusion clearly together.',
          },
          A2: {
            instruction: 'Summarize the mystery solution and next steps.',
            promptsA: [
              'So, we know it’s Evelyn’s snow globe because...',
              'We are going to keep it dry and add...',
              'I’m glad we checked the clues together!',
            ],
            promptsB: [
              'Once we verify her name, we’ll hand it over.',
              'Thanks for carrying the ribbon roll with me.',
              'Let’s head over before the market closes!',
            ],
            tip: 'Highlight the key clue that proved your answer.',
          },
          B1: {
            instruction: 'Summarize the evidence, handover safeguard, and next action.',
            promptsA: [
              'Give a crisp summary of why the parcel must be the musical snow globe and how you’ll deliver it safely.',
            ],
            promptsB: [
              'Confirm the verification step at the stall and thank your detective partner.',
            ],
            tip: 'Make sure both speakers contribute to the final recap.',
          },
          B2: {
            instruction: 'Deliver a watertight deductive wrap-up and confirm handover protocol.',
            promptsA: [
              'Summarize the corroborating clues cleanly, note the importance of preserving the seal, and confirm the route to Evelyn’s stall.',
            ],
            promptsB: [
              'Confirm verification safeguards, acknowledge the shared supplies, and close warmly.',
            ],
            tip: 'Include a brief note on what happens if Evelyn has already stepped away.',
          },
        },
      },
    ],
    plotTwists: [
      {
        id: 'lon2-tw1',
        title: 'Invisible-Ink Riddle Tag',
        eventText: 'Warmth from a nearby chestnut stand reveals hidden writing on the tag: "I play Silent Night when I snow indoors."',
        taskA: 'Read the riddle clue aloud and explain what object matches it.',
        taskB: 'Cross-check the song clue with your charity delivery notes.',
      },
      {
        id: 'lon2-tw2',
        title: 'The Peppermint Claim',
        eventText: 'A hurried shopper rushes up asking if anyone found a velvet box of peppermint sweets!',
        taskA: 'Politely ask them two checking questions without giving away what your box actually sounds like.',
        taskB: 'Explain why the evidence doesn’t match peppermint sweets and redirect them to Lost Property.',
      },
      {
        id: 'lon2-tw3',
        title: 'Drizzle Under the Tree',
        eventText: 'Light London winter drizzle begins falling right over the open piazza!',
        taskA: 'Protect the velvet box and handwritten tag immediately.',
        taskB: 'Suggest moving under the South Hall glass roof while keeping watch for the emerald scarf.',
      },
    ],
    vocabByLevel: {
      A1: {
        essentialWords: ['box', 'star', 'scarf', 'snow globe', 'cookies', 'glass', 'list', 'find'],
        usefulExpressions: ['Let’s check!', 'Good idea!', 'Handle with care'],
        travelPhrases: ['Under the tree', 'Over there', 'Walk inside'],
        topicVocab: ['ribbon', 'music', 'note'],
        challengeExpressions: ['It is not cookies!'],
      },
      A2: {
        essentialWords: ['velvet', 'parcel', 'clue', 'mystery', 'deliver', 'rain', 'heavy', 'verify'],
        usefulExpressions: ['I think it belongs to...', 'What did you find?', 'We shouldn’t shake it'],
        travelPhrases: ['Covered market', 'Across the square', 'Lost property'],
        topicVocab: ['gingerbread', 'charity stall', 'handwriting'],
        challengeExpressions: ['That proves it!', 'Let’s stay dry'],
      },
      B1: {
        essentialWords: ['evidence', 'deduce', 'manifest', 'smudged', 'fragile', 'confirm', 'claimant', 'misplaced'],
        usefulExpressions: ['It must be...', 'It can’t be... because...', 'Just to be safe...'],
        travelPhrases: ['Meet at the arcade', 'Check lost property', 'Hand over safely'],
        topicVocab: ['wax seal', 'engraved', 'acoustic chime'],
        challengeExpressions: ['Process of elimination', 'Without jumping to conclusions'],
      },
      B2: {
        essentialWords: ['corroborate', 'discrepancy', 'circumstantial', 'safeguard', 'ambiguity', 'preserve', 'protocol', 'imposter'],
        usefulExpressions: ['Putting both clues together...', 'Before jumping to conclusions...', 'It must have been...'],
        travelPhrases: ['Under the glass canopy', 'Charity distribution point', 'Identity check'],
        topicVocab: ['invisible ink', 'heirloom piece', 'velvet casing'],
        challengeExpressions: ['Watertight deduction', 'Without compromising the seal'],
      },
    },
    grammarMission: {
      primaryTarget: 'Modals of Deduction (must be, might be, can’t be)',
      secondaryTarget: 'Past Simple for Reporting Clues (found, saw, heard)',
      explanation: 'When solving a mystery together, modals of deduction show how certain you are based on the evidence.',
      structures: [
        'It must be ... because ...',
        'It can’t be ... since ...',
        'Someone might have dropped / left ...',
      ],
      examples: [
        'It can’t be the gingerbread cookies because they were signed for at 3:15.',
        'It must be the musical snow globe since we heard a soft chime inside.',
        'Evelyn might have left it while listening to the carolers.',
      ],
      speakingTask: 'Make at least three deductions using "must", "might", or "can’t" as you examine the clues.',
    },
    followUpQuestions: [
      { id: 'lon2-q1', type: 'Personal Experience', byLevel: { A1: 'Have you ever found a lost thing?', A2: 'Have you ever lost or found something important in a shop or street?', B1: 'Have you ever returned a lost item to someone? How did it feel?', B2: 'Tell about a time you helped resolve a mix-up or reunite someone with a lost item.' } },
      { id: 'lon2-q2', type: 'Preferences', byLevel: { A1: 'Do you like mystery stories?', A2: 'Do you enjoy mystery games and puzzles? Why?', B1: 'Do you prefer gifts that are handmade, edible, or keepsakes like snow globes?', B2: 'What makes a mystery narrative genuinely engaging rather than predictable?' } },
      { id: 'lon2-q3', type: 'Reasons', byLevel: { A1: 'Why do people put names on gifts?', A2: 'Why is a clear gift tag so helpful at Christmas?', B1: 'Why is it important to double-check clues before blaming someone or giving something away?', B2: 'Why do people feel a stronger sense of satisfaction when solving a riddle collaboratively?' } },
      { id: 'lon2-q4', type: 'Comparisons', byLevel: { A1: 'Is a snow globe better than cookies?', A2: 'Compare a gift you can eat with a gift you can keep.', B1: 'Compare indoor Christmas markets with outdoor winter piazzas.', B2: 'Contrast the charm of historic covered markets like Covent Garden with modern shopping malls.' } },
      { id: 'lon2-q5', type: 'Hypothetical', byLevel: { A1: 'What would you put inside a mystery gift box?', A2: 'If you found a wrapped gift with no name, what would you do?', B1: 'If you ran a charity market stall, how would you organize parcel pickups to avoid mix-ups?', B2: 'Suppose a stranger claimed the parcel with a convincing story—how would you verify it ethically?' } },
      { id: 'lon2-q6', type: 'Opinions', byLevel: { A1: 'Are street musicians good at Christmas?', A2: 'Do street performers make markets better at Christmas?', B1: 'Should holiday markets include live music and charity stalls alongside shops?', B2: 'How do street performances shape the cultural identity of public plazas?' } },
      { id: 'lon2-q7', type: 'Recommendations', byLevel: { A1: 'Where is a good place to keep a glass gift?', A2: 'How should someone pack a fragile gift for a flight?', B1: 'What advice would you give for keeping parcels safe in crowded holiday markets?', B2: 'What practical labeling system would you recommend for volunteer holiday couriers?' } },
      { id: 'lon2-q8', type: 'Past Experiences', byLevel: { A1: 'What gift did you get last Christmas?', A2: 'What was the most surprising gift you received in the past?', B1: 'Describe a gift from your past that had a fun story behind it.', B2: 'Recall a childhood holiday memory involving anticipation or surprise.' } },
    ],
    finalChallenge: {
      title: 'Covent Garden Mystery Case Report',
      objective: 'Summarize who the parcel belongs to, the three clues that proved it, and your safe delivery plan.',
      requiredVocabNote: 'Use at least 4 investigation words (e.g. velvet, chime, manifest, confirm).',
      requiredGrammar: 'Use at least 2 modals of deduction (must be / can’t be) + Past Simple.',
      minIdeas: 3,
      suggestedTime: '45–60 seconds',
      byLevel: {
        A1: 'Explain in 4–5 clear sentences: what you found, what sound it made, who it is for (Evelyn), and how you carry it.',
        A2: 'Present a 45-second report explaining the two items on the list, the green scarf clue, and why it belongs to Evelyn.',
        B1: 'Deliver a 1-minute case summary contrasting the false claim with the verified evidence and your delivery precautions.',
        B2: 'Present a crisp detective briefing detailing corroborating clues, identity safeguards, and charity coordination.',
      },
    },
    teacherGuide: {
      lessonObjective: 'Use deductive reasoning and clarifying questions to solve an information-gap mystery in Covent Garden.',
      targetVocabulary: 'Mystery & investigation nouns, fragile handling, market geography.',
      grammarFocus: 'Modals of deduction (must/might/can’t) and Past Simple evidence reporting.',
      expectedOutcome: 'Students eliminate the gingerbread tin, identify the snow globe for Evelyn, and arrange safe dry handover.',
      suggestedTiming: '2m Role Prep · 5m 4-Round Investigation · 2m Twist · 2m Case Report',
      commonMistakes: ['Saying "It must to be"', 'Confusing "can’t be" (logical impossibility) with "mustn’t be"', 'Revealing the secret objective too bluntly before Round 3'],
      extensionActivity: 'Have Student A write and read aloud the 2-sentence thank-you note tucked under Evelyn’s ribbon.',
      easierAdaptation: 'Highlight the two items (cookies vs. snow globe) visually on the board for A1 learners.',
      challengingAdaptation: 'Require B2 learners to use past modals (must have / couldn’t have) when debating the Peppermint Claim twist.',
      assessmentFocus: 'Logical link between clues, active listening, and accurate modal structures.',
    },
  },
  {
    id: 'lon-3',
    cityId: 'london',
    title: 'A British Christmas Feast Plan',
    subtitle: 'Planning a cozy Christmas dinner with mixed dietary needs',
    locationSetting: 'Cozy Notting Hill Flat Kitchen, London',
    storyBriefing:
      'You are hosting an evening Christmas dinner in a London flat for international holiday travelers. Everyone wants authentic British festive flavors, warm hospitality, and zero kitchen chaos.',
    communicativeGoal:
      'Discuss food preferences and allergies, solve a bakery shortage, negotiate a realistic 3-dish menu within budget and time, and pitch the final feast.',
    roleA: {
      characterName: 'Liam Gallagher-Shaw',
      roleTitle: { ts: 'Student (Festive Flat Host)', pair: 'Student A (Festive Flat Host)' },
      appearance: { skinTone: '#F9DEC9', hairColor: '#C25E28', outfitColor: '#059669', accentColor: '#F43F5E', accessory: 'apron' },
      situation: 'Your London flat has fairy lights up and guests arriving in two hours, so the kitchen schedule is super tight.',
      personalGoal: 'Prepare a warm, impressive 3-course British Christmas feast within your £45 grocery budget and 90-minute oven limit.',
      knows: [
        'You already have roasted potatoes, Brussels sprouts, cranberry sauce, and fairy lights ready.',
        'You have £45 cash left for the main dish, dessert, and warm drinks.',
        'Your small London oven only fits two trays at once.',
      ],
      mustDiscover: [
        'Any guest food allergies or vegetarian requirements.',
        'Which traditional drinks or desserts guests actually want.',
        'Whether the local bakery still has Christmas pudding.',
      ],
      secretObjective: 'Keep cooking to a maximum of 3 dishes so you aren’t exhausted, and include one fun British Christmas cracker game before dessert.',
      possibleDifficulty: 'You really want a classic festive centerpiece, even if guests have mixed diets.',
      roleVocabulary: ['roast potatoes', 'budget', 'oven space', 'vegetarian', 'centerpiece', 'crackers'],
    },
    roleB: {
      characterName: 'Sophie Sterling',
      roleTitle: { ts: 'Teacher (Guest Coordinator)', pair: 'Student B (Guest Coordinator)' },
      appearance: { skinTone: '#F1C2A0', hairColor: '#2E221D', outfitColor: '#E11D48', accentColor: '#FBBF24', accessory: 'scarf' },
      situation: 'You just polled the four international guests arriving tonight and stopped by the Notting Hill bakery on your way to the flat.',
      personalGoal: 'Ensure every guest feels welcome, safe from allergies, and treated to memorable British Christmas traditions.',
      knows: [
        'One guest is strictly vegetarian, and another guest has a severe nut allergy.',
        'Everyone is excited about mince pies, hot spiced apple juice, and pulling Christmas crackers.',
        'The corner bakery just sold out of traditional Christmas pudding.',
      ],
      mustDiscover: [
        'How much money and oven space are left in the flat.',
        'What ingredients are already prepped in the kitchen.',
        'How much time remains before guests ring the doorbell.',
      ],
      secretObjective: 'Make sure the dessert is 100% nut-free AND convince the host to serve warm spiced apple juice when guests step in from the cold.',
      possibleDifficulty: 'You must break the news gently that Christmas pudding is sold out.',
      roleVocabulary: ['nut allergy', 'mince pies', 'spiced apple juice', 'sold out', 'accommodate', 'portion'],
    },
    rounds: [
      {
        roundNumber: 1,
        title: 'Start the Conversation',
        objective: 'Check kitchen readiness, greet your co-host, and outline the dinner goal.',
        byLevel: {
          A1: {
            instruction: 'Use simple sentences to say what food you have and ask about guests.',
            ukrainianHint: 'Підказка: Скажіть, що у вас вже є картопля та соус, і запитайте, що люблять гості.',
            promptsA: [
              'Welcome to my London flat!',
              'I have potatoes and cranberry sauce.',
              'We have £45 for Christmas dinner.',
              'What do our guests like to eat?',
            ],
            promptsB: [
              'Hello! Your flat looks very pretty!',
              'Four guests are coming at seven.',
              'Let’s check what they can eat.',
              'I have some news from the bakery.',
            ],
            tip: 'Use warm welcoming phrases!',
          },
          A2: {
            instruction: 'Introduce kitchen limits and ask about guest preferences.',
            promptsA: [
              'We only have two hours before...',
              'I already bought potatoes and sprouts, so...',
              'Could you tell me what the guests...?',
              'How much should we spend on...?',
            ],
            promptsB: [
              'I’m so glad the lights are ready!',
              'I just spoke to our guests, and...',
              'We need to be careful because one guest...',
              'Also, I stopped at the bakery and...',
            ],
            tip: 'Keep the tone friendly and organized.',
          },
          B1: {
            instruction: 'Share inventory, time/budget limits, and ask about guest needs.',
            promptsA: [
              'Outline what is already prepared, your £45 limit, and small oven capacity.',
              'Ask for the latest update on guest preferences.',
            ],
            promptsB: [
              'Report on guest enthusiasm for British traditions.',
              'Introduce the dietary constraints and bakery update smoothly.',
            ],
            tip: 'Listen closely so you don’t miss the allergy detail.',
          },
          B2: {
            instruction: 'Set a collaborative hosting tone and establish kitchen and dietary parameters early.',
            promptsA: [
              'Brief your co-host efficiently on existing prep, oven bottlenecks, and the £45 ceiling.',
            ],
            promptsB: [
              'Deliver a concise guest dossier covering dietary restrictions, cultural expectations, and the bakery hiccup.',
            ],
            tip: 'Frame constraints constructively rather than stressing.',
          },
        },
      },
      {
        roundNumber: 2,
        title: 'Discover the Details',
        objective: 'Uncover the vegetarian need, nut allergy, and sold-out Christmas pudding.',
        byLevel: {
          A1: {
            instruction: 'Ask simple questions about allergies, vegetarian food, and dessert.',
            ukrainianHint: 'Підказка: Уточніть, що один гість не їсть м’яса чи горіхів, а пудингу вже немає.',
            promptsA: [
              'Can everyone eat meat?',
              'Are there any food allergies?',
              'Did you buy Christmas pudding?',
              'What hot drink can we make?',
            ],
            promptsB: [
              'One guest does not eat meat!',
              'One guest cannot eat nuts. Very important!',
              'Sorry, no Christmas pudding in the shop!',
              'Everyone loves mince pies and hot apple juice.',
            ],
            tip: 'Repeat the allergy word carefully so everyone remembers!',
          },
          A2: {
            instruction: 'Ask clarifying questions and explore backup ideas.',
            promptsA: [
              'Wait—no nuts and one vegetarian? What can we...?',
              'What happened to the Christmas pudding?',
              'Do mince pies have nuts inside?',
              'What else do the guests want to do?',
            ],
            promptsB: [
              'The bakery sold out ten minutes ago!',
              'We need to check the label for nuts.',
              'Hot spiced apple juice is easy and warm.',
              'They also want to pull Christmas crackers!',
            ],
            tip: 'Check ingredients carefully!',
          },
          B1: {
            instruction: 'Ask three follow-up questions about dietary safety, cost, and British traditions.',
            promptsA: [
              'Clarify whether a single vegetarian main could work for everyone or if two small mains fit the oven.',
              'Check the cost and nut-free status of mince pies.',
            ],
            promptsB: [
              'Clarify the severity of the nut allergy.',
              'Explain what guests love most about British Christmas traditions.',
            ],
            tip: 'Use "Just to make sure everyone is safe..."',
          },
          B2: {
            instruction: 'Probe allergen cross-contamination, oven timing, and guest expectations.',
            promptsA: [
              'Question whether nut-free mince pies and a shared vegetarian centrepiece satisfy traditionalists without overloading the two-tray oven.',
            ],
            promptsB: [
              'Clarify allergen severity, compare bakery alternatives, and gauge the host’s openness to a warm welcome drink.',
            ],
            tip: 'Treat allergy safety as non-negotiable while keeping the mood joyful.',
          },
        },
      },
      {
        roundNumber: 3,
        title: 'Negotiate & Solve the Problem',
        objective: 'Agree on a 3-dish nut-free menu under £45 and work in your secret goals.',
        byLevel: {
          A1: {
            instruction: 'Choose 3 simple dishes and agree on the cracker game and warm drink.',
            ukrainianHint: 'Підказка: Оберіть максимум 3 страви, теплий яблучний сік і гру з хлопавками.',
            promptsA: [
              'Let’s cook only three dishes!',
              'We can have roast potatoes, veg pie, and fruit tart.',
              'Let’s play a Christmas cracker game before dessert!',
              'Is that under £45?',
            ],
            promptsB: [
              'Yes! Check that the fruit tart has NO nuts!',
              'Let’s serve hot spiced apple juice when they arrive.',
              'Three dishes is smart and easy.',
              'We still have money left!',
            ],
            tip: 'Count the dishes: 1, 2, 3—no more!',
          },
          A2: {
            instruction: 'Suggest compromises and confirm both secret objectives.',
            promptsA: [
              'Why don’t we keep it to three dishes so we aren’t...?',
              'I think we should play a cracker joke game before...',
              'How about a nut-free vegetable Wellington for...?',
              'That fits our £45 budget nicely!',
            ],
            promptsB: [
              'I prefer serving warm spiced apple juice at the door because...',
              'As long as dessert is 100% nut-free, mince pies or tart work!',
              'We could check the ingredients label together.',
              'Your 3-dish idea saves so much oven space!',
            ],
            tip: 'Use "I prefer... because..." and "How about...?"',
          },
          B1: {
            instruction: 'Negotiate dish count, nut-free dessert swap, welcome drink, and cracker activity.',
            promptsA: [
              'Object politely to cooking five separate dishes.',
              'Propose one shared vegetarian centerpiece plus potatoes/sprouts, and schedule a cracker game.',
            ],
            promptsB: [
              'Insist on a verified nut-free dessert alternative.',
              'Pitch warm spiced apple juice as the welcome ritual.',
            ],
            tip: 'Reach a clear compromise that satisfies all guests.',
          },
          B2: {
            instruction: 'Pivot creatively from the missing pudding, protect kitchen bandwidth, and align hosting rituals.',
            promptsA: [
              'Push back on multi-entree complexity, champion a crowd-pleasing nut-free vegetarian centerpiece, and anchor the pacing with a cracker round.',
            ],
            promptsB: [
              'Evaluate substitute desserts for allergen safety and festive appeal, and negotiate an inviting spiced-cider welcome.',
            ],
            tip: 'Justify why less kitchen stress creates better hospitality.',
          },
        },
      },
      {
        roundNumber: 4,
        title: 'Reach an Agreement',
        objective: 'Finalize the 3-course menu, budget split, and arrival plan.',
        byLevel: {
          A1: {
            instruction: 'Read your final 3-item menu together.',
            ukrainianHint: 'Підказка: Назвіть фінальне меню з 3 пунктів і побажайте веселого Різдва.',
            promptsA: [
              'So, our menu is: 1. Welcome hot apple juice.',
              '2. Roast potatoes and vegetarian pie.',
              '3. Nut-free dessert after crackers!',
              'Let’s start cooking!',
            ],
            promptsB: [
              'Every guest will be safe and happy!',
              'I will go buy the nut-free dessert and juice.',
              'Thank you, Chef!',
              'Merry Christmas!',
            ],
            tip: 'Keep your final list clear and joyful.',
          },
          A2: {
            instruction: 'Confirm the menu, who buys what, and why guests will love it.',
            promptsA: [
              'So, we are going to serve three dishes...',
              'I’ll put the potatoes in the oven while you...',
              'Thank you for checking the allergies!',
            ],
            promptsB: [
              'I think this is the best menu because everyone can eat...',
              'I’ll grab the spiced juice and nut-free treats now.',
              'See you in twenty minutes!',
            ],
            tip: 'Make sure both tasks (cooking + shopping) are clear.',
          },
          B1: {
            instruction: 'Summarize the finalized menu, budget, and hosting timeline.',
            promptsA: [
              'Recap the 3-dish menu, oven schedule, and pre-dessert cracker game.',
            ],
            promptsB: [
              'Confirm the nut-free shopping run, welcome drink, and arrival readiness.',
            ],
            tip: 'Check that nothing exceeds £45 or the 2-hour window.',
          },
          B2: {
            instruction: 'Close with a cohesive hospitality plan and backup reassurance.',
            promptsA: [
              'Summarize the finalized menu, cost discipline, and timeline before guests arrive.',
            ],
            promptsB: [
              'Confirm allergen labeling checks and express confidence in the warm British reception.',
            ],
            tip: 'Mention one final check (reading the bakery label twice!).',
          },
        },
      },
    ],
    plotTwists: [
      {
        id: 'lon3-tw1',
        title: 'Early Arrival Doorbell',
        eventText: 'Two guests text that their London bus was early—they’ll ring the doorbell in 15 minutes instead of 45!',
        taskA: 'Pick one quick appetizer or warm welcome activity while the oven finishes.',
        taskB: 'Serve the warm spiced apple juice and crackers immediately to buy kitchen time.',
      },
      {
        id: 'lon3-tw2',
        title: 'The Mystery Nut Trace',
        eventText: 'The bakery’s mince pies say "May contain traces of almonds" on the small print!',
        taskA: 'Find a quick nut-free fruit or shortbread swap in your kitchen or nearby grocer.',
        taskB: 'Reject the unsafe pies immediately and suggest a verified nut-free dessert.',
      },
      {
        id: 'lon3-tw3',
        title: 'Power-Saving Oven Rule',
        eventText: 'Your flatmate texts that running the kettle and oven grill at the exact same time trips the fuse!',
        taskA: 'Adjust the timing so drinks heat on the stove before the final oven roast.',
        taskB: 'Coordinate when to heat the spiced apple juice safely.',
      },
    ],
    vocabByLevel: {
      A1: {
        essentialWords: ['dinner', 'potatoes', 'cake', 'juice', 'apple', 'nuts', 'meat', 'happy'],
        usefulExpressions: ['I like...', 'No nuts, please!', 'Let’s cook!'],
        travelPhrases: ['Corner shop', 'Welcome home', 'At seven o’clock'],
        topicVocab: ['Christmas crackers', 'oven', 'menu'],
        challengeExpressions: ['Only three dishes!'],
      },
      A2: {
        essentialWords: ['vegetarian', 'allergy', 'dessert', 'spiced', 'sold out', 'budget', 'traditional', 'label'],
        usefulExpressions: ['Would you like...?', 'I’d prefer... because...', 'Check the label'],
        travelPhrases: ['International guests', 'On the way', 'Warm welcome'],
        topicVocab: ['roast potatoes', 'mince pies', 'cranberry sauce'],
        challengeExpressions: ['Safe for everyone', 'Saves oven space'],
      },
      B1: {
        essentialWords: ['accommodate', 'centerpiece', 'portion', 'nut-free', 'bandwidth', 'substitute', 'co-host', 'appetizer'],
        usefulExpressions: ['I recommend... because...', 'As long as...', 'That’s a fair compromise'],
        travelPhrases: ['Step in from the cold', 'Corner grocer', 'Hosting etiquette'],
        topicVocab: ['Christmas pudding', 'Brussels sprouts', 'cracker joke'],
        challengeExpressions: ['Without overloading the oven', 'Keep it inclusive'],
      },
      B2: {
        essentialWords: ['culinary', 'allergen', 'cross-contamination', 'crowd-pleaser', 'hospitality', 'pivoting', 'inclusive', 'indulgent'],
        usefulExpressions: ['Rather than scrapping...', 'Non-negotiable safety', 'Bridge the gap'],
        travelPhrases: ['Notting Hill flat', 'Cultural exchange', 'Warm reception'],
        topicVocab: ['vegetarian Wellington', 'spiced cider', 'festive ritual'],
        challengeExpressions: ['Streamline the prep', 'A thoughtful welcome ritual'],
      },
    },
    grammarMission: {
      primaryTarget: 'Suggestions, Offers & Preferences (Would you like...?, How about...?, I’d rather...)',
      secondaryTarget: 'Countable/Uncountable & Quantifiers (too much, enough, any, some)',
      explanation: 'Hosts use polite offers and preference structures to make guests comfortable while balancing practical kitchen limits.',
      structures: [
        'How about serving ... instead of ...?',
        'I’d rather keep ... because we don’t have enough ...',
        'Make sure there aren’t any ... in ...',
      ],
      examples: [
        'How about serving a warm berry crumble instead of Christmas pudding?',
        'I’d rather cook three dishes because we don’t have enough oven space.',
        'Please check that there aren’t any nuts in the pastry.',
      ],
      speakingTask: 'Use at least two different suggestion forms and two quantifiers (enough, any, some, too much) while finalizing the menu.',
    },
    followUpQuestions: [
      { id: 'lon3-q1', type: 'Personal Experience', byLevel: { A1: 'What is your favorite Christmas food?', A2: 'What special food does your family eat at winter holidays?', B1: 'Describe a memorable holiday meal you shared with family or friends.', B2: 'What makes a holiday dinner feel genuinely warm rather than overly formal?' } },
      { id: 'lon3-q2', type: 'Preferences', byLevel: { A1: 'Do you like sweet food or salty food?', A2: 'Do you prefer cooking at home or eating in a restaurant at Christmas?', B1: 'Would you rather host a cozy dinner for four friends or attend a huge party?', B2: 'When hosting international guests, do you prefer showcasing local classics or blending cuisines?' } },
      { id: 'lon3-q3', type: 'Reasons', byLevel: { A1: 'Why must we ask about allergies?', A2: 'Why is it important to ask guests about food allergies before cooking?', B1: 'Why can cooking too many dishes actually make a dinner party less enjoyable?', B2: 'Why do shared rituals like Christmas crackers matter as much as the food itself?' } },
      { id: 'lon3-q4', type: 'Comparisons', byLevel: { A1: 'Is hot juice better than cold soda in winter?', A2: 'Compare British Christmas pudding with your favorite holiday dessert.', B1: 'Compare preparing a big holiday meal in a tiny flat kitchen versus a large family kitchen.', B2: 'Contrast traditional festive menus with modern plant-based holiday cooking.' } },
      { id: 'lon3-q5', type: 'Hypothetical', byLevel: { A1: 'What do you cook if the shop has no cake?', A2: 'What would you serve if a guest arrived hungry 30 minutes early?', B1: 'If your main dessert burned ten minutes before serving, what backup would you create?', B2: 'Suppose four guests had four completely different diets—how would you design one unified menu?' } },
      { id: 'lon3-q6', type: 'Opinions', byLevel: { A1: 'Is £45 enough for a nice dinner?', A2: 'Do you think holiday dinners need to be expensive to be special?', B1: 'Do people put too much pressure on perfection during holiday hosting?', B2: 'How has food allergy awareness reshaped modern hospitality?' } },
      { id: 'lon3-q7', type: 'Recommendations', byLevel: { A1: 'What easy food is good for guests?', A2: 'What simple drink or snack do you recommend for cold winter guests?', B1: 'What three tips would you give someone hosting Christmas dinner for the first time?', B2: 'What strategies help a host stay calm and present when kitchen plans go wrong?' } },
      { id: 'lon3-q8', type: 'Future Plans', byLevel: { A1: 'What will you eat this winter?', A2: 'Is there a new holiday dish you want to learn to cook next year?', B1: 'If you hosted an international Christmas dinner next winter, what dish from your country would you include?', B2: 'How would you curate a multi-cultural winter feast if friends from five countries visited?' } },
    ],
    finalChallenge: {
      title: 'London Christmas Dinner Menu Pitch',
      objective: 'Present your complete 3-course nut-free British Christmas menu and explain why every guest will feel welcome.',
      requiredVocabNote: 'Use at least 5 food/hosting words (e.g. vegetarian, nut-free, spiced apple juice, crackers).',
      requiredGrammar: 'Use at least 2 quantifiers (enough / some / any) and 1 preference structure.',
      minIdeas: 3,
      suggestedTime: '60 seconds',
      byLevel: {
        A1: 'Present your menu in 5 clear sentences: drink, main food, dessert, and one fun game.',
        A2: 'Pitch your 3-dish dinner in 45 seconds, mentioning the vegetarian dish, nut-free dessert, and budget.',
        B1: 'Present your full hosting plan, explaining how you handled the bakery shortage and dietary restrictions.',
        B2: 'Deliver a polished 90-second menu pitch balancing British tradition, allergen safety, budget, and timing.',
      },
    },
    teacherGuide: {
      lessonObjective: 'Negotiate menu compromises around budget, time, and dietary restrictions in a realistic hosting scenario.',
      targetVocabulary: 'British Christmas dishes, allergens, kitchen logistics, hosting offers.',
      grammarFocus: 'Polite offers/preferences and quantifiers (enough, too much, any, some).',
      expectedOutcome: 'Students trim the menu to 3 manageable dishes, ensure nut-free vegetarian options, and include warm juice + crackers.',
      suggestedTiming: '2m Role Prep · 5m 4-Round Roleplay · 2m Twist · 2m Menu Pitch',
      commonMistakes: ['Overusing "must" with guests', 'Saying "some" in negative allergy checks ("There aren’t some nuts")', 'Forgetting the £45 limit'],
      extensionActivity: 'Write a 3-item shopping list with estimated prices under £45.',
      easierAdaptation: 'Provide A1 learners with 3 visual dish cards to pick from.',
      challengingAdaptation: 'Combine the "Early Arrival" and "Trace of Almonds" twists simultaneously at B2.',
      assessmentFocus: 'Natural negotiation, accurate quantifiers, and genuine responsiveness to dietary needs.',
    },
  },

  /* ===================== PARIS (3 MISSIONS) ===================== */
  {
    id: 'par-1',
    cityId: 'paris',
    title: 'The Missing Reservation',
    subtitle: 'A VIP Christmas Eve patisserie & lights dinner booking gone missing',
    locationSetting: 'Boutique Patisserie & Salon de Thé off the Champs-Élysées, Paris',
    storyBriefing:
      'You planned a magical Christmas Eve stop at a famous Parisian patisserie near the sparkling Champs-Élysées lights, only to discover the host cannot find your surname on the holiday reservation list.',
    communicativeGoal:
      'Explain your booking details politely, uncover why the reservation is missing, evaluate counter vs. takeaway picnic options, and reach an agreement before the Christmas rush.',
    roleA: {
      characterName: 'Camille Laurent',
      roleTitle: { ts: 'Student (Parisian Traveler)', pair: 'Student A (Parisian Traveler)' },
      appearance: { skinTone: '#F6D5BE', hairColor: '#3B2820', outfitColor: '#E11D48', accentColor: '#FBBF24', accessory: 'beret' },
      situation: 'You arrived on a chilly Christmas Eve specifically to taste a classic Bûche de Noël before strolling under the Champs-Élysées illuminations.',
      personalGoal: 'Get seated quickly OR secure a warm holiday box so you still catch the 6:30 PM lights walk.',
      knows: [
        'You booked online two weeks ago for 5:30 PM under a festive nickname ("Noël-Camille") or maybe clicked tomorrow’s date.',
        'You really want a chocolate-hazelnut or pistachio Bûche de Noël slice.',
        'Your partner is waiting right outside looking at the illuminated shop windows.',
      ],
      mustDiscover: [
        'Why your name isn’t under "Laurent" for 5:30 PM tonight.',
        'Whether any indoor seat or heated terrace spot is free.',
        'If the patisserie still has Bûche de Noël slices left.',
      ],
      secretObjective: 'Ask politely if hot spiced chocolate can go in travel cups for the lights walk AND request a tiny birthday-celebration candle or handwritten card as a surprise for your partner.',
      possibleDifficulty: 'The patisserie looks completely full, window seats are taken, and only one Bûche de Noël remains in the glass case.',
      roleVocabulary: ['reservation', 'Bûche de Noël', 'celebration', 'illuminations', 'takeaway', 'window'],
    },
    roleB: {
      characterName: 'Henri Moreau',
      roleTitle: { ts: 'Teacher (Patisserie Host)', pair: 'Student B (Patisserie Host)' },
      appearance: { skinTone: '#F4CEB2', hairColor: '#242428', outfitColor: '#1E293B', accentColor: '#F43F5E', accessory: 'apron' },
      situation: 'You manage the front desk of a popular family patisserie on Christmas Eve—tables are packed and deliveries are flying out the door.',
      personalGoal: 'Keep hospitality warm and graceful while solving the missing reservation without upsetting seated guests.',
      knows: [
        'There is a booking at 5:30 PM for "Noël" with no last name, AND a two-seat window counter spot opening in 10 minutes.',
        'Only one mini Bûche de Noël box is left unreserved in the chilled case.',
        'A street violinist is playing outside in the heated courtyard.',
      ],
      mustDiscover: [
        'What name, email, or nickname the booking was actually saved under.',
        'Whether the traveler prefers staying indoors for 20 minutes or taking a boxed treat.',
        'When the traveler needs to leave for the lights walk.',
      ],
      secretObjective: 'Reserve that last Bûche de Noël box for this polite traveler—but only if they decide within two minutes before another walk-in orders it!',
      possibleDifficulty: 'Two walk-in shoppers are eyeing the last cake in the display case right behind the traveler.',
      roleVocabulary: ['salon de thé', 'booked solid', 'courtyard', 'counter', 'set aside', 'pastry box'],
    },
    rounds: [
      {
        roundNumber: 1,
        title: 'Start the Conversation',
        objective: 'Greet in warm Parisian style, explain your booking, and react when the name isn’t found.',
        byLevel: {
          A1: {
            instruction: 'Use simple models to greet the host and share your reservation time.',
            ukrainianHint: 'Підказка: Привітайтеся ("Bonjour!") і скажіть, на котру годину у вас столик.',
            promptsA: [
              'Bonjour! I have a table at 5:30.',
              'My name is Camille Laurent.',
              'Is my name on the list?',
              'Oh no! I booked online!',
            ],
            promptsB: [
              'Bonjour! Welcome to our patisserie!',
              'Let me check the list for 5:30.',
              'I am sorry, I don’t see "Laurent".',
              'What name did you write online?',
            ],
            tip: 'Use "Bonjour!" to set a genuine Paris mood!',
          },
          A2: {
            instruction: 'Use sentence starters to report the booking and start checking clues.',
            promptsA: [
              'Good evening! I booked a table for 5:30, but...',
              'Could you check under another...?',
              'We really want to try the Bûche de Noël before...',
              'Let me show you my phone...',
            ],
            promptsB: [
              'Welcome! I’m checking our Christmas Eve list, and...',
              'I don’t see Laurent, though there is a...',
              'Did you book for tonight or...?',
              'How long do you have before your lights walk?',
            ],
            tip: 'Mention your 6:30 PM lights walk early.',
          },
          B1: {
            instruction: 'Explain the booking discrepancy politely and inquire about possible errors.',
            promptsA: [
              'Greet the host warmly and give your booking time.',
              'React politely to the missing name and offer to check your confirmation details.',
            ],
            promptsB: [
              'Apologize gracefully and mention the strange "Noël" entry at 5:30.',
              'Ask about their time window and whether they must sit at a table.',
            ],
            tip: 'Use indirect questions like "Could you check if it was saved under...?"',
          },
          B2: {
            instruction: 'Maintain warm Parisian etiquette while diagnosing the booking glitch quickly.',
            promptsA: [
              'Raise the missing booking tactfully, anticipate peak-season glitches, and clarify your Champs-Élysées schedule.',
            ],
            promptsB: [
              'Handle the front-desk rush gracefully, spot the ambiguous "Noël" entry, and gauge seating vs. takeaway flexibility.',
            ],
            tip: 'Keep the interaction smooth even with other customers waiting.',
          },
        },
      },
      {
        roundNumber: 2,
        title: 'Discover the Details',
        objective: 'Identify the nickname glitch, check cake availability, and compare indoor vs. outdoor options.',
        byLevel: {
          A1: {
            instruction: 'Ask what cake is left and where you can sit.',
            ukrainianHint: 'Підказка: Запитайте, чи є ще торт «Поліно» (Bûche de Noël) і чи є вільні місця.',
            promptsA: [
              'Oh! "Noël-Camille" is my nickname!',
              'Do you have Bûche de Noël left?',
              'Can we sit near the window?',
              'Is there a courtyard outside?',
            ],
            promptsB: [
              'Aha! Here it is: "Noël" at 5:30!',
              'Only one Bûche de Noël is left!',
              'Two seats at the window open in ten minutes.',
              'Or you can take a pretty holiday box!',
            ],
            tip: 'React happily when you find the nickname!',
          },
          A2: {
            instruction: 'Compare waiting 10 minutes vs. taking a festive box.',
            promptsA: [
              'Could you tell me what’s left in the...?',
              'If we wait ten minutes, will we still make...?',
              'Is the courtyard warm with...?',
              'What happens if another customer buys...?',
            ],
            promptsB: [
              'There’s only one mini cake left, so we need to...',
              'Wait—two shoppers behind you are looking at...',
              'Our window counter opens at 5:40, or...',
              'A violinist is playing in the courtyard!',
            ],
            tip: 'Notice the urgency about the last cake!',
          },
          B1: {
            instruction: 'Ask three targeted questions and clarify the reservation vs. cake stock.',
            promptsA: [
              'Confirm the "Noël" booking match.',
              'Ask about seating wait time, courtyard warmth, and takeaway packaging.',
            ],
            promptsB: [
              'Explain the competition for the last Bûche de Noël.',
              'Compare the 10-minute window counter wait against a boxed courtyard picnic.',
            ],
            tip: 'Ask "How fast do I need to decide about that last cake?"',
          },
          B2: {
            instruction: 'Clarify booking ownership, weigh seating trade-offs, and spot time pressure on the last pastry.',
            promptsA: [
              'Verify the nickname match, probe wait times vs. Champs-Élysées walk timing, and inquire about courtyard ambience.',
            ],
            promptsB: [
              'Explain the walk-in pressure on the final Bûche de Noël and lay out both seating and takeaway scenarios clearly.',
            ],
            tip: 'Show awareness of the busy Paris Christmas Eve atmosphere.',
          },
        },
      },
      {
        roundNumber: 3,
        title: 'Negotiate & Solve the Problem',
        objective: 'Reserve the last cake in time and request travel-friendly drinks.',
        byLevel: {
          A1: {
            instruction: 'Make a fast decision and ask for travel cups for hot chocolate.',
            ukrainianHint: 'Підказка: Попросіть відкласти останній торт і запитайте про гарячий шоколад із собою.',
            promptsA: [
              'Please save that last Bûche de Noël for me!',
              'Let’s take the holiday box outside!',
              'Can we have hot chocolate in travel cups?',
              'We can listen to the violin in the courtyard!',
            ],
            promptsB: [
              'Done! I put your name on the last cake!',
              'Yes, we have festive travel cups!',
              'Do you want a spoon and napkins in the box?',
              'Enjoy the courtyard music!',
            ],
            tip: 'Decide quickly before another customer takes the cake!',
          },
          A2: {
            instruction: 'Negotiate your preferred option and include your secret objectives.',
            promptsA: [
              'I think we should grab the last cake right now before...',
              'How about taking a box and two hot chocolates in...?',
              'That way we can hear the violinist and still...',
            ],
            promptsB: [
              'I’ll set the Bûche de Noël aside for you right away if...',
              'Would you prefer eating at the counter or...?',
              'Yes, our travel cups keep drinks warm for...',
            ],
            tip: 'Explain why your choice works best for the 6:30 lights walk.',
          },
          B1: {
            instruction: 'Make a fast, well-reasoned choice and ask for travel cups politely.',
            promptsA: [
              'Claim the last cake immediately before the walk-ins grab it.',
              'Propose either the 10-minute counter OR takeaway box + hot spiced chocolate in travel cups.',
            ],
            promptsB: [
              'Lock in the cake once they commit quickly.',
              'Offer complimentary napkins/ribbons or courtyard heaters depending on their choice.',
            ],
            tip: 'Respond directly to the urgency!',
          },
          B2: {
            instruction: 'Decide decisively under pressure, negotiate custom takeaway touches, and justify your trade-off.',
            promptsA: [
              'Secure the remaining cake instantly, weigh the charm of the window counter against the brisk walk schedule, and request insulated cups for spiced chocolate.',
            ],
            promptsB: [
              'Hold the cake the moment they commit, accommodate the travel-cup request graciously, and suggest the best courtyard corner.',
            ],
            tip: 'Keep the tone gracious and unhurried in manner, even while acting fast.',
          },
        },
      },
      {
        roundNumber: 4,
        title: 'Reach an Agreement',
        objective: 'Confirm the final order, pickup/seating plan, and Paris seasonal wishes.',
        byLevel: {
          A1: {
            instruction: 'Confirm your cake and drink and say Joyeux Noël!',
            ukrainianHint: 'Підказка: Подякуйте господарю, заберіть коробку і скажіть «Joyeux Noël!».',
            promptsA: [
              'So, one Bûche de Noël box and two hot chocolates!',
              'Thank you very much for saving the cake!',
              'Joyeux Noël!',
            ],
            promptsB: [
              'Here is your festive box and warm cups!',
              'Enjoy the Champs-Élysées Christmas lights!',
              'Joyeux Noël!',
            ],
            tip: 'Smile and wrap up naturally.',
          },
          A2: {
            instruction: 'Recap your plan and wish each other a wonderful evening.',
            promptsA: [
              'So, we are taking the pastry box to the courtyard and then...',
              'Thank you so much for saving the last cake for us!',
            ],
            promptsB: [
              'Everything is packed nicely for your walk.',
              'Have a magical Christmas Eve in Paris!',
            ],
            tip: 'Confirm the exact items in your box.',
          },
          B1: {
            instruction: 'Summarize what was solved, confirm the order, and close warmly.',
            promptsA: [
              'Recap how you fixed the nickname booking and explain why your final choice saves your evening.',
            ],
            promptsB: [
              'Confirm the packed order and recommend one festive light spot along the avenue.',
            ],
            tip: 'End cleanly without repeating earlier questions.',
          },
          B2: {
            instruction: 'Conclude smoothly with a warm Parisian farewell and next-step confirmation.',
            promptsA: [
              'Summarize the seamless pivot from booking mix-up to mobile pastry picnic and express warm gratitude.',
            ],
            promptsB: [
              'Confirm the complimentary festive wrapping and send them off toward the illuminated Champs-Élysées.',
            ],
            tip: 'Mention one sensory detail of the evening ahead.',
          },
        },
      },
    ],
    plotTwists: [
      {
        id: 'par1-tw1',
        title: 'Tomorrow’s Date Mistake',
        eventText: 'The booking actually appears under December 25th instead of December 24th—someone clicked the wrong calendar square!',
        taskA: 'Explain the honest calendar slip and ask what can still be arranged tonight.',
        taskB: 'Stay calm and offer either the takeaway box or a 10-minute bar seat.',
      },
      {
        id: 'par1-tw2',
        title: 'Courtyard Violinist Encore',
        eventText: 'A street violinist just started playing "La Vie en Rose" and holiday carols in the heated garden courtyard!',
        taskA: 'Decide if enjoying your pastry in the courtyard beats waiting for an indoor table.',
        taskB: 'Offer a blanket or heated patio spot if they choose the courtyard.',
      },
      {
        id: 'par1-tw3',
        title: 'Walk-In Competition',
        eventText: 'Another customer points directly at the last Bûche de Noël and asks the waiter to wrap it!',
        taskA: 'Speak up politely right away to confirm your claim on that cake.',
        taskB: 'Verify the traveler’s booking claim cleanly before promising it to the walk-in.',
      },
    ],
    vocabByLevel: {
      A1: {
        essentialWords: ['cake', 'table', 'name', 'list', 'cup', 'hot', 'lights', 'sorry'],
        usefulExpressions: ['Bonjour!', 'Joyeux Noël!', 'Save it for me!'],
        travelPhrases: ['Take away', 'Near the window', 'Walk outside'],
        topicVocab: ['patisserie', 'nickname', 'violin'],
        challengeExpressions: ['Hot chocolate to go!'],
      },
      A2: {
        essentialWords: ['reservation', 'Bûche de Noël', 'courtyard', 'takeaway', 'counter', 'celebration', 'dessert', 'available'],
        usefulExpressions: ['Could you check under...?', 'I have already booked', 'Set aside'],
        travelPhrases: ['Champs-Élysées lights', 'Travel cup', 'Wait ten minutes'],
        topicVocab: ['starter', 'main course', 'bill'],
        challengeExpressions: ['Before someone else takes it!'],
      },
      B1: {
        essentialWords: ['confirmation', 'discrepancy', 'fully booked', 'accommodate', 'insulated', 'alternative', 'dietary requirements', 'complimentary'],
        usefulExpressions: ['We have booked...', 'Could you check whether...?', 'In that case...'],
        travelPhrases: ['Heated terrace', 'Festive stroll', 'Mobile picnic'],
        topicVocab: ['salon de thé', 'chilled display', 'festive celebration'],
        challengeExpressions: ['A smart compromise', 'Turn a mix-up around'],
      },
      B2: {
        essentialWords: ['mix-up', 'tactfully', 'peak season', 'pivot', 'etiquette', 'gracious', 'unreserved', 'ambience'],
        usefulExpressions: ['Supposing we opt for...', 'Given how packed...', 'Seamless turnaround'],
        travelPhrases: ['Illuminated boulevard', 'Insulated takeaway', 'Front-desk rush'],
        topicVocab: ['calendar slip', 'walk-in pressure', 'pastry showcase'],
        challengeExpressions: ['Turn a hiccup into a highlight', 'Grace under pressure'],
      },
    },
    grammarMission: {
      primaryTarget: 'Polite Requests, Present Perfect & Past Simple vs. Plans',
      secondaryTarget: 'Modal Verbs & Indirect Checks (Could you...?, I have booked...)',
      explanation: 'Combine Present Perfect ("I have booked a table...") and Past Simple for the reservation with modal verbs ("Could we...?", "We can...") for tonight’s adjusted plan.',
      structures: [
        'I have booked a table for two, but ...',
        'Could you check if my reservation is under ...?',
        'We can take / are going to take the courtyard box at ...',
      ],
      examples: [
        'I have booked a window table for our special Christmas Eve celebration.',
        'Could you check if the booking was saved under tomorrow’s date?',
        'We can take the pastry box outside so we don’t miss the 6:30 lights.',
      ],
      speakingTask: 'Use at least two Present Perfect or Past Simple verbs about your booking, two polite modal requests, and one adjusted plan.',
    },
    followUpQuestions: [
      { id: 'par1-q1', type: 'Personal Experience', byLevel: { A1: 'Do you like sweet cakes?', A2: 'Have you ever waited a long time at a café or restaurant?', B1: 'Tell about a time a booking or plan went slightly wrong—how did you fix it?', B2: 'Describe a travel mishap that unexpectedly turned into a better experience.' } },
      { id: 'par1-q2', type: 'Preferences', byLevel: { A1: 'Do you like eating inside or outside?', A2: 'Do you prefer sitting inside a warm café or walking with hot chocolate?', B1: 'In a famous city, do you prefer quiet neighborhood cafés or landmark spots?', B2: 'When travelling on a tight schedule, do you prioritize sit-down dining or flexible street experiences?' } },
      { id: 'par1-q3', type: 'Reasons', byLevel: { A1: 'Why are cafés busy at Christmas?', A2: 'Why is it smart to book a table before Christmas Eve?', B1: 'Why is politeness especially effective when resolving a service mistake?', B2: 'Why do festive traditions like the Bûche de Noël remain so central to city tourism?' } },
      { id: 'par1-q4', type: 'Comparisons', byLevel: { A1: 'Is a patisserie different from a supermarket?', A2: 'Compare a classic French bakery with a café in your town.', B1: 'Compare eating a festive dessert in a bustling dining room versus a lively courtyard.', B2: 'Contrast the customer experience in an independent family patisserie with a large chain.' } },
      { id: 'par1-q5', type: 'Hypothetical', byLevel: { A1: 'What cake do you pick if chocolate is finished?', A2: 'If your favorite restaurant was full tonight, what would you do?', B1: 'If you owned a busy holiday café, how would you prevent booking mix-ups?', B2: 'Suppose the last dessert had already been promised to someone else—how would you salvage the evening?' } },
      { id: 'par1-q6', type: 'Opinions', byLevel: { A1: 'Is music nice near a café?', A2: 'Do street musicians add magic to holiday evenings?', B1: 'Should holiday cafés always save a few tables for walk-in travelers?', B2: 'To what extent does atmosphere matter as much as food quality in memorable dining?' } },
      { id: 'par1-q7', type: 'Recommendations', byLevel: { A1: 'What sweet food do you recommend for guests?', A2: 'What tip would you give a tourist booking a dinner in Paris?', B1: 'What advice helps travelers stay calm during busy holiday restaurant rushes?', B2: 'What habits prevent digital reservation errors when travelling abroad?' } },
      { id: 'par1-q8', type: 'Future Plans', byLevel: { A1: 'Do you want to visit Paris one day?', A2: 'What would you like to eat first if you go to Paris?', B1: 'If you spend an evening near the Champs-Élysées next winter, how will you plan it?', B2: 'How would you design an unhurried culinary evening in Paris during the holiday season?' } },
    ],
    finalChallenge: {
      title: 'Parisian Patisserie Rescue Report',
      objective: 'Summarize how you discovered the missing reservation, saved the last Bûche de Noël, and adjusted your evening.',
      requiredVocabNote: 'Use at least 4 Paris patisserie/booking words (e.g. reservation, nickname, courtyard, takeaway).',
      requiredGrammar: 'Include 2 Past Simple verbs and 1 future/plan form.',
      minIdeas: 3,
      suggestedTime: '45–60 seconds',
      byLevel: {
        A1: 'Tell the story in 4–5 simple sentences: the problem, the nickname, the cake, and the lights walk.',
        A2: 'Give a 45-second summary explaining what went wrong, why you chose the box or counter, and what you are doing next.',
        B1: 'Deliver a 1-minute recap explaining the nickname mix-up, the walk-in pressure, and your final evening arrangement.',
        B2: 'Present a polished 90-second summary highlighting tactful negotiation, quick decision-making, and Parisian festive charm.',
      },
    },
    teacherGuide: {
      lessonObjective: 'Practise polite complaint/inquiry handling, resolving booking errors, and deciding quickly under gentle pressure.',
      targetVocabulary: 'Reservations, patisserie treats, seating vs. takeaway, Parisian street atmosphere.',
      grammarFocus: 'Past Simple for booking actions vs. Present Continuous/going to for adjusted plans.',
      expectedOutcome: 'Students identify the "Noël" nickname entry, claim the last Bûche de Noël, and agree on takeaway travel cups or quick counter seating.',
      suggestedTiming: '2m Role Prep · 5m 4-Round Roleplay · 2m Twist · 2m Summary',
      commonMistakes: ['Saying "I am book" instead of "I booked"', 'Using aggressive tone instead of polite "Could you check..."', 'Mixing up "last" and "latest"'],
      extensionActivity: 'Role-play ordering two flavours of macarons for the next day’s flight.',
      easierAdaptation: 'Write the nickname "Noël-Camille" visibly on Student A’s card prompt.',
      challengingAdaptation: 'Have the host initially defend the walk-in customer before agreeing to hold the cake.',
      assessmentFocus: 'Politeness under urgency, clear comparative choices, and natural tense switching.',
    },
  },
  {
    id: 'par-2',
    cityId: 'paris',
    title: 'The Secret Art Mission',
    subtitle: 'A hidden golden ornament in a festive Parisian gallery',
    locationSetting: 'Musée d’Orsay Winter Exhibition Room, Paris',
    storyBriefing:
      'Inside a quiet Paris art gallery hosting a "Winter Light in Painting" exhibition, an elf has hidden a hand-painted golden Christmas ornament. Two helpers hold separate halves of the clue.',
    communicativeGoal:
      'Describe paintings, frames, and spatial positions precisely, combine both halves of the riddle, respond to gallery etiquette rules, and locate the ornament.',
    roleA: {
      characterName: 'Lucas Moreau',
      roleTitle: { ts: 'Student (Art Sleuth)', pair: 'Student A (Art Sleuth)' },
      appearance: { skinTone: '#F7D3B5', hairColor: '#5C3A21', outfitColor: '#2B6CB0', accentColor: '#F59E0B', accessory: 'glasses' },
      situation: 'You arrived 20 minutes before the gallery closes for Christmas Eve and spotted the first clue envelope near the entrance.',
      personalGoal: 'Piece together where the hand-painted ornament is hidden before closing bells ring.',
      knows: [
        'Your half of the clue says: "Stand where Monet-style snow falls on a Paris bridge, beside the widest gilded frame."',
        'In Room 3, there are two snowy paintings: one of a quiet forest and one of a stone bridge.',
        'You are carrying a small velvet pouch to keep the ornament safe once found.',
      ],
      mustDiscover: [
        'What the second half of the elf’s clue says.',
        'Whether the ornament is behind the frame, under a bench, or near a card rack.',
        'Why the gallery guard is watching Room 3 closely.',
      ],
      secretObjective: 'Describe your favorite detail in the snowy bridge painting AND remind your partner to whisper because a quiet sketch class is nearby.',
      possibleDifficulty: 'Both snowy paintings have gold frames, so you must narrow down which exact painting matches.',
      roleVocabulary: ['gilded frame', 'winter bridge', 'whisper', 'pouch', 'clue', 'exhibition'],
    },
    roleB: {
      characterName: 'Élodie Vance',
      roleTitle: { ts: 'Teacher (Gallery Elf Guide)', pair: 'Student B (Gallery Elf Guide)' },
      appearance: { skinTone: '#F2C6A6', hairColor: '#1E1B18', outfitColor: '#7E22CE', accentColor: '#F43F5E', accessory: 'scarf' },
      situation: 'You assist visitors in the winter art wing and received the second half of the elf’s ornament note from the curator.',
      personalGoal: 'Guide the sleuth accurately using gallery room details without touching any artwork.',
      knows: [
        'Your half of the clue says: "Never touch the canvas! Look low near the velvet bench or vintage Christmas card stand."',
        'Earlier, a cleaner gently moved a shiny ornament onto the top shelf of the vintage card stand for safety.',
        'The gallery closes strictly at 5:45 PM.',
      ],
      mustDiscover: [
        'Which painting the sleuth’s clue refers to (forest vs. bridge).',
        'Where the sleuth has already checked in Room 3.',
        'How they plan to carry the fragile ornament out safely.',
      ],
      secretObjective: 'Make sure neither of you touches any painting frame, and ask the sleuth to pick one vintage Paris Christmas card for Santa’s thank-you album.',
      possibleDifficulty: 'A guard warns visitors not to lean near the gilded frames.',
      roleVocabulary: ['canvas', 'velvet bench', 'card stand', 'curator', 'shelter', 'closing time'],
    },
    rounds: [
      {
        roundNumber: 1,
        title: 'Start the Conversation',
        objective: 'Meet quietly in the gallery and introduce your half of the mystery clue.',
        byLevel: {
          A1: {
            instruction: 'Greet quietly and share the first clue about the snow painting.',
            ukrainianHint: 'Підказка: Говоріть тихо і скажіть, що ваша підказка про зимову картину з мостом.',
            promptsA: [
              'Shh! Hello! Let’s speak quietly.',
              'I have clue number one!',
              'My clue says: look at a snow picture with a bridge.',
              'What does your clue say?',
            ],
            promptsB: [
              'Hello! Yes, let’s whisper!',
              'I have clue number two!',
              'My clue says: do not touch the paintings.',
              'Look near the bench or card stand!',
            ],
            tip: 'Use a gentle, whispering gallery tone!',
          },
          A2: {
            instruction: 'Introduce the time limit and begin comparing clues.',
            promptsA: [
              'Hi! The gallery closes soon, so let’s...',
              'My half of the clue talks about a snowy...',
              'There are two winter paintings here—one with...',
              'What did the curator tell you?',
            ],
            promptsB: [
              'Good timing! We close at 5:45, so...',
              'My clue warns us not to touch...',
              'Let’s check which painting matches your...',
              'Have you looked around Room 3 yet?',
            ],
            tip: 'Keep sentences clear and quiet.',
          },
          B1: {
            instruction: 'Open the collaboration, highlight the closing deadline, and summarize Clue A.',
            promptsA: [
              'Explain the 20-minute closing deadline and summarize your snowy-bridge clue.',
              'Remind your partner to keep voices low for the sketch class.',
            ],
            promptsB: [
              'Share the "don’t touch the canvas" rule and introduce the bench/card-stand half of the clue.',
            ],
            tip: 'Use relative clauses like "the painting that shows a bridge".',
          },
          B2: {
            instruction: 'Initiate a hushed, focused investigation respecting museum etiquette.',
            promptsA: [
              'Frame the 20-minute countdown quietly, outline the painting clue, and flag the two-painting ambiguity in Room 3.',
            ],
            promptsB: [
              'Enforce conservation etiquette, share the low-level search clue, and invite precise spatial cross-checking.',
            ],
            tip: 'Keep museum-etiquette phrasing natural.',
          },
        },
      },
      {
        roundNumber: 2,
        title: 'Discover the Details',
        objective: 'Pinpoint the bridge painting, learn the cleaner moved the ornament, and trace its exact spot.',
        byLevel: {
          A1: {
            instruction: 'Use place words (next to, under, on) to find the ornament.',
            ukrainianHint: 'Підказка: Використовуйте слова місця (under, next to, on top) для пошуку іграшки.',
            promptsA: [
              'Is it under the velvet bench?',
              'Look! The bridge painting has a big gold frame.',
              'I love the blue snow on the bridge!',
              'Is it on the card stand?',
            ],
            promptsB: [
              'No, it is not under the bench.',
              'A cleaner moved it so it stays safe!',
              'Look on the top shelf of the Christmas card stand!',
              'Do you see the gold star ornament?',
            ],
            tip: 'Say "Look on the top shelf!" with excitement—quietly!',
          },
          A2: {
            instruction: 'Exchange room details and explain where the cleaner moved the ornament.',
            promptsA: [
              'Look at the details on the bridge painting—I love...',
              'Where did you look first?',
              'Why isn’t it under the bench?',
              'Do you mean the vintage card stand next to...?',
            ],
            promptsB: [
              'Earlier, a cleaner noticed it near the floor, so...',
              'She placed it safely on the top shelf of...',
              'How will we carry it without breaking it?',
            ],
            tip: 'Describe the artwork detail clearly!',
          },
          B1: {
            instruction: 'Use relative clauses (where, which, that) to describe the painting and locate the ornament.',
            promptsA: [
              'Describe the snowy bridge canvas that stands beside the archway.',
              'Explain why you brought a velvet pouch and ask where the cleaner moved the piece.',
            ],
            promptsB: [
              'Explain how the ornament that fell near the bench was moved to the vintage card stand.',
              'Remind your partner why leaning over the frames isn’t allowed.',
            ],
            tip: 'Practise "the shelf where...", "the ornament which...".',
          },
          B2: {
            instruction: 'Combine spatial precision, art appreciation, and careful deduction.',
            promptsA: [
              'Distinguish the bridge canvas from the forest scene using composition details, then query why the bench area turned up empty.',
            ],
            promptsB: [
              'Reveal the cleaner’s precautionary relocation to the vintage card stand and verify safe handling.',
            ],
            tip: 'Weave in your appreciation of the painting organically.',
          },
        },
      },
      {
        roundNumber: 3,
        title: 'Negotiate & Solve the Problem',
        objective: 'Handle museum safety rules, retrieve the ornament cleanly, and fulfill both secret objectives.',
        byLevel: {
          A1: {
            instruction: 'Check museum rules and pick a Paris Christmas card.',
            ukrainianHint: 'Підказка: Не торкайтеся картин, покладіть іграшку в мішечок і оберіть листівку для Санти.',
            promptsA: [
              'Don’t touch the gold frame!',
              'I put the ornament in my soft pouch.',
              'Remember to whisper—a class is drawing!',
              'Which Paris Christmas card do you like?',
            ],
            promptsB: [
              'Good job! Hands off the paintings!',
              'Pick one vintage card for Santa’s album!',
              'I like the card with the snowy Eiffel Tower.',
              'Let’s hurry—only five minutes left!',
            ],
            tip: 'Make sure both secret objectives happen!',
          },
          A2: {
            instruction: 'Navigate the guard/etiquette challenge and choose a vintage card together.',
            promptsA: [
              'Remember to whisper because there is a...',
              'I’ll slip the ornament into my velvet pouch so...',
              'Which vintage card should we pick for...?',
            ],
            promptsB: [
              'Be careful not to lean near the...',
              'Could you choose one classic Paris card for Santa’s...?',
              'I think the snowy bridge card matches our mission!',
            ],
            tip: 'Give a reason for the card you pick.',
          },
          B1: {
            instruction: 'Follow gallery rules under time pressure and agree on the card selection.',
            promptsA: [
              'Keep the search quiet for the sketch class nearby.',
              'Show how your velvet pouch protects the hand-painted ornament.',
              'Discuss which vintage card best represents Paris.',
            ],
            promptsB: [
              'Ensure zero contact with artwork frames.',
              'Invite the sleuth to select a card for Santa’s thank-you album before the 5:45 bell.',
            ],
            tip: 'Make your card choice specific!',
          },
          B2: {
            instruction: 'Execute the retrieval responsibly, uphold conservation rules, and curate a meaningful card.',
            promptsA: [
              'Coordinate quiet movement around the sketch group, safeguard the ornament inside the pouch, and justify your artistic choice of card.',
            ],
            promptsB: [
              'Keep distance from all frames, respond tactfully to the guard’s glance, and finalize the Santa album card.',
            ],
            tip: 'Explain why the chosen card echoes the painting.',
          },
        },
      },
      {
        roundNumber: 4,
        title: 'Reach an Agreement',
        objective: 'Confirm the find, exit before closing time, and summarize the art clue.',
        byLevel: {
          A1: {
            instruction: 'Confirm you found the ornament and leave happily.',
            ukrainianHint: 'Підказка: Підсумуйте, де ви знайшли прикрасу і що взяли на згадку.',
            promptsA: [
              'We found the gold star ornament!',
              'It was on the Christmas card stand.',
              'I have it safe in my pouch.',
              'Merci! Let’s go before 5:45!',
            ],
            promptsB: [
              'And we have the Paris card for Santa!',
              'You were a great art detective!',
              'Let’s walk quietly to the exit!',
            ],
            tip: 'Celebrate quietly—remember you’re still inside a museum!',
          },
          A2: {
            instruction: 'Wrap up the discovery and next step.',
            promptsA: [
              'So, we found the ornament on the card stand near...',
              'It looks like a tiny hand-painted...',
              'Let’s head out before the bell rings!',
            ],
            promptsB: [
              'Yes! Keeping it in the pouch and picking the card finished our mission.',
              'Thank you for following all the gallery rules!',
            ],
            tip: 'Describe the ornament briefly in your closing.',
          },
          B1: {
            instruction: 'Summarize the clues, final location, and museum-safe retrieval.',
            promptsA: [
              'Recap how the snowy bridge clue led to the card stand and how you kept the ornament safe.',
            ],
            promptsB: [
              'Confirm the chosen vintage card and escort the sleuth out before closing.',
            ],
            tip: 'Mention one detail from the painting.',
          },
          B2: {
            instruction: 'Deliver a poised closing summary linking the artwork, relocation clue, and Santa’s album.',
            promptsA: [
              'Synthesize how both half-clues converged at the card stand and reflect briefly on the winter canvas.',
            ],
            promptsB: [
              'Confirm conservation compliance, secure exit prior to 5:45 PM, and wrap up warmly.',
            ],
            tip: 'Keep the ending crisp and atmospheric.',
          },
        },
      },
    ],
    plotTwists: [
      {
        id: 'par2-tw1',
        title: 'The Guard’s Gentle Warning',
        eventText: 'A museum guard steps closer and reminds you: "Please stay one meter back from the gilded frames and keep voices low!"',
        taskA: 'Apologize politely in a whisper and step back immediately.',
        taskB: 'Reassure the guard you’re heading to the card display and not touching artwork.',
      },
      {
        id: 'par2-tw2',
        title: 'Two Identical Ornament Boxes',
        eventText: 'On the card stand, there are TWO small boxes—one plain gold and one painted with tiny snowflakes!',
        taskA: 'Check your clue or ask which one matches Santa’s Paris artist.',
        taskB: 'Recall the curator’s note: the elf’s ornament is hand-painted with delicate snow motifs.',
      },
      {
        id: 'par2-tw3',
        title: 'Five-Minute Closing Bell',
        eventText: 'A soft chime announces: "The exhibition closes in five minutes. Please make your way toward the grand hall."',
        taskA: 'Pick your vintage card fast and secure the ornament in the pouch.',
        taskB: 'Guide your partner toward the exit while finishing your final check.',
      },
    ],
    vocabByLevel: {
      A1: {
        essentialWords: ['picture', 'snow', 'bridge', 'gold', 'under', 'shelf', 'quiet', 'card'],
        usefulExpressions: ['Shh, whisper!', 'Do not touch!', 'We found it!'],
        travelPhrases: ['In Room 3', 'Near the exit', 'On top'],
        topicVocab: ['ornament', 'bench', 'frame'],
        challengeExpressions: ['Safe in my pouch!'],
      },
      A2: {
        essentialWords: ['painting', 'exhibition', 'stand', 'whisper', 'pouch', 'cleaner', 'vintage', 'closing'],
        usefulExpressions: ['Look next to...', 'I really love the...', 'Be careful not to...'],
        travelPhrases: ['Before closing time', 'Art gallery', 'Grand hall'],
        topicVocab: ['hand-painted', 'sketch class', 'gold frame'],
        challengeExpressions: ['Moved for safety', 'Matches our mission'],
      },
      B1: {
        essentialWords: ['canvas', 'gilded', 'relocated', 'delicate', 'curator', 'motif', 'precaution', 'clue'],
        usefulExpressions: ['The painting that shows...', 'Where the cleaner left...', 'Keep voices down'],
        travelPhrases: ['Exhibition wing', 'One meter back', 'Make our way out'],
        topicVocab: ['snowy landscape', 'vintage card', 'velvet pouch'],
        challengeExpressions: ['Without touching the frame', 'Piece both clues together'],
      },
      B2: {
        essentialWords: ['curatorial', 'conservation', 'composition', 'concealed', 'whimsical', 'etiquette', 'converge', 'relocation'],
        usefulExpressions: ['What stands out in the canvas...', 'Out of conservation respect...', 'Just before the bell'],
        travelPhrases: ['Winter light wing', 'Grand hall exit', 'Public gallery rules'],
        topicVocab: ['hand-crafted motif', 'archival card', 'gilded border'],
        challengeExpressions: ['Bridge the two clues', 'Unravel the trail cleanly'],
      },
    },
    grammarMission: {
      primaryTarget: 'Relative Clauses (which, that, where)',
      secondaryTarget: 'Prepositions of Place & Imperatives (Don’t touch, Step back)',
      explanation: 'Relative clauses help you identify the exact painting, shelf, or card without pointing.',
      structures: [
        'It is the painting that shows ...',
        'Check the stand where the ... are kept.',
        'The ornament which we found has ...',
      ],
      examples: [
        'Look at the painting that shows snow falling on a Paris bridge.',
        'Check the wooden stand where the vintage Christmas cards are displayed.',
        'The ornament which the cleaner moved is painted with tiny snowflakes.',
      ],
      speakingTask: 'Use at least two relative clauses ("that", "which", or "where") while locating the ornament.',
    },
    followUpQuestions: [
      { id: 'par2-q1', type: 'Personal Experience', byLevel: { A1: 'Do you like drawing or painting?', A2: 'Have you ever visited an art museum? What did you see?', B1: 'Describe a painting, photo, or museum room you remember clearly.', B2: 'What makes an art exhibition truly memorable rather than tiring?' } },
      { id: 'par2-q2', type: 'Preferences', byLevel: { A1: 'Do you like snow pictures or summer pictures?', A2: 'Do you prefer landscapes or portraits in art?', B1: 'Do you enjoy interactive museum treasure hunts or quiet self-guided tours?', B2: 'Would you rather explore a huge world-famous museum or a focused small-room exhibition?' } },
      { id: 'par2-q3', type: 'Reasons', byLevel: { A1: 'Why must we be quiet in a museum?', A2: 'Why are people not allowed to touch paintings?', B1: 'Why do museums set strict rules about distance, flash photography, and noise?', B2: 'Why do winter light paintings capture the imagination of artists across centuries?' } },
      { id: 'par2-q4', type: 'Comparisons', byLevel: { A1: 'Is a handmade toy nicer than a plastic toy?', A2: 'Compare a hand-painted ornament with a factory-made ornament.', B1: 'Compare buying a museum postcard with sending a digital holiday message.', B2: 'Contrast the tactile charm of vintage paper cards with modern instant greetings.' } },
      { id: 'par2-q5', type: 'Hypothetical', byLevel: { A1: 'What would you paint in a winter picture?', A2: 'If you hid a Christmas clue in your school or room, where would you hide it?', B1: 'If you designed a Christmas museum quest for kids, what clues would you create?', B2: 'Suppose you curated a four-painting "Winter Around the World" room—which scenes would you include?' } },
      { id: 'par2-q6', type: 'Opinions', byLevel: { A1: 'Are museums fun for children?', A2: 'Do treasure hunts make museums more exciting for young visitors?', B1: 'Should galleries create seasonal mystery games to attract new visitors?', B2: 'Where is the line between playful museum engagement and preserving quiet contemplation?' } },
      { id: 'par2-q7', type: 'Recommendations', byLevel: { A1: 'What should you bring to a museum?', A2: 'What advice would you give a friend visiting a busy Paris museum?', B1: 'How can someone appreciate an art gallery without feeling rushed or overwhelmed?', B2: 'What practical tips help visitors get the most out of a brief late-afternoon gallery visit?' } },
      { id: 'par2-q8', type: 'Past Experiences', byLevel: { A1: 'Did you make a Christmas card before?', A2: 'Have you ever made a handmade gift or ornament for someone?', B1: 'Tell about a handmade card or craft project you remember making.', B2: 'Recall an artistic detail in a public space that unexpectedly caught your attention.' } },
    ],
    finalChallenge: {
      title: 'Paris Gallery Discovery Brief',
      objective: 'Explain where the ornament was hidden, how your clues combined, and why the chosen ornament & card belong to the Paris collection.',
      requiredVocabNote: 'Use at least 4 art/location words (e.g. canvas, shelf, whisper, hand-painted).',
      requiredGrammar: 'Include at least 2 relative clauses (which / that / where).',
      minIdeas: 3,
      suggestedTime: '45–60 seconds',
      byLevel: {
        A1: 'Say 4–5 simple sentences: the snow bridge picture, the card stand, the gold ornament, and the Paris card.',
        A2: 'Give a 45-second description explaining both halves of the clue, where the ornament moved, and what it looks like.',
        B1: 'Deliver a 1-minute summary using relative clauses to explain how you solved the puzzle without breaking museum rules.',
        B2: 'Present a refined 90-second summary highlighting artistic details, conservation awareness, and how the clues converged.',
      },
    },
    teacherGuide: {
      lessonObjective: 'Practise spatial descriptions, relative clauses, and cooperative puzzle-solving in an art-museum context.',
      targetVocabulary: 'Artwork & gallery terms, spatial prepositions, museum etiquette.',
      grammarFocus: 'Relative clauses (which, that, where) and gentle imperatives.',
      expectedOutcome: 'Students combine painting + card-stand clues, retrieve the snowflake ornament respectfully, and pick a card.',
      suggestedTiming: '2m Role Prep · 5m 4-Round Investigation · 2m Twist · 2m Summary',
      commonMistakes: ['Omitting "where" ("the stand that we saw the cards")', 'Forgetting whisper/etiquette framing', 'Mixing up "who" and "which"'],
      extensionActivity: 'Have students invent a 2-line riddle for a third hidden ornament in the Louvre.',
      easierAdaptation: 'Provide A1 learners with simple spatial cards ("on top", "under", "next to").',
      challengingAdaptation: 'Require B2 learners to describe an imaginary painting detail in 30 seconds without repeating adjectives.',
      assessmentFocus: 'Accuracy of relative clauses, spatial clarity, and respectful tone.',
    },
  },
  {
    id: 'par-3',
    cityId: 'paris',
    title: 'A Perfect Day in Paris',
    subtitle: 'Designing a magical Christmas itinerary with limited time',
    locationSetting: 'Left Bank Holiday Planning Café, Paris',
    storyBriefing:
      'You have just one magical winter day in Paris! Twinkling avenues, Seine bookstalls, Christmas markets, and warm cafés all compete for your limited hours—you must plan a balanced itinerary together.',
    communicativeGoal:
      'Propose activities, compare timing and energy levels, compromise between shopping and sightseeing, and finalize a Morning–Afternoon–Evening Christmas schedule.',
    roleA: {
      characterName: 'Theo Bennett',
      roleTitle: { ts: 'Student (Sightseeing Planner)', pair: 'Student A (Sightseeing Planner)' },
      appearance: { skinTone: '#F6D1B8', hairColor: '#2B1E16', outfitColor: '#D94862', accentColor: '#38BDF8', accessory: 'scarf' },
      situation: 'This is your first winter in Paris and your camera is charged for evening lights.',
      personalGoal: 'See the glowing Eiffel Tower & Champs-Élysées illuminations after sunset and enjoy hot chocolate.',
      knows: [
        'In December, Paris gets dark around 5:00 PM, and the Eiffel Tower sparkles for 5 minutes at the top of every hour.',
        'You want at least 90 unhurried minutes in the evening for lights and photos.',
        'You have €35 pocket money for treats and café stops.',
      ],
      mustDiscover: [
        'Which Christmas gift or souvenir your companion needs to buy.',
        'How long your companion wants to spend at the Christmas market.',
        'Whether your companion prefers walking by the river or visiting a museum.',
      ],
      secretObjective: 'Convince your partner to include a ride or photo stop near the Seine river bridge at sunset, and avoid waking up before 9:00 AM!',
      possibleDifficulty: 'You get tired quickly if you walk more than two hours without a café break.',
      roleVocabulary: ['illuminations', 'sunset', 'hot chocolate', 'photos', 'itinerary', 'Seine'],
    },
    roleB: {
      characterName: 'Margaux Delacroix',
      roleTitle: { ts: 'Teacher (Holiday Companion)', pair: 'Student B (Holiday Companion)' },
      appearance: { skinTone: '#F8DEC8', hairColor: '#6D3B24', outfitColor: '#1F7A5C', accentColor: '#F59E0B', accessory: 'beret' },
      situation: 'You know Paris’s winter rhythm well and want a joyful day without exhausting sprints across the Metro.',
      personalGoal: 'Find a thoughtful French Christmas gift at a wooden market stall and enjoy an unhurried afternoon pace.',
      knows: [
        'The Tuileries / La Défense Christmas market is peaceful in the late morning and packed after 4:00 PM.',
        'A warm crêpe or café stop around 3:30 PM gives everyone energy for the evening lights.',
        'A street holiday parade just moved up to 2:00 PM near the Hôtel de Ville.',
      ],
      mustDiscover: [
        'What time your partner wants to start the morning.',
        'Their top evening priority and budget.',
        'How much walking they can handle before needing a rest.',
      ],
      secretObjective: 'Make sure the Christmas market gift shopping happens BEFORE 3:00 PM so you aren’t carrying bulky bags in evening crowds—or use a café locker/bag strategy.',
      possibleDifficulty: 'Trying to fit the market, parade, river walk, and evening lights feels impossible without smart grouping.',
      roleVocabulary: ['market stall', 'parade', 'crêpe', 'unhurried', 'souvenir', 'crowds'],
    },
    rounds: [
      {
        roundNumber: 1,
        title: 'Start the Conversation',
        objective: 'Set the goal for one unforgettable Paris day and share your top wish.',
        byLevel: {
          A1: {
            instruction: 'Use simple models to share what you want to see and when.',
            ukrainianHint: 'Підказка: Привітайтеся і скажіть, що ви хочете побачити вранці, вдень і ввечері.',
            promptsA: [
              'We have one day in Paris!',
              'In the evening, I want to see the Christmas lights.',
              'I want to sleep until nine o’clock!',
              'What do you want to do today?',
            ],
            promptsB: [
              'Bonjour! One day in Paris is exciting!',
              'I want to visit the Christmas market for gifts.',
              'I also want a calm afternoon.',
              'Let’s plan morning, afternoon, and evening!',
            ],
            tip: 'Keep morning, afternoon, and evening clear!',
          },
          A2: {
            instruction: 'Introduce your main goals and ask about your partner’s priorities.',
            promptsA: [
              'We only have one winter day in Paris, so...',
              'My dream is to see the evening lights and...',
              'What is your number-one wish for...?',
              'I’d prefer not to start too early because...',
            ],
            promptsB: [
              'Let’s make a smart plan so we don’t...',
              'I really need to buy a French Christmas gift at...',
              'How do you feel about crowds in the...?',
              'Did you hear about the 2:00 PM parade?',
            ],
            tip: 'Listen to each other’s must-haves first.',
          },
          B1: {
            instruction: 'Open the planning chat by sharing priorities, start time, and energy needs.',
            promptsA: [
              'Share your evening lights goal, camera/sunset wish, and 9:00 AM start preference.',
              'Ask what gift shopping or daytime spots matter most to your partner.',
            ],
            promptsB: [
              'Explain the market crowd timing and your souvenir goal.',
              'Mention the afternoon holiday parade and suggest pacing the day carefully.',
            ],
            tip: 'Think geographically—group nearby sights together.',
          },
          B2: {
            instruction: 'Kick off an engaging, strategic itinerary discussion balancing wonder with stamina.',
            promptsA: [
              'Anchor your pitch around Paris’s 5:00 PM winter dusk and evening sparkle while flagging a 9:00 AM start and pacing limits.',
            ],
            promptsB: [
              'Frame the day around beat-the-crowd market timing, the shifted 2:00 PM parade, and avoiding tired Metro sprints.',
            ],
            tip: 'Set an enthusiastic yet realistic planning tone.',
          },
        },
      },
      {
        roundNumber: 2,
        title: 'Discover the Details',
        objective: 'Exchange details about sunset timing, market crowds, the 2:00 PM parade, and rest breaks.',
        byLevel: {
          A1: {
            instruction: 'Ask and answer simple questions about time, money, and breaks.',
            ukrainianHint: 'Підказка: Запитайте, коли темніє і коли працює різдвяний ярмарок.',
            promptsA: [
              'What time is it dark in Paris?',
              'When does the Christmas market open?',
              'Can we sit at a café for hot chocolate?',
              'I have 35 euros for snacks!',
            ],
            promptsB: [
              'It gets dark at five o’clock!',
              'The market is quiet in the morning.',
              'There is a Christmas parade at two o’clock!',
              'Yes! Warm crêpes at 3:30 are great!',
            ],
            tip: 'Write down the key times mentally: 9:00, 2:00, 3:30, 5:00!',
          },
          A2: {
            instruction: 'Compare morning vs. afternoon timing and check walking limits.',
            promptsA: [
              'When do the Eiffel Tower lights start sparkling?',
              'Is the Christmas market too crowded after...?',
              'If we walk for two hours, I will need...',
              'How long does the parade take?',
            ],
            promptsB: [
              'The tower sparkles every hour from five o’clock!',
              'If we go to the market around 10:30, it’s...',
              'Where would you like to take sunset photos?',
              'We should rest at a café around 3:30 so...',
            ],
            tip: 'Spot how 10:30 AM market -> 2:00 PM parade -> 3:30 PM café fits!',
          },
          B1: {
            instruction: 'Ask three follow-up questions about crowd levels, parade routing, and bag carrying.',
            promptsA: [
              'Ask how long shopping takes and where the parade happens.',
              'Explain why you want a Seine bridge sunset photo stop.',
            ],
            promptsB: [
              'Explain why buying gifts early saves hassle—except for carrying bags.',
              'Check the traveler’s budget and break needs.',
            ],
            tip: 'Notice the trade-off between early shopping and carrying bags.',
          },
          B2: {
            instruction: 'Analyze spatial flow, daylight constraints, and energy curves in detail.',
            promptsA: [
              'Probe parade crowd impact on walking routes, clarify hourly Eiffel sparkle windows, and explain your Seine sunset goal.',
            ],
            promptsB: [
              'Detail morning vs. afternoon market density, suggest a strategic crêpe break, and flag the gift-bag carrying problem.',
            ],
            tip: 'Link geography (Tuileries -> Seine -> Eiffel/Champs-Élysées) smartly.',
          },
        },
      },
      {
        roundNumber: 3,
        title: 'Negotiate & Solve the Problem',
        objective: 'Resolve the timing clash, fit in the Seine sunset + early shopping, and agree on a café break.',
        byLevel: {
          A1: {
            instruction: 'Agree on morning, afternoon, and evening stops.',
            ukrainianHint: 'Підказка: Домовтеся про ярмарок вранці, парад і кав’ярню вдень, а вогні і річку Сена — ввечері.',
            promptsA: [
              'Let’s go to the market at ten o’clock!',
              'Let’s watch the parade at two, then rest at 3:30.',
              'Please! Can we stop on the Seine bridge at sunset?',
              'I like this plan!',
            ],
            promptsB: [
              'Yes! Morning market means small crowds!',
              'We can put our small gifts in my backpack.',
              'Sunset on the bridge at 4:45 is beautiful!',
              'Then we see the sparkling lights!',
            ],
            tip: 'Check both secret objectives: after 9 AM + Seine sunset + shopping before 3 PM!',
          },
          A2: {
            instruction: 'Compromise on timing and solve the gift-bag & tiredness issues.',
            promptsA: [
              'If we start at 9:30, we can still reach the market by...',
              'How about watching the parade for 30 minutes and then...?',
              'Could we walk across the Seine bridge right at sunset?',
            ],
            promptsB: [
              'I think we should buy small flat gifts so they fit in...',
              'Why don’t we relax with crêpes and hot chocolate at 3:30?',
              'Then you’ll have plenty of energy for...',
            ],
            tip: 'Use "If we..., we can..." to show smart timing.',
          },
          B1: {
            instruction: 'Negotiate compromises on parade duration, gift size, and sunset stop.',
            promptsA: [
              'Hold firm on starting after 9:00 AM and catching sunset on a Seine bridge.',
              'Offer to carry half the small souvenirs if shopping happens before 3:00 PM.',
            ],
            promptsB: [
              'Convince your partner to shop in the late morning and skip lingering too long at the parade.',
              'Ensure a proper café rest before evening walking.',
            ],
            tip: 'Look for win-win compromises rather than cutting anyone’s top dream.',
          },
          B2: {
            instruction: 'Balance conflicting constraints creatively and lock in a seamless geographical loop.',
            promptsA: [
              'Negotiate a 9:30 start that protects sleep while catching morning market calm, and pitch a Seine bridge sunset transition into the evening lights.',
            ],
            promptsB: [
              'Make the case for compact gifts pre-3:00 PM, trim parade viewing to 25 minutes, and build in a restorative café stop.',
            ],
            tip: 'Demonstrate thoughtful time and energy budgeting.',
          },
        },
      },
      {
        roundNumber: 4,
        title: 'Reach an Agreement',
        objective: 'Recap your final Morning–Afternoon–Evening Paris Christmas itinerary.',
        byLevel: {
          A1: {
            instruction: 'Say the full 3-part day plan happily.',
            ukrainianHint: 'Підказка: Повторіть план на ранок, день і вечір.',
            promptsA: [
              'Morning: Sleep until nine, then Christmas market!',
              'Afternoon: Parade at two and hot chocolate at 3:30!',
              'Evening: Sunset on the bridge and Eiffel lights!',
              'A perfect day in Paris!',
            ],
            promptsB: [
              'Yes! Our gifts are in the bag and we are rested!',
              'Let’s pack our scarf and camera!',
              'Joyeux Noël!',
            ],
            tip: 'Check all three parts of the day.',
          },
          A2: {
            instruction: 'Summarize the finalized day and explain why it’s balanced.',
            promptsA: [
              'So, we’re going to start at 9:30 with the market...',
              'After resting at 3:30, we’ll see sunset on the Seine and...',
              'This is the best plan because we aren’t rushing!',
            ],
            promptsB: [
              'We got our gifts early, saw the parade, and saved energy for the evening.',
              'I can’t wait for our Paris Christmas day!',
            ],
            tip: 'Finish with enthusiasm!',
          },
          B1: {
            instruction: 'Summarize the agreed schedule, confirm the compromises, and look ahead.',
            promptsA: [
              'Walk through Morning, Afternoon, and Evening clearly, noting how you balanced rest and lights.',
            ],
            promptsB: [
              'Confirm the compact gift strategy and celebrate how smoothly the route flows.',
            ],
            tip: 'Sound like a confident travel duo.',
          },
          B2: {
            instruction: 'Present a polished itinerary wrap-up noting pacing, logistics, and one weather backup.',
            promptsA: [
              'Recap the chronological arc from late-morning market to sunset bridge and hourly illuminations, confirming budget discipline.',
            ],
            promptsB: [
              'Confirm bag logistics and suggest a cozy museum or covered arcade fallback if rain appears.',
            ],
            tip: 'Keep the close crisp and evocative.',
          },
        },
      },
    ],
    plotTwists: [
      {
        id: 'par3-tw1',
        title: 'Early Holiday Parade Shift',
        eventText: 'Street posters announce the Christmas Parade moved up to 1:30 PM instead of 2:00 PM!',
        taskA: 'Adjust your lunch/market schedule by 30 minutes without losing your café break.',
        taskB: 'Suggest grabbing a quick warm baguette or crêpe near the parade route to save time.',
      },
      {
        id: 'par3-tw2',
        title: 'Bulky Souvenir Dilemma',
        eventText: 'Your partner falls in love with a tall, delicate ceramic Eiffel snow globe at the market—too big for a coat pocket!',
        taskA: 'Discuss whether to buy it later or use a station/café bag solution.',
        taskB: 'Ask the stall vendor if they offer protective boxing or late-afternoon pickup.',
      },
      {
        id: 'par3-tw3',
        title: 'Sudden Paris Drizzle',
        eventText: 'Light winter mist rolls off the Seine around 4:15 PM, making outdoor photos trickier.',
        taskA: 'Choose a covered gallery arcade (Galerie Vivienne) or cozy bridge shelter.',
        taskB: 'Adjust your break so you step out right as the 6:00 PM lights sparkle.',
      },
    ],
    vocabByLevel: {
      A1: {
        essentialWords: ['morning', 'afternoon', 'evening', 'lights', 'market', 'bridge', 'gift', 'rest'],
        usefulExpressions: ['In the morning...', 'Let’s rest!', 'I like this plan!'],
        travelPhrases: ['On the bridge', 'At sunset', 'By the river'],
        topicVocab: ['parade', 'camera', 'hot chocolate'],
        challengeExpressions: ['A perfect day!'],
      },
      A2: {
        essentialWords: ['itinerary', 'souvenir', 'crowded', 'crêpe', 'stroll', 'tired', 'energy', 'sunset'],
        usefulExpressions: ['How about...?', 'If we start at...', 'We won’t be too tired'],
        travelPhrases: ['Seine river', 'Wooden market stalls', 'Metro stop'],
        topicVocab: ['sparkle', 'pocket money', 'schedule'],
        challengeExpressions: ['Beat the crowds', 'Save energy for later'],
      },
      B1: {
        essentialWords: ['pace', 'compromise', 'stunning', 'highlight', 'atmosphere', 'compact', 'memorable', 'route'],
        usefulExpressions: ['Instead of rushing...', 'I’m happy to compromise on...', 'That way we still...'],
        travelPhrases: ['Geographical loop', 'Covered arcade', 'Top of the hour'],
        topicVocab: ['illuminations', 'ceramic gift', 'winter dusk'],
        challengeExpressions: ['Win-win schedule', 'Magic without burnout'],
      },
      B2: {
        essentialWords: ['curate', 'quintessential', 'pacing', 'sensory', 'standout', 'flexibility', 'restorative', 'capstone'],
        usefulExpressions: ['To anchor the evening around...', 'Factoring in winter daylight...', 'Meet halfway'],
        travelPhrases: ['Left Bank loop', 'Riverbank promenade', 'Covered passage'],
        topicVocab: ['hourly sparkle', 'artisan stall', 'stamina curve'],
        challengeExpressions: ['Unhurried elegance', 'A cohesive blueprint'],
      },
    },
    grammarMission: {
      primaryTarget: 'Future Forms for Plans (be going to, Present Continuous, will)',
      secondaryTarget: 'Time Clauses & First Conditional (When we finish..., If we go early...)',
      explanation: 'Travelers combine "going to" / Present Continuous for planned stops with First Conditional to explain smart timing.',
      structures: [
        'In the morning, we are visiting / going to visit ...',
        'If we go to ... before 3:00, we will avoid ...',
        'When the sun sets at 5:00, we’ll ...',
      ],
      examples: [
        'We are going to explore the Christmas market around 10:30 AM.',
        'If we buy our gifts early, we won’t fight the evening crowds.',
        'When the Eiffel Tower sparkles at 6:00 PM, we’ll be standing on the bridge.',
      ],
      speakingTask: 'Use at least two future plan forms and one "If..." timing sentence while building your day.',
    },
    followUpQuestions: [
      { id: 'par3-q1', type: 'Personal Experience', byLevel: { A1: 'What do you like doing in the morning?', A2: 'Do you like waking up early or sleeping late on holidays?', B1: 'Tell about a city day trip where you tried to see too much in one day.', B2: 'Describe the best-paced travel day you have ever experienced.' } },
      { id: 'par3-q2', type: 'Preferences', byLevel: { A1: 'Do you like walking or taking a bus?', A2: 'Do you prefer shopping at markets or taking photos of sights?', B1: 'When visiting a new city for one day, do you follow a strict plan or wander freely?', B2: 'How do you balance iconic tourist landmarks with quiet local neighborhoods?' } },
      { id: 'par3-q3', type: 'Reasons', byLevel: { A1: 'Why do people need café breaks?', A2: 'Why is resting at a café important on a long walking day?', B1: 'Why do winter days require different sightseeing planning than summer days?', B2: 'Why does over-scheduling often reduce enjoyment when travelling?' } },
      { id: 'par3-q4', type: 'Comparisons', byLevel: { A1: 'Is morning quieter than evening?', A2: 'Compare Paris in the morning with Paris after dark.', B1: 'Compare exploring a city by foot with riding the metro between sights.', B2: 'Contrast the sensory appeal of a winter market at noon versus after dusk.' } },
      { id: 'par3-q5', type: 'Hypothetical', byLevel: { A1: 'What do you do if it rains on your trip?', A2: 'If it started raining heavily at 3:00 PM in Paris, how would you change your plan?', B1: 'If you had €100 and only four hours in Paris, what three experiences would you choose?', B2: 'Suppose your companion wanted non-stop museums while you wanted street markets—how would you negotiate?' } },
      { id: 'par3-q6', type: 'Opinions', byLevel: { A1: 'Is Paris a good winter city?', A2: 'Do you think taking many photos helps or hurts enjoying a trip?', B1: 'Is it better to see two places deeply or five places quickly?', B2: 'Does planning every hour spoil spontaneity, or create peace of mind?' } },
      { id: 'par3-q7', type: 'Recommendations', byLevel: { A1: 'What clothes are good for winter walking?', A2: 'What should a friend pack for a winter walking day in Paris?', B1: 'What practical tips keep a one-day city itinerary relaxed and joyful?', B2: 'What golden rules would you give someone designing a 12-hour winter city stopover?' } },
      { id: 'par3-q8', type: 'Future Plans', byLevel: { A1: 'Where will you go on your next holiday?', A2: 'What city would you like to spend one perfect day in next year?', B1: 'Describe your dream winter weekend trip if you could fly anywhere next December.', B2: 'How would your ideal travel philosophy shape your next international holiday?' } },
    ],
    finalChallenge: {
      title: 'One-Day Paris Christmas Pitch',
      objective: 'Present your complete Morning, Afternoon, and Evening Paris plan and justify why it is balanced and unforgettable.',
      requiredVocabNote: 'Use at least 5 itinerary/city words (e.g. illuminations, sunset, market, pace, souvenir).',
      requiredGrammar: 'Use future forms (going to / Present Continuous) + 1 First Conditional sentence.',
      minIdeas: 3,
      suggestedTime: '60 seconds',
      byLevel: {
        A1: 'Present Morning, Afternoon, and Evening in 4–5 clear sentences.',
        A2: 'Pitch your full-day schedule in 45–60 seconds with times and reasons.',
        B1: 'Present a 1-minute balanced itinerary explaining how you beat crowds, rested, and caught sunset.',
        B2: 'Deliver a compelling 90-second itinerary pitch demonstrating geographic flow, weather agility, and pacing.',
      },
    },
    teacherGuide: {
      lessonObjective: 'Plan a realistic multi-part itinerary through negotiation, sequencing, and time/energy management.',
      targetVocabulary: 'Time-of-day phrases, city sightseeing, crowds, pacing, Paris landmarks.',
      grammarFocus: 'Future forms for plans and First Conditional for scheduling logic.',
      expectedOutcome: 'Students construct a 9:30 AM–Evening schedule balancing morning market shopping, parade, café break, Seine sunset, and lights.',
      suggestedTiming: '2m Role Prep · 5m 4-Round Planning · 2m Twist · 2m Itinerary Pitch',
      commonMistakes: ['Using "will" for pre-decided plans instead of "going to"/Present Continuous', 'Ignoring winter 5:00 PM sunset timing', 'Overloading the day'],
      extensionActivity: 'Draw or write a 3-line postcard from the café at 3:30 PM.',
      easierAdaptation: 'Give A1 students a visual 3-slot grid (Morning / Afternoon / Evening) to fill verbally.',
      challengingAdaptation: 'Cut the available budget to €18 and remove Metro use at B2.',
      assessmentFocus: 'Logical sequencing, collaborative compromise, and natural future tenses.',
    },
  },
];
