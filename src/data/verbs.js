/**
 * Dutch verb data
 *
 * Schema per verb:
 * {
 *   infinitive: string          — Dutch infinitive form
 *   ipa: string                 — IPA transcription of infinitive
 *   english: string             — English translation(s)
 *   type: 'regular' | 'irregular' | 'strong'
 *   aux: 'hebben' | 'zijn'      — auxiliary for perfect tense
 *   note: string                — pedagogical note shown in UI
 *   present: ConjRow[]          — present tense (tegenwoordige tijd)
 *   past: ConjRow[]             — simple past (verleden tijd)
 *   participle: string          — past participle form
 *   participle_ipa: string      — IPA for past participle
 * }
 *
 * ConjRow: { pronoun: string, form: string, ipa: string }
 *   form may contain ' / ' to indicate accepted variants (e.g. 'wilt / wil')
 *
 * IPA conventions used throughout:
 *   /slashes/  = broad phonemic transcription
 *   ˈ          = primary stress (before stressed syllable)
 *   ː          = long vowel
 *   ə          = schwa (very common in Dutch -en endings)
 */

export const VERBS = {
  // ─── Core / auxiliary ────────────────────────────────────────────────────

  zijn: {
    infinitive: 'zijn',
    ipa: '/zɛin/',
    english: 'to be',
    type: 'irregular',
    aux: 'zijn',
    note: 'The most important Dutch verb. Highly irregular — must be memorised entirely. Used as an auxiliary for the perfect tense with motion and state-change verbs.',
    present: [
      { pronoun: 'ik',          form: 'ben',   ipa: '/bɛn/'  },
      { pronoun: 'jij/je',      form: 'bent',  ipa: '/bɛnt/' },
      { pronoun: 'hij/zij/het', form: 'is',    ipa: '/ɪs/'   },
      { pronoun: 'wij/we',      form: 'zijn',  ipa: '/zɛin/' },
      { pronoun: 'jullie',      form: 'zijn',  ipa: '/zɛin/' },
      { pronoun: 'zij/ze',      form: 'zijn',  ipa: '/zɛin/' },
    ],
    past: [
      { pronoun: 'ik',          form: 'was',   ipa: '/ʋɑs/'    },
      { pronoun: 'jij/je',      form: 'was',   ipa: '/ʋɑs/'    },
      { pronoun: 'hij/zij/het', form: 'was',   ipa: '/ʋɑs/'    },
      { pronoun: 'wij/we',      form: 'waren', ipa: "/ˈʋaːrə/" },
      { pronoun: 'jullie',      form: 'waren', ipa: "/ˈʋaːrə/" },
      { pronoun: 'zij/ze',      form: 'waren', ipa: "/ˈʋaːrə/" },
    ],
    participle:     'geweest',
    participle_ipa: '/xəˈʋeːst/',
  },

  hebben: {
    infinitive: 'hebben',
    ipa: "/ˈhɛbə/",
    english: 'to have',
    type: 'irregular',
    aux: 'hebben',
    note: 'The other essential auxiliary. Used for the perfect tense with most verbs. Also means "to have" in the possessive sense.',
    present: [
      { pronoun: 'ik',          form: 'heb',    ipa: '/hɛb/'    },
      { pronoun: 'jij/je',      form: 'hebt',   ipa: '/hɛbt/'   },
      { pronoun: 'hij/zij/het', form: 'heeft',  ipa: '/heːft/'  },
      { pronoun: 'wij/we',      form: 'hebben', ipa: "/ˈhɛbə/"  },
      { pronoun: 'jullie',      form: 'hebben', ipa: "/ˈhɛbə/"  },
      { pronoun: 'zij/ze',      form: 'hebben', ipa: "/ˈhɛbə/"  },
    ],
    past: [
      { pronoun: 'ik',          form: 'had',    ipa: '/hɑt/'    },
      { pronoun: 'jij/je',      form: 'had',    ipa: '/hɑt/'    },
      { pronoun: 'hij/zij/het', form: 'had',    ipa: '/hɑt/'    },
      { pronoun: 'wij/we',      form: 'hadden', ipa: "/ˈhɑdə/"  },
      { pronoun: 'jullie',      form: 'hadden', ipa: "/ˈhɑdə/"  },
      { pronoun: 'zij/ze',      form: 'hadden', ipa: "/ˈhɑdə/"  },
    ],
    participle:     'gehad',
    participle_ipa: '/xəˈhɑt/',
  },

  worden: {
    infinitive: 'worden',
    ipa: "/ˈʋɔrdə/",
    english: 'to become / to be (passive)',
    type: 'irregular',
    aux: 'zijn',
    note: 'Used both as "to become" and to form the passive voice. In the perfect tense uses zijn.',
    present: [
      { pronoun: 'ik',          form: 'word',   ipa: '/ʋɔrt/'   },
      { pronoun: 'jij/je',      form: 'wordt',  ipa: '/ʋɔrt/'   },
      { pronoun: 'hij/zij/het', form: 'wordt',  ipa: '/ʋɔrt/'   },
      { pronoun: 'wij/we',      form: 'worden', ipa: "/ˈʋɔrdə/" },
      { pronoun: 'jullie',      form: 'worden', ipa: "/ˈʋɔrdə/" },
      { pronoun: 'zij/ze',      form: 'worden', ipa: "/ˈʋɔrdə/" },
    ],
    past: [
      { pronoun: 'ik',          form: 'werd',   ipa: '/ʋɛrt/'   },
      { pronoun: 'jij/je',      form: 'werd',   ipa: '/ʋɛrt/'   },
      { pronoun: 'hij/zij/het', form: 'werd',   ipa: '/ʋɛrt/'   },
      { pronoun: 'wij/we',      form: 'werden', ipa: "/ˈʋɛrdə/" },
      { pronoun: 'jullie',      form: 'werden', ipa: "/ˈʋɛrdə/" },
      { pronoun: 'zij/ze',      form: 'werden', ipa: "/ˈʋɛrdə/" },
    ],
    participle:     'geworden',
    participle_ipa: '/xəˈʋɔrdə/',
  },

  // ─── Modal verbs ─────────────────────────────────────────────────────────

  kunnen: {
    infinitive: 'kunnen',
    ipa: "/ˈkʏnə/",
    english: 'to be able to / can',
    type: 'irregular',
    aux: 'hebben',
    note: 'Modal verb — always followed by an infinitive. Note: ik kan (not *ik kun) — the singular is irregular.',
    present: [
      { pronoun: 'ik',          form: 'kan',    ipa: '/kɑn/'   },
      { pronoun: 'jij/je',      form: 'kunt / kan', ipa: '/kʏnt/' },
      { pronoun: 'hij/zij/het', form: 'kan',    ipa: '/kɑn/'   },
      { pronoun: 'wij/we',      form: 'kunnen', ipa: "/ˈkʏnə/" },
      { pronoun: 'jullie',      form: 'kunnen', ipa: "/ˈkʏnə/" },
      { pronoun: 'zij/ze',      form: 'kunnen', ipa: "/ˈkʏnə/" },
    ],
    past: [
      { pronoun: 'ik',          form: 'kon',    ipa: '/kɔn/'    },
      { pronoun: 'jij/je',      form: 'kon',    ipa: '/kɔn/'    },
      { pronoun: 'hij/zij/het', form: 'kon',    ipa: '/kɔn/'    },
      { pronoun: 'wij/we',      form: 'konden', ipa: "/ˈkɔndə/" },
      { pronoun: 'jullie',      form: 'konden', ipa: "/ˈkɔndə/" },
      { pronoun: 'zij/ze',      form: 'konden', ipa: "/ˈkɔndə/" },
    ],
    participle:     'gekund',
    participle_ipa: '/xəˈkʏnt/',
  },

  willen: {
    infinitive: 'willen',
    ipa: "/ˈʋɪlə/",
    english: 'to want',
    type: 'irregular',
    aux: 'hebben',
    note: 'Modal verb. ik wil (singular) vs willen (plural). Past tense has two accepted forms: wilde and wou.',
    present: [
      { pronoun: 'ik',          form: 'wil',         ipa: '/ʋɪl/'   },
      { pronoun: 'jij/je',      form: 'wilt / wil',  ipa: '/ʋɪlt/'  },
      { pronoun: 'hij/zij/het', form: 'wil',         ipa: '/ʋɪl/'   },
      { pronoun: 'wij/we',      form: 'willen',      ipa: "/ˈʋɪlə/" },
      { pronoun: 'jullie',      form: 'willen',      ipa: "/ˈʋɪlə/" },
      { pronoun: 'zij/ze',      form: 'willen',      ipa: "/ˈʋɪlə/" },
    ],
    past: [
      { pronoun: 'ik',          form: 'wilde / wou',    ipa: "/ˈʋɪldə/" },
      { pronoun: 'jij/je',      form: 'wilde / wou',    ipa: "/ˈʋɪldə/" },
      { pronoun: 'hij/zij/het', form: 'wilde / wou',    ipa: "/ˈʋɪldə/" },
      { pronoun: 'wij/we',      form: 'wilden / wouden',ipa: "/ˈʋɪldə/" },
      { pronoun: 'jullie',      form: 'wilden / wouden',ipa: "/ˈʋɪldə/" },
      { pronoun: 'zij/ze',      form: 'wilden / wouden',ipa: "/ˈʋɪldə/" },
    ],
    participle:     'gewild',
    participle_ipa: '/xəˈʋɪlt/',
  },

  mogen: {
    infinitive: 'mogen',
    ipa: "/ˈmoːxə/",
    english: 'to be allowed / may',
    type: 'irregular',
    aux: 'hebben',
    note: 'Modal verb for permission. "Mag ik...?" = "May I...?" Essential for polite requests.',
    present: [
      { pronoun: 'ik',          form: 'mag',   ipa: '/mɑx/'    },
      { pronoun: 'jij/je',      form: 'mag',   ipa: '/mɑx/'    },
      { pronoun: 'hij/zij/het', form: 'mag',   ipa: '/mɑx/'    },
      { pronoun: 'wij/we',      form: 'mogen', ipa: "/ˈmoːxə/" },
      { pronoun: 'jullie',      form: 'mogen', ipa: "/ˈmoːxə/" },
      { pronoun: 'zij/ze',      form: 'mogen', ipa: "/ˈmoːxə/" },
    ],
    past: [
      { pronoun: 'ik',          form: 'mocht',   ipa: '/mɔxt/'    },
      { pronoun: 'jij/je',      form: 'mocht',   ipa: '/mɔxt/'    },
      { pronoun: 'hij/zij/het', form: 'mocht',   ipa: '/mɔxt/'    },
      { pronoun: 'wij/we',      form: 'mochten', ipa: "/ˈmɔxtə/"  },
      { pronoun: 'jullie',      form: 'mochten', ipa: "/ˈmɔxtə/"  },
      { pronoun: 'zij/ze',      form: 'mochten', ipa: "/ˈmɔxtə/"  },
    ],
    participle:     'gemogen',
    participle_ipa: '/xəˈmoːxə/',
  },

  // ─── Regular verbs ───────────────────────────────────────────────────────

  werken: {
    infinitive: 'werken',
    ipa: "/ˈʋɛrkə/",
    english: 'to work',
    type: 'regular',
    aux: 'hebben',
    note: "Model regular verb. Stem = werk. Past tense: werkte (k is in 't kofschip). Perfect: heeft gewerkt.",
    present: [
      { pronoun: 'ik',          form: 'werk',   ipa: '/ʋɛrk/'   },
      { pronoun: 'jij/je',      form: 'werkt',  ipa: '/ʋɛrkt/'  },
      { pronoun: 'hij/zij/het', form: 'werkt',  ipa: '/ʋɛrkt/'  },
      { pronoun: 'wij/we',      form: 'werken', ipa: "/ˈʋɛrkə/" },
      { pronoun: 'jullie',      form: 'werken', ipa: "/ˈʋɛrkə/" },
      { pronoun: 'zij/ze',      form: 'werken', ipa: "/ˈʋɛrkə/" },
    ],
    past: [
      { pronoun: 'ik',          form: 'werkte',  ipa: "/ˈʋɛrktə/" },
      { pronoun: 'jij/je',      form: 'werkte',  ipa: "/ˈʋɛrktə/" },
      { pronoun: 'hij/zij/het', form: 'werkte',  ipa: "/ˈʋɛrktə/" },
      { pronoun: 'wij/we',      form: 'werkten', ipa: "/ˈʋɛrktə/" },
      { pronoun: 'jullie',      form: 'werkten', ipa: "/ˈʋɛrktə/" },
      { pronoun: 'zij/ze',      form: 'werkten', ipa: "/ˈʋɛrktə/" },
    ],
    participle:     'gewerkt',
    participle_ipa: '/xəˈʋɛrkt/',
  },

  leren: {
    infinitive: 'leren',
    ipa: "/ˈleːrə/",
    english: 'to learn / to teach',
    type: 'regular',
    aux: 'hebben',
    note: "Stem = leer. Past: leerde (r not in 't kofschip → -de). Note: leren means both 'to learn' AND 'to teach'.",
    present: [
      { pronoun: 'ik',          form: 'leer',  ipa: '/leːr/'   },
      { pronoun: 'jij/je',      form: 'leert', ipa: '/leːrt/'  },
      { pronoun: 'hij/zij/het', form: 'leert', ipa: '/leːrt/'  },
      { pronoun: 'wij/we',      form: 'leren', ipa: "/ˈleːrə/" },
      { pronoun: 'jullie',      form: 'leren', ipa: "/ˈleːrə/" },
      { pronoun: 'zij/ze',      form: 'leren', ipa: "/ˈleːrə/" },
    ],
    past: [
      { pronoun: 'ik',          form: 'leerde',  ipa: "/ˈleːrdə/" },
      { pronoun: 'jij/je',      form: 'leerde',  ipa: "/ˈleːrdə/" },
      { pronoun: 'hij/zij/het', form: 'leerde',  ipa: "/ˈleːrdə/" },
      { pronoun: 'wij/we',      form: 'leerden', ipa: "/ˈleːrdə/" },
      { pronoun: 'jullie',      form: 'leerden', ipa: "/ˈleːrdə/" },
      { pronoun: 'zij/ze',      form: 'leerden', ipa: "/ˈleːrdə/" },
    ],
    participle:     'geleerd',
    participle_ipa: '/xəˈleːrt/',
  },

  leven: {
    infinitive: 'leven',
    ipa: "/ˈleːvə/",
    english: 'to live',
    type: 'regular',
    aux: 'hebben',
    note: 'Illustrates the v→f spelling rule: stem = leef (not *leev). Past: leefde.',
    present: [
      { pronoun: 'ik',          form: 'leef',  ipa: '/leːf/'   },
      { pronoun: 'jij/je',      form: 'leeft', ipa: '/leːft/'  },
      { pronoun: 'hij/zij/het', form: 'leeft', ipa: '/leːft/'  },
      { pronoun: 'wij/we',      form: 'leven', ipa: "/ˈleːvə/" },
      { pronoun: 'jullie',      form: 'leven', ipa: "/ˈleːvə/" },
      { pronoun: 'zij/ze',      form: 'leven', ipa: "/ˈleːvə/" },
    ],
    past: [
      { pronoun: 'ik',          form: 'leefde',  ipa: "/ˈleːfdə/" },
      { pronoun: 'jij/je',      form: 'leefde',  ipa: "/ˈleːfdə/" },
      { pronoun: 'hij/zij/het', form: 'leefde',  ipa: "/ˈleːfdə/" },
      { pronoun: 'wij/we',      form: 'leefden', ipa: "/ˈleːfdə/" },
      { pronoun: 'jullie',      form: 'leefden', ipa: "/ˈleːfdə/" },
      { pronoun: 'zij/ze',      form: 'leefden', ipa: "/ˈleːfdə/" },
    ],
    participle:     'geleefd',
    participle_ipa: '/xəˈleːft/',
  },

  kopen: {
    infinitive: 'kopen',
    ipa: "/ˈkoːpə/",
    english: 'to buy',
    type: 'regular',
    aux: 'hebben',
    note: 'Stem = koop. Despite looking regular, has an irregular past: kocht (vowel + consonant change).',
    present: [
      { pronoun: 'ik',          form: 'koop',  ipa: '/koːp/'   },
      { pronoun: 'jij/je',      form: 'koopt', ipa: '/koːpt/'  },
      { pronoun: 'hij/zij/het', form: 'koopt', ipa: '/koːpt/'  },
      { pronoun: 'wij/we',      form: 'kopen', ipa: "/ˈkoːpə/" },
      { pronoun: 'jullie',      form: 'kopen', ipa: "/ˈkoːpə/" },
      { pronoun: 'zij/ze',      form: 'kopen', ipa: "/ˈkoːpə/" },
    ],
    past: [
      { pronoun: 'ik',          form: 'kocht',   ipa: '/kɔxt/'    },
      { pronoun: 'jij/je',      form: 'kocht',   ipa: '/kɔxt/'    },
      { pronoun: 'hij/zij/het', form: 'kocht',   ipa: '/kɔxt/'    },
      { pronoun: 'wij/we',      form: 'kochten', ipa: "/ˈkɔxtə/"  },
      { pronoun: 'jullie',      form: 'kochten', ipa: "/ˈkɔxtə/"  },
      { pronoun: 'zij/ze',      form: 'kochten', ipa: "/ˈkɔxtə/"  },
    ],
    participle:     'gekocht',
    participle_ipa: '/xəˈkɔxt/',
  },

  // ─── Strong / irregular ──────────────────────────────────────────────────

  gaan: {
    infinitive: 'gaan',
    ipa: "/ɣaːn/",
    english: 'to go',
    type: 'irregular',
    aux: 'zijn',
    note: 'Highly irregular. Present stem is ga-, past is ging-. Perfect: is gegaan (motion verb → zijn).',
    present: [
      { pronoun: 'ik',          form: 'ga',   ipa: '/ɣaː/'  },
      { pronoun: 'jij/je',      form: 'gaat', ipa: '/ɣaːt/' },
      { pronoun: 'hij/zij/het', form: 'gaat', ipa: '/ɣaːt/' },
      { pronoun: 'wij/we',      form: 'gaan', ipa: "/ɣaːn/" },
      { pronoun: 'jullie',      form: 'gaan', ipa: "/ɣaːn/" },
      { pronoun: 'zij/ze',      form: 'gaan', ipa: "/ɣaːn/" },
    ],
    past: [
      { pronoun: 'ik',          form: 'ging',   ipa: '/ɣɪŋ/'   },
      { pronoun: 'jij/je',      form: 'ging',   ipa: '/ɣɪŋ/'   },
      { pronoun: 'hij/zij/het', form: 'ging',   ipa: '/ɣɪŋ/'   },
      { pronoun: 'wij/we',      form: 'gingen', ipa: "/ˈɣɪŋə/" },
      { pronoun: 'jullie',      form: 'gingen', ipa: "/ˈɣɪŋə/" },
      { pronoun: 'zij/ze',      form: 'gingen', ipa: "/ˈɣɪŋə/" },
    ],
    participle:     'gegaan',
    participle_ipa: '/xəˈɣaːn/',
  },

  komen: {
    infinitive: 'komen',
    ipa: "/ˈkoːmə/",
    english: 'to come',
    type: 'strong',
    aux: 'zijn',
    note: 'Strong verb. Past: kwam/kwamen (vowel change). Perfect: is gekomen (motion → zijn).',
    present: [
      { pronoun: 'ik',          form: 'kom',   ipa: '/kɔm/'    },
      { pronoun: 'jij/je',      form: 'komt',  ipa: '/kɔmt/'   },
      { pronoun: 'hij/zij/het', form: 'komt',  ipa: '/kɔmt/'   },
      { pronoun: 'wij/we',      form: 'komen', ipa: "/ˈkoːmə/" },
      { pronoun: 'jullie',      form: 'komen', ipa: "/ˈkoːmə/" },
      { pronoun: 'zij/ze',      form: 'komen', ipa: "/ˈkoːmə/" },
    ],
    past: [
      { pronoun: 'ik',          form: 'kwam',   ipa: '/kʋɑm/'    },
      { pronoun: 'jij/je',      form: 'kwam',   ipa: '/kʋɑm/'    },
      { pronoun: 'hij/zij/het', form: 'kwam',   ipa: '/kʋɑm/'    },
      { pronoun: 'wij/we',      form: 'kwamen', ipa: "/ˈkʋaːmə/" },
      { pronoun: 'jullie',      form: 'kwamen', ipa: "/ˈkʋaːmə/" },
      { pronoun: 'zij/ze',      form: 'kwamen', ipa: "/ˈkʋaːmə/" },
    ],
    participle:     'gekomen',
    participle_ipa: '/xəˈkoːmə/',
  },

  zien: {
    infinitive: 'zien',
    ipa: "/ziːn/",
    english: 'to see',
    type: 'strong',
    aux: 'hebben',
    note: 'Strong verb. Present: zie/ziet. Past: zag/zagen (vowel change).',
    present: [
      { pronoun: 'ik',          form: 'zie',  ipa: '/ziː/'  },
      { pronoun: 'jij/je',      form: 'ziet', ipa: '/ziːt/' },
      { pronoun: 'hij/zij/het', form: 'ziet', ipa: '/ziːt/' },
      { pronoun: 'wij/we',      form: 'zien', ipa: "/ziːn/" },
      { pronoun: 'jullie',      form: 'zien', ipa: "/ziːn/" },
      { pronoun: 'zij/ze',      form: 'zien', ipa: "/ziːn/" },
    ],
    past: [
      { pronoun: 'ik',          form: 'zag',   ipa: '/zɑx/'    },
      { pronoun: 'jij/je',      form: 'zag',   ipa: '/zɑx/'    },
      { pronoun: 'hij/zij/het', form: 'zag',   ipa: '/zɑx/'    },
      { pronoun: 'wij/we',      form: 'zagen', ipa: "/ˈzaːxə/" },
      { pronoun: 'jullie',      form: 'zagen', ipa: "/ˈzaːxə/" },
      { pronoun: 'zij/ze',      form: 'zagen', ipa: "/ˈzaːxə/" },
    ],
    participle:     'gezien',
    participle_ipa: '/xəˈziːn/',
  },

  spreken: {
    infinitive: 'spreken',
    ipa: "/ˈspreːkə/",
    english: 'to speak',
    type: 'strong',
    aux: 'hebben',
    note: 'Strong verb. Stem = spreek. Past: sprak/spraken (vowel change). Participle: gesproken.',
    present: [
      { pronoun: 'ik',          form: 'spreek',  ipa: '/spreːk/'   },
      { pronoun: 'jij/je',      form: 'spreekt', ipa: '/spreːkt/'  },
      { pronoun: 'hij/zij/het', form: 'spreekt', ipa: '/spreːkt/'  },
      { pronoun: 'wij/we',      form: 'spreken', ipa: "/ˈspreːkə/" },
      { pronoun: 'jullie',      form: 'spreken', ipa: "/ˈspreːkə/" },
      { pronoun: 'zij/ze',      form: 'spreken', ipa: "/ˈspreːkə/" },
    ],
    past: [
      { pronoun: 'ik',          form: 'sprak',   ipa: '/sprɑk/'    },
      { pronoun: 'jij/je',      form: 'sprak',   ipa: '/sprɑk/'    },
      { pronoun: 'hij/zij/het', form: 'sprak',   ipa: '/sprɑk/'    },
      { pronoun: 'wij/we',      form: 'spraken', ipa: "/ˈspraːkə/" },
      { pronoun: 'jullie',      form: 'spraken', ipa: "/ˈspraːkə/" },
      { pronoun: 'zij/ze',      form: 'spraken', ipa: "/ˈspraːkə/" },
    ],
    participle:     'gesproken',
    participle_ipa: '/xəˈsproːkə/',
  },

  schrijven: {
    infinitive: 'schrijven',
    ipa: "/ˈsxrɛivə/",
    english: 'to write',
    type: 'strong',
    aux: 'hebben',
    note: 'Strong verb with v→f spelling rule. Stem = schrijf. Past: schreef/schreven (vowel change).',
    present: [
      { pronoun: 'ik',          form: 'schrijf',  ipa: '/sxrɛif/'   },
      { pronoun: 'jij/je',      form: 'schrijft', ipa: '/sxrɛift/'  },
      { pronoun: 'hij/zij/het', form: 'schrijft', ipa: '/sxrɛift/'  },
      { pronoun: 'wij/we',      form: 'schrijven',ipa: "/ˈsxrɛivə/" },
      { pronoun: 'jullie',      form: 'schrijven',ipa: "/ˈsxrɛivə/" },
      { pronoun: 'zij/ze',      form: 'schrijven',ipa: "/ˈsxrɛivə/" },
    ],
    past: [
      { pronoun: 'ik',          form: 'schreef',  ipa: '/sxreːf/'   },
      { pronoun: 'jij/je',      form: 'schreef',  ipa: '/sxreːf/'   },
      { pronoun: 'hij/zij/het', form: 'schreef',  ipa: '/sxreːf/'   },
      { pronoun: 'wij/we',      form: 'schreven', ipa: "/ˈsxreːvə/" },
      { pronoun: 'jullie',      form: 'schreven', ipa: "/ˈsxreːvə/" },
      { pronoun: 'zij/ze',      form: 'schreven', ipa: "/ˈsxreːvə/" },
    ],
    participle:     'geschreven',
    participle_ipa: '/xəˈsxreːvə/',
  },

  lopen: {
    infinitive: 'lopen',
    ipa: "/ˈloːpə/",
    english: 'to walk / to run',
    type: 'strong',
    aux: 'zijn',
    note: 'Stem = loop (long vowel preserved). Past: liep/liepen (strong — vowel change). Perfect uses zijn (motion verb).',
    present: [
      { pronoun: 'ik',          form: 'loop',  ipa: '/loːp/'   },
      { pronoun: 'jij/je',      form: 'loopt', ipa: '/loːpt/'  },
      { pronoun: 'hij/zij/het', form: 'loopt', ipa: '/loːpt/'  },
      { pronoun: 'wij/we',      form: 'lopen', ipa: "/ˈloːpə/" },
      { pronoun: 'jullie',      form: 'lopen', ipa: "/ˈloːpə/" },
      { pronoun: 'zij/ze',      form: 'lopen', ipa: "/ˈloːpə/" },
    ],
    past: [
      { pronoun: 'ik',          form: 'liep',   ipa: '/lip/'    },
      { pronoun: 'jij/je',      form: 'liep',   ipa: '/lip/'    },
      { pronoun: 'hij/zij/het', form: 'liep',   ipa: '/lip/'    },
      { pronoun: 'wij/we',      form: 'liepen', ipa: "/ˈlipə/"  },
      { pronoun: 'jullie',      form: 'liepen', ipa: "/ˈlipə/"  },
      { pronoun: 'zij/ze',      form: 'liepen', ipa: "/ˈlipə/"  },
    ],
    participle:     'gelopen',
    participle_ipa: '/xəˈloːpə/',
  },
}

/** Flat array of all verb keys — useful for iteration */
export const VERB_KEYS = Object.keys(VERBS)

/** Verbs grouped by type */
export const VERB_GROUPS = {
  core:     ['zijn', 'hebben', 'worden'],
  modals:   ['kunnen', 'willen', 'mogen'],
  regular:  ['werken', 'leren', 'leven', 'kopen'],
  strong:   ['gaan', 'komen', 'zien', 'spreken', 'schrijven', 'lopen'],
}
