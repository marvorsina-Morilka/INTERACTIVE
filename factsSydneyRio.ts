import { CityDiscoveryData } from '../types/adventure';

export const SYDNEY_RIO_DISCOVERY: CityDiscoveryData[] = [
  /* ===================== SYDNEY (15 FACTS + 3 MYSTERIES) ===================== */
  {
    cityId: 'sydney',
    galleryTitle: 'DID YOU KNOW? — Sydney: Christmas in Summer',
    gallerySubtitle: '15 verified harbour landmarks, sunny beach traditions, surprising coastal facts & 3 Sydney mysteries',
    badgeTitle: 'Harbour Explorer Badge',
    facts: [
      {
        id: 'syd-f1',
        cityId: 'sydney',
        category: 'history',
        motif: 'opera-house',
        title: 'Sails Made of Over One Million Tiles',
        ukrainianExplanation: 'Знаменитий Сіднейський оперний театр, спроєктований данським архітектором Йорном Утцоном і відкритий у 1973 році, вкритий більш ніж мільйоном глянцевих шведських кахлів, які виблискують на сонці, немов білі вітрила.',
        byLevel: {
          A1: {
            englishFact: 'The Sydney Opera House opened in 1973. Its white roofs look like boat sails and have over one million tiles!',
            vocab: [
              { word: 'sail', translationUa: 'вітрило' },
              { word: 'tile', translationUa: 'плитка / кахель' },
              { word: 'roof', translationUa: 'дах' },
            ],
            discussionQuestion: 'What shape do the white roofs remind you of?',
          },
          A2: {
            englishFact: 'Danish architect Jørn Utzon designed the Sydney Opera House, which opened in 1973. Over one million glossy Swedish ceramic tiles cover its giant sail-shaped shells.',
            vocab: [
              { word: 'architect', translationUa: 'архітектор' },
              { word: 'glossy', translationUa: 'глянцевий / блискучий' },
              { word: 'shell', translationUa: 'оболонка / мушля' },
            ],
            discussionQuestion: 'Why did white boat sails fit Sydney’s harbour so well?',
          },
          B1: {
            englishFact: 'Opened in October 1973 and named a UNESCO World Heritage site in 2007, Jørn Utzon’s Sydney Opera House uses 1,056,006 self-cleaning matte-and-gloss Swedish tiles arranged across interlocking concrete sail vaults.',
            vocab: [
              { word: 'interlocking', translationUa: 'що взаємно з’єднуються' },
              { word: 'vault', translationUa: 'склепіння' },
              { word: 'heritage', translationUa: 'спадщина' },
            ],
            discussionQuestion: 'How can a single iconic roof silhouette make an entire city recognisable worldwide?',
          },
          B2: {
            englishFact: 'Inaugurated in 1973 from Jørn Utzon’s visionary spherical-geometry design, the UNESCO-listed Sydney Opera House owes its luminous harbour sheen to over one million self-cleaning Swedish ceramic tiles mounted on precast concrete ribs.',
            vocab: [
              { word: 'spherical', translationUa: 'сферичний' },
              { word: 'luminous', translationUa: 'сяючий' },
              { word: 'precast', translationUa: 'збірний (бетонний)' },
            ],
            discussionQuestion: 'Why did engineering bold curved architecture in the 1960s demand completely new mathematical solutions?',
          },
        },
        interaction: {
          type: 'choose-answer',
          prompt: 'About how many white ceramic tiles cover the sails of the Sydney Opera House?',
          options: ['Over 1 million tiles', 'Around 5,000 tiles', 'Exactly 120 huge glass panels'],
          correctIndex: 0,
          feedbackText: 'Over one million (1,056,006) cream-and-white Swedish tiles cover those iconic harbour sails!',
        },
      },
      {
        id: 'syd-f2',
        cityId: 'sydney',
        category: 'history',
        motif: 'harbour-bridge',
        title: 'The "Coathanger" Over Sydney Harbour',
        ukrainianExplanation: 'Сіднейський міст Харбор-Брідж, відкритий у 1932 році, місцеві жителі лагідно називають «Вішалкою» («The Coathanger») через його високу сталеву арку над затокою.',
        byLevel: {
          A1: {
            englishFact: 'The huge Sydney Harbour Bridge opened in 1932. People call it "The Coathanger" because of its big curved arch!',
            vocab: [
              { word: 'bridge', translationUa: 'міст' },
              { word: 'arch', translationUa: 'арка' },
              { word: 'nickname', translationUa: 'прізвисько' },
            ],
            discussionQuestion: 'Would you dare to walk up to the top of a big bridge?',
          },
          A2: {
            englishFact: 'Opened in March 1932, the Sydney Harbour Bridge connects the city centre with the north shore. Locals jokingly nickname its giant steel arch "The Coathanger".',
            vocab: [
              { word: 'steel', translationUa: 'сталь' },
              { word: 'connect', translationUa: 'з’єднувати' },
              { word: 'shore', translationUa: 'берег' },
            ],
            discussionQuestion: 'Why do locals often invent funny nicknames for famous city landmarks?',
          },
          B1: {
            englishFact: 'Completed in 1932 during the Great Depression, the Sydney Harbour Bridge remains one of the widest long-span steel arch bridges in the world, carrying trains, cars, cyclists, and brave "BridgeClimb" walkers.',
            vocab: [
              { word: 'long-span', translationUa: 'великопрогоновий' },
              { word: 'cyclist', translationUa: 'велосипедист' },
              { word: 'carry', translationUa: 'перевозити / нести' },
            ],
            discussionQuestion: 'What view would look best from the top of the arch at sunset?',
          },
          B2: {
            englishFact: 'Inaugurated in 1932 after nearly nine years of construction, the Sydney Harbour Bridge—affectionately dubbed "The Coathanger"—ranks among the world’s largest steel through-arch bridges and serves as the dramatic centrepiece of New Year’s Eve fireworks.',
            vocab: [
              { word: 'inaugurated', translationUa: 'урочисто відкритий' },
              { word: 'affectionately', translationUa: 'лагідно / з любов’ю' },
              { word: 'centrepiece', translationUa: 'центральна прикраса' },
            ],
            discussionQuestion: 'How do engineering marvels evolve into cultural gathering symbols over a century?',
          },
        },
        interaction: {
          type: 'true-false',
          prompt: 'True or False? Locals affectionately nickname the Sydney Harbour Bridge "The Coathanger" because of its tall arched shape.',
          options: ['True', 'False'],
          correctIndex: 0,
          feedbackText: 'True! Its sweeping steel arch closely resembles an old-fashioned coat hanger.',
        },
      },
      {
        id: 'syd-f3',
        cityId: 'sydney',
        category: 'history',
        motif: 'bondi-summer',
        title: 'Bondi Beach & the World’s First Surf Club',
        ukrainianExplanation: 'Знаменитий пляж Бондай-Біч у Сіднеї став домівкою найстарішого у світі клубу рятувальників на воді (Bondi Surf Bathers’ Life Saving Club), заснованого ще в 1907 році.',
        byLevel: {
          A1: {
            englishFact: 'Bondi Beach is Sydney’s most famous sandy beach. In 1907, people started the world’s oldest surf lifesaving club right here!',
            vocab: [
              { word: 'sandy beach', translationUa: 'піщаний пляж' },
              { word: 'lifesaver', translationUa: 'рятувальник' },
              { word: 'wave', translationUa: 'хвиля' },
            ],
            discussionQuestion: 'Do you like swimming in big ocean waves or calm pools?',
          },
          A2: {
            englishFact: 'Golden Bondi Beach sits only a short bus ride from central Sydney. The Bondi Surf Bathers’ Life Saving Club, founded in 1907, is recognised as the oldest surf lifesaving club on Earth.',
            vocab: [
              { word: 'founded', translationUa: 'заснований' },
              { word: 'recognised', translationUa: 'визнаний' },
              { word: 'golden', translationUa: 'золотистий' },
            ],
            discussionQuestion: 'Why are trained lifeguards so important on ocean beaches?',
          },
          B1: {
            englishFact: 'Curving in a crescent just east of downtown Sydney, Bondi Beach became the birthplace of organised volunteer beach safety when the Bondi Surf Bathers’ Life Saving Club formed in February 1907.',
            vocab: [
              { word: 'crescent', translationUa: 'півмісяць (форма)' },
              { word: 'volunteer', translationUa: 'волонтерський / добровільний' },
              { word: 'birthplace', translationUa: 'батьківщина / місце народження' },
            ],
            discussionQuestion: 'How do red-and-yellow flags help thousands of tourists stay safe in strong currents?',
          },
          B2: {
            englishFact: 'Anchored along a sandstone cove minutes from Sydney’s centre, Bondi Beach pioneered modern surf rescue culture in 1907 with the Bondi Surf Bathers’ Life Saving Club—creating safety drills and flag traditions adopted around the globe.',
            vocab: [
              { word: 'cove', translationUa: 'бухта' },
              { word: 'pioneered', translationUa: 'започаткував' },
              { word: 'drill', translationUa: 'тренування / інструктаж' },
            ],
            discussionQuestion: 'Why did volunteer beach safety become such a proud pillar of coastal Australian identity?',
          },
        },
        interaction: {
          type: 'guess-city',
          prompt: 'Which city’s famous beach founded the world’s oldest surf lifesaving club in 1907?',
          options: ['Sydney', 'Rio de Janeiro', 'Tokyo'],
          correctIndex: 0,
          feedbackText: 'Sydney! The Bondi Surf Bathers’ Life Saving Club began protecting swimmers at Bondi Beach in 1907.',
        },
      },
      {
        id: 'syd-f4',
        cityId: 'sydney',
        category: 'history',
        motif: 'harbour-bridge',
        title: 'The Royal Botanic Garden by the Water',
        ukrainianExplanation: 'Королівський ботанічний сад Сіднея, заснований у 1816 році просто біля затоки, є одним із найстаріших наукових садів Південної півкулі з панорамою на Оперний театр.',
        byLevel: {
          A1: {
            englishFact: 'Next to the Opera House sits a huge green garden from 1816! Families walk under tall trees right next to the blue harbour.',
            vocab: [
              { word: 'garden', translationUa: 'сад' },
              { word: 'tall tree', translationUa: 'високе дерево' },
              { word: 'blue', translationUa: 'блакитний' },
            ],
            discussionQuestion: 'Would you enjoy having a picnic under palm trees in December?',
          },
          A2: {
            englishFact: 'Sydney’s Royal Botanic Garden opened in 1816 beside Sydney Harbour. Today visitors jog, sketch, and picnic near rare Australian plants with views of the Opera House.',
            vocab: [
              { word: 'botanic', translationUa: 'ботанічний' },
              { word: 'rare', translationUa: 'рідкісний' },
              { word: 'view', translationUa: 'краєвид' },
            ],
            discussionQuestion: 'Why do big harbour cities need wide green parks right near the water?',
          },
          B1: {
            englishFact: 'Established in 1816 on land originally used for Sydney’s earliest colonial farm, the Royal Botanic Garden is Australia’s oldest scientific institution and offers iconic postcard viewpoints over Farm Cove.',
            vocab: [
              { word: 'established', translationUa: 'заснований' },
              { word: 'institution', translationUa: 'установа / інституція' },
              { word: 'viewpoint', translationUa: 'оглядовий майданчик' },
            ],
            discussionQuestion: 'How do historic public gardens connect modern city residents with native nature?',
          },
          B2: {
            englishFact: 'Founded in 1816 along the curves of Farm Cove, the Royal Botanic Garden Sydney serves both as a vital botanical conservation hub and one of the Southern Hemisphere’s premier waterfront promenades framing the Opera House.',
            vocab: [
              { word: 'conservation', translationUa: 'збереження / охорона природи' },
              { word: 'promenade', translationUa: 'набережна для прогулянок' },
              { word: 'frame', translationUa: 'обрамляти' },
            ],
            discussionQuestion: 'What balance should cities strike between botanical research conservation and busy public recreation?',
          },
        },
        interaction: {
          type: 'what-surprised',
          prompt: 'Which fact about Sydney’s green waterfront surprises you most: that the garden dates back to 1816, or that it sits right beside the Opera House?',
          feedbackText: 'Knowing a living 200-year-old scientific garden curves directly into Sydney’s famous skyline makes the city feel wonderfully green!',
        },
      },
      {
        id: 'syd-f5',
        cityId: 'sydney',
        category: 'history',
        motif: 'opera-house',
        title: 'The Historic Rocks District',
        ukrainianExplanation: 'Квартал The Rocks біля підніжжя Харбор-Брідж — це найдавніший збережений район європейської забудови Сіднея з вузькими бруківками та старовинними кам’яними пабами з пісковику.',
        byLevel: {
          A1: {
            englishFact: '"The Rocks" is Sydney’s oldest neighbourhood! It has narrow stone streets, old sandstone houses, and weekend markets near the bridge.',
            vocab: [
              { word: 'neighbourhood', translationUa: 'район' },
              { word: 'stone street', translationUa: 'кам’яна вулиця' },
              { word: 'sandstone', translationUa: 'пісковик' },
            ],
            discussionQuestion: 'Do you like exploring old stone streets in modern cities?',
          },
          A2: {
            englishFact: 'Just below the Harbour Bridge lies The Rocks, Sydney’s oldest historic quarter from 1788. Its honey-coloured sandstone buildings now hold craft shops, galleries, and weekend markets.',
            vocab: [
              { word: 'quarter', translationUa: 'історичний квартал' },
              { word: 'craft shop', translationUa: 'крамниця ремесел' },
              { word: 'honey-coloured', translationUa: 'медового кольору' },
            ],
            discussionQuestion: 'What souvenirs would you look for at a harbour weekend market?',
          },
          B1: {
            englishFact: 'Named after the rocky sandstone ledges of Sydney Cove, The Rocks preserves 19th-century cobble lanes and warehouses that sit dramatically beneath the steel legs of the Harbour Bridge.',
            vocab: [
              { word: 'ledge', translationUa: 'виступ / скельний уступ' },
              { word: 'warehouse', translationUa: 'складська будівля' },
              { word: 'cobble lane', translationUa: 'брукований провулок' },
            ],
            discussionQuestion: 'Why was preserving The Rocks in the 1970s instead of demolishing it so important for Sydney?',
          },
          B2: {
            englishFact: 'Tucked beside Circular Quay on the traditional lands of the Gadigal people, The Rocks blends early colonial sandstone architecture with lively contemporary markets—preserved after resident campaigns halted high-rise redevelopment in the 1970s.',
            vocab: [
              { word: 'tucked beside', translationUa: 'затишно розташований поруч' },
              { word: 'contemporary', translationUa: 'сучасний' },
              { word: 'redevelopment', translationUa: 'перебудова' },
            ],
            discussionQuestion: 'When urban communities defend historic districts from skyscrapers, what lasting cultural value do they protect?',
          },
        },
        interaction: {
          type: 'heritage-match',
          prompt: 'Heritage Match: Which description matches Sydney’s historic quarter right below the Harbour Bridge?',
          options: [
            'The Rocks — honey-coloured 1788 sandstone lanes saved in the 1970s',
            'Royal Botanic Garden — snow-covered ice palace built in 1996',
            'Martin Place — coastal surf club founded on Bondi sand in 1907',
          ],
          correctIndex: 0,
          feedbackText: 'Spot on! The Rocks preserves 18th- and 19th-century sandstone cobble streets beside Circular Quay.',
        },
      },
      {
        id: 'syd-f6',
        cityId: 'sydney',
        category: 'christmas',
        motif: 'bondi-summer',
        title: 'December Means Early Summer!',
        ukrainianExplanation: 'Оскільки Австралія розташована в Південній півкулі, грудень у Сіднеї — це перший місяць спекотного літа! На Різдво тут часто світить сонце, а температура тримається близько 25–30 °C.',
        byLevel: {
          A1: {
            englishFact: 'In Sydney, December is summer! Instead of snow, Christmas Day is warm and sunny—people wear shorts and sunglasses!',
            vocab: [
              { word: 'summer', translationUa: 'літо' },
              { word: 'sunny', translationUa: 'сонячний' },
              { word: 'sunglasses', translationUa: 'сонцезахисні окуляри' },
            ],
            discussionQuestion: 'Would Christmas feel strange without snow and winter coats?',
          },
          A2: {
            englishFact: 'Because Australia lies in the Southern Hemisphere, seasons are reversed! While Europe bundles up in scarves, Sydney celebrates December 25 in bright summer warmth around 25°C to 30°C.',
            vocab: [
              { word: 'Southern Hemisphere', translationUa: 'Південна півкуля' },
              { word: 'reversed', translationUa: 'зворотний' },
              { word: 'bundle up', translationUa: 'тепло закутуватися' },
            ],
            discussionQuestion: 'Do you prefer snowy winter Christmas or sunny beach Christmas?',
          },
          B1: {
            englishFact: 'Because Australia sits south of the equator, Christmas falls at the height of early summer—bringing long sunny evenings, ocean breezes, and backyard cricket games instead of frost.',
            vocab: [
              { word: 'equator', translationUa: 'екватор' },
              { word: 'breeze', translationUa: 'морський бриз' },
              { word: 'backyard', translationUa: 'заднє подвір’я' },
            ],
            discussionQuestion: 'How does warm December weather naturally change the way families dress, eat, and relax on Christmas Day?',
          },
          B2: {
            englishFact: 'Positioned in the Southern Hemisphere, Sydney flips classic Northern winter imagery upside down: December coincides with summer solstice sunshine, swapping woollen jumpers and log fires for shade umbrellas, ocean swims, and late evening twilight.',
            vocab: [
              { word: 'solstice', translationUa: 'сонцестояння' },
              { word: 'coincide with', translationUa: 'збігатися з' },
              { word: 'imagery', translationUa: 'образність / символи' },
            ],
            discussionQuestion: 'Which classic northern holiday symbol looks funniest when imported into a 30°C Australian summer?',
          },
        },
        interaction: {
          type: 'compare-traditions',
          prompt: 'Compare Christmas weather in Ukraine and Sydney: how would your December 25th change if it were 28°C and sunny outside?',
          feedbackText: 'Swapping thick coats and snow boots for swimsuits and shade hats turns the exact same holiday date into a completely different experience!',
        },
      },
      {
        id: 'syd-f7',
        cityId: 'sydney',
        category: 'christmas',
        motif: 'bondi-summer',
        title: 'Carols by Candlelight & Carols in the Domain',
        ukrainianExplanation: 'Австралійська традиція співати колядки просто неба «Carols by Candlelight» народилася в Мельбурні у 1938 році, а в Сіднеї з 1983 року щороку влаштовують великий концерт Carols in the Domain.',
        byLevel: {
          A1: {
            englishFact: 'On warm December nights, thousands of families sit on picnic blankets in Sydney parks and sing Christmas songs by candlelight!',
            vocab: [
              { word: 'blanket', translationUa: 'ковдра / плед' },
              { word: 'candlelight', translationUa: 'світло свічок' },
              { word: 'sing', translationUa: 'співати' },
            ],
            discussionQuestion: 'Would you like singing Christmas songs outdoors on green grass?',
          },
          A2: {
            englishFact: 'Australia’s outdoor "Carols by Candlelight" began in Melbourne in 1938. Since 1983, huge crowds in Sydney bring picnic rugs to The Domain park for the free "Carols in the Domain" concert!',
            vocab: [
              { word: 'crowd', translationUa: 'натовп / багато людей' },
              { word: 'concert', translationUa: 'концерт' },
              { word: 'outdoors', translationUa: 'на відкритому повітрі' },
            ],
            discussionQuestion: 'What snacks would you pack on a picnic rug for an evening carol concert?',
          },
          B1: {
            englishFact: 'Inspired by Melbourne’s famous 1938 Carols by Candlelight tradition, Sydney has hosted "Carols in the Domain" every December since 1983—gathering thousands on summer grass with glow-candles for charity.',
            vocab: [
              { word: 'inspired by', translationUa: 'натхненний чимось' },
              { word: 'host', translationUa: 'проводити / приймати' },
              { word: 'charity', translationUa: 'благодійність' },
            ],
            discussionQuestion: 'Why does singing together outdoors in warm twilight create a special community spirit?',
          },
          B2: {
            englishFact: 'Tracing back to Melbourne radio host Norman Banks’s 1938 Carols by Candlelight gathering, Sydney launched its own beloved outdoor charity spectacle—Carols in the Domain—in 1983, blending choir classics with warm summer twilight picnics.',
            vocab: [
              { word: 'spectacle', translationUa: 'видовище / шоу' },
              { word: 'trace back to', translationUa: 'сягати корінням у' },
              { word: 'choir', translationUa: 'хор' },
            ],
            discussionQuestion: 'How do large charity concerts unite entertainment and holiday generosity across a whole city?',
          },
        },
        interaction: {
          type: 'complete-info',
          prompt: 'Complete the timeline: Melbourne began Carols by Candlelight in 1938, and Sydney launched Carols in the Domain in ____.',
          options: ['1983', '1901', '2015'],
          correctIndex: 0,
          feedbackText: '1983! Sydney’s Carols in the Domain has brightened warm December evenings for over four decades.',
        },
      },
      {
        id: 'syd-f8',
        cityId: 'sydney',
        category: 'christmas',
        motif: 'bondi-summer',
        title: 'Beach Cricket & Backyard Barbies',
        ukrainianExplanation: 'Для багатьох сіднейців Різдво просто неба означає барбекю на подвір’ї («barbie»), прогулянки на яхтах затокою та веселі родинні матчі з пляжного крикету на піску Бондай.',
        byLevel: {
          A1: {
            englishFact: 'After opening gifts, many Sydney families play beach cricket on warm sand or cook a sunny barbecue in the garden!',
            vocab: [
              { word: 'cricket', translationUa: 'крикет' },
              { word: 'barbecue', translationUa: 'барбекю' },
              { word: 'sand', translationUa: 'пісок' },
            ],
            discussionQuestion: 'What outdoor game would your family play on a warm holiday?',
          },
          A2: {
            englishFact: 'Instead of staying indoors near a fireplace, Australians often celebrate Christmas outdoors—enjoying a sunny backyard "barbie" (barbecue) or playing a friendly game of cricket on the beach.',
            vocab: [
              { word: 'indoors', translationUa: 'у приміщенні' },
              { word: 'friendly game', translationUa: 'товариська гра' },
              { word: 'sunscreen', translationUa: 'сонцезахисний крем' },
            ],
            discussionQuestion: 'Why do Australians call a barbecue a "barbie"?',
          },
          B1: {
            englishFact: 'Christmas afternoon in Sydney often moves straight outdoors: grandparents relax under garden shade, cousins swim in the surf, and everyone joins a lively game of backyard or beach cricket.',
            vocab: [
              { word: 'shade', translationUa: 'тінь / затінок' },
              { word: 'surf', translationUa: 'прибій / хвилі' },
              { word: 'lively', translationUa: 'жвавий / веселий' },
            ],
            discussionQuestion: 'Do outdoor games bring generations together better than watching television indoors?',
          },
          B2: {
            englishFact: 'For countless Sydney households, festive formality melts into coastal ease: a traditional backyard barbecue ("barbie"), cool ocean dips at beaches like Bondi or Manly, and impromptu beach cricket define a relaxed antipodean Christmas.',
            vocab: [
              { word: 'formality', translationUa: 'офіційність' },
              { word: 'impromptu', translationUa: 'імпровізований' },
              { word: 'antipodean', translationUa: 'австралійсько-новозеландський (південнопівкульний)' },
            ],
            discussionQuestion: 'How does relaxed outdoor hosting shape Australian hospitality compared to formal indoor winter feasts?',
          },
        },
        interaction: {
          type: 'tell-partner',
          prompt: 'Tell your partner: what sport or game would you love to play on a sunny beach after Christmas lunch?',
          feedbackText: 'Beach volleyball, cricket with a tennis ball, or bodyboarding in the surf are all sunny holiday favourites in Sydney!',
        },
      },
      {
        id: 'syd-f9',
        cityId: 'sydney',
        category: 'christmas',
        motif: 'opera-house',
        title: 'Martin Place Tree & Festive Choirs',
        ukrainianExplanation: 'У центрі Сіднея на пішохідній площі Martin Place щогрудня встановлюють головну міську ялинку з десятками тисяч вогників, де щовечора співають хори в літніх сутінках.',
        isLegendOrSeasonalNote: 'Exact light count and design of the Martin Place tree are refreshed seasonally each year.',
        byLevel: {
          A1: {
            englishFact: 'Downtown Sydney puts up a giant glowing Christmas tree in Martin Place, where choirs sing carols in the warm evening air!',
            vocab: [
              { word: 'downtown', translationUa: 'центр міста' },
              { word: 'glowing', translationUa: 'сяючий' },
              { word: 'carol', translationUa: 'різдвяна колядка' },
            ],
            discussionQuestion: 'Would you stop to listen to a choir on a warm summer evening?',
          },
          A2: {
            englishFact: 'Every December, Martin Place hosts Sydney’s tallest civic Christmas tree. Choirs perform on warm evenings beneath twinkling lights—no winter scarves needed!',
            vocab: [
              { word: 'civic', translationUa: 'міський / громадський' },
              { word: 'perform', translationUa: 'виступати' },
              { word: 'twinkling', translationUa: 'мерехтливий' },
            ],
            discussionQuestion: 'What makes a city-centre tree look magical even without snow on its branches?',
          },
          B1: {
            englishFact: 'Martin Place transforms into a pedestrian festive plaza every December, pairing an interactive LED Christmas tree with live choir performances and colourful light projections across nearby sandstone buildings.',
            vocab: [
              { word: 'pedestrian', translationUa: 'пішохідний' },
              { word: 'projection', translationUa: 'світлова проєкція' },
              { word: 'sandstone', translationUa: 'пісковик' },
            ],
            discussionQuestion: 'How do evening light projections on historic stone buildings create atmosphere without cold weather?',
          },
          B2: {
            englishFact: 'Throughout December, Sydney’s pedestrianised Martin Place pairs contemporary digital light projections across heritage facades with nightly live choirs beneath the towering city tree, refreshed in design each festive season.',
            vocab: [
              { word: 'pedestrianised', translationUa: 'перетворений на пішохідну зону' },
              { word: 'facade', translationUa: 'фасад' },
              { word: 'nightly', translationUa: 'щовечірній' },
            ],
            discussionQuestion: 'Why do modern cities increasingly blend traditional trees with digital projection art?',
          },
        },
        interaction: {
          type: 'what-would-you-do',
          prompt: 'If you heard a live choir singing in 26°C evening air at Martin Place, would you buy cold gelato and stay to watch or keep exploring?',
          feedbackText: 'Grabbing a cold mango gelato while listening to Christmas carols in warm summer twilight is pure Sydney magic!',
        },
      },
      {
        id: 'syd-f10',
        cityId: 'sydney',
        category: 'christmas',
        motif: 'bondi-summer',
        title: 'Boxing Day Yacht Race Across the Harbour',
        ukrainianExplanation: '26 грудня (на Boxing Day) із Сіднейської затоки традиційно стартують знамениті вітрильні перегони Sydney to Hobart Yacht Race — тисячі глядачів проводжають білі вітрильники з берега.',
        byLevel: {
          A1: {
            englishFact: 'Every year on December 26, hundreds of bright sailing yachts race out of Sydney Harbour toward Tasmania while crowds cheer from the shore!',
            vocab: [
              { word: 'yacht', translationUa: 'яхта' },
              { word: 'race', translationUa: 'перегони' },
              { word: 'cheer', translationUa: 'підбадьорювати / вітати' },
            ],
            discussionQuestion: 'Have you ever watched sailboat races from the shore?',
          },
          A2: {
            englishFact: 'The day after Christmas—called Boxing Day, December 26—hosts the famous Sydney to Hobart Yacht Race. Crowds gather along headlands to watch sails fill Sydney Harbour.',
            vocab: [
              { word: 'Boxing Day', translationUa: 'День подарунків (26 грудня)' },
              { word: 'headland', translationUa: 'мис / берегова скеля' },
              { word: 'gather', translationUa: 'збиратися' },
            ],
            discussionQuestion: 'Why is December 26 such an exciting day on Sydney’s blue water?',
          },
          B1: {
            englishFact: 'Since 1945, the iconic Sydney to Hobart Yacht Race has launched from Sydney Harbour every Boxing Day (December 26), sending fleets over 1,100 kilometres south across the Bass Strait.',
            vocab: [
              { word: 'fleet', translationUa: 'флот / флотилія' },
              { word: 'launch', translationUa: 'стартувати' },
              { word: 'strait', translationUa: 'протока' },
            ],
            discussionQuestion: 'What challenges might sailors face racing over 1,100 km across open ocean?',
          },
          B2: {
            englishFact: 'Held every December 26 since 1945, the gruelling 628-nautical-mile Rolex Sydney Hobart Yacht Race turns the morning after Christmas into a spectacular harbour send-off as racing yachts surge between Sydney Heads.',
            vocab: [
              { word: 'gruelling', translationUa: 'виснажливий' },
              { word: 'nautical mile', translationUa: 'морська миля' },
              { word: 'surge', translationUa: 'стрімко мчати' },
            ],
            discussionQuestion: 'Why do iconic sporting fixtures on December 26 hold a special place in Australian holiday culture?',
          },
        },
        interaction: {
          type: 'true-false',
          prompt: 'True or False? The famous Sydney to Hobart Yacht Race starts on December 26 (Boxing Day) every year.',
          options: ['True', 'False'],
          correctIndex: 0,
          feedbackText: 'True! Since 1945, Boxing Day morning fills Sydney Harbour with white sails heading south toward Hobart.',
        },
      },
      {
        id: 'syd-f11',
        cityId: 'sydney',
        category: 'unusual',
        motif: 'harbour-bridge',
        title: 'A Steel Arch That Grows & Shrinks!',
        ukrainianExplanation: 'Сталева арка Сіднейського Харбор-Брідж реагує на спеку: у теплі дні метал розширюється, тож верхівка арки може підніматися чи зміщуватися приблизно на 18 сантиметрів!',
        byLevel: {
          A1: {
            englishFact: 'Wow! On hot summer days, the giant steel Sydney Harbour Bridge gets slightly bigger—its tall arch rises by around 18 centimetres!',
            vocab: [
              { word: 'hot', translationUa: 'спекотний' },
              { word: 'rise', translationUa: 'підніматися' },
              { word: 'centimetre', translationUa: 'сантиметр' },
            ],
            discussionQuestion: 'Did you know metal bridges move a little bit when the sun heats them?',
          },
          A2: {
            englishFact: 'Metal expands when it gets hot! On sunny Sydney days, the Harbour Bridge’s massive steel arch stretches and moves up or down by roughly 18 centimetres.',
            vocab: [
              { word: 'expand', translationUa: 'розширюватися' },
              { word: 'stretch', translationUa: 'витягуватися' },
              { word: 'massive', translationUa: 'величезний' },
            ],
            discussionQuestion: 'How do engineers stop bridges from cracking when steel expands?',
          },
          B1: {
            englishFact: 'Because steel expands in summer sunshine and contracts in winter cool, engineers built special giant hinges at the ends of the Harbour Bridge—allowing the arch to shift by up to 18 cm safely.',
            vocab: [
              { word: 'contract', translationUa: 'стискатися' },
              { word: 'hinge', translationUa: 'шарнір / петля' },
              { word: 'shift', translationUa: 'зміщуватися' },
            ],
            discussionQuestion: 'Isn’t it clever how flexible joints protect rigid steel structures?',
          },
          B2: {
            englishFact: 'Thermal expansion isn’t trivial on a 503-metre steel arch: resting on enormous pivot pins, the Sydney Harbour Bridge rises and falls up to roughly 18 centimetres between cool nights and blistering Australian afternoons.',
            vocab: [
              { word: 'thermal expansion', translationUa: 'теплове розширення' },
              { word: 'pivot pin', translationUa: 'опорний шарнірний палець' },
              { word: 'blistering', translationUa: 'пекучий' },
            ],
            discussionQuestion: 'What other everyday structures rely on invisible thermal expansion gaps?',
          },
        },
        interaction: {
          type: 'fact-or-myth',
          prompt: 'Fact or Myth? Hot summer sunshine causes the Sydney Harbour Bridge steel arch to rise and shift slightly!',
          options: ['Real Fact!', 'Total Myth!'],
          correctIndex: 0,
          feedbackText: 'Real Fact! Steel expands in heat, so engineers mounted the arch on massive hinges to absorb up to ~18 cm of movement.',
        },
      },
      {
        id: 'syd-f12',
        cityId: 'sydney',
        category: 'unusual',
        motif: 'bondi-summer',
        title: 'Surfing Santas & Coastal Holiday Scenes',
        ukrainianExplanation: 'Через літню грудневу спеку на пляжах Сіднея часто влаштовують благодійні запливи або катання на серфах у червоних ковпаках Санти просто на хвилях Тихого океану.',
        isLegendOrSeasonalNote: 'Community Santa-suit surf gatherings are seasonal charity & fun events rather than fixed official dates.',
        byLevel: {
          A1: {
            englishFact: 'Only in warm places like Sydney can you spot Santas in red hats riding surfboards on blue ocean waves in December!',
            vocab: [
              { word: 'surfboard', translationUa: 'дошка для серфінгу' },
              { word: 'spot', translationUa: 'помітити' },
              { word: 'ocean', translationUa: 'океан' },
            ],
            discussionQuestion: 'Would you laugh if you saw Santa paddling a surfboard?',
          },
          A2: {
            englishFact: 'In December, charity groups and local surfers sometimes wear red Santa hats or suits to surf Bondi and Manly waves—creating the ultimate sunny Christmas photo!',
            vocab: [
              { word: 'charity group', translationUa: 'благодійна група' },
              { word: 'suit', translationUa: 'костюм' },
              { word: 'ultimate', translationUa: 'найкрутіший / справжній' },
            ],
            discussionQuestion: 'Why is surfing in a red velvet coat harder than surfing in a wetsuit?',
          },
          B1: {
            englishFact: 'While reindeer stay far up in Lapland, Sydney’s coastal surf communities regularly organise seasonal charity Santa surf sessions where red-clad riders catch summer Pacific swells.',
            vocab: [
              { word: 'swell', translationUa: 'океанська хвиля' },
              { word: 'red-clad', translationUa: 'вдягнений у червоне' },
              { word: 'community', translationUa: 'спільнота' },
            ],
            discussionQuestion: 'Why do playful holiday charity stunts raise money so effectively?',
          },
          B2: {
            englishFact: 'Trading sleigh runners for fibreglass fins, local Sydney surf clubs and charity fundraisers periodically stage December Santa paddles—turning traditional winter folklore into viral summer coastline spectacle.',
            vocab: [
              { word: 'fibreglass', translationUa: 'скловолокно' },
              { word: 'fundraiser', translationUa: 'благодійний збір коштів' },
              { word: 'viral', translationUa: 'вірусний / популярний в мережі' },
            ],
            discussionQuestion: 'How do coastal communities playfully remix northern Christmas symbols to fit local climate?',
          },
        },
        interaction: {
          type: 'what-surprised',
          prompt: 'Which winter-meets-summer sight sounds funniest to you: Surfing Santas at Bondi or reindeer inflatables next to surfboards?',
          feedbackText: 'Seeing red Santa hats riding turquoise ocean waves in 28°C sunshine definitely catches northern travellers by surprise!',
        },
      },
      {
        id: 'syd-f13',
        cityId: 'sydney',
        category: 'unusual',
        motif: 'bondi-summer',
        title: 'Ocean Rock Pools Carved Into Cliffs',
        ukrainianExplanation: 'Уздовж сіднейських пляжів у природних скелях пісковику вирубані десятки безкоштовних морських басейнів просто під відкритим небом, куди запливають справжні океанські хвилі.',
        byLevel: {
          A1: {
            englishFact: 'Along Sydney’s rocky beaches, swimmers enjoy dozens of salt-water pools built right into stone cliffs beside crashing ocean waves!',
            vocab: [
              { word: 'cliff', translationUa: 'скеля' },
              { word: 'salt-water', translationUa: 'солона вода' },
              { word: 'swimmer', translationUa: 'плавець' },
            ],
            discussionQuestion: 'Would you swim in a pool where real ocean waves splash over the edge?',
          },
          A2: {
            englishFact: 'Sydney boasts over 30 famous ocean rock pools carved into sandstone cliffs—like Bondi Icebergs! Ocean waves splash fresh sea water straight into the lanes.',
            vocab: [
              { word: 'carved', translationUa: 'вирубаний / вирізьблений' },
              { word: 'lane', translationUa: 'доріжка (у басейні)' },
              { word: 'splash', translationUa: 'хлюпати' },
            ],
            discussionQuestion: 'Why are cliffside ocean pools both safer and super scenic?',
          },
          B1: {
            englishFact: 'Stretching from Bondi Icebergs to northern beaches, Sydney’s sandstone coast features dozens of historic ocean baths—concrete-walled tidal pools filled daily by fresh Pacific swell.',
            vocab: [
              { word: 'tidal', translationUa: 'припливний' },
              { word: 'bath', translationUa: 'купальня / басейн' },
              { word: 'swell', translationUa: 'океанський прибій' },
            ],
            discussionQuestion: 'Why do so many ocean pools along Sydney’s coast remain free and open all year round?',
          },
          B2: {
            englishFact: 'Carved directly into wave-cut sandstone rock shelves over the past century, Sydney’s iconic ocean pools—such as the Bondi Icebergs Club pool—offer sheltered lap swimming continuously refreshed by foaming Pacific tides.',
            vocab: [
              { word: 'rock shelf', translationUa: 'скельний виступ' },
              { word: 'sheltered', translationUa: 'захищений' },
              { word: 'foaming', translationUa: 'пінистий' },
            ],
            discussionQuestion: 'What makes Sydney’s sandstone rock pools such an enduring piece of democratic public architecture?',
          },
        },
        interaction: {
          type: 'would-you-visit',
          prompt: 'Would you wake up at 6 a.m. in December to swim laps in the cliffside Bondi Icebergs ocean pool as the sun rises?',
          feedbackText: 'Sunrise swimmers watching glowing pink light hit Bondi waves over the pool wall say it’s unforgettable!',
        },
      },
      {
        id: 'syd-f14',
        cityId: 'sydney',
        category: 'food',
        motif: 'aussie-feast',
        title: 'Fresh King Prawns & Cold Seafood Platter',
        ukrainianExplanation: 'Замість важкої гарячої печені на сіднейському різдвяному столі часто панують свіжі охолоджені креветки, устриці, легкі салати й соковиті манго або вишні, які дозрівають у грудні.',
        byLevel: {
          A1: {
            englishFact: 'In Sydney, Christmas dinner is often cool and fresh! Families love eating cold prawns, salads, and sweet summer mangoes!',
            vocab: [
              { word: 'prawn', translationUa: 'креветка' },
              { word: 'salad', translationUa: 'салат' },
              { word: 'mango', translationUa: 'манго' },
            ],
            discussionQuestion: 'Do you prefer warm winter food or fresh cold seafood for dinner?',
          },
          A2: {
            englishFact: 'Sydney fish markets stay packed before Christmas because cold king prawns, oysters, glazed ham, and fresh December cherries are Australian holiday favourites!',
            vocab: [
              { word: 'fish market', translationUa: 'рибний ринок' },
              { word: 'oyster', translationUa: 'устриця' },
              { word: 'cherry', translationUa: 'вишня / черешня' },
            ],
            discussionQuestion: 'Why is chilled seafood so popular when December temperatures reach 30°C?',
          },
          B1: {
            englishFact: 'Every December, the Sydney Fish Market runs marathon trading hours as families line up for fresh tiger prawns, oysters, and cold seafood platters suited to warm summer lunches.',
            vocab: [
              { word: 'platter', translationUa: 'велике блюдо / асорті' },
              { word: 'line up', translationUa: 'стояти в черзі' },
              { word: 'suited to', translationUa: 'пристосований до' },
            ],
            discussionQuestion: 'How much does local climate shape what ends up on a festive family menu?',
          },
          B2: {
            englishFact: 'Rejecting heavy midwinter roasts in scorching weather, many Sydney households centre Christmas lunch around chilled tiger prawns, Sydney rock oysters, seasonal stone fruit, and crisp salads sourced during the Sydney Fish Market’s pre-Christmas seafood rush.',
            vocab: [
              { word: 'scorching', translationUa: 'пекучий' },
              { word: 'stone fruit', translationUa: 'кісточкові фрукти' },
              { word: 'source', translationUa: 'закуповувати' },
            ],
            discussionQuestion: 'Is adapting festive menus to local seasonal harvests better than clinging strictly to imported winter recipes?',
          },
        },
        interaction: {
          type: 'choose-answer',
          prompt: 'Why do thousands of Sydney shoppers visit the Sydney Fish Market just before December 25?',
          options: [
            'To buy fresh prawns and seafood for summer Christmas lunch',
            'To buy frozen ice blocks for indoor snowmen',
            'To buy hot gingerbread houses imported from Japan',
          ],
          correctIndex: 0,
          feedbackText: 'Chilled king prawns and fresh local seafood are stars of Sydney’s sunny Christmas table!',
        },
      },
      {
        id: 'syd-f15',
        cityId: 'sydney',
        category: 'food',
        motif: 'aussie-feast',
        title: 'Pavlova — Crisp Meringue & Summer Fruit',
        ukrainianExplanation: 'Легендарний десерт «Павлова» (хрустка основа з безе, збиті вершки та свіжі літні фрукти: ківі, маракуя, полуниця) є улюбленою різдвяною солодкою зіркою в Австралії (хоча Нова Зеландія теж вважає його своїм).',
        isLegendOrSeasonalNote: 'Both Australia and New Zealand famously celebrate and debate the origin of the Pavlova recipe (named after ballerina Anna Pavlova in the 1920s).',
        byLevel: {
          A1: {
            englishFact: 'Pavlova is a famous sunny dessert! It has sweet white meringue, whipped cream, and fresh berries, kiwi, and passionfruit on top.',
            vocab: [
              { word: 'meringue', translationUa: 'безе / меренга' },
              { word: 'whipped cream', translationUa: 'збиті вершки' },
              { word: 'berries', translationUa: 'ягоди' },
            ],
            discussionQuestion: 'Which fresh fruits would you put on top of a Pavlova?',
          },
          A2: {
            englishFact: 'Named after 1920s ballerina Anna Pavlova, crisp meringue Pavlova topped with cream, strawberries, kiwi, and passionfruit is Sydney’s favourite light summer Christmas dessert!',
            vocab: [
              { word: 'crisp', translationUa: 'хрусткий' },
              { word: 'passionfruit', translationUa: 'маракуя' },
              { word: 'light', translationUa: 'легкий' },
            ],
            discussionQuestion: 'Why does fruity Pavlova taste great after a sunny barbecue lunch?',
          },
          B1: {
            englishFact: 'Crisp on the outside and marshmallow-soft inside, Pavlova—named after touring Russian ballerina Anna Pavlova in the 1920s—crowns countless Australian Christmas tables with whipped cream and summer fruit.',
            vocab: [
              { word: 'marshmallow-soft', translationUa: 'ніжний, як зефір' },
              { word: 'crown', translationUa: 'увінчувати / прикрашати' },
              { word: 'touring', translationUa: 'гастролюючий' },
            ],
            discussionQuestion: 'Why do Australia and New Zealand still share a friendly debate over who invented Pavlova first?',
          },
          B2: {
            englishFact: 'Inspired by acclaimed ballerina Anna Pavlova’s 1920s Australasian tours—and still the focus of good-natured rivalry between Australia and New Zealand—the crisp-shelled, fruit-crowned Pavlova embodies Sydney’s airy summer feast.',
            vocab: [
              { word: 'rivalry', translationUa: 'суперництво' },
              { word: 'embody', translationUa: 'втілювати' },
              { word: 'airy', translationUa: 'повітряний / легкий' },
            ],
            discussionQuestion: 'How do shared culinary legends build playful regional camaraderie between neighbouring countries?',
          },
        },
        interaction: {
          type: 'compare-traditions',
          prompt: 'Compare Christmas desserts: would you serve heavy chocolate cake or airy fruity Pavlova at your family’s celebration?',
          feedbackText: 'Rich spiced puddings shine on snowy nights, whereas crisp whipped-cream Pavlova feels tailor-made for warm summer afternoons!',
        },
      },
    ],
    mysteries: [
      {
        id: 'syd-m1',
        cityId: 'sydney',
        motif: 'harbour-bridge',
        riddleQuestion: 'My tall steel arch connects Sydney’s north and south shores, locals call me "The Coathanger", and hot sunlight can make me rise by 18 cm. What am I?',
        hint: 'Opened in 1932 right across from the Opera House sails!',
        options: ['Sydney Harbour Bridge', 'Eiffel Tower', 'Sugarloaf Cable Car'],
        correctIndex: 0,
        revealExplanation: 'Sydney Harbour Bridge! Opened in 1932, its steel arch expands slightly in warm weather.',
        revealedFactByLevel: {
          A1: 'The Sydney Harbour Bridge opened in 1932 and expands slightly on hot sunny days!',
          A2: 'The Sydney Harbour Bridge ("The Coathanger") moves slightly on hot days thanks to giant steel hinges.',
          B1: 'Sydney Harbour Bridge was engineered in 1932 with pivot hinges so summer heat expansion never cracks the arch.',
          B2: 'Inaugurated in 1932, Sydney Harbour Bridge accommodates up to ~18 cm of thermal steel expansion across massive pivot bearings.',
        },
      },
      {
        id: 'syd-m2',
        cityId: 'sydney',
        motif: 'bondi-summer',
        riddleQuestion: 'Started in Melbourne in 1938 and echoed in Sydney since 1983, thousands sit on warm grass under twilight skies holding candles to sing together. What event is this?',
        hint: 'It swaps winter fireplaces for outdoor parks and picnic blankets!',
        options: ['Carols by Candlelight / Carols in the Domain', 'Arctic Aurora Watch', 'Midnight Sachertorte Bake'],
        correctIndex: 0,
        revealExplanation: 'Carols by Candlelight & Sydney’s Carols in the Domain—beloved outdoor summer charity sing-alongs!',
        revealedFactByLevel: {
          A1: 'Families sit on grass blankets in warm December air to sing Carols by Candlelight!',
          A2: 'Melbourne began Carols by Candlelight in 1938, and Sydney’s Carols in the Domain started in 1983.',
          B1: 'Every December since 1983, Carols in the Domain has gathered Sydney crowds outdoors for live holiday music and charity.',
          B2: 'Rooted in 1938 Melbourne radio history, Sydney’s Carols in the Domain turns summer park twilight into a cherished choral charity tradition.',
        },
      },
      {
        id: 'syd-m3',
        cityId: 'sydney',
        motif: 'aussie-feast',
        riddleQuestion: 'I’m crisp outside, soft like marshmallow inside, named after a 1920s ballerina, and topped with cream, kiwi, and passionfruit at sunny Christmas lunches. What dessert am I?',
        hint: 'Both Australia and New Zealand love claiming me!',
        options: ['Pavlova', 'Sachertorte', 'Bûche de Noël'],
        correctIndex: 0,
        revealExplanation: 'Pavlova! Its light meringue shell and fresh summer berries fit 28°C Australian December weather perfectly.',
        revealedFactByLevel: {
          A1: 'Pavlova is a light meringue dessert covered in cream and fresh summer fruit!',
          A2: 'Australians love serving Pavlova after a sunny Christmas barbecue instead of heavy hot puddings.',
          B1: 'Named for ballerina Anna Pavlova in the 1920s, Pavlova’s fruity meringue makes it Sydney’s favourite summer holiday sweet.',
          B2: 'An emblem of Australasian summer dining, Pavlova pairs crisp baked meringue with whipped cream and seasonal fruit.',
        },
      },
    ],
    speakingConnection: {
      title: 'Sydney Speaking Connection — Sunny Harbour Adventure',
      tasks: [
        'Describe a 28°C Sydney Christmas Day on Bondi Beach or by the Opera House.',
        'Compare a snowy winter holiday with Sydney’s prawns, Pavlova, and outdoor carols.',
        'Plan one unforgettable December 25th itinerary for friends visiting Sydney.',
      ],
      byLevel: {
        A1: 'Tell your partner 3 things you see at Christmas in Sydney (beach, sun, prawns) and whether you like sunny holidays.',
        A2: 'Compare winter Christmas in Europe with summer Christmas in Sydney in 4–5 clear sentences.',
        B1: 'Act as a Sydney tour guide inviting a European traveller to Bondi Beach, Carols in the Domain, and a seafood lunch.',
        B2: 'Debate whether holiday spirit depends more on weather (snow vs sun) or shared traditions like outdoor music and family meals.',
      },
    },
  },

  /* ===================== RIO DE JANEIRO (15 FACTS + 3 MYSTERIES) ===================== */
  {
    cityId: 'rio',
    galleryTitle: 'DID YOU KNOW? — Rio de Janeiro: Tropical Christmas',
    gallerySubtitle: '15 verified landmarks, tropical December secrets, Brazilian holiday dishes & 3 Rio mysteries',
    badgeTitle: 'Carioca Explorer Badge',
    facts: [
      {
        id: 'rio-f1',
        cityId: 'rio',
        category: 'history',
        motif: 'redeemer',
        title: 'Christ the Redeemer on Mount Corcovado',
        ukrainianExplanation: 'Знаменита статуя Христа-Спасителя височіє на 700-метровій горі Корковаду з 1931 року: сама фігура має 30 метрів заввишки (плюс 8-метровий п’єдестал) і вкрита шістьма мільйонами плиточок зі стеатиту.',
        byLevel: {
          A1: {
            englishFact: 'Christ the Redeemer stands high on Mount Corcovado since 1931! Its open arms look out over all of Rio’s beaches and bays.',
            vocab: [
              { word: 'statue', translationUa: 'статуя' },
              { word: 'open arms', translationUa: 'розпростерті руки' },
              { word: 'bay', translationUa: 'затока' },
            ],
            discussionQuestion: 'What would you see first if you looked down from Mount Corcovado?',
          },
          A2: {
            englishFact: 'Opened in October 1931 on 700-metre Mount Corcovado, the 30-metre Art Deco statue Christ the Redeemer sits on an 8-metre pedestal overlooking Rio de Janeiro.',
            vocab: [
              { word: 'pedestal', translationUa: 'п’єдестал' },
              { word: 'overlook', translationUa: 'височіти над / оглядати згори' },
              { word: 'mountain peak', translationUa: 'гірська вершина' },
            ],
            discussionQuestion: 'How do tourists travel up steep Mount Corcovado to see the statue?',
          },
          B1: {
            englishFact: 'Inaugurated on October 12, 1931, Christ the Redeemer was engineered by Heitor da Silva Costa and sculpted by Paul Landowski—rising 38 metres total above forested Mount Corcovado.',
            vocab: [
              { word: 'sculpt', translationUa: 'ліпити / різьбити скульптуру' },
              { word: 'total height', translationUa: 'загальна висота' },
              { word: 'forested', translationUa: 'вкритий лісом' },
            ],
            discussionQuestion: 'Why was placing a monument atop a jungle mountain both an engineering challenge and a triumph?',
          },
          B2: {
            englishFact: 'Completed in 1931 as a feat of reinforced-concrete Art Deco engineering atop Corcovado peak, Christ the Redeemer spans 28 metres fingertip-to-fingertip and anchors Rio’s UNESCO-celebrated mountain-and-sea landscape.',
            vocab: [
              { word: 'reinforced concrete', translationUa: 'залізобетон' },
              { word: 'feat', translationUa: 'подвиг / видатне досягнення' },
              { word: 'span', translationUa: 'охоплювати / розмах' },
            ],
            discussionQuestion: 'What makes Art Deco geometry feel so expressive against natural tropical mountains?',
          },
        },
        interaction: {
          type: 'choose-answer',
          prompt: 'In which year was Christ the Redeemer officially opened on Mount Corcovado?',
          options: ['1931', '1850', '1999'],
          correctIndex: 0,
          feedbackText: '1931! Since October 1931, Christ the Redeemer has overlooked Guanabara Bay and Rio’s mountains.',
        },
      },
      {
        id: 'rio-f2',
        cityId: 'rio',
        category: 'history',
        motif: 'sugarloaf',
        title: 'Sugarloaf Mountain & Its 1912 Cable Car',
        ukrainianExplanation: 'Гранітна вершина Цукрова Голова (Pão de Açúcar) біля входу в затоку Гуанабара отримала першу в Бразилії канатну дорогу «Bondinho» ще у 1912 році — це була третя подібна канатна дорога у світі!',
        byLevel: {
          A1: {
            englishFact: 'Sugarloaf Mountain rises right out of the sea! Since 1912, glass cable cars have carried visitors high up to watch the sunset.',
            vocab: [
              { word: 'cable car', translationUa: 'канатна дорога / вагончик' },
              { word: 'sea', translationUa: 'море' },
              { word: 'sunset', translationUa: 'захід сонця' },
            ],
            discussionQuestion: 'Would you enjoy riding a glass cable car over the ocean?',
          },
          A2: {
            englishFact: 'Famous granite Sugarloaf Mountain ("Pão de Açúcar") has offered aerial views since 1912, when its "Bondinho" cable car opened as Brazil’s very first cableway!',
            vocab: [
              { word: 'granite', translationUa: 'граніт' },
              { word: 'aerial view', translationUa: 'вид з висоти' },
              { word: 'cableway', translationUa: 'канатна дорога' },
            ],
            discussionQuestion: 'Why did visitors back in 1912 find riding a cable car over Rio unbelievable?',
          },
          B1: {
            englishFact: 'Rising 396 metres beside Guanabara Bay, Sugarloaf Mountain launched its iconic Bondinho cable car in 1912—making it Brazil’s first aerial tramway and only the third in the world.',
            vocab: [
              { word: 'tramway', translationUa: 'підвісна дорога' },
              { word: 'granite dome', translationUa: 'гранітний купол' },
              { word: 'launch', translationUa: 'відкривати / запускати' },
            ],
            discussionQuestion: 'How do two-stage cable cars turn a sheer rock peak into an accessible city viewpoint?',
          },
          B2: {
            englishFact: 'Standing guard at the mouth of Guanabara Bay, the 396-metre granite monolith of Pão de Açúcar debuted its Bondinho aerial cableway in 1912—transforming sheer coastal geology into one of South America’s earliest panoramic sky rides.',
            vocab: [
              { word: 'monolith', translationUa: 'моноліт' },
              { word: 'sheer', translationUa: 'стрімкий / прямовисний' },
              { word: 'panoramic', translationUa: 'панорамний' },
            ],
            discussionQuestion: 'Why do early 20th-century engineering feats still define the emotional skyline of Rio today?',
          },
        },
        interaction: {
          type: 'true-false',
          prompt: 'True or False? Sugarloaf Mountain’s cable car opened in 1912 as Brazil’s very first aerial cableway.',
          options: ['True', 'False'],
          correctIndex: 0,
          feedbackText: 'True! Opened in 1912, the Bondinho was Brazil’s first cable car and the third built anywhere in the world.',
        },
      },
      {
        id: 'rio-f3',
        cityId: 'rio',
        category: 'history',
        motif: 'sugarloaf',
        title: 'Copacabana’s Famous Black-and-White Waves',
        ukrainianExplanation: 'Знаменитий 4-кілометровий променад пляжу Копакабана викладений чорно-білою португальською мозаїкою у формі морських хвиль за дизайном ландшафтного архітектора Роберту Бурле Маркса.',
        byLevel: {
          A1: {
            englishFact: 'Copacabana Beach stretches for 4 kilometres! Its famous sidewalk has black-and-white stones arranged like curling ocean waves!',
            vocab: [
              { word: 'sidewalk', translationUa: 'тротуар / набережна' },
              { word: 'stone', translationUa: 'камінь' },
              { word: 'pattern', translationUa: 'візерунок' },
            ],
            discussionQuestion: 'Look down at a mosaic wave sidewalk—does it make you smile?',
          },
          A2: {
            englishFact: 'Every postcard of Copacabana Beach shows its curvy 4 km promenade of black-and-white Portuguese cobblestones, redesigned in flowing wave shapes by artist Roberto Burle Marx.',
            vocab: [
              { word: 'cobblestone', translationUa: 'бруківка' },
              { word: 'flowing', translationUa: 'плавний' },
              { word: 'postcard', translationUa: 'листівка' },
            ],
            discussionQuestion: 'Why is black-and-white wave paving such an iconic symbol of Rio?',
          },
          B1: {
            englishFact: 'Adapted from traditional Portuguese limestone-and-basalt paving, Copacabana’s sweeping four-kilometre promenade was reimagined in bold modern ocean waves by landscape designer Roberto Burle Marx in 1970.',
            vocab: [
              { word: 'limestone', translationUa: 'вапняк' },
              { word: 'basalt', translationUa: 'базальт' },
              { word: 'reimagined', translationUa: 'переосмислений' },
            ],
            discussionQuestion: 'How can simple sidewalk patterns turn an ordinary walk by the beach into public art?',
          },
          B2: {
            englishFact: 'Laid with hand-cut black basalt and white limestone tesserae in the Portuguese "calçada" tradition, Copacabana’s four-kilometre promenade gained its monumental undulating geometry under Brazilian modernist Roberto Burle Marx in 1970.',
            vocab: [
              { word: 'tesserae', translationUa: 'мозаїчні камінці' },
              { word: 'undulating', translationUa: 'хвилеподібний' },
              { word: 'monumental', translationUa: 'монументальний' },
            ],
            discussionQuestion: 'Why does tactile street craft remain more memorable than smooth poured concrete?',
          },
        },
        interaction: {
          type: 'guess-city',
          prompt: 'Which city’s 4 km beach promenade is world-famous for black-and-white mosaic ocean waves?',
          options: ['Rio de Janeiro', 'Vienna', 'Lapland'],
          correctIndex: 0,
          feedbackText: 'Rio de Janeiro! Copacabana’s iconic black-and-white Portuguese pavement ripples along the Atlantic shore.',
        },
      },
      {
        id: 'rio-f4',
        cityId: 'rio',
        category: 'history',
        motif: 'redeemer',
        title: 'Selarón Steps — 215 Tiles-Covered Stairs',
        ukrainianExplanation: 'Сходи Селарона між районами Лапа і Санта-Тереза — це 215 барвистих сходинок, які чилійський митець Хорхе Селарон роками вручну прикрашав тисячами керамічних плиток з усього світу.',
        byLevel: {
          A1: {
            englishFact: 'The Selarón Steps have 215 bright stairs covered in colourful tiles from many countries! One artist decorated them by hand.',
            vocab: [
              { word: 'stairs', translationUa: 'сходи' },
              { word: 'bright', translationUa: 'яскравий' },
              { word: 'by hand', translationUa: 'вручну' },
            ],
            discussionQuestion: 'Which colours would you choose if you painted outdoor city stairs?',
          },
          A2: {
            englishFact: 'From 1990 onward, Chilean-born artist Jorge Selarón covered 215 steep Rio steps in over 2,000 ceramic tiles donated by travellers from over 60 countries!',
            vocab: [
              { word: 'donated', translationUa: 'подарований / переданий' },
              { word: 'steep', translationUa: 'крутий / стрімкий' },
              { word: 'artist', translationUa: 'митець' },
            ],
            discussionQuestion: 'If you visited Rio, which tile from Ukraine would you bring to add?',
          },
          B1: {
            englishFact: 'Linking historic Lapa and hillside Santa Teresa, the Escadaria Selarón transformed 215 worn concrete steps into a living mosaic tribute created by Jorge Selarón between 1990 and 2013.',
            vocab: [
              { word: 'hillside', translationUa: 'розташований на схилі пагорба' },
              { word: 'tribute', translationUa: 'данина пошани / присвята' },
              { word: 'worn', translationUa: 'стертий' },
            ],
            discussionQuestion: 'How can one dedicated artist turn an everyday street staircase into a global landmark?',
          },
          B2: {
            englishFact: 'Begun in 1990 as a personal tribute to Brazil, Jorge Selarón’s Escadaria Selarón clad 215 hillside steps in over two thousand eclectic ceramic fragments sent from dozens of nations—celebrated as a vibrant outdoor folk-art mosaic.',
            vocab: [
              { word: 'eclectic', translationUa: 'еклектичний / різнобарвний' },
              { word: 'clad', translationUa: 'облицьований' },
              { word: 'fragment', translationUa: 'фрагмент / уламок' },
            ],
            discussionQuestion: 'What makes collaborative community street art feel alive in a way museum galleries rarely match?',
          },
        },
        interaction: {
          type: 'what-surprised',
          prompt: 'Which part of the Selarón Steps amazes you more: 215 tiled steps done by hand, or tiles mailed from over 60 countries?',
          feedbackText: 'Seeing tiny ceramic pieces from dozens of countries woven into one colourful staircase celebrates global friendship!',
        },
      },
      {
        id: 'rio-f5',
        cityId: 'rio',
        category: 'history',
        motif: 'lagoa-tree',
        title: 'Rodrigo de Freitas Lagoon in the Heart of Rio',
        ukrainianExplanation: 'Лагуна Родрігу-ді-Фрейтас у південній частині Ріо оточена пальмами, біговими доріжками та горами — саме тут у святкові сезони влаштовують знамениту плавучу ялинку.',
        byLevel: {
          A1: {
            englishFact: 'In southern Rio sits a huge lake called the Lagoa! People ride bikes around it while mountains rise up behind palm trees.',
            vocab: [
              { word: 'lagoon / lake', translationUa: 'лагуна / озеро' },
              { word: 'bike', translationUa: 'велосипед' },
              { word: 'palm tree', translationUa: 'пальма' },
            ],
            discussionQuestion: 'Would you like cycling beside palm trees near calm lagoon water?',
          },
          A2: {
            englishFact: 'Rodrigo de Freitas Lagoon ("A Lagoa") is a scenic saltwater lake behind Ipanema and Leblon. Locals jog, paddle pedal-boats, and watch Christmas lights reflect on the water.',
            vocab: [
              { word: 'scenic', translationUa: 'мальовничий' },
              { word: 'reflect', translationUa: 'віддзеркалювати' },
              { word: 'pedal-boat', translationUa: 'катамаран' },
            ],
            discussionQuestion: 'Why do waterside parks make crowded big cities feel peaceful?',
          },
          B1: {
            englishFact: 'Ringed by a 7.5 km cycling path beneath the green slopes of Corcovado, Rodrigo de Freitas Lagoon connects directly to the Atlantic via a narrow canal and serves as a recreational hub for Rio residents.',
            vocab: [
              { word: 'ringed by', translationUa: 'оточений' },
              { word: 'slope', translationUa: 'схил' },
              { word: 'canal', translationUa: 'канал' },
            ],
            discussionQuestion: 'What outdoor activities would you try around a 7.5 km lagoon path?',
          },
          B2: {
            englishFact: 'Nestled inland behind Ipanema’s beachfront towers, Rodrigo de Freitas Lagoon forms a brackish basin encircled by a 7.5-kilometre parkway—framing dramatic views straight up toward Mount Corcovado and Christ the Redeemer.',
            vocab: [
              { word: 'brackish', translationUa: 'слабосолоний' },
              { word: 'basin', translationUa: 'басейн / водойма' },
              { word: 'parkway', translationUa: 'паркова алея' },
            ],
            discussionQuestion: 'How does combining mountains, ocean beaches, and an inland lagoon give Rio unique geography?',
          },
        },
        interaction: {
          type: 'would-you-visit',
          prompt: 'Would you rent a pedal-boat on Rodrigo de Freitas Lagoon or cycle all 7.5 km around its palm-lined shore?',
          feedbackText: 'Cycling the flat 7.5 km loop with Mount Corcovado looming overhead gives unbeatable Rio views!',
        },
      },
      {
        id: 'rio-f6',
        cityId: 'rio',
        category: 'christmas',
        motif: 'lagoa-tree',
        title: 'The Famous Floating Christmas Tree on Lagoa',
        ukrainianExplanation: 'Знаменита плавуча ялинка Ріо на лагуні Родрігу-ді-Фрейтас уперше засяяла в 1996 році (48 м), а в пікові роки сягала рекордної висоти 85 метрів — проте в окремі роки її конструкція або висота змінюються чи не встановлюються.',
        isLegendOrSeasonalNote: 'Initiated in 1996 (peaking at a Guinness record 85 m in height), the floating tree varies in size across seasons and is not erected every single year.',
        byLevel: {
          A1: {
            englishFact: 'Rio is famous for a giant floating Christmas tree built on water in the lagoon! In its biggest years, it reached 85 metres tall!',
            vocab: [
              { word: 'floating', translationUa: 'плавучий' },
              { word: 'metre', translationUa: 'метр' },
              { word: 'giant', translationUa: 'гігантський' },
            ],
            discussionQuestion: 'How do you think workers build a huge glowing tree on floating platforms?',
          },
          A2: {
            englishFact: 'First lit in 1996 on Rodrigo de Freitas Lagoon, Rio’s floating metal Christmas tree reached an 85-metre world record height in its largest years—though sizes and editions change depending on the year.',
            vocab: [
              { word: 'world record', translationUa: 'світовий рекорд' },
              { word: 'edition', translationUa: 'видання / версія сезону' },
              { word: 'float', translationUa: 'триматися на воді' },
            ],
            discussionQuestion: 'Why does a giant tree floating on calm dark water look even brighter?',
          },
          B1: {
            englishFact: 'Launched in 1996 at 48 metres tall, the Lagoa Floating Christmas Tree grew over time to a Guinness World Record 85 metres mounted on steel floats—though in recent years its height varies or the display takes breaks.',
            vocab: [
              { word: 'steel float', translationUa: 'сталевий понтон' },
              { word: 'mount', translationUa: 'встановлювати / кріпити' },
              { word: 'vary', translationUa: 'змінюватися / варіюватися' },
            ],
            discussionQuestion: 'Why might huge sponsored public light sculptures change or pause between different years?',
          },
          B2: {
            englishFact: 'Debuting in 1996 at 48 metres and ultimately earning a Guinness World Record at 85 metres, Rio’s iconic Lagoa Floating Christmas Tree illuminates steel barges across the lagoon in seasons when sponsors mount the towering spectacle.',
            vocab: [
              { word: 'barge', translationUa: 'баржа / понтон' },
              { word: 'illuminate', translationUa: 'освітлювати' },
              { word: 'ultimately', translationUa: 'зрештою' },
            ],
            discussionQuestion: 'How do landmark floating installations balance dazzling tourism appeal with high engineering costs?',
          },
        },
        interaction: {
          type: 'complete-info',
          prompt: 'Complete the record: Rio’s floating Lagoa Christmas tree began in 1996 and reached a peak Guinness height of ____ metres.',
          options: ['85 metres', '12 metres', '300 metres'],
          correctIndex: 0,
          feedbackText: '85 metres! Mounted on massive floating pontoons, it shone across Rodrigo de Freitas Lagoon in its record editions.',
        },
      },
      {
        id: 'rio-f7',
        cityId: 'rio',
        category: 'christmas',
        motif: 'sugarloaf',
        title: 'Tropical December: Palm Trees & 32°C Breeze',
        ukrainianExplanation: 'Грудень у Ріо-де-Жанейро — це розпал тропічного літа зі спекою часто 28–35 °C. Різдвяні гірлянди обвивають живі пальми вздовж пляжів, а люди святкують у легкому літньому одязі.',
        byLevel: {
          A1: {
            englishFact: 'Christmas in Rio happens in hot tropical summer! People wrap bright fairy lights right around tall green palm trees by the sea!',
            vocab: [
              { word: 'tropical', translationUa: 'тропічний' },
              { word: 'wrap', translationUa: 'обвивати / загортати' },
              { word: 'fairy lights', translationUa: 'святкові гірлянди' },
            ],
            discussionQuestion: 'Would you decorate a real palm tree with Christmas lights?',
          },
          A2: {
            englishFact: 'In December, Rio experiences warm summer days often between 28°C and 35°C. Beachfront avenues sparkle with lights wrapped around real palm trunks instead of frozen pine trees!',
            vocab: [
              { word: 'trunk', translationUa: 'стовбур дерева' },
              { word: 'beachfront', translationUa: 'прибережний' },
              { word: 'experience', translationUa: 'відчувати / переживати' },
            ],
            discussionQuestion: 'What feels strangest when you picture warm palm trees glowing at Christmas?',
          },
          B1: {
            englishFact: 'Because December brings vibrant Southern Hemisphere summer to Rio, afternoon sea breezes cool beachgoers down before dusk lights illuminate palm-lined boulevards and bustling open-air plazas.',
            vocab: [
              { word: 'beachgoer', translationUa: 'відвідувач пляжу' },
              { word: 'dusk', translationUa: 'сутінки' },
              { word: 'bustling', translationUa: 'жвавий / гамірний' },
            ],
            discussionQuestion: 'How do bright outdoor lights change how people use streets during warm summer nights?',
          },
          B2: {
            englishFact: 'With December daytime temperatures routinely climbing past 30°C along Rio’s coast, local holiday aesthetics weave illuminated evergreens into natural Atlantic palm avenues—merging classic European symbolism with vibrant tropical energy.',
            vocab: [
              { word: 'aesthetics', translationUa: 'естетика' },
              { word: 'routinely', translationUa: 'зазвичай / регулярно' },
              { word: 'merge', translationUa: 'поєднувати' },
            ],
            discussionQuestion: 'Why do coastal tropical cities enthusiastically adopt winter motifs even in soaring heat?',
          },
        },
        interaction: {
          type: 'compare-traditions',
          prompt: 'Compare winter decorations in Ukraine and Rio: snow-dusted spruces vs glowing palm trees at 30°C—what stands out most?',
          feedbackText: 'Seeing green palm fronds glittering in warm ocean wind shows how every city makes the holiday its own!',
        },
      },
      {
        id: 'rio-f8',
        cityId: 'rio',
        category: 'christmas',
        motif: 'brazil-feast',
        title: 'Ceia de Natal & Midnight Embraces',
        ukrainianExplanation: 'Головна святкова вечеря — «Ceia de Natal» — у Бразилії зазвичай починається пізно ввечері 24 грудня: рівно опівночі родичі й друзі обіймаються, обмінюються подарунками й грають в «Amigo Secreto» (Таємний Санта).',
        byLevel: {
          A1: {
            englishFact: 'On December 24, Brazilian families stay up late for a joyful dinner called Ceia de Natal, hug at midnight, and open gifts!',
            vocab: [
              { word: 'midnight', translationUa: 'опівночі' },
              { word: 'hug', translationUa: 'обійматися' },
              { word: 'stay up late', translationUa: 'не лягати спати допізна' },
            ],
            discussionQuestion: 'Can you stay awake until midnight on Christmas Eve for family gifts?',
          },
          A2: {
            englishFact: 'In Rio, the big Christmas feast ("Ceia de Natal") happens late on December 24! Families share hugs at midnight and play "Amigo Secreto" (Secret Santa) gift games together.',
            vocab: [
              { word: 'feast', translationUa: 'святковий бенкет' },
              { word: 'gift game', translationUa: 'гра з подарунками' },
              { word: 'share', translationUa: 'ділитися' },
            ],
            discussionQuestion: 'Have you ever played Secret Santa with classmates or friends?',
          },
          B1: {
            englishFact: 'Rather than waiting until Christmas morning, most Brazilian households celebrate intensely on Christmas Eve—gathering for the late Ceia de Natal dinner, exchanging midnight wishes, and unwrapping Amigo Secreto presents.',
            vocab: [
              { word: 'household', translationUa: 'родина / домогосподарство' },
              { word: 'unwrap', translationUa: 'розгортати' },
              { word: 'intensely', translationUa: 'насичено / жваво' },
            ],
            discussionQuestion: 'What makes midnight hugs and late evening dinners feel extra festive for older teens and families?',
          },
          B2: {
            englishFact: 'Centred on the evening of December 24, Rio’s festive rhythm peaks at midnight with the lavish Ceia de Natal supper, heartfelt embraces across generations, and lively "Amigo Secreto" gift exchanges before relaxing on the beach on December 25.',
            vocab: [
              { word: 'lavish', translationUa: 'розкішний / щедрий' },
              { word: 'heartfelt', translationUa: 'щирий / сердечний' },
              { word: 'embrace', translationUa: 'обійми' },
            ],
            discussionQuestion: 'Why do many Latin American and European traditions centre peak gift-giving on Christmas Eve rather than morning?',
          },
        },
        interaction: {
          type: 'tell-partner',
          prompt: 'Tell your partner: what is the best funny clue you would give someone during an "Amigo Secreto" gift exchange?',
          feedbackText: 'Dropping playful hints before handing over an Amigo Secreto gift makes midnight celebrations full of laughter!',
        },
      },
      {
        id: 'rio-f9',
        cityId: 'rio',
        category: 'christmas',
        motif: 'sugarloaf',
        title: 'Papai Noel Arrives in Tropical Style',
        ukrainianExplanation: 'Бразильського Санту звуть «Papai Noel» (Папай Ноел). Попри спеку, в торгових центрах він зазвичай у традиційному червоному костюмі, хоча на пляжних шоу чи парадах може прибувати гелікоптером або човном!',
        isLegendOrSeasonalNote: 'Arrival shows (helicopters, boats, beach parades) are playful seasonal mall and community events.',
        byLevel: {
          A1: {
            englishFact: 'In Brazil, Santa is called "Papai Noel"! Because there is no snow, he sometimes arrives at shows in a boat or helicopter!',
            vocab: [
              { word: 'helicopter', translationUa: 'гелікоптер' },
              { word: 'boat', translationUa: 'човен' },
              { word: 'arrive', translationUa: 'прибувати' },
            ],
            discussionQuestion: 'How should Papai Noel travel if sleighs cannot slide on hot sand?',
          },
          A2: {
            englishFact: 'Brazilian Santa is known as Papai Noel. Inside air-conditioned malls he wears his red velvet suit, while coastal events sometimes feature him arriving by boat or helicopter!',
            vocab: [
              { word: 'air-conditioned', translationUa: 'з кондиціонером' },
              { word: 'velvet', translationUa: 'оксамит' },
              { word: 'coastal', translationUa: 'прибережний' },
            ],
            discussionQuestion: 'Why does Papai Noel definitely appreciate strong air conditioning in Rio malls?',
          },
          B1: {
            englishFact: 'Known fondly across Brazil as Papai Noel, Santa trades snowbound chimneys for modern tropical entrances—appearing at shopping festivals by helicopter or boat while greeting kids inside cooled plazas.',
            vocab: [
              { word: 'snowbound', translationUa: 'засипаний снігом' },
              { word: 'chimney', translationUa: 'димар' },
              { word: 'entrance', translationUa: 'поява / вихід' },
            ],
            discussionQuestion: 'What creative entrance would you design for Papai Noel on Copacabana Beach?',
          },
          B2: {
            englishFact: 'Affectionately called Papai Noel, Brazil’s gift-bringer adapts effortlessly to coastal summer: greeting families in chilled indoor malls—or making headline-grabbing seasonal appearances via helicopter and speedboat near Rio’s beaches.',
            vocab: [
              { word: 'effortlessly', translationUa: 'невимушено / легко' },
              { word: 'headline-grabbing', translationUa: 'ефектний / що привертає увагу' },
              { word: 'speedboat', translationUa: 'швидкісний катер' },
            ],
            discussionQuestion: 'How do theatrical modern entrances keep childhood wonder alive when folklore climates don’t match local weather?',
          },
        },
        interaction: {
          type: 'what-would-you-do',
          prompt: 'If you spotted Papai Noel landing near Copacabana on a rescue boat, what question would you ask him first?',
          feedbackText: 'Asking Papai Noel how his red coat handles 32°C sunshine is sure to make him laugh!',
        },
      },
      {
        id: 'rio-f10',
        cityId: 'rio',
        category: 'christmas',
        motif: 'lagoa-tree',
        title: 'Nativity Scenes & Festive Samba Rhythms',
        ukrainianExplanation: 'Святковий грудень у Ріо поєднує традиційні різдвяні вертепи («presépios»), вогники в парках і живі ритми самби та боса-нови, які плавно готують місто до великого білого Нового року (Réveillon) на Копакабані.',
        byLevel: {
          A1: {
            englishFact: 'Families in Rio build small Christmas nativity scenes called "presépios" and fill warm evenings with happy Brazilian guitar music!',
            vocab: [
              { word: 'nativity scene', translationUa: 'різдвяний вертеп / шопка' },
              { word: 'guitar', translationUa: 'гітара' },
              { word: 'warm evening', translationUa: 'теплий вечір' },
            ],
            discussionQuestion: 'Do people play joyful holiday music in your home in December?',
          },
          A2: {
            englishFact: 'Brazilian homes display handmade "presépios" (nativity scenes), and warm Rio nights mix traditional carols with samba and acoustic music—building up toward Copacabana’s white-dressed New Year’s Eve!',
            vocab: [
              { word: 'handmade', translationUa: 'зроблений власноруч' },
              { word: 'mix', translationUa: 'поєднувати' },
              { word: 'dress in white', translationUa: 'одягатися в біле' },
            ],
            discussionQuestion: 'Why do millions wear white clothes on Copacabana Beach for New Year’s Eve?',
          },
          B1: {
            englishFact: 'Rio’s festive season blends heartfelt Portuguese-rooted "presépio" nativity displays and church music with breezy samba percussion—before culminating one week later in Copacabana’s vast white-clad Réveillon peace celebration.',
            vocab: [
              { word: 'percussion', translationUa: 'ударні інструменти' },
              { word: 'culminate', translationUa: 'досягати кульмінації' },
              { word: 'peace', translationUa: 'мир' },
            ],
            discussionQuestion: 'How do traditional quiet symbols like presépios live happily alongside lively street music in Rio?',
          },
          B2: {
            englishFact: 'December in Rio bridges two vibrant cultural currents: reflective "presépio" nativity craftsmanship rooted in centuries of Brazilian heritage and buoyant acoustic samba gatherings that swell toward New Year’s Réveillon along Copacabana.',
            vocab: [
              { word: 'craftsmanship', translationUa: 'майстерність' },
              { word: 'buoyant', translationUa: 'життєрадісний / піднесений' },
              { word: 'swell', translationUa: 'наростати / ширитися' },
            ],
            discussionQuestion: 'In what ways does music uniquely carry the emotional transition from family Christmas into New Year celebrations?',
          },
        },
        interaction: {
          type: 'true-false',
          prompt: 'True or False? In Brazil, traditional Christmas nativity scenes are known as "presépios".',
          options: ['True', 'False'],
          correctIndex: 0,
          feedbackText: 'True! Crafting and displaying a family presépio remains a cherished Brazilian Christmas tradition.',
        },
      },
      {
        id: 'rio-f11',
        cityId: 'rio',
        category: 'unusual',
        motif: 'redeemer',
        title: 'Six Million Soapstone Tiles & Lightning Rods',
        ukrainianExplanation: 'Поверхня Христа-Спасителя вкрита близько 6 мільйонами трикутничків зі стеатиту (мильного каменю), який не боїться дощу, а на голові й руках статуї встановлено громовідводи проти тропічних гроз.',
        byLevel: {
          A1: {
            englishFact: 'Wait—Christ the Redeemer wears six million small soapstone tiles AND lightning rods on its head and arms to stay safe in storms!',
            vocab: [
              { word: 'lightning rod', translationUa: 'громовідвід' },
              { word: 'storm', translationUa: 'гроза / буря' },
              { word: 'triangle', translationUa: 'трикутник' },
            ],
            discussionQuestion: 'Did you know tall mountaintop statues need lightning protection?',
          },
          A2: {
            englishFact: 'Builders covered Christ the Redeemer in roughly six million small grey soapstone triangles because soapstone resists rain. They also placed lightning rods along its head and arms!',
            vocab: [
              { word: 'soapstone', translationUa: 'мильний камінь (стеатит)' },
              { word: 'resist', translationUa: 'протистояти / витримувати' },
              { word: 'protect', translationUa: 'захищати' },
            ],
            discussionQuestion: 'Why did engineers pick soft-feeling soapstone instead of shiny metal?',
          },
          B1: {
            englishFact: 'Sitting exposed atop a 700-metre peak, Christ the Redeemer gets struck by tropical lightning regularly—so lightning arresters run across its crown and arms, while six million soapstone tiles shield the concrete from heat and rain.',
            vocab: [
              { word: 'exposed', translationUa: 'відкритий (вітрам і грозам)' },
              { word: 'strike / struck', translationUa: 'вдаряти (про блискавку)' },
              { word: 'shield', translationUa: 'захищати / екранувати' },
            ],
            discussionQuestion: 'How do hidden modern safety features keep 90-year-old monuments standing through fierce storms?',
          },
          B2: {
            englishFact: 'Perched on an exposed granite summit, Christ the Redeemer absorbs frequent summer electrical storms via discreet lightning conductors along its brow and outstretched fingers, while six million mosaic soapstone triangles repel weathering.',
            vocab: [
              { word: 'perched', translationUa: 'розташований на високій вершині' },
              { word: 'discreet', translationUa: 'непомітний / стриманий' },
              { word: 'weathering', translationUa: 'вивітрювання / руйнування погодою' },
            ],
            discussionQuestion: 'Why was choosing durable mosaic stone critical for preserving a huge concrete monument in humid air?',
          },
        },
        interaction: {
          type: 'fact-or-myth',
          prompt: 'Fact or Myth? Christ the Redeemer wears roughly 6 million soapstone tiles AND hidden lightning rods on its head and arms!',
          options: ['100% Real Fact!', 'Just a Myth!'],
          correctIndex: 0,
          feedbackText: '100% Real Fact! Both the 6 million soapstone mosaic tiles and lightning rods protect the 1931 statue from fierce mountaintop weather.',
        },
      },
      {
        id: 'rio-f12',
        cityId: 'rio',
        category: 'unusual',
        motif: 'redeemer',
        title: 'A Giant Urban Rainforest Replanted by Hand!',
        ukrainianExplanation: 'Ліс Тіжука (Tijuca Forest), що простягається прямо всередині Ріо-де-Жанейро, був майже вирубаний у XIX столітті для кавових плантацій, а в 1860-х роках його заново висадили вручну, щоб урятувати прісну воду міста!',
        byLevel: {
          A1: {
            englishFact: 'Rio has a huge green rainforest inside the city! Even wilder: people planted over 100,000 trees by hand back in the 1860s to bring the forest back!',
            vocab: [
              { word: 'rainforest', translationUa: 'тропічний ліс' },
              { word: 'plant', translationUa: 'саджати' },
              { word: 'wild', translationUa: 'дивовижний / дикий' },
            ],
            discussionQuestion: 'Have you ever planted a tree with your class or family?',
          },
          A2: {
            englishFact: 'Tijuca National Park inside Rio is one of the world’s largest urban rainforests—and it was hand-replanted in the 1860s! Rebuilding the forest saved Rio’s clean mountain water supply.',
            vocab: [
              { word: 'replanted', translationUa: 'висаджений заново' },
              { word: 'water supply', translationUa: 'водопостачання' },
              { word: 'urban', translationUa: 'міський' },
            ],
            discussionQuestion: 'Isn’t it inspiring that humans actually restored a whole city jungle 160 years ago?',
          },
          B1: {
            englishFact: 'Surrounding Mount Corcovado, Rio’s sprawling Tijuca Forest had been cleared for coffee farms by 1860—until Emperor Pedro II ordered an ambitious hand-replanting project of over 100,000 native trees to protect city springs.',
            vocab: [
              { word: 'sprawling', translationUa: 'розлогий' },
              { word: 'native', translationUa: 'місцевий / природний для краю' },
              { word: 'spring', translationUa: 'джерело (води)' },
            ],
            discussionQuestion: 'What does Tijuca’s 1860s recovery teach modern cities fighting deforestation today?',
          },
          B2: {
            englishFact: 'Often mistaken for untouched primeval jungle, Rio’s Tijuca National Park owes much of its canopy to a pioneering 1861 reforestation programme under Manuel Gomes Archer, who oversaw the planting of over 100,000 native trees to rescue urban water catchment.',
            vocab: [
              { word: 'primeval', translationUa: 'первісний' },
              { word: 'reforestation', translationUa: 'відновлення лісів' },
              { word: 'water catchment', translationUa: 'водозбірний басейн' },
            ],
            discussionQuestion: 'Why does the 1861 Tijuca restoration remain one of environmental history’s greatest early urban success stories?',
          },
        },
        interaction: {
          type: 'choose-answer',
          prompt: 'Why were over 100,000 trees planted by hand to restore Rio’s Tijuca Forest in the 1860s?',
          options: [
            'To protect the city’s fresh mountain water supply',
            'To hide the Sugarloaf Mountain cable car',
            'To grow northern European pine trees for snow',
          ],
          correctIndex: 0,
          feedbackText: 'To protect Rio’s fresh water springs! That 1860s replanting created one of Earth’s greatest urban rainforests.',
        },
      },
      {
        id: 'rio-f13',
        cityId: 'rio',
        category: 'unusual',
        motif: 'sugarloaf',
        title: 'Fake Cotton Snow Outside in 33°C Sunshine!',
        ukrainianExplanation: 'У ріо-де-жанейрівських торгових центрах і вітринах у грудні часто виставляють штучні снігові замети з вати, сани та ялинки — хоча за дверима люди йдуть на пляж у шльопанцях під +33 °C!',
        byLevel: {
          A1: {
            englishFact: 'Funny contrast! Inside Rio shops you see fake white snow and Santa hats, while outside people walk to the beach in flip-flops at 33°C!',
            vocab: [
              { word: 'fake snow', translationUa: 'штучний сніг' },
              { word: 'flip-flops', translationUa: 'в’єтнамки / шльопанці' },
              { word: 'outside', translationUa: 'надворі' },
            ],
            discussionQuestion: 'Would seeing fake winter snow on a hot beach day make you giggle?',
          },
          A2: {
            englishFact: 'Walk down a sunny Rio street in December and you’ll spot fake cotton snow and winter pine trees inside store windows right beside surfers wearing flip-flops in 33°C heat!',
            vocab: [
              { word: 'cotton', translationUa: 'вата / бавовна' },
              { word: 'contrast', translationUa: 'контраст' },
              { word: 'shop window', translationUa: 'вітрина магазину' },
            ],
            discussionQuestion: 'Should warm countries invent sunny beach ornaments instead of fake winter snow?',
          },
          B1: {
            englishFact: 'One of Rio’s quirkiest December sights is pure climate contrast: air-conditioned shops brimming with artificial frost and European pine trees while shoppers stroll straight past in swimsuits and sandals.',
            vocab: [
              { word: 'quirky', translationUa: 'дивакуватий / незвичний' },
              { word: 'artificial', translationUa: 'штучний' },
              { word: 'brimming with', translationUa: 'переповнений чимось' },
            ],
            discussionQuestion: 'Why do global winter holiday aesthetics remain popular even where frost never falls?',
          },
          B2: {
            englishFact: 'Stepping off Copacabana’s scorching asphalt into a Rio shopping centre produces surreal seasonal whiplash: fluffy synthetic snowdrifts and northern sleigh motifs stand yards away from palm fronds shimmering in 33°C Atlantic humidity.',
            vocab: [
              { word: 'surreal', translationUa: 'сюрреалістичний' },
              { word: 'synthetic', translationUa: 'синтетичний' },
              { word: 'humidity', translationUa: 'вологість' },
            ],
            discussionQuestion: 'Is borrowing frosty Northern iconography charming nostalgia or playful cultural surrealism?',
          },
        },
        interaction: {
          type: 'what-would-you-do',
          prompt: 'If you stepped out of a 33°C Rio beach into a mall full of fake snow and sleds, would you take a funny photo or buy a cold coconut juice?',
          feedbackText: 'Holding an ice-cold green coconut ("água de coco") next to fake winter cotton snow makes a classic Rio snapshot!',
        },
      },
      {
        id: 'rio-f14',
        cityId: 'rio',
        category: 'food',
        motif: 'brazil-feast',
        title: 'Rabanada — Crispy Cinnamon Christmas Toast',
        ukrainianExplanation: 'Головний солодкий символ бразильської різдвяної вечері — «Rabanada»: товсті скибки хліба, вимочені в молоці зі згущеним молоком і яйцем, обсмажені до золотистої скоринки та обсипані цукром із корицею.',
        byLevel: {
          A1: {
            englishFact: 'Rabanada is Rio’s favourite Christmas sweet! Thick bread slices are dipped in sweet milk, fried golden, and rolled in cinnamon sugar!',
            vocab: [
              { word: 'bread slice', translationUa: 'скибка хліба' },
              { word: 'fried', translationUa: 'смажений' },
              { word: 'cinnamon', translationUa: 'кориця' },
            ],
            discussionQuestion: 'Do you love sweet fried toast covered in cinnamon sugar?',
          },
          A2: {
            englishFact: 'No Christmas Eve table in Rio feels complete without Rabanada! Similar to sweet French toast, thick bread soaked in milk and condensed milk is fried golden and coated in cinnamon sugar.',
            vocab: [
              { word: 'condensed milk', translationUa: 'згущене молоко' },
              { word: 'soak', translationUa: 'вимочувати' },
              { word: 'coated', translationUa: 'обсипаний / вкритий' },
            ],
            discussionQuestion: 'What makes condensed milk and cinnamon such a delicious holiday combination?',
          },
          B1: {
            englishFact: 'Brought originally through Portuguese baking traditions, crispy-and-custardy Rabanada stars at virtually every Rio Ceia de Natal—dipped in sweetened condensed milk, fried crisp, and dusted in fragrant cinnamon.',
            vocab: [
              { word: 'custardy', translationUa: 'ніжний, наче заварний крем' },
              { word: 'dust with', translationUa: 'присипати' },
              { word: 'fragrant', translationUa: 'ароматний' },
            ],
            discussionQuestion: 'How does turning simple bread into Rabanada create an irresistible shared holiday dessert?',
          },
          B2: {
            englishFact: 'Rooted in Portuguese "rabanadas" yet enriched with Brazil’s love of sweetened condensed milk, golden cinnamon-crusted Rabanada remains the quintessential dessert of Rio’s Christmas Eve supper.',
            vocab: [
              { word: 'enrich', translationUa: 'збагачувати' },
              { word: 'quintessential', translationUa: 'найхарактерніший / еталонний' },
              { word: 'crusted', translationUa: 'з хрусткою скоринкою' },
            ],
            discussionQuestion: 'Why do humble bread-based sweets persist across centuries as beloved holiday rituals?',
          },
        },
        interaction: {
          type: 'tell-partner',
          prompt: 'Tell your partner: would you try making sweet cinnamon Rabanada at home with condensed milk?',
          feedbackText: 'Crisp cinnamon outside and warm custard-like bread inside makes Rabanada an instant hit at any winter or summer table!',
        },
      },
      {
        id: 'rio-f15',
        cityId: 'rio',
        category: 'food',
        motif: 'brazil-feast',
        title: 'Chester, Farofa & Panettone on the Table',
        ukrainianExplanation: 'На святковій вечері в Ріо подають соковиту запечену птицю («Chester» або індичку), підсмажене маніокове борошно «farofa» з родзинками та горішками, а на десерт — ароматний італійсько-бразильський Panettone.',
        byLevel: {
          A1: {
            englishFact: 'For Christmas dinner in Rio, families serve roast poultry, crunchy toasted "farofa" flour, fresh salad, and big boxes of sweet Panettone cake!',
            vocab: [
              { word: 'roast', translationUa: 'печений' },
              { word: 'flour', translationUa: 'борошно' },
              { word: 'sweet cake', translationUa: 'солодкий пиріг / кекс' },
            ],
            discussionQuestion: 'Which holiday bread or sweet cake is popular in your city?',
          },
          A2: {
            englishFact: 'A classic Rio Ceia de Natal pairs juicy roast poultry ("Chester" or turkey) with crunchy toasted cassava flour ("farofa") plus colourful fruit—and huge tins of Italian-inspired Panettone or Chocottone!',
            vocab: [
              { word: 'cassava', translationUa: 'маніока (тропічна рослина)' },
              { word: 'raisins', translationUa: 'родзинки' },
              { word: 'tin / box', translationUa: 'подарункова коробка' },
            ],
            discussionQuestion: 'Would you choose classic fruit Panettone or chocolate-chip Chocottone?',
          },
          B1: {
            englishFact: 'Alongside roasted turkey or tender Brazilian "Chester", families heap plates with crispy buttered farofa (toasted cassava flour mixed with nuts and raisins) and finish with tall slices of chocolate-studded Chocottone.',
            vocab: [
              { word: 'tender', translationUa: 'ніжний / м’який' },
              { word: 'heap', translationUa: 'накладати з гіркою' },
              { word: 'studded with', translationUa: 'начинений / всипаний' },
            ],
            discussionQuestion: 'How does Brazil’s Panettone craze show the lasting influence of Italian immigrants in South America?',
          },
          B2: {
            englishFact: 'Reflective of Brazil’s multicultural culinary heritage, Rio’s festive supper unites roast poultry and indigenous-rooted toasted cassava farofa with Italian-immigrant Panettone—popularly adapted locally into rich chocolate-filled Chocottone.',
            vocab: [
              { word: 'multicultural', translationUa: 'багатокультурний' },
              { word: 'indigenous-rooted', translationUa: 'корінного походження' },
              { word: 'culinary', translationUa: 'кулінарний' },
            ],
            discussionQuestion: 'How do festive menus naturally record centuries of migration and cultural exchange on one dinner table?',
          },
        },
        interaction: {
          type: 'compare-traditions',
          prompt: 'Compare festive side dishes: Ukrainian Christmas dishes with poppy seeds and wheat vs Brazilian toasted farofa and Chocottone!',
          feedbackText: 'Both traditions lovingly turn humble local grains or roots—wheat and poppy seed, or cassava—into treasured holiday comfort foods!',
        },
      },
    ],
    mysteries: [
      {
        id: 'rio-m1',
        cityId: 'rio',
        motif: 'lagoa-tree',
        riddleQuestion: 'First lit in 1996, I have stood up to 85 metres tall on floating steel pontoons in Rodrigo de Freitas Lagoon—though I change height or take breaks in some years. What am I?',
        hint: 'Look across the water near Ipanema when evening lights reflect!',
        options: ['The Lagoa Floating Christmas Tree', 'Eiffel Tower Lights', 'London Big Ben'],
        correctIndex: 0,
        revealExplanation: 'The Lagoa Floating Christmas Tree! Mounted on Rodrigo de Freitas Lagoon since 1996, its record editions reached 85 m tall.',
        revealedFactByLevel: {
          A1: 'Rio is famous for its giant floating Christmas tree lit up on Rodrigo de Freitas Lagoon!',
          A2: 'First opened in 1996, the Lagoa Floating Christmas Tree grew to 85 metres in its biggest editions.',
          B1: 'Built on steel barges on Rodrigo de Freitas Lagoon, Rio’s floating tree earned a Guinness record at 85 m.',
          B2: 'Inaugurated in 1996 and reaching 85 metres in peak years, the Lagoa Floating Christmas Tree anchors Rio’s seasonal lakeside scenery.',
        },
      },
      {
        id: 'rio-m2',
        cityId: 'rio',
        motif: 'redeemer',
        riddleQuestion: 'Though many tourists think I’m completely primeval, humans replanted over 100,000 of my trees by hand in the 1860s right inside Rio to save city drinking water. What am I?',
        hint: 'Christ the Redeemer stands above this lush green urban park!',
        options: ['Tijuca National Park (Rainforest)', 'Central Park Meadow', 'Schönbrunn Garden'],
        correctIndex: 0,
        revealExplanation: 'Tijuca Forest! Replanted by hand in the 1860s under Emperor Pedro II, it thrives inside Rio today.',
        revealedFactByLevel: {
          A1: 'Tijuca Forest is a giant green rainforest inside Rio that people replanted by hand in the 1860s!',
          A2: 'In the 1860s, workers planted over 100,000 native trees by hand to restore Tijuca Forest and save Rio’s water.',
          B1: 'Today’s lush Tijuca National Park was carefully reforested from coffee plantations in the 1860s to protect fresh springs.',
          B2: 'Tijuca Forest’s hand-planted 1860s revival remains one of environmental history’s greatest urban reforestation victories.',
        },
      },
      {
        id: 'rio-m3',
        cityId: 'rio',
        motif: 'brazil-feast',
        riddleQuestion: 'I start as thick bread, soak in sweet milk and condensed milk, get fried golden, and roll in cinnamon sugar for Rio’s late December 24th feast. What sweet treat am I?',
        hint: 'Don’t confuse me with crunchy Italian Panettone!',
        options: ['Rabanada', 'Pavlova', 'Sachertorte'],
        correctIndex: 0,
        revealExplanation: 'Rabanada! Golden, cinnamon-dusted, and extra rich with condensed milk, it’s essential at Rio’s Ceia de Natal.',
        revealedFactByLevel: {
          A1: 'Rabanada is sweet golden fried bread covered in cinnamon sugar!',
          A2: 'Rio families love eating warm Rabanada soaked in condensed milk during their December 24 dinner.',
          B1: 'Portuguese-rooted Rabanada, enriched with Brazilian condensed milk and cinnamon, crowns Rio’s midnight Christmas supper.',
          B2: 'Crispy outside and custardy inside, cinnamon-coated Rabanada embodies the warmth of Brazil’s Ceia de Natal.',
        },
      },
    ],
    speakingConnection: {
      title: 'Rio de Janeiro Speaking Connection — Tropical Holiday Host',
      tasks: [
        'Describe how Rio blends dramatic ocean geography with December summer traditions.',
        'Roleplay explaining Ceia de Natal, Papai Noel, and Rabanada to a traveller visiting from snowy Europe.',
        'Discuss one surprising fact about Rio (Tijuca reforestation, soapstone lightning rods, or fake mall snow).',
      ],
      byLevel: {
        A1: 'Name 3 famous things in Rio (Christ the Redeemer, Copacabana, Rabanada) and say what the weather is like in December.',
        A2: 'Invite a friend to spend December 24–25 in Rio, naming one beach landmark and two Brazilian holiday foods.',
        B1: 'Compare how winter vs tropical climates change festive decorations, music, and dinner times between Ukraine and Rio.',
        B2: 'Reflect on how Rio blends indigenous geography, colonial architecture, and global holiday imagery into an unmistakable identity.',
      },
    },
  },
];
