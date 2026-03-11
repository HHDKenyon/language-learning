/**
 * Dutch pronunciation data
 *
 * Schema per sound:
 * {
 *   letter: string        — Dutch letter(s) or digraph
 *   ipa: string           — IPA symbol(s)
 *   label: string         — phonetic category name
 *   difficulty: 'easy' | 'medium' | 'hard'
 *   description: string   — brief explanation
 *   tip?: string          — optional learner tip (shown on expand)
 *   examples: { dutch, ipa, english }[]
 * }
 */

export const CONSONANTS = {
  hard: [
    {
      letter: 'g / ch',
      ipa: '/x/',
      label: 'voiceless velar fricative',
      difficulty: 'hard',
      description: "The iconic Dutch sound. A raspy friction at the back of the throat, like clearing it gently. No English equivalent.",
      tip: "Start by gargling water, then do it dry. Southern Dutch uses a softer version /ɣ/; Northern (Amsterdam) is harsher.",
      examples: [
        { dutch: 'goed',  ipa: '/ɣut/',   english: 'good'   },
        { dutch: 'nacht', ipa: '/nɑxt/',  english: 'night'  },
        { dutch: 'lacht', ipa: '/lɑxt/',  english: 'laughs' },
      ],
    },
    {
      letter: 'r',
      ipa: '/r/',
      label: 'multiple variants',
      difficulty: 'hard',
      description: "Dutch r varies by region: a uvular trill /ʀ/ (back of throat), alveolar trill /r/ (rolled tip), or approximant /ʁ/. Not the English /ɹ/.",
      tip: "Try a French-style uvular r. Many learners find this easier than a rolled r and it's perfectly acceptable.",
      examples: [
        { dutch: 'rood', ipa: '/roːt/', english: 'red'      },
        { dutch: 'berg', ipa: '/bɛrx/', english: 'mountain' },
        { dutch: 'vier', ipa: '/viːr/', english: 'four'     },
      ],
    },
    {
      letter: 'ui',
      ipa: '/œy/',
      label: 'diphthong',
      difficulty: 'hard',
      description: "A diphthong that exists in no other major language. Start with French 'eu' /œ/ then slide to /y/.",
      tip: "Round your lips tightly (as if saying 'oo'), then try to say 'ay'. The tension between those two positions is close.",
      examples: [
        { dutch: 'huis',   ipa: '/hœys/',     english: 'house'   },
        { dutch: 'uit',    ipa: '/œyt/',      english: 'out'     },
        { dutch: 'buiten', ipa: "/ˈbœytə/",  english: 'outside' },
      ],
    },
    {
      letter: 'ij / ei',
      ipa: '/ɛi/',
      label: 'diphthong',
      difficulty: 'medium',
      description: "A diphthong gliding from /ɛ/ (like 'e' in 'bed') to /i/ (like 'ee'). Written as both ij and ei — same pronunciation.",
      tip: "Similar to English 'ay' in 'say' but starts slightly lower. Think 'eh-ee' run together.",
      examples: [
        { dutch: 'mijn',  ipa: '/mɛin/',  english: 'my'    },
        { dutch: 'tijd',  ipa: '/tɛit/',  english: 'time'  },
        { dutch: 'klein', ipa: '/klɛin/', english: 'small' },
      ],
    },
  ],

  familiar: [
    {
      letter: 'v',
      ipa: '/v/ or /f/',
      label: 'voiced/voiceless shift',
      difficulty: 'easy',
      description: "Dutch v is often halfway between English v and f — or fully devoiced to /f/ at the end of words.",
      examples: [
        { dutch: 'van',   ipa: '/vɑn/',  english: 'from / of'          },
        { dutch: 'brief', ipa: '/brif/', english: 'letter (note: f)'   },
        { dutch: 'vijf',  ipa: '/vɛif/', english: 'five'               },
      ],
    },
    {
      letter: 'w',
      ipa: '/ʋ/',
      label: 'labiodental approximant',
      difficulty: 'medium',
      description: "Dutch w is not the English /w/. It's made with the upper teeth lightly touching the lower lip — like a very soft /v/ without friction.",
      tip: "Think of /v/ but much softer — barely any friction. Some say it's between English 'v' and 'w'.",
      examples: [
        { dutch: 'water', ipa: "/ˈʋaːtər/", english: 'water' },
        { dutch: 'warm',  ipa: '/ʋɑrm/',    english: 'warm'  },
        { dutch: 'twee',  ipa: '/tʋeː/',    english: 'two'   },
      ],
    },
    {
      letter: 'd',
      ipa: '/d/ → /t/',
      label: 'final devoicing',
      difficulty: 'medium',
      description: "Like German, Dutch devoices consonants at the end of words: d becomes /t/, b becomes /p/, v becomes /f/. This causes some spelling quirks.",
      tip: "This is why 'hij werkt' and 'hij werkte' both have /t/ endings — confusion about d vs t in spelling is common even for native Dutch speakers!",
      examples: [
        { dutch: 'hond',   ipa: '/hɔnt/',    english: 'dog (d → t)'     },
        { dutch: 'bed',    ipa: '/bɛt/',     english: 'bed (d → t)'     },
        { dutch: 'honden', ipa: "/ˈhɔndə/", english: 'dogs (d returns)' },
      ],
    },
    {
      letter: 'j',
      ipa: '/j/',
      label: 'palatal approximant',
      difficulty: 'easy',
      description: "Dutch j is always like English 'y' in 'yes' — never like English 'j' in 'jam'.",
      examples: [
        { dutch: 'ja',   ipa: '/jaː/',  english: 'yes'  },
        { dutch: 'jij',  ipa: '/jɛi/',  english: 'you'  },
        { dutch: 'jaar', ipa: '/jaːr/', english: 'year' },
      ],
    },
    {
      letter: 'ng',
      ipa: '/ŋ/',
      label: 'velar nasal',
      difficulty: 'easy',
      description: "Same as English 'ng' in 'sing'. Dutch also uses this sound mid-word more freely.",
      examples: [
        { dutch: 'lang',   ipa: '/lɑŋ/',     english: 'long / tall' },
        { dutch: 'zingen', ipa: "/ˈzɪŋə/",  english: 'to sing'     },
        { dutch: 'jongen', ipa: "/ˈjɔŋə/",  english: 'boy'         },
      ],
    },
    {
      letter: 'sch',
      ipa: '/sx/',
      label: 'cluster',
      difficulty: 'medium',
      description: "The combination sch is pronounced /sx/ — an s followed by the Dutch g/ch sound. Common at the start of words.",
      examples: [
        { dutch: 'school',    ipa: '/sxoːl/',     english: 'school'   },
        { dutch: 'schrijven', ipa: "/ˈsxrɛivə/", english: 'to write' },
        { dutch: 'schoon',    ipa: '/sxoːn/',     english: 'clean'    },
      ],
    },
  ],
}

