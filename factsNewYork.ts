import { CityDiscoveryData } from '../types/adventure';

export const NEW_YORK_DISCOVERY: CityDiscoveryData[] = [
  /* ===================== NEW YORK (15 FACTS + 3 MYSTERIES) ===================== */
  {
    cityId: 'new-york',
    galleryTitle: 'DID YOU KNOW? — New York: Festive City Lights',
    gallerySubtitle: '15 verified NYC landmarks, iconic winter traditions, Midtown secrets & 3 New York mysteries',
    badgeTitle: 'Manhattan Explorer Badge',
    facts: [
      {
        id: 'nyc-f1',
        cityId: 'new-york',
        category: 'history',
        motif: 'statue-liberty',
        title: 'Lady Liberty: A Gift Engineered by Eiffel',
        ukrainianExplanation: 'Статуя Свободи була подарована США народом Франції й відкрита 28 жовтня 1886 року. Зовнішній мідний образ створив скульптор Бартольді, а внутрішній залізний каркас спроєктував сам Гюстав Ейфель!',
        byLevel: {
          A1: {
            englishFact: 'The Statue of Liberty was a gift from France in 1886! Inside her green copper coat, Gustave Eiffel built a strong iron skeleton!',
            vocab: [
              { word: 'gift', translationUa: 'подарунок' },
              { word: 'copper', translationUa: 'мідь' },
              { word: 'iron', translationUa: 'залізо' },
            ],
            discussionQuestion: 'Did you know Paris’s Eiffel Tower builder also helped build the Statue of Liberty?',
          },
          A2: {
            englishFact: 'Opened in New York Harbor in October 1886, the Statue of Liberty was a friendship gift from France. Sculptor Frédéric Bartholdi designed the outer copper skin, while Gustave Eiffel engineered her inner frame!',
            vocab: [
              { word: 'friendship', translationUa: 'дружба' },
              { word: 'sculptor', translationUa: 'скульптор' },
              { word: 'frame', translationUa: 'каркас' },
            ],
            discussionQuestion: 'Why did the Statue of Liberty change from shiny brown copper to green over time?',
          },
          B1: {
            englishFact: 'Dedicated on October 28, 1886 on Liberty Island, the Statue of Liberty symbolizes Franco-American friendship: Frédéric Bartholdi hammered thin copper sheets around a flexible iron armature designed by Gustave Eiffel.',
            vocab: [
              { word: 'dedicated', translationUa: 'урочисто відкритий' },
              { word: 'flexible', translationUa: 'гнучкий' },
              { word: 'symbolize', translationUa: 'символізувати' },
            ],
            discussionQuestion: 'Why did Eiffel build a flexible inner iron tower so the statue could sway safely in harbour winds?',
          },
          B2: {
            englishFact: 'Shipped across the Atlantic in 350 pieces and inaugurated in 1886, Frédéric Bartholdi’s copper-clad Statue of Liberty conceals an ingenious internal truss system crafted by French bridge engineer Gustave Eiffel—allowing its torch to withstand fierce harbour gales.',
            vocab: [
              { word: 'ingenious', translationUa: 'винахідливий' },
              { word: 'truss', translationUa: 'несуча ферма / конструкція' },
              { word: 'gale', translationUa: 'штормовий вітер' },
            ],
            discussionQuestion: 'What does Franco-American collaboration on Lady Liberty reveal about shared engineering heritage across continents?',
          },
        },
        interaction: {
          type: 'choose-answer',
          prompt: 'Which famous Parisian engineer designed the hidden iron skeleton inside the Statue of Liberty?',
          options: ['Gustave Eiffel', 'Alvar Aalto', 'Jørn Utzon'],
          correctIndex: 0,
          feedbackText: 'Gustave Eiffel! Before completing Paris’s Eiffel Tower in 1889, he engineered the flexible iron frame inside Lady Liberty (1886).',
        },
      },
      {
        id: 'nyc-f2',
        cityId: 'new-york',
        category: 'history',
        motif: 'central-park',
        title: 'Central Park: 843 Acres Designed from Scratch',
        ukrainianExplanation: 'Знаменитий Центральний парк на Мангеттені (відкритий для відвідувачів з 1858 року) не є диким природним лісом — ландшафтні архітектори Фредерік Олмстед і Калверт Вокс повністю спроєктували його озера, мости й галявини!',
        byLevel: {
          A1: {
            englishFact: 'Central Park covers 843 green acres in busy Manhattan! People opened it in 1858, building lakes, hills, and pretty bridges by hand.',
            vocab: [
              { word: 'acre', translationUa: 'акр (міра площі)' },
              { word: 'lake', translationUa: 'озеро' },
              { word: 'busy', translationUa: 'жвавий / гамірний' },
            ],
            discussionQuestion: 'What would Manhattan look like without Central Park in the middle?',
          },
          A2: {
            englishFact: 'Begun in 1858 by designers Frederick Law Olmsted and Calvert Vaux, Central Park spans 843 acres—featuring man-made lakes, walking bridges, meadows, and over 18,000 trees surrounded by tall skyscrapers.',
            vocab: [
              { word: 'man-made', translationUa: 'створений людиною' },
              { word: 'meadow', translationUa: 'галявина / луг' },
              { word: 'surrounded', translationUa: 'оточений' },
            ],
            discussionQuestion: 'Do you prefer walking across curved stone bridges or skating on Central Park’s winter ice?',
          },
          B1: {
            englishFact: 'Awarded to landscape architects Frederick Law Olmsted and Calvert Vaux under the 1858 "Greensward Plan", Central Park transformed rocky swampland into an 843-acre oasis with sunken carriage roads hidden below pedestrian paths.',
            vocab: [
              { word: 'landscape architect', translationUa: 'ландшафтний архітектор' },
              { word: 'oasis', translationUa: 'оазис' },
              { word: 'sunken', translationUa: 'заглиблений' },
            ],
            discussionQuestion: 'Why was hiding traffic roads in sunken tunnels below walking bridges such a clever 1858 idea?',
          },
          B2: {
            englishFact: 'Realised from Frederick Law Olmsted and Calvert Vaux’s 1858 Greensward Plan, Central Park is an 843-acre feat of intentional naturalistic landscape engineering—every pond, boulder arrangement, and grade-separated transverse lane carefully sculpted to shelter city dwellers from Midtown noise.',
            vocab: [
              { word: 'intentional', translationUa: 'цілеспрямований / задуманий' },
              { word: 'naturalistic', translationUa: 'природний за виглядом' },
              { word: 'shelter', translationUa: 'оберігати / прихистити' },
            ],
            discussionQuestion: 'Why did 19th-century planners view accessible democratic parkland as essential to healthy urban growth?',
          },
        },
        interaction: {
          type: 'true-false',
          prompt: 'True or False? Central Park’s lakes, hills, and meandering paths were carefully designed and landscaped starting in 1858.',
          options: ['True', 'False'],
          correctIndex: 0,
          feedbackText: 'True! Olmsted and Vaux’s 1858 Greensward Plan transformed rocky terrain into New York’s beloved green heart.',
        },
      },
      {
        id: 'nyc-f3',
        cityId: 'new-york',
        category: 'history',
        motif: 'broadway',
        title: 'The Empire State Building Built in 410 Days',
        ukrainianExplanation: 'Символ Нью-Йорка — 102-поверховий хмарочос Емпайр-Стейт-Білдінг — збудували за рекордно швидкі 410 днів і відкрили 1 травня 1931 року; майже 40 років він був найвищою будівлею планети!',
        byLevel: {
          A1: {
            englishFact: 'The 102-floor Empire State Building opened in 1931! Workers built this giant skyscraper in only 410 days!',
            vocab: [
              { word: 'skyscraper', translationUa: 'хмарочос' },
              { word: 'floor', translationUa: 'поверх' },
              { word: 'only', translationUa: 'лише' },
            ],
            discussionQuestion: 'Would you stand on the 86th floor to look across New York City?',
          },
          A2: {
            englishFact: 'Rising 102 storeys in Midtown Manhattan, the Art Deco Empire State Building opened on May 1, 1931. Amazingly, crews assembled its steel skeleton in roughly 410 days—and its top lights glow festive colours every holiday!',
            vocab: [
              { word: 'crew', translationUa: 'будівельна бригада' },
              { word: 'assemble', translationUa: 'збирати / монтувати' },
              { word: 'festive colours', translationUa: 'святкові кольори' },
            ],
            discussionQuestion: 'Which holiday colours look coolest shining on the Empire State Building tower at night?',
          },
          B1: {
            englishFact: 'Opened May 1, 1931 after an astonishing 410-day construction sprint, the 102-storey Empire State Building reigned as the world’s tallest skyscraper until 1970—rising 381 metres to the roof (443.2 m to the lightning tip).',
            vocab: [
              { word: 'reign', translationUa: 'панувати / тримати першість' },
              { word: 'astonishing', translationUa: 'дивовижний' },
              { word: 'sprint', translationUa: 'стрімкий ривок' },
            ],
            discussionQuestion: 'How did precision steel pre-fabrication make building 102 floors in 410 days possible?',
          },
          B2: {
            englishFact: 'Erected in an unprecedented 410 days during the Great Depression and inaugurated in May 1931, the Art Deco Empire State Building stood as the globe’s tallest structure for nearly four decades—its programmable LED crown now choreographing seasonal light shows across Midtown.',
            vocab: [
              { word: 'unprecedented', translationUa: 'безпрецедентний' },
              { word: 'choreograph', translationUa: 'створювати постановку / синхронізувати' },
              { word: 'decade', translationUa: 'десятиліття' },
            ],
            discussionQuestion: 'Why does the Empire State Building remain New York’s defining architectural emblem despite newer glass supertalls?',
          },
        },
        interaction: {
          type: 'complete-info',
          prompt: 'Complete the building record: Completed in 1931, the 102-storey Empire State Building rose in just ____ days.',
          options: ['410 days', '4,100 days', '41 days'],
          correctIndex: 0,
          feedbackText: 'Just 410 days! Sometimes steel rose four-and-a-half storeys in a single week.',
        },
      },
      {
        id: 'nyc-f4',
        cityId: 'new-york',
        category: 'history',
        motif: 'times-square',
        title: 'Times Square — Named After a Newspaper',
        ukrainianExplanation: 'Знаменита яскрава площа Таймс-сквер отримала свою назву у 1904 році, коли газета «The New York Times» перенесла туди свою редакцію — сьогодні це центр мюзиклів Бродвею та гігантських екранів.',
        byLevel: {
          A1: {
            englishFact: 'Times Square is full of glowing screens and Broadway theatres! It got its name in 1904 when "The New York Times" newspaper moved there.',
            vocab: [
              { word: 'screen', translationUa: 'екран' },
              { word: 'newspaper', translationUa: 'газета' },
              { word: 'theatre', translationUa: 'театр' },
            ],
            discussionQuestion: 'Would you enjoy seeing a bright Broadway musical near Times Square?',
          },
          A2: {
            englishFact: 'Before 1904, Times Square was called Longacre Square! It changed names when "The New York Times" newspaper moved into a new tower—and soon electric theatre signs turned night into day.',
            vocab: [
              { word: 'square', translationUa: 'площа' },
              { word: 'electric sign', translationUa: 'світлова вивіска' },
              { word: 'night into day', translationUa: 'ніч у день' },
            ],
            discussionQuestion: 'Why do visitors call Times Square "The Crossroads of the World"?',
          },
          B1: {
            englishFact: 'Renamed in April 1904 when "The New York Times" opened its headquarters at One Times Square, the bustling Broadway intersection quickly filled with monumental animated marquees and hosts the famous New Year’s Eve Ball Drop.',
            vocab: [
              { word: 'headquarters', translationUa: 'головний офіс / редакція' },
              { word: 'intersection', translationUa: 'перехрестя' },
              { word: 'marquee', translationUa: 'театральна вивіска / табло' },
            ],
            discussionQuestion: 'How do Times Square’s glowing screens change the energy of walking through Midtown Manhattan at night?',
          },
          B2: {
            englishFact: 'Transformed overnight in 1904 when publisher Adolph Ochs relocated "The New York Times" to Longacre Square—simultaneously celebrating a new subway hub—Times Square evolved from a newspaper corner into the neon-lit epicentre of American theatre and global tourism.',
            vocab: [
              { word: 'relocate', translationUa: 'переміщувати / переносити' },
              { word: 'epicentre', translationUa: 'епіцентр' },
              { word: 'simultaneously', translationUa: 'одночасно' },
            ],
            discussionQuestion: 'Is Times Square’s overwhelming digital signage inspiring spectacle or sensory overload?',
          },
        },
        interaction: {
          type: 'guess-city',
          prompt: 'Which city’s famous neon crossroads got its name in 1904 from a major daily newspaper?',
          options: ['New York', 'Tokyo', 'Paris'],
          correctIndex: 0,
          feedbackText: 'New York! Longacre Square became Times Square in 1904 when The New York Times moved its tower there.',
        },
      },
      {
        id: 'nyc-f5',
        cityId: 'new-york',
        category: 'history',
        motif: 'broadway',
        title: 'Grand Central Terminal’s Starlit Hall',
        ukrainianExplanation: 'Вокзал Гранд-Сентрал-Термінал, відкритий у 1913 році на Мангеттені, вражає величним Головним залом із бірюзовою стелею, розписаною золотими сузір’ями зодіаку, та відомим чотиригранним годинником з опалу.',
        byLevel: {
          A1: {
            englishFact: 'Grand Central Terminal opened in 1913! Look up inside its main hall and you see a starry blue ceiling painted with gold constellations!',
            vocab: [
              { word: 'ceiling', translationUa: 'стеля' },
              { word: 'starry', translationUa: 'зоряний' },
              { word: 'station', translationUa: 'вокзал' },
            ],
            discussionQuestion: 'Do you look up at ceilings when you enter huge old train stations?',
          },
          A2: {
            englishFact: 'Opened in 1913, Grand Central Terminal welcomes travellers beneath a massive turquoise ceiling painted with gold zodiac stars—and a famous four-faced opal clock sits right in the centre!',
            vocab: [
              { word: 'turquoise', translationUa: 'бірюзовий' },
              { word: 'constellation', translationUa: 'сузір’я' },
              { word: 'four-faced', translationUa: 'чотиристоронній' },
            ],
            discussionQuestion: 'Why is "Meet me by the clock at Grand Central" such a classic New York line?',
          },
          B1: {
            englishFact: 'Inaugurated in February 1913 in ornate Beaux-Arts style, Grand Central Terminal’s Main Concourse crowns busy commuters with a sweeping sky-blue celestial mural containing over 2,500 painted stars.',
            vocab: [
              { word: 'concourse', translationUa: 'головний зал вокзалу' },
              { word: 'commuter', translationUa: 'пасажир приміських поїздів' },
              { word: 'celestial', translationUa: 'небесний / зоряний' },
            ],
            discussionQuestion: 'How does grand architecture turn rushing daily commuters’ mornings into something magical?',
          },
          B2: {
            englishFact: 'Completed in 1913 as a multi-level Beaux-Arts engineering marvel, Grand Central Terminal unites silent subterranean electrified train tracks with a soaring celestial ceiling mural—preserving historic civic grandeur after a landmark 1978 Supreme Court preservation ruling.',
            vocab: [
              { word: 'subterranean', translationUa: 'підземний' },
              { word: 'civic grandeur', translationUa: 'міська велич' },
              { word: 'preservation', translationUa: 'збереження пам’яток' },
            ],
            discussionQuestion: 'How did saving Grand Central Terminal in 1978 reshape architectural preservation laws across America?',
          },
        },
        interaction: {
          type: 'would-you-visit',
          prompt: 'If you had 30 free minutes in Midtown Manhattan, would you visit Grand Central’s starry hall or ride up the Empire State Building?',
          feedbackText: 'Grand Central is free to admire and full of hidden secrets—plus its Holiday Fair runs indoors right through December!',
        },
      },
      {
        id: 'nyc-f6',
        cityId: 'new-york',
        category: 'christmas',
        motif: 'rockefeller',
        title: 'The Rockefeller Center Christmas Tree Tradition',
        ukrainianExplanation: 'Традиція ялинки біля Рокфеллер-центру почалася ще в 1931 році, коли будівельники прикрасили перше дерево посеред Великої депресії, а перша офіційна урочиста церемонія запалювання вогнів відбулася в 1933 році.',
        byLevel: {
          A1: {
            englishFact: 'In 1931, workers put up the first Christmas tree at Rockefeller Center! Since 1933, a giant Norway spruce sparkles there every December!',
            vocab: [
              { word: 'worker', translationUa: 'робітник' },
              { word: 'spruce', translationUa: 'ялина' },
              { word: 'ceremony', translationUa: 'церемонія' },
            ],
            discussionQuestion: 'How many twinkling lights do you think fit on a 23-metre tree?',
          },
          A2: {
            englishFact: 'Construction workers set up the very first humble tree at Rockefeller Center in 1931 during hard times, and the first official tree lighting ceremony took place in 1933—starting a world-famous tradition!',
            vocab: [
              { word: 'humble', translationUa: 'скромний' },
              { word: 'lighting ceremony', translationUa: 'церемонія засвічення ялинки' },
              { word: 'world-famous', translationUa: 'всесвітньо відомий' },
            ],
            discussionQuestion: 'Why did a decorated tree bring hope to city workers back in 1931?',
          },
          B1: {
            englishFact: 'Started informally by Rockefeller Center construction crews pooling money for a six-metre balsam fir in December 1931—and formalised with a grand lighting ceremony in 1933—the Rockefeller Norway spruce now shines with over 50,000 LED lights.',
            vocab: [
              { word: 'pool money', translationUa: 'скластися грошима' },
              { word: 'formalised', translationUa: 'офіційно започаткований' },
              { word: 'shine', translationUa: 'сяяти' },
            ],
            discussionQuestion: 'Why has a tradition born among construction crews in 1931 lasted nearly a century?',
          },
          B2: {
            englishFact: 'Originated spontaneously in 1931 when Depression-era construction crews pooled wages to garland a modest fir tree—and elevated into an annual televised landmark beginning with the 1933 official ceremony—the Rockefeller Center Norway spruce remains New York’s premier winter beacon.',
            vocab: [
              { word: 'spontaneously', translationUa: 'спонтанно' },
              { word: 'garland', translationUa: 'прикрашати гірляндами' },
              { word: 'beacon', translationUa: 'маяк / орієнтир' },
            ],
            discussionQuestion: 'How do grassroots worker traditions sometimes grow into iconic civic symbols?',
          },
        },
        interaction: {
          type: 'complete-info',
          prompt: 'Complete the Rockefeller tree timeline: Workers raised the first tree in 1931, and the first official lighting ceremony began in ____.',
          options: ['1933', '1965', '1886'],
          correctIndex: 0,
          feedbackText: '1933! Ever since that first official ceremony two years after the 1931 workers’ tree, millions have gathered to watch the lights switch on.',
        },
      },
      {
        id: 'nyc-f7',
        cityId: 'new-york',
        category: 'christmas',
        motif: 'broadway',
        title: 'Radio City Christmas Spectacular & The Rockettes',
        ukrainianExplanation: 'Знамените новорічно-різдвяне шоу у Radio City Music Hall іде майже щозими ще з 1933 року — його родзинкою є танцювальний ансамбль The Rockettes із синхронними високими рухами в одному ряду.',
        byLevel: {
          A1: {
            englishFact: 'Since 1933, Radio City Music Hall has hosted a famous Christmas show! The Rockettes dancers kick together in one perfectly straight line!',
            vocab: [
              { word: 'dancer', translationUa: 'танцівниця / танцівник' },
              { word: 'straight line', translationUa: 'рівна лінія' },
              { word: 'stage', translationUa: 'сцена' },
            ],
            discussionQuestion: 'How long do dancers practise to move in an exact line together?',
          },
          A2: {
            englishFact: 'First staged in 1933, the Radio City Christmas Spectacular blends Santa scenes, glowing toy soldiers, and the world-famous Rockettes dance troupe performing eye-high kicks in unison!',
            vocab: [
              { word: 'toy soldier', translationUa: 'іграшковий солдатик' },
              { word: 'troupe', translationUa: 'танцювальний колектив' },
              { word: 'in unison', translationUa: 'синхронно / в унісон' },
            ],
            discussionQuestion: 'Have you ever watched a holiday stage show with music and dancing?',
          },
          B1: {
            englishFact: 'Running at Midtown’s Art Deco Radio City Music Hall since 1933, the Christmas Spectacular dazzles families with precision choreography by The Rockettes—including the famous falling "Parade of the Wooden Soldiers" number.',
            vocab: [
              { word: 'precision', translationUa: 'точність / вивіреність' },
              { word: 'choreography', translationUa: 'хореографія' },
              { word: 'dazzle', translationUa: 'захоплювати / вражати' },
            ],
            discussionQuestion: 'Why do multi-generation theatre traditions like Radio City stay magical decade after decade?',
          },
          B2: {
            englishFact: 'Debuting alongside Radio City Music Hall’s golden Art Deco auditorium in 1933, the Christmas Spectacular pairs theatrical pageantry with The Rockettes’ razor-sharp geometric choreography—anchoring New York’s Broadway holiday calendar for over 90 years.',
            vocab: [
              { word: 'auditorium', translationUa: 'глядацький зал' },
              { word: 'pageantry', translationUa: 'пишна вистава' },
              { word: 'razor-sharp', translationUa: 'бездоганно точний' },
            ],
            discussionQuestion: 'How does live precision stage craft captivate audiences even in an era of digital cinema effects?',
          },
        },
        interaction: {
          type: 'true-false',
          prompt: 'True or False? The Radio City Christmas Spectacular starring The Rockettes began at Radio City Music Hall back in 1933.',
          options: ['True', 'False'],
          correctIndex: 0,
          feedbackText: 'True! Since December 1933, The Rockettes have wowed New York audiences with precision holiday routines.',
        },
      },
      {
        id: 'nyc-f8',
        cityId: 'new-york',
        category: 'christmas',
        motif: 'rockefeller',
        title: 'Fifth Avenue Holiday Window Art',
        ukrainianExplanation: 'Щороку в листопаді-грудні відомі універмаги вздовж П’ятої авеню (Saks Fifth Avenue, Bergdorf Goodman, а також Macy’s на Геральд-сквер) відкривають казкові анімовані вітрини, перетворюючи тротуар на безкоштовний музей.',
        isLegendOrSeasonalNote: 'Storefront window themes and light shows are redesigned fresh each holiday season.',
        byLevel: {
          A1: {
            englishFact: 'Every winter, big shops on Fifth Avenue turn their street windows into moving fairy-tale scenes with lights and little figures!',
            vocab: [
              { word: 'moving', translationUa: 'рухомий' },
              { word: 'fairy tale', translationUa: 'казка' },
              { word: 'storefront', translationUa: 'вітрина крамниці' },
            ],
            discussionQuestion: 'Would you stop on a chilly street to admire moving storybook windows?',
          },
          A2: {
            englishFact: 'Walking Fifth Avenue and Macy’s Herald Square in December feels like stepping into a free outdoor theatre! Artists spend months crafting animated holiday windows with snowflakes, puppets, and music.',
            vocab: [
              { word: 'animated', translationUa: 'рухомий / анімований' },
              { word: 'craft', translationUa: 'майстерно створювати' },
              { word: 'puppet', translationUa: 'лялька-маріонетка' },
            ],
            discussionQuestion: 'Why do families walk past Fifth Avenue windows even when the shops are closed?',
          },
          B1: {
            englishFact: 'Since Macy’s first enchanted holiday windows in the 1870s, Fifth Avenue department stores have turned sidewalk strolls into seasonal theatre—blending hand-sculpted dioramas, kinetic mechanics, and music.',
            vocab: [
              { word: 'enchanted', translationUa: 'чарівний' },
              { word: 'diorama', translationUa: 'діорама / міні-сцена' },
              { word: 'kinetic', translationUa: 'кінетичний / рухомий' },
            ],
            discussionQuestion: 'What turns simple store window displays into beloved public street art?',
          },
          B2: {
            englishFact: 'Dating back over a century to Macy’s pioneering 1870s animations, Manhattan’s Fifth Avenue holiday window unveilings enlist theatrical set designers and mechanical engineers to transform winter sidewalks into open-air storybook galleries.',
            vocab: [
              { word: 'enlist', translationUa: 'залучати (фахівців)' },
              { word: 'set designer', translationUa: 'театральний сценограф' },
              { word: 'unveiling', translationUa: 'урочисте відкриття' },
            ],
            discussionQuestion: 'Compare Paris’s Galeries Lafayette displays with Manhattan’s Fifth Avenue windows—why do department stores champion street-level spectacle?',
          },
        },
        interaction: {
          type: 'compare-traditions',
          prompt: 'Compare Galeries Lafayette in Paris and Fifth Avenue in New York: which animated window display theme would you design?',
          feedbackText: 'Designing miniature winter trains, snowy owls, or dancing toys inside illuminated glass windows brings instant joy to walkers!',
        },
      },
      {
        id: 'nyc-f9',
        cityId: 'new-york',
        category: 'christmas',
        motif: 'central-park',
        title: 'Ice Skating Under Glowing Skyscrapers',
        ukrainianExplanation: 'Катання на ковзанах під хмарочосами — одна з головних зимових картин Нью-Йорка: ковзанка біля Рокфеллер-центру працює з 1936 року, Wollman Rink у Центральному парку — з 1950-го, а в Bryant Park відкривається зимовий ринок.',
        byLevel: {
          A1: {
            englishFact: 'In winter, New Yorkers glide on outdoor ice rinks right beneath glowing tall skyscrapers in Central Park and Rockefeller Center!',
            vocab: [
              { word: 'ice rink', translationUa: 'ковзанка' },
              { word: 'glide', translationUa: 'ковзати' },
              { word: 'underneath', translationUa: 'під (чимось)' },
            ],
            discussionQuestion: 'Would you skate under the Rockefeller tree or inside green Central Park?',
          },
          A2: {
            englishFact: 'Outdoor ice rinks bring winter joy across Manhattan! The Rink at Rockefeller Center opened in 1936, Central Park’s Wollman Rink followed in 1950, and Bryant Park pairs free-entry ice with cosy market stalls.',
            vocab: [
              { word: 'pair with', translationUa: 'поєднувати з' },
              { word: 'stall', translationUa: 'ярмарковий кіоск' },
              { word: 'entry', translationUa: 'вхід' },
            ],
            discussionQuestion: 'Can you balance well on ice skates, or do you hold onto the side rail?',
          },
          B1: {
            englishFact: 'Few winter experiences match gliding across outdoor Manhattan ice while towering skyscrapers glow overhead—whether beneath the Rockefeller tree (since 1936), in Central Park’s Wollman Rink (1950), or around Bryant Park’s bustling Winter Village.',
            vocab: [
              { word: 'towering', translationUa: 'величний / височезний' },
              { word: 'bustling', translationUa: 'гамірний / жвавий' },
              { word: 'overhead', translationUa: 'над головою' },
            ],
            discussionQuestion: 'Why do outdoor city ice rinks create such memorable movie-like holiday atmosphere?',
          },
          B2: {
            englishFact: 'Anchoring New York’s seasonal public life from The Rink at Rockefeller Center (opened Christmas Day 1936) to Wollman Rink inside Central Park (1950) and Bryant Park’s Winter Village, Manhattan’s outdoor skating venues transform crisp winter afternoons into communal urban theatre.',
            vocab: [
              { word: 'venue', translationUa: 'місце проведення' },
              { word: 'communal', translationUa: 'спільний / громадський' },
              { word: 'crisp', translationUa: 'свіжий / морозний' },
            ],
            discussionQuestion: 'Why does outdoor winter movement like ice skating stay so deeply linked to festive city memories?',
          },
        },
        interaction: {
          type: 'would-you-visit',
          prompt: 'Which Manhattan ice rink would you pick first: tiny historic Rockefeller Rink right under the golden statue, or wide scenic Wollman Rink in Central Park?',
          feedbackText: 'Rockefeller Rink has unbeatable closeness to the giant tree, while Central Park gives wide-open skyline space!',
        },
      },
      {
        id: 'nyc-f10',
        cityId: 'new-york',
        category: 'christmas',
        motif: 'times-square',
        title: 'Dyker Heights & Holiday Markets in Winter',
        ukrainianExplanation: 'Окрім Мангеттена, жителі бруклінського району Дайкер-Гайтс у грудні прикрашають свої будинки сотнями тисяч вогників, а на площах Union Square і Bryant Park працюють затишні зимові ярмарки.',
        isLegendOrSeasonalNote: 'Dyker Heights displays are homeowner-decorated residential lights whose density varies from house to house each December.',
        byLevel: {
          A1: {
            englishFact: 'In Brooklyn’s Dyker Heights neighbourhood, families decorate entire houses with bright Christmas lights, music, and giant glowing figures!',
            vocab: [
              { word: 'entire', translationUa: 'цілий / увесь' },
              { word: 'figure', translationUa: 'фігура' },
              { word: 'yard', translationUa: 'подвір’я' },
            ],
            discussionQuestion: 'Have you ever seen a house covered in thousands of holiday lights?',
          },
          A2: {
            englishFact: 'Outside Midtown skyscrapers, Brooklyn’s Dyker Heights neighbours deck out lawns with dazzling lights and carols—while Union Square and Bryant Park fill with handmade craft and hot-cocoa markets!',
            vocab: [
              { word: 'deck out', translationUa: 'пишно прикрашати' },
              { word: 'lawn', translationUa: 'газон' },
              { word: 'hot cocoa', translationUa: 'гаряче какао' },
            ],
            discussionQuestion: 'What handmade gift would you browse for at Union Square Holiday Market?',
          },
          B1: {
            englishFact: 'From Manhattan’s European-style glass-house stalls in Bryant Park and Union Square out to Brooklyn’s Dyker Heights—where homeowners illuminate front yards with soaring nutcrackers—December lights shine across all five boroughs.',
            vocab: [
              { word: 'borough', translationUa: 'район (боро Нью-Йорка)' },
              { word: 'nutcracker', translationUa: 'лускунчик' },
              { word: 'soaring', translationUa: 'височенний' },
            ],
            discussionQuestion: 'How do local neighbourhoods like Brooklyn’s Dyker Heights add community warmth beyond tourist Midtown?',
          },
          B2: {
            englishFact: 'Beyond Manhattan’s flagship department stores, Brooklyn’s Dyker Heights neighbourhood has cultivated an exuberant homeowner-led light tradition since the 1980s—complemented by artisan winter markets at Union Square, Columbus Circle, and Bryant Park.',
            vocab: [
              { word: 'exuberant', translationUa: 'розкішний / радісно-буйний' },
              { word: 'artisan', translationUa: 'ремісничий' },
              { word: 'flagship', translationUa: 'головний / флагманський' },
            ],
            discussionQuestion: 'Why is exploring outer boroughs like Brooklyn valuable when visiting a giant city like New York?',
          },
        },
        interaction: {
          type: 'tell-partner',
          prompt: 'Tell your partner: if you walked through glowing Dyker Heights or Bryant Park Winter Village, what would make the best gift for a friend?',
          feedbackText: 'A handmade mug from Bryant Park Market paired with spicy hot apple cider makes a cosy New York souvenir!',
        },
      },
      {
        id: 'nyc-f11',
        cityId: 'new-york',
        category: 'unusual',
        motif: 'broadway',
        title: 'Grand Central’s Secret Whispering Gallery',
        ukrainianExplanation: 'Під керамічними склепіннями біля Oyster Bar на вокзалі Гранд-Сентрал діє дивовижний акустичний феномен: тихий шепіт у один кут арки чітко чути по діагоналі в протилежному куті!',
        byLevel: {
          A1: {
            englishFact: 'Secret trick! Inside Grand Central Terminal, stand in one tiled corner and whisper at the wall—your friend in the opposite corner hears you clearly!',
            vocab: [
              { word: 'whisper', translationUa: 'шепотіти' },
              { word: 'corner', translationUa: 'кут' },
              { word: 'clearly', translationUa: 'чітко' },
            ],
            discussionQuestion: 'What secret message would you whisper across the Grand Central arch?',
          },
          A2: {
            englishFact: 'Outside Grand Central’s Oyster Bar stands a curved ceramic archway called the Whispering Gallery! Because of its special curved tiles, a soft whisper travels right along the ceiling to the far corner.',
            vocab: [
              { word: 'archway', translationUa: 'арочний перехід' },
              { word: 'curved', translationUa: 'вигнутий / дугоподібний' },
              { word: 'travel', translationUa: 'подорожувати / поширюватися' },
            ],
            discussionQuestion: 'Isn’t it cool when stone architecture acts like a secret telephone?',
          },
          B1: {
            englishFact: 'Built with glossy Guastavino terracotta ceiling tiles, the curved archway outside Grand Central’s Oyster Bar creates an acoustic "Whispering Gallery"—bouncing soft speech cleanly over noisy commuters to the diagonal pier.',
            vocab: [
              { word: 'acoustic', translationUa: 'акустичний' },
              { word: 'terracotta', translationUa: 'теракотовий' },
              { word: 'bounce', translationUa: 'відбиватися' },
            ],
            discussionQuestion: 'How do smooth curved vaults carry whispers even inside a loud busy train terminal?',
          },
          B2: {
            englishFact: 'Engineered with Rafael Guastavino’s self-supporting herringbone acoustic vaulting, the low archway before Grand Central’s Oyster Bar channels sound waves cleanly around its circumference—allowing diagonal corner whispers to remain crisp amidst rushing station crowds.',
            vocab: [
              { word: 'circumference', translationUa: 'окружність / дуга' },
              { word: 'herringbone', translationUa: 'візерунок «ялинкою»' },
              { word: 'channel', translationUa: 'спрямовувати' },
            ],
            discussionQuestion: 'Have you ever visited another domed hall or whisper gallery that bends sound unexpectedly?',
          },
        },
        interaction: {
          type: 'mini-roleplay',
          prompt: 'Mini Role-Play: One partner stands at corner A of Grand Central’s Whispering Gallery and whispers a festive message—Partner B echoes back!',
          feedbackText: 'Acting out a quick whisper across the ceramic arch brings Grand Central’s hidden acoustics to life!',
        },
      },
      {
        id: 'nyc-f12',
        cityId: 'new-york',
        category: 'unusual',
        motif: 'rockefeller',
        title: 'How the Rockefeller Tree Builds Real Homes',
        ukrainianExplanation: 'Після завершення свят велетенську ялинку з Рокфеллер-центру не викидають: її розпилюють на будівельні дошки й передають організації Habitat for Humanity для спорудження житла родинам! (А в 2020 році серед гілок навіть врятували крихітну сову!)',
        byLevel: {
          A1: {
            englishFact: 'After Christmas, New York recycles the giant Rockefeller tree into wood boards to build real homes for families in need!',
            vocab: [
              { word: 'recycle', translationUa: 'переробляти / використовувати повторно' },
              { word: 'wood board', translationUa: 'дерев’яна дошка' },
              { word: 'build a home', translationUa: 'збудувати дім' },
            ],
            discussionQuestion: 'Isn’t turning one Christmas tree into house lumber a wonderful idea?',
          },
          A2: {
            englishFact: 'Every January since 2007, the Rockefeller Christmas tree gets a second life: workers mill its trunk into solid lumber donated to Habitat for Humanity to build real homes! (In 2020, crews even rescued a tiny saw-whet owl hiding in the branches!)',
            vocab: [
              { word: 'lumber', translationUa: 'будівельна деревина / пиломатеріали' },
              { word: 'donate', translationUa: 'жертвувати / передавати' },
              { word: 'rescue', translationUa: 'врятувати' },
            ],
            discussionQuestion: 'What surprised you more: building houses from the tree, or finding a tiny owl inside?',
          },
          B1: {
            englishFact: 'Rather than going to waste each January, the colossal Rockefeller Norway spruce is milled into structural lumber for Habitat for Humanity homes—while in 2020, wildlife rescuers famously saved a tiny northern saw-whet owl nicknamed "Rockefeller" from its branches.',
            vocab: [
              { word: 'structural lumber', translationUa: 'будівельний брус' },
              { word: 'colossal', translationUa: 'колосальний' },
              { word: 'wildlife rescuer', translationUa: 'рятувальник диких тварин' },
            ],
            discussionQuestion: 'Why does giving a famous festive monument a helpful second life make the holiday tradition even kinder?',
          },
          B2: {
            englishFact: 'Since 2007, each Rockefeller Center Norway spruce has enjoyed an altruistic post-holiday chapter: sustainably milled into framing lumber donated to Habitat for Humanity homebuilding—and in 2020, tree handlers gently rescued a stowaway northern saw-whet owl before lighting.',
            vocab: [
              { word: 'altruistic', translationUa: 'альтруїстичний / доброчинний' },
              { word: 'sustainably', translationUa: 'екологічно стало' },
              { word: 'stowaway', translationUa: 'безбілетний мандрівник' },
            ],
            discussionQuestion: 'How can large public holiday traditions weave environmental responsibility and charity directly into their aftermath?',
          },
        },
        interaction: {
          type: 'what-surprised',
          prompt: 'Which story about the Rockefeller spruce surprised you most: becoming Habitat for Humanity house beams, or hiding a tiny live owl in 2020?',
          feedbackText: 'Both are true! The rescued owl made global headlines and was safely released back into New York forestland.',
        },
      },
      {
        id: 'nyc-f13',
        cityId: 'new-york',
        category: 'unusual',
        motif: 'broadway',
        title: 'Grand Central’s Backwards Sky Ceiling!',
        ukrainianExplanation: 'Знаменита зоряна стеля вокзалу Гранд-Сентрал намальована «навпаки»: художники використали перспективу погляду з космосу ззовні небесної сфери, тож більшість сузір’їв зображено у дзеркальному відображенні!',
        byLevel: {
          A1: {
            englishFact: 'Look closely at Grand Central’s starry sky ceiling: most constellations are painted backwards—as if you are looking down from outer space!',
            vocab: [
              { word: 'backwards', translationUa: 'у зворотний бік / дзеркально' },
              { word: 'outer space', translationUa: 'відкритий космос' },
              { word: 'closely', translationUa: 'уважно' },
            ],
            discussionQuestion: 'Would you notice if the stars on a ceiling were painted mirror-flipped?',
          },
          A2: {
            englishFact: 'Even astronomers smile at Grand Central’s turquoise zodiac mural! Painted from an ancient celestial globe looking IN from outside space, most star patterns appear backwards—and one tiny dark square was left uncleaned on purpose!',
            vocab: [
              { word: 'astronomer', translationUa: 'астроном' },
              { word: 'celestial globe', translationUa: 'небесний глобус' },
              { word: 'on purpose', translationUa: 'навмисно' },
            ],
            discussionQuestion: 'Why did restorers leave one tiny unwashed dark patch on the ceiling in the 1990s?',
          },
          B1: {
            englishFact: 'Designed in 1913 by French artist Paul César Helleu from a medieval manuscript chart viewed from outside the celestial sphere, Grand Central’s famous zodiac ceiling reverses left-to-right constellations—while a dark patch near Cancer reminds visitors how dirty it once looked.',
            vocab: [
              { word: 'manuscript', translationUa: 'рукопис' },
              { word: 'reverse', translationUa: 'перевертати дзеркально' },
              { word: 'soot', translationUa: 'кіптява / сажа' },
            ],
            discussionQuestion: 'Do quirky artistic "mistakes" make famous landmarks even more charming to discover?',
          },
          B2: {
            englishFact: 'Copied from a Renaissance star atlas drawn from a "celestial-sphere" vantage looking inward from space, Grand Central’s 1913 mural inverted most zodiac constellations—and during 1990s restoration, conservationists preserved one small uncleaned square near Cancer as historical contrast.',
            vocab: [
              { word: 'vantage', translationUa: 'точка огляду' },
              { word: 'invert', translationUa: 'інвертувати / дзеркально перевертати' },
              { word: 'conservationist', translationUa: 'реставратор / охоронець спадщини' },
            ],
            discussionQuestion: 'Why do museum and monument restorers sometimes intentionally preserve a small patch of historical patina?',
          },
        },
        interaction: {
          type: 'fact-or-myth',
          prompt: 'Fact or Myth? Grand Central Terminal’s famous zodiac ceiling is painted backwards compared to looking up at the night sky from Earth!',
          options: ['Real Fact!', 'Myth!'],
          correctIndex: 0,
          feedbackText: 'Real Fact! Drawn from an outside-looking-in celestial globe perspective, the constellations run reversed—and one dark square was left uncleaned on purpose!',
        },
      },
      {
        id: 'nyc-f14',
        cityId: 'new-york',
        category: 'food',
        motif: 'rockefeller',
        title: 'Roasted Street Chestnuts, Nuts & Pretzels',
        ukrainianExplanation: 'Зимову прогулянку Нью-Йорком неможливо уявити без ароматних вуличних візочків: гарячі смажені каштани, карамелізований мигдаль із корицею, м’які солоні кренделі (pretzels) та чашка гарячого какао.',
        byLevel: {
          A1: {
            englishFact: 'On snowy New York streets, warm carts sell roasted chestnuts, sweet cinnamon nuts, soft salty pretzels, and hot chocolate!',
            vocab: [
              { word: 'roasted chestnut', translationUa: 'смажений каштан' },
              { word: 'pretzel', translationUa: 'солоний крендель' },
              { word: 'street cart', translationUa: 'вуличний візочок' },
            ],
            discussionQuestion: 'Which warm street snack smells best on a cold December walk?',
          },
          A2: {
            englishFact: 'Even in freezing December wind, Manhattan sidewalks smell of honey-roasted almonds, warm salted pretzels, roasted chestnuts, and thick hot cocoa sold from bright street carts!',
            vocab: [
              { word: 'freezing', translationUa: 'морозний' },
              { word: 'almond', translationUa: 'мигдаль' },
              { word: 'sidewalk', translationUa: 'тротуар' },
            ],
            discussionQuestion: 'Do sweet cinnamon nuts or salty soft pretzels warm you up better?',
          },
          B1: {
            englishFact: 'Classic winter street aromas follow you down Fifth Avenue: cinnamon-glazed pecans roasting in copper pans, warm chewy soft pretzels, and steaming cups of hot cocoa to clutch between gloved hands.',
            vocab: [
              { word: 'chewy', translationUa: 'м’який і пружний' },
              { word: 'clutch', translationUa: 'міцно тримати (гріючи руки)' },
              { word: 'aroma', translationUa: 'аромат' },
            ],
            discussionQuestion: 'How do street-food scents become part of our sharpest memories of winter travel?',
          },
          B2: {
            englishFact: 'New York’s open-air winter appetite centres on enduring street-cart classics: sugar-roasted cinnamon nuts, freshly baked soft pretzels dusted with coarse salt, roasted chestnuts, and velvety hot chocolate—hand-held warmth for Midtown strollers.',
            vocab: [
              { word: 'coarse salt', translationUa: 'крупна сіль' },
              { word: 'velvety', translationUa: 'оксамитовий / ніжний' },
              { word: 'stroller', translationUa: 'перехожий на прогулянці' },
            ],
            discussionQuestion: 'Why does portable street food shape New York’s fast-paced urban hospitality so distinctly?',
          },
        },
        interaction: {
          type: 'tell-partner',
          prompt: 'Tell your partner: you’re walking from Central Park to Fifth Avenue in cold snow—choose 2 NYC warm snacks or drinks to share!',
          feedbackText: 'Caramelised cinnamon nuts plus steaming hot chocolate is the ultimate warm-your-gloves Manhattan combo!',
        },
      },
      {
        id: 'nyc-f15',
        cityId: 'new-york',
        category: 'food',
        motif: 'broadway',
        title: 'New York Cheesecake & Gingerbread Treats',
        ukrainianExplanation: 'Знакові солодощі Нью-Йорка взимку — це густий вершковий чізкейк (New York Cheesecake), двоколірне печиво Black-and-White Cookie та пряникові імбирні чоловічки у святкових пекарнях і на ярмарках.',
        byLevel: {
          A1: {
            englishFact: 'New York bakeries make rich creamy cheesecake, half-white half-chocolate cookies, and cute spiced gingerbread treats in winter!',
            vocab: [
              { word: 'cheesecake', translationUa: 'чізкейк' },
              { word: 'bakery', translationUa: 'пекарня / кондитерська' },
              { word: 'gingerbread', translationUa: 'імбирний пряник' },
            ],
            discussionQuestion: 'Do you prefer creamy cheesecake or spicy gingerbread cookies?',
          },
          A2: {
            englishFact: 'Inside cosy Manhattan bakeries, visitors warm up with tall slices of rich New York cheesecake, classic half-vanilla half-chocolate "Black-and-White cookies", and gingerbread men!',
            vocab: [
              { word: 'slice', translationUa: 'шматочок' },
              { word: 'creamy', translationUa: 'вершковий' },
              { word: 'vanilla', translationUa: 'ваніль' },
            ],
            discussionQuestion: 'Would you share a huge slice of New York cheesecake with a friend?',
          },
          B1: {
            englishFact: 'New York’s iconic bakery counter pairs dense cream-cheese New York cheesecake—rich and velvety on a graham-cracker crust—with beloved half-iced Black-and-White cookies and festive gingerbread houses.',
            vocab: [
              { word: 'dense', translationUa: 'густий / насичений' },
              { word: 'crust', translationUa: 'основа / корж' },
              { word: 'half-iced', translationUa: 'покритий глазур’ю наполовину' },
            ],
            discussionQuestion: 'What makes New York-style baked cheesecake thicker than fluffy European cheesecakes?',
          },
          B2: {
            englishFact: 'Manhattan’s winter patisserie culture bridges immigrant heritage and festive nostalgia—serving decadent cream-cheese-based New York cheesecake alongside soft cakey Black-and-White cookies and intricately iced holiday gingerbread.',
            vocab: [
              { word: 'decadent', translationUa: 'розкішно-насичений' },
              { word: 'patisserie', translationUa: 'кондитерська' },
              { word: 'intricately', translationUa: 'майстерно / витончено' },
            ],
            discussionQuestion: 'How do local signature desserts turn everyday neighbourhood bakeries into cultural landmarks?',
          },
        },
        interaction: {
          type: 'choose-answer',
          prompt: 'Which famous New York cookie is glazed half with vanilla fondant and half with dark chocolate?',
          options: ['The Black-and-White Cookie', 'Sachertorte', 'Pavlova'],
          correctIndex: 0,
          feedbackText: 'The Black-and-White Cookie! Soft, cakey, and frosted in two contrasting halves—a true NYC bakery classic.',
        },
      },
    ],
    mysteries: [
      {
        id: 'nyc-m1',
        cityId: 'new-york',
        motif: 'rockefeller',
        riddleQuestion: 'Construction workers put up my modest 1931 ancestor, my first official lighting glowed in 1933, and each January my wood helps build Habitat for Humanity houses. What am I?',
        hint: 'Ice skaters glide beneath my tens of thousands of bright lights!',
        options: ['The Rockefeller Center Christmas Tree', 'The Lagoa Floating Tree', 'Vienna City Hall Tree'],
        correctIndex: 0,
        revealExplanation: 'The Rockefeller Center Christmas Tree! After warming hearts in Midtown, its trunk is milled into lumber for Habitat for Humanity.',
        revealedFactByLevel: {
          A1: 'The giant Rockefeller Center Christmas tree becomes real house wood after the holidays!',
          A2: 'Begun by workers in 1931 and lit officially from 1933, the Rockefeller tree is recycled into Habitat for Humanity homes.',
          B1: 'Every January since 2007, New York’s Rockefeller Norway spruce has been milled into lumber to help build homes.',
          B2: 'Descending from a 1931 crew tradition and 1933 inaugural lighting, the Rockefeller spruce unites winter wonder with charitable recycling.',
        },
      },
      {
        id: 'nyc-m2',
        cityId: 'new-york',
        motif: 'broadway',
        riddleQuestion: 'I opened in 1913, my starry turquoise ceiling shows zodiac constellations painted backwards from space, and one curved tiled corner carries whispers diagonally across the hall. What am I?',
        hint: 'Travellers say "Meet me by the four-faced clock!" here.',
        options: ['Grand Central Terminal', 'Louvre Pyramid', 'Sydney Opera House'],
        correctIndex: 0,
        revealExplanation: 'Grand Central Terminal! Both its mirror-flipped celestial ceiling and Oyster Bar Whispering Gallery delight curious visitors.',
        revealedFactByLevel: {
          A1: 'Grand Central Terminal has a backwards starry ceiling and a cool whispering corner!',
          A2: 'Built in 1913, Grand Central hides a mirror-flipped constellation ceiling and the acoustic Whispering Gallery.',
          B1: 'Grand Central Terminal’s 1913 Beaux-Arts concourse conceals reversed ceiling constellations and Guastavino whispering tiles.',
          B2: 'Inaugurated in 1913, Grand Central Terminal’s celestial-sphere reversed mural and acoustic tile vault reward observant explorers.',
        },
      },
      {
        id: 'nyc-m3',
        cityId: 'new-york',
        motif: 'statue-liberty',
        riddleQuestion: 'France gifted me in 1886, Frédéric Bartholdi shaped my copper exterior, and Paris’s own tower builder Gustave Eiffel engineered my secret iron skeleton. Who am I?',
        hint: 'I lift a golden torch high above New York Harbor!',
        options: ['The Statue of Liberty', 'Christ the Redeemer', 'Tokyo Tower'],
        correctIndex: 0,
        revealExplanation: 'The Statue of Liberty! Dedicated in 1886 with French sculpting and Gustave Eiffel’s ingenious iron frame.',
        revealedFactByLevel: {
          A1: 'The Statue of Liberty was a gift from France in 1886 with an iron skeleton by Gustave Eiffel!',
          A2: 'Opened in 1886, Lady Liberty pairs Bartholdi’s copper figure with an internal iron truss by Gustave Eiffel.',
          B1: 'Dedicated October 28, 1886, the Statue of Liberty conceals Gustave Eiffel’s flexible iron support framework inside copper skin.',
          B2: 'Uniting Bartholdi’s sculpture with Eiffel’s engineering in 1886, Lady Liberty embodies Franco-American transatlantic craftsmanship.',
        },
      },
    ],
    speakingConnection: {
      title: 'New York Speaking Connection — Midtown & Beyond',
      tasks: [
        'Describe a winter walk from Central Park past Fifth Avenue windows to the Rockefeller Center tree.',
        'Share one surprising architectural secret (Lady Liberty’s Eiffel frame, Grand Central’s backwards sky, or the Whispering Gallery).',
        'Recommend two must-try NYC winter snacks or desserts to a classmate.',
      ],
      byLevel: {
        A1: 'Name 3 New York spots (Statue of Liberty, Central Park, Rockefeller Tree) and one warm street snack you want to try.',
        A2: 'Describe an ideal December afternoon in New York including skating, holiday windows, and a bakery treat.',
        B1: 'Tell a travel partner 3 surprising facts about Grand Central, Lady Liberty, and how the Rockefeller tree helps build houses.',
        B2: 'Discuss how New York balances monumental commercial spectacle (Times Square, Fifth Avenue) with historic public landmarks and charity traditions.',
      },
    },
  },
];
