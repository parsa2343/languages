// Spanish curriculum tailored for a fluent French & English speaker (A1–A2)
// Emphasizes French-Spanish cognates, false-friend alerts, extensive glossed reading,
// suprasegmental stress, HVPT minimal pairs, shadowing, and 4/3/2 speaking fluency.

export const SPANISH_DATA = {
  id: 'spanish',
  name: 'Español',
  nativeName: 'Español',
  speechLang: 'es-ES',
  altSpeechLangs: ['es-MX', 'es-US', 'es-ES'],
  dir: 'ltr',
  profileNote: 'Tailored for your French & English fluency — leverages Romance cognates while flagging false friends.',

  passages: [
    {
      id: 'es-malasana',
      title: 'Un café en Malasaña',
      subtitle: 'A quiet morning in a Madrid neighborhood café',
      level: 'A1+ · ~96% comprehensible',
      minutes: 5,
      paragraphs: [
        {
          text: 'Cada mañana, camino por las calles tranquilas de Malasaña antes de trabajar. El aire es fresco y las panaderías abren sus puertas con olor a pan caliente.',
          translation: 'Every morning, I walk through the quiet streets of Malasaña before working. The air is fresh and the bakeries open their doors with the smell of warm bread.',
          registerNote: 'French bridge: "tranquilas" (tranquilles), "puertas" (portes), "caliente" (chaud — notice the stem change).'
        },
        {
          text: 'Entro en mi cafetería favorita y saludo a Mateo, el dueño. Siempre pido un café con leche y una tostada con tomate y aceite de oliva.',
          translation: 'I walk into my favorite café and greet Mateo, the owner. I always order a coffee with milk and toast with tomato and olive oil.',
          registerNote: 'Key verb: "pido" comes from "pedir" (to ask for / order) — useful every single day.'
        },
        {
          text: 'Mientras leo las noticias en mi teléfono, escucho la música suave y las conversaciones de los vecinos. Es un momento sencillo, pero me da mucha energía para todo el día.',
          translation: 'While I read the news on my phone, I listen to soft music and the neighbors’ conversations. It is a simple moment, but it gives me lots of energy for the whole day.',
          registerNote: 'Notice "mientras" (while / pendant que) and "sencillo" (simple).'
        }
      ],
      glosses: {
        'mañana': { pron: 'ma-NYA-na', meaning: 'morning (also: tomorrow)', bridge: 'FR: matin / demain', example: 'Hasta mañana por la mañana.' },
        'camino': { pron: 'ka-MI-no', meaning: 'I walk (also: path/road)', bridge: 'FR: chemin / je marche', example: 'Camino al parque todos los días.' },
        'calles': { pron: 'KA-yes', meaning: 'streets', bridge: 'FR: rues (watch out: not "cailles"!)', example: 'Esta calle es muy bonita.' },
        'panaderías': { pron: 'pa-na-de-RI-as', meaning: 'bakeries', bridge: 'From "pan" (FR: pain)', example: 'Compro pan en la panadería.' },
        'abren': { pron: 'A-bren', meaning: 'they open (abrir)', bridge: 'FR: ouvrent', example: 'Las tiendas abren a las nueve.' },
        'olor': { pron: 'o-LOR', meaning: 'smell, aroma', bridge: 'FR: odeur', example: 'Me encanta el olor del café.' },
        'caliente': { pron: 'ka-LYEN-te', meaning: 'hot, warm', bridge: 'FR: chaud (Latin calens)', example: 'El té está muy caliente.' },
        'saludo': { pron: 'sa-LU-do', meaning: 'I greet (saludar)', bridge: 'FR: je salue', example: 'Saludo a mis amigos cada día.' },
        'dueño': { pron: 'DWE-nyo', meaning: 'owner, proprietor', bridge: 'FR: propriétaire', example: 'El dueño es muy amable.' },
        'siempre': { pron: 'SYEM-pre', meaning: 'always', bridge: 'FR: toujours (Latin semper)', example: 'Siempre estudio por la noche.' },
        'pido': { pron: 'PI-do', meaning: 'I order / I ask for (pedir)', bridge: 'FR: je commande / je demande', example: 'Pido una mesa para dos.' },
        'aceite': { pron: 'a-SEY-te', meaning: 'oil', bridge: 'From Arabic az-zayt (like Farsi زيتون / zeytun!)', example: 'Aceite de oliva virgen.' },
        'mientras': { pron: 'MYEN-tras', meaning: 'while', bridge: 'FR: pendant que', example: 'Escucho música mientras cocino.' },
        'noticias': { pron: 'no-TI-syas', meaning: 'the news', bridge: 'FR: les nouvelles / actualités', example: 'Leo las noticias cada mañana.' },
        'suave': { pron: 'SWA-be', meaning: 'soft, gentle, smooth', bridge: 'FR: doux / suave', example: 'Una voz muy suave.' },
        'vecinos': { pron: 'be-SI-nos', meaning: 'neighbors', bridge: 'FR: voisins', example: 'Nuestros vecinos son simpáticos.' },
        'sencillo': { pron: 'sen-SI-yo', meaning: 'simple, modest', bridge: 'FR: simple', example: 'Es un plan sencillo y divertido.' }
      }
    },
    {
      id: 'es-coyoacan',
      title: 'El mercado de Coyoacán',
      subtitle: 'Colors, street food, and lively voices in Mexico City',
      level: 'A2 · Narrative',
      minutes: 6,
      paragraphs: [
        {
          text: 'El sábado por la tarde visitamos el mercado de Coyoacán en la Ciudad de México. Desde la entrada se escuchan risas, música de guitarra y vendedores que ofrecen fruta fresca.',
          translation: 'On Saturday afternoon we visited the Coyoacán market in Mexico City. From the entrance you can hear laughter, guitar music, and vendors offering fresh fruit.',
          registerNote: 'Notice "se escuchan" = passive/impersonal "one hears / you can hear" (like French "on entend").'
        },
        {
          text: 'Me acerco a un puesto lleno de colores. Hay mangos dulces, aguacates maduros y chiles de todos los tamaños. La señora me sonríe y me pregunta qué quiero probar.',
          translation: 'I walk up to a stall full of colors. There are sweet mangoes, ripe avocados, and chilies of all sizes. The woman smiles at me and asks what I want to try.',
          registerNote: 'French bridge: "probar" (goûter / essayer), "dulces" (doux / sucrés), "sonríe" (sourit).'
        },
        {
          text: 'Compro unas quesadillas calientes y un agua fresca de jamaica. Al final, me siento en una plaza cercana para observar a la gente pasar. Aprender un idioma también significa descubrir nuevos sabores.',
          translation: 'I buy some hot quesadillas and a hibiscus iced drink. In the end, I sit in a nearby square to watch people pass by. Learning a language also means discovering new flavors.',
          registerNote: 'False-friend check: "sentarse" (me siento = I sit down) vs. "sentirse" (me siento bien = I feel well)!'
        }
      ],
      glosses: {
        'tarde': { pron: 'TAR-de', meaning: 'afternoon (also: late)', bridge: 'FR: après-midi / tard', example: 'Buenas tardes a todos.' },
        'entrada': { pron: 'en-TRA-da', meaning: 'entrance', bridge: 'FR: entrée', example: 'Nos vemos en la entrada.' },
        'risas': { pron: 'RI-sas', meaning: 'laughter', bridge: 'FR: rires', example: 'La casa está llena de risas.' },
        'ofrecen': { pron: 'o-FRE-sen', meaning: 'they offer (ofrecer)', bridge: 'FR: ils offrent', example: 'Ofrecen muestras gratis.' },
        'acerco': { pron: 'a-SER-ko', meaning: 'I approach (acercarse)', bridge: 'FR: je m’approche', example: 'Me acerco para ver mejor.' },
        'puesto': { pron: 'PWES-to', meaning: 'market stall, stand', bridge: 'FR: étal / stand', example: 'Ese puesto vende flores.' },
        'lleno': { pron: 'YE-no', meaning: 'full', bridge: 'FR: plein', example: 'El autobús está lleno.' },
        'dulces': { pron: 'DUL-ses', meaning: 'sweet', bridge: 'FR: doux / sucrés', example: 'Las fresas están muy dulces.' },
        'aguacates': { pron: 'a-gwa-KA-tes', meaning: 'avocados', bridge: 'FR: avocats', example: 'Me encanta el aguacate.' },
        'maduros': { pron: 'ma-DU-ros', meaning: 'ripe, mature', bridge: 'FR: mûrs', example: 'Estos plátanos están maduros.' },
        'tamaños': { pron: 'ta-MA-nyos', meaning: 'sizes', bridge: 'FR: tailles', example: 'Hay zapatos de todos los tamaños.' },
        'sonríe': { pron: 'son-RI-e', meaning: 'smiles (sonreír)', bridge: 'FR: sourit', example: 'Ella siempre sonríe.' },
        'probar': { pron: 'pro-BAR', meaning: 'to try, to taste', bridge: 'FR: goûter / essayer', example: '¿Quieres probar este plato?' },
        'siento': { pron: 'SYEN-to', meaning: 'I sit down (sentarse) / I feel (sentirse)', bridge: 'FR: je m’assois / je me sens', example: 'Me siento aquí un minuto.' },
        'cercana': { pron: 'ser-KA-na', meaning: 'nearby, close', bridge: 'FR: proche', example: 'Hay una estación cercana.' },
        'sabores': { pron: 'sa-BO-res', meaning: 'flavors', bridge: 'FR: saveurs', example: 'Me gustan los sabores picantes.' }
      }
    },
    {
      id: 'es-biblioteca',
      title: 'La postal en la biblioteca',
      subtitle: 'A small mystery tucked inside a secondhand novel',
      level: 'A2 · Short Story',
      minutes: 6,
      paragraphs: [
        {
          text: 'El domingo lluvioso decidí buscar una novela vieja en una librería de segunda mano. Mientras abría un libro de poesía, cayó al suelo una postal antigua de Lisboa.',
          translation: 'On a rainy Sunday I decided to look for an old novel in a secondhand bookshop. While I was opening a poetry book, an old postcard from Lisbon fell to the floor.',
          registerNote: 'Past tense contrast: "decidí / cayó" (completed action = passé composé) vs. "abría" (ongoing = imparfait).'
        },
        {
          text: 'En la parte de atrás había una nota escrita con tinta azul: "Si encuentras esta tarjeta, tómate un descanso y mira el cielo. La vida pasa demasiado rápido."',
          translation: 'On the back there was a note written in blue ink: "If you find this card, take a break and look at the sky. Life goes by too fast."',
          registerNote: 'French bridge: "había" (il y avait), "tinta" (encre), "demasiado" (trop).'
        },
        {
          text: 'Guardé la postal dentro del libro con una sonrisa. A veces, los mensajes más bonitos llegan de personas desconocidas que solo querían compartir un poco de calma.',
          translation: 'I kept the postcard inside the book with a smile. Sometimes, the nicest messages arrive from strangers who only wanted to share a bit of calm.',
          registerNote: 'French bridge: "guardé" (j’ai gardé), "compartir" (partager), "a veces" (parfois).'
        }
      ],
      glosses: {
        'lluvioso': { pron: 'yu-BYO-so', meaning: 'rainy', bridge: 'FR: pluvieux', example: 'Hoy es un día lluvioso.' },
        'buscar': { pron: 'bus-KAR', meaning: 'to look for, search', bridge: 'FR: chercher', example: 'Busco mis llaves.' },
        'librería': { pron: 'li-bre-RI-a', meaning: 'bookshop (not library!)', bridge: 'FR: librairie (true friend with FR, false friend with EN!)', example: 'Compré este libro en la librería.' },
        'cayó': { pron: 'ka-YO', meaning: 'fell (caer, past)', bridge: 'FR: est tombé', example: 'La hoja cayó del árbol.' },
        'suelo': { pron: 'SWE-lo', meaning: 'floor, ground', bridge: 'FR: sol', example: 'El libro está en el suelo.' },
        'antigua': { pron: 'an-TI-gwa', meaning: 'old, antique', bridge: 'FR: ancienne', example: 'Una ciudad muy antigua.' },
        'tinta': { pron: 'TIN-ta', meaning: 'ink', bridge: 'FR: encre (like "teinte")', example: 'Escrito con tinta negra.' },
        'encuentras': { pron: 'en-KWEN-tras', meaning: 'you find (encontrar)', bridge: 'FR: tu trouves (not "rencontrer" here!)', example: '¿Dónde encuentras esos libros?' },
        'descanso': { pron: 'des-KAN-so', meaning: 'a break, rest', bridge: 'FR: une pause / repos', example: 'Necesito un descanso corto.' },
        'demasiado': { pron: 'de-ma-SYA-do', meaning: 'too much / too', bridge: 'FR: trop', example: 'Habla demasiado rápido.' },
        'guardé': { pron: 'gwar-DE', meaning: 'I kept / saved (guardar)', bridge: 'FR: j’ai gardé', example: 'Guardé tu carta.' },
        'sonrisa': { pron: 'son-RI-sa', meaning: 'smile', bridge: 'FR: sourire', example: 'Me recibió con una sonrisa.' },
        'desconocidas': { pron: 'des-ko-no-SI-das', meaning: 'unknown, strangers', bridge: 'FR: inconnues', example: 'Lugares desconocidos.' },
        'compartir': { pron: 'kom-par-TIR', meaning: 'to share', bridge: 'FR: partager', example: 'Vamos a compartir la comida.' }
      }
    },
    {
      id: 'es-falsos-amigos',
      title: 'Falsos amigos y sorpresas',
      subtitle: 'A French speaker’s funny survival guide to Spanish traps',
      level: 'A2 · Cultural & Practical',
      minutes: 5,
      paragraphs: [
        {
          text: 'Hablar francés es una gran ventaja cuando aprendes español, porque miles de palabras son casi iguales. Sin embargo, existen algunos "falsos amigos" que pueden causar situaciones muy graciosas.',
          translation: 'Speaking French is a huge advantage when you learn Spanish, because thousands of words are almost identical. However, there are some "false friends" that can cause very funny situations.',
          registerNote: 'French bridge: "ventaja" (avantage), "sin embargo" (cependant / pourtant), "graciosas" (drôles).'
        },
        {
          text: 'Por ejemplo, si dices "estoy embarazada", no significa "je suis embarrassée", sino que esperas un bebé. Y si tienes un resfriado, en España dices "estoy constipado", lo que sorprende mucho a los francófonos.',
          translation: 'For example, if you say "estoy embarazada", it does not mean "I am embarrassed", but rather that you are expecting a baby. And if you have a cold, in Spain you say "estoy constipado", which surprises French speakers a lot.',
          registerNote: 'Pro tip: To say "I am embarrassed", use "me da vergüenza"!'
        },
        {
          text: 'También "entender" significa comprender, no escuchar. Por suerte, reírse de los propios errores es la mejor manera de recordar las palabras nuevas para siempre.',
          translation: 'Also "entender" means to understand, not to hear. Luckily, laughing at your own mistakes is the best way to remember new words forever.',
          registerNote: 'Watch out: FR "entendre" = ES "oír/escuchar"; ES "entender" = FR "comprendre"!'
        }
      ],
      glosses: {
        'ventaja': { pron: 'ben-TA-ha', meaning: 'advantage', bridge: 'FR: avantage', example: 'Es una gran ventaja.' },
        'miles': { pron: 'MI-les', meaning: 'thousands', bridge: 'FR: des milliers', example: 'Miles de personas viajaron.' },
        'iguales': { pron: 'i-GWA-les', meaning: 'equal, the same', bridge: 'FR: égaux / pareils', example: 'Las dos palabras son casi iguales.' },
        'embargo': { pron: 'sin em-BAR-go', meaning: 'however (sin embargo)', bridge: 'FR: cependant / pourtant', example: 'Es difícil; sin embargo, es divertido.' },
        'graciosas': { pron: 'gra-SYO-sas', meaning: 'funny, amusing', bridge: 'FR: drôles (not "gracieuses"!)', example: 'Una historia muy graciosa.' },
        'embarazada': { pron: 'em-ba-ra-SA-da', meaning: 'pregnant', bridge: 'FALSE FRIEND! FR "embarrassé" = avergonzado', example: 'Mi hermana está embarazada.' },
        'resfriado': { pron: 'res-FRYA-do', meaning: 'a cold (illness)', bridge: 'FR: un rhume', example: 'Tengo un pequeño resfriado.' },
        'constipado': { pron: 'kons-ti-PA-do', meaning: 'having a cold / congested', bridge: 'FALSE FRIEND with FR/EN!', example: 'Estoy un poco constipado hoy.' },
        'entender': { pron: 'en-ten-DER', meaning: 'to understand', bridge: 'FALSE FRIEND! FR "entendre" = oír', example: 'Ahora entiendo todo.' },
        'suerte': { pron: 'SWER-te', meaning: 'luck (por suerte = luckily)', bridge: 'FR: chance (par chance)', example: '¡Buena suerte en tu examen!' },
        'reírse': { pron: 're-IR-se', meaning: 'to laugh', bridge: 'FR: rire', example: 'Es bueno reírse mucho.' },
        'recordar': { pron: 're-kor-DAR', meaning: 'to remember', bridge: 'FR: se souvenir', example: 'Intento recordar su nombre.' }
      }
    }
  ],

  flashcards: [
    { id: 'es-c1', term: 'sin embargo', pron: 'sin em-BAR-go', meaning: 'however, nevertheless', bridge: 'FR: cependant / pourtant', example: 'Es tarde; sin embargo, quiero estudiar.' },
    { id: 'es-c2', term: 'mientras', pron: 'MYEN-tras', meaning: 'while', bridge: 'FR: pendant que', example: 'Escucho un pódcast mientras camino.' },
    { id: 'es-c3', term: 'pedir', pron: 'pe-DIR', meaning: 'to ask for, to order', bridge: 'FR: demander / commander', example: 'Voy a pedir un café con leche.' },
    { id: 'es-c4', term: 'entender', pron: 'en-ten-DER', meaning: 'to understand (NOT to hear!)', bridge: 'Trap! FR entendre = oír; ES entender = comprendre', example: '¿Entiendes esta frase?' },
    { id: 'es-c5', term: 'la librería', pron: 'li-bre-RI-a', meaning: 'bookshop', bridge: 'True friend with FR librairie (library = biblioteca)', example: 'Compré una novela en la librería.' },
    { id: 'es-c6', term: 'demasiado', pron: 'de-ma-SYA-do', meaning: 'too, too much', bridge: 'FR: trop', example: 'No hables demasiado rápido.' },
    { id: 'es-c7', term: 'a veces', pron: 'a BE-ses', meaning: 'sometimes', bridge: 'FR: parfois', example: 'A veces leo antes de dormir.' },
    { id: 'es-c8', term: 'compartir', pron: 'kom-par-TIR', meaning: 'to share', bridge: 'FR: partager', example: 'Podemos compartir la cuenta.' },
    { id: 'es-c9', term: 'me da vergüenza', pron: 'me da ber-GWEN-sa', meaning: 'I feel embarrassed', bridge: 'Use this instead of "embarazada"!', example: 'No te dé vergüenza hablar español.' },
    { id: 'es-c10', term: 'el dueño', pron: 'el DWE-nyo', meaning: 'the owner', bridge: 'FR: le propriétaire', example: 'El dueño del café es muy simpático.' },
    { id: 'es-c11', term: 'acercarse', pron: 'a-ser-KAR-se', meaning: 'to get closer, approach', bridge: 'FR: s’approcher', example: 'Me acerco a la ventana.' },
    { id: 'es-c12', term: 'sencillo', pron: 'sen-SI-yo', meaning: 'simple, straightforward', bridge: 'FR: simple', example: 'Es un ejercicio sencillo.' },
    { id: 'es-c13', term: 'probar', pron: 'pro-BAR', meaning: 'to taste, to try out', bridge: 'FR: goûter / essayer', example: 'Quiero probar la comida mexicana.' },
    { id: 'es-c14', term: 'por suerte', pron: 'por SWER-te', meaning: 'luckily, fortunately', bridge: 'FR: heureusement / par chance', example: 'Por suerte, el tren llegó a tiempo.' },
    { id: 'es-c15', term: 'recordar', pron: 're-kor-DAR', meaning: 'to remember', bridge: 'FR: se souvenir / rappeler', example: '¿Recuerdas el nombre de la calle?' },
    { id: 'es-c16', term: 'el descanso', pron: 'des-KAN-so', meaning: 'rest, break', bridge: 'FR: la pause / le repos', example: 'Tomemos un descanso de cinco minutos.' },
    { id: 'es-c17', term: 'salir', pron: 'sa-LIR', meaning: 'to go out, leave (NOT to dirty!)', bridge: 'Trap! FR salir = ensucian; ES salir = sortir', example: 'Salimos a cenar esta noche.' },
    { id: 'es-c18', term: 'la ventaja', pron: 'ben-TA-ha', meaning: 'the advantage', bridge: 'FR: l’avantage', example: 'Hablar francés es una gran ventaja.' }
  ],

  hvptPairs: [
    {
      id: 'es-hv1',
      focus: 'Tap r vs. Trilled rr',
      tip: 'Single "r" is one quick tongue tap (like American English "butter"); "rr" vibrates the tongue tip 2–3 times.',
      a: { word: 'pero', pron: 'PE-ro', meaning: 'but' },
      b: { word: 'perro', pron: 'PE-rro', meaning: 'dog' }
    },
    {
      id: 'es-hv2',
      focus: 'Word Stress (Suprasegmental)',
      tip: 'Spanish stress changes tense! "HA-blo" (present: I speak) vs. "ha-BLÓ" (past: he/she spoke).',
      a: { word: 'hablo', pron: 'HA-blo', meaning: 'I speak (present)' },
      b: { word: 'habló', pron: 'ha-BLÓ', meaning: 'he/she spoke (past)' }
    },
    {
      id: 'es-hv3',
      focus: 'Tap r vs. Trilled rr',
      tip: 'Listen closely to the duration of the "r" sound.',
      a: { word: 'caro', pron: 'KA-ro', meaning: 'expensive' },
      b: { word: 'carro', pron: 'KA-rro', meaning: 'car / cart' }
    },
    {
      id: 'es-hv4',
      focus: 'Word Stress (Suprasegmental)',
      tip: 'Notice where the vocal pitch rises: first syllable vs. final syllable.',
      a: { word: 'papa', pron: 'PA-pa', meaning: 'potato / pope' },
      b: { word: 'papá', pron: 'pa-PÁ', meaning: 'dad' }
    },
    {
      id: 'es-hv5',
      focus: 'Word Stress (Demonstrative vs. Verb)',
      tip: '"ES-ta" = this (feminine) vs. "es-TÁ" = is (located/state).',
      a: { word: 'esta', pron: 'ES-ta', meaning: 'this (feminine)' },
      b: { word: 'está', pron: 'es-TÁ', meaning: 'he/she/it is' }
    },
    {
      id: 'es-hv6',
      focus: 'n vs. ñ (Palatal nasal)',
      tip: '"ñ" sounds like French "gn" in "montagne"!',
      a: { word: 'ano', pron: 'A-no', meaning: 'anus (careful!)' },
      b: { word: 'año', pron: 'A-nyo', meaning: 'year' }
    }
  ],

  shadowing: [
    {
      id: 'es-sh1',
      title: 'Ordering at a café',
      text: 'Buenos días, ¿me puede poner un café con leche y una tostada, por favor?',
      stressGuide: 'BUE-nos DÍ-as, ¿me PUE-de po-NER un ca-FÉ con LE-che y u-na tos-TA-da, por fa-VOR?',
      translation: 'Good morning, could you get me a coffee with milk and toast, please?',
      rhythmTip: 'Link "leche y una" smoothly into one flowing breath group — Spanish syllables have even timing.'
    },
    {
      id: 'es-sh2',
      title: 'Asking someone to slow down',
      text: 'Perdón, estoy aprendiendo español. ¿Puedes hablar un poco más despacio?',
      stressGuide: 'Per-DÓN, es-TOY a-pren-DYEN-do es-pa-ÑOL. ¿PUE-des ha-BLAR un PO-co más des-PA-cio?',
      translation: 'Excuse me, I’m learning Spanish. Can you speak a bit slower?',
      rhythmTip: 'Rise your pitch smoothly at the end of "despacio" for a natural friendly question.'
    },
    {
      id: 'es-sh3',
      title: 'Talking about your languages',
      text: 'Hablo inglés, francés y persa, y ahora estoy mejorando mi español cada día.',
      stressGuide: 'HA-blo in-GLÉS, fran-CÉS y PER-sa, y a-HO-ra es-TOY me-jo-RAN-do mi es-pa-ÑOL CA-da DÍ-a.',
      translation: 'I speak English, French, and Persian, and now I am improving my Spanish every day.',
      rhythmTip: 'Keep "y ahora" connected smoothly ("ya-HO-ra") — native speakers blend adjacent vowels.'
    },
    {
      id: 'es-sh4',
      title: 'Weekend plans',
      text: 'Este fin de semana quiero visitar un mercado local y probar comida nueva.',
      stressGuide: 'ES-te fin de se-MA-na KYE-ro bi-si-TAR un mer-CA-do lo-CAL y pro-BAR co-MI-da NUE-va.',
      translation: 'This weekend I want to visit a local market and try new food.',
      rhythmTip: 'Keep Spanish "b/v" soft between vowels (like a gentle breath between the lips, never a hard English "v").'
    }
  ],

  speakingPrompts: [
    {
      id: 'es-sp1',
      topic: 'Tu mañana ideal',
      prompt: 'Describe your ideal morning routine in Spanish: what time you wake up, what you drink or eat, and what you like to do.',
      starters: ['Cada mañana me despierto a las...', 'Primero tomo un café...', 'Me gusta leer / caminar porque...']
    },
    {
      id: 'es-sp2',
      topic: 'Un viaje inolvidable',
      prompt: 'Talk about a city or place you loved visiting. What was the food like? What did you see?',
      starters: ['Me encantó visitar...', 'La comida era deliciosa, especialmente...', 'Caminé por las calles y vi...']
    },
    {
      id: 'es-sp3',
      topic: '¿Por qué aprendo español?',
      prompt: 'Explain why you are learning Spanish and how knowing French and English helps (or tricks!) you.',
      starters: ['Aprendo español porque...', 'Hablar francés me ayuda mucho con...', 'A veces me confundo con...']
    }
  ],

  quizBank: [
    {
      id: 'es-q1',
      type: 'cloze',
      prompt: 'Complete the sentence with the right connector:',
      sentence: 'El español es muy divertido; ______, algunos falsos amigos son difíciles.',
      options: ['sin embargo', 'siempre', 'tampoco', 'cerca'],
      answer: 'sin embargo',
      hint: 'Think of French "cependant" or English "however".',
      explanation: '"Sin embargo" means "however / nevertheless".'
    },
    {
      id: 'es-q2',
      type: 'bridge',
      prompt: 'French–Spanish False Friend Alert! What does "entender" mean in Spanish?',
      sentence: 'No entiendo esta palabra.',
      options: ['To understand', 'To hear', 'To wait', 'To enter'],
      answer: 'To understand',
      hint: 'Careful! Unlike French "entendre", Spanish "entender" is about comprehension.',
      explanation: 'ES "entender" = FR "comprendre". For "to hear", Spanish uses "oír" or "escuchar".'
    },
    {
      id: 'es-q3',
      type: 'audio',
      prompt: 'Listen carefully and choose the matching meaning:',
      audioText: 'Siempre pido un café con leche y una tostada.',
      options: [
        'I always order a coffee with milk and toast.',
        'I never drink coffee in the morning.',
        'I lost my keys at the coffee shop.',
        'I want to buy fresh bread and cheese.'
      ],
      answer: 'I always order a coffee with milk and toast.',
      hint: 'Listen for "siempre" (always) and "pido" (I order).',
      explanation: '"Siempre pido un café con leche y una tostada."'
    },
    {
      id: 'es-q4',
      type: 'bridge',
      prompt: 'You want to say "I am embarrassed" in Spanish. Which phrase is safe?',
      sentence: 'Don’t fall for the classic French/English trap!',
      options: ['Me da vergüenza', 'Estoy embarazada', 'Estoy constipado', 'Soy gracioso'],
      answer: 'Me da vergüenza',
      hint: '"Embarazada" means pregnant, and "constipado" means having a cold!',
      explanation: '"Me da vergüenza" literally means "it gives me shame/embarrassment" — the natural way to say "I’m embarrassed".'
    },
    {
      id: 'es-q5',
      type: 'cloze',
      prompt: 'Choose the right verb for "to share":',
      sentence: '¿Quieres ______ una pizza conmigo esta noche?',
      options: ['compartir', 'salir', 'buscar', 'caer'],
      answer: 'compartir',
      hint: 'Related to French "partager" (same root "part").',
      explanation: '"Compartir" means "to share".'
    },
    {
      id: 'es-q6',
      type: 'speak',
      prompt: 'Say this sentence aloud in Spanish:',
      targetText: 'Quiero probar comida nueva en el mercado',
      translation: 'I want to try new food at the market',
      hint: 'Pronounce "probar" with a soft b, and stress "mer-CA-do".',
      explanation: 'Great job vocalizing! Speaking retrieval builds much stronger memory than silent reading.'
    },
    {
      id: 'es-q7',
      type: 'audio',
      prompt: 'Listen to the stress! Which tense did you hear?',
      audioText: 'Ayer ella habló con el dueño de la librería.',
      options: [
        'Past tense: Yesterday she spoke with the bookshop owner.',
        'Present tense: Today I speak with the library owner.',
        'Future tense: Tomorrow she will go to the bakery.',
        'Present tense: She works at the market.'
      ],
      answer: 'Past tense: Yesterday she spoke with the bookshop owner.',
      hint: 'Listen for "ayer" (yesterday) and final-syllable stress on "ha-BLÓ".',
      explanation: 'Final-syllable stress "habló" marks 3rd-person past tense; "librería" = bookshop (FR librairie).'
    },
    {
      id: 'es-q8',
      type: 'cloze',
      prompt: 'Fill in the blank for "while":',
      sentence: 'Escucho música suave ______ leo un libro.',
      options: ['mientras', 'demasiado', 'después', 'nunca'],
      answer: 'mientras',
      hint: 'Equivalent to French "pendant que".',
      explanation: '"Mientras" means "while".'
    },
    {
      id: 'es-q9',
      type: 'speak',
      prompt: 'Say this polite phrase aloud in Spanish:',
      targetText: 'Por favor puedes hablar un poco más despacio',
      translation: 'Please can you speak a little slower',
      hint: 'Stress: "PUE-des ha-BLAR un PO-co más des-PA-cio".',
      explanation: 'This is one of the highest-leverage survival phrases in real conversations.'
    }
  ]
};
