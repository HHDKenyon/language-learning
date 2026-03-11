/**
 * Dutch vocabulary data
 *
 * Schema per item:
 * {
 *   dutch: string         — Dutch word or phrase
 *   english: string       — English translation (used as correct answer)
 *   ipa: string           — IPA transcription
 *   options: string[]     — all 4 multiple-choice options (must include english)
 *   note: string          — pedagogical note shown after answering
 * }
 *
 * Schema per category:
 * {
 *   label: string         — display name
 *   hint: string          — instruction shown above the question
 *   items: VocabItem[]
 * }
 */

export const VOCAB = {
  basics: {
    label: 'Basics',
    hint: 'Translate to English',
    items: [
      {
        dutch: 'Hallo',
        english: 'Hello',
        ipa: '/hɑloː/',
        options: ['Hello', 'Goodbye', 'Thank you', 'Please'],
        note: "'Hallo' is used just like English 'Hello'.",
      },
      {
        dutch: 'Dag',
        english: 'Goodbye / Hi',
        ipa: '/dɑx/',
        options: ['Goodbye / Hi', 'Yes', 'No', 'Sorry'],
        note: "'Dag' (literally 'day') is used for both hello and goodbye informally.",
      },
      {
        dutch: 'Ja / Nee',
        english: 'Yes / No',
        ipa: '/jaː/ /neː/',
        options: ['Yes / No', 'Please / Thanks', 'Good / Bad', 'Hot / Cold'],
        note: 'Ja and Nee — very similar to English!',
      },
      {
        dutch: 'Dank je wel',
        english: 'Thank you',
        ipa: "/dɑŋk jə ʋɛl/",
        options: ['Thank you', "You're welcome", 'Excuse me', "I'm sorry"],
        note: "'Dank je wel' is informal. 'Dank u wel' is the formal version.",
      },
      {
        dutch: 'Alsjeblieft',
        english: 'Please / Here you go',
        ipa: "/ɑlsjəˈblift/",
        options: ['Please / Here you go', 'Goodbye', 'Sorry', 'Excuse me'],
        note: "Used both to say 'please' and when handing something to someone.",
      },
      {
        dutch: 'Sorry',
        english: 'Sorry',
        ipa: "/ˈsɔri/",
        options: ['Sorry', 'Excuse me', 'Help', 'Wait'],
        note: "Dutch borrowed 'sorry' directly from English!",
      },
      {
        dutch: 'Ik heet...',
        english: 'My name is...',
        ipa: "/ɪk heːt/",
        options: ['My name is...', 'I am...', 'I live in...', 'I speak...'],
        note: "Literally 'I am called...' — heet comes from heten (to be called).",
      },
      {
        dutch: 'Spreekt u Engels?',
        english: 'Do you speak English?',
        ipa: "/spreːkt y ˈɛŋəls/",
        options: ['Do you speak English?', 'Can you help me?', 'Where are you from?', 'How old are you?'],
        note: "A lifesaver phrase! 'u' is the formal 'you'.",
      },
      {
        dutch: 'Ik begrijp het niet',
        english: "I don't understand",
        ipa: "/ɪk bəˈɣrɛip hɛt nit/",
        options: ["I don't understand", "I don't know", "I can't hear you", "I don't speak Dutch"],
        note: "Begrijpen = to understand. Very useful early on!",
      },
      {
        dutch: 'Water / Bier',
        english: 'Water / Beer',
        ipa: "/ˈʋaːtər/ /biːr/",
        options: ['Water / Beer', 'Coffee / Tea', 'Wine / Juice', 'Milk / Soda'],
        note: "Crucial vocabulary. Bier is easy to remember!",
      },
    ],
  },

  numbers: {
    label: 'Numbers',
    hint: 'What is this number in English?',
    items: [
      {
        dutch: 'Één',
        english: 'One',
        ipa: '/eːn/',
        options: ['One', 'Two', 'Three', 'Four'],
        note: "The double accent marks it as a standalone numeral (not 'een' = 'a/an').",
      },
      {
        dutch: 'Twee',
        english: 'Two',
        ipa: '/tʋeː/',
        options: ['Two', 'Three', 'Twelve', 'Twenty'],
        note: "Related to English 'two' and German 'zwei'.",
      },
      {
        dutch: 'Drie',
        english: 'Three',
        ipa: '/driː/',
        options: ['Three', 'Four', 'Thirty', 'Six'],
        note: "Compare with English 'three' — the Germanic connection.",
      },
      {
        dutch: 'Tien',
        english: 'Ten',
        ipa: '/tiːn/',
        options: ['Ten', 'Two', 'Twelve', 'Nine'],
        note: "Tien → related to English 'ten'.",
      },
      {
        dutch: 'Twaalf',
        english: 'Twelve',
        ipa: '/tʋaːlf/',
        options: ['Twelve', 'Two', 'Twenty', 'Eleven'],
        note: "Like English 'twelve', Dutch has a unique word for 12 (not 'two-ten').",
      },
      {
        dutch: 'Twintig',
        english: 'Twenty',
        ipa: "/ˈtʋɪntəx/",
        options: ['Twenty', 'Twelve', 'Two hundred', 'Thirty'],
        note: "Notice the 'twin' root, related to 'two'.",
      },
      {
        dutch: 'Vijftig',
        english: 'Fifty',
        ipa: "/ˈvɛiftəx/",
        options: ['Fifty', 'Fifteen', 'Five hundred', 'Forty'],
        note: "Vijf = five, -tig = tens suffix (like English -ty).",
      },
      {
        dutch: 'Honderd',
        english: 'One hundred',
        ipa: "/ˈhɔndərt/",
        options: ['One hundred', 'One thousand', 'Ten', 'Hundred and one'],
        note: "Honderd → English 'hundred' — almost identical!",
      },
      {
        dutch: 'Duizend',
        english: 'One thousand',
        ipa: "/ˈdœyzənt/",
        options: ['One thousand', 'Two hundred', 'Ten thousand', 'Hundred'],
        note: "Duizend → German 'tausend', same root as English 'thousand'.",
      },
      {
        dutch: 'Eerste / Tweede / Derde',
        english: 'First / Second / Third',
        ipa: "/ˈeːrstə/ /ˈtʋeːdə/ /ˈdɛrdə/",
        options: ['First / Second / Third', 'One / Two / Three', 'Once / Twice / Three times', 'Before / During / After'],
        note: "Ordinal numbers — eerste (1st), tweede (2nd), derde (3rd).",
      },
    ],
  },

  phrases: {
    label: 'Phrases',
    hint: 'What does this mean?',
    items: [
      {
        dutch: 'Hoe gaat het?',
        english: 'How are you?',
        ipa: "/huː ɣaːt hɛt/",
        options: ['How are you?', 'Where are you going?', "What's your name?", 'How old are you?'],
        note: "Standard greeting after 'hello'. Reply: 'Goed, dank je!' (Good, thanks!)",
      },
      {
        dutch: 'Waar is het toilet?',
        english: 'Where is the toilet?',
        ipa: "/ʋaːr ɪs hɛt tʷɑˈlɛt/",
        options: ['Where is the toilet?', 'Where is the exit?', 'Where is the station?', 'Where can I eat?'],
        note: "'Waar' = where, 'het toilet' = the toilet.",
      },
      {
        dutch: 'Hoeveel kost dit?',
        english: 'How much does this cost?',
        ipa: "/ˈhuːveːl kɔst dɪt/",
        options: ['How much does this cost?', 'Can I have a receipt?', 'Do you take cards?', 'Is this on sale?'],
        note: "'Hoeveel' = how much, 'kost' = costs, 'dit' = this.",
      },
      {
        dutch: 'Ik wil graag...',
        english: 'I would like...',
        ipa: "/ɪk ʋɪl ɣraːx/",
        options: ['I would like...', 'I have...', 'I need...', 'I want to buy...'],
        note: "'Graag' softens requests — essential for politeness in Dutch.",
      },
      {
        dutch: 'Mag ik de rekening?',
        english: 'Can I have the bill?',
        ipa: "/mɑx ɪk də ˈreːkənɪŋ/",
        options: ['Can I have the bill?', 'What is the menu?', 'Is service included?', 'Can I pay by card?'],
        note: "'Mag' = may/can, 'de rekening' = the bill/account.",
      },
      {
        dutch: 'Ik kom uit Engeland',
        english: "I'm from England",
        ipa: "/ɪk kɔm œyt ˈɛŋələnt/",
        options: ["I'm from England", 'I live in England', 'I speak English', "I'm going to England"],
        note: "'Komen uit' = to come from. Replace 'Engeland' with your country!",
      },
      {
        dutch: 'Kunt u dat herhalen?',
        english: 'Can you repeat that?',
        ipa: "/kʏnt y dɑt hɛrˈhaːlə/",
        options: ['Can you repeat that?', 'Can you speak slower?', 'Can you write it down?', 'Do you understand?'],
        note: "'Herhalen' = to repeat. Very useful when learning!",
      },
      {
        dutch: 'Ik leer Nederlands',
        english: "I'm learning Dutch",
        ipa: "/ɪk leːr ˈneːdərˌlɑnts/",
        options: ["I'm learning Dutch", 'I speak Dutch', 'I understand Dutch', 'I study in the Netherlands'],
        note: "A great sentence to tell locals — they'll appreciate the effort!",
      },
      {
        dutch: 'Proost!',
        english: 'Cheers!',
        ipa: "/proːst/",
        options: ['Cheers!', 'Enjoy your meal!', 'Good morning!', 'Good luck!'],
        note: "Used when toasting drinks. Essential Dutch cultural knowledge.",
      },
      {
        dutch: 'Smakelijk eten',
        english: 'Enjoy your meal',
        ipa: "/ˈsmaːkələk ˈeːtə/",
        options: ['Enjoy your meal', 'Bon appétit only in France', 'Good evening', 'It tastes good'],
        note: "Said before eating. Literally 'tasty eating'.",
      },
    ],
  },

  grammar: {
    label: 'Grammar',
    hint: 'Choose the correct answer',
    items: [
      {
        dutch: 'Dutch has ___ genders',
        english: 'Two (common & neuter)',
        ipa: '',
        options: ['Two (common & neuter)', 'Three (m/f/n)', 'One (no gender)', 'Four'],
        note: "Dutch merged masculine & feminine into 'common gender' (de words). Neuter uses 'het'.",
      },
      {
        dutch: "Which article goes with 'huis' (house)?",
        english: 'Het huis',
        ipa: "/hɛt hœys/",
        options: ['Het huis', 'De huis', 'Een huis only', 'No article'],
        note: "Huis is neuter → het. About 1/4 of Dutch nouns use 'het'; the rest use 'de'.",
      },
      {
        dutch: "'De' is used for...",
        english: 'Common gender nouns (most nouns)',
        ipa: "/də/",
        options: ['Common gender nouns (most nouns)', 'Neuter nouns only', 'Plural nouns only', 'Feminine nouns only'],
        note: "De covers ~75% of Dutch nouns. When in doubt, guess 'de'!",
      },
      {
        dutch: 'Ik ___ (to be) Nederlands',
        english: 'ben',
        ipa: "/bɛn/",
        options: ['ben', 'is', 'zijn', 'heb'],
        note: "Zijn (to be): ik ben, jij bent, hij/zij is, wij zijn, jullie zijn, zij zijn.",
      },
      {
        dutch: 'Jij ___ (to have) een hond',
        english: 'hebt',
        ipa: "/hɛbt/",
        options: ['hebt', 'heeft', 'heb', 'hebben'],
        note: "Hebben (to have): ik heb, jij hebt, hij/zij heeft, wij hebben.",
      },
      {
        dutch: 'Word order: Dutch puts the verb...',
        english: 'Second position in main clauses',
        ipa: '',
        options: ['Second position in main clauses', 'Always first', 'Always last', 'Anywhere freely'],
        note: "V2 rule: verb always comes 2nd. 'Morgen ga ik naar huis' (Tomorrow go I home).",
      },
      {
        dutch: 'In subordinate clauses, the verb goes...',
        english: 'To the end',
        ipa: '',
        options: ['To the end', 'Second position', 'First position', 'After the object'],
        note: "'Ik weet dat hij morgen komt' — 'komt' goes to end after 'dat'.",
      },
      {
        dutch: "Plural of 'kat' (cat)?",
        english: 'katten',
        ipa: "/ˈkɑtə/",
        options: ['katten', 'kats', 'kattes', 'katen'],
        note: "Many Dutch plurals add -en. Others add -s (like 'auto → auto's').",
      },
      {
        dutch: "'Jij' vs 'U' — what's the difference?",
        english: 'Jij = informal you; U = formal you',
        ipa: "/jɛi/ /y/",
        options: ['Jij = informal you; U = formal you', 'Jij = singular; U = plural', 'Jij = subject; U = object', 'No difference'],
        note: "U is used with strangers, elderly, or in formal contexts. Jij/je is everyday.",
      },
      {
        dutch: "Negation: 'I don't speak Dutch' =",
        english: 'Ik spreek geen Nederlands',
        ipa: "/ɪk spreːk ɣeːn ˈneːdərˌlɑnts/",
        options: ['Ik spreek geen Nederlands', 'Ik niet spreek Nederlands', 'Ik spreek niet Nederlands', 'Geen ik spreek Nederlands'],
        note: "'Geen' negates nouns; 'niet' negates verbs/adjectives. Here 'geen' negates the noun 'Nederlands'.",
      },
    ],
  },

  colours: {
    label: 'Colours & Adjectives',
    hint: 'Translate to English',
    items: [
      {
        dutch: 'Rood',
        english: 'Red',
        ipa: '/roːt/',
        options: ['Red', 'Blue', 'Green', 'Yellow'],
        note: "Rood — think of 'rouge' or the Germanic root.",
      },
      {
        dutch: 'Blauw',
        english: 'Blue',
        ipa: '/blɑu/',
        options: ['Blue', 'Black', 'Brown', 'Purple'],
        note: "Blauw sounds close to English 'blue'!",
      },
      {
        dutch: 'Groen',
        english: 'Green',
        ipa: '/ɣrun/',
        options: ['Green', 'Grey', 'Brown', 'Gold'],
        note: "Groen → English 'green', German 'grün'. Same root!",
      },
      {
        dutch: 'Geel',
        english: 'Yellow',
        ipa: '/ɣeːl/',
        options: ['Yellow', 'Gold', 'Green', 'Grey'],
        note: "Geel → related to English 'yellow' (both from Germanic *gelwaz).",
      },
      {
        dutch: 'Groot / Klein',
        english: 'Big / Small',
        ipa: '/ɣroːt/ /klɛin/',
        options: ['Big / Small', 'Old / Young', 'Hot / Cold', 'Fast / Slow'],
        note: "'Groot' → English 'great' (same root!). Klein → English 'clean' (false friend — means small).",
      },
      {
        dutch: 'Oud / Jong',
        english: 'Old / Young',
        ipa: '/ɑut/ /jɔŋ/',
        options: ['Old / Young', 'Big / Small', 'Tall / Short', 'Hot / Cold'],
        note: "Oud → English 'old'. Jong → English 'young'. Both very similar!",
      },
      {
        dutch: 'Mooi',
        english: 'Beautiful / Nice',
        ipa: '/moːi/',
        options: ['Beautiful / Nice', 'Good', 'New', 'Fast'],
        note: "Mooi is very common — used for weather, people, and things.",
      },
      {
        dutch: 'Lekker',
        english: 'Tasty / Nice / Good',
        ipa: "/ˈlɛkər/",
        options: ['Tasty / Nice / Good', 'Delicious only', 'Sweet only', 'Comfortable'],
        note: "'Lekker' is incredibly versatile — 'lekker weer' = nice weather, 'lekker eten' = tasty food.",
      },
      {
        dutch: 'Snel / Langzaam',
        english: 'Fast / Slow',
        ipa: "/snɛl/ /ˈlɑŋzaːm/",
        options: ['Fast / Slow', 'Loud / Quiet', 'High / Low', 'Near / Far'],
        note: "Langzaam = slow. 'Lang' = long, '-zaam' = adjectival suffix.",
      },
      {
        dutch: 'Warm / Koud',
        english: 'Warm / Cold',
        ipa: '/ʋɑrm/ /kɑut/',
        options: ['Warm / Cold', 'Hot / Cool', 'Wet / Dry', 'Light / Dark'],
        note: "Warm is identical to English! Koud → English 'cold' with a spelling shift.",
      },
    ],
  },
}