export const VOWELS = {
  long: [
    {
      letter: 'aa',
      ipa: '/aː/',
      label: 'open front vowel',
      difficulty: 'easy',
      description: "Like 'ah' in 'father' but held longer. Very open mouth, tongue low and forward.",
      examples: [
        { dutch: 'maan', ipa: '/maːn/', english: 'moon'   },
        { dutch: 'kaas', ipa: '/kaːs/', english: 'cheese' },
        { dutch: 'jaar', ipa: '/jaːr/', english: 'year'   },
      ],
    },
    {
      letter: 'ee',
      ipa: '/eː/',
      label: 'close-mid front vowel',
      difficulty: 'easy',
      description: "Like 'ay' in 'say' but without the /ɪ/ glide at the end. Keep the vowel pure and steady.",
      examples: [
        { dutch: 'been',  ipa: '/beːn/', english: 'leg / bone' },
        { dutch: 'zee',   ipa: '/zeː/',  english: 'sea'        },
        { dutch: 'eten',  ipa: "/ˈeːtə/", english: 'to eat'   },
      ],
    },
    {
      letter: 'oo',
      ipa: '/oː/',
      label: 'close-mid back vowel',
      difficulty: 'easy',
      description: "Like 'oa' in 'boat' but pure — no /ʊ/ glide. Round lips firmly and keep them still.",
      examples: [
        { dutch: 'boot',   ipa: '/boːt/',  english: 'boat'   },
        { dutch: 'rood',   ipa: '/roːt/',  english: 'red'    },
        { dutch: 'school', ipa: '/sxoːl/', english: 'school' },
      ],
    },
    {
      letter: 'uu',
      ipa: '/yː/',
      label: 'close front rounded vowel',
      difficulty: 'hard',
      description: "No English equivalent. Say /iː/ ('ee') but with lips rounded as if saying 'oo'. French 'u' or German 'ü'.",
      tip: "Smile (as if saying 'ee'), then round your lips without moving your tongue.",
      examples: [
        { dutch: 'muur', ipa: '/myːr/', english: 'wall'      },
        { dutch: 'duur', ipa: '/dyːr/', english: 'expensive' },
        { dutch: 'uur',  ipa: '/yːr/',  english: 'hour'      },
      ],
    },
  ],

  short: [
    {
      letter: 'a',
      ipa: '/ɑ/',
      label: 'open back vowel',
      difficulty: 'easy',
      description: "Further back in the mouth than /aː/. Like the 'a' in 'father' in a British accent, but short.",
      examples: [
        { dutch: 'kat', ipa: '/kɑt/', english: 'cat'  },
        { dutch: 'man', ipa: '/mɑn/', english: 'man'  },
        { dutch: 'bad', ipa: '/bɑt/', english: 'bath' },
      ],
    },
    {
      letter: 'e',
      ipa: '/ɛ/',
      label: 'open-mid front vowel',
      difficulty: 'easy',
      description: "Like 'e' in 'bed'. Very common in Dutch.",
      examples: [
        { dutch: 'bed', ipa: '/bɛt/', english: 'bed'  },
        { dutch: 'met', ipa: '/mɛt/', english: 'with' },
        { dutch: 'de',  ipa: '/də/',  english: 'the (unstressed)' },
      ],
    },
    {
      letter: 'o',
      ipa: '/ɔ/',
      label: 'open-mid back vowel',
      difficulty: 'easy',
      description: "Like 'o' in 'hot' (British pronunciation). More open than the long /oː/.",
      examples: [
        { dutch: 'kom', ipa: '/kɔm/', english: 'come'   },
        { dutch: 'pot', ipa: '/pɔt/', english: 'pot'    },
        { dutch: 'op',  ipa: '/ɔp/',  english: 'on / up'},
      ],
    },
    {
      letter: '-en, -el, -er',
      ipa: '/ə/',
      label: 'schwa — the most common vowel',
      difficulty: 'easy',
      description: "The schwa — a completely neutral, unstressed vowel. Like the 'a' in 'about'. Extremely common in Dutch word endings.",
      tip: "The -en ending in Dutch verbs and plurals is almost always just /ə/ — not 'en'. Getting this right is a key naturalness marker.",
      examples: [
        { dutch: 'lopen', ipa: "/ˈloːpə/",  english: 'to walk' },
        { dutch: 'tafel', ipa: "/ˈtaːfəl/", english: 'table'   },
        { dutch: 'water', ipa: "/ˈʋaːtər/", english: 'water'   },
      ],
    },
  ],
}

