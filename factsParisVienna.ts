import { CityDiscoveryData } from '../types/adventure';

export const PARIS_VIENNA_DISCOVERY: CityDiscoveryData[] = [
  /* ===================== PARIS (15 FACTS + 3 MYSTERIES) ===================== */
  {
    cityId: 'paris',
    galleryTitle: 'DID YOU KNOW? — Paris: The City of Lights',
    gallerySubtitle: '15 verified landmarks, festive traditions, sweet treats & 3 Paris Christmas secrets',
    badgeTitle: 'Parisian Explorer Badge',
    facts: [
      {
        id: 'par-f1',
        cityId: 'paris',
        category: 'history',
        motif: 'eiffel',
        title: 'A Temporary Tower from 1889',
        ukrainianExplanation: 'Ейфелеву вежу збудували у 1889 році для Всесвітньої виставки. Спершу її планували розібрати через 20 років, але вона врятувалася завдяки радіоантені на верхівці.',
        byLevel: {
          A1: {
            englishFact: 'The Eiffel Tower opened in 1889. At first, people wanted to take it down after 20 years!',
            vocab: [
              { word: 'tower', translationUa: 'вежа' },
              { word: 'take down', translationUa: 'розібрати' },
              { word: 'radio', translationUa: 'радіо' },
            ],
            discussionQuestion: 'Would you like to climb up the Eiffel Tower?',
          },
          A2: {
            englishFact: 'Gustave Eiffel built the iron tower in 1889 for a big World’s Fair. It stayed standing because its high top became a useful radio station.',
            vocab: [
              { word: 'iron', translationUa: 'залізо' },
              { word: 'World’s Fair', translationUa: 'Всесвітня виставка' },
              { word: 'useful', translationUa: 'корисний' },
            ],
            discussionQuestion: 'What famous building in your country is also very old?',
          },
          B1: {
            englishFact: 'Completed in 1889 for the Exposition Universelle, the Eiffel Tower originally only had a 20-year permit. Scientific radio experiments at its summit convinced officials to keep it.',
            vocab: [
              { word: 'permit', translationUa: 'дозвіл' },
              { word: 'summit', translationUa: 'вершина' },
              { word: 'convince', translationUa: 'переконати' },
            ],
            discussionQuestion: 'Do you think new famous buildings are often unpopular at first?',
          },
          B2: {
            englishFact: 'Erected in 1889 as the entrance arch for the Exposition Universelle, Gustave Eiffel’s 300-metre wrought-iron lattice was slated for demolition in 1909—until its strategic wireless telegraphy antennas proved indispensable.',
            vocab: [
              { word: 'demolition', translationUa: 'знесення' },
              { word: 'indispensable', translationUa: 'незамінний' },
              { word: 'wrought-iron', translationUa: 'коване залізо' },
            ],
            discussionQuestion: 'Why do practical innovations sometimes rescue bold architectural experiments?',
          },
        },
        interaction: {
          type: 'true-false',
          prompt: 'True or False? The Eiffel Tower was originally built to stay in Paris forever.',
          options: ['True', 'False'],
          correctIndex: 1,
          feedbackText: 'False! Its original permit lasted only 20 years until radio antennas saved it in 1909.',
        },
      },
      {
        id: 'par-f2',
        cityId: 'paris',
        category: 'history',
        motif: 'louvre',
        title: 'From Royal Fortress to the Louvre',
        ukrainianExplanation: 'Знаменитий музей Лувр колись був середньовічною фортецею та королівським палацом, і лише у 1793 році відкрив двері для всіх охочих.',
        byLevel: {
          A1: {
            englishFact: 'The Louvre is now a giant art museum. Long ago, it was a royal castle for French kings.',
            vocab: [
              { word: 'museum', translationUa: 'музей' },
              { word: 'castle', translationUa: 'замок' },
              { word: 'famous', translationUa: 'відомий' },
            ],
            discussionQuestion: 'Do you like looking at old paintings in museums?',
          },
          A2: {
            englishFact: 'The Louvre first opened as a public art museum in 1793. Before that, kings lived there—and Leonardo da Vinci’s Mona Lisa now hangs inside.',
            vocab: [
              { word: 'public', translationUa: 'громадський / відкритий для всіх' },
              { word: 'painting', translationUa: 'картина' },
              { word: 'palace', translationUa: 'палац' },
            ],
            discussionQuestion: 'Why do millions of tourists want to see the Mona Lisa?',
          },
          B1: {
            englishFact: 'Before opening to the public in 1793, the Louvre served first as a medieval fortress and then a royal palace. Today it houses tens of thousands of artworks, including Leonardo’s Mona Lisa (painted around 1503).',
            vocab: [
              { word: 'medieval', translationUa: 'середньовічний' },
              { word: 'fortress', translationUa: 'фортеця' },
              { word: 'artwork', translationUa: 'витвір мистецтва' },
            ],
            discussionQuestion: 'If you had one hour inside the Louvre, what type of gallery would you pick?',
          },
          B2: {
            englishFact: 'Inaugurated as a public museum in August 1793 during the French Revolution, the former medieval fortress and royal residence now welcomes millions annually to view treasures from ancient Mesopotamia to Da Vinci’s 16th-century Mona Lisa.',
            vocab: [
              { word: 'inaugurate', translationUa: 'урочисто відкрити' },
              { word: 'residence', translationUa: 'резиденція' },
              { word: 'heritage', translationUa: 'спадщина' },
            ],
            discussionQuestion: 'How does turning royal palaces into public museums change how citizens connect with history?',
          },
        },
        interaction: {
          type: 'choose-answer',
          prompt: 'When did the Louvre first open as a public museum?',
          options: ['1503', '1793', '1889'],
          correctIndex: 1,
          feedbackText: 'Right! It opened as a public museum in 1793 (1503 is roughly when the Mona Lisa was painted!).',
        },
      },
      {
        id: 'par-f3',
        cityId: 'paris',
        category: 'history',
        motif: 'notre-dame',
        title: 'Notre-Dame’s Island Story',
        ukrainianExplanation: 'Собор Нотр-Дам стоїть на острові Сіте посеред річки Сени; його будівництво почалося ще у 1163 році, а після пожежі 2019 року його відновили та знову відкрили у грудні 2024 року.',
        byLevel: {
          A1: {
            englishFact: 'Notre-Dame is a very old church on a river island in Paris. Workers started building it in 1163!',
            vocab: [
              { word: 'island', translationUa: 'острів' },
              { word: 'river', translationUa: 'річка' },
              { word: 'old', translationUa: 'старий' },
            ],
            discussionQuestion: 'Have you seen photos of round colourful church windows?',
          },
          A2: {
            englishFact: 'Notre-Dame de Paris sits on the Île de la Cité in the Seine River. After a serious fire in 2019, thousands of craftspeople restored it to reopen in December 2024.',
            vocab: [
              { word: 'restore', translationUa: 'відновити' },
              { word: 'cathedral', translationUa: 'собор' },
              { word: 'roof', translationUa: 'дах' },
            ],
            discussionQuestion: 'Why was rebuilding Notre-Dame important for people around the world?',
          },
          B1: {
            englishFact: 'Construction on Notre-Dame began in 1163 on the Île de la Cité island and took nearly two centuries. Following the tragic 2019 roof fire, master artisans painstakingly restored the Gothic landmark for its December 2024 reopening.',
            vocab: [
              { word: 'century', translationUa: 'століття' },
              { word: 'artisan', translationUa: 'ремісник / майстер' },
              { word: 'landmark', translationUa: 'визначна пам’ятка' },
            ],
            discussionQuestion: 'Should historic buildings be rebuilt with traditional materials or modern updates?',
          },
          B2: {
            englishFact: 'Founded in 1163 on the historic Île de la Cité, Notre-Dame stands as a pinnacle of French Gothic architecture. Its monumental five-year restoration after the 2019 blaze united medieval timber-framing skills with modern structural conservation, culminating in December 2024.',
            vocab: [
              { word: 'pinnacle', translationUa: 'вершина (майстерності)' },
              { word: 'conservation', translationUa: 'збереження / реставрація' },
              { word: 'culminate', translationUa: 'завершитися' },
            ],
            discussionQuestion: 'What does preserving historic heritage in modern times reveal about cultural memory?',
          },
        },
        interaction: {
          type: 'complete-info',
          prompt: 'Complete the fact: Notre-Dame stands on the Île de la Cité in the middle of the _____ River.',
          options: ['Thames', 'Danube', 'Seine'],
          correctIndex: 2,
          feedbackText: 'Spot on! Notre-Dame sits right on the Île de la Cité island in the Seine River.',
        },
      },
      {
        id: 'par-f4',
        cityId: 'paris',
        category: 'history',
        motif: 'louvre',
        title: 'The Glass Pyramid Surprise (1989)',
        ukrainianExplanation: 'Знамениту скляну піраміду біля входу в Лувр відкрили у 1989 році за проєктом архітектора Бей Юйміна. Спочатку чимало парижан критикували її сучасний вигляд.',
        byLevel: {
          A1: {
            englishFact: 'In front of the old Louvre palace stands a bright glass triangle! People built it in 1989.',
            vocab: [
              { word: 'glass', translationUa: 'скло' },
              { word: 'entrance', translationUa: 'вхід' },
              { word: 'bright', translationUa: 'яскравий / світлий' },
            ],
            discussionQuestion: 'Do you like mixing old palaces with modern glass buildings?',
          },
          A2: {
            englishFact: 'Architect I. M. Pei designed the famous Louvre glass pyramid in 1989. At first many people disliked it, yet today it is one of Paris’s top photo spots.',
            vocab: [
              { word: 'architect', translationUa: 'архітектор' },
              { word: 'design', translationUa: 'проєктувати' },
              { word: 'dislike', translationUa: 'не любити' },
            ],
            discussionQuestion: 'Would you take a winter night photo beside the glowing glass pyramid?',
          },
          B1: {
            englishFact: 'Completed in 1989 by architect I. M. Pei, the steel-and-glass pyramid solved crowding at the museum entrance while letting natural light reach the underground lobby.',
            vocab: [
              { word: 'crowding', translationUa: 'скупчення людей' },
              { word: 'underground', translationUa: 'підземний' },
              { word: 'lobby', translationUa: 'вестибюль' },
            ],
            discussionQuestion: 'Why do new modern additions to historic landmarks often spark debate?',
          },
          B2: {
            englishFact: 'Commissioned to streamline visitor flow without disturbing the palace facades, I. M. Pei’s 1989 transparent pyramid ignited fierce aesthetic controversy—only to become nearly as emblematic of modern Paris as the Eiffel Tower.',
            vocab: [
              { word: 'streamline', translationUa: 'оптимізувати / впорядкувати' },
              { word: 'controversy', translationUa: 'суперечка' },
              { word: 'emblematic', translationUa: 'символічний' },
            ],
            discussionQuestion: 'Can bold architectural contrast elevate heritage monuments without erasing their soul?',
          },
        },
        interaction: {
          type: 'what-surprised',
          prompt: 'What surprised people most when the glass pyramid opened in 1989?',
          feedbackText: 'Reflect with your partner: many locals first protested its modern glass style, yet now millions queue to photograph it!',
        },
      },
      {
        id: 'par-f5',
        cityId: 'paris',
        category: 'history',
        motif: 'eiffel',
        title: 'Why Is Paris Called the City of Light?',
        ukrainianExplanation: 'Прізвисько «Місто Світла» (La Ville Lumière) з’явилося не лише через красиві ліхтарі, а ще й через епоху Просвітництва та раннє впровадження вуличного освітлення у Парижі.',
        byLevel: {
          A1: {
            englishFact: 'Paris is called "The City of Light" because of its bright streets, art, and clever ideas.',
            vocab: [
              { word: 'light', translationUa: 'світло' },
              { word: 'street lamp', translationUa: 'вуличний ліхтар' },
              { word: 'idea', translationUa: 'ідея' },
            ],
            discussionQuestion: 'Which street in your town looks prettiest lit up at night?',
          },
          A2: {
            englishFact: 'People call Paris "La Ville Lumière" (The City of Light) for two reasons: it became famous for smart thinkers long ago AND lit up boulevards with early gas street lamps.',
            vocab: [
              { word: 'nickname', translationUa: 'прізвисько' },
              { word: 'boulevard', translationUa: 'бульвар' },
              { word: 'thinker', translationUa: 'мислитель' },
            ],
            discussionQuestion: 'What nickname would fit your hometown best?',
          },
          B1: {
            englishFact: 'Paris earned its nickname "La Ville Lumière" both as a historic centre of Enlightenment education and philosophy, and for being among the first European capitals to illuminate avenues widely with gas street lamps.',
            vocab: [
              { word: 'philosophy', translationUa: 'філософія' },
              { word: 'illuminate', translationUa: 'освітлювати' },
              { word: 'capital', translationUa: 'столиця' },
            ],
            discussionQuestion: 'Does "light" mean mostly city lamps to you, or knowledge and culture?',
          },
          B2: {
            englishFact: 'While modern visitors equate "La Ville Lumière" with glittering boulevards, the sobriquet carries a double meaning—rooting Paris’s reputation simultaneously in the 18th-century Age of Enlightenment and pioneering urban gas lighting.',
            vocab: [
              { word: 'equate', translationUa: 'ототожнювати' },
              { word: 'simultaneously', translationUa: 'одночасно' },
              { word: 'pioneering', translationUa: 'новаторський' },
            ],
            discussionQuestion: 'How do historic city nicknames shape what modern tourists expect to feel on arrival?',
          },
        },
        interaction: {
          type: 'guess-city',
          prompt: 'Guess the City! Known as "La Ville Lumière" thanks to both Enlightenment scholars and gas-lit avenues—which city is this?',
          options: ['London', 'Paris', 'Vienna'],
          correctIndex: 1,
          feedbackText: 'Paris! Famous both as a cradle of Enlightenment learning and one of Europe’s earliest brightly lit capitals.',
        },
      },
      {
        id: 'par-f6',
        cityId: 'paris',
        category: 'christmas',
        motif: 'champs-lights',
        title: 'Avenue des Champs-Élysées Holiday Glow',
        isLegendOrSeasonalNote: 'Seasonal calendar & light styles vary slightly each winter',
        ukrainianExplanation: 'Восени та взимку вздовж Єлисейських Полів прикрашають сотні дерев святковими вогнями, проте дизайн і точні дати щороку оновлюються містом.',
        byLevel: {
          A1: {
            englishFact: 'In winter, hundreds of trees on the famous Champs-Élysées street glow with bright holiday lights!',
            vocab: [
              { word: 'famous street', translationUa: 'відома вулиця' },
              { word: 'tree', translationUa: 'дерево' },
              { word: 'glow', translationUa: 'сяяти' },
            ],
            discussionQuestion: 'Do you like walking under sparkling trees in December?',
          },
          A2: {
            englishFact: 'Every winter, around 400 trees lining the Champs-Élysées boulevard sparkle with LED lights from late November through early January, though the exact colour style changes every few years.',
            vocab: [
              { word: 'lining', translationUa: 'що стоять уздовж' },
              { word: 'sparkle', translationUa: 'іскритися' },
              { word: 'energy-saving', translationUa: 'енергозберігаючий' },
            ],
            discussionQuestion: 'What colour Christmas lights do you like best—gold, white, or rainbow?',
          },
          B1: {
            englishFact: 'During the winter holiday season, the Champs-Élysées committee illuminates roughly 400 avenue trees using low-energy LED strands. While the event is an annual favourite, dates and lighting themes vary from season to season.',
            vocab: [
              { word: 'strand', translationUa: 'гірлянда / нитка' },
              { word: 'committee', translationUa: 'комітет' },
              { word: 'vary', translationUa: 'відрізнятися' },
            ],
            discussionQuestion: 'Why do modern cities switch street displays to low-energy LED lights?',
          },
          B2: {
            englishFact: 'Stretching nearly two kilometres toward the Arc de Triomphe, roughly 400 plane trees along the Champs-Élysées are draped in synchronized low-consumption LEDs each winter—with colour palettes and switch-on schedules refreshed periodically.',
            vocab: [
              { word: 'synchronized', translationUa: 'синхронізований' },
              { word: 'consumption', translationUa: 'споживання' },
              { word: 'periodically', translationUa: 'періодично' },
            ],
            discussionQuestion: 'Should major avenues prioritize spectacular winter displays or quiet energy conservation?',
          },
        },
        interaction: {
          type: 'would-you-visit',
          prompt: 'Would you rather stroll down the glowing Champs-Élysées in the evening or see it in quiet morning snow?',
          feedbackText: 'Share your choice and one reason with your speaking partner!',
        },
      },
      {
        id: 'par-f7',
        cityId: 'paris',
        category: 'christmas',
        motif: 'lafayette',
        title: 'Galeries Lafayette Glass Dome Tree',
        isLegendOrSeasonalNote: 'Suspended tree theme & animated windows change annually',
        ukrainianExplanation: 'У знаменитому універмазі Galeries Lafayette під історичним скляним куполом 1912 року взимку часто підвішують величезну ялинку, а вітрини перетворюються на казкові рухомі сцени.',
        byLevel: {
          A1: {
            englishFact: 'Inside a big Paris store called Galeries Lafayette, a huge Christmas tree often hangs right in the air under a colourful glass roof!',
            vocab: [
              { word: 'roof', translationUa: 'дах' },
              { word: 'hang', translationUa: 'висіти' },
              { word: 'window', translationUa: 'вітрина / вікно' },
            ],
            discussionQuestion: 'Have you ever seen a huge Christmas tree inside a shop?',
          },
          A2: {
            englishFact: 'Galeries Lafayette is famous for its 1912 stained-glass dome. Each holiday season, designers create new animated street windows and suspend a giant themed tree under the dome.',
            vocab: [
              { word: 'stained glass', translationUa: 'вітражне скло' },
              { word: 'animated', translationUa: 'рухомий / анімований' },
              { word: 'suspend', translationUa: 'підвісити' },
            ],
            discussionQuestion: 'Why do families bring children to look at animated Christmas store windows?',
          },
          B1: {
            englishFact: 'Beneath Galeries Lafayette’s 1912 Art Nouveau stained-glass cupola, artists install a massive suspended Christmas tree every winter—pairing it with mechanical window displays whose themes change annually.',
            vocab: [
              { word: 'cupola', translationUa: 'купол' },
              { word: 'mechanical', translationUa: 'механічний' },
              { word: 'annually', translationUa: 'щороку' },
            ],
            discussionQuestion: 'What makes festive window displays exciting even if you do not plan to buy anything?',
          },
          B2: {
            englishFact: 'Since 1976, Paris’s Galeries Lafayette has turned its 1912 neo-Byzantine stained-glass dome into a dramatic festive atrium, suspending a freshly themed multi-storey tree alongside intricate motorized sidewalk vitrines.',
            vocab: [
              { word: 'atrium', translationUa: 'атріум' },
              { word: 'intricate', translationUa: 'витончений / складний' },
              { word: 'vitrine', translationUa: 'вітрина' },
            ],
            discussionQuestion: 'How do department store holiday spectacles blur the boundary between retail and public art?',
          },
        },
        interaction: {
          type: 'true-false',
          prompt: 'True or False? The famous stained-glass dome at Galeries Lafayette was built in 1912.',
          options: ['True', 'False'],
          correctIndex: 0,
          feedbackText: 'True! The Art Nouveau glass dome opened in 1912 and still frames the suspended holiday tree today.',
        },
      },
      {
        id: 'par-f8',
        cityId: 'paris',
        category: 'christmas',
        motif: 'market',
        title: 'Marchés de Noël Across Paris',
        isLegendOrSeasonalNote: 'Market locations and stalls vary slightly from year to year',
        ukrainianExplanation: 'Різдвяні ярмарки в Парижі («Marchés de Noël») з’являються у різних районах, зокрема в саду Тюїльрі або біля Собору Нотр-Дам, де майстри продають вироби ручної роботи та теплі смаколики.',
        byLevel: {
          A1: {
            englishFact: 'Paris has cozy wooden Christmas markets in parks and squares. People buy warm snacks and handmade gifts there.',
            vocab: [
              { word: 'market', translationUa: 'ярмарок / ринок' },
              { word: 'snack', translationUa: 'перекус' },
              { word: 'handmade', translationUa: 'ручної роботи' },
            ],
            discussionQuestion: 'What gift would you buy at a wooden Christmas stall?',
          },
          A2: {
            englishFact: 'From Tuileries Garden to La Défense and small craft stalls near Notre-Dame, Parisian Marchés de Noël bring wooden chalets, crafts, and warm drinks to city squares each winter.',
            vocab: [
              { word: 'chalet', translationUa: 'дерев’яна ятка / шале' },
              { word: 'craft', translationUa: 'ремесло' },
              { word: 'square', translationUa: 'площа' },
            ],
            discussionQuestion: 'Which sounds nicer—a huge winter carnival market or a small art-craft market?',
          },
          B1: {
            englishFact: 'Paris hosts several winter Marchés de Noël—ranging from bustling rides and regional food chalets in the Jardin des Tuileries to smaller artisan-focused stalls near Saint-Germain-des-Prés and Notre-Dame.',
            vocab: [
              { word: 'artisan', translationUa: 'майстер-ремісник' },
              { word: 'regional', translationUa: 'регіональний' },
              { word: 'bustling', translationUa: 'жвавий' },
            ],
            discussionQuestion: 'Compare Parisian winter markets with markets or fairs in your country.',
          },
          B2: {
            englishFact: 'Rather than revolving around a single municipal square, Paris’s Marchés de Noël scatter across distinct districts—pairing Alsatian-inspired craft chalets and roasted chestnuts in La Défense or the Tuileries with intimate artist showcases on the Left Bank.',
            vocab: [
              { word: 'municipal', translationUa: 'міський' },
              { word: 'intimate', translationUa: 'затишний / камерний' },
              { word: 'showcase', translationUa: 'виставка / показ' },
            ],
            discussionQuestion: 'Why do dispersed neighbourhood markets feel different from one centralized tourist hub?',
          },
        },
        interaction: {
          type: 'compare-traditions',
          prompt: 'Compare Christmas Traditions: How are winter markets or fairs in your hometown similar to or different from Paris?',
          feedbackText: 'Describe two similarities or differences aloud to your travel partner!',
        },
      },
      {
        id: 'par-f9',
        cityId: 'paris',
        category: 'christmas',
        motif: 'french-dessert',
        title: 'Shoes by the Fireplace Tradition',
        isLegendOrSeasonalNote: 'Traditional French family custom / folklore for children',
        ukrainianExplanation: 'За старою французькою сімейною традицією напередодні Різдва діти ставлять біля каміна чи ялинки чисті черевички, аби Пер-Ноель (французький Дід Мороз) поклав у них подарунки й солодощі.',
        byLevel: {
          A1: {
            englishFact: 'In old French Christmas tradition, children leave clean shoes near the fire so Père Noël can put small gifts inside!',
            vocab: [
              { word: 'shoe', translationUa: 'черевик / взуття' },
              { word: 'fireplace', translationUa: 'камін' },
              { word: 'leave', translationUa: 'залишати' },
            ],
            discussionQuestion: 'Do children in your home leave socks, shoes, or check under a pillow?',
          },
          A2: {
            englishFact: 'In France, instead of hanging big stockings, traditional folklore says children leave their shoes beside the hearth or tree on Christmas Eve for Père Noël to fill.',
            vocab: [
              { word: 'stocking', translationUa: 'різдвяна шкарпетка' },
              { word: 'custom', translationUa: 'звичай' },
              { word: 'fill', translationUa: 'наповнити' },
            ],
            discussionQuestion: 'Which tiny gift would fit inside a shoe nicely?',
          },
          B1: {
            englishFact: 'According to traditional French family folklore, children polish their shoes and line them up by the fireplace or Christmas tree on December 24th, hoping Père Noël will leave sweets, nuts, and small presents overnight.',
            vocab: [
              { word: 'polish', translationUa: 'начистити' },
              { word: 'folklore', translationUa: 'фольклор' },
              { word: 'overnight', translationUa: 'протягом ночі' },
            ],
            discussionQuestion: 'Why do winter gift traditions often involve shoes, boots, or stockings?',
          },
          B2: {
            englishFact: 'Predating commercial gift-wrapping, traditional French Christmas Eve custom invites children to leave polished shoes beside the hearth for Père Noël—paralleling continental St. Nicholas customs across Europe.',
            vocab: [
              { word: 'predate', translationUa: 'передувати' },
              { word: 'hearth', translationUa: 'домашнє вогнище' },
              { word: 'parallel', translationUa: 'бути подібним до' },
            ],
            discussionQuestion: 'How do childhood holiday rituals evolve while keeping a sense of anticipation alive?',
          },
        },
        interaction: {
          type: 'choose-answer',
          prompt: 'In traditional French Christmas Eve custom, where did children hope Père Noël would place small treats?',
          options: ['In polished shoes by the hearth', 'In kitchen saucepans', 'Under wooden park benches'],
          correctIndex: 0,
          feedbackText: 'Correct! Polished shoes beside the fireplace or tree are the classic French custom.',
        },
      },
      {
        id: 'par-f10',
        cityId: 'paris',
        category: 'christmas',
        motif: 'notre-dame',
        title: 'Père Noël’s Official Secretarial Mail',
        ukrainianExplanation: 'З 1962 року пошта Франції («La Poste») має спеціальний секретаріат Пер-Ноеля: кожна дитина, яка надсилає лист Санті із зворотною адресою, отримує безкоштовну відповідь.',
        byLevel: {
          A1: {
            englishFact: 'Since 1962, the French post office answers kids’ letters to Santa for free! Every child who writes their address gets a card back.',
            vocab: [
              { word: 'post office', translationUa: 'пошта' },
              { word: 'answer', translationUa: 'відповідати' },
              { word: 'address', translationUa: 'адреса' },
            ],
            discussionQuestion: 'Would you like to get a real postcard back from Père Noël?',
          },
          A2: {
            englishFact: 'France started an official Père Noël mail service in 1962. Volunteers at La Poste read children’s Christmas letters and send free reply cards before the holidays.',
            vocab: [
              { word: 'volunteer', translationUa: 'волонтер' },
              { word: 'reply', translationUa: 'відповідь' },
              { word: 'envelope', translationUa: 'конверт' },
            ],
            discussionQuestion: 'What nice message would you write in a holiday card to a child?',
          },
          B1: {
            englishFact: 'Established by a French postal decree in 1962, La Poste’s Secretariat of Père Noël responds free of charge to more than a million children’s letters from around the world each holiday season.',
            vocab: [
              { word: 'decree', translationUa: 'указ / постанова' },
              { word: 'secretariat', translationUa: 'секретаріат' },
              { word: 'free of charge', translationUa: 'безкоштовно' },
            ],
            discussionQuestion: 'Why is keeping a national postal reply service worthwhile even in the age of email?',
          },
          B2: {
            englishFact: 'Since December 1962, when France introduced the world’s first institutional postal reply service for Père Noël, volunteer "elves" at La Poste’s Libourne office have answered over a million multilingual children’s letters annually without postage fees.',
            vocab: [
              { word: 'institutional', translationUa: 'офіційний / інституційний' },
              { word: 'multilingual', translationUa: 'багатомовний' },
              { word: 'annually', translationUa: 'щороку' },
            ],
            discussionQuestion: 'What civic value lies in public institutions protecting imaginative childhood correspondence?',
          },
        },
        interaction: {
          type: 'tell-partner',
          prompt: 'Tell Your Travel Partner: Imagine working as a volunteer elf for one day—what would you write on a child’s reply card?',
          feedbackText: 'Say a warm 2–3 sentence holiday reply card out loud to your partner!',
        },
      },
      {
        id: 'par-f11',
        cityId: 'paris',
        category: 'unusual',
        motif: 'eiffel',
        title: 'Why the Eiffel Tower Grows in Summer',
        ukrainianExplanation: 'Влітку від сильного нагрівання метал Ейфелевої вежі розширюється, тому конструкція може ставати вищою приблизно на 15 сантиметрів, а взимку знову стискається.',
        byLevel: {
          A1: {
            englishFact: 'In hot summer, the metal Eiffel Tower gets about 15 cm taller! In cold winter, it becomes a tiny bit shorter again.',
            vocab: [
              { word: 'metal', translationUa: 'метал' },
              { word: 'grow', translationUa: 'рости / збільшуватися' },
              { word: 'taller', translationUa: 'вищий' },
            ],
            discussionQuestion: 'Does metal grow taller when hot or when freezing cold?',
          },
          A2: {
            englishFact: 'Because of thermal expansion in warm sunshine, the iron Eiffel Tower can grow up to 15 centimetres taller in summer—and then shrink back in chilly December air.',
            vocab: [
              { word: 'expand', translationUa: 'розширюватися' },
              { word: 'shrink', translationUa: 'зменшуватися' },
              { word: 'centimetre', translationUa: 'сантиметр' },
            ],
            discussionQuestion: 'Did you know buildings can change height with the weather?',
          },
          B1: {
            englishFact: 'Because it is constructed from puddle iron, the Eiffel Tower undergoes thermal expansion on scorching summer days—stretching up to 15 centimetres taller before contracting back during winter.',
            vocab: [
              { word: 'thermal expansion', translationUa: 'теплове розширення' },
              { word: 'contract', translationUa: 'стискатися' },
              { word: 'construct', translationUa: 'споруджувати' },
            ],
            discussionQuestion: 'What other bridges or railways must engineers build with space to expand?',
          },
          B2: {
            englishFact: 'Due to natural thermal expansion across more than 7,000 tonnes of wrought iron, the Eiffel Tower stretches roughly 15 centimetres taller during peak summer heatwaves and tilts marginally away from the sun before contracting in winter.',
            vocab: [
              { word: 'marginally', translationUa: 'незначно' },
              { word: 'tonne', translationUa: 'тонна' },
              { word: 'heatwave', translationUa: 'хвиля спеки' },
            ],
            discussionQuestion: 'What everyday engineering marvels work invisibly around us without tourists noticing?',
          },
        },
        interaction: {
          type: 'fact-or-myth',
          prompt: 'Fact or Myth? The Eiffel Tower can become about 15 centimetres taller on hot summer days than on cold winter nights.',
          options: ['Real Fact!', 'Just a Myth!'],
          correctIndex: 0,
          feedbackText: 'Real Fact! Thermal expansion stretches the iron lattice by up to ~15 cm in warm weather.',
        },
      },
      {
        id: 'par-f12',
        cityId: 'paris',
        category: 'unusual',
        motif: 'notre-dame',
        title: '“New Bridge” Is Actually the Oldest!',
        ukrainianExplanation: 'Паризький міст Пон-Неф («Pont Neuf») перекладається як «Новий міст», але парадокс у тому, що сьогодні це найстаріший збережений міст через Сену (завершений у 1607 році).',
        byLevel: {
          A1: {
            englishFact: 'One Paris bridge is called "Pont Neuf" — which means "New Bridge". Funny fact: today it is the OLDEST bridge across the Seine!',
            vocab: [
              { word: 'bridge', translationUa: 'міст' },
              { word: 'funny', translationUa: 'кумедний' },
              { word: 'oldest', translationUa: 'найстаріший' },
            ],
            discussionQuestion: 'Are there any old streets with funny names in your city?',
          },
          A2: {
            englishFact: 'Paris’s famous Pont Neuf translates literally to "New Bridge", because it was modern when finished in 1607. Over 400 years later, it is the oldest standing bridge across the Seine!',
            vocab: [
              { word: 'translate', translationUa: 'перекладатися' },
              { word: 'literally', translationUa: 'буквально' },
              { word: 'standing', translationUa: 'що зберігся / стоїть' },
            ],
            discussionQuestion: 'Why didn’t Parisians rename the bridge after 400 years?',
          },
          B1: {
            englishFact: 'Completed in 1607 under King Henry IV, Pont Neuf means "New Bridge"—named because it was the first stone bridge in Paris built without houses crammed on top. Ironically, it is now the oldest surviving bridge over the Seine.',
            vocab: [
              { word: 'ironically', translationUa: 'за іронією' },
              { word: 'surviving', translationUa: 'уцілілий' },
              { word: 'stone', translationUa: 'кам’яний' },
            ],
            discussionQuestion: 'How does knowing historical stories make walking across a city bridge more interesting?',
          },
          B2: {
            englishFact: 'Inaugurated in 1607 without medieval timber tenements cluttering its deck, Pont Neuf ("New Bridge") introduced open pavements and stone balconies to Paris—leaving the charming historical paradox that Paris’s "New Bridge" is now its oldest intact Seine crossing.',
            vocab: [
              { word: 'paradox', translationUa: 'парадокс' },
              { word: 'intact', translationUa: 'неушкоджений' },
              { word: 'clutter', translationUa: 'захаращувати' },
            ],
            discussionQuestion: 'Can you think of other historical names whose original meaning flipped over centuries?',
          },
        },
        interaction: {
          type: 'true-false',
          prompt: 'True or False? Paris’s Pont Neuf ("New Bridge") is actually the oldest surviving bridge across the Seine.',
          options: ['True', 'False'],
          correctIndex: 0,
          feedbackText: 'True! Built in 1607 without houses on it, it kept its "New Bridge" name even 400+ years later.',
        },
      },
      {
        id: 'par-f13',
        cityId: 'paris',
        category: 'unusual',
        motif: 'louvre',
        title: 'Why the Mona Lisa Has Bulletproof Glass',
        ukrainianExplanation: 'Картина «Мона Ліза» в Луврі захищена товстим куленепробивним склом і клімат-контролем — особливо після того, як у 1911 році її навіть викрали на два роки.',
        byLevel: {
          A1: {
            englishFact: 'The Mona Lisa painting is behind strong glass because someone stole it in 1911! Luckily, police found it two years later.',
            vocab: [
              { word: 'steal / stole', translationUa: 'вкрасти / вкрав' },
              { word: 'safe', translationUa: 'безпечний' },
              { word: 'protect', translationUa: 'захищати' },
            ],
            discussionQuestion: 'Are you surprised someone once stole the Mona Lisa?',
          },
          A2: {
            englishFact: 'In 1911, the Mona Lisa was stolen from the Louvre and disappeared for two years! Today it sits inside a climate-controlled bulletproof glass case.',
            vocab: [
              { word: 'disappear', translationUa: 'зникнути' },
              { word: 'case', translationUa: 'вітрина / футляр' },
              { word: 'crowd', translationUa: 'натовп' },
            ],
            discussionQuestion: 'Did the 1911 theft make the Mona Lisa even more famous?',
          },
          B1: {
            englishFact: 'Before its sensational 1911 theft by a former museum worker—who hid it for two years—the Mona Lisa was far less famous worldwide. Today, bulletproof non-reflective glass and strict humidity controls shield the delicate poplar-wood panel.',
            vocab: [
              { word: 'sensational', translationUa: 'гучний / сенсаційний' },
              { word: 'shield', translationUa: 'захищати' },
              { word: 'humidity', translationUa: 'вологість' },
            ],
            discussionQuestion: 'Why must museum curators protect old wood paintings from both crowds and indoor humidity?',
          },
          B2: {
            englishFact: 'Ironically, the 1911 theft of Leonardo’s Mona Lisa turned a quietly admired Renaissance portrait into a global media icon. Today, visitors observe it through multi-layered anti-reflective bulletproof glazing engineered to maintain constant temperature and humidity.',
            vocab: [
              { word: 'glazing', translationUa: 'скління / склопакет' },
              { word: 'icon', translationUa: 'ікона / символ' },
              { word: 'maintain', translationUa: 'підтримувати' },
            ],
            discussionQuestion: 'Does heavy security distance museum viewers from masterpieces or make preservation possible?',
          },
        },
        interaction: {
          type: 'what-would-you-do',
          prompt: 'What Would You Do? If 50 people stood in front of the Mona Lisa, would you wait patiently for one photo or explore quieter Louvre rooms?',
          feedbackText: 'Tell your partner your museum strategy and why!',
        },
      },
      {
        id: 'par-f14',
        cityId: 'paris',
        category: 'food',
        motif: 'french-dessert',
        title: 'Bûche de Noël — The Yule Log Cake',
        isLegendOrSeasonalNote: 'Inspired by historic European Yule log winter custom',
        ukrainianExplanation: 'Головний французький різдвяний десерт «Bûche de Noël» має форму дерев’яного поліна — він нагадує про давній звичай палити велике святкове поліно в каміні.',
        byLevel: {
          A1: {
            englishFact: 'French families love eating "Bûche de Noël" at Christmas. It is a sweet rolled cake that looks just like a wooden log!',
            vocab: [
              { word: 'log', translationUa: 'поліно' },
              { word: 'rolled cake', translationUa: 'рулет' },
              { word: 'cream', translationUa: 'крем' },
            ],
            discussionQuestion: 'Do you prefer chocolate or fruit flavour in holiday cakes?',
          },
          A2: {
            englishFact: 'In the past, families burned a real wooden Yule log in their fireplace at Christmas. When small city flats didn’t have fireplaces, Paris bakers invented the edible "Bûche de Noël" log cake!',
            vocab: [
              { word: 'invent', translationUa: 'винайти' },
              { word: 'edible', translationUa: 'їстівний' },
              { word: 'flat', translationUa: 'квартира' },
            ],
            discussionQuestion: 'Would you decorate a Yule log cake with meringue mushrooms or berries?',
          },
          B1: {
            englishFact: 'Inspired by the old European tradition of burning a special winter Yule log on Christmas Eve, 19th-century Parisian patisseries created the Bûche de Noël—a sponge roll frosted to resemble tree bark with chocolate curls.',
            vocab: [
              { word: 'tree bark', translationUa: 'кора дерева' },
              { word: 'frost', translationUa: 'покривати кремом / глазур’ю' },
              { word: 'sponge', translationUa: 'бісквіт' },
            ],
            discussionQuestion: 'How do food traditions adapt when city lifestyles change (like losing open fireplaces)?',
          },
          B2: {
            englishFact: 'Replacing the medieval hearth ritual of burning an oak Yule log for good fortune as urban apartments phased out wide chimneys, late-19th-century Parisian pâtissiers sculpted the Bûche de Noël—now showcasing haute pastry flavours from praline to yuzu.',
            vocab: [
              { word: 'phase out', translationUa: 'поступово прибрати' },
              { word: 'sculpt', translationUa: 'виліплювати' },
              { word: 'pâtissier', translationUa: 'кондитер' },
            ],
            discussionQuestion: 'What makes culinary storytelling as appealing as taste in festive traditions?',
          },
        },
        interaction: {
          type: 'choose-answer',
          prompt: 'Why is the famous French Christmas cake shaped like a wooden log?',
          options: [
            'To remember the old tradition of burning a Yule log in the fireplace',
            'Because trees only grow in Paris parks',
            'Because rectangular baking pans were banned',
          ],
          correctIndex: 0,
          feedbackText: 'Exact match! Paris bakers turned the old fireplace Yule log custom into an edible dessert.',
        },
      },
      {
        id: 'par-f15',
        cityId: 'paris',
        category: 'food',
        motif: 'french-dessert',
        title: 'Le Réveillon & Festive Macarons',
        ukrainianExplanation: 'Головна святкова вечеря у Франції називається «Le Réveillon» і триває довго напередодні Різдва, а у паризьких кондитерських до неї готують різнокольорові макарони та устриці.',
        byLevel: {
          A1: {
            englishFact: 'On Christmas Eve in France, families enjoy a long evening meal called "Le Réveillon", plus colourful sweet macarons!',
            vocab: [
              { word: 'dinner', translationUa: 'вечеря' },
              { word: 'colourful', translationUa: 'різнокольоровий' },
              { word: 'almond', translationUa: 'мигдаль' },
            ],
            discussionQuestion: 'What is your favourite festive family dinner dish?',
          },
          A2: {
            englishFact: 'Many French families gather late on December 24th for Le Réveillon—a big celebration meal featuring special cheeses, seafood, roast dishes, and gift boxes of almond macarons.',
            vocab: [
              { word: 'gather', translationUa: 'збиратися' },
              { word: 'seafood', translationUa: 'морепродукти' },
              { word: 'dish', translationUa: 'страва' },
            ],
            discussionQuestion: 'Does your family eat a big meal on Christmas Eve or Christmas Day?',
          },
          B1: {
            englishFact: 'Named after the French verb "réveiller" (to stay awake), Le Réveillon is France’s long festive feast on Christmas Eve, often blending traditional regional seafood or poultry with crisp Parisian patisserie treats like double-shell macarons.',
            vocab: [
              { word: 'feast', translationUa: 'бенкет' },
              { word: 'poultry', translationUa: 'птиця' },
              { word: 'shell', translationUa: 'мушля / половинка макарона' },
            ],
            discussionQuestion: 'Why do holiday feasts around the world often last many unhurried hours?',
          },
          B2: {
            englishFact: 'Derived from "réveiller" ("to stay awake"), Le Réveillon turns Christmas Eve in France into a unhurried multi-course culinary ritual—frequently pairing oysters, foie gras or roast capon with delicately filled Parisian almond macarons.',
            vocab: [
              { word: 'derive from', translationUa: 'походити від' },
              { word: 'multi-course', translationUa: 'з кількох страв' },
              { word: 'delicately', translationUa: 'ніжно / витончено' },
            ],
            discussionQuestion: 'What distinguishes a celebratory festive banquet from ordinary weekend dining?',
          },
        },
        interaction: {
          type: 'tell-partner',
          prompt: 'Tell Your Travel Partner: Describe a French-style Le Réveillon dish or dessert you would love to taste in Paris!',
          feedbackText: 'Describe the flavours and why you picked it!',
        },
      },
    ],
    mysteries: [
      {
        id: 'par-m1',
        cityId: 'paris',
        motif: 'eiffel',
        riddleQuestion: 'Which huge landmark in Paris was meant to stand for only 20 years before wireless radio saved it?',
        hint: 'It was built for the 1889 World’s Fair out of iron.',
        options: ['The Eiffel Tower', 'The Louvre Palace', 'Pont Neuf'],
        correctIndex: 0,
        revealExplanation: 'The Eiffel Tower’s original 20-year land permit expired in 1909, but its height made it ideal for radio antennas!',
        revealedFactByLevel: {
          A1: 'The Eiffel Tower was saved by radio in 1909!',
          A2: 'Because its tall iron top sent wireless signals across France, officials cancelled plans to take it down.',
          B1: 'Gustave Eiffel added scientific laboratories and radio equipment near the summit, ensuring the tower became indispensable.',
          B2: 'By proving crucial for early wireless telegraphy, the 1889 exhibition arch escaped scheduled 1909 demolition permanently.',
        },
      },
      {
        id: 'par-m2',
        cityId: 'paris',
        motif: 'french-dessert',
        riddleQuestion: 'What famous French Christmas dessert got its name and shape from an ancient fireplace custom?',
        hint: 'Think of a chocolate cake shaped like wood from a forest.',
        options: ['Strawberry Shortcake', 'Bûche de Noël (Yule Log)', 'Apple Strudel'],
        correctIndex: 1,
        revealExplanation: 'Parisian bakers created the Bûche de Noël log cake when city apartments stopped using huge open Yule-log fireplaces!',
        revealedFactByLevel: {
          A1: 'Bûche de Noël looks like a sweet wooden log!',
          A2: 'Bakers invented the rolled Yule log cake in Paris when small apartments lacked big fireplaces.',
          B1: 'Frosted to mimic tree bark and sprinkled with sugar snow, Bûche de Noël keeps old Yule-log folklore deliciously alive.',
          B2: 'Adapting rural hearth traditions to modern urban flats, Parisian pâtissiers transformed the ceremonial Yule log into an edible icon.',
        },
      },
      {
        id: 'par-m3',
        cityId: 'paris',
        motif: 'lafayette',
        riddleQuestion: 'Where in Paris can visitors stand beneath a 1912 stained-glass cupola to see a giant floating Christmas tree?',
        hint: 'Look up inside a historic Parisian department store near the Opéra.',
        options: ['Inside Galeries Lafayette', 'On top of Notre-Dame', 'Under the Eiffel Tower legs'],
        correctIndex: 0,
        revealExplanation: 'Galeries Lafayette has hung its themed Christmas tree beneath its 1912 Art Nouveau dome since 1976!',
        revealedFactByLevel: {
          A1: 'Inside Galeries Lafayette store under its colourful glass dome!',
          A2: 'Since 1976, Galeries Lafayette suspends a giant festive tree beneath its 1912 glass roof.',
          B1: 'Visitors look up from circular balconies at a hanging themed tree beneath the historic Art Nouveau glass cupola.',
          B2: 'Every season brings a freshly imagined hanging installation framing the 1912 stained-glass atrium of Galeries Lafayette.',
        },
      },
    ],
    speakingConnection: {
      title: 'Paris Discovery Speaking Connection',
      tasks: [
        'Tell your partner three interesting facts you discovered about Paris.',
        'Compare Christmas in Paris with Christmas in your country.',
        'Choose one Parisian tradition (lights, market, or Bûche de Noël) you would like to try.',
        'Plan a quick afternoon route between the Louvre, Notre-Dame, and Champs-Élysées.',
      ],
      byLevel: {
        A1: 'Say 3 simple sentences: name one Paris place, one fact about it, and one French Christmas cake or light display you like.',
        A2: 'Tell your partner 3 Paris facts using Past Simple or Present Simple, and compare Paris’s Bûche de Noël with your favourite dessert at home.',
        B1: 'Explain why Paris feels special at Christmas using at least 3 discovered facts, and design a 3-hour route connecting landmarks and a festive market.',
        B2: 'Synthesize Parisian architectural paradoxes (Eiffel Tower, Louvre Pyramid, Pont Neuf) with festive city rituals, justifying which experience tops your winter itinerary.',
      },
    },
  },

  /* ===================== VIENNA (15 FACTS + 3 MYSTERIES) ===================== */
  {
    cityId: 'vienna',
    galleryTitle: 'DID YOU KNOW? — Vienna: The Imperial Christmas',
    gallerySubtitle: '15 verified palace stories, imperial traditions, market secrets & 3 Viennese mysteries',
    badgeTitle: 'Vienna Explorer Badge',
    facts: [
      {
        id: 'vie-f1',
        cityId: 'vienna',
        category: 'history',
        motif: 'palace',
        title: 'Schönbrunn Palace & Its 1,441 Rooms',
        ukrainianExplanation: 'Палац Шенбрунн був літньою резиденцією імператорів Габсбургів і налічує аж 1441 кімнату, а взимку перед ним влаштовують різдвяний ярмарок.',
        byLevel: {
          A1: {
            englishFact: 'Schönbrunn Palace in Vienna is huge—it has 1,441 rooms! Long ago, emperors stayed there in summer.',
            vocab: [
              { word: 'palace', translationUa: 'палац' },
              { word: 'room', translationUa: 'кімната' },
              { word: 'emperor', translationUa: 'імператор' },
            ],
            discussionQuestion: 'How long would it take to walk through 1,441 rooms?!',
          },
          A2: {
            englishFact: 'Schönbrunn Palace served as the summer palace of Austria’s Habsburg rulers and contains 1,441 rooms. Today it is a UNESCO site hosting a bright winter craft market out front.',
            vocab: [
              { word: 'ruler', translationUa: 'правитель' },
              { word: 'bright', translationUa: 'яскравий' },
              { word: 'courtyard', translationUa: 'внутрішній двір' },
            ],
            discussionQuestion: 'Would you like to visit a yellow imperial palace in the snow?',
          },
          B1: {
            englishFact: 'As the baroque summer residence of the Habsburg monarchy, Schönbrunn Palace boasts 1,441 rooms and vast gardens. Recognised as UNESCO World Heritage, its grand courtyard transforms into a classic winter market each holiday season.',
            vocab: [
              { word: 'monarchy', translationUa: 'монархія' },
              { word: 'baroque', translationUa: 'бароковий' },
              { word: 'transform', translationUa: 'перетворюватися' },
            ],
            discussionQuestion: 'Why do historic palace courtyards make dramatic settings for winter craft markets?',
          },
          B2: {
            englishFact: 'Transformed into an imperial Baroque summer complex of 1,441 rooms under Empress Maria Theresa, Schönbrunn Palace stands on UNESCO’s World Heritage list—anchoring both Austria’s political history and contemporary winter craft fairs in its ceremonial courtyard.',
            vocab: [
              { word: 'imperial', translationUa: 'імператорський' },
              { word: 'ceremonial', translationUa: 'урочистий' },
              { word: 'contemporary', translationUa: 'сучасний' },
            ],
            discussionQuestion: 'How does opening imperial heritage courtyards to public craft fairs keep history alive?',
          },
        },
        interaction: {
          type: 'choose-answer',
          prompt: 'How many rooms does Vienna’s famous Schönbrunn Palace have?',
          options: ['144 rooms', '541 rooms', '1,441 rooms'],
          correctIndex: 2,
          feedbackText: 'Yes! Schönbrunn Palace famously has 1,441 rooms (though visitors tour a curated imperial route of about 40–45 state rooms).',
        },
      },
      {
        id: 'vie-f2',
        cityId: 'vienna',
        category: 'history',
        motif: 'cathedral',
        title: 'St. Stephen’s Towering Roof & Bell',
        ukrainianExplanation: 'Собор Святого Стефана (Stephansdom) у центрі Відня має Південну вежу заввишки понад 136 метрів та яскравий дах з 230 тисяч глазурованих плиток.',
        byLevel: {
          A1: {
            englishFact: 'St. Stephen’s Cathedral stands in central Vienna. Its tall tower is over 136 metres high, and its colourful roof looks like a pattern!',
            vocab: [
              { word: 'cathedral', translationUa: 'собор' },
              { word: 'tile', translationUa: 'черепиця / плитка' },
              { word: 'centre', translationUa: 'центр' },
            ],
            discussionQuestion: 'Would you climb 343 steps to see Vienna from the top?',
          },
          A2: {
            englishFact: 'Stephansdom’s South Tower reaches 136 metres into the Vienna sky, while its roof shines with roughly 230,000 glazed tiles showing eagles and bright diamond patterns.',
            vocab: [
              { word: 'glazed', translationUa: 'глазурований' },
              { word: 'pattern', translationUa: 'візерунок' },
              { word: 'eagle', translationUa: 'орел' },
            ],
            discussionQuestion: 'What patterns do you notice on roofs in old European cities?',
          },
          B1: {
            englishFact: 'Built over centuries starting in the 1100s, Vienna’s Gothic St. Stephen’s Cathedral features a 136-metre South Tower ("Steffl") and a vivid mosaic roof made of about 230,000 glazed tiles.',
            vocab: [
              { word: 'mosaic', translationUa: 'мозаїчний' },
              { word: 'vivid', translationUa: 'яскравий' },
              { word: 'feature', translationUa: 'мати особливість' },
            ],
            discussionQuestion: 'Why do tall medieval church towers remain the compass of old European city centres?',
          },
          B2: {
            englishFact: 'Anchoring Vienna’s historic core since its 12th-century foundations, Gothic Stephansdom is crowned by the 136-metre South Tower and an ornate polychrome roof comprising roughly 230,000 glazed ceramic tiles.',
            vocab: [
              { word: 'polychrome', translationUa: 'багатобарвний' },
              { word: 'ornate', translationUa: 'пишно оздоблений' },
              { word: 'foundation', translationUa: 'фундамент / заснування' },
            ],
            discussionQuestion: 'How do vertical city landmarks create orientation before digital maps exist?',
          },
        },
        interaction: {
          type: 'true-false',
          prompt: 'True or False? St. Stephen’s Cathedral roof in Vienna is decorated with roughly 230,000 glazed tiles.',
          options: ['True', 'False'],
          correctIndex: 0,
          feedbackText: 'True! Around 230,000 vibrant glazed tiles form mosaic chevrons and Austria’s double-headed eagle emblem.',
        },
      },
      {
        id: 'vie-f3',
        cityId: 'vienna',
        category: 'history',
        motif: 'kaffeehaus',
        title: 'UNESCO-Listed Coffeehouse Culture (2011)',
        ukrainianExplanation: 'Віденську кав’ярну культуру в 2011 році внесли до списку нематеріальної спадщини ЮНЕСКО, адже гості тут можуть сидіти годинами за однією чашкою зі склянкою води.',
        byLevel: {
          A1: {
            englishFact: 'In Vienna, cafés are special places to talk, read, and relax slowly. Waiters even bring a free glass of cold water!',
            vocab: [
              { word: 'waiter', translationUa: 'офіціант' },
              { word: 'relax', translationUa: 'відпочивати' },
              { word: 'free water', translationUa: 'безкоштовна вода' },
            ],
            discussionQuestion: 'Do you like sitting quietly in a café for a long chat?',
          },
          A2: {
            englishFact: 'In 2011, UNESCO officially listed Viennese coffeehouse culture as special heritage! Guests can sit peacefully for hours over a single coffee, newspapers, and silver-tray spring water.',
            vocab: [
              { word: 'heritage', translationUa: 'спадщина' },
              { word: 'newspaper', translationUa: 'газета' },
              { word: 'peacefully', translationUa: 'спокійно' },
            ],
            discussionQuestion: 'Why is a free glass of water on a tray such a nice cafe custom?',
          },
          B1: {
            englishFact: 'Added to Austria’s UNESCO Intangible Cultural Heritage inventory in 2011, traditional Viennese coffeehouses are famous for marble tables, newspapers on wooden holders, and welcoming guests to linger unhurriedly.',
            vocab: [
              { word: 'linger', translationUa: 'залишатися довго' },
              { word: 'intangible', translationUa: 'нематеріальний' },
              { word: 'marble', translationUa: 'мармур' },
            ],
            discussionQuestion: 'Should modern coffee shops welcome slow readers or encourage quick table turnover?',
          },
          B2: {
            englishFact: 'Inscribed in Austria’s national UNESCO Intangible Cultural Heritage inventory in 2011, the classic Viennese Kaffeehaus functions as an urban "extended living room", where ordering a single Melange buys unhurried hours alongside marble tables and complimentary spring water.',
            vocab: [
              { word: 'inscribe', translationUa: 'внести до реєстру' },
              { word: 'complimentary', translationUa: 'безкоштовний (від закладу)' },
              { word: 'ritual', translationUa: 'ритуал' },
            ],
            discussionQuestion: 'How do slow social spaces like Viennese cafés nurture conversation and creativity in fast cities?',
          },
        },
        interaction: {
          type: 'complete-info',
          prompt: 'Complete the heritage fact: Viennese Coffee House Culture was added to Austria’s UNESCO heritage list in _____.',
          options: ['1955', '2011', '2023'],
          correctIndex: 1,
          feedbackText: '2011! It entered Austria’s national UNESCO Intangible Cultural Heritage inventory in 2011.',
        },
      },
      {
        id: 'vie-f4',
        cityId: 'vienna',
        category: 'history',
        motif: 'palace',
        title: 'Imperial Music: Mozart & Beethoven',
        ukrainianExplanation: 'Відень часто називають світовою столицею класичної музики — саме тут жили, писали шедеври та виступали Моцарт, Бетховен, Гайдн і Штраус.',
        byLevel: {
          A1: {
            englishFact: 'Vienna is famous all over the world for music! Mozart and Beethoven lived and played music in Vienna.',
            vocab: [
              { word: 'famous', translationUa: 'відомий' },
              { word: 'concert', translationUa: 'концерт' },
              { word: 'composer', translationUa: 'композитор' },
            ],
            discussionQuestion: 'Can you name one famous classical composer?',
          },
          A2: {
            englishFact: 'Known as Europe’s classical music capital, Vienna was home to Mozart, Beethoven, Haydn, and Strauss. Even at age six in 1762, young Mozart performed inside Schönbrunn Palace!',
            vocab: [
              { word: 'perform', translationUa: 'виступати' },
              { word: 'orchestra', translationUa: 'оркестр' },
              { word: 'classical', translationUa: 'класичний' },
            ],
            discussionQuestion: 'Would you feel nervous performing music inside an imperial palace at age six?',
          },
          B1: {
            englishFact: 'Vienna earned global fame as the capital of classical music because great masters—including Haydn, Mozart, Beethoven, Schubert, and Johann Strauss—composed there and filled imperial halls with concerts.',
            vocab: [
              { word: 'compose', translationUa: 'складати музику' },
              { word: 'imperial', translationUa: 'імператорський' },
              { word: 'reputation', translationUa: 'репутація' },
            ],
            discussionQuestion: 'Does holiday winter weather make classical orchestral concerts feel extra special?',
          },
          B2: {
            englishFact: 'Few cities rival Vienna’s musical lineage: serving as creative crucible for the First Viennese School—Haydn, Mozart, and Beethoven—and later the Strauss dynasty, whose waltzes still define festive winter galas in golden concert halls.',
            vocab: [
              { word: 'lineage', translationUa: 'родовід / спадкоємність' },
              { word: 'crucible', translationUa: 'осередок / горнило' },
              { word: 'gala', translationUa: 'гала-концерт' },
            ],
            discussionQuestion: 'Why does historic musical heritage remain central to Vienna’s cultural tourism?',
          },
        },
        interaction: {
          type: 'guess-city',
          prompt: 'Guess the City! Known as Europe’s classical music capital where six-year-old Mozart once played at Schönbrunn Palace.',
          options: ['Paris', 'Vienna', 'New York'],
          correctIndex: 1,
          feedbackText: 'Vienna! Mozart played at Schönbrunn Palace for Empress Maria Theresa in 1762.',
        },
      },
      {
        id: 'vie-f5',
        cityId: 'vienna',
        category: 'history',
        motif: 'market',
        title: 'Historic Markets Tracing Back to 1296',
        ukrainianExplanation: 'Традиція зимових міських базарів у Відні сягає XIII століття: ще у 1296–1298 роках герцог Альбрехт I дав містянам привілей на зимовий ярмарок («Krippenmarkt»).',
        byLevel: {
          A1: {
            englishFact: 'Winter markets in Vienna are super old! People started holding winter markets in Vienna over 700 years ago.',
            vocab: [
              { word: 'market', translationUa: 'ярмарок' },
              { word: 'hundred years', translationUa: 'сотня років' },
              { word: 'winter', translationUa: 'зима' },
            ],
            discussionQuestion: 'Isn’t it cool that people shopped at markets 700 years ago too?',
          },
          A2: {
            englishFact: 'Vienna’s winter market history goes back to the late 1290s, when Duke Albrecht I gave citizens permission to host a December winter fair—leading centuries later to today’s Christkindlmarkts.',
            vocab: [
              { word: 'citizen', translationUa: 'містянин' },
              { word: 'permission', translationUa: 'дозвіл' },
              { word: 'centuries', translationUa: 'століття' },
            ],
            discussionQuestion: 'What items did people probably buy at winter markets 700 years ago?',
          },
          B1: {
            englishFact: 'Vienna’s winter fair roots date back to the late 13th century (around 1296/1298), when merchants gained the royal privilege to sell winter supplies in December—eventually evolving into modern wooden Christkindlmarkt stalls.',
            vocab: [
              { word: 'merchant', translationUa: 'купець / торговець' },
              { word: 'privilege', translationUa: 'привілей' },
              { word: 'evolve', translationUa: 'розвиватися' },
            ],
            discussionQuestion: 'How have Christmas markets shifted from practical winter food fairs to festive tourism hubs?',
          },
          B2: {
            englishFact: 'The civic ancestry of Vienna’s December markets stretches back to the 1290s under Duke Albrecht I’s "Dezembermarkt" charter, long before 19th-century Christkindlmarkts blended handcrafted ornaments with illuminated Rathausplatz stalls.',
            vocab: [
              { word: 'ancestry', translationUa: 'коріння / походження' },
              { word: 'charter', translationUa: 'грамота / указ' },
              { word: 'handcrafted', translationUa: 'виготовлений вручну' },
            ],
            discussionQuestion: 'Why do traditions rooted in centuries-old civic history feel especially authentic?',
          },
        },
        interaction: {
          type: 'true-false',
          prompt: 'True or False? Vienna’s winter fair traditions trace their documented roots back to the late 1290s.',
          options: ['True', 'False'],
          correctIndex: 0,
          feedbackText: 'True! Records show Vienna was granted December winter-market privileges in the late 1290s.',
        },
      },
      {
        id: 'vie-f6',
        cityId: 'vienna',
        category: 'christmas',
        motif: 'market',
        title: 'Christkindlmarkt at Rathausplatz',
        isLegendOrSeasonalNote: 'Dates & seasonal ice paths depend on each winter’s city schedule',
        ukrainianExplanation: 'Перед неоготичною будівлею ратуші (Rathausplatz) взимку розгортають один із найвідоміших різдвяних ярмарків Європи з дерев’яними ятками, іграшками та теплим пуншем.',
        byLevel: {
          A1: {
            englishFact: 'In winter, a big Christmas market opens in front of Vienna’s Town Hall. You can buy wooden toys and drink warm fruit punch!',
            vocab: [
              { word: 'Town Hall', translationUa: 'ратуша' },
              { word: 'wooden toy', translationUa: 'дерев’яна іграшка' },
              { word: 'warm punch', translationUa: 'теплий пунш' },
            ],
            discussionQuestion: 'Would you drink hot apple punch or eat roasted chestnuts first?',
          },
          A2: {
            englishFact: 'The square in front of Vienna’s neo-Gothic City Hall (Rathausplatz) hosts dozens of wooden market stalls selling carved ornaments, hot drinks, and pastries every Advent season.',
            vocab: [
              { word: 'stall', translationUa: 'ятка / кіоск' },
              { word: 'carved', translationUa: 'різьблений' },
              { word: 'ornament', translationUa: 'ялинкова прикраса' },
            ],
            discussionQuestion: 'What colour mug or ornament would you pick as a Vienna souvenir?',
          },
          B1: {
            englishFact: 'Framed by the illuminated towers of Vienna’s Rathaus, the Christkindlmarkt features wooden craft stalls, traditional Advent concerts, and festive park lights—though exact dates and ice-skating trails shift slightly each season.',
            vocab: [
              { word: 'illuminated', translationUa: 'підсвічений' },
              { word: 'framed by', translationUa: 'обрамлений чимось' },
              { word: 'Advent', translationUa: 'Адвент (передріздвяний час)' },
            ],
            discussionQuestion: 'What gives an outdoor winter square a truly festive mood?',
          },
          B2: {
            englishFact: 'Set before Vienna’s 19th-century neo-Gothic Rathaus, the Rathausplatz Christkindlmarkt blends artisanal woodcraft, seasonal brass choirs, and illuminated tree canopies—its seasonal ice paths and stall layouts adapting each winter.',
            vocab: [
              { word: 'artisanal', translationUa: 'ремісничий' },
              { word: 'brass choir', translationUa: 'духовий ансамбль' },
              { word: 'canopy', translationUa: 'полог / крона дерев' },
            ],
            discussionQuestion: 'How do civic squares like Rathausplatz cultivate shared public joy during dark winter months?',
          },
        },
        interaction: {
          type: 'would-you-visit',
          prompt: 'Would You Like to Visit? Which corner of Rathausplatz sounds best to you: handmade ornament stalls, spiced punch, or an outdoor skating path?',
          feedbackText: 'Tell your partner which corner you would head to first and why!',
        },
      },
      {
        id: 'vie-f7',
        cityId: 'vienna',
        category: 'christmas',
        motif: 'krampus-legend',
        title: 'St. Nicholas & The Krampus Folklore',
        isLegendOrSeasonalNote: 'Alpine folklore & legend (5–6 December)',
        ukrainianExplanation: 'В альпійському фольклорі Австрії 5–6 грудня святкують День Святого Миколая, якого за давньою легендою часто супроводжує кошлатий казковий персонаж Крампус.',
        byLevel: {
          A1: {
            englishFact: 'On December 6 in Austrian stories, kind St. Nicholas brings sweets. Old folklore also tells a story about noisy Krampus!',
            vocab: [
              { word: 'story', translationUa: 'історія / легенда' },
              { word: 'sweet', translationUa: 'солодощі' },
              { word: 'noisy', translationUa: 'гучний' },
            ],
            discussionQuestion: 'Are holiday legends in your country gentle, funny, or a little spooky?',
          },
          A2: {
            englishFact: 'In Austrian winter folklore around December 5–6, gentle St. Nicholas rewards children with chocolates and nuts, while the legendary horned Krampus plays the dramatic mischief-warner in folk parades.',
            vocab: [
              { word: 'folklore', translationUa: 'фольклор' },
              { word: 'gentle', translationUa: 'добрий / лагідний' },
              { word: 'parade', translationUa: 'парад / хода' },
            ],
            discussionQuestion: 'Why do old winter folk legends often have both a kind helper and a spooky character?',
          },
          B1: {
            englishFact: 'Rooted in Alpine folklore rather than church history, early-December Austrian custom pairs generous Saint Nicholas (December 6) with Krampus—a costumed folk figure symbolizing winter mischief in traditional Krampuslauf street legends.',
            vocab: [
              { word: 'symbolize', translationUa: 'символізувати' },
              { word: 'costumed', translationUa: 'вдягнений у костюм' },
              { word: 'mischief', translationUa: 'пустощі' },
            ],
            discussionQuestion: 'Why is it helpful to clearly distinguish playful folk legends from real traditions?',
          },
          B2: {
            englishFact: 'Distinct from mainstream gift-giving customs, centuries-old Alpine folklore pits benevolent Saint Nicholas (Nikolaus on December 6) against Krampus—a theatrical horned folk figure enacted in costumed regional processions on Krampusnacht (December 5).',
            vocab: [
              { word: 'benevolent', translationUa: 'доброзичливий' },
              { word: 'theatrical', translationUa: 'театралізований' },
              { word: 'procession', translationUa: 'хода / процесія' },
            ],
            discussionQuestion: 'What cultural roles do dramatic winter folklore characters continue to play in modern communities?',
          },
        },
        interaction: {
          type: 'compare-traditions',
          prompt: 'Compare Traditions: Compare Austria’s December 6 St. Nicholas tradition with St. Nicholas Day in Ukraine!',
          feedbackText: 'Share two things both countries have in common and one folklore difference!',
        },
      },
      {
        id: 'vie-f8',
        cityId: 'vienna',
        category: 'christmas',
        motif: 'austrian-cookies',
        title: 'The Christkind & Advent Wreath',
        isLegendOrSeasonalNote: 'Traditional Austrian Christmas Eve belief & legend',
        ukrainianExplanation: 'В Австрії за різдвяною традицією дітям подарунки на Святвечір 24 грудня приносить не Санта, а янголоподібне Дитятко («Christkind»), а чотири неділі до Різдва запалюють свічки на вінку Адвенту.',
        byLevel: {
          A1: {
            englishFact: 'In Austria, families light four candles on an Advent wreath before Christmas. And on December 24, the angelic "Christkind" brings gifts in family stories!',
            vocab: [
              { word: 'candle', translationUa: 'свічка' },
              { word: 'wreath', translationUa: 'вінок' },
              { word: 'December 24', translationUa: '24 грудня' },
            ],
            discussionQuestion: 'Do you count down the Sundays or days before winter holidays?',
          },
          A2: {
            englishFact: 'Each of the four Sundays before Christmas, families light one candle on a pine Advent wreath ("Adventskranz"). In Austrian tradition, gifts on December 24 are said to come from the angelic Christkind!',
            vocab: [
              { word: 'pine', translationUa: 'сосновий' },
              { word: 'bell', translationUa: 'дзвіночок' },
              { word: 'angelic', translationUa: 'янгольський' },
            ],
            discussionQuestion: 'Does lighting candles make winter evenings feel warmer?',
          },
          B1: {
            englishFact: 'Rather than Santa Claus, Austrian family custom attributes December 24 gifts to the golden-haired angelic Christkind—announced by a tiny silver bell—while counting the four weeks ahead via the pine Advent wreath.',
            vocab: [
              { word: 'attribute', translationUa: 'приписувати' },
              { word: 'announce', translationUa: 'оголошувати' },
              { word: 'custom', translationUa: 'звичай' },
            ],
            discussionQuestion: 'Why is December 24 evening (Heiliger Abend) the biggest celebration moment in Austria?',
          },
          B2: {
            englishFact: 'Reflecting central European heritage, Austrian families mark the countdown with a four-candle pine Adventskranz; on Heiliger Abend (December 24), traditional legend credits presents to the unseen angelic Christkind ringing a delicate silver bell.',
            vocab: [
              { word: 'countdown', translationUa: 'зворотний відлік' },
              { word: 'unseen', translationUa: 'невидимий' },
              { word: 'delicate', translationUa: 'ніжний / крихкий' },
            ],
            discussionQuestion: 'Why have European traditions resisted replacing local figures like the Christkind entirely?',
          },
        },
        interaction: {
          type: 'choose-answer',
          prompt: 'In traditional Austrian Christmas Eve family folklore, who leaves gifts beneath the tree on December 24?',
          options: ['The Christkind (angelic gift-bringer)', 'An ice bear', 'The palace postmaster'],
          correctIndex: 0,
          feedbackText: 'The Christkind! Families traditionally ring a small bell to signal that the tree and presents are ready.',
        },
      },
      {
        id: 'vie-f9',
        cityId: 'vienna',
        category: 'christmas',
        motif: 'market',
        title: 'Collectible Glühwein & Punch Mugs',
        ukrainianExplanation: 'На віденських різдвяних ярмарках гарячий пунш і какао подають у спеціальних керамічних кружках із заставою («Pfand»): гості можуть повернути кружку або забрати її додому як сувенір.',
        byLevel: {
          A1: {
            englishFact: 'At Vienna markets, warm drinks come in cute ceramic mugs—not paper cups! You can return the mug or keep it as a souvenir.',
            vocab: [
              { word: 'mug', translationUa: 'кружка' },
              { word: 'paper cup', translationUa: 'паперовий стаканчик' },
              { word: 'keep', translationUa: 'залишити собі' },
            ],
            discussionQuestion: 'Would you keep a heart-shaped Christmas mug as a souvenir?',
          },
          A2: {
            englishFact: 'Instead of throwaway cups, Viennese Christmas markets serve hot punch and cocoa in real decorated mugs for a small deposit ("Pfand"). Return the mug to get your coins back—or take it home!',
            vocab: [
              { word: 'deposit', translationUa: 'застава' },
              { word: 'throwaway', translationUa: 'одноразовий' },
              { word: 'decorated', translationUa: 'прикрашений' },
            ],
            discussionQuestion: 'Why is the reusable deposit mug system great for the environment?',
          },
          B1: {
            englishFact: 'To avoid mountains of plastic waste, Vienna’s Christkindlmarkt stalls serve warm spiced drinks in festive ceramic mugs using a small refundable deposit ("Pfand") system—letting visitors choose eco-refunds or collectible keepsakes.',
            vocab: [
              { word: 'refundable', translationUa: 'який повертається' },
              { word: 'waste', translationUa: 'відходи / сміття' },
              { word: 'keepsake', translationUa: 'сувенір на пам’ять' },
            ],
            discussionQuestion: 'Should winter festivals in every city adopt reusable deposit mugs?',
          },
          B2: {
            englishFact: 'Combining sustainability with festive charm, Viennese Christmas markets eliminate disposable cups via a refundable "Pfand" ceramic-mug system—inviting visitors to return vessels for cash or retain the annually illustrated edition as a collectible.',
            vocab: [
              { word: 'eliminate', translationUa: 'усунути / виключити' },
              { word: 'disposable', translationUa: 'одноразовий' },
              { word: 'vessel', translationUa: 'посудина' },
            ],
            discussionQuestion: 'Can clever deposit economics turn eco-friendly habits into fun cultural souvenirs?',
          },
        },
        interaction: {
          type: 'what-would-you-do',
          prompt: 'What Would You Do? You finished warm apple punch in a colourful Vienna booth mug—would you return it for €4–5 deposit or pack it in your suitcase?',
          feedbackText: 'Tell your partner whether you are team refund or team souvenir mug!',
        },
      },
      {
        id: 'vie-f10',
        cityId: 'vienna',
        category: 'christmas',
        motif: 'cathedral',
        title: '“Silent Night” — Austria’s Gift to the World',
        ukrainianExplanation: 'Знаменита різдвяна пісня «Silent Night» («Тиха ніч» / «Stille Nacht») уперше прозвучала в австрійському селищі Оберндорф у 1818 році — її написали Йозеф Мор і Франц Ксавер Грубер під гітару.',
        byLevel: {
          A1: {
            englishFact: 'The famous Christmas carol "Silent Night" started in Austria in 1818! Two friends first played it on a guitar.',
            vocab: [
              { word: 'carol', translationUa: 'різдвяна пісня' },
              { word: 'guitar', translationUa: 'гітара' },
              { word: 'village', translationUa: 'село' },
            ],
            discussionQuestion: 'Can you hum the tune of "Silent Night"?',
          },
          A2: {
            englishFact: '"Stille Nacht" ("Silent Night") was first sung in Austria on Christmas Eve 1818 by Joseph Mohr and Franz Xaver Gruber—and today it is translated into over 300 languages!',
            vocab: [
              { word: 'translate', translationUa: 'перекласти' },
              { word: 'poem', translationUa: 'вірш' },
              { word: 'melody', translationUa: 'мелодія' },
            ],
            discussionQuestion: 'Why do peaceful melodies become loved across so many countries?',
          },
          B1: {
            englishFact: 'Written by priest Joseph Mohr and composed by schoolteacher Franz Xaver Gruber, "Silent Night" ("Stille Nacht") premiered in Oberndorf, Austria, on Christmas Eve 1818 with just guitar accompaniment—later recognised by UNESCO as cultural heritage.',
            vocab: [
              { word: 'premiere', translationUa: 'вперше прозвучати' },
              { word: 'accompaniment', translationUa: 'супровід / акомпанемент' },
              { word: 'recognise', translationUa: 'визнавати' },
            ],
            discussionQuestion: 'What makes simple acoustic music feel so fitting for Christmas Eve?',
          },
          B2: {
            englishFact: 'First performed with simple guitar accompaniment on December 24, 1818, in Oberndorf near Salzburg by lyricist Joseph Mohr and composer Franz Gruber, "Stille Nacht" ("Silent Night") has since crossed into more than 300 languages and earned Austrian UNESCO heritage status.',
            vocab: [
              { word: 'lyricist', translationUa: 'автор слів' },
              { word: 'heritage status', translationUa: 'статус спадщини' },
              { word: 'transcend', translationUa: 'долати межі' },
            ],
            discussionQuestion: 'Why does a humble village carol from 1818 still unite concert halls and living rooms globally?',
          },
        },
        interaction: {
          type: 'true-false',
          prompt: 'True or False? "Silent Night" was originally composed in Austria in 1818 and first performed with a guitar.',
          options: ['True', 'False'],
          correctIndex: 0,
          feedbackText: 'True! First sung in Oberndorf, Austria, on Christmas Eve 1818 with guitar accompaniment.',
        },
      },
      {
        id: 'vie-f11',
        cityId: 'vienna',
        category: 'unusual',
        motif: 'palace',
        title: 'The World’s Oldest Zoo (1752)',
        ukrainianExplanation: 'У парку палацу Шенбрунн розташований «Tiergarten Schönbrunn» — найстаріший безперервно діючий зоопарк у світі, відкритий для відвідувачів ще у 1752 році.',
        byLevel: {
          A1: {
            englishFact: 'Beside Schönbrunn Palace sits the oldest zoo in the world! It opened in 1752—over 270 years ago!',
            vocab: [
              { word: 'zoo', translationUa: 'зоопарк' },
              { word: 'animal', translationUa: 'тварина' },
              { word: 'park', translationUa: 'парк' },
            ],
            discussionQuestion: 'Which animal would you visit first at an old royal zoo?',
          },
          A2: {
            englishFact: 'Believe it or not, Tiergarten Schönbrunn inside Vienna’s palace gardens opened in 1752—making it the world’s oldest continuously operating zoo!',
            vocab: [
              { word: 'continuously', translationUa: 'безперервно' },
              { word: 'garden', translationUa: 'сад' },
              { word: 'scientific', translationUa: 'науковий' },
            ],
            discussionQuestion: 'How do modern animal conservation parks differ from old royal menageries?',
          },
          B1: {
            englishFact: 'Founded in 1752 inside the Schönbrunn estate, Tiergarten Schönbrunn is the world’s oldest continually operating zoo—evolving over 270 years from an imperial curiosity pavilion into a modern wildlife conservation centre.',
            vocab: [
              { word: 'conservation', translationUa: 'охорона природи' },
              { word: 'pavilion', translationUa: 'павільйон' },
              { word: 'curiosity', translationUa: 'рідкість / цікавинка' },
            ],
            discussionQuestion: 'What role should historic city zoos play in protecting endangered species today?',
          },
          B2: {
            englishFact: 'Inaugurated in 1752 as an imperial Baroque menagerie in the Schönbrunn grounds, Tiergarten Schönbrunn holds the distinction of being the oldest continuously operating zoo globally—having transitioned into biodiversity research and conservation breeding.',
            vocab: [
              { word: 'menagerie', translationUa: 'звіринець' },
              { word: 'distinction', translationUa: 'відзнака / першість' },
              { word: 'biodiversity', translationUa: 'біорізноманіття' },
            ],
            discussionQuestion: 'How can heritage zoological institutions reconcile 18th-century origins with modern animal welfare expectations?',
          },
        },
        interaction: {
          type: 'fact-or-myth',
          prompt: 'Fact or Myth? Vienna’s Schönbrunn Zoo has been operating continuously since 1752, making it the oldest in the world.',
          options: ['Real Fact!', 'Just a Myth!'],
          correctIndex: 0,
          feedbackText: 'Real Fact! Founded in 1752 in Schönbrunn’s gardens, Tiergarten Schönbrunn is the oldest continuously operating zoo.',
        },
      },
      {
        id: 'vie-f12',
        cityId: 'vienna',
        category: 'unusual',
        motif: 'kaffeehaus',
        title: 'Why Waiters Bring Water on a Silver Tray',
        ukrainianExplanation: 'Спочатку склянка води на срібній таці біля кави мала практичну користь: гості могли покласти туди використану ложку або випити гірської води перед кавою, щоб відчути чистий смак.',
        byLevel: {
          A1: {
            englishFact: 'In Vienna cafés, waiters bring cold water on a tiny silver tray next to coffee. Drinking water first cleans your taste before sweet pastries!',
            vocab: [
              { word: 'silver tray', translationUa: 'срібна таця' },
              { word: 'clean', translationUa: 'освіжити / очистити' },
              { word: 'taste', translationUa: 'смак' },
            ],
            discussionQuestion: 'Do cafés in your city also bring free water with coffee?',
          },
          A2: {
            englishFact: 'Waiters in Vienna don’t bring cold Alpine water just to be polite—drinking crisp water resets your palate before espresso, and historically signalled clean local spring water!',
            vocab: [
              { word: 'palate', translationUa: 'смакові рецептори / піднебіння' },
              { word: 'signal', translationUa: 'свідчити / показувати' },
              { word: 'spring water', translationUa: 'джерельна вода' },
            ],
            discussionQuestion: 'Have you ever drunk cold water before tasting chocolate or cake?',
          },
          B1: {
            englishFact: 'The complimentary glass of mountain spring water accompanying every Viennese coffee served two clever purposes: showing off Vienna’s 19th-century clean Alpine pipeline AND refreshing guests’ palates so they lingered longer.',
            vocab: [
              { word: 'pipeline', translationUa: 'водогін' },
              { word: 'refresh', translationUa: 'освіжати' },
              { word: 'subtle', translationUa: 'тонкий' },
            ],
            discussionQuestion: 'What small hospitality gesture immediately makes you feel welcome in a café?',
          },
          B2: {
            englishFact: 'The silver-tray glass of tap water beside Viennese coffee blends 19th-century civic pride in Vienna’s gravity-fed Alpine aqueduct with clever gastronomy: cleansing the palate between espresso and sweets while silently welcoming guests to stay unhurriedly.',
            vocab: [
              { word: 'aqueduct', translationUa: 'акведук / водогін' },
              { word: 'civic pride', translationUa: 'гордість за місто' },
              { word: 'gastronomy', translationUa: 'гастрономія' },
            ],
            discussionQuestion: 'How do tiny cultural habits capture both urban engineering history and culinary etiquette?',
          },
        },
        interaction: {
          type: 'what-surprised',
          prompt: 'What Surprised You? What is the clever reason Vienna cafés serve free mountain spring water with coffee?',
          feedbackText: 'Share the two reasons (cleansing taste + pride in clean Alpine water) with your partner!',
        },
      },
      {
        id: 'vie-f13',
        cityId: 'vienna',
        category: 'unusual',
        motif: 'cathedral',
        title: 'The Giant Voice of “Pummerin” Bell',
        ukrainianExplanation: 'Головний дзвін собору Святого Стефана «Пуммерін» важить понад 20 тонн, і його урочисто вмикають лише на великі свята — зокрема напередодні Нового року та Різдва.',
        byLevel: {
          A1: {
            englishFact: 'St. Stephen’s Cathedral has a giant bell named "Pummerin". It weighs over 20 tonnes and only rings on big holidays!',
            vocab: [
              { word: 'bell', translationUa: 'дзвін' },
              { word: 'weigh', translationUa: 'важити' },
              { word: 'ring', translationUa: 'дзвонити' },
            ],
            discussionQuestion: 'Can you hear giant church bells across a whole city?',
          },
          A2: {
            englishFact: 'Known affectionately as "Pummerin" (because of its deep booming voice), St. Stephen’s biggest bell weighs over 20 tonnes and rings chiefly on Christmas Eve and New Year’s midnight.',
            vocab: [
              { word: 'deep sound', translationUa: 'низький звук' },
              { word: 'midnight', translationUa: 'північ' },
              { word: 'chiefly', translationUa: 'головним чином' },
            ],
            discussionQuestion: 'Why does saving a giant bell only for special holidays make its sound thrilling?',
          },
          B1: {
            englishFact: 'Suspended in the North Tower of Stephansdom, Austria’s largest bell—"Pummerin"—weighs roughly 20.1 tonnes (cast from old metal after WWII) and tolls only on major holidays like Christmas Eve and midnight on New Year’s Eve.',
            vocab: [
              { word: 'toll', translationUa: 'урочисто бити (про дзвін)' },
              { word: 'suspend', translationUa: 'підвісити' },
              { word: 'major', translationUa: 'важливий' },
            ],
            discussionQuestion: 'What traditional sounds mark the arrival of New Year or Christmas in your country?',
          },
          B2: {
            englishFact: 'Weighing over 20 metric tonnes in Stephansdom’s North Tower, the recast 1951 Pummerin is among Europe’s heaviest swinging bells—reserved solely for solemn civic occasions, Christmas Eve, and ringing in the Austrian New Year.',
            vocab: [
              { word: 'solemn', translationUa: 'урочистий' },
              { word: 'recast', translationUa: 'перелитий (з металу)' },
              { word: 'broadcast', translationUa: 'транслювати' },
            ],
            discussionQuestion: 'How do acoustic city traditions create shared collective moments across distances?',
          },
        },
        interaction: {
          type: 'tell-partner',
          prompt: 'Tell Your Travel Partner: What sounds (bells, songs, fireworks, or quiet snow) tell you the holidays have begun?',
          feedbackText: 'Describe two holiday sounds aloud and why they feel meaningful!',
        },
      },
      {
        id: 'vie-f14',
        cityId: 'vienna',
        category: 'food',
        motif: 'austrian-cookies',
        title: 'Vanillekipferl — Crescent Holiday Cookies',
        ukrainianExplanation: 'Ніжне розсипчасте печиво у формі півмісяця з ваніллю та мигдалем або лісовими горіхами («Vanillekipferl») — головна різдвяна випічка в австрійських сім’ях.',
        byLevel: {
          A1: {
            englishFact: 'Austrian families bake sweet half-moon cookies called "Vanillekipferl" for Christmas. They taste of vanilla and butter!',
            vocab: [
              { word: 'bake', translationUa: 'пекти' },
              { word: 'half-moon', translationUa: 'півмісяць' },
              { word: 'butter', translationUa: 'вершкове масло' },
            ],
            discussionQuestion: 'Do you like baking cookies with your family in winter?',
          },
          A2: {
            englishFact: 'One of Austria’s best-loved Christmas biscuits is "Vanillekipferl": tender crescent-shaped shortbread cookies made with ground nuts and rolled warm in fragrant vanilla sugar.',
            vocab: [
              { word: 'crescent', translationUa: 'півмісяць' },
              { word: 'ground nuts', translationUa: 'мелені горіхи' },
              { word: 'fragrant', translationUa: 'ароматний' },
            ],
            discussionQuestion: 'Careful for allergy friends—why do Vanillekipferl contain nuts?',
          },
          B1: {
            englishFact: 'No Austrian Advent cookie tin feels complete without Vanillekipferl—delicate melt-in-the-mouth crescent biscuits crafted from butter, flour, and ground almonds, hazelnuts or walnuts, dusted generously with vanilla sugar.',
            vocab: [
              { word: 'tin', translationUa: 'бляшанка (для печива)' },
              { word: 'dust with', translationUa: 'посипати' },
              { word: 'nutty', translationUa: 'горіховий' },
            ],
            discussionQuestion: 'What traditional baked treat smells like winter holidays in your home?',
          },
          B2: {
            englishFact: 'At the heart of Austria’s December baking tradition sit Vanillekipferl: crumbly nut-and-butter crescents coated while still warm in vanilla-infused caster sugar—symbolizing cozy domestic hospitality alongside dozens of assorted Advent cookies.',
            vocab: [
              { word: 'crumbly', translationUa: 'розсипчастий' },
              { word: 'assorted', translationUa: 'різноманітний' },
              { word: 'domestic', translationUa: 'домашній / родинний' },
            ],
            discussionQuestion: 'Why does home baking remain a cornerstone of winter celebrations even when bakeries sell everything?',
          },
        },
        interaction: {
          type: 'choose-answer',
          prompt: 'Which ingredient gives Austrian Vanillekipferl cookies their signature aroma and flavour?',
          options: ['Vanilla sugar and ground nuts', 'Tomato sauce and herbs', 'Chilli pepper and lime'],
          correctIndex: 0,
          feedbackText: 'Vanilla sugar and finely ground nuts (like almonds, walnuts, or hazelnuts) make them melt in your mouth!',
        },
      },
      {
        id: 'vie-f15',
        cityId: 'vienna',
        category: 'food',
        motif: 'kaffeehaus',
        title: 'The 1832 Invention of Sachertorte',
        ukrainianExplanation: 'Знаменитий шоколадний торт «Захер» з абрикосовим джемом вигадав у 1832 році 16-річний учень кухаря Франц Захер у Відні, коли шеф-кухар захворів перед важливою вечерею.',
        byLevel: {
          A1: {
            englishFact: 'Vienna’s famous chocolate cake is "Sachertorte". It has apricot jam inside—and a 16-year-old boy created it in 1832!',
            vocab: [
              { word: 'chocolate cake', translationUa: 'шоколадний торт' },
              { word: 'apricot jam', translationUa: 'абрикосовий джем' },
              { word: 'young cook', translationUa: 'молодий кухар' },
            ],
            discussionQuestion: 'Do chocolate and sweet apricot jam sound good together?',
          },
          A2: {
            englishFact: 'When Vienna’s head chef fell ill in 1832, 16-year-old apprentice cook Franz Sacher stepped in and invented Sachertorte: rich dark chocolate sponge layered with tangy apricot jam.',
            vocab: [
              { word: 'apprentice', translationUa: 'учень (майстра)' },
              { word: 'fall ill', translationUa: 'захворіти' },
              { word: 'tangy', translationUa: 'з легкою кислинкою' },
            ],
            discussionQuestion: 'Have you ever tried cooking something new when helping in the kitchen?',
          },
          B1: {
            englishFact: 'Created in Vienna in 1832 when 16-year-old apprentice Franz Sacher had to step up for an ill head chef before Prince Metternich’s guests, Sachertorte pairs dense dark chocolate cake with smooth apricot jam and glossy glaze.',
            vocab: [
              { word: 'step up', translationUa: 'взяти відповідальність' },
              { word: 'dense', translationUa: 'щільний / насичений' },
              { word: 'glaze', translationUa: 'глазур' },
            ],
            discussionQuestion: 'Why do accidental inventions under pressure sometimes become world classics?',
          },
          B2: {
            englishFact: 'Born of crisis in 1832 when 16-year-old culinary apprentice Franz Sacher filled in for an ailing head chef at Prince Metternich’s court, Original Sachertorte—combining chocolate sponge, tart apricot preserves, and tempered chocolate icing—sparked decades of legal pastry debate.',
            vocab: [
              { word: 'ailing', translationUa: 'хворий / нездужий' },
              { word: 'preserves', translationUa: 'варення / конфітюр' },
              { word: 'tempered', translationUa: 'темперований (шоколад)' },
            ],
            discussionQuestion: 'Do original heritage recipes deserve trademark protection like Original Sachertorte?',
          },
        },
        interaction: {
          type: 'true-false',
          prompt: 'True or False? A 16-year-old apprentice cook named Franz Sacher created Sachertorte in 1832.',
          options: ['True', 'False'],
          correctIndex: 0,
          feedbackText: 'True! When the head pastry chef fell ill, young Franz Sacher rose to the challenge in 1832.',
        },
      },
    ],
    mysteries: [
      {
        id: 'vie-m1',
        cityId: 'vienna',
        motif: 'kaffeehaus',
        riddleQuestion: 'Which surprising teen invention became Vienna’s most famous chocolate cake in 1832?',
        hint: 'It pairs dark chocolate with sweet apricot jam.',
        options: ['Sachertorte', 'Pavlova', 'Panettone'],
        correctIndex: 0,
        revealExplanation: '16-year-old Franz Sacher created Sachertorte in 1832 when his head chef got sick!',
        revealedFactByLevel: {
          A1: 'Sachertorte! A 16-year-old cook made it in 1832!',
          A2: 'Teenager Franz Sacher stepped in to make a rich chocolate-and-apricot dessert for important dinner guests.',
          B1: 'That unplanned substitute dessert became world-famous Vienna Sachertorte, usually served alongside unsweetened whipped cream.',
          B2: 'Franz Sacher’s 1832 last-minute chocolate-apricot creation evolved into one of Europe’s most fiercely guarded culinary trademarks.',
        },
      },
      {
        id: 'vie-m2',
        cityId: 'vienna',
        motif: 'cathedral',
        riddleQuestion: 'Which global Christmas song premiered with only a guitar in an Austrian village in 1818?',
        hint: 'Its original German title is "Stille Nacht".',
        options: ['Jingle Bells', 'Silent Night', 'Frosty the Snowman'],
        correctIndex: 1,
        revealExplanation: 'Joseph Mohr and Franz Xaver Gruber performed "Silent Night" ("Stille Nacht") on Christmas Eve 1818 in Oberndorf, Austria.',
        revealedFactByLevel: {
          A1: 'Silent Night! It started in Austria in 1818.',
          A2: 'Two Austrian friends played "Silent Night" on guitar on December 24, 1818.',
          B1: 'Now sung in over 300 languages, "Silent Night" traces back to a tiny village church near Salzburg in 1818.',
          B2: 'Written by Joseph Mohr and set to music by Franz Gruber, "Stille Nacht" became a UNESCO-recognized piece of Austrian heritage.',
        },
      },
      {
        id: 'vie-m3',
        cityId: 'vienna',
        motif: 'palace',
        riddleQuestion: 'Where inside Vienna can you visit the world’s oldest continuously operating zoo (opened 1752)?',
        hint: 'Look in the green gardens of a giant 1,441-room yellow palace!',
        options: ['Tiergarten Schönbrunn', 'Rathausplatz Square', 'St. Stephen’s Tower'],
        correctIndex: 0,
        revealExplanation: 'Tiergarten Schönbrunn inside Schönbrunn Palace gardens opened in 1752 and still operates today!',
        revealedFactByLevel: {
          A1: 'Inside Schönbrunn Palace Park! It opened in 1752!',
          A2: 'Tiergarten Schönbrunn in Vienna’s palace gardens is over 270 years old.',
          B1: 'Originally built as an imperial royal park pavilion, Tiergarten Schönbrunn is now a respected wildlife conservation zoo.',
          B2: 'Dating to 1752, Tiergarten Schönbrunn seamlessly bridges Vienna’s imperial grounds with contemporary endangered-species care.',
        },
      },
    ],
    speakingConnection: {
      title: 'Vienna Discovery Speaking Connection',
      tasks: [
        'Tell your partner three surprising facts you discovered about Vienna.',
        'Compare Austria’s December 6 Nikolaus/Christkind traditions with winter celebrations in your country.',
        'Choose whether you prefer visiting Schönbrunn Market, Stephansdom, or a UNESCO café.',
        'Explain why music and pastry heritage make Vienna magical in winter.',
      ],
      byLevel: {
        A1: 'Say 3 simple sentences: name a place in Vienna (like Schönbrunn or a café), one fact, and one cookie or cake you want to eat.',
        A2: 'Compare Austrian Advent wreaths and Vanillekipferl cookies with your own winter treats, and tell your partner which 3 Vienna sights you want to visit.',
        B1: 'Plan a cozy winter day in Vienna using 3 discovered facts—connecting Rathausplatz deposit mugs, a café break, and music history.',
        B2: 'Compare how UNESCO-protected café heritage, 13th-century market roots, and classical music give Vienna an unmatched seasonal atmosphere.',
      },
    },
  },
];