/** Ordered list of category keys — used for "next topic" cycling */
export const VOCAB_CATEGORY_ORDER = ['basics', 'numbers', 'phrases', 'grammar', 'colours']

/** Flat cheat-sheet entries for quick reference */
export const CHEAT_SHEET = [
  { dutch: 'Hallo / Dag',      english: 'Hello / Hi/Bye'        },
  { dutch: 'Ja / Nee',         english: 'Yes / No'              },
  { dutch: 'Dank je wel',      english: 'Thank you'             },
  { dutch: 'Alsjeblieft',      english: 'Please'                },
  { dutch: 'Sorry',            english: 'Sorry'                 },
  { dutch: 'Ik heet...',       english: 'My name is...'         },
  { dutch: 'Hoe gaat het?',    english: 'How are you?'          },
  { dutch: 'Goed, dank je',    english: 'Good, thanks'          },
  { dutch: 'Proost!',          english: 'Cheers!'               },
  { dutch: 'de / het',         english: 'the (common/neuter)'   },
  { dutch: 'een',              english: 'a / an'                },
  { dutch: 'ik ben',           english: 'I am'                  },
  { dutch: 'ik heb',           english: 'I have'                },
  { dutch: 'ik wil',           english: 'I want'                },
  { dutch: 'ik ga',            english: 'I go'                  },
  { dutch: 'niet / geen',      english: 'not / no (negation)'   },
  { dutch: 'Waar is...?',      english: 'Where is...?'          },
  { dutch: 'Hoeveel?',         english: 'How much?'             },
  { dutch: 'Lekker',           english: 'Tasty / Nice'          },
  { dutch: 'Mooi',             english: 'Beautiful / Nice'      },
  { dutch: 'Groot / Klein',    english: 'Big / Small'           },
  { dutch: 'Oud / Jong',       english: 'Old / Young'           },
  { dutch: 'Rood / Blauw',     english: 'Red / Blue'            },
  { dutch: 'Groen / Geel',     english: 'Green / Yellow'        },
]