export const STRESS_RULES = [
  {
    title: 'Native Dutch words stress the first syllable',
    explanation: 'Most native Dutch words stress the root — typically the first syllable. Suffixes and prefixes are usually unstressed.',
    examples: ['ˈwater', 'ˈtafel', 'ˈlopen', 'ˈkomen'],
  },
  {
    title: 'Loanwords often keep their original stress',
    explanation: 'French loans tend to stress the final syllable; English loans vary.',
    examples: ['reˈstaurant', 'comˈputer', 'proˈbleem'],
  },
  {
    title: 'Separable verbs stress the prefix',
    explanation: 'Dutch has many separable verbs (like phrasal verbs in English). The prefix carries the stress.',
    examples: ['ˈopbellen', 'ˈuitgaan', 'ˈaankomen'],
  },
]

export const IPA_REFERENCE = {
  consonants: [
    { symbol: '/p/', example: 'pen /pɛn/',        approx: 'p in "pen"',        note: 'Less aspirated than English' },
    { symbol: '/b/', example: 'bad /bɑt/',        approx: 'b in "bed"',        note: 'Devoiced to /p/ at word end' },
    { symbol: '/t/', example: 'tafel /ˈtaːfəl/',  approx: 't in "top"',        note: 'Less aspirated than English' },
    { symbol: '/d/', example: 'dag /dɑx/',        approx: 'd in "dog"',        note: 'Devoiced to /t/ at word end' },
    { symbol: '/k/', example: 'kat /kɑt/',        approx: 'k in "cat"',        note: 'Less aspirated than English' },
    { symbol: '/f/', example: 'fiets /fits/',      approx: 'f in "fish"',       note: 'Same as English' },
    { symbol: '/v/', example: 'van /vɑn/',        approx: 'v in "van"',        note: 'Often softer than English v' },
    { symbol: '/s/', example: 'straat /straːt/',   approx: 's in "sun"',        note: 'Same as English' },
    { symbol: '/z/', example: 'zo /zoː/',          approx: 'z in "zoo"',        note: 'Devoiced to /s/ at word end' },
    { symbol: '/x/', example: 'nacht /nɑxt/',     approx: 'no English equiv.', note: 'Guttural — back of throat' },
    { symbol: '/ɣ/', example: 'goed /ɣut/',       approx: 'no English equiv.', note: 'Voiced /x/; Southern Dutch' },
    { symbol: '/ʋ/', example: 'water /ˈʋaːtər/',  approx: 'between v and w',   note: 'Upper teeth touch lower lip lightly' },
    { symbol: '/j/', example: 'ja /jaː/',          approx: 'y in "yes"',        note: 'Never like j in "jam"' },
    { symbol: '/m/', example: 'man /mɑn/',        approx: 'm in "man"',        note: 'Same as English' },
    { symbol: '/n/', example: 'nee /neː/',         approx: 'n in "no"',         note: 'Same as English' },
    { symbol: '/ŋ/', example: 'lang /lɑŋ/',       approx: 'ng in "sing"',      note: 'Same as English' },
    { symbol: '/l/', example: 'lang /lɑŋ/',       approx: 'l in "lamp"',       note: 'Similar to English' },
    { symbol: '/r/', example: 'rood /roːt/',       approx: 'no English equiv.', note: 'Uvular /ʀ/ or alveolar trill' },
    { symbol: '/h/', example: 'huis /hœys/',       approx: 'h in "house"',      note: 'Same as English' },
  ],
  vowels: [
    { symbol: '/aː/', example: 'maan /maːn/',     approx: 'a in "father" (long)',    note: 'Long; mouth wide open' },
    { symbol: '/ɑ/',  example: 'kat /kɑt/',       approx: 'a in "father" (short)',   note: 'Short; more back in mouth' },
    { symbol: '/eː/', example: 'zee /zeː/',        approx: 'ay in "say" (pure)',      note: 'No glide at end' },
    { symbol: '/ɛ/',  example: 'bed /bɛt/',       approx: 'e in "bed"',              note: 'Same as English' },
    { symbol: '/iː/', example: 'niet /niːt/',      approx: 'ee in "see" (pure)',      note: 'No glide' },
    { symbol: '/ɪ/',  example: 'dit /dɪt/',        approx: 'i in "bit"',              note: 'Same as English' },
    { symbol: '/oː/', example: 'boot /boːt/',      approx: 'oa in "boat" (pure)',     note: 'No glide — keep lips rounded' },
    { symbol: '/ɔ/',  example: 'kom /kɔm/',       approx: 'o in "hot"',              note: 'British "hot" pronunciation' },
    { symbol: '/uː/', example: 'boek /buːk/',      approx: 'oo in "moon" (pure)',     note: 'No glide' },
    { symbol: '/yː/', example: 'muur /myːr/',      approx: 'no English equiv.',       note: 'Say "ee" with rounded lips (= French "u")' },
    { symbol: '/ə/',  example: 'de /də/',           approx: 'a in "about"',            note: 'Schwa — neutral, unstressed' },
    { symbol: '/œy/',  example: 'huis /hœys/',     approx: 'no English equiv.',       note: 'Unique Dutch diphthong' },
    { symbol: '/ɛi/',  example: 'mijn /mɛin/',     approx: 'ay in "say" (lower start)',note: 'Diphthong: eh → ee' },
    { symbol: '/ɑu/',  example: 'blauw /blɑu/',    approx: 'ow in "now"',             note: 'Similar to English' },
  ],
}
