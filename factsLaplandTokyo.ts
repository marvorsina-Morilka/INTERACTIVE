import { CityDiscoveryData } from '../types/adventure';

export const LAPLAND_TOKYO_DISCOVERY: CityDiscoveryData[] = [
  /* ===================== LAPLAND (15 FACTS + 3 MYSTERIES) ===================== */
  {
    cityId: 'lapland',
    galleryTitle: 'DID YOU KNOW? — Lapland: Santa’s Magical Home',
    gallerySubtitle: '15 verified Arctic stories, Finnish traditions, Aurora secrets & 3 Lapland mysteries',
    badgeTitle: 'Arctic Explorer Badge',
    facts: [
      {
        id: 'lap-f1',
        cityId: 'lapland',
        category: 'history',
        motif: 'lapland-village',
        title: 'A City Shaped Like Reindeer Antlers',
        ukrainianExplanation: 'Столиця Лапландії Рованіємі була відбудована після Другої світової війни за планом відомого фінського архітектора Алвара Аалто — з висоти її головні вулиці нагадують голову та роги оленя.',
        byLevel: {
          A1: {
            englishFact: 'Rovaniemi is Lapland’s main town. From the sky, its streets were drawn to look like reindeer antlers!',
            vocab: [
              { word: 'antlers', translationUa: 'роги оленя' },
              { word: 'town', translationUa: 'місто' },
              { word: 'draw / drawn', translationUa: 'намалювати / спроєктувати' },
            ],
            discussionQuestion: 'What cool shape would you draw if you designed a new winter town?',
          },
          A2: {
            englishFact: 'Famous Finnish architect Alvar Aalto designed Rovaniemi’s rebuilding plan after 1945. On a city map, the main roads branch out into the shape of a reindeer head and antlers!',
            vocab: [
              { word: 'rebuild', translationUa: 'відбудувати' },
              { word: 'branch out', translationUa: 'розгалужуватися' },
              { word: 'city map', translationUa: 'мапа міста' },
            ],
            discussionQuestion: 'Isn’t it amazing to hide an animal shape inside a real city’s street plan?',
          },
          B1: {
            englishFact: 'Devastated at the end of World War II, Rovaniemi was redesigned by renowned Finnish architect Alvar Aalto, whose famous "Reindeer Antler" urban plan uses five radiating roads branching out like antlers from a central stadium.',
            vocab: [
              { word: 'urban plan', translationUa: 'містобудівний план' },
              { word: 'radiating', translationUa: 'що розходяться променями' },
              { word: 'renowned', translationUa: 'славетний' },
            ],
            discussionQuestion: 'How does thoughtful architecture help a cold Arctic town feel welcoming?',
          },
          B2: {
            englishFact: 'Tasked with rebuilding Rovaniemi from wartime ashes, modernist architect Alvar Aalto crafted the iconic "Reindeer Antler Plan" (Poronsarvikaava), anchoring community roads around organic northern curves that honour Lapland’s landscape.',
            vocab: [
              { word: 'modernist', translationUa: 'модерністський' },
              { word: 'anchor', translationUa: 'закріплювати / центрувати' },
              { word: 'organic', translationUa: 'природний / органічний' },
            ],
            discussionQuestion: 'Why might symbolic regional motifs in urban design strengthen civic identity?',
          },
        },
        interaction: {
          type: 'choose-answer',
          prompt: 'Which animal inspired architect Alvar Aalto’s street map design for Rovaniemi?',
          options: ['Reindeer antlers', 'Arctic owl wings', 'Polar bear paws'],
          correctIndex: 0,
          feedbackText: 'Reindeer antlers! Five main avenues branch out just like antlers on Rovaniemi’s post-war map.',
        },
      },
      {
        id: 'lap-f2',
        cityId: 'lapland',
        category: 'history',
        motif: 'arctic-circle',
        title: 'Crossing the Arctic Circle (66°33′ N)',
        ukrainianExplanation: 'Село Санта-Клауса розташоване просто на лінії Полярного кола (приблизно 66°33′ пн. ш.) — далі на північ сонце взимку може не сходити цілу добу, а влітку не заходити за горизонт.',
        byLevel: {
          A1: {
            englishFact: 'Near Rovaniemi, you can step across the white Arctic Circle line! North of this line, winter days are very dark and summer nights stay sunny.',
            vocab: [
              { word: 'Arctic Circle', translationUa: 'Полярне коло' },
              { word: 'step across', translationUa: 'переступити' },
              { word: 'night', translationUa: 'ніч' },
            ],
            discussionQuestion: 'Would you like to live in a place with sunny nights in summer?',
          },
          A2: {
            englishFact: 'Santa Claus Village sits right on the Arctic Circle at roughly 66°33′ North. Visitors love jumping across the painted snowy boundary line and getting an official Arctic Circle certificate!',
            vocab: [
              { word: 'boundary', translationUa: 'межа / лінія' },
              { word: 'certificate', translationUa: 'сертифікат' },
              { word: 'roughly', translationUa: 'приблизно' },
            ],
            discussionQuestion: 'Which feels stranger: zero darkness in June or short twilight in December?',
          },
          B1: {
            englishFact: 'Located just north of central Rovaniemi along latitude ~66°33′ N, the Arctic Circle marks the southern limit where the Midnight Sun shines continuously in midsummer and Polar Night lasts in midwinter.',
            vocab: [
              { word: 'latitude', translationUa: 'широта (географічна)' },
              { word: 'continuously', translationUa: 'безперервно' },
              { word: 'midsummer', translationUa: 'середина літа' },
            ],
            discussionQuestion: 'How might living with 24-hour summer light or dark winter twilight affect sleep habits?',
          },
          B2: {
            englishFact: 'Positioned along approximately 66°33′ North latitude, Rovaniemi’s Arctic Circle boundary marks the astronomical threshold of Midnight Sun in summer and twilight Polar Night in winter—slightly shifting over decades due to Earth’s axial wobble.',
            vocab: [
              { word: 'astronomical', translationUa: 'астрономічний' },
              { word: 'threshold', translationUa: 'поріг / межа' },
              { word: 'axial', translationUa: 'осьовий' },
            ],
            discussionQuestion: 'Why do invisible geographical lines like the Arctic Circle spark such vivid human wonder?',
          },
        },
        interaction: {
          type: 'true-false',
          prompt: 'True or False? The Arctic Circle sits near 66°33′ North latitude and marks the region of Midnight Sun and winter Polar Night.',
          options: ['True', 'False'],
          correctIndex: 0,
          feedbackText: 'True! Around 66°33′ N, Earth’s tilt brings 24-hour daylight around the June solstice and sunless winter twilight days around December.',
        },
      },
      {
        id: 'lap-f3',
        cityId: 'lapland',
        category: 'history',
        motif: 'lapland-village',
        title: 'How Rovaniemi Became “Official Hometown” (2010)',
        ukrainianExplanation: 'Туристична традиція Рованіємі почалася ще після візиту Елеонори Рузвельт у 1950 році, коли збудували першу хатину на Полярному колі, а у 2010 році Рованіємі офіційно зареєструвало статус рідного міста Санти.',
        byLevel: {
          A1: {
            englishFact: 'Visitors started coming to Rovaniemi’s Arctic cabin in 1950! In 2010, Rovaniemi officially registered as Santa’s Hometown.',
            vocab: [
              { word: 'cabin', translationUa: 'дерев’яна хатина' },
              { word: 'official', translationUa: 'офіційний' },
              { word: 'visitor', translationUa: 'гість / турист' },
            ],
            discussionQuestion: 'Did you know Santa’s Village has real history back to 1950?',
          },
          A2: {
            englishFact: 'Santa tourism in Lapland started in 1950 when a tiny log cabin was built near Rovaniemi for U.S. visitor Eleanor Roosevelt. Later, in 2010, Rovaniemi gained official status as the Official Hometown of Santa Claus!',
            vocab: [
              { word: 'log cabin', translationUa: 'зруб / хатина з колод' },
              { word: 'register', translationUa: 'зареєструвати' },
              { word: 'hometown', translationUa: 'рідне місто' },
            ],
            discussionQuestion: 'Why was building one small welcome cabin in 1950 such a smart idea for Lapland?',
          },
          B1: {
            englishFact: 'Lapland’s Santa Village story began in 1950 when Rovaniemi hurriedly built a small cabin on the Arctic Circle to welcome former First Lady Eleanor Roosevelt. Decades later, in 2010, Rovaniemi officially registered its title as the Official Hometown of Santa Claus.',
            vocab: [
              { word: 'hurriedly', translationUa: 'поспіхом' },
              { word: 'decades', translationUa: 'десятиліття' },
              { word: 'title', translationUa: 'титул / статус' },
            ],
            discussionQuestion: 'How can one historic visitor transform a quiet town’s tourism forever?',
          },
          B2: {
            englishFact: 'What began in 1950 as a modest log cabin erected on the Arctic Circle within days for Eleanor Roosevelt’s post-war UNICEF inspection eventually expanded into Santa Claus Village—culminating in 2010 when Rovaniemi formally registered its status as Santa’s Official Hometown.',
            vocab: [
              { word: 'modest', translationUa: 'скромний' },
              { word: 'inspection', translationUa: 'інспекція / візит' },
              { word: 'culminate', translationUa: 'увінчатися' },
            ],
            discussionQuestion: 'How does storybook branding help remote northern economies thrive sustainably?',
          },
        },
        interaction: {
          type: 'complete-info',
          prompt: 'Complete the timeline: Rovaniemi’s first Arctic Circle welcome cabin was built in 1950 for a visit by _____.',
          options: ['Gustave Eiffel', 'Eleanor Roosevelt', 'Franz Sacher'],
          correctIndex: 1,
          feedbackText: 'Eleanor Roosevelt! That small 1950 Arctic cabin still stands near Santa Claus Village today.',
        },
      },
      {
        id: 'lap-f4',
        cityId: 'lapland',
        category: 'history',
        motif: 'reindeer',
        title: 'The Indigenous Sámi & Reindeer Culture',
        ukrainianExplanation: 'Колись і сьогодні північ Фінляндії, Норвегії, Швеції та частини регіону Лапландії є батьківщиною корінного народу саамів (Sámi), чия традиційна культура тісно пов’язана з оленярством і піснями йойк.',
        byLevel: {
          A1: {
            englishFact: 'The Indigenous Sámi people have lived across snowy northern Lapland for thousands of years, caring for reindeer herds.',
            vocab: [
              { word: 'herd', translationUa: 'стадо' },
              { word: 'traditional', translationUa: 'традиційний' },
              { word: 'north', translationUa: 'північ' },
            ],
            discussionQuestion: 'Why are reindeer so important in far northern communities?',
          },
          A2: {
            englishFact: 'Northern Lapland overlaps with Sápmi, the traditional homeland of the Indigenous Sámi people, famous for vibrant woven outfits ("gákti"), yoik folk singing, and semi-nomadic reindeer herding.',
            vocab: [
              { word: 'homeland', translationUa: 'батьківщина' },
              { word: 'herding', translationUa: 'оленярство / випас' },
              { word: 'woven', translationUa: 'тканий' },
            ],
            discussionQuestion: 'Why should visitors respect real local Indigenous culture alongside Santa tourism?',
          },
          B1: {
            englishFact: 'Lapland forms part of Sápmi, the cultural region of the Indigenous Sámi people—Europe’s northernmost recognised Indigenous group—whose heritage highlights sustainable reindeer stewardship, handcrafts, and expressive yoik vocal art.',
            vocab: [
              { word: 'stewardship', translationUa: 'дбайливе господарювання' },
              { word: 'handcraft', translationUa: 'ручне ремесло' },
              { word: 'vocal art', translationUa: 'вокальне мистецтво' },
            ],
            discussionQuestion: 'How can winter tourism support rather than overshadow Indigenous Sámi heritage?',
          },
          B2: {
            englishFact: 'Long preceding modern tourism, Sápmi—spanning northern Finland, Norway, Sweden, and the Kola Peninsula—remains home to the Indigenous Sámi people, whose intricate seasonal reindeer herding and UNESCO-valued traditions anchor genuine Arctic identity.',
            vocab: [
              { word: 'precede', translationUa: 'передувати' },
              { word: 'span', translationUa: 'охоплювати' },
              { word: 'anchor', translationUa: 'бути основою' },
            ],
            discussionQuestion: 'What distinction exists between commercial winter fantasies and living Indigenous Arctic cultures?',
          },
        },
        interaction: {
          type: 'tell-partner',
          prompt: 'Tell Your Travel Partner: Why is it important for travelers in Lapland to learn about real Sámi culture, not only Santa?',
          feedbackText: 'Share one thoughtful reason with your partner!',
        },
      },
      {
        id: 'lap-f5',
        cityId: 'lapland',
        category: 'history',
        motif: 'aurora',
        title: 'The Science Behind the Northern Lights',
        ukrainianExplanation: 'Північне сяйво (Aurora Borealis) — це не магія з мультфільму, а справжнє природне явище: сонячні частинки стикаються з газами високо в атмосфері Землі й утворюють зелені та фіолетові хвилі.',
        byLevel: {
          A1: {
            englishFact: 'The green Northern Lights are real science! Tiny light energy from the sun hits high air around Earth and glows green or purple.',
            vocab: [
              { word: 'science', translationUa: 'наука' },
              { word: 'glow', translationUa: 'світитися' },
              { word: 'purple', translationUa: 'фіолетовий' },
            ],
            discussionQuestion: 'Do you think the Northern Lights look like green ribbons in the sky?',
          },
          A2: {
            englishFact: 'Aurora Borealis happens when charged solar particles from the sun collide with oxygen and nitrogen gases high above Earth’s magnetic poles—painting emerald green or violet curtains in clear winter skies.',
            vocab: [
              { word: 'particle', translationUa: 'частинка' },
              { word: 'collide', translationUa: 'зіштовхуватися' },
              { word: 'curtain', translationUa: 'завіса' },
            ],
            discussionQuestion: 'Why do you need dark skies without clouds to see the aurora?',
          },
          B1: {
            englishFact: 'Although Finnish folklore poetically called auroras "Revontulet" (fire fox sparks), Aurora Borealis occurs when solar wind particles strike Earth’s upper atmosphere: oxygen emits bright green glow, while nitrogen can add pink or violet rims.',
            vocab: [
              { word: 'emit', translationUa: 'випромінювати' },
              { word: 'atmosphere', translationUa: 'атмосфера' },
              { word: 'spark', translationUa: 'іскра' },
            ],
            discussionQuestion: 'Do you love how Lapland has BOTH scientific explanations and the poetic "fire fox" legend?',
          },
          B2: {
            englishFact: 'Called "Revontulet" ("fox fires") in Finnish folklore after a mythical Arctic fox sweeping sparks into the sky, the Aurora Borealis results from geomagnetic storms driving solar plasma into upper-atmospheric oxygen and nitrogen ~100–300 km overhead.',
            vocab: [
              { word: 'geomagnetic', translationUa: 'геомагнітний' },
              { word: 'mythical', translationUa: 'міфічний' },
              { word: 'overhead', translationUa: 'високо над головою' },
            ],
            discussionQuestion: 'How do traditional sky myths and modern astrophysics enrich each other when stargazing?',
          },
        },
        interaction: {
          type: 'fact-or-myth',
          prompt: 'Fact or Myth? Oxygen gas high in Earth’s atmosphere creates the classic bright green glow of Aurora Borealis.',
          options: ['Real Fact!', 'Just a Myth!'],
          correctIndex: 0,
          feedbackText: 'Real Fact! Solar particles hitting oxygen molecules around 100 km up produce that famous emerald green!',
        },
      },
      {
        id: 'lap-f6',
        cityId: 'lapland',
        category: 'christmas',
        motif: 'lapland-village',
        title: 'Santa Claus Main Post Office Postmark',
        ukrainianExplanation: 'На Головній пошті Санта-Клауса біля Полярного кола щороку отримують сотні тисяч листів майже з усіх країн світу, а всі відкритки отримують унікальний арктичний штемпель.',
        byLevel: {
          A1: {
            englishFact: 'Santa’s Post Office in Rovaniemi gets hundreds of thousands of letters from children around the world every year!',
            vocab: [
              { word: 'letter', translationUa: 'лист' },
              { word: 'postcard', translationUa: 'листівка' },
              { word: 'world', translationUa: 'світ' },
            ],
            discussionQuestion: 'Who would you send a postcard to from Santa’s Post Office?',
          },
          A2: {
            englishFact: 'Run by Finland’s real postal service, Santa Claus’ Main Post Office receives letters from around 200 countries—and stamps outgoing mail with a special Arctic Circle postmark.',
            vocab: [
              { word: 'postal service', translationUa: 'поштова служба' },
              { word: 'postmark', translationUa: 'поштовий штемпель' },
              { word: 'outgoing', translationUa: 'вихідний' },
            ],
            discussionQuestion: 'How cool would it be to get an envelope stamped on the Arctic Circle?',
          },
          B1: {
            englishFact: 'Operated by Finland’s official post (Posti), Santa Claus’ Main Post Office in Rovaniemi even sorts mail into two mailboxes: an orange box for immediate dispatch and a red mailbox held until the next Christmas season.',
            vocab: [
              { word: 'immediate', translationUa: 'негайний' },
              { word: 'sort', translationUa: 'сортувати' },
              { word: 'dispatch', translationUa: 'відправка' },
            ],
            discussionQuestion: 'If you visited in July, would you drop your postcard into the immediate box or the Christmas-delay box?',
          },
          B2: {
            englishFact: 'Staffed year-round as a functioning branch of Finland’s national postal service, Santa Claus’ Main Post Office processes hundreds of thousands of letters from ~200 territories annually and applies a bespoke Arctic Circle postmark—including a red mailbox that stores cards cleanly until December.',
            vocab: [
              { word: 'functioning', translationUa: 'діючий' },
              { word: 'territory', translationUa: 'країна / територія' },
              { word: 'bespoke', translationUa: 'спеціальний / іменний' },
            ],
            discussionQuestion: 'Why does holding postcards inside a "Christmas-only mailbox" delight summer visitors so much?',
          },
        },
        interaction: {
          type: 'choose-answer',
          prompt: 'If you drop a postcard into the RED mailbox at Santa’s Post Office in Lapland, when is it delivered?',
          options: ['The very next morning', 'Held until the next Christmas season', 'Never—it stays in a museum'],
          correctIndex: 1,
          feedbackText: 'Held for Christmas! Visitors even in summer drop holiday cards into the red box for December delivery.',
        },
      },
      {
        id: 'lap-f7',
        cityId: 'lapland',
        category: 'christmas',
        motif: 'sauna',
        title: 'Joulusauna — The Sacred Christmas Eve Sauna',
        ukrainianExplanation: 'У Фінляндії перед святковою різдвяною вечерею традиційно ходять до «Joulusauna» — тихої, спокійної різдвяної сауни, щоб змити втому року та зустріти свято в чистоті й мирі.',
        byLevel: {
          A1: {
            englishFact: 'In Finland, families take a warm wooden sauna on Christmas Eve! It helps everyone feel relaxed, clean, and peaceful.',
            vocab: [
              { word: 'sauna', translationUa: 'сауна' },
              { word: 'relaxed', translationUa: 'розслаблений' },
              { word: 'peaceful', translationUa: 'спокійний' },
            ],
            discussionQuestion: 'Do you think a hot wooden sauna sounds cozy when snow falls outside?',
          },
          A2: {
            englishFact: 'Before Christmas dinner on December 24th, many Finnish families visit "Joulusauna"—an unhurried afternoon Christmas sauna symbolizing peace, freshness, and leaving winter stress behind.',
            vocab: [
              { word: 'unhurried', translationUa: 'неквапливий' },
              { word: 'stress', translationUa: 'стрес / втома' },
              { word: 'symbolize', translationUa: 'символізувати' },
            ],
            discussionQuestion: 'Why is starting Christmas with calm quietness nice before gifts and food?',
          },
          B1: {
            englishFact: 'Long considered the spiritual calm before dinner on December 24th, Finland’s Joulusauna (Christmas sauna) takes place early in the afternoon in candlelight warmth, preparing body and mind for quiet Christmas Eve celebrations.',
            vocab: [
              { word: 'candlelight', translationUa: 'світло свічок' },
              { word: 'prepare', translationUa: 'готувати' },
              { word: 'spiritual', translationUa: 'духовний / душевний' },
            ],
            discussionQuestion: 'Compare a peaceful afternoon Finnish sauna ritual with busy last-minute shopping.',
          },
          B2: {
            englishFact: 'More restorative ritual than mere bathing, Finland’s centuries-old Joulusauna marks Christmas Eve afternoon—honouring quiet reflection by birchwood steam before dusk settles and families dress neatly for festive supper.',
            vocab: [
              { word: 'restorative', translationUa: 'відновлювальний' },
              { word: 'reflection', translationUa: 'роздум / спокій' },
              { word: 'dusk', translationUa: 'сутінки' },
            ],
            discussionQuestion: 'What rituals help people slow down intentionally during hectic holiday seasons?',
          },
        },
        interaction: {
          type: 'compare-traditions',
          prompt: 'Compare Christmas Traditions: How do families in Finland get calm and ready on Christmas Eve afternoon compared to your family?',
          feedbackText: 'Share your pre-dinner family preparations with your travel partner!',
        },
      },
      {
        id: 'lap-f8',
        cityId: 'lapland',
        category: 'christmas',
        motif: 'lapland-village',
        title: 'Declaration of Christmas Peace (Turku Tradition)',
        ukrainianExplanation: 'Щороку 24 грудня опівдні у стародавньому місті Турку зачитують «Декларацію Різдвяного миру» («Joulurauha») — традицію з XIV століття, яку дивляться по телебаченню всі фіни, зокрема і в Лапландії.',
        byLevel: {
          A1: {
            englishFact: 'At 12:00 on Christmas Eve, people across Finland listen to a traditional "Christmas Peace" speech! It started over 600 years ago.',
            vocab: [
              { word: 'peace', translationUa: 'мир / спокій' },
              { word: 'noon', translationUa: 'полудень' },
              { word: 'speech', translationUa: 'промова' },
            ],
            discussionQuestion: 'What does "Christmas Peace" mean to you?',
          },
          A2: {
            englishFact: 'Every December 24 at noon, families from Lapland to Helsinki tune in to hear the historic Declaration of Christmas Peace ("Joulurauha") read aloud from Turku—a tradition dating back to the Middle Ages!',
            vocab: [
              { word: 'declaration', translationUa: 'декларація / оголошення' },
              { word: 'tune in', translationUa: 'увімкнути трансляцію' },
              { word: 'Middle Ages', translationUa: 'Середньовіччя' },
            ],
            discussionQuestion: 'Why does a 700-year-old peace announcement still touch modern families?',
          },
          B1: {
            englishFact: 'Broadcast nationwide at 12:00 PM every Christmas Eve, Finland’s Declaration of Christmas Peace (read from Brinkkala Balcony in Turku) stems from medieval Nordic custom—reminding everyone to celebrate gently and respectfully.',
            vocab: [
              { word: 'nationwide', translationUa: 'загальнонаціональний' },
              { word: 'stem from', translationUa: 'походити від' },
              { word: 'respectfully', translationUa: 'шанобливо' },
            ],
            discussionQuestion: 'Should every country have a shared quiet pause before big winter holidays begin?',
          },
          B2: {
            englishFact: 'Recited almost uninterrupted since the 1300s from Turku’s historic Brinkkala Hall balcony and watched across Lapland homes at noon on December 24, Finland’s Declaration of Christmas Peace (Joulurauha) signals the official transition from everyday hustle into tranquil holiday truce.',
            vocab: [
              { word: 'uninterrupted', translationUa: 'безперервний' },
              { word: 'truce', translationUa: 'перемир’я / спокій' },
              { word: 'transition', translationUa: 'перехід' },
            ],
            discussionQuestion: 'How do solemn public broadcasts unify distant Arctic villages and coastal cities on Christmas Eve?',
          },
        },
        interaction: {
          type: 'true-false',
          prompt: 'True or False? Finland’s Declaration of Christmas Peace tradition dates all the way back to the Middle Ages.',
          options: ['True', 'False'],
          correctIndex: 0,
          feedbackText: 'True! Its roots go back around 700 years to the 1300s.',
        },
      },
      {
        id: 'lap-f9',
        cityId: 'lapland',
        category: 'christmas',
        motif: 'arctic-circle',
        title: 'Kaamos — Blue Polar Twilight Glow',
        ukrainianExplanation: 'Взимку на півночі Лапландії настає «Каамос» (полярна ніч) — сонце не підіймається над горизонтом, але замість суцільної темряви сніг відбиває казкове блакитно-рожеве світло.',
        byLevel: {
          A1: {
            englishFact: 'During Lapland winter ("Kaamos"), snow shines pale blue and pink at lunchtime even when the sun stays hidden!',
            vocab: [
              { word: 'snow', translationUa: 'сніг' },
              { word: 'blue', translationUa: 'блакитний' },
              { word: 'hidden', translationUa: 'прихований' },
            ],
            discussionQuestion: 'Would you like taking photos in blue snow twilight?',
          },
          A2: {
            englishFact: 'Even during dark winter days called "Kaamos" in northern Lapland, clean snow reflects twilight so well that midday turns into a magical pastel blue hour instead of pitch black!',
            vocab: [
              { word: 'reflect', translationUa: 'відбивати (світло)' },
              { word: 'twilight', translationUa: 'сутінки' },
              { word: 'midday', translationUa: 'середина дня' },
            ],
            discussionQuestion: 'Why do bright outdoor lanterns look extra cozy during Kaamos twilight?',
          },
          B1: {
            englishFact: 'Known as "Kaamos" (Polar Night) in northern Lapland, winter days when the sun stays below the horizon aren’t completely black: crisp snow reflects gentle violet, rose, and cobalt-blue twilight around midday.',
            vocab: [
              { word: 'horizon', translationUa: 'горизонт' },
              { word: 'crisp', translationUa: 'свіжий / хрусткий' },
              { word: 'cobalt', translationUa: 'кобальтовий (синій)' },
            ],
            discussionQuestion: 'How do candles and fairy lights help mood during Polar Night months?',
          },
          B2: {
            englishFact: 'Far from unbroken darkness, northern Lapland’s midwinter Polar Night ("Kaamos") transforms frozen landscapes into luminous cobalt, lavender, and rose-gold twilight for several hours midday as snowpacks reflect sub-horizon sunlight.',
            vocab: [
              { word: 'luminous', translationUa: 'світлий / променистий' },
              { word: 'snowpack', translationUa: 'сніговий покрив' },
              { word: 'unbroken', translationUa: 'суцільний' },
            ],
            discussionQuestion: 'How do Arctic cultures turn minimal winter sunlight into an aesthetic celebration?',
          },
        },
        interaction: {
          type: 'guess-city',
          prompt: 'Guess the Destination! Here "Kaamos" twilight turns midday snow pastel blue and pink while lanterns glow around log cabins.',
          options: ['Sydney', 'Lapland', 'Rio de Janeiro'],
          correctIndex: 1,
          feedbackText: 'Lapland! Clean Arctic snow turns sub-horizon sunbeams into dreamy pastel blue twilight.',
        },
      },
      {
        id: 'lap-f10',
        cityId: 'lapland',
        category: 'christmas',
        motif: 'lapland-village',
        title: 'Joulupukki — Finland’s Santa Folklore',
        isLegendOrSeasonalNote: 'Finnish holiday legend & storytelling tradition',
        ukrainianExplanation: 'Фінською мовою Санту називають «Joulupukki». За старою легендою він приходить у Святвечір прямо у двері до родин і запитує: «Чи є тут чемні діти?»',
        byLevel: {
          A1: {
            englishFact: 'In Finland, Santa is called "Joulupukki"! In Finnish stories, he knocks gently on the front door on Christmas Eve instead of using the chimney.',
            vocab: [
              { word: 'knock', translationUa: 'стукати' },
              { word: 'front door', translationUa: 'вхідні двері' },
              { word: 'chimney', translationUa: 'димар' },
            ],
            discussionQuestion: 'Does knocking at the door feel friendlier than climbing down a chimney?',
          },
          A2: {
            englishFact: 'Unlike chimney-climbing legends elsewhere, traditional Finnish folklore says "Joulupukki" arrives at the front door on December 24th evening and asks warmly: "Are there any well-behaved children here?"',
            vocab: [
              { word: 'well-behaved', translationUa: 'чемний / слухняний' },
              { word: 'legend', translationUa: 'легенда' },
              { word: 'evening', translationUa: 'вечір' },
            ],
            discussionQuestion: 'How would you answer if Joulupukki knocked on your door?!',
          },
          B1: {
            englishFact: 'Known traditionally as "Joulupukki", Finland’s festive gift-bringer legend visits families in person on Christmas Eve evening—often asking gently at the doorway whether good children live inside before sharing gifts.',
            vocab: [
              { word: 'in person', translationUa: 'особисто' },
              { word: 'doorway', translationUa: 'поріг / дверний отвір' },
              { word: 'traditional', translationUa: 'традиційний' },
            ],
            discussionQuestion: 'Why do gift-bringer legends vary subtly across northern Europe?',
          },
          B2: {
            englishFact: 'Whereas Anglo-American lore depicts Santa descending chimneys unseen at night, Finnish folklore centres around "Joulupukki" knocking directly on family doors on Christmas Eve to greet household members face-to-face before presenting gifts.',
            vocab: [
              { word: 'lore', translationUa: 'народні перекази' },
              { word: 'descend', translationUa: 'спускатися' },
              { word: 'household', translationUa: 'родина / дім' },
            ],
            discussionQuestion: 'What does face-to-face doorstep arrival suggest about Finnish community warmth?',
          },
        },
        interaction: {
          type: 'tell-partner',
          prompt: 'Tell Your Travel Partner: Act out opening the door for Joulupukki when he asks "Are there well-behaved travelers here?"',
          feedbackText: 'Say one funny or polite 2-sentence answer aloud!',
        },
      },
      {
        id: 'lap-f11',
        cityId: 'lapland',
        category: 'unusual',
        motif: 'reindeer',
        title: 'Reindeer Eyes Change Colour in Winter!',
        ukrainianExplanation: 'Вчені виявили дивовижний факт: очі арктичних оленів змінюють колір — влітку вони золотаві, а взимку в полярних сутінках стають темно-синіми, щоб краще вловлювати світло.',
        byLevel: {
          A1: {
            englishFact: 'Amazing animal secret: Arctic reindeer eyes turn golden in bright summer and deep blue in dark winter to see better in snow!',
            vocab: [
              { word: 'eye', translationUa: 'око' },
              { word: 'golden', translationUa: 'золотистий' },
              { word: 'see better', translationUa: 'бачити краще' },
            ],
            discussionQuestion: 'Isn’t it amazing that an animal’s eyes can change colour with the seasons?!',
          },
          A2: {
            englishFact: 'Scientists discovered that a reflective layer behind Arctic reindeer eyes actually shifts from gold in bright summer to deep blue in winter darkness—helping them spot snow predators and food!',
            vocab: [
              { word: 'scientist', translationUa: 'науковець' },
              { word: 'shift', translationUa: 'змінюватися' },
              { word: 'predator', translationUa: 'хижак' },
            ],
            discussionQuestion: 'Why do blue winter eyes help reindeer survive Kaamos twilight?',
          },
          B1: {
            englishFact: 'Researchers found that the reflective tissue behind Arctic reindeer eyes switches seasonally from yellow-gold during sunny summer months to rich deep blue during Polar Night, dramatically boosting light sensitivity.',
            vocab: [
              { word: 'tissue', translationUa: 'тканина (біологічна)' },
              { word: 'sensitivity', translationUa: 'чутливість' },
              { word: 'boost', translationUa: 'підсилювати' },
            ],
            discussionQuestion: 'What other winter animal adaptations amaze you most?',
          },
          B2: {
            englishFact: 'Published anatomical studies confirm that Arctic reindeer (Rangifer tarandus) alter the collagen spacing inside their ocular tapetum lucidum in winter—shifting reflections from gold to deep blue to increase retinal light sensitivity in polar dusk.',
            vocab: [
              { word: 'anatomical', translationUa: 'анатомічний' },
              { word: 'ocular', translationUa: 'очний' },
              { word: 'retinal', translationUa: 'сітківки ока' },
            ],
            discussionQuestion: 'How do evolutionary adaptations remind us that Arctic habitats are dynamic ecosystems?',
          },
        },
        interaction: {
          type: 'fact-or-myth',
          prompt: 'Fact or Myth? Arctic reindeer eyes really shift from golden in summer to deep blue in winter darkness!',
          options: ['Real Fact!', 'Just a Myth!'],
          correctIndex: 0,
          feedbackText: 'Real Fact! Scientific studies confirmed seasonal blue-eye adaptation helps them see during dark polar twilight!',
        },
      },
      {
        id: 'lap-f12',
        cityId: 'lapland',
        category: 'unusual',
        motif: 'sauna',
        title: 'More Than 3 Million Saunas in Finland',
        ukrainianExplanation: 'У Фінляндії приблизно 5,5 мільйона мешканців і понад 3 мільйони саун — у середньому більше однієї сауни на кожні дві людини, включаючи сауни в кабінках гондол та будинках.',
        byLevel: {
          A1: {
            englishFact: 'Finland has around 5.5 million people and MORE than 3 million saunas! Almost every house or apartment building has one.',
            vocab: [
              { word: 'million', translationUa: 'мільйон' },
              { word: 'almost every', translationUa: 'майже кожний' },
              { word: 'building', translationUa: 'будинок' },
            ],
            discussionQuestion: 'Would you love having a warm sauna inside your apartment building in winter?',
          },
          A2: {
            englishFact: 'With roughly 5.5 million residents and over 3 million saunas nationwide, Finland loves sauna culture so deeply that saunas exist in cottages, city apartments, and even ski gondolas!',
            vocab: [
              { word: 'resident', translationUa: 'мешканець' },
              { word: 'cottage', translationUa: 'котедж / будиночок' },
              { word: 'gondola', translationUa: 'кабінка підйомника' },
            ],
            discussionQuestion: 'Which feels wilder—taking a sauna by an icy lake or inside a ski gondola?',
          },
          B1: {
            englishFact: 'Finland counts more than 3 million saunas for a population of roughly 5.5 million—earning Finnish sauna culture UNESCO intangible heritage recognition in 2020.',
            vocab: [
              { word: 'population', translationUa: 'населення' },
              { word: 'recognition', translationUa: 'визнання' },
              { word: 'count', translationUa: 'налічувати' },
            ],
            discussionQuestion: 'Why does sauna culture bring Finnish families and friends together across generations?',
          },
          B2: {
            englishFact: 'Estimating over 3 million saunas across a nation of ~5.5 million citizens—from lakeside smoke saunas to Lapland ski lifts—Finnish sauna culture earned UNESCO Intangible Cultural Heritage status in 2020 as an egalitarian space of wellbeing.',
            vocab: [
              { word: 'egalitarian', translationUa: 'рівноправний' },
              { word: 'wellbeing', translationUa: 'добробут / здоров’я' },
              { word: 'estimate', translationUa: 'оцінювати' },
            ],
            discussionQuestion: 'Why do egalitarian warmth rituals thrive in cold climates?',
          },
        },
        interaction: {
          type: 'what-surprised',
          prompt: 'What Surprised You? Finland has ~5.5 million residents and over 3 million saunas—what surprised you most about that?',
          feedbackText: 'Tell your partner whether you’d try stepping from warm Finnish sauna out onto snowy Lapland air!',
        },
      },
      {
        id: 'lap-f13',
        cityId: 'lapland',
        category: 'unusual',
        motif: 'reindeer',
        title: 'Both Male & Female Reindeer Keep Winter Antlers',
        ukrainianExplanation: 'Серед усіх оленячих північні олені унікальні тим, що роги виростають і у самців, і у самок — причому взимку самки зберігають роги довше, аби розчищати сніг у пошуках моху.',
        byLevel: {
          A1: {
            englishFact: 'Among all deer, ONLY reindeer grow antlers on BOTH boys and girls! Female reindeer keep antlers all winter to dig food out of snow.',
            vocab: [
              { word: 'male / female', translationUa: 'самець / самка' },
              { word: 'dig', translationUa: 'копати' },
              { word: 'food', translationUa: 'їжа' },
            ],
            discussionQuestion: 'Did you know female reindeer keep their winter antlers too?',
          },
          A2: {
            englishFact: 'Reindeer (caribou) are the only deer species where BOTH males and females grow antlers. Female reindeer usually keep their antlers through winter to defend prime snow-digging spots for lichen moss!',
            vocab: [
              { word: 'species', translationUa: 'вид (тварин)' },
              { word: 'defend', translationUa: 'захищати' },
              { word: 'spot', translationUa: 'місце' },
            ],
            discussionQuestion: 'Wait—if Santa’s famous sleigh flyers still have antlers on December 24, what does that suggest?!',
          },
          B1: {
            englishFact: 'Unique in the deer family, both male and female reindeer grow antlers. Because older males often shed antlers after autumn while females keep theirs through snowy spring, any sleigh-pulling reindeer wearing antlers on Christmas Eve is scientifically likely female or young!',
            vocab: [
              { word: 'shed', translationUa: 'скидати (роги)' },
              { word: 'scientifically', translationUa: 'з наукової точки зору' },
              { word: 'autumn', translationUa: 'осінь' },
            ],
            discussionQuestion: 'Doesn’t that science fun fact put a cool twist on old Rudolph stories?!',
          },
          B2: {
            englishFact: 'Reindeer stand alone among cervids because females consistently grow antlers alongside males—retaining them throughout harsh Arctic winters to clear snowdrifts for lichen while older bulls shed theirs in late autumn.',
            vocab: [
              { word: 'retain', translationUa: 'зберігати' },
              { word: 'harsh', translationUa: 'суворий' },
              { word: 'late autumn', translationUa: 'пізня осінь' },
            ],
            discussionQuestion: 'Which tiny biological facts make playful stories about winter animals even smarter?',
          },
        },
        interaction: {
          type: 'true-false',
          prompt: 'True or False? Female reindeer keep their antlers through winter while older males usually drop theirs after autumn.',
          options: ['True', 'False'],
          correctIndex: 0,
          feedbackText: 'True! That means holiday illustrations showing horned reindeer on December 24 actually match female or young reindeer!',
        },
      },
      {
        id: 'lap-f14',
        cityId: 'lapland',
        category: 'food',
        motif: 'finnish-food',
        title: 'Joulutorttu — Finnish Pinwheel Star Tarts',
        ukrainianExplanation: 'Фінські різдвяні зірочки «Joulutorttu» роблять із листкового тіста у формі чотирикутної вертушки-зірки та начиняють темним сливовим джемом або яблучним повидлом.',
        byLevel: {
          A1: {
            englishFact: 'Finnish people bake cute star-shaped pastries called "Joulutorttu". They have sweet plum jam in the middle!',
            vocab: [
              { word: 'star shape', translationUa: 'форма зірки' },
              { word: 'plum jam', translationUa: 'сливовий джем' },
              { word: 'pastry', translationUa: 'випічка' },
            ],
            discussionQuestion: 'Would you try a star tart with warm plum jam?',
          },
          A2: {
            englishFact: 'At Finnish coffee tables in December, you’ll spot "Joulutorttu"—crispy golden puff pastry folded into pinwheel stars filled with sweet spiced plum jam and dusted with icing sugar.',
            vocab: [
              { word: 'puff pastry', translationUa: 'листкове тісто' },
              { word: 'pinwheel', translationUa: 'вертушка' },
              { word: 'icing sugar', translationUa: 'цукрова пудра' },
            ],
            discussionQuestion: 'What fruit jam would you put in the middle of a star pastry?',
          },
          B1: {
            englishFact: 'Baked across Finnish homes and Lapland bakeries throughout December, Joulutorttu are flaky puff-pastry tarts neatly folded into spinning-star shapes around tangy plum jam and sprinkled with powdered sugar.',
            vocab: [
              { word: 'flaky', translationUa: 'хрусткий / шаруватий' },
              { word: 'fold', translationUa: 'складати' },
              { word: 'sprinkle', translationUa: 'посипати' },
            ],
            discussionQuestion: 'Why do star shapes appear on Christmas cakes and cookies around the globe?',
          },
          B2: {
            englishFact: 'A hallmark of Finland’s festive Advent kitchen, Joulutorttu transform laminated butter pastry squares—slit at the corners and folded into gleaming pinwheel stars—around dark stewed plum preserves.',
            vocab: [
              { word: 'laminated', translationUa: 'шаровий (тісто)' },
              { word: 'stewed', translationUa: 'проварений / тушкований' },
              { word: 'hallmark', translationUa: 'візитівка' },
            ],
            discussionQuestion: 'How do simple geometric folding tricks turn basic pastry into recognizable holiday icons?',
          },
        },
        interaction: {
          type: 'choose-answer',
          prompt: 'What fruit filling sits inside traditional Finnish Joulutorttu star pastries?',
          options: ['Spiced plum jam', 'Bananas and peanut butter', 'Green olives'],
          correctIndex: 0,
          feedbackText: 'Spiced plum jam! Crispy pastry stars with dark plum jam are a classic Finnish treat.',
        },
      },
      {
        id: 'lap-f15',
        cityId: 'lapland',
        category: 'food',
        motif: 'finnish-food',
        title: 'Riisipuuro & The Lucky Hidden Almond',
        isLegendOrSeasonalNote: 'Lighthearted Finnish family game at Christmas breakfast',
        ukrainianExplanation: 'Вранці на Різдво у Фінляндії варять теплу молочну рисову кашу («Riisipuuro») з корицею, а всередину ховають один очищений мигдаль — хто знайде його у своїй тарілці, тому за жартома чекає щасливий рік.',
        byLevel: {
          A1: {
            englishFact: 'For Christmas morning in Finland, families eat warm sweet rice porridge with cinnamon—and hide ONE almond inside the pot!',
            vocab: [
              { word: 'porridge', translationUa: 'каша' },
              { word: 'hide', translationUa: 'ховати' },
              { word: 'cinnamon', translationUa: 'кориця' },
            ],
            discussionQuestion: 'Have you ever played a lucky-food game where someone finds a hidden treat?',
          },
          A2: {
            englishFact: 'Finnish families love eating warm cinnamon rice porridge ("Riisipuuro") on Christmas Eve morning. According to playful tradition, one lucky person who finds the single hidden almond gets extra good luck next year!',
            vocab: [
              { word: 'single', translationUa: 'один-єдиний' },
              { word: 'lucky', translationUa: 'щасливий' },
              { word: 'playful', translationUa: 'жартівливий / грайливий' },
            ],
            discussionQuestion: 'Would you chew carefully so you don’t miss the lucky almond?',
          },
          B1: {
            englishFact: 'Starting December 24th warmly, Finns serve creamy Riisipuuro (rice porridge topped with butter, sugar, cinnamon, or fruit soup), hiding one blanched almond inside as a cheerful folklore game promising good fortune to whoever discovers it.',
            vocab: [
              { word: 'creamy', translationUa: 'кремовий / ніжний' },
              { word: 'fortune', translationUa: 'удача' },
              { word: 'blanched', translationUa: 'очищений (від шкірки)' },
            ],
            discussionQuestion: 'Why do fun food games bring generations together around the morning table?',
          },
          B2: {
            englishFact: 'On Christmas Eve morning across Lapland and southern Finland alike, households spoon warm milk-simmered Riisipuuro dusted with cinnamon—tucking one whole almond into the pot in a lighthearted Nordic tradition said to bestow good fortune on its finder.',
            vocab: [
              { word: 'simmer', translationUa: 'томливо варити' },
              { word: 'bestow', translationUa: 'дарувати / приносити' },
              { word: 'lighthearted', translationUa: 'легкий / веселий' },
            ],
            discussionQuestion: 'Compare Finland’s hidden almond in porridge with similar lucky baked customs in other European countries.',
          },
        },
        interaction: {
          type: 'compare-traditions',
          prompt: 'Compare Christmas Traditions: Does your country have any playful hidden-prize dish like Finland’s lucky almond in Riisipuuro?',
          feedbackText: 'Tell your partner about one lucky holiday food custom you know!',
        },
      },
    ],
    mysteries: [
      {
        id: 'lap-m1',
        cityId: 'lapland',
        motif: 'arctic-circle',
        riddleQuestion: 'Where can visitors cross a white line at 66°33′ N and mail postcards stamped straight from Santa’s Official Hometown?',
        hint: 'Look at the capital city of Finnish Lapland rebuilt in an antler-shaped street plan!',
        options: ['Rovaniemi (Santa Claus Village)', 'Vienna Town Hall', 'Bondi Beach'],
        correctIndex: 0,
        revealExplanation: 'Santa Claus Village near Rovaniemi sits right on the Arctic Circle (66°33′ N) and officially holds the 2010 hometown title!',
        revealedFactByLevel: {
          A1: 'Rovaniemi in Lapland! It sits right on the Arctic Circle!',
          A2: 'Santa Claus Village outside Rovaniemi straddles the Arctic Circle line at 66°33′ North.',
          B1: 'Registered since 2010 as Santa’s Official Hometown, Rovaniemi welcomes travelers to cross the Arctic Circle and visit Santa’s real post office.',
          B2: 'Anchoring Finnish Lapland at ~66°33′ N, Rovaniemi pairs Alvar Aalto’s antler-shaped urban plan with the Arctic Circle post office.',
        },
      },
      {
        id: 'lap-m2',
        cityId: 'lapland',
        motif: 'reindeer',
        riddleQuestion: 'Which incredible seasonal shift happens inside Arctic reindeer eyes during dark winter months?',
        hint: 'It helps them collect more light in Kaamos twilight!',
        options: ['Their eyes glow bright red like lasers', 'Their eye colour shifts from gold to deep blue', 'They grow eyebrows made of ice'],
        correctIndex: 1,
        revealExplanation: 'A reflective layer behind Arctic reindeer eyes changes from golden in summer to deep blue in winter to boost night vision!',
        revealedFactByLevel: {
          A1: 'Reindeer eyes turn deep blue in winter darkness!',
          A2: 'Arctic reindeer eyes shift from gold in summer to deep blue in winter so they see clearly in snow.',
          B1: 'Scientific researchers proved that the eye’s reflective layer adjusts spacing under winter twilight, shifting reflections to rich blue.',
          B2: 'This seasonal collagen adjustment inside the reindeer’s tapetum lucidum amplifies twilight sensitivity across dark sub-zero months.',
        },
      },
      {
        id: 'lap-m3',
        cityId: 'lapland',
        motif: 'finnish-food',
        riddleQuestion: 'What tiny surprise hides inside a pot of warm Finnish Riisipuuro rice porridge on Christmas morning?',
        hint: 'One lucky person finds a crunchy nut on their spoon!',
        options: ['A gold coin', 'One whole almond', 'A peppermint candy cane'],
        correctIndex: 1,
        revealExplanation: 'Finding the single hidden almond in Finnish Riisipuuro rice porridge playfully promises good luck for the coming year!',
        revealedFactByLevel: {
          A1: 'One hidden almond inside warm cinnamon porridge!',
          A2: 'Finnish families hide one whole almond inside the Riisipuuro pot for good luck.',
          B1: 'Spotting the lucky almond in your bowl of Christmas rice porridge brings cheerful smiles all around the breakfast table.',
          B2: 'Sharing warm Riisipuuro and hunting for the lucky blanched almond embodies cozy Nordic Christmas morning warmth.',
        },
      },
    ],
    speakingConnection: {
      title: 'Lapland Discovery Speaking Connection',
      tasks: [
        'Tell your partner three surprising facts you learned about Lapland and Finland.',
        'Compare Finland’s Joulusauna and Riisipuuro breakfast with Christmas Eve in your home.',
        'Choose between crossing the Arctic Circle, sending a red-mailbox card, or watching Kaamos twilight.',
        'Explain why Lapland feels authentic beyond fairy tales.',
      ],
      byLevel: {
        A1: 'Say 3 simple sentences: name Rovaniemi, say one reindeer or aurora fact, and name Joulutorttu or Riisipuuro food.',
        A2: 'Share 3 cool Lapland facts (like blue reindeer eyes or 3 million saunas) and explain which Lapland custom you want to try.',
        B1: 'Compare Lapland’s quiet Christmas customs (sauna, Peace Declaration, Kaamos) with energetic city celebrations, using at least 3 facts.',
        B2: 'Reflect on how real Arctic biology, Sámi heritage, Alvar Aalto architecture, and sauna hospitality shape Lapland’s genuine holiday charm.',
      },
    },
  },

  /* ===================== TOKYO (15 FACTS + 3 MYSTERIES) ===================== */
  {
    cityId: 'tokyo',
    galleryTitle: 'DID YOU KNOW? — Tokyo: A Different Christmas',
    gallerySubtitle: '15 verified Tokyo wonders, winter illuminations, festive food & 3 Tokyo secrets',
    badgeTitle: 'Tokyo Explorer Badge',
    facts: [
      {
        id: 'tok-f1',
        cityId: 'tokyo',
        category: 'history',
        motif: 'tokyo-tower',
        title: 'Tokyo Skytree — The 634-Metre Giant',
        ukrainianExplanation: 'Токійське небесне дерево (Tokyo Skytree), відкрите у 2012 році, має висоту рівно 634 метри і є найвищою телекомунікаційною вежею та найвищою спорудою Японії.',
        byLevel: {
          A1: {
            englishFact: 'Tokyo Skytree opened in 2012 and is 634 metres tall! It is the tallest tower in Japan.',
            vocab: [
              { word: 'tallest', translationUa: 'найвищий' },
              { word: 'metre', translationUa: 'метр' },
              { word: 'open', translationUa: 'відкритися' },
            ],
            discussionQuestion: 'Would you look down through the glass sky floor at 450 metres up?',
          },
          A2: {
            englishFact: 'Standing 634 metres high since 2012, Tokyo Skytree is the world’s tallest broadcasting tower. In Japanese, the numbers 6-3-4 sound like "Mu-sa-shi"—the old name of the Tokyo area!',
            vocab: [
              { word: 'broadcasting', translationUa: 'телерадіомовний' },
              { word: 'sound like', translationUa: 'звучати як' },
              { word: 'view', translationUa: 'краєвид' },
            ],
            discussionQuestion: 'Isn’t hiding an old historic name inside "634 metres" a clever design trick?',
          },
          B1: {
            englishFact: 'Completed in 2012 at a precise height of 634 metres, Tokyo Skytree serves as a modern digital broadcasting tower and earthquake-resistant landmark inspired by traditional five-storey Japanese pagodas.',
            vocab: [
              { word: 'earthquake-resistant', translationUa: 'сейсмостійкий' },
              { word: 'precise', translationUa: 'точний' },
              { word: 'pagoda', translationUa: 'пагода' },
            ],
            discussionQuestion: 'How can modern skyscrapers learn smart engineering tricks from ancient wooden pagodas?',
          },
          B2: {
            englishFact: 'Inaugurated in May 2012 at 634 metres—a number reading phonetically in traditional Japanese counting as "Musashi", Tokyo’s historic province—Tokyo Skytree incorporates a central vibration-damping pillar inspired by centuries-old timber pagodas.',
            vocab: [
              { word: 'phonetically', translationUa: 'фонетично (за звучанням)' },
              { word: 'incorporate', translationUa: 'включати / поєднувати' },
              { word: 'damping', translationUa: 'гасіння вібрацій' },
            ],
            discussionQuestion: 'How does blending ancient structural wisdom with futuristic steel express Tokyo’s identity?',
          },
        },
        interaction: {
          type: 'choose-answer',
          prompt: 'How tall is Tokyo Skytree—and why was that exact height chosen?',
          options: [
            '634 m — sounds like "Musashi", the region’s historic name',
            '300 m — same height as Big Ben',
            '999 m — lucky pizza number',
          ],
          correctIndex: 0,
          feedbackText: 'Right! 634 m ("Mu-sa-shi" in traditional Japanese wordplay) makes it Japan’s tallest structure and a clever nod to history.',
        },
      },
      {
        id: 'tok-f2',
        cityId: 'tokyo',
        category: 'history',
        motif: 'tokyo-tower',
        title: 'Tokyo Tower (1958) — Orange & White Icon',
        ukrainianExplanation: 'Збудована у 1958 році 333-метрова Токійська вежа за дизайном нагадує Ейфелеву вежу, але пофарбована в яскравий біло-помаранчевий колір за правилами авіаційної безпеки.',
        byLevel: {
          A1: {
            englishFact: 'Tokyo Tower opened in 1958! It looks a bit like Paris’s Eiffel Tower, painted bright red-orange and white for airplanes to see.',
            vocab: [
              { word: 'airplane', translationUa: 'літак' },
              { word: 'paint', translationUa: 'фарбувати' },
              { word: 'orange', translationUa: 'помаранчевий' },
            ],
            discussionQuestion: 'Which tower looks cooler at night—Paris’s golden tower or Tokyo’s orange-white tower?',
          },
          A2: {
            englishFact: 'Completed in 1958 at 333 metres, Tokyo Tower was inspired by the Eiffel Tower—yet uses bright international orange and white paint to follow aviation safety rules.',
            vocab: [
              { word: 'inspire', translationUa: 'надихнути' },
              { word: 'safety rule', translationUa: 'правило безпеки' },
              { word: 'symbol', translationUa: 'символ' },
            ],
            discussionQuestion: 'Can a functional safety rule actually make a famous building look even prettier?',
          },
          B1: {
            englishFact: 'Built in 1958 as a symbol of Japan’s post-war rebirth, 333-metre Tokyo Tower borrowed lattice inspiration from Paris’s Eiffel Tower while sporting high-visibility white and international orange stripes for air safety.',
            vocab: [
              { word: 'rebirth', translationUa: 'відродження' },
              { word: 'visibility', translationUa: 'видимість' },
              { word: 'lattice', translationUa: 'решітчаста конструкція' },
            ],
            discussionQuestion: 'Why did 1950s Tokyo want a landmark symbolizing energy and optimism?',
          },
          B2: {
            englishFact: 'Erected in 1958 to mark Japan’s rapid post-war reconstruction, the 333-metre steel Tokyo Tower adapted the Eiffel silhouette yet painted its frame international orange and white in compliance with aviation visibility standards.',
            vocab: [
              { word: 'reconstruction', translationUa: 'відбудова' },
              { word: 'silhouette', translationUa: 'силует' },
              { word: 'compliance', translationUa: 'відповідність (нормам)' },
            ],
            discussionQuestion: 'How do iconic towers evolve once newer taller structures like Skytree appear nearby?',
          },
        },
        interaction: {
          type: 'true-false',
          prompt: 'True or False? Tokyo Tower is painted bright orange and white mainly to follow aviation visibility safety rules.',
          options: ['True', 'False'],
          correctIndex: 0,
          feedbackText: 'True! The cheerful white and international orange stripes follow strict aviation safety regulations.',
        },
      },
      {
        id: 'tok-f3',
        cityId: 'tokyo',
        category: 'history',
        motif: 'shibuya',
        title: 'Shibuya Scramble Crossing',
        ukrainianExplanation: 'Знаменитий діагональний перехід у районі Сібуя (Shibuya Crossing) — найзавантаженіший пішохідний перехід у світі: коли всі світлофори червоні для авто, одночасно можуть іти тисячі людей.',
        byLevel: {
          A1: {
            englishFact: 'Shibuya Crossing is the busiest street crossing in the world! Hundreds or thousands of people walk across at the same time in every direction.',
            vocab: [
              { word: 'busy', translationUa: 'жвавий / завантажений' },
              { word: 'crossing', translationUa: 'пішохідний перехід' },
              { word: 'direction', translationUa: 'напрямок' },
            ],
            discussionQuestion: 'Would it be exciting or scary to cross Shibuya at rush hour?',
          },
          A2: {
            englishFact: 'At Shibuya Scramble Crossing outside Shibuya Station, cars stop in all directions at once so up to a couple thousand pedestrians can walk smoothly across diagonal stripes together.',
            vocab: [
              { word: 'pedestrian', translationUa: 'пішохід' },
              { word: 'diagonal', translationUa: 'діагональний' },
              { word: 'smoothly', translationUa: 'плавно' },
            ],
            discussionQuestion: 'How do thousands of walkers cross without bumping into each other?',
          },
          B1: {
            englishFact: 'Recognised globally as the busiest pedestrian scramble crossing, Tokyo’s Shibuya intersection halts vehicles in every lane simultaneously—allowing wave after wave of orderly commuters and visitors to cross from all corners.',
            vocab: [
              { word: 'halt', translationUa: 'зупиняти' },
              { word: 'intersection', translationUa: 'перехрестя' },
              { word: 'orderly', translationUa: 'організований / спокійний' },
            ],
            discussionQuestion: 'Why does Shibuya Crossing look chaotic from above yet feel surprisingly calm on street level?',
          },
          B2: {
            englishFact: 'Celebrated worldwide as the quintessential icon of modern urban flow, Tokyo’s Shibuya Scramble stops vehicular traffic in all directions concurrently—letting waves of up to 2,500 pedestrians per green cycle weave safely across without collision.',
            vocab: [
              { word: 'quintessential', translationUa: 'еталонний / класичний' },
              { word: 'concurrently', translationUa: 'одночасно' },
              { word: 'weave', translationUa: 'лавірувати / пробиратися' },
            ],
            discussionQuestion: 'What unspoken social etiquette keeps massive public transit spaces calm in Japanese cities?',
          },
        },
        interaction: {
          type: 'what-would-you-do',
          prompt: 'What Would You Do? You’re standing at Shibuya Crossing under giant glowing winter screens—would you watch from a 2nd-floor window first or dive right into the scramble?',
          feedbackText: 'Tell your partner your Shibuya plan and why!',
        },
      },
      {
        id: 'tok-f4',
        cityId: 'tokyo',
        category: 'history',
        motif: 'new-year',
        title: 'From Castle Town Edo to Tokyo (1868)',
        ukrainianExplanation: 'До 1868 року Токіо називалося «Едо» (Edo) і було рибальським містечком, яке виросло в центр самурайського уряду, поки імператор не переніс сюди столицю та не перейменував місто на «Східну столицю» — Токіо.',
        byLevel: {
          A1: {
            englishFact: 'Before 1868, Tokyo had a shorter name: "Edo"! Then the capital moved there and got the name Tokyo, meaning "Eastern Capital".',
            vocab: [
              { word: 'capital', translationUa: 'столиця' },
              { word: 'east', translationUa: 'схід' },
              { word: 'rename', translationUa: 'перейменувати' },
            ],
            discussionQuestion: 'Did you know Tokyo actually means "Eastern Capital"?',
          },
          A2: {
            englishFact: 'Until 1868, Japan’s modern capital was called Edo. When Emperor Meiji moved the imperial court from Kyoto eastward, Edo became "Tokyo"—which literally means "Eastern Capital"!',
            vocab: [
              { word: 'court', translationUa: 'імператорський двір' },
              { word: 'move', translationUa: 'перенести' },
              { word: 'literally', translationUa: 'буквально' },
            ],
            discussionQuestion: 'Why do old castle walls and calm temples still sit beside modern Tokyo glass towers?',
          },
          B1: {
            englishFact: 'Formerly the seat of the Tokugawa shogunate under the name Edo, the city grew into a thriving cultural metropolis of over a million inhabitants by the 18th century—until 1868 when it became the imperial capital and was renamed Tokyo ("Eastern Capital").',
            vocab: [
              { word: 'thriving', translationUa: 'квітучий' },
              { word: 'inhabitant', translationUa: 'мешканець' },
              { word: 'former', translationUa: 'колишній' },
            ],
            discussionQuestion: 'What happens to old traditions when a historic city grows into a giant modern hub?',
          },
          B2: {
            englishFact: 'Originating as the fishing village of Edo before flourishing as the political headquarters of the Tokugawa shogunate (1603–1867), the metropolis was formally designated Japan’s imperial seat in 1868 and christened "Tokyo"—meaning "Eastern Capital" relative to Kyoto.',
            vocab: [
              { word: 'flourish', translationUa: 'розквітати' },
              { word: 'designate', translationUa: 'призначати / визначати' },
              { word: 'relative to', translationUa: 'відносно' },
            ],
            discussionQuestion: 'Look at Kyoto vs. Tokyo—notice how swapping syllables turns "Western/Imperial Capital" into "Eastern Capital"!',
          },
        },
        interaction: {
          type: 'complete-info',
          prompt: 'Complete the history fact: Before 1868, Tokyo was called _____, and its modern name means "Eastern Capital".',
          options: ['Edo', 'Osaka', 'Sapporo'],
          correctIndex: 0,
          feedbackText: 'Edo! In 1868, the city was renamed Tokyo ("Eastern Capital").',
        },
      },
      {
        id: 'tok-f5',
        cityId: 'tokyo',
        category: 'history',
        motif: 'shibuya',
        title: 'The Shinkansen Bullet Train (1964)',
        ukrainianExplanation: 'Перша у світі швидкісна залізниця «Сінкансен» (Shinkansen) відкрилася між Токіо та Осакою в жовтні 1964 року перед Олімпіадою в Токіо й стала світовим зразком точності.',
        byLevel: {
          A1: {
            englishFact: 'In 1964, Tokyo opened the super-fast "Shinkansen" bullet train! These fast sleek trains arrive right on time.',
            vocab: [
              { word: 'bullet train', translationUa: 'швидкісний поїзд' },
              { word: 'on time', translationUa: 'вчасно' },
              { word: 'fast', translationUa: 'швидкий' },
            ],
            discussionQuestion: 'Would you like to ride a 300 km/h bullet train from Tokyo?',
          },
          A2: {
            englishFact: 'Launched in October 1964 right before the Tokyo Olympics, Japan’s Shinkansen was the world’s first high-speed railway line—famous for comfort, speed, and amazing punctuality.',
            vocab: [
              { word: 'launch', translationUa: 'запустити' },
              { word: 'railway', translationUa: 'залізниця' },
              { word: 'punctuality', translationUa: 'пунктуальність' },
            ],
            discussionQuestion: 'Do fast clean trains make travelling across a country easier than flying?',
          },
          B1: {
            englishFact: 'Opening between Tokyo and Shin-Osaka in October 1964 ahead of the Tokyo Olympic Games, the Tōkaidō Shinkansen pioneered dedicated high-speed rail travel and reshaped how Japan connected major cities cleanly.',
            vocab: [
              { word: 'dedicated', translationUa: 'виділений (колія)' },
              { word: 'pioneer', translationUa: 'започаткувати' },
              { word: 'reshape', translationUa: 'змінити' },
            ],
            discussionQuestion: 'How do ultra-reliable high-speed trains change how people choose between short flights and rail?',
          },
          B2: {
            englishFact: 'Inaugurated on October 1, 1964—nine days before Tokyo hosted Asia’s first Olympic Games—the Tōkaidō Shinkansen revolutionized global mass transit, combining aerodynamic engineering with remarkably safe, zero-passenger-fatality operations.',
            vocab: [
              { word: 'aerodynamic', translationUa: 'аеродинамічний' },
              { word: 'revolutionize', translationUa: 'докорінно змінити' },
              { word: 'transit', translationUa: 'транспорт / перевезення' },
            ],
            discussionQuestion: 'Why does punctual public rail transform daily productivity and climate sustainability?',
          },
        },
        interaction: {
          type: 'guess-city',
          prompt: 'Guess the City! In October 1964, just before hosting the Olympics, this city launched the world’s first Shinkansen bullet train line.',
          options: ['Tokyo', 'Sydney', 'New York'],
          correctIndex: 0,
          feedbackText: 'Tokyo! The Tōkaidō Shinkansen started running between Tokyo and Osaka in October 1964.',
        },
      },
      {
        id: 'tok-f6',
        cityId: 'tokyo',
        category: 'christmas',
        motif: 'japanese-lights',
        title: 'Why Dec 25 Is Not a Public Holiday in Japan',
        ukrainianExplanation: 'У Японії християнство сповідує лише невелика частка населення, тому 25 грудня — це звичайний робочий і шкільний день, але люди все одно прикрашають вулиці яскравими вогнями й святкують ввечері.',
        byLevel: {
          A1: {
            englishFact: 'In Japan, December 25 is a normal school and work day—not a national holiday! Yet people still put up pretty winter lights everywhere.',
            vocab: [
              { word: 'work day', translationUa: 'робочий день' },
              { word: 'national holiday', translationUa: 'державне свято' },
              { word: 'everywhere', translationUa: 'усюди' },
            ],
            discussionQuestion: 'Is it surprising that people celebrate Christmas lights on a normal work day?',
          },
          A2: {
            englishFact: 'Because only a small percentage of people in Japan are Christian, December 25 is not an official public holiday. Instead, Tokyo celebrates Christmas as a joyful seasonal festival of lights, gifts, and cake!',
            vocab: [
              { word: 'percentage', translationUa: 'відсоток' },
              { word: 'official', translationUa: 'офіційний' },
              { word: 'seasonal', translationUa: 'сезонний' },
            ],
            discussionQuestion: 'How does celebrating Christmas as a cheerful festival differ from a family holiday week?',
          },
          B1: {
            englishFact: 'Although December 25 is a regular workday in Japan rather than a national public holiday, Tokyo embraces Christmas culturally—turning stations, parks, and cafés into glowing winter destinations filled with lights and treats.',
            vocab: [
              { word: 'embrace', translationUa: 'приймати з радістю' },
              { word: 'regular', translationUa: 'звичайний' },
              { word: 'culturally', translationUa: 'культурно' },
            ],
            discussionQuestion: 'Why do cultural celebrations often spread beyond their original religious roots?',
          },
          B2: {
            englishFact: 'With Christians representing roughly 1–2% of Japan’s population, December 25 remains an ordinary business day rather than a statutory public holiday—yet Tokyo enthusiastically adopts Christmas aesthetics as a secular celebration of romance, friendship, and winter illumination.',
            vocab: [
              { word: 'statutory', translationUa: 'установлений законом' },
              { word: 'secular', translationUa: 'світський' },
              { word: 'aesthetics', translationUa: 'естетика' },
            ],
            discussionQuestion: 'In Japan, winter’s biggest family holiday falls at New Year—does knowing that clarify Tokyo’s December mood?',
          },
        },
        interaction: {
          type: 'true-false',
          prompt: 'True or False? December 25 is an official day off from work and school across all of Japan.',
          options: ['True', 'False'],
          correctIndex: 1,
          feedbackText: 'False! December 25 is a normal workday in Japan—Japan’s biggest multi-day family holiday arrives at New Year (Shōgatsu)!',
        },
      },
      {
        id: 'tok-f7',
        cityId: 'tokyo',
        category: 'christmas',
        motif: 'japanese-lights',
        title: 'Spectacular Tokyo Winter Illuminations',
        isLegendOrSeasonalNote: 'Illumination districts & themes update each winter season',
        ukrainianExplanation: 'Токіо славиться грандіозними зимовими світловими шоу («Illuminations») у районах Роппонгі, Маруноуті та Сіодоме — мільйони світлодіодних вогників часто горять із листопада аж до лютого.',
        byLevel: {
          A1: {
            englishFact: 'Tokyo has amazing winter lights! Walk along Roppongi or Marunouchi streets and see millions of blue and golden LED bulbs.',
            vocab: [
              { word: 'bulb', translationUa: 'лампочка' },
              { word: 'golden', translationUa: 'золотий' },
              { word: 'amazing', translationUa: 'дивовижний' },
            ],
            discussionQuestion: 'Which light colour looks nicest in winter—champagne gold or starry blue?',
          },
          A2: {
            englishFact: 'Across Tokyo districts like Marunouchi, Roppongi Hills, and Omotesando, millions of energy-saving LED bulbs light up trees and walkways—many staying lit past Christmas into winter February!',
            vocab: [
              { word: 'walkway', translationUa: 'пішохідна доріжка' },
              { word: 'district', translationUa: 'район' },
              { word: 'past', translationUa: 'після / довше за' },
            ],
            discussionQuestion: 'Why is keeping winter lights on into January and February cheerful in cold cities?',
          },
          B1: {
            englishFact: 'Tokyo’s famous "Winter Illuminations" transform boulevards like Marunouchi Naka-dori and Roppongi Keyakizaka into glowing art corridors—often synchronized to soft music from November until late winter, depending on each year’s schedule.',
            vocab: [
              { word: 'corridor', translationUa: 'коридор / алея' },
              { word: 'transform', translationUa: 'перетворювати' },
              { word: 'schedule', translationUa: 'розклад' },
            ],
            discussionQuestion: 'Do outdoor light art shows feel more exciting than indoor holiday decorations?',
          },
          B2: {
            englishFact: 'Extending well beyond December 25, Tokyo’s celebrated Winter Illuminations—spanning Marunouchi’s champagne-gold avenues, Roppongi’s skyline vistas, and Omotesando’s lined zelkova trees—showcase cutting-edge LED choreography whose exact dates vary each season.',
            vocab: [
              { word: 'extend', translationUa: 'продовжуватися' },
              { word: 'cutting-edge', translationUa: 'передовий / новітній' },
              { word: 'choreography', translationUa: 'хореографія (світла)' },
            ],
            discussionQuestion: 'How do winter light districts turn cold urban commutes into evening shared experiences?',
          },
        },
        interaction: {
          type: 'would-you-visit',
          prompt: 'Would You Like to Visit? Would you stroll under champagne-gold trees in Marunouchi or blue-white lights looking toward Tokyo Tower?',
          feedbackText: 'Describe your favourite lighting vibe to your partner!',
        },
      },
      {
        id: 'tok-f8',
        cityId: 'tokyo',
        category: 'christmas',
        motif: 'japanese-lights',
        title: 'A Romantic & Friends’ Eve Celebration',
        ukrainianExplanation: 'На відміну від західних країн, де Святвечір зазвичай проводять вдома в сімейному колі, у Японії 24 грудня часто нагадує День святого Валентина — друзі та закохані гуляють під вогнями та вечеряють у ресторанах.',
        byLevel: {
          A1: {
            englishFact: 'In Japan, Christmas Eve is often a happy evening for best friends and couples to walk under lights and share sweet cake together!',
            vocab: [
              { word: 'couple', translationUa: 'пара (закоханих)' },
              { word: 'friends', translationUa: 'друзі' },
              { word: 'share', translationUa: 'ділитися' },
            ],
            discussionQuestion: 'Who do you like spending Christmas Eve evening with most?',
          },
          A2: {
            englishFact: 'While Western families usually spend Christmas Eve quietly at home, December 24 in Tokyo feels almost like a sparkling winter Valentine’s Day—friends and couples book nice dinners and view illuminations!',
            vocab: [
              { word: 'book', translationUa: 'забронювати' },
              { word: 'quietly', translationUa: 'тихо / спокійно' },
              { word: 'sparkling', translationUa: 'сяючий' },
            ],
            discussionQuestion: 'Does celebrating outside with city lights sound fun compared to staying home in pyjamas?',
          },
          B1: {
            englishFact: 'Instead of quiet family gatherings, December 24th in Japan evolved into an upbeat social evening resembling Valentine’s Day—when friends exchange small gifts and couples dine out beneath glittering winter lights.',
            vocab: [
              { word: 'evolve', translationUa: 'розвинутися / стати' },
              { word: 'resemble', translationUa: 'нагадувати' },
              { word: 'exchange', translationUa: 'обмінюватися' },
            ],
            discussionQuestion: 'Why do you think Japan kept Christmas Eve lively and social while keeping New Year’s peaceful and family-focused?',
          },
          B2: {
            englishFact: 'Historically shaped by post-war commercial culture, Christmas Eve in Tokyo functions largely as a bright social and romantic occasion—leaving deep ancestral and family traditions anchored instead in quiet Shōgatsu (New Year) homecomings.',
            vocab: [
              { word: 'ancestral', translationUa: 'родинний / предків' },
              { word: 'occasion', translationUa: 'подія / нагода' },
              { word: 'homecoming', translationUa: 'повернення додому' },
            ],
            discussionQuestion: 'Notice how nicely Tokyo separates lively festive lights (Dec 24) from reflective family time (Jan 1)!',
          },
        },
        interaction: {
          type: 'compare-traditions',
          prompt: 'Compare Christmas Traditions: Contrast Tokyo’s lively Christmas Eve out with friends against typical home-based family evenings.',
          feedbackText: 'Explain which tradition appeals to you more or how to combine both!',
        },
      },
      {
        id: 'tok-f9',
        cityId: 'tokyo',
        category: 'christmas',
        motif: 'new-year',
        title: 'Ōmisoka & The 108 New Year Temple Bells',
        ukrainianExplanation: 'Головне родинне зимове свято Японії — Новий рік (Шогацу). У новорічну ніч («Ōmisoka») в буддійських храмах б’ють у великі дзвони 108 разів («Joya no Kane»), щоб символічно залишити старі турботи позаду.',
        byLevel: {
          A1: {
            englishFact: 'In Japan, New Year is the biggest family winter holiday! On New Year’s Eve night, temple bells ring gently 108 times.',
            vocab: [
              { word: 'temple', translationUa: 'храм' },
              { word: 'holiday', translationUa: 'свято' },
              { word: 'ring', translationUa: 'дзвонити' },
            ],
            discussionQuestion: 'Would you like listening to quiet peaceful temple bells at midnight instead of loud fireworks?',
          },
          A2: {
            englishFact: 'Japan’s largest family holiday is Shōgatsu (New Year). On December 31 ("Ōmisoka"), Buddhist temples softly ring a giant bell 108 times ("Joya no Kane") to clear away 108 human worries before January 1!',
            vocab: [
              { word: 'clear away', translationUa: 'розвіяти / очистити' },
              { word: 'worry', translationUa: 'турбота / слабкість' },
              { word: 'quiet', translationUa: 'тихий' },
            ],
            discussionQuestion: 'What worries would you leave behind as the 108th bell rang?',
          },
          B1: {
            englishFact: 'For most Japanese families, New Year (Shōgatsu) holds the cozy homecoming feeling of Christmas in the West. On Ōmisoka (Dec 31), Buddhist temples strike bronze bells 108 times in the "Joya no Kane" ceremony symbolizing a fresh clean start.',
            vocab: [
              { word: 'ceremony', translationUa: 'церемонія' },
              { word: 'fresh start', translationUa: 'новий початок' },
              { word: 'bronze', translationUa: 'бронзовий' },
            ],
            discussionQuestion: 'Why does ringing 108 slow meditative bell strokes feel so different from popping champagne?',
          },
          B2: {
            englishFact: 'Reaching its spiritual peak on Ōmisoka (December 31), Japan’s Shōgatsu season honours calm reflection rather than wild street parties: Buddhist temples toll bronze bells 108 times ("Joya no Kane"), symbolically releasing 108 earthly desires ahead of the first dawn.',
            vocab: [
              { word: 'spiritual', translationUa: 'духовний' },
              { word: 'desire', translationUa: 'земне бажання / спокуса' },
              { word: 'dawn', translationUa: 'світанок' },
            ],
            discussionQuestion: 'Compare acoustic calm in Joya no Kane temple bells with loud countdown parties worldwide.',
          },
        },
        interaction: {
          type: 'choose-answer',
          prompt: 'How many times do Japanese Buddhist temples traditionally ring their bell on New Year’s Eve ("Joya no Kane")?',
          options: ['12 times', '50 times', '108 times'],
          correctIndex: 2,
          feedbackText: '108 times! Symbolizing leaving behind 108 human worries for a peaceful New Year.',
        },
      },
      {
        id: 'tok-f10',
        cityId: 'tokyo',
        category: 'christmas',
        motif: 'new-year',
        title: 'Hatsumōde — First Shrine Visit of the Year',
        ukrainianExplanation: 'У перші дні січня мільйони мешканців Токіо здійснюють «Хацумоде» (Hatsumōde) — перший візит нового року до синтоїстського святилища або храму, щоб загадати добрі побажання та витягнути паперове передбачення («omikuji»).',
        byLevel: {
          A1: {
            englishFact: 'In early January, families in Tokyo visit old shrines ("Hatsumōde") to make kind wishes for health and happy school days!',
            vocab: [
              { word: 'shrine', translationUa: 'святилище' },
              { word: 'wish', translationUa: 'бажання' },
              { word: 'health', translationUa: 'здоров’я' },
            ],
            discussionQuestion: 'What good wish would you make for your family in January?',
          },
          A2: {
            englishFact: 'During the first three days of January ("Hatsumōde"), millions visit Tokyo shrines like Meiji Jingu wearing warm coats or kimonos, clapping twice and picking lucky paper fortunes ("omikuji").',
            vocab: [
              { word: 'fortune', translationUa: 'передбачення / удача' },
              { word: 'kimono', translationUa: 'кімоно' },
              { word: 'lucky', translationUa: 'щасливий' },
            ],
            discussionQuestion: 'What happens if someone draws a less-lucky fortune strip? (Hint: they tie it onto a rack to leave bad luck behind!)',
          },
          B1: {
            englishFact: 'During Hatsumōde—the year’s first visit to a Shinto shrine or Buddhist temple—millions gather quietly at landmarks like Tokyo’s Meiji Shrine to make New Year wishes and draw "omikuji" fortune slips.',
            vocab: [
              { word: 'gather', translationUa: 'збиратися' },
              { word: 'landmark', translationUa: 'знакова пам’ятка' },
              { word: 'slip', translationUa: 'паперова смужка' },
            ],
            discussionQuestion: 'Isn’t tying away bad-luck fortune paper at the shrine such a hopeful idea?',
          },
          B2: {
            englishFact: 'Drawing millions to forested precincts like Tokyo’s Meiji Jingu between January 1 and 3, Hatsumōde marks Japan’s annual New Year shrine pilgrimage—blending respectful seasonal gratitude with drawing omikuji fortune slips and purchasing protective charms.',
            vocab: [
              { word: 'precinct', translationUa: 'територія святилища' },
              { word: 'pilgrimage', translationUa: 'паломництво / візит' },
              { word: 'charm', translationUa: 'оберіг / талісман' },
            ],
            discussionQuestion: 'How do peaceful woodland shrines inside megacities like Tokyo preserve cultural grounding?',
          },
        },
        interaction: {
          type: 'tell-partner',
          prompt: 'Tell Your Travel Partner: Make up one positive "omikuji" good-fortune slip wish to give your friend for the New Year!',
          feedbackText: 'Share your positive fortune message in English!',
        },
      },
      {
        id: 'tok-f11',
        cityId: 'tokyo',
        category: 'unusual',
        motif: 'kfc-cake',
        title: 'How a 1974 Ad Made Fried Chicken a Christmas Habit',
        ukrainianExplanation: 'Смажена курка KFC на Різдво в Японії — справжній феномен! У 1974 році вдала маркетингова кампанія «Kurisumasu ni wa Kentakkii!» переконала мільйони сімей бронювати святкові відерця за кілька тижнів наперед.',
        byLevel: {
          A1: {
            englishFact: 'Surprise! Many Japanese families eat fried chicken from KFC on Christmas Eve! A smart TV ad started this fun habit in 1974.',
            vocab: [
              { word: 'fried chicken', translationUa: 'смажена курка' },
              { word: 'TV ad', translationUa: 'реклама' },
              { word: 'habit', translationUa: 'звичка' },
            ],
            discussionQuestion: 'Would you eat crispy fried chicken for a special Christmas dinner?',
          },
          A2: {
            englishFact: 'Believe it or not, millions of households in Japan pre-order buckets of KFC fried chicken weeks before December 24! It began with a clever 1974 marketing campaign called "Kentucky for Christmas!"',
            vocab: [
              { word: 'pre-order', translationUa: 'попередньо замовляти' },
              { word: 'bucket', translationUa: 'відерце' },
              { word: 'campaign', translationUa: 'рекламна кампанія' },
            ],
            discussionQuestion: 'Why did easy oven-free party chicken become so popular when most Japanese kitchens lacked big ovens?',
          },
          B1: {
            englishFact: 'One of modern marketing’s strangest successes, Japan’s Christmas fried chicken craze traces straight to a 1974 KFC campaign ("Kurisumasu ni wa Kentakkii!"). Because traditional ovens for whole roast turkeys were rare in Tokyo homes, crispy party buckets caught on hugely!',
            vocab: [
              { word: 'craze', translationUa: 'захоплення / бум' },
              { word: 'catch on', translationUa: 'стати популярним' },
              { word: 'rare', translationUa: 'рідкісний' },
            ],
            discussionQuestion: 'Did practical home-kitchen size help a clever commercial turn into a lasting cultural habit?',
          },
          B2: {
            englishFact: 'Born from KFC Japan’s 1974 "Kurisumasu ni wa Kentakkii!" campaign rather than ancient custom, eating fried chicken on December 24 grew into an annual ritual—aided practically by compact Japanese kitchens lacking Western turkey-sized roasting ovens.',
            vocab: [
              { word: 'compact', translationUa: 'компактний' },
              { word: 'annual ritual', translationUa: 'щорічний ритуал' },
              { word: 'roasting', translationUa: 'запікання' },
            ],
            discussionQuestion: 'Where is the boundary between spontaneous folk custom and clever modern branding?',
          },
        },
        interaction: {
          type: 'fact-or-myth',
          prompt: 'Fact or Myth? Millions of families in Japan actually pre-order KFC fried chicken buckets for Christmas Eve thanks to a 1974 ad campaign.',
          options: ['Real Fact!', 'Just a Myth!'],
          correctIndex: 0,
          feedbackText: 'Real Fact! Many families reserve holiday chicken boxes weeks ahead in December!',
        },
      },
      {
        id: 'tok-f12',
        cityId: 'tokyo',
        category: 'unusual',
        motif: 'japanese-lights',
        title: 'Hot Drinks & Corn Soup from Street Vending Machines',
        ukrainianExplanation: 'Взимку на вулицях Токіо стоять мільйони автоматів із напоями — натиснеш червону кнопку і отримаєш обпікаюче гарячу банку зеленого чаю, солодкої кави або навіть гарячого кукурудзяного супу!',
        byLevel: {
          A1: {
            englishFact: 'Tokyo street vending machines don’t only sell cold soda—press a red button in winter and out drops hot green tea or hot corn soup in a can!',
            vocab: [
              { word: 'vending machine', translationUa: 'торговий автомат' },
              { word: 'can', translationUa: 'бляшанка / баночка' },
              { word: 'corn soup', translationUa: 'кукурудзяний суп' },
            ],
            discussionQuestion: 'Would you drink hot sweet corn soup from a metal can on a cold evening?',
          },
          A2: {
            englishFact: 'In chilly December Tokyo, thousands of street vending machines use blue labels for cold drinks and RED labels for piping-hot cans—including roasted tea, milk tea, and creamy corn potage soup!',
            vocab: [
              { word: 'label', translationUa: 'етикетка / напис' },
              { word: 'piping-hot', translationUa: 'гарячий як окріп' },
              { word: 'drop out', translationUa: 'випадати' },
            ],
            discussionQuestion: 'Isn’t holding a warm metal tea can in cold hands while walking a brilliant winter idea?',
          },
          B1: {
            englishFact: 'Japan boasts one of the highest vending-machine densities worldwide. During Tokyo’s cold winter nights, red-labelled slots dispense heated cans of hojicha tea, cocoa, and rich corn potage—doubling as cozy pocket hand-warmers!',
            vocab: [
              { word: 'density', translationUa: 'щільність / кількість' },
              { word: 'dispense', translationUa: 'видавати' },
              { word: 'hand-warmer', translationUa: 'грілка для рук' },
            ],
            discussionQuestion: 'Why do spotless, reliable street vending machines thrive in low-vandalism Tokyo neighbourhoods?',
          },
          B2: {
            englishFact: 'Japan’s ubiquitous, meticulously maintained street vending machines switch half their shelves to heated offerings every winter—marking hot cocoa, green tea, and canned corn potage soup in red so chilled commuters can warm both hands and stomachs instantly.',
            vocab: [
              { word: 'ubiquitous', translationUa: 'повсюдний' },
              { word: 'meticulously', translationUa: 'ретельно / бездоганно' },
              { word: 'commuter', translationUa: 'пасажир (що їздить щодня)' },
            ],
            discussionQuestion: 'How does everyday street convenience reflect trust and public maintenance culture in Japan?',
          },
        },
        interaction: {
          type: 'what-surprised',
          prompt: 'What Surprised You? You can buy steaming hot corn soup in a metal can from a Tokyo street vending machine at midnight!',
          feedbackText: 'Tell your partner which red-button hot drink or soup you would press first!',
        },
      },
      {
        id: 'tok-f13',
        cityId: 'tokyo',
        category: 'unusual',
        motif: 'shibuya',
        title: 'Train Timetables Checked to the Second',
        ukrainianExplanation: 'Японські потяги відомі феноменальною точністю: якщо приміський потяг у Токіо спізниться хоча б на кілька хвилин, провідник перепрошує і навіть видає пасажирам довідки про запізнення для роботи чи школи.',
        byLevel: {
          A1: {
            englishFact: 'Tokyo trains are famous for being super on time! If a train is even 5 minutes late, stations can give workers a small excuse slip!',
            vocab: [
              { word: 'late', translationUa: 'запізнений' },
              { word: 'slip', translationUa: 'довідка / талончик' },
              { word: 'train driver', translationUa: 'машиніст' },
            ],
            discussionQuestion: 'Have you ever waited a long time for a delayed bus or train?',
          },
          A2: {
            englishFact: 'Railways in Tokyo run so accurately that even minor 5-minute delays prompt polite loudspeaker apologies and optional paper delay certificates ("chien-shōmeisho") for students and commuters!',
            vocab: [
              { word: 'accurate', translationUa: 'точний' },
              { word: 'apology', translationUa: 'вибачення' },
              { word: 'delay', translationUa: 'затримка' },
            ],
            discussionQuestion: 'Imagine how different commuting feels when everyone expects exact second-level timing!',
          },
          B1: {
            englishFact: 'Japan’s commuter and Shinkansen networks maintain extraordinary punctuality. When rare delays happen in Tokyo, station attendants hand out official delay slips ("chien-shōmeisho") so passengers aren’t blamed at work or school.',
            vocab: [
              { word: 'attendant', translationUa: 'працівник станції' },
              { word: 'blame', translationUa: 'звинувачувати' },
              { word: 'extraordinary', translationUa: 'надзвичайний' },
            ],
            discussionQuestion: 'Why does extreme reliability encourage millions of people to give up private cars in Tokyo?',
          },
          B2: {
            englishFact: 'Tokyo’s sprawling rail ecosystem runs with razor-sharp precision; on rare occasions when a commuter line slips even a few minutes behind timetable, staff politely issue "chien-shōmeisho" certificates documenting the delay for schools and employers.',
            vocab: [
              { word: 'sprawling', translationUa: 'розлогий / величезний' },
              { word: 'razor-sharp', translationUa: 'бездоганно точний' },
              { word: 'document', translationUa: 'документувати' },
            ],
            discussionQuestion: 'What cultural habits and technical investments make second-by-second rail timing sustainable?',
          },
        },
        interaction: {
          type: 'true-false',
          prompt: 'True or False? Tokyo train stations hand out official paper delay certificates even for minor commuter delays.',
          options: ['True', 'False'],
          correctIndex: 0,
          feedbackText: 'True! "Chien-shōmeisho" certificates let passengers prove why they were a few minutes late!',
        },
      },
      {
        id: 'tok-f14',
        cityId: 'tokyo',
        category: 'food',
        motif: 'kfc-cake',
        title: 'Japanese Strawberry Christmas Cake',
        ukrainianExplanation: 'Головний різдвяний десерт у Токіо — легкий бісквітний торт зі збитими вершками та яскравою червоною полуницею («Kurisumasu Kēki»), чиї білий і червоний кольори символізують японське свято.',
        byLevel: {
          A1: {
            englishFact: 'In Japan, Christmas cake isn’t dark fruitcake—it is soft white sponge cake with whipped cream and bright red strawberries!',
            vocab: [
              { word: 'strawberry', translationUa: 'полуниця' },
              { word: 'whipped cream', translationUa: 'збиті вершки' },
              { word: 'soft', translationUa: 'ніжний / м’який' },
            ],
            discussionQuestion: 'Which looks tastier—rich dark chocolate cake or fluffy strawberry cream cake?',
          },
          A2: {
            englishFact: 'Known as "Kurisumasu Kēki", Japan’s favourite holiday cake is an airy white sponge layered with light whipped cream and fresh red strawberries—matching snowy white and festive red colours!',
            vocab: [
              { word: 'airy', translationUa: 'повітряний' },
              { word: 'layer', translationUa: 'шар' },
              { word: 'fresh', translationUa: 'свіжий' },
            ],
            discussionQuestion: 'Why do bakery windows across Tokyo fill with red-and-white strawberry cakes in December?',
          },
          B1: {
            englishFact: 'Originally popularized in post-war Japan by bakeries like Fujiya, "Kurisumasu Kēki" features pillowy sponge cake, lightly sweetened fresh cream, and bright winter strawberries—symbolizing red-and-white celebration joy.',
            vocab: [
              { word: 'pillowy', translationUa: 'пухкий як подушка' },
              { word: 'popularize', translationUa: 'популяризувати' },
              { word: 'sweetened', translationUa: 'підсолоджений' },
            ],
            discussionQuestion: 'Compare Japan’s light strawberry Christmas shortcake with Austria’s rich dark Sachertorte!',
          },
          B2: {
            englishFact: 'Developed into a beloved urban staple in early-to-mid-20th-century Tokyo bakeries, Japanese Christmas Cake (Kurisumasu Kēki) turns airy genoise sponge, barely sweetened chantilly cream, and jewel-red strawberries into an iconic white-and-crimson symbol of festive cheer.',
            vocab: [
              { word: 'staple', translationUa: 'невід’ємний атрибут' },
              { word: 'crimson', translationUa: 'яскраво-червоний' },
              { word: 'barely', translationUa: 'ледь / помірно' },
            ],
            discussionQuestion: 'How do Japanese patisseries elevate imported European cake styles into distinctly light local classics?',
          },
        },
        interaction: {
          type: 'choose-answer',
          prompt: 'What tops a classic Japanese "Kurisumasu Kēki" (Christmas Cake)?',
          options: ['Light whipped cream and fresh red strawberries', 'Heavy dried fruit and brandy', 'Melted cheese'],
          correctIndex: 0,
          feedbackText: 'Fluffy sponge cake with light whipped cream and jewel-bright red strawberries!',
        },
      },
      {
        id: 'tok-f15',
        cityId: 'tokyo',
        category: 'food',
        motif: 'new-year',
        title: 'Toshikoshi Soba — New Year’s Long Noodles',
        ukrainianExplanation: 'Ввечері 31 грудня японці їдять миску гарячої гречаної локшини «Тосікосі соба» (Toshikoshi Soba) — за традицією довгі тонкі нитки локшини символізують довге життя та прощання з труднощами старого року.',
        byLevel: {
          A1: {
            englishFact: 'On December 31 in Japan, families eat hot noodles called "Toshikoshi Soba"! Long noodles wish everyone a long, happy life.',
            vocab: [
              { word: 'noodles', translationUa: 'локшина' },
              { word: 'bowl', translationUa: 'миска' },
              { word: 'long life', translationUa: 'довге життя' },
            ],
            discussionQuestion: 'Would you eat hot noodle soup before midnight on New Year’s Eve?',
          },
          A2: {
            englishFact: 'On New Year’s Eve ("Ōmisoka"), families across Tokyo eat warm buckwheat noodles called "Toshikoshi Soba"—whose long shape wishes long life, while easy biting symbolizes cutting cleanly away from last year’s troubles!',
            vocab: [
              { word: 'buckwheat', translationUa: 'гречка / гречаний' },
              { word: 'trouble', translationUa: 'негаразди' },
              { word: 'symbolize', translationUa: 'символізувати' },
            ],
            discussionQuestion: 'What clever symbolism hides inside eating easy-to-bite buckwheat noodles?',
          },
          B1: {
            englishFact: 'Served hot in savoury broth or cold with dipping sauce on December 31st, Toshikoshi Soba ("year-crossing buckwheat noodles") combines two wishes: long strands for longevity, and tender noodles that break smoothly to leave old hardships behind.',
            vocab: [
              { word: 'longevity', translationUa: 'довголіття' },
              { word: 'broth', translationUa: 'бульйон' },
              { word: 'hardship', translationUa: 'труднощі' },
            ],
            discussionQuestion: 'What symbolic foods do people eat on New Year’s Eve in your culture?',
          },
          B2: {
            englishFact: 'A treasured Edo-period culinary custom still observed across Tokyo households on December 31, Toshikoshi Soba ("year-crossing buckwheat noodles") weaves twin metaphors into dinner: lengthy noodles wishing longevity and crisp buckwheat tenderness cutting cleanly away from past year’s burdens.',
            vocab: [
              { word: 'metaphor', translationUa: 'метафора' },
              { word: 'burden', translationUa: 'тягар' },
              { word: 'observe', translationUa: 'дотримуватися (звичаю)' },
            ],
            discussionQuestion: 'Why do so many cultures attach wishes for luck, health, or longevity to their winter holiday foods?',
          },
        },
        interaction: {
          type: 'tell-partner',
          prompt: 'Tell Your Travel Partner: Compare Japan’s New Year buckwheat noodles (Toshikoshi Soba) with a traditional New Year dish from your home.',
          feedbackText: 'Describe both dishes and what wish each one carries!',
        },
      },
    ],
    mysteries: [
      {
        id: 'tok-m1',
        cityId: 'tokyo',
        motif: 'kfc-cake',
        riddleQuestion: 'What Christmas dinner food is surprisingly booked weeks ahead by millions of families in Japan?',
        hint: 'A clever 1974 marketing ad turned crispy buckets into a December 24 ritual!',
        options: ['Roast turkey', 'KFC crispy fried chicken', 'Pumpkin soup'],
        correctIndex: 1,
        revealExplanation: 'A wildly successful 1974 KFC ad campaign ("Kurisumasu ni wa Kentakkii!") made fried chicken a beloved Japanese Christmas Eve craze!',
        revealedFactByLevel: {
          A1: 'Fried chicken from KFC! A 1974 TV ad started it!',
          A2: 'Because small Japanese kitchens rarely had giant turkey ovens, crispy KFC buckets became a hit in 1974.',
          B1: 'Millions of households now pre-order special Christmas fried-chicken party boxes alongside strawberry shortcake.',
          B2: 'KFC Japan’s 1974 commercial created one of the modern world’s most memorable examples of marketing shaping a seasonal food habit.',
        },
      },
      {
        id: 'tok-m2',
        cityId: 'tokyo',
        motif: 'kfc-cake',
        riddleQuestion: 'What soft red-and-white fruit dessert sits in almost every Tokyo bakery window in December?',
        hint: 'White whipped cream + fluffy sponge + bright winter red fruit!',
        options: ['Strawberry Christmas Shortcake', 'Bûche de Noël log', 'Pecan Pie'],
        correctIndex: 0,
        revealExplanation: 'Japanese Christmas Cake ("Kurisumasu Kēki") is a light white sponge cake topped with whipped cream and fresh red strawberries!',
        revealedFactByLevel: {
          A1: 'Fluffy white cake with cream and red strawberries!',
          A2: 'Light Japanese strawberry Christmas cake matches happy red-and-white colours.',
          B1: 'Unlike dense spiced fruitcake, Japanese strawberry cream cake feels light, fresh, and festive.',
          B2: 'Tokyo bakeries transformed European sponge cake into a delicate, lightly sweetened strawberry icon.',
        },
      },
      {
        id: 'tok-m3',
        cityId: 'tokyo',
        motif: 'japanese-lights',
        riddleQuestion: 'Is December 25 a national day off work and school across Japan?',
        hint: 'Remember which big winter holiday holds the main family vacation in Japan!',
        options: ['Yes, schools close for two weeks on Dec 25', 'No, Dec 25 is a regular work/school day—New Year is the main family holiday', 'Only Tokyo Skytree closes'],
        correctIndex: 1,
        revealExplanation: 'December 25 is a normal working day in Japan—while New Year (Shōgatsu) brings multi-day family gatherings and shrine visits!',
        revealedFactByLevel: {
          A1: 'No! Dec 25 is a normal work and school day—New Year is the big family holiday!',
          A2: 'In Japan, Christmas is celebrated cheerfully on work/school evenings, while families gather for New Year!',
          B1: 'Only a tiny fraction of Japan is Christian, so Dec 25 isn’t a public holiday—whereas Shōgatsu New Year empties offices nationwide.',
          B2: 'Separating cheerful commercial Christmas lights (Dec 24) from quiet ancestral family time at New Year gives Tokyo a unique December rhythm.',
        },
      },
    ],
    speakingConnection: {
      title: 'Tokyo Discovery Speaking Connection',
      tasks: [
        'Tell your partner three facts that surprised you most about Tokyo.',
        'Explain why Christmas in Japan differs from Christmas in Europe or Ukraine.',
        'Choose between seeing Shibuya Crossing lights, trying hot corn soup from a vending machine, or tasting strawberry Christmas cake.',
        'Compare Tokyo’s December 24 social lights night with Japan’s peaceful New Year temple bells.',
      ],
      byLevel: {
        A1: 'Say 3 simple sentences: name Tokyo Skytree or Shibuya, mention fried chicken or strawberry cake, and say whether Dec 25 is a school day.',
        A2: 'Tell your partner 3 surprising Tokyo facts (like hot soup cans or 1974 KFC) and say what you want to eat or see in Tokyo.',
        B1: 'Compare why Tokyo celebrates December 24 with glowing city lights and strawberry cake while saving quiet family traditions for Ōmisoka & Hatsumōde.',
        B2: 'Analyze how Tokyo’s winter culture harmonizes futuristic city spectacle (Skytree, Shibuya, LEDs) with quiet meditative New Year heritage.',
      },
    },
  },
];
