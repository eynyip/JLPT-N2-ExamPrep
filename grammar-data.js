// ============================================================
//  N2 GRAMMAR DATA
//  To add a new unit: copy a block below, increment the id,
//  set unit:'Unit X-X', and fill in all fields.
//  Last id used: 194
// ============================================================

const GRAMMAR = [

  // ════════════════════════════════════════════
  //  UNIT 1-1  (2026/3/21)
  //  Patterns: からすると, くせに, げ, といえば, にしては
  // ════════════════════════════════════════════

  { id:1, unit:'Unit 1-1', pattern:'〜からすると', english:'Judging from / From the standpoint of',
    meaning:'Used to express a judgment based on evidence, or to state an opinion from a certain standpoint. Expresses a subjective judgment.',
    structure:'[名詞] ＋ からすると',
    examples:[
      { jp:'あの話し方からすると、彼は東京の人ではないようだ。', en:'Judging from his way of speaking, he doesn\'t seem to be from Tokyo.' },
      { jp:'親の立場からすると、子供の安全が一番の心配だ。', en:'From the parents\' standpoint, the child\'s safety is the biggest concern.' }
    ],
    note:'More inference-focused than 〜から見ると. Often used for subjective judgments.',
    compareTo:'〜から見ると (similar, but 〜からすると has a stronger inference/judgment nuance)'
  },
  { id:2, unit:'Unit 1-1', pattern:'〜くせに', english:'Despite / Although (negative tone)',
    meaning:'Used to express blame, criticism, or contempt. Has a stronger negative connotation than のに.',
    structure:'[動詞・い形・な形・名詞(の)] の普通形 ＋ くせに',
    examples:[
      { jp:'彼は自分では何もしないくせに、文句ばかり言う。', en:'Despite the fact that he never does anything, he always complains.' },
      { jp:'本当は好きなくせに、興味がないふりをしている。', en:'Despite actually liking it, they are pretending to be uninterested.' }
    ],
    note:'⚠️ Not normally used for oneself (though may be used for self-deprecation). Carries a critical or blaming tone.',
    compareTo:'〜のに (surprise/dissatisfaction), but 〜くせに adds contempt or blame toward the subject'
  },
  { id:3, unit:'Unit 1-1', pattern:'〜げ', english:'Looks / Seems (from appearance)',
    meaning:'A suffix indicating someone looks or seems to be in a certain state, based on their appearance or expression.',
    structure:'[い形(語幹)・な形(語幹)] ＋ げ',
    examples:[
      { jp:'彼は何か辛げな表情をしていた。', en:'He had a look on his face that seemed painful.' },
      { jp:'多くの人が不安げに消火活動を見守っていた。', en:'Many people were watching the firefighting efforts anxiously.' }
    ],
    note:'⚠️ Not used for one\'s own emotions. Slightly more formal than 〜そうだ. Often attached to emotion words (悲し、不安 etc.).',
    compareTo:'〜そうだ (similar, but 〜げ is more formal/literary)'
  },
  { id:4, unit:'Unit 1-1', pattern:'〜といえば', english:'Speaking of / If you say',
    meaning:'Used to bring up a related topic, or when something mentioned reminds you of something else.',
    structure:'[名詞・普通形] ＋ といえば',
    examples:[
      { jp:'日本料理といえば、やはり寿司が一番有名だろう。', en:'Speaking of Japanese food, sushi is probably the most famous.' },
      { jp:'このアパートは不便だといえば不便だが、家賃が安いのが魅力だ。', en:'If you say this apartment is inconvenient, it is, but the low rent is its appeal.' }
    ],
    note:'Useful for adding new but related information to a conversation. Works like a chain-of-association topic shift.',
    compareTo:'〜と言うと ≒ same; but 〜といえば is better for chaining associated topics'
  },
  { id:5, unit:'Unit 1-1', pattern:'〜にしては', english:'For / Considering',
    meaning:'Used when actual results differ from what would normally be expected given a certain standard.',
    structure:'[名詞・動詞普通形] ＋ にしては',
    examples:[
      { jp:'初めて作った料理にしては、とてもおいしくできた。', en:'Considering it\'s the first time I\'ve cooked this, it turned out very tasty.' },
      { jp:'彼は日本に10年も住んでいるにしては、日本語があまり上手ではない。', en:'For someone who has lived in Japan for 10 years, his Japanese isn\'t very good.' }
    ],
    note:'Often followed by a concrete number or name. The result is usually unexpected — better or worse than expected.',
    compareTo:'〜わりに (similar meaning, but にしては focuses more on a specific benchmark)'
  },

  // ════════════════════════════════════════════
  //  UNIT 1-1 continued
  //  Patterns: にもかかわらず, もしない, をめぐって
  // ════════════════════════════════════════════

  { id:6, unit:'Unit 1-1', pattern:'〜にもかかわらず', english:'Despite / In spite of',
    meaning:'Formal expression for "despite" or "regardless of." The outcome is opposite to what the situation would suggest.',
    structure:'[普通形(な形/名詞:だ)] ＋ にもかかわらず',
    examples:[
      { jp:'悪天候にもかかわらず、多くの観客が集まった。', en:'Despite the bad weather, a large audience gathered.' },
      { jp:'あまり勉強しなかったにもかかわらず、テストの成績はよかった。', en:'Despite not having studied much, I did well in the test.' }
    ],
    note:'More formal than 〜のに. Indicates a result clearly opposite to what was expected.',
    compareTo:'〜のに (same meaning, but にもかかわらず is more formal/written)'
  },
  { id:7, unit:'Unit 1-1', pattern:'〜もしない', english:'Not even / Without even',
    meaning:'Emphasizes that someone does not do something at all. Often carries a tone of surprise or criticism.',
    structure:'[動詞ます形(〜ます)] ＋ もしない',
    examples:[
      { jp:'彼は私の顔を見もしないで、部屋を出て行った。', en:'He left the room without even looking at my face.' },
      { jp:'自分で調べもしないで、すぐに人に聞くのは良くない。', en:'It\'s not good to ask others without even trying to look it up yourself.' }
    ],
    note:'Emphasis pattern. Heightens the sense of complete negation or surprising omission.',
    compareTo:'〜もせずに (similar; もしない is slightly stronger in emphasis)'
  },
  { id:8, unit:'Unit 1-1', pattern:'〜をめぐって', english:'Concerning / Surrounding (a dispute)',
    meaning:'Used when multiple people or groups are arguing, competing, or actively discussing a specific issue.',
    structure:'[名詞] ＋ をめぐって',
    examples:[
      { jp:'新しい空港の建設をめぐって、住民たちの意見が分かれている。', en:'Opinions among residents are divided concerning the construction of the new airport.' },
      { jp:'親の遺産をめぐって、兄弟で裁判になった。', en:'The siblings went to court over their parents\' inheritance.' }
    ],
    note:'Implies active conflict or debate, not just a topic of discussion.',
    compareTo:'〜について (neutral discussion); をめぐって implies conflict/tension'
  },

  // ════════════════════════════════════════════
  //  UNIT 1-2  (2026/4/11)
  //  Patterns: 一方で, かいがあって, っこない,
  //            というものは, どころではない, はさておき,
  //            はもとより, を抜きに
  // ════════════════════════════════════════════

  { id:9, unit:'Unit 1-2', pattern:'〜一方(で)', english:'On the one hand / While / At the same time',
    meaning:'Describes two contrasting aspects of a situation, or two things happening simultaneously.',
    structure:'[普通形] ＋ 一方(で)',
    examples:[
      { jp:'この仕事は給料がいい一方で、自由な時間がほとんどない。', en:'While this job pays well, on the other hand there is almost no free time.' },
      { jp:'子供が減る一方で、高齢者の数は増え続けている。', en:'While the number of children is decreasing, the number of elderly keeps increasing.' }
    ],
    note:'Can also mean "keeps getting more/less" when used alone (減る一方 = keeps decreasing).',
    compareTo:'〜反面 (similar contrast, but 反面 implies the two sides are contradictory qualities of the same thing)'
  },
  { id:10, unit:'Unit 1-2', pattern:'〜かいがあって', english:'It was worth... / Thanks to... (positive result)',
    meaning:'Expresses that an effort or action has led to the expected positive result.',
    structure:'[動詞た形・名詞(の)] ＋ かいがあって',
    examples:[
      { jp:'毎日練習したかいがあって、試合に勝つことができた。', en:'It was worth practicing every day because we were able to win the match.' },
      { jp:'手術のかいがあって、祖父の病気はすっかり良くなった。', en:'Thanks to the surgery, my grandfather\'s illness has completely recovered.' }
    ],
    note:'⚠️ Only used for positive/good results. Cannot be used when the outcome is bad.',
    compareTo:'〜おかげで (similar positive result, but かいがあって emphasizes the effort was justified)'
  },
  { id:11, unit:'Unit 1-2', pattern:'〜っこない', english:'No way / Definitely not (colloquial)',
    meaning:'A strong, colloquial negation meaning "there\'s no way" or "it\'s impossible."',
    structure:'[動詞ます形(〜ます)] ＋ っこない',
    examples:[
      { jp:'こんなに難しい本、一日で読み終えられっこない。', en:'There\'s no way I can finish reading such a difficult book in one day.' },
      { jp:'彼に言ったって、信じてくれっこないよ。', en:'Even if you tell him, there\'s no way he\'ll believe you.' }
    ],
    note:'⚠️ Casual expression. Avoid using with superiors (目上の人). Implies 100% impossibility.',
    compareTo:'〜わけがない (same meaning, but more neutral register); っこない is more colloquial/emphatic'
  },
  { id:12, unit:'Unit 1-2', pattern:'〜というものは', english:'Something like... / ...is a thing that...',
    meaning:'Used when defining the essence or general nature of something. Makes a philosophical or general statement.',
    structure:'[名詞] ＋ というものは',
    examples:[
      { jp:'人生というものは、思い通りにいかないことが多い。', en:'Life is something that often doesn\'t go as planned.' },
      { jp:'言葉というものは、時代とともに変化していくものだ。', en:'Language is a thing that changes with the times.' }
    ],
    note:'Often followed by ものだ or ものではない at the end. Used to make general truths or philosophical observations.',
    compareTo:'〜というものだ (similar; というものは sets up the topic, then describes its nature)'
  },
  { id:13, unit:'Unit 1-2', pattern:'〜どころではない', english:'Far from / Not the time for / Out of the question',
    meaning:'Indicates that a situation is so extreme/busy that doing something else is completely out of the question.',
    structure:'[名詞・動詞普通形] ＋ どころではない',
    examples:[
      { jp:'仕事が忙しくて、旅行に行くどころではない。', en:'I\'m so busy with work that traveling is out of the question.' },
      { jp:'風邪がひどくて、食事どころではない。', en:'My cold is so bad that I\'m in no state to even eat.' }
    ],
    note:'The situation described is extreme — far worse than normal.',
    compareTo:'〜わけではない (just denies something); どころではない implies the situation is severe'
  },
  { id:14, unit:'Unit 1-2', pattern:'〜はさておき', english:'Setting aside / Aside from',
    meaning:'Temporarily sets aside one topic to move on to a more important or immediate one.',
    structure:'[名詞] ＋ はさておき',
    examples:[
      { jp:'冗談はさておき、本題に入りましょう。', en:'Jokes aside, let\'s get to the main point.' },
      { jp:'費用はさておき、まずはどこに行きたいか決めましょう。', en:'Setting aside the cost, let\'s first decide where we want to go.' }
    ],
    note:'Acknowledges the topic, then redirects. The set-aside topic is not ignored — just prioritized later.',
    compareTo:'〜はともかく (similar; はさておき implies "put it aside for now"; はともかく implies "even if we ignore it")'
  },
  { id:15, unit:'Unit 1-2', pattern:'〜はもとより', english:'Needless to say / Not only... but also (formal)',
    meaning:'Formal way of saying "not only A, but also B." A is taken for granted; B adds further emphasis.',
    structure:'[名詞] ＋ はもとより',
    examples:[
      { jp:'彼は英語はもとより、フランス語も中国語も話せる。', en:'Needless to say English, he can also speak French and Chinese.' },
      { jp:'この病気は本人はもとより、家族にとってもつらいものだ。', en:'This illness is painful not only for the person themselves but also for their family.' }
    ],
    note:'More formal than はもちろん. A (the first item) is assumed/obvious; B is the added point.',
    compareTo:'〜はもちろん (same meaning, slightly less formal)'
  },
  { id:16, unit:'Unit 1-2', pattern:'〜を抜きに(して)', english:'Without / Leaving out / Excluding',
    meaning:'Doing something without including a necessary or important element.',
    structure:'[名詞] ＋ を抜きに(して)',
    examples:[
      { jp:'お世辞を抜きにして、あなたの絵は素晴らしい。', en:'Flattery aside, your painting is wonderful.' },
      { jp:'田中さんを抜きに、このプロジェクトは進められない。', en:'We cannot proceed with this project without Mr. Tanaka.' }
    ],
    note:'Implies that the excluded element is normally necessary or expected.',
    compareTo:'〜なしに (similar; を抜きに has a nuance of "consciously removing" something important)'
  },

  // ════════════════════════════════════════════
  //  UNIT 2-1  (2026/4/11 continued)
  //  Patterns: やら〜やら, か〜ないかのうちに, ばかりか,
  //            ずにはいられない, 以上は, 折に, からして, 次第
  // ════════════════════════════════════════════

  { id:17, unit:'Unit 2-1', pattern:'〜やら〜やら', english:'...and... / Such things as... (overwhelmed listing)',
    meaning:'Used to list examples that are causing confusion, busyness, or difficulty. Implies there are even more things.',
    structure:'[名詞 / 動詞辞書形 / い形容詞] ＋ やら',
    examples:[
      { jp:'宿題やら仕事やらで、今週は寝る暇もない。', en:'With homework, work, and other things, I have no time to sleep this week.' },
      { jp:'財布を落とすやら雨に降られるやら、散々な一日だった。', en:'What with losing my wallet and getting rained on, it was a terrible day.' }
    ],
    note:'Conveys the speaker\'s confusion or overwhelm. Used in negative/stressful contexts.',
    compareTo:'〜や〜など (neutral listing); やら〜やら adds a nuance of chaos or stress'
  },
  { id:18, unit:'Unit 2-1', pattern:'〜か〜ないかのうちに', english:'No sooner than / Just as',
    meaning:'Used when the next action occurs almost simultaneously with the end of the first.',
    structure:'[動詞辞書形/た形] ＋ か ＋ [動詞ない形] ＋ かのうちに',
    examples:[
      { jp:'授業が終わるか終わらないかのうちに、彼は教室を飛び出した。', en:'No sooner had the class ended than he rushed out of the classroom.' },
      { jp:'布団に入るか入らないかのうちに、眠ってしまった。', en:'I fell asleep almost as soon as I got into bed.' }
    ],
    note:'⚠️ Cannot be followed by volitional/request sentences. Emphasizes the simultaneous/instantaneous nature.',
    compareTo:'〜たとたん (sudden change after something); 〜かのうちに emphasizes "barely had time to finish"'
  },
  { id:19, unit:'Unit 2-1', pattern:'〜ばかりか', english:'Not only... but also',
    meaning:'Adds something even more significant to what is already stated.',
    structure:'[普通形(な形-な/である・名詞-である)] ＋ ばかりか',
    examples:[
      { jp:'彼は英語ばかりか、中国語もペラペラだ。', en:'He is fluent not only in English but also in Chinese.' },
      { jp:'この薬は効かないばかりか、副作用が出ることもある。', en:'This medicine is not only ineffective but can also cause side effects.' }
    ],
    note:'Both clauses must have the same polarity (both positive or both negative).',
    compareTo:'〜だけでなく (similar, but ばかりか is more formal and the B part is more surprising/emphatic)'
  },
  { id:20, unit:'Unit 2-1', pattern:'〜ずにはいられない', english:'Cannot help but... / Can\'t resist...',
    meaning:'Used when the speaker cannot suppress a feeling or desire — they naturally do it involuntarily.',
    structure:'[動詞ない形(〜ない)] ＋ ずにはいられない (する→せずには)',
    examples:[
      { jp:'隣の人の話が面白くて、笑わずにはいられない。', en:'I can\'t help but laugh because what the person next to me is saying is so funny.' },
      { jp:'あの映画を見たら、だれもが感動せずにはいられないだろう。', en:'Anyone who sees that movie will not be able to help being moved.' }
    ],
    note:'Subject is basically the speaker. For others, add 〜ようだ or 〜らしい. Slightly more formal/literary.',
    compareTo:'〜ないではいられない (same meaning, slightly more spoken)'
  },
  { id:21, unit:'Unit 2-1', pattern:'〜以上(は)', english:'Since / Now that / Given that',
    meaning:'Expresses a strong determination, judgment, or obligation based on a certain situation.',
    structure:'[普通形(な形-である/名詞-である)] ＋ 以上(は)',
    examples:[
      { jp:'日本で働く以上、敬語を覚えなければならない。', en:'Since you work in Japan, you must learn honorifics.' },
      { jp:'引き受けた以上、最後まで責任を持ってやり遂げるつもりだ。', en:'Now that I\'ve accepted the task, I intend to carry it out responsibly to the end.' }
    ],
    note:'Often followed by べきだ, なければならない, つもりだ — strong will or obligation.',
    compareTo:'〜からには (similar; 以上 is based more on objective situations, からには is slightly more personal)'
  },
  { id:22, unit:'Unit 2-1', pattern:'〜折に(は)', english:'When / On the occasion of (formal)',
    meaning:'Formal way to say "when" or "on the occasion of." Often carries a nuance of a good/convenient opportunity.',
    structure:'[名詞の / 動詞連体形] ＋ 折に',
    examples:[
      { jp:'次に来日された折に、ぜひ弊社にお立ち寄りください。', en:'The next time you come to Japan, please feel free to stop by our office.' },
      { jp:'先日お会いした折に、お話しした件についてご報告します。', en:'I would like to report on the matter we discussed when we met the other day.' }
    ],
    note:'Used in formal letters and business communication. Not for trivial daily habits.',
    compareTo:'〜際に (similar, formal); 折に sometimes implies a lucky/good timing'
  },
  { id:23, unit:'Unit 2-1', pattern:'〜からして', english:'Judging from / Even... (inference from one aspect)',
    meaning:'Judges the whole from one part. "Even just looking at X, you can tell Y." Often used for negative assessments.',
    structure:'[名詞] ＋ からして',
    examples:[
      { jp:'あの店は看板の文字からして、入る気が起きない。', en:'Judging from even the lettering on the sign, I don\'t feel like going into that restaurant.' },
      { jp:'彼の態度は、挨拶の仕方からして失礼だ。', en:'His attitude is rude, starting with the way he greets people.' }
    ],
    note:'Often used for negative evaluations. "Even at the most basic level, it\'s bad."',
    compareTo:'〜からすると (similar but からして implies "starting from this one thing, everything is wrong")'
  },
  { id:24, unit:'Unit 2-1', pattern:'〜次第(しだい)', english:'As soon as / Immediately after',
    meaning:'Expresses that an action will be taken immediately after something is completed.',
    structure:'[動詞ます形(〜ます)] ＋ 次第',
    examples:[
      { jp:'資料ができ次第、メールでお送りいたします。', en:'As soon as the materials are ready, I will send them via email.' },
      { jp:'準備が整い次第、会議を始めましょう。', en:'Let\'s start the meeting as soon as the preparations are complete.' }
    ],
    note:'Cannot be used for past events. Forward-looking only. More formal than 〜たらすぐ.',
    compareTo:'〜たらすぐ (similar, but more casual); 次第 is more formal and implies immediacy'
  },

  // ════════════════════════════════════════════
  //  UNIT 2-2  (2026/4/11 continued)
  //  Patterns: 限り, たいものだ, ないものか,
  //            はともかく, だけまし, きり,
  //            に先立って, っぽい
  // ════════════════════════════════════════════

  { id:25, unit:'Unit 2-2', pattern:'〜限り', english:'As long as / As far as',
    meaning:'Expresses a condition that must continue, or the limits of one\'s knowledge/scope.',
    structure:'[普通形(な形-な/名詞-である)] ＋ 限り',
    examples:[
      { jp:'体が丈夫な限り、現役で働き続けたい。', en:'I want to keep working as long as my body is healthy.' },
      { jp:'私が調べた限りでは、このデータに間違いはありません。', en:'As far as I\'ve researched, there are no mistakes in this data.' }
    ],
    note:'The following sentence often contains words expressing conditions, will, or judgment.',
    compareTo:'〜うちに (time limit before change); 限り focuses on a continuing condition'
  },
  { id:26, unit:'Unit 2-2', pattern:'〜たいものだ', english:'Really want to / Truly wish (heartfelt desire)',
    meaning:'Expresses a strong, heartfelt desire or longing — often for something difficult to achieve.',
    structure:'[動詞ます形(〜ます)] ＋ たいものだ',
    examples:[
      { jp:'いつかあんな広い家に住みたいものだ。', en:'I truly wish to live in a spacious house like that someday.' },
      { jp:'自分の店を持つという夢を、いつか実現させたいものだ。', en:'I really want to realize my dream of having my own shop one day.' }
    ],
    note:'⚠️ Not used for direct requests. Expresses longing, not demands.',
    compareTo:'〜たい (simple desire); たいものだ is more emotive and often about long-term wishes'
  },
  { id:27, unit:'Unit 2-2', pattern:'〜ないものか', english:'Can\'t we...? / Is there no way to...?',
    meaning:'Expresses a strong desire for something difficult to happen. Wonders if there\'s any possibility.',
    structure:'[動詞ない形] ＋ ものか / ものだろうか',
    examples:[
      { jp:'この病気は、薬を使わずに治らないものか。', en:'Isn\'t there a way this illness could be cured without using medicine?' },
      { jp:'誰か私の代わりにこの宿題をやってくれないものか。', en:'I wonder if someone could do this homework for me.' }
    ],
    note:'Can also use できないものか (possibility form). Implies the speaker feels it\'s difficult but hopes.',
    compareTo:'〜たいものだ (pure longing); ないものか includes a nuance of looking for a solution/way'
  },
  { id:28, unit:'Unit 2-2', pattern:'〜はともかく', english:'Setting aside / Regardless of',
    meaning:'Acknowledges A may have issues, but shifts focus to the more important or relevant point B.',
    structure:'[名詞] ＋ (は)ともかく',
    examples:[
      { jp:'値段はともかく、この鞄は質がとても良い。', en:'Setting the price aside, the quality of this bag is very good.' },
      { jp:'勝てるかはともかく、最後まで全力を尽くすことが大切だ。', en:'Regardless of whether we can win, it\'s important to do our best until the end.' }
    ],
    note:'A is acknowledged but temporarily ignored. Unlike はさておき, implies "even if A is an issue, B is still true."',
    compareTo:'〜はさておき (put aside for now); はともかく (even if that\'s the case, B is still true)'
  },
  { id:29, unit:'Unit 2-2', pattern:'〜だけまし', english:'At least / Better than nothing',
    meaning:'Says that although the situation isn\'t ideal, it\'s better than the worst case.',
    structure:'[普通形(な形-な/名詞-だ)] ＋ だけまし',
    examples:[
      { jp:'給料は安くなったが、クビにならなかっただけまし。', en:'My salary decreased, but at least I wasn\'t fired.' },
      { jp:'渋滞で遅れたが、会議に間に合っただけまし。', en:'I was delayed by traffic, but at least I made it in time for the meeting.' }
    ],
    note:'A worse scenario is implied in the background. Used to find comfort in a bad situation.',
    compareTo:'〜ほうがいい (choosing between options); だけまし is about making peace with a bad outcome'
  },
  { id:30, unit:'Unit 2-2', pattern:'〜きり', english:'Since... and no change / Only (and nothing since)',
    meaning:'Describes a state that has continued unchanged since a specific action occurred.',
    structure:'[動詞た形] ＋ きり',
    examples:[
      { jp:'息子は朝「行ってきます」と言ったきり、まだ帰ってこない。', en:'My son left this morning saying "I\'m going," and hasn\'t returned since.' },
      { jp:'その本は一度読んだきり、ずっと本棚に置いたままだ。', en:'I read that book only once and it has been on the shelf ever since.' }
    ],
    note:'N2 focuses on 〜きり meaning "since then, no change." 名詞+きり also means "only."',
    compareTo:'〜まま (also means "left in a state"); きり emphasizes "since that one action, nothing more"'
  },
  { id:31, unit:'Unit 2-2', pattern:'〜に先立って', english:'Prior to / Before (formal preparation)',
    meaning:'Describes an action taken as preparation or in advance of a major event or official occasion.',
    structure:'[名詞] / [動詞辞書形(の)] ＋ に先立って',
    examples:[
      { jp:'映画の公開に先立って、主演俳優の舞台挨拶が行われた。', en:'Prior to the movie\'s release, a stage greeting by the lead actor was held.' },
      { jp:'工事の開始に先立って、近隣住民への説明会が開かれた。', en:'Before starting the construction, an explanatory meeting for local residents was held.' }
    ],
    note:'⚠️ Not used for trivial daily habits. Formal expression for significant events.',
    compareTo:'〜の前に (neutral, for any timing); に先立って is for significant/formal prior actions'
  },
  { id:32, unit:'Unit 2-2', pattern:'〜っぽい', english:'-ish / Looks like / Tends to',
    meaning:'Indicates something has a strong tendency or appearance of a certain quality. Often slightly negative.',
    structure:'[名詞] / [い形(語幹)] / [な形(語幹)] / [ます形] ＋ っぽい',
    examples:[
      { jp:'この靴、デザインはいいけど、少し安っぽく見えるね。', en:'The design of these shoes is nice, but they look a bit cheap.' },
      { jp:'彼は最近、忘れっぽくなっていて困っている。', en:'He\'s become forgetful lately, which is causing problems.' }
    ],
    note:'Mainly spoken/casual. Often implies a negative impression (安っぽい、子供っぽい).',
    compareTo:'〜らしい (positive "true to its nature"); っぽい often implies an unwanted impression'
  },

  // ════════════════════════════════════════════
  //  UNIT 3-1  (2026/5/16 + 2026/6/20)
  //  Patterns: がたい, 得ない, あまり, こととなると,
  //            つつある, ては〜ては, てこそ, というものだ
  // ════════════════════════════════════════════

  { id:33, unit:'Unit 3-1', pattern:'〜がたい', english:'Hard to do / Difficult to... (psychological)',
    meaning:'Used to express that something is psychologically or emotionally hard to do, even if one tries.',
    structure:'[動詞ます形(〜ます)] ＋ がたい',
    examples:[
      { jp:'彼がそんな犯罪を犯したなんて、信じがたい出来事だ。', en:'It is hard to believe that he committed such a crime.' },
      { jp:'幼い頃の思い出の場所は、私にとって手放しがたい大切な家です。', en:'The place full of childhood memories is a precious home that is hard for me to let go of.' }
    ],
    note:'⚠️ Cannot use for lack of ability (×泳げない etc.). Focus is psychological difficulty.',
    compareTo:'〜にくい (physical difficulty); づらい (unpleasant to do); がたい (psychologically near-impossible)'
  },
  { id:34, unit:'Unit 3-1', pattern:'〜得ない', english:'Impossible / Cannot possibly happen',
    meaning:'Expresses that something is objectively impossible — zero possibility based on facts or logic.',
    structure:'[動詞ます形(〜ます)] ＋ 得ない (えない)',
    examples:[
      { jp:'しっかりと準備をしたのだから、今回の計画に失敗はあり得ない。', en:'Since we prepared thoroughly, failure is impossible for this plan.' },
      { jp:'あの真面目な彼が嘘をつくなんて、考え得ないことだ。', en:'It is unthinkable that a serious person like him would tell a lie.' }
    ],
    note:'⚠️ Affirmative is 〜得る (える/うる); Negative is always 〜得ない (えない, never うない).',
    compareTo:'〜わけがない (subjective strong denial); 得ない is objective/logical impossibility'
  },
  { id:35, unit:'Unit 3-1', pattern:'〜あまり', english:'So much that... / Out of extreme...',
    meaning:'Expresses that an extreme emotion or state leads to an unusual or unintended result.',
    structure:'[動詞辞書形・た形 / な形-な / 名詞-の] ＋ あまり (※い形 → nominalize: うれしさのあまり)',
    examples:[
      { jp:'合格の知らせを聞き、うれしさのあまり涙が溢れてしまった。', en:'Upon hearing the news of passing, tears overflowed out of sheer joy.' },
      { jp:'緊張のあまり、面接で自分の名前を言い間違えてしまった。', en:'Out of extreme nervousness, I misspoke my own name during the interview.' }
    ],
    note:'End of sentence often has uncontrollable/unconscious actions or bad results. い形 adjectives need nominalization.',
    compareTo:'〜てたまらない (can\'t stand the feeling); あまり emphasizes the consequence/result of excess'
  },
  { id:36, unit:'Unit 3-1', pattern:'〜こととなると', english:'When it comes to... (sudden attitude change)',
    meaning:'Used to indicate that someone\'s attitude or intensity suddenly changes when a specific topic is brought up.',
    structure:'[名詞-の / 動詞辞書形] ＋ こととなると',
    examples:[
      { jp:'彼は普段はおとなしいが、アニメのこととなると急に早口で喋り出す。', en:'He is usually quiet, but when it comes to anime, he suddenly starts talking fast.' },
      { jp:'お金のこととなると、あの人は途端に厳しくなる。', en:'When it comes to money, that person suddenly becomes very strict.' }
    ],
    note:'The second clause usually describes an unusual, atypical behavior (becomes intense, angry, talkative).',
    compareTo:'〜に関しては (just mentions a topic neutrally); こととなると implies personality/attitude shift'
  },
  { id:37, unit:'Unit 3-1', pattern:'〜つつある', english:'In the process of... / Gradually -ing (formal)',
    meaning:'Expresses the fact that a gradual change is currently in progress.',
    structure:'[動詞ます形(〜ます)] ＋ つつある',
    examples:[
      { jp:'日本の人口は、年々減少しつつある。', en:'The population of Japan is gradually decreasing year by year.' },
      { jp:'医療の進歩により、かつては治らなかった病気も克服されつつある。', en:'With advances in medical care, diseases that were once incurable are now being overcome.' }
    ],
    note:'⚠️ Cannot use with instant/non-gradual actions (食べる、読む). Used for slow changes (増える、減る、変わる).',
    compareTo:'〜ている (general ongoing state); つつある emphasizes gradual change in progress'
  },
  { id:38, unit:'Unit 3-1', pattern:'〜ては(〜ては)', english:'Whenever... / Keeps doing... (repeated pattern)',
    meaning:'Expresses that whenever a certain action occurs, another action always follows — a repeated pattern.',
    structure:'[動詞て形] ＋ は',
    examples:[
      { jp:'雨が降っては止み、降っては止み、すっきりしない天気だ。', en:'Whenever it rains, it stops, then starts again; it\'s an unsettling weather.' },
      { jp:'幼い子供が、引き出しを開けては閉め、開けては閉めして遊んでいる。', en:'A young child is playing by opening and closing the drawer again and again.' }
    ],
    note:'⚠️ Cannot be used for one-time events. Connects two contrasting repeated actions (open→close, write→erase).',
    compareTo:'〜たびに (every time something happens); ては〜ては emphasizes the back-and-forth repetition'
  },
  { id:39, unit:'Unit 3-1', pattern:'〜てこそ', english:'Only after doing... / It is only when...',
    meaning:'Emphasizes that a true value or meaning is realized only after a certain action is taken.',
    structure:'[動詞て形] ＋ こそ',
    examples:[
      { jp:'体は資本だから、健康であってこそ、良い仕事ができる。', en:'The body is your capital, so it is only when you are healthy that you can do good work.' },
      { jp:'冬に雪があってこそ北海道だ。', en:'It\'s only with snow in winter that it truly feels like Hokkaido.' }
    ],
    note:'⚠️ Cannot be used for mere past facts. The speaker makes a strong value assertion.',
    compareTo:'〜て初めて (first time realization); てこそ adds the speaker\'s strong judgment/value claim'
  },
  { id:40, unit:'Unit 3-1', pattern:'〜というものだ', english:'It truly is... / That\'s what you call...',
    meaning:'Used to express the speaker\'s strong assertion, common sense, or the true nature of something.',
    structure:'[普通形(な形・名詞は「だ」省略多)] ＋ というものだ',
    examples:[
      { jp:'プロの歌手がステージで歌詞を忘れるのは、プロ失格というものだ。', en:'For a professional singer to forget the lyrics on stage is naturally a disqualification as a professional.' },
      { jp:'困ったときにいつでも助け合えるのが、本当の友達というものだ。', en:'Being able to help each other whenever you are in trouble is what you truly call a real friend.' }
    ],
    note:'⚠️ Cannot be used for the speaker\'s own personal emotions (×私は悲しいというものだ).',
    compareTo:'〜というものは (sets up the topic/essence); というものだ asserts what something truly IS'
  },


  // 会話 4 · 目標と仕事
  {"id":95,"unit":"会話 4 · 目標と仕事","pattern":"〜こそ","english":"This time for sure","meaning":"Single out a time or person with special emphasis.","structure":"N＋こそ","examples":[{"jp":"今年こそ合格したい。","en":"This year I really want to pass."},{"jp":"今度こそ続けよう。","en":"This time let’s stick with it."}],"note":"Stress the contrast with a previous missed opportunity. Try a New Year’s resolution."},
  {"id":96,"unit":"会話 4 · 目標と仕事","pattern":"〜に向けて","english":"Toward a goal","meaning":"Frame an upcoming goal as the direction of present effort.","structure":"N＋に向けて","examples":[{"jp":"試験に向けて復習する。","en":"I’ll review for the exam."},{"jp":"春に向けて準備が始まった。","en":"Preparations for spring have begun."}],"note":"Name the target first, then a concrete step. Use に向けた before a noun."},
  {"id":97,"unit":"会話 4 · 目標と仕事","pattern":"〜と言われる","english":"People say I am…","meaning":"Describe yourself through other people’s comments.","structure":"引用＋と言われる","examples":[{"jp":"よく慎重だと言われる。","en":"People often say I’m cautious."},{"jp":"友達に声が大きいと言われる。","en":"My friends tell me I’m loud."}],"note":"Mark the speaker with に. Give a short episode to show whether the description fits."},
  {"id":98,"unit":"会話 4 · 目標と仕事","pattern":"〜ことがある","english":"Sometimes do / have done","meaning":"Distinguish occasional behavior from past experience by the verb form.","structure":"V辞書形・Vた＋ことがある","examples":[{"jp":"時々鍵を忘れることがある。","en":"I sometimes forget my keys."},{"jp":"一人で旅をしたことがある。","en":"I have traveled alone before."}],"note":"The dictionary form gives occasional behavior. The past form gives experience. Ask いつ and どこで to follow up."},
  {"id":99,"unit":"会話 4 · 目標と仕事","pattern":"〜始める","english":"Start doing","meaning":"Mark the onset of an action or process.","structure":"Vます stem＋始める","examples":[{"jp":"三月に桜が咲き始める。","en":"Cherry blossoms start opening in March."},{"jp":"来週から仕事を探し始める。","en":"I’ll start job hunting next week."}],"note":"Attach to the stem. Compare 咲き始める with 咲き続ける for continued blooming."},
  {"id":100,"unit":"会話 4 · 目標と仕事","pattern":"〜のことだ","english":"Refers to / means","meaning":"Explain a term by giving its equivalent or definition.","structure":"AとはBのことだ","examples":[{"jp":"就活とは就職活動のことだ。","en":"Shūkatsu means job hunting."},{"jp":"大家とは家を貸す人のことだ。","en":"A landlord is someone who rents out a home."}],"note":"Use とは to introduce an unfamiliar word. Define it in simpler Japanese."},
  {"id":101,"unit":"会話 4 · 目標と仕事","pattern":"〜ことで","english":"By doing","meaning":"Present an action as the means to a result.","structure":"V辞書形＋ことで","examples":[{"jp":"記録することで変化が見える。","en":"Keeping records makes changes visible."},{"jp":"話し合うことで誤解が解けた。","en":"Talking it over cleared up the misunderstanding."}],"note":"Explain the method first, then its effect. ことによって is a more formal alternative."},
  {"id":102,"unit":"会話 4 · 目標と仕事","pattern":"〜につながる","english":"Lead to a result","meaning":"Connect an earlier factor to a later consequence.","structure":"N＋につながる","examples":[{"jp":"小さな努力が自信につながる。","en":"Small efforts build confidence."},{"jp":"確認不足がミスにつながる。","en":"Insufficient checking leads to mistakes."}],"note":"The result can be good or bad. Use につながり to continue a formal sentence."},
  {"id":103,"unit":"会話 4 · 目標と仕事","pattern":"〜づらい","english":"Personally hard to do","meaning":"Describe an action that feels awkward or uncomfortable.","structure":"Vます stem＋づらい","examples":[{"jp":"上司には相談しづらい。","en":"I find it hard to consult my boss."},{"jp":"この靴は歩きづらい。","en":"These shoes are uncomfortable to walk in."}],"note":"Often signals discomfort or reluctance. にくい also covers objective difficulty."},
  {"id":104,"unit":"会話 4 · 目標と仕事","pattern":"〜ずに","english":"Without doing","meaning":"A second action takes place while the first is omitted.","structure":"Vない minus ない＋ずに","examples":[{"jp":"朝食を食べずに出た。","en":"I left without eating breakfast."},{"jp":"相談せずに決めた。","en":"I decided without asking anyone."}],"note":"する becomes せずに and 来る becomes 来ずに（こずに）. In speech try ないで."},

  // 会話 5 · 旅行と接客
  {"id":105,"unit":"会話 5 · 旅行と接客","pattern":"〜に役立つ","english":"Be useful for","meaning":"Identify the task or purpose something helps with.","structure":"N・Vこと＋に役立つ","examples":[{"jp":"記録は復習に役立つ。","en":"Notes help with revision."},{"jp":"散歩は気分転換に役立つ。","en":"Walking helps clear your head."}],"note":"Explain what a habit helps you accomplish. Compare にとって, which identifies whose perspective matters."},
  {"id":106,"unit":"会話 5 · 旅行と接客","pattern":"〜ておく","english":"Prepare in advance / leave as is","meaning":"Take action ahead of time or preserve a useful state.","structure":"Vて＋おく","examples":[{"jp":"地図を調べておく。","en":"I’ll check the map beforehand."},{"jp":"窓は開けておく。","en":"I’ll leave the window open."}],"note":"The second sentence maintains a state. In casual speech 開けておく becomes 開けとく."},
  {"id":107,"unit":"会話 5 · 旅行と接客","pattern":"〜それに","english":"Besides / what’s more","meaning":"Add another point supporting the same view.","structure":"文。それに＋文","examples":[{"jp":"駅が近い。それに静かだ。","en":"The station is close. It’s quiet too."},{"jp":"安い。それに景色もいい。","en":"It’s cheap and the view is good too."}],"note":"Give two reasons to visit a place. それから can also signal the next step in time."},
  {"id":108,"unit":"会話 5 · 旅行と接客","pattern":"〜かどうか","english":"Whether or not","meaning":"Embed a yes-or-no question inside a larger statement.","structure":"普通形＋かどうか","examples":[{"jp":"好みに合うかどうか分からない。","en":"I don’t know whether it suits their taste."},{"jp":"送迎があるかどうか確認した。","en":"I checked whether a shuttle was available."}],"note":"Drop final だ after nouns and na-adjectives. With named alternatives use AかBか."},
  {"id":109,"unit":"会話 5 · 旅行と接客","pattern":"〜まま","english":"With a state unchanged","meaning":"Show that an earlier state continues unchanged.","structure":"Vた・Vない・Nの＋まま","examples":[{"jp":"値札を付けたまま渡した。","en":"I gave it with the price tag still on."},{"jp":"靴のまま入らないで。","en":"Don’t come in with your shoes on."}],"note":"Describe the state that continues during another action. Compare ながら for two ongoing actions."},
  {"id":110,"unit":"会話 5 · 旅行と接客","pattern":"〜でお願いします","english":"I’ll go with this option","meaning":"Tell someone which option you prefer when ordering or arranging a service.","structure":"N＋でお願いします","examples":[{"jp":"支払いはカードでお願いします。","en":"I’ll pay by card, please."},{"jp":"髪型はお任せでお願いします。","en":"I’ll leave the style up to you."}],"note":"Use で to settle on an option. For an item itself try 水をお願いします. For a destination try 駅までお願いします."},
  {"id":111,"unit":"会話 5 · 旅行と接客","pattern":"〜にします","english":"I’ll choose…","meaning":"Announce a choice after weighing alternatives.","structure":"N＋にします","examples":[{"jp":"私はお茶にします。","en":"I’ll have tea."},{"jp":"この髪型にします。","en":"I’ll choose this hairstyle."}],"note":"Ask the group with これにしませんか. Suggest an option to one person with これにしたらどうですか."},
  {"id":112,"unit":"会話 5 · 旅行と接客","pattern":"〜あいにく","english":"Unfortunately, the timing is bad","meaning":"Signal that circumstances prevent you from granting a request.","structure":"あいにく＋事情","examples":[{"jp":"あいにくその日は予定があります。","en":"Unfortunately I have plans that day."},{"jp":"あいにく満室です。","en":"Unfortunately we’re fully booked."}],"note":"Decline an invitation with thanks, a brief reason and また誘ってください. To accept, try 喜んで伺います."},
  {"id":113,"unit":"会話 5 · 旅行と接客","pattern":"〜のように","english":"In the manner of","meaning":"Use a model or example to specify how to do something.","structure":"Nのように＋V","examples":[{"jp":"写真のように切ってください。","en":"Please cut it like the photo."},{"jp":"見本のように包んでください。","en":"Please wrap it like the sample."}],"note":"Use のような before a noun and のように before a verb. みたいに is conversational."},
  {"id":114,"unit":"会話 5 · 旅行と接客","pattern":"〜てしまう","english":"End up doing / finish completely","meaning":"Present an action as completed or as having an unintended outcome.","structure":"Vて＋しまう","examples":[{"jp":"前髪がはねてしまう。","en":"My bangs keep sticking out."},{"jp":"今日中に片付けてしまう。","en":"I’ll finish tidying up today."}],"note":"The first expresses frustration, the second completion. In speech てしまう becomes ちゃう and でしまう becomes じゃう."},

  // 会話 6 · 暮らしと報道
  {"id":115,"unit":"会話 6 · 暮らしと報道","pattern":"〜気味","english":"A little / showing signs of","meaning":"Describe a slight tendency or an early sign of a condition.","structure":"N・Vます stem＋気味","examples":[{"jp":"最近、寝不足気味だ。","en":"I’ve been a little short on sleep lately."},{"jp":"午後は疲れ気味だった。","en":"I felt a little worn out in the afternoon."}],"note":"Usually an unwelcome tendency. Give the onset with 昨日から風邪気味なんです."},
  {"id":116,"unit":"会話 6 · 暮らしと報道","pattern":"〜できれば","english":"If possible","meaning":"Make a request conditional on what is feasible.","structure":"できれば＋希望","examples":[{"jp":"できれば角部屋がいいんですが。","en":"I’d prefer a corner room if possible."},{"jp":"できれば明日見たいです。","en":"I’d like to see it tomorrow if possible."}],"note":"Soften a preference with んですが. できるだけ駅に近い means as close to the station as possible."},
  {"id":117,"unit":"会話 6 · 暮らしと報道","pattern":"〜たり","english":"Do things such as","meaning":"Give a non-exhaustive sample of activities.","structure":"Vた＋り、Vた＋りする","examples":[{"jp":"冬はスキーをしたりする。","en":"In winter I do things like ski."},{"jp":"週末は散歩したりします。","en":"On weekends I do things like take walks."}],"note":"Build a longer list with 読んだり書いたりする. Put tense on the final する. A single たり leaves other activities implied."},
  {"id":118,"unit":"会話 6 · 暮らしと報道","pattern":"〜なら","english":"If that’s the case / as for","meaning":"Take up a proposed situation as the basis for advice.","structure":"N・普通形＋なら","examples":[{"jp":"冬なら北海道がおすすめだ。","en":"For winter I recommend Hokkaido."},{"jp":"借りるなら先に部屋を見よう。","en":"If we’re renting, let’s see the room first."}],"note":"Respond to information just raised. The advice can apply before the proposed action happens."},
  {"id":119,"unit":"会話 6 · 暮らしと報道","pattern":"〜そうだ","english":"Reported information or visible signs","meaning":"The attachment tells you whether a claim was heard or inferred from appearances.","structure":"普通形＋そうだ / stem＋そうだ","examples":[{"jp":"明日は雪が降るそうだ。","en":"I hear it will snow tomorrow."},{"jp":"今にも雪が降りそうだ。","en":"It looks about to snow."}],"note":"Compare 降る with 降り. For appearance use おいしそう, よさそう and なさそう. Before a noun use そうな."},
  {"id":120,"unit":"会話 6 · 暮らしと報道","pattern":"〜によると","english":"According to a source","meaning":"Attribute a claim to its source.","structure":"情報源＋によると","examples":[{"jp":"予報によると明日は雨だそうだ。","en":"According to the forecast, it will rain tomorrow."},{"jp":"新聞によると橋は来月開通するらしい。","en":"The paper says the bridge apparently opens next month."}],"note":"Name a source and end with reported information. によって can describe variation or cause."},
  {"id":121,"unit":"会話 6 · 暮らしと報道","pattern":"〜せいで","english":"Because of an unwelcome cause","meaning":"Connect a problem with the factor held responsible.","structure":"普通形・Nの・ナ形な＋せいで","examples":[{"jp":"強風のせいで船が出ない。","en":"The ferry isn’t running because of high winds."},{"jp":"寝坊したせいで遅れた。","en":"I was late because I overslept."}],"note":"The speaker blames the cause. Give credit for a welcome result with おかげで."},
  {"id":122,"unit":"会話 6 · 暮らしと報道","pattern":"〜らしい","english":"Apparently / it seems from reports","meaning":"Signal that your conclusion rests on indirect information.","structure":"普通形・N＋らしい","examples":[{"jp":"橋は通れないらしい。","en":"Apparently the bridge is closed to traffic."},{"jp":"あの人は医者らしい。","en":"That person is apparently a doctor."}],"note":"Report indirect evidence. In 春らしい天気 the suffix instead means typical of spring."},
  {"id":123,"unit":"会話 6 · 暮らしと報道","pattern":"〜見込みだ","english":"Is projected to","meaning":"Give a forecast based on present information.","structure":"V辞書形・Nの＋見込みだ","examples":[{"jp":"来月には復旧する見込みだ。","en":"Service is expected to resume next month."},{"jp":"参加者は百人の見込みだ。","en":"Attendance is projected at a hundred."}],"note":"Use in forecasts and news. A personal intention takes つもりだ."},
  {"id":124,"unit":"会話 6 · 暮らしと報道","pattern":"〜って言ってた","english":"Someone said… (casual)","meaning":"Relay a remark in informal conversation.","structure":"引用＋って言ってた","examples":[{"jp":"明日来るって言ってた。","en":"She said she’d come tomorrow."},{"jp":"店は休みだって言ってた。","en":"He said the shop was closed."}],"note":"Keep だ in a noun predicate. In a formal report switch to と言っていました."},

  // 会話 7 · 描写と経験
  {"id":125,"unit":"会話 7 · 描写と経験","pattern":"〜ところだ","english":"At the precise stage of","meaning":"Locate an action just before, during or immediately after it happens.","structure":"V辞書形・ている・た＋ところだ","examples":[{"jp":"今から出るところだ。","en":"I’m about to go out."},{"jp":"今、食べているところだ。","en":"I’m eating right now."}],"note":"Add 出たところだ for just having left. Describe a photo at three moments, before, during and immediately after."},
  {"id":126,"unit":"会話 7 · 描写と経験","pattern":"〜たばかり","english":"Only recently did","meaning":"Present a finished event as recent from your perspective.","structure":"Vた＋ばかり","examples":[{"jp":"先月引っ越したばかりだ。","en":"I only moved last month."},{"jp":"今起きたばかりだ。","en":"I just woke up."}],"note":"The speaker decides what feels recent. たところ emphasizes the moment immediately after the action. With 読んだ use 読んだばかり."},
  {"id":127,"unit":"会話 7 · 描写と経験","pattern":"〜ていく","english":"Continue from now / move away","meaning":"Follow a change into the future or a movement away from here.","structure":"Vて＋いく","examples":[{"jp":"これからも練習していく。","en":"I’ll keep practicing from now on."},{"jp":"子どもが遠くへ走っていく。","en":"A child runs off into the distance."}],"note":"Trace the direction from the speaker’s viewpoint. てくる moves toward here or up to now."},
  {"id":128,"unit":"会話 7 · 描写と経験","pattern":"〜かもしれない","english":"Might / possibly","meaning":"Allow for a possibility without committing to it.","structure":"普通形・N・ナ形語幹＋かもしれない","examples":[{"jp":"道に迷ったかもしれない。","en":"They might have lost their way."},{"jp":"明日は休みかもしれない。","en":"Tomorrow might be a day off."}],"note":"Describe a photo without claiming certainty. かしら or かな voices a private question."},
  {"id":129,"unit":"会話 7 · 描写と経験","pattern":"〜みたいだ","english":"Looks like / seems like","meaning":"Use clues or resemblance to make a conversational inference.","structure":"普通形・N＋みたいだ","examples":[{"jp":"道を探しているみたいだ。","en":"They seem to be looking for directions."},{"jp":"ここは映画のセットみたいだ。","en":"This place looks like a film set."}],"note":"Use ようです for a more formal inference. Before a noun say みたいな."},
  {"id":130,"unit":"会話 7 · 描写と経験","pattern":"〜つもりだ","english":"Intend to","meaning":"State a plan you have in mind.","structure":"V辞書形・Vない＋つもりだ","examples":[{"jp":"来年留学するつもりだ。","en":"I intend to study abroad next year."},{"jp":"今は買わないつもりだ。","en":"I plan to hold off buying for now."}],"note":"Compare 行くつもり with 行ったつもり. The past form describes a belief about what already happened."},
  {"id":131,"unit":"会話 7 · 描写と経験","pattern":"〜続ける","english":"Keep doing continuously","meaning":"Emphasize that the same activity persists.","structure":"Vます stem＋続ける","examples":[{"jp":"毎日書き続ける。","en":"I keep writing every day."},{"jp":"返事が来るまで待ち続ける。","en":"I’ll keep waiting until a reply comes."}],"note":"Use 続けてきた to look back on sustained effort. 始める marks the start."},
  {"id":132,"unit":"会話 7 · 描写と経験","pattern":"〜させられる","english":"Be made to do","meaning":"Describe an action imposed on someone by another person.","structure":"使役受身形","examples":[{"jp":"毎週掃除させられる。","en":"I’m made to clean every week."},{"jp":"苦手な野菜を食べさせられる。","en":"I’m made to eat vegetables I dislike."}],"note":"For many group 1 verbs use a shorter form such as 待たされる. 話す keeps 話させられる. Mark the person imposing it with に."},
  {"id":133,"unit":"会話 7 · 描写と経験","pattern":"〜のを許してくれない","english":"Won’t let me do something","meaning":"Express frustration that someone withholds permission.","structure":"V辞書形＋のを許してくれない","examples":[{"jp":"親が一人で行くのを許してくれない。","en":"My parents won’t let me go alone."},{"jp":"監督は途中で帰るのを許してくれない。","en":"The coach won’t let me leave early."}],"note":"の turns the action into the object of 許す. The ending highlights the speaker’s frustration."},
  {"id":134,"unit":"会話 7 · 描写と経験","pattern":"〜と考えられる","english":"It can be reasoned that","meaning":"Present a reasoned interpretation of evidence.","structure":"普通形＋と考えられる","examples":[{"jp":"人気の理由は安さだと考えられる。","en":"Low cost is a likely explanation for its popularity."},{"jp":"今後も増えると考えられる。","en":"It is reasonable to expect further growth."}],"note":"Give evidence with この結果から. Use 数字は〜を示している for what the figures show and 〜ことが分かる for your conclusion."},

  // 会話 8 · 規則と備え
  {"id":135,"unit":"会話 8 · 規則と備え","pattern":"〜ことになっている","english":"A rule or arrangement is in force","meaning":"Describe a standing rule or agreed arrangement.","structure":"V辞書形・ない＋ことになっている","examples":[{"jp":"ここでは靴を脱ぐことになっている。","en":"The rule here is to remove your shoes."},{"jp":"金曜に集まることになっている。","en":"We’re scheduled to meet on Friday."}],"note":"The arrangement is already settled. For your own recurring rule use ことにしている."},
  {"id":136,"unit":"会話 8 · 規則と備え","pattern":"〜ないといけない","english":"Have to do","meaning":"Express a practical obligation.","structure":"Vない＋といけない","examples":[{"jp":"今日中に払わないといけない。","en":"I have to pay today."},{"jp":"先に予約しないといけない。","en":"We need to book first."}],"note":"Casual speech often stops at ないと. For a past obligation try 払わなくてはならなかった."},
  {"id":137,"unit":"会話 8 · 規則と備え","pattern":"〜てはいけない","english":"Must not do","meaning":"State a prohibition or rule against doing something.","structure":"Vて＋はいけない","examples":[{"jp":"出口に荷物を置いてはいけない。","en":"You mustn’t leave luggage at the exit."},{"jp":"ここで走ってはいけない。","en":"You mustn’t run here."}],"note":"Compare 忘れてはいけない (must not forget) with 覚えないといけない (must remember)."},
  {"id":138,"unit":"会話 8 · 規則と備え","pattern":"〜たら","english":"If / once something happens","meaning":"Make a later action depend on a condition or completed event.","structure":"Vた＋ら","examples":[{"jp":"揺れが収まったら外を確認する。","en":"Once the shaking stops, I’ll check outside."},{"jp":"困ったら連絡してください。","en":"If you have trouble, please contact me."}],"note":"The た form here can refer to a future event. For advice try 相談したらどうですか."},
  {"id":139,"unit":"会話 8 · 規則と備え","pattern":"〜ために","english":"In order to / for the sake of","meaning":"Give the intended goal or beneficiary of an action.","structure":"V辞書形・Nの＋ために","examples":[{"jp":"家族のために水を備える。","en":"I’ll store water for my family."},{"jp":"家賃を払うために働く。","en":"I work to pay rent."}],"note":"Use for a deliberate goal. For a desired ability try 話せるように練習する."},
  {"id":140,"unit":"会話 8 · 規則と備え","pattern":"〜ようにする","english":"Make a conscious effort","meaning":"Commit to an effort that may require reminders.","structure":"V辞書形・ない＋ようにする","examples":[{"jp":"毎日歩くようにする。","en":"I’ll make a point of walking daily."},{"jp":"夜は音を出さないようにする。","en":"I’ll try to keep quiet at night."}],"note":"ようにしている describes an ongoing effort. ようになる marks the resulting change."},
  {"id":141,"unit":"会話 8 · 規則と備え","pattern":"〜にとって","english":"From someone’s perspective","meaning":"Identify whose standpoint determines a judgment.","structure":"N＋にとって","examples":[{"jp":"私にとって睡眠は大切だ。","en":"Sleep matters to me."},{"jp":"初心者にとって難しい問題だ。","en":"It’s a hard question for beginners."}],"note":"Follow with a judgment such as 大切 or 難しい. に対して marks a target."},
  {"id":142,"unit":"会話 8 · 規則と備え","pattern":"〜べきだ","english":"Ought to do","meaning":"State what you believe is right or advisable.","structure":"V辞書形＋べきだ","examples":[{"jp":"約束は守るべきだ。","en":"One should keep promises."},{"jp":"まず本人に聞くべきだ。","en":"We ought to ask the person first."}],"note":"する can become すべきだ. Use べきではない for something inadvisable. はずだ is an expectation."},
  {"id":143,"unit":"会話 8 · 規則と備え","pattern":"〜すぎる","english":"Do excessively / too much","meaning":"Describe an amount or action beyond a reasonable limit.","structure":"Vます stem・形容詞語幹＋すぎる","examples":[{"jp":"夜に食べすぎると眠れない。","en":"I can’t sleep if I eat too much at night."},{"jp":"この部屋は狭すぎる。","en":"This room is too small."}],"note":"Drop the final い of an i-adjective. 高すぎじゃない？ is a blunt casual reaction."},
  {"id":144,"unit":"会話 8 · 規則と備え","pattern":"〜ようになる","english":"Come to do / become able to","meaning":"Describe a shift in ability or habitual behavior.","structure":"V辞書形・可能形＋ようになる","examples":[{"jp":"練習すれば話せるようになる。","en":"With practice you’ll become able to speak."},{"jp":"春には早く起きるようになる。","en":"In spring I start getting up early."}],"note":"For a hope add といいな. Use なくなる for a habit or ability that fades."},

  // 会話 9 · 意見と感情
  {"id":145,"unit":"会話 9 · 意見と感情","pattern":"〜に限らず","english":"Extending beyond one group","meaning":"Expand the scope of a statement beyond an initial category.","structure":"N＋に限らず、Bも","examples":[{"jp":"学生に限らず先生も参加する。","en":"Teachers as well as students take part."},{"jp":"週末に限らず平日も混む。","en":"It’s crowded on weekdays as well as weekends."}],"note":"Use も for the added group. に限って instead singles something out."},
  {"id":146,"unit":"会話 9 · 意見と感情","pattern":"〜せっかく","english":"Given a special opportunity or effort","meaning":"Highlight the value of effort already spent or a rare opportunity.","structure":"せっかく＋普通形＋のだから・のに","examples":[{"jp":"せっかく来たのだから見ていこう。","en":"Since we came all this way, let’s look around."},{"jp":"せっかく予約したのに行けなかった。","en":"I went to the trouble of booking but couldn’t go."}],"note":"のだから encourages making the most of it. のに signals disappointment. With a noun say せっかくの機会."},
  {"id":147,"unit":"会話 9 · 意見と感情","pattern":"〜わけではない","english":"It doesn’t necessarily follow","meaning":"Reject an overly broad conclusion while leaving other possibilities open.","structure":"普通形・ナ形な＋わけではない","examples":[{"jp":"嫌いなわけではない。","en":"It’s not that I dislike it."},{"jp":"全員が賛成したわけではない。","en":"Not everyone agreed."}],"note":"Check the scope of the negative. In the second sentence some people may have agreed."},
  {"id":148,"unit":"会話 9 · 意見と感情","pattern":"〜のが苦手","english":"Find an activity difficult","meaning":"Identify a task that makes you uncomfortable.","structure":"V辞書形＋のが苦手","examples":[{"jp":"人前で話すのが苦手だ。","en":"I struggle with public speaking."},{"jp":"部屋を共有するのが苦手です。","en":"I’m uncomfortable sharing a room."}],"note":"Contrast two boundaries with 掃除は平気ですが、料理は苦手です. の turns an action into a noun."},
  {"id":149,"unit":"会話 9 · 意見と感情","pattern":"〜んだもん","english":"Because… (defensive explanation)","meaning":"Offer a personal reason with an emotional tone.","structure":"V・イ形＋んだもん / N・ナ形＋なんだもん","examples":[{"jp":"だって怖いんだもん。","en":"But I’m scared!"},{"jp":"初めてなんだもん。","en":"It’s my first time, after all."}],"note":"Often sounds childlike or defensive. For a neutral explanation use んです."},
  {"id":150,"unit":"会話 9 · 意見と感情","pattern":"〜合う","english":"Do something mutually","meaning":"Show that people perform an action with or for each other.","structure":"Vます stem＋合う","examples":[{"jp":"家事の分担を話し合う。","en":"We discuss how to split the chores."},{"jp":"困った時は助け合う。","en":"We help each other in hard times."}],"note":"Mark a partner with と. 助け合える adds the idea of being able to help one another."},
  {"id":151,"unit":"会話 9 · 意見と感情","pattern":"〜ごとに","english":"Every interval / each unit","meaning":"Distribute an event across repeated intervals or individual units.","structure":"N・V辞書形＋ごとに","examples":[{"jp":"一週間ごとに交代する。","en":"We switch every week."},{"jp":"部屋ごとに規則が違う。","en":"Each room has different rules."}],"note":"Use a measured interval for a schedule. 一日おき means every other day."},
  {"id":152,"unit":"会話 9 · 意見と感情","pattern":"〜がる","english":"Show signs of a feeling","meaning":"Describe someone else’s feelings through visible behavior.","structure":"形容詞語幹＋がる","examples":[{"jp":"弟は犬を怖がる。","en":"My brother shows fear of dogs."},{"jp":"子どもは注射を嫌がる。","en":"The child resists injections."}],"note":"Describe observable reactions. For current feelings use 怖がっている. For another person’s wish use 行きたがる."},
  {"id":153,"unit":"会話 9 · 意見と感情","pattern":"〜ずにいる","english":"Remain without doing","meaning":"Emphasize that an action remains undone over time.","structure":"Vない minus ない＋ずにいる","examples":[{"jp":"返事をせずにいる。","en":"I still haven’t replied."},{"jp":"理由を聞けずにいる。","en":"I haven’t been able to ask why."}],"note":"ないでいる is conversational. Compare 聞かずにいる with 聞けずにいる for choice versus inability."},
  {"id":154,"unit":"会話 9 · 意見と感情","pattern":"〜そこで","english":"So I took action","meaning":"Link a situation to a deliberate response.","structure":"状況。そこで＋対応","examples":[{"jp":"道に迷った。そこで地図を開いた。","en":"I got lost, so I opened a map."},{"jp":"意見が割れた。そこで投票した。","en":"Opinions differed, so we voted."}],"note":"Introduce a deliberate response. すると introduces what happened next, often unexpectedly."},

  // 会話 10 · 行動と反応
  {"id":155,"unit":"会話 10 · 行動と反応","pattern":"〜ことにする","english":"Decide for oneself","meaning":"Make a decision under your own control.","structure":"V辞書形・ない＋ことにする","examples":[{"jp":"今日は歩くことにする。","en":"I’ll walk today, I’ve decided."},{"jp":"今回は参加しないことにする。","en":"I’ve decided to sit this one out."}],"note":"For a personal rule say 毎朝歩くことにしている. An external arrangement takes ことになっている."},
  {"id":156,"unit":"会話 10 · 行動と反応","pattern":"〜うちは","english":"As long as a state lasts","meaning":"Describe what holds true throughout a temporary state.","structure":"V普通形・イ形・ナ形な・Nの＋うちは","examples":[{"jp":"明るいうちは外で遊べる。","en":"We can play outside while it’s light."},{"jp":"学生のうちは入場無料だ。","en":"Admission is free while you’re a student."}],"note":"The condition holds across a period. うちに identifies a chance or a change within it."},
  {"id":157,"unit":"会話 10 · 行動と反応","pattern":"〜せてあげる","english":"Let someone do something for their benefit","meaning":"Give someone a welcome opportunity to act.","structure":"使役形のて形＋あげる","examples":[{"jp":"子どもに選ばせてあげる。","en":"I’ll let the child choose."},{"jp":"妹に先に食べさせてあげる。","en":"I’ll let my sister eat first."}],"note":"せてやる can sound condescending. Use it cautiously. For permission for yourself try させてください."},
  {"id":158,"unit":"会話 10 · 行動と反応","pattern":"〜としか","english":"Can only say or think that","meaning":"Limit a possible answer or explanation to one conclusion.","structure":"引用＋としか＋否定可能形","examples":[{"jp":"偶然だとしか思えない。","en":"I can only think it was coincidence."},{"jp":"今は未定だとしか言えない。","en":"All I can say for now is that it’s undecided."}],"note":"The negative ending is essential. Compare 行くしかない for having only one possible action."},
  {"id":159,"unit":"会話 10 · 行動と反応","pattern":"〜たとえ","english":"Even supposing","meaning":"Test a conclusion against a hypothetical obstacle.","structure":"たとえ＋Vても・Nでも","examples":[{"jp":"たとえ雨でも出かける。","en":"I’ll go out even if it rains."},{"jp":"たとえ負けても後悔しない。","en":"Even if I lose, I won’t regret it."}],"note":"Set an extreme hypothetical condition and keep the conclusion unchanged. いくら focuses on degree."},
  {"id":160,"unit":"会話 10 · 行動と反応","pattern":"〜とは思えない","english":"I find it hard to believe","meaning":"Question whether a claim is believable.","structure":"普通形＋とは思えない","examples":[{"jp":"初めて作ったとは思えない。","en":"I can hardly believe this was your first try."},{"jp":"これで十分だとは思えない。","en":"I can’t see this being enough."}],"note":"The は highlights the claim being doubted. と思わない simply reports your view."},
  {"id":161,"unit":"会話 10 · 行動と反応","pattern":"〜てたまらない","english":"Feel unbearably…","meaning":"Convey an intense sensation or emotion.","structure":"Vて・イ形くて・ナ形で＋たまらない","examples":[{"jp":"結果が気になってたまらない。","en":"I’m desperate to know the result."},{"jp":"眠くてたまらない。","en":"I’m unbearably sleepy."}],"note":"For a na-adjective use 不安でたまらない. Describe your own strong, hard-to-control feeling."},
  {"id":162,"unit":"会話 10 · 行動と反応","pattern":"〜ともしない","english":"Won’t even try","meaning":"Criticize the lack of even an attempt.","structure":"V意向形＋ともしない","examples":[{"jp":"彼は謝ろうともしない。","en":"He won’t even try to apologize."},{"jp":"誰も席を譲ろうともしない。","en":"Nobody even attempts to give up a seat."}],"note":"Compare 見もしない, which stresses the missing action, with 見ようともしない, which questions willingness."},
  {"id":163,"unit":"会話 10 · 行動と反応","pattern":"〜なんて","english":"Express surprise or dismissal","meaning":"Express an emotional reaction to an idea or downplay its importance.","structure":"N・普通形＋なんて","examples":[{"jp":"君が来るなんて驚いた。","en":"I’m surprised you came!"},{"jp":"順位なんて気にしない。","en":"I don’t care about things like rankings."}],"note":"Tone matters. A whole clause can express surprise, while a noun may be dismissed as unimportant."},
  {"id":164,"unit":"会話 10 · 行動と反応","pattern":"〜といっても","english":"Although I call it…","meaning":"Narrow the listener’s interpretation of a label.","structure":"普通形・N＋といっても","examples":[{"jp":"旅行といっても日帰りだ。","en":"I call it a trip, but it’s only a day out."},{"jp":"泳げるといっても十メートルだけだ。","en":"I can swim, but only ten meters."}],"note":"Correct a likely overestimate of a label. とはいえ introduces a broader concession."},

  // 会話 11 · 判断と比較
  {"id":165,"unit":"会話 11 · 判断と比較","pattern":"〜ものだ","english":"General norm or human tendency","meaning":"Present a general tendency or social expectation.","structure":"V辞書形＋ものだ","examples":[{"jp":"人は失敗から学ぶものだ。","en":"People tend to learn from mistakes."},{"jp":"約束は守るものだ。","en":"Promises are meant to be kept."}],"note":"Use ものではない to discourage behavior. For a memory of past habits switch to たものだ."},
  {"id":166,"unit":"会話 11 · 判断と比較","pattern":"〜まで","english":"Even an unexpected case","meaning":"Include a case beyond what the listener might expect.","structure":"N＋まで","examples":[{"jp":"先生まで驚いた。","en":"Even the teacher was surprised."},{"jp":"住所まで聞かれた。","en":"They even asked for my address."}],"note":"Pick the most surprising item on a scale. In 駅まで the same particle marks an endpoint."},
  {"id":167,"unit":"会話 11 · 判断と比較","pattern":"〜によって","english":"Depending on / by means of / due to","meaning":"Explain variation, identify a cause or specify a means.","structure":"N＋によって","examples":[{"jp":"価値観は人によって違う。","en":"Values differ from person to person."},{"jp":"大雨によって道が崩れた。","en":"Heavy rain caused the road to collapse."}],"note":"Look at the predicate. 違う signals variation. In 投票によって決める it marks a method, and in 作家によって書かれた it marks the agent."},
  {"id":168,"unit":"会話 11 · 判断と比較","pattern":"〜ことだ","english":"Practical advice on what to do","meaning":"Recommend a practical step toward a desired result.","structure":"V辞書形・ない＋ことだ","examples":[{"jp":"上達したいなら毎日話すことだ。","en":"If you want to improve, speak every day."},{"jp":"焦らないことだ。","en":"My advice is to stay calm."}],"note":"Offer a concrete step toward a goal. べきだ gives a stronger judgment about duty."},
  {"id":169,"unit":"会話 11 · 判断と比較","pattern":"〜ようがない","english":"Have no means of doing","meaning":"Explain why no workable method is available.","structure":"Vます stem＋ようがない","examples":[{"jp":"住所がなくて送りようがない。","en":"Without an address I have no way to send it."},{"jp":"手掛かりがなく調べようがない。","en":"Without a lead there’s no way to investigate."}],"note":"Name the missing means. With a verbal noun try 確認のしようがない."},
  {"id":170,"unit":"会話 11 · 判断と比較","pattern":"〜たものだ","english":"Used to do, looking back","meaning":"Look back on a habit associated with an earlier period.","structure":"Vた＋ものだ","examples":[{"jp":"昔はよくここで遊んでいたものだ。","en":"We used to play here often."},{"jp":"祖母とよく歩いたものだ。","en":"I used to take walks with my grandmother."}],"note":"Recall a repeated past experience with よく. A single event normally takes the plain past."},
  {"id":171,"unit":"会話 11 · 判断と比較","pattern":"〜たところ","english":"Upon doing, discovered…","meaning":"Introduce a discovery made by carrying out an action.","structure":"Vた＋ところ、結果","examples":[{"jp":"店に聞いたところ、在庫があった。","en":"When I asked the store, I found they had stock."},{"jp":"調べたところ、誤りが見つかった。","en":"On checking, I found an error."}],"note":"Report the actual outcome of an inquiry. たところだ with final だ refers to timing."},
  {"id":172,"unit":"会話 11 · 判断と比較","pattern":"〜はずがない","english":"There is no way that…","meaning":"Rule out a possibility based on what you know.","structure":"普通形・ナ形な・Nの＋はずがない","examples":[{"jp":"彼が忘れるはずがない。","en":"There’s no way he would forget."},{"jp":"今日は定休日だ。開いているはずがない。","en":"It’s their regular day off. They can’t be open."}],"note":"Reject a possibility on the evidence. 来ないはずだ instead predicts that someone won’t come."},
  {"id":173,"unit":"会話 11 · 判断と比較","pattern":"〜ほど","english":"The more… the more / unmatched comparison","meaning":"Relate two changing quantities or single out an unmatched example.","structure":"Vば＋V辞書形＋ほど・Nほど〜はない","examples":[{"jp":"読めば読むほど面白い。","en":"The more I read, the more interesting it gets."},{"jp":"家ほど落ち着く場所はない。","en":"Nowhere is as relaxing as home."}],"note":"Repeat the adjective in 安ければ安いほど. In the second example the negative ranks home highest. ほどだ instead describes an extreme degree."},
  {"id":174,"unit":"会話 11 · 判断と比較","pattern":"〜いくら","english":"No matter how much","meaning":"Show that increasing the degree will not change the result.","structure":"いくら＋Vても・イ形くても","examples":[{"jp":"いくら待っても来ない。","en":"No matter how long I wait, they don’t come."},{"jp":"いくら安くても買わない。","en":"I won’t buy it however cheap it is."}],"note":"The amount changes but the outcome does not. たとえ sets up a hypothetical case."},

  // 会話 12 · 会話の工夫
  {"id":175,"unit":"会話 12 · 会話の工夫","pattern":"〜んですが","english":"Softly introduce a concern","meaning":"Introduce a request or problem while leaving room for a reply.","structure":"普通形＋んですが・N/ナ形＋なんですが","examples":[{"jp":"注文と違うんですが。","en":"This isn’t what I ordered…"},{"jp":"予約を変更したいんですが。","en":"I’d like to change a reservation…"}],"note":"Pause to invite a response. Staff can acknowledge the problem with 申し訳ございません and offer すぐ確認いたします."},
  {"id":176,"unit":"会話 12 · 会話の工夫","pattern":"〜やすい","english":"Easy to do / prone to","meaning":"Describe ease of action or a tendency for something to happen.","structure":"Vます stem＋やすい","examples":[{"jp":"この説明は分かりやすい。","en":"This explanation is easy to understand."},{"jp":"在宅だと働きすぎになりやすい。","en":"It’s easy to overwork at home."}],"note":"Use for both ease and likelihood. Compare 読みにくい for difficulty and 言いづらい for reluctance."},
  {"id":177,"unit":"会話 12 · 会話の工夫","pattern":"〜に比べて","english":"Compared with","meaning":"Measure a difference against a reference point.","structure":"N＋に比べて","examples":[{"jp":"去年に比べて家賃が上がった。","en":"Rent has risen compared with last year."},{"jp":"出社日に比べてよく眠れる。","en":"I sleep better than on office days."}],"note":"Give the reference point first, then specify what changed. と比べて is also common."},
  {"id":178,"unit":"会話 12 · 会話の工夫","pattern":"〜について","english":"On the subject of","meaning":"Name the subject under discussion.","structure":"N＋について","examples":[{"jp":"家賃について相談したい。","en":"I’d like to discuss the rent."},{"jp":"文化の違いについて話した。","en":"We talked about cultural differences."}],"note":"Before a noun use についての or に関する. に対して identifies a target or contrast."},
  {"id":179,"unit":"会話 12 · 会話の工夫","pattern":"〜と思う","english":"I think / I’m considering","meaning":"Express a judgment or a tentative plan.","structure":"普通形・意向形＋と思う","examples":[{"jp":"この部屋がいいと思う。","en":"I think this room would be good."},{"jp":"来月引っ越そうと思う。","en":"I’m thinking of moving next month."}],"note":"と思っている often conveys a settled view or continuing plan. Make the volitional with 書こう, 見よう, しよう or 来よう."},
  {"id":180,"unit":"会話 12 · 会話の工夫","pattern":"〜と思い込む","english":"Assume without checking","meaning":"Treat an assumption as settled before checking it.","structure":"普通形＋と思い込む","examples":[{"jp":"見た目だけで同じ年だと思い込む。","en":"I assume we’re the same age just from appearances."},{"jp":"いつも自分が正しいと思い込む。","en":"I always assume I’m right."}],"note":"Contrast evidence with an assumption. 知らず知らずのうちに means without realizing it."},
  {"id":181,"unit":"会話 12 · 会話の工夫","pattern":"〜それほど","english":"Not all that…","meaning":"Play down the extent of something.","structure":"それほど＋否定","examples":[{"jp":"それほど高くない。","en":"It isn’t that expensive."},{"jp":"それほど困っていません。","en":"I’m not having that much trouble."}],"note":"Downplay a degree. とても〜ない with a potential verb can express impossibility, as in とても買えない."},
  {"id":182,"unit":"会話 12 · 会話の工夫","pattern":"〜だって","english":"Even… / but, because…","meaning":"Include an unexpected case or defend a choice in conversation.","structure":"N＋だって・だって＋理由","examples":[{"jp":"大人だって失敗する。","en":"Even adults make mistakes."},{"jp":"だって時間がなかったんだ。","en":"But I didn’t have time."}],"note":"After a noun this can mean even or too. At the start of a reply it often introduces an excuse."},
  {"id":183,"unit":"会話 12 · 会話の工夫","pattern":"〜すると","english":"Then, unexpectedly…","meaning":"Introduce what happened next in a narrative.","structure":"文。すると＋出来事","examples":[{"jp":"ベルを押した。すると犬が吠えた。","en":"I rang the bell. Then a dog barked."},{"jp":"窓を開けた。すると風が入ってきた。","en":"I opened the window. A breeze came in."}],"note":"Join the clauses with V辞書形＋と＋過去形, as in 窓を開けると風が入ってきた. そこで introduces a decision."},
  {"id":184,"unit":"会話 12 · 会話の工夫","pattern":"〜といいな","english":"I hope…","meaning":"Express a personal wish about an uncertain outcome.","structure":"普通形＋といいな","examples":[{"jp":"日本語で夢を見られるといいな。","en":"I hope I can dream in Japanese."},{"jp":"明日は晴れるといいな。","en":"I hope it’s sunny tomorrow."}],"note":"Say ようになるといいな for a hoped-for change. For someone else’s wish try といいですね."},

  // 会話 13 · 条件と助言
  {"id":185,"unit":"会話 13 · 条件と助言","pattern":"〜おそれがある","english":"There is a risk of","structure":"V辞書形・Nの＋おそれがある","examples":[{"jp":"強風で電車が止まるおそれがある。","en":"High winds may stop the trains."},{"jp":"情報が漏れるおそれがある。","en":"There is a risk of an information leak."}],"note":"Warn of a possible adverse outcome in a formal report. かもしれない works for neutral possibilities too.","meaning":"Signal a potential adverse consequence."},
  {"id":186,"unit":"会話 13 · 条件と助言","pattern":"〜ば","english":"If a condition is met","structure":"Vえ段＋ば・イ形ければ","examples":[{"jp":"時間があれば参加できる。","en":"I can join if I have time."},{"jp":"安ければ買いたい。","en":"I’d like to buy it if it’s cheap."}],"note":"Build a condition for a possible outcome. 書く becomes 書けば, 食べる becomes 食べれば and する becomes すれば.","meaning":"State a condition under which a result becomes possible."},
  {"id":187,"unit":"会話 13 · 条件と助言","pattern":"〜ことができる","english":"Be able to do","structure":"V辞書形＋ことができる","examples":[{"jp":"ここで切符を買うことができる。","en":"You can buy tickets here."},{"jp":"予約すれば見学することができる。","en":"You can tour the place if you book."}],"note":"Describe a capability or available option. In speech shorten 買うことができる to 買える and 見学することができる to 見学できる.","meaning":"Describe ability or what circumstances allow."},
  {"id":188,"unit":"会話 13 · 条件と助言","pattern":"〜ほうがいい","english":"It would be better to","structure":"Vた・ない＋ほうがいい","examples":[{"jp":"先に連絡したほうがいい。","en":"You should get in touch first."},{"jp":"無理をしないほうがいい。","en":"You’d better not push yourself."}],"note":"Give advice about a particular situation. Use the past form for positive advice even about the future.","meaning":"Recommend a course of action to someone."},
  {"id":189,"unit":"会話 13 · 条件と助言","pattern":"〜といけない","english":"In case something goes wrong","structure":"V辞書形＋といけないから","examples":[{"jp":"遅れるといけないから早く出よう。","en":"Let’s leave early in case we’re late."},{"jp":"忘れるといけないと思って書いた。","en":"I wrote it down in case I forgot."}],"note":"遅れるといけない expresses a risk. 遅れてはいけない expresses a prohibition. 遅れないように stresses prevention.","meaning":"Explain the unwelcome possibility behind a precaution."},
  {"id":190,"unit":"会話 13 · 条件と助言","pattern":"〜にくい","english":"Difficult to do / unlikely to happen","structure":"Vます stem＋にくい","examples":[{"jp":"この字は読みにくい。","en":"These characters are hard to read."},{"jp":"この布は汚れにくい。","en":"This fabric resists stains."}],"note":"Describe a property of the object. づらい often foregrounds personal discomfort.","meaning":"Describe resistance or difficulty inherent in an action or object."},
  {"id":191,"unit":"会話 13 · 条件と助言","pattern":"〜てもいい","english":"May do / permission","structure":"Vて＋もいい","examples":[{"jp":"少し窓を開けてもいいですか。","en":"May I open the window a little?"},{"jp":"ここに座ってもいいですよ。","en":"You may sit here."}],"note":"Ask permission or give it. In casual speech drop も, as in 借りていい？","meaning":"Ask for or grant permission."},
  {"id":192,"unit":"会話 13 · 条件と助言","pattern":"〜にならない","english":"Honorific negative action","structure":"お＋Vます stem＋にならない","examples":[{"jp":"先生はお酒をお飲みにならない。","en":"The teacher doesn’t drink alcohol."},{"jp":"部長は今日はまだお帰りにならないのですか。","en":"Is the manager not leaving yet today?"}],"note":"Elevate the person performing the action. Keep the お before the stem and avoid using this for yourself. The polite ending is になりません.","meaning":"Respectfully describe an action someone does not perform."},
  {"id":193,"unit":"会話 13 · 条件と助言","pattern":"〜ときに","english":"At the time when","structure":"V辞書形・た・Nの＋ときに","examples":[{"jp":"家を出るときに鍵をかける。","en":"I lock up as I leave home."},{"jp":"駅に着いたときに電話した。","en":"I called upon arriving at the station."}],"note":"Place the event before or after completion. The tense before とき is relative to the main action.","meaning":"Anchor an event to the timing of another action."},
  {"id":194,"unit":"会話 13 · 条件と助言","pattern":"〜に合わせて","english":"Adjust to suit","structure":"N＋に合わせて","examples":[{"jp":"相手に合わせて話す速さを変える。","en":"I adjust my speaking speed to the listener."},{"jp":"予定に合わせて時間を決める。","en":"We set the time to fit the schedule."}],"note":"Adapt something to another person or constraint. 予定に合う describes a schedule that already fits.","meaning":"Adapt behavior or a plan to suit someone or something."},

  // ════════════════════════════════════════════
  //  ADD NEW UNITS BELOW THIS LINE
  //  Next id to use: 49
  //  Next unit label: Unit 4-1
  // ════════════════════════════════════════════
  
{ id:41, unit:'Unit 3-2', pattern:'〜にしろ(〜にしろ)', english:'Whether... or... / Even if...',
    meaning:'Used to show that the conclusion remains the same regardless of which example or situation applies.',
    structure:'[普通形(な形・名詞は「だ」を省くか「である」)] ＋ にしろ',
    examples:[
      { jp:'参加するにしろしないにしろ、明日までに返事をください。', en:'Whether you participate or not, please give me an answer by tomorrow.' },
      { jp:'理由が何にしろ、無断で約束を破るのはよくない。', en:'Whatever the reason may be, it is not good to break an appointment without notice.' }
    ],
    note:'「にせよ」「にしても」も同じ意味で使われる。More formal than 〜ても〜ても. Used to present contrasting examples that lead to the same conclusion.',
    compareTo:'〜ても〜ても (same meaning, casual daily use); にしろ〜にしろ is more formal and emphasizes the contrast between two listed examples'
  },
  { id:42, unit:'Unit 3-2', pattern:'〜に沿って', english:'Along with... / In accordance with...',
    meaning:'Used to express taking action in strict accordance with a standard, manual, plan, or path.',
    structure:'[名詞] ＋ に沿って',
    examples:[
      { jp:'このガイドラインに沿って、イベントの準備を進めてください。', en:'Please proceed with the event preparations in accordance with this guideline.' },
      { jp:'線路に沿って歩いていくと、右側に大きな公園が見えます。', en:'If you walk along the train tracks, you will see a large park on your right.' }
    ],
    note:'「計画・マニュアル・方針・期待」などの名詞がよく使われる。Implies fitting closely to a standard or path rather than merely following orders.',
    compareTo:'〜に従って (implies obedience to instructions/rules); に沿って has a nuance of aligning closely with a standard or route'
  },
  { id:43, unit:'Unit 3-2', pattern:'〜かねる', english:'Cannot / Unable to do... (polite refusal)',
    meaning:'Used as a polite or formal way to refuse or express inability to do something due to certain circumstances.',
    structure:'[動詞のます形(ますを除く)] ＋ かねる',
    examples:[
      { jp:'お客様の個人情報に関しましては、私共ではお答えいたしかねます。', en:'Regarding customers\'s personal information, we are unable to answer.' },
      { jp:'どちらの服も素敵なので、どちらを買うか決めかねています。', en:'Both clothes are wonderful, so I\'m having a hard time deciding which one to buy.' }
    ],
    note:'⚠️ Cannot use when unable due to lack of ability (×英語が話しかねる). Used in business to softly decline while showing willingness in spirit. Very common in formal/business settings.',
    compareTo:'〜できません (direct refusal); かねる is an indirect, face-saving refusal implying "I would like to but circumstances prevent me"'
  },
  { id:44, unit:'Unit 3-2', pattern:'〜ないこともない', english:'It\'s not impossible to... / Not that I can\'t...',
    meaning:'Used as a double negative to express a weak affirmation or a slight possibility. "It\'s not that I absolutely cannot."',
    structure:'[動詞のない形 / い形-くない / な形-でない / 名詞-でない] ＋ こともない',
    examples:[
      { jp:'辛い料理は苦手ですが、カレーライスなら食べられないこともないです。', en:'I\'m not good with spicy food, but it\'s not that I can\'t eat curry rice.' },
      { jp:'少し遠いですが、ここから駅まで歩いて行けないこともないですよ。', en:'It is a bit far, but it\'s not impossible to walk to the station from here.' }
    ],
    note:'「〜ないことはない」と言い換えることもできる。Expresses reluctant or hedged agreement — not 100% confident. Different from clearly affirming 〜できる or 〜だ.',
    compareTo:'〜できる / 〜だ (clear affirmation); ないこともない is a cautious, indirect "I suppose it\'s possible"'
  },
  { id:45, unit:'Unit 3-2', pattern:'〜てほしいものだ', english:'I strongly hope that... / I really want (others) to...',
    meaning:'Used to express a strong, heartfelt desire or hope for a situation or someone else\'s action. Often used for social or political wishes.',
    structure:'[動詞のて形 / ない形-て] ＋ ほしいものだ',
    examples:[
      { jp:'若者たちが選挙に関心を持ち、もっと投票に行ってほしいものだ。', en:'I strongly hope that young people will take an interest in elections and go to vote more.' },
      { jp:'これ以上物価が上がらないでほしいものだと切に願う。', en:'I earnestly wish that prices would stop rising any further.' }
    ],
    note:'⚠️ Cannot be used for personal small requests (×ペンを貸してほしいものだ). Used for broader social, political, or general wishes toward others\' behaviour.',
    compareTo:'〜てください / 〜てほしい (direct requests to someone); てほしいものだ is an indirect, broader societal wish not directed at one specific person'
  },
  { id:46, unit:'Unit 3-2', pattern:'〜だけのことはある', english:'No wonder... / It\'s worth it / As expected from...',
    meaning:'Used to express admiration or understanding that a wonderful result matches its expected cause, effort, or status.',
    structure:'[動詞・い形の普通形 / な形-な / 名詞] ＋ だけのことはある',
    examples:[
      { jp:'彼は10年も日本に住んでいるだけのことはある。日本語がペラペラだ。', en:'No wonder he has lived in Japan for 10 years; his Japanese is fluent.' },
      { jp:'この料理は高いだけのことはある。素材が新鮮で本当に美味しい。', en:'This dish is worth its high price; the ingredients are fresh and truly delicious.' }
    ],
    note:'⚠️ Only used for positive results or compliments. Cannot be used for bad outcomes or low evaluations.',
    compareTo:'さすが〜だ (simple admiration); だけのことはある explains WHY the good result is justified — the effort/status/experience behind it'
  },
  { id:47, unit:'Unit 3-2', pattern:'〜てみせる', english:'I will definitely show you that I can... / I will prove it',
    meaning:'Used to declare a strong determination to achieve something and prove it to others through actions.',
    structure:'[動詞のて形] ＋ みせる',
    examples:[
      { jp:'次の試験では、死に物狂いで勉強して絶対に合格してみせる。', en:'In the next exam, I will study like crazy and definitely show you that I can pass.' },
      { jp:'今はまだ小さな店だが、いつか世界一のレストランにしてみせる。', en:'It\'s still a small shop now, but I will make it the best restaurant in the world no matter what.' }
    ],
    note:'⚠️ Only used for the speaker\'s own strong determination. Cannot be used for other people\'s actions or simple plans.',
    compareTo:'〜ようと思う / 〜つもりだ (internal plans); てみせる is a public declaration of determination directed outward to prove oneself'
  },
  { id:48, unit:'Unit 3-2', pattern:'〜を契機に', english:'Taking the opportunity of... / With... as a turning point',
    meaning:'Used to express that a major event or incident serves as a turning point that brings about a significant change.',
    structure:'[名詞] ＋ を契機に / を契機として (動詞に接続する場合は「〜の」を挟む)',
    examples:[
      { jp:'大病を患ったのを契機に、彼はそれまでの生活習慣を完全に改めた。', en:'Taking his serious illness as a turning point, he completely changed his former lifestyle habits.' },
      { jp:'新製品のヒットを契機に、我が社は海外進出を果たすことができた。', en:'With the hit of the new product as an opportunity, our company was able to expand overseas.' }
    ],
    note:'後ろには、何かが新しく始まったり、大きく変化したりする文が来る。Used for significant life or social events — not trivial daily triggers.',
    compareTo:'〜をきっかけに (same meaning, can be used for small everyday events); を契機に is more formal and reserved for major turning points'
  },
  { id:49, unit:'Unit 4-1', pattern:'〜ことなく', english:'Without doing',
    meaning:'Doing something without performing a certain action or under a certain condition. More formal and written than 〜ないで.',
    structure:'[動詞辞書形] ＋ ことなく',
    examples:[
      { jp:'彼は一度も休むことなく、42キロを走りきった。', en:'He ran the entire 42 kilometers without resting even once.' },
      { jp:'諦めることなく努力を続ければ、夢は叶います。', en:'If you continue to make an effort without giving up, your dream will come true.' }
    ],
    note:'The subject of both clauses must be the same. More formal/written than 〜ないで.',
    compareTo:'〜ないで (same meaning but casual, used in daily conversation); ことなく is harder, written-language style'
  },
  { id:50, unit:'Unit 4-1', pattern:'〜あげく(に)', english:'After a long time of... / In the end (negative result)',
    meaning:'After a long time of worrying or trying various things, a disappointing or negative result occurred.',
    structure:'[動詞た形 / 名詞＋の] ＋ あげく(に)',
    examples:[
      { jp:'悩んだあげく、結局留学をあきらめることにした。', en:'After worrying a lot, I ended up giving up on studying abroad.' },
      { jp:'何時間も話し合ったあげくに、結論が出なかった。', en:'After discussing for hours, we didn\'t reach any conclusion in the end.' }
    ],
    note:'⚠️ Basically only used for bad/negative results. Unlike 〜末に which can be used for both good and bad outcomes.',
    compareTo:'〜末に (after a long process — can be positive or negative); あげく is almost always negative/disappointing'
  },
  { id:51, unit:'Unit 4-1', pattern:'〜つつも', english:'Even though / While knowing (inner conflict)',
    meaning:'Doing something contrary to what one is thinking or feeling — knowing it\'s bad but doing it anyway. Expresses inner conflict or contradiction.',
    structure:'[動詞ます形(ますを取る)] ＋ つつも',
    examples:[
      { jp:'体によくないと知りつつも、夜遅くにラーメンを食べてしまう。', en:'Even though I know it\'s bad for my health, I eat ramen late at night.' },
      { jp:'早く起きようと思いつつも、いつも寝坊してしまう。', en:'Even though I intend to wake up early, I always end up oversleeping.' }
    ],
    note:'Often used with verbs expressing inner mental states (思う、知る、気がつく、言うなど). Expresses stronger regret or inner conflict than 〜ながら.',
    compareTo:'〜ながらも (similar meaning but 〜つつも contains stronger nuance of regret and inner conflict)'
  },
  { id:52, unit:'Unit 4-1', pattern:'〜に限って', english:'Particularly / Especially in the case of (bad luck or strong belief)',
    meaning:'Has two meanings: ① something bad happens specifically in this situation by bad luck; ② strong belief that this specific person/thing would absolutely never do such a thing.',
    structure:'[名詞] ＋ に限って',
    examples:[
      { jp:'傘を持っていない日に限って、雨が降る。', en:'Particularly on days when I don\'t have an umbrella, it rains.' },
      { jp:'うちの子に限って、そんな悪いことをするはずがありません。', en:'Especially in the case of my child, there is no way they would do such a bad thing.' }
    ],
    note:'Context determines which meaning applies — ① bad luck/Murphy\'s Law nuance, or ② strong trust/belief. Both carry emotional weight unlike plain 〜だけ.',
    compareTo:'〜だけ (simple limitation, neutral); に限って adds emotion — either frustration (bad luck) or strong conviction (trust)'
  },
  { id:53, unit:'Unit 4-1', pattern:'〜として〜ない', english:'Not even one / Completely negates',
    meaning:'Completely negates something by taking the smallest unit (e.g., single day, single person, one time), meaning "not even one..."',
    structure:'[最小の数量詞(一人・一日・一度など)] ＋ として ＋ [動詞ない形]',
    examples:[
      { jp:'事故の知らせを聞いて、一日として心が休まる日はなかった。', en:'After hearing the news of the accident, there was not even a single day when my mind was at peace.' },
      { jp:'その試験で合格できた者は、一人としていなかった。', en:'There was not even one person who managed to pass the exam.' }
    ],
    note:'The counter word always contains 1 (一人、一日、一回 etc.). More formal and emphatic than 〜一つも〜ない.',
    compareTo:'〜一つも〜ない (same meaning, casual daily use); として〜ない is more formal and literary'
  },
  { id:54, unit:'Unit 4-1', pattern:'〜とはいうものの', english:'Although it is said that / Despite',
    meaning:'While accepting the fact in the previous statement, the actual situation is somewhat different from what is expected. "Yes, that is true, but..."',
    structure:'[普通形(名詞・な形容詞は「だ」が付くこともある)] ＋ とはいうものの',
    examples:[
      { jp:'4月になったとはいうものの、まだ風が冷たくて寒い。', en:'Although it is said that April has come, the wind is still chilly and cold.' },
      { jp:'プロの選手とはいうものの、体調を崩すこともある。', en:'Despite being a professional player, there are times when they get sick.' }
    ],
    note:'More formal and written than 〜といっても. Often used to acknowledge a fact before pointing out a gap between expectation and reality.',
    compareTo:'〜といっても (same meaning, more casual spoken); とはいうものの is harder, written-language register'
  },
  { id:55, unit:'Unit 4-1', pattern:'〜ない限り', english:'Unless / As long as ... not',
    meaning:'If condition A is not met, then B will not occur. Expresses a strong restriction meaning "without this condition, it is absolutely impossible."',
    structure:'[動詞ない形] ＋ 限り ／ [名詞・な形容詞＋でない] ＋ 限り',
    examples:[
      { jp:'本人が直接申し込まない限り、手続きはできません。', en:'Unless the person applies directly, the procedure cannot be completed.' },
      { jp:'雨が降らない限り、明日の試合は予定通り行います。', en:'Unless it rains, tomorrow\'s match will be held as scheduled.' }
    ],
    note:'⚠️ The clause that follows is often negative or expresses something impossible/undesirable. Stronger than 〜なければ.',
    compareTo:'〜なければ (simple condition); ない限り expresses a much stronger restriction — "absolutely impossible without this"'
  },
  { id:56, unit:'Unit 4-1', pattern:'〜に応えて', english:'In response to / In order to meet',
    meaning:'Acting in accordance with the expectations, requests, and other needs of someone or something.',
    structure:'[名詞] ＋ に応えて',
    examples:[
      { jp:'客のアンコールに応えて、歌手はもう一曲歌った。', en:'In response to the audience\'s encore, the singer performed one more song.' },
      { jp:'国民の期待に応えて、新しい政策が発表された。', en:'In order to meet the citizens\' expectations, a new policy was announced.' }
    ],
    note:'Commonly used with nouns like 期待、要望、リクエスト、アンコール. Used for actions taken to satisfy someone else\'s expectations or requests.',
    compareTo:'〜に従って (following rules/instructions); に応えて specifically means fulfilling someone\'s expressed expectation or request'
  },
  // ════════════════════════════════════════════
  //  ADD NEW UNITS BELOW THIS LINE
  //  Next id to use: 57
  //  Next unit label: Unit 4-2
  // ════════════════════════════════════════════
  { id:57, unit:'Unit 4-2', pattern:'〜得る', english:'Can / Possible to do',
    meaning:'It means that something is possible to do, or that there is a possibility for something to happen. Focuses on objective possibility rather than general ability.',
    structure:'[動詞ます形(ますを取る)] ＋ 得る(える／うる)',
    examples:[
      { jp:'科学が進歩すれば、このようなことも起こり得る。', en:'If science advances, such a thing could possibly happen.' },
      { jp:'彼が犯人だということは、絶対にあり得ない。', en:'It is absolutely impossible that he is the culprit.' }
    ],
    note:'⚠️ Affirmative reads as「える」or「うる」— both correct. Negative (〜得ない) must always be read as「えない」— never「うない」. Different from 〜ことができる which covers general ability and permission.',
    compareTo:'〜ことができる (general ability or permission); 得る focuses on objective possibility of something occurring'
  },
  { id:58, unit:'Unit 4-2', pattern:'〜に基づいて', english:'Based on',
    meaning:'Doing something based on or using facts, data, criteria, or laws as a foundation.',
    structure:'[名詞] ＋ に基づいて (にもとづいて)',
    examples:[
      { jp:'最新のデータに基づいて、来期の計画を立てます。', en:'We will make the plan for the next term based on the latest data.' },
      { jp:'この映画は、実際の事件に基づいて作られました。', en:'This movie was made based on a real event.' }
    ],
    note:'Often followed by action verbs expressing investigation, planning, judgment, or development (調査、計画、判断、開発). More formal and public-facing than casual reason expressions.',
    compareTo:'〜をもとに (similar meaning but more casual); に基づいて is more formal, often used in official/business contexts'
  },
  { id:59, unit:'Unit 4-2', pattern:'〜だけに', english:'Precisely because / Exactly because',
    meaning:'Has two meanings: ① since ~, it is only natural that things turn out that way; ② since ~, I feel even more strongly (~). Emphasizes that the reason makes the result or feeling especially fitting or intensified.',
    structure:'[普通形(な形容詞な／名詞 ＋ だけに)]',
    examples:[
      { jp:'彼は一流のシェフだけに、作る料理がどれも素晴らしい。', en:'Precisely because he is a first-class chef, all the dishes he makes are wonderful.' },
      { jp:'一生懸命に準備しただけに、不合格だった時は本当に悔しかった。', en:'Precisely because I prepared so hard, I was truly frustrated when I failed.' }
    ],
    note:'Often used in contexts where high expectations make a disappointing result feel even worse, or where status/effort makes a good result feel even more natural. Different from plain 〜から which just states a reason.',
    compareTo:'〜から (simple reason/cause); だけに adds the nuance that the result is especially fitting OR especially felt because of the reason'
  },
  { id:60, unit:'Unit 4-2', pattern:'〜とか', english:'I heard that / Rumor has it / Such things as',
    meaning:'Has two uses: ① conveying uncertain or secondhand information ("I heard that...", vague rumor); ② giving examples loosely and casually.',
    structure:'[普通形] ＋ とか',
    examples:[
      { jp:'来月、また電気代が上がるとか。本当に困りますね。', en:'I heard that electricity bills will rise again next month. It\'s really tough.' },
      { jp:'好きな果物は…。りんごとか、みかんとか。', en:'My favorite fruits are... apples and tangerines, for example.' }
    ],
    note:'At end of sentence can take the form「〜とかいうことだ」or「〜とか」alone. Conveys vagueness — less certain than 〜そうだ (伝聞) which implies more reliable hearsay.',
    compareTo:'〜そうだ (hearsay — more reliable/certain); とか is vaguer, implying "I only sort of heard this" or loose example-giving'
  },
  { id:61, unit:'Unit 4-2', pattern:'〜ことだし', english:'Since / As a reason (light, leading to suggestion)',
    meaning:'States a reason lightly among others as a basis for a suggestion or decision. "Since... (among other reasons), let\'s do this."',
    structure:'[普通形(な形容詞な／名詞 ＋ ことだし)]',
    examples:[
      { jp:'雨も降ってきたことだし、今日のバーベキューは終わりにしましょう。', en:'Since it has started raining, let\'s wrap up today\'s barbecue.' },
      { jp:'時間も遅いことだし、そろそろ失礼します。', en:'Since it is getting late, I should be leaving now.' }
    ],
    note:'The following clause expresses the speaker\'s intention, suggestion, or encouragement (〜しよう、〜してください etc.). Softer and more indirect than 〜から or 〜ので.',
    compareTo:'〜から／〜ので (direct reason); ことだし adds a softer nuance — "this is one of several reasons" — less assertive'
  },
  { id:62, unit:'Unit 4-2', pattern:'〜につき', english:'Due to / Because of / Per',
    meaning:'A formal expression used in notices meaning "due to / because of." Also used to mean "per" (one per person, etc.).',
    structure:'[名詞] ＋ につき',
    examples:[
      { jp:'【案内】ただいま清掃中につき、足元にご注意ください。', en:'[Notice] Due to cleaning currently in progress, please watch your step.' },
      { jp:'【お店の張り紙】本日、改装工事につき臨時休業いたします。', en:'Closed today due to renovation work.' }
    ],
    note:'Commonly attached to nouns like 工事、雨天、清掃、都合 etc. Seen on notice boards, signage, and formal written announcements. Much more formal than 〜のために.',
    compareTo:'〜のために (casual reason, daily to business use); につき is formal written-only — notice boards and official announcements'
  },
  { id:63, unit:'Unit 4-2', pattern:'〜には及ばない', english:'No need to do / Not necessary',
    meaning:'Means "there is no need to go to the trouble of doing something" or "it is not necessary." A polite, considerate expression.',
    structure:'[動詞辞書形 ／ 名詞] ＋ には及ばない (にはおよばない)',
    examples:[
      { jp:'簡単な手術ですから、心配するには及びません。', en:'It is a simple surgery, so there is no need to worry.' },
      { jp:'これくらいのことで、わざわざお礼を言うには及びません。', en:'For something like this, there is no need to go to the trouble of thanking me.' }
    ],
    note:'Often used with verbs like 心配する and お礼を言う. The set phrase「それには及びません」("that won\'t be necessary") is very common in business Japanese.',
    compareTo:'〜する必要はない (direct/plain "no need"); には及ばない is more polite and considerate — implies "please don\'t trouble yourself"'
  },
  { id:64, unit:'Unit 4-2', pattern:'〜きれる／〜きれない', english:'Completely finish / Unable to finish completely',
    meaning:'〜きれる means to be able to do something completely to the very end. 〜きれない (negative) means there is too much to be able to do it all or right to the end.',
    structure:'[動詞ます形(ますを取る)] ＋ きれる／きれない',
    examples:[
      { jp:'この特大ラーメンは量が多いけど、とてもおいしいから最後まで食べきれる。', en:'This extra-large ramen has a huge portion, but it\'s so delicious that I can eat it all.' },
      { jp:'宝くじで10億円も当たったら、一生かかっても使いきれないだろう。', en:'If I won 1 billion yen in the lottery, I probably couldn\'t spend it all even if it took a lifetime.' }
    ],
    note:'Commonly paired with 食べる、使う、売る etc. (食べきる、使いきる、売りきる). 〜きれない emphasizes that the quantity or scope exceeds one\'s capacity — 100% completion is impossible.',
    compareTo:'〜終わる (action simply finishes); きれる emphasizes 100% complete with nothing left — quantity/capacity is the focus'
  },

  // 会話 1 · 印象と推測
  {
    "id": 65,
    "unit": "会話 1 · 印象と推測",
    "pattern": "〜といった",
    "english": "Such as",
    "structure": "AとかB＋といった＋N",
    "meaning": "Group examples under a category. The noun after といった tells us what the examples have in common.",
    "examples": [
      {
        "jp": "メールとか電話といった連絡手段がある。",
        "en": "There are ways to get in touch such as email and phone calls."
      },
      {
        "jp": "声の大きさや話す速さといった点に気をつけよう。",
        "en": "Pay attention to things like volume and speaking speed."
      }
    ],
    "note": "Try naming two apps, then add といった and a category.",
    "compareTo": "とか can end a casual list. といった introduces a noun."
  },
  {
    "id": 66,
    "unit": "会話 1 · 印象と推測",
    "pattern": "〜しかない",
    "english": "Have no choice but to",
    "structure": "V辞書形＋しかない",
    "meaning": "Present one action as the only option left after considering the alternatives.",
    "examples": [
      {
        "jp": "終電を逃したので、歩いて帰るしかない。",
        "en": "I missed the last train, so I have to walk home."
      },
      {
        "jp": "返信が来るまで待つしかない。",
        "en": "All we can do is wait for a reply."
      }
    ],
    "note": "Keep the verb affirmative. The negative is already in ない.",
    "compareTo": "待つだけ describes simply waiting. 待つしかない rules out other options."
  },
  {
    "id": 67,
    "unit": "会話 1 · 印象と推測",
    "pattern": "〜のだろう",
    "english": "I wonder / presumably",
    "structure": "普通形＋のだろう（N・ナ形＋なのだろう）",
    "meaning": "Infer an explanation or wonder privately about something you cannot see.",
    "examples": [
      {
        "jp": "返事がない。きっと忙しいのだろう。",
        "en": "There is no reply. They must be busy."
      },
      {
        "jp": "相手はどんな人なのだろう。",
        "en": "I wonder what the other person is like."
      }
    ],
    "note": "Say the second example aloud with なんだろう in place of なのだろう.",
    "compareTo": "のだろうか voices an open question. のではないか invites the listener to consider your theory."
  },
  {
    "id": 68,
    "unit": "会話 1 · 印象と推測",
    "pattern": "〜のではないか",
    "english": "Could it be that…?",
    "structure": "普通形＋のではないか（N・ナ形＋なのではないか）",
    "meaning": "Offer an interpretation while leaving room for disagreement.",
    "examples": [
      {
        "jp": "この表現は少し冷たいのではないか。",
        "en": "Might this wording sound a little cold?"
      },
      {
        "jp": "説明が足りなかったのではないかと思います。",
        "en": "I suspect the explanation was insufficient."
      }
    ],
    "note": "In conversation try んじゃないか. Use ではないでしょうか for a polite suggestion.",
    "compareTo": "のだろう often sounds like thinking aloud."
  },
  {
    "id": 69,
    "unit": "会話 1 · 印象と推測",
    "pattern": "〜ことも少なくない",
    "english": "It is fairly common to",
    "structure": "V辞書形＋ことも少なくない",
    "meaning": "Describe a recurring situation without claiming it always happens.",
    "examples": [
      {
        "jp": "肩書きで人を判断することも少なくない。",
        "en": "People quite often judge others by their titles."
      },
      {
        "jp": "短いメールが誤解を招くことも少なくない。",
        "en": "Short emails often cause misunderstandings."
      }
    ],
    "note": "Read the two negatives together. 少なくない means the number is appreciable.",
    "compareTo": "こともある only says it happens sometimes."
  },
  {
    "id": 70,
    "unit": "会話 1 · 印象と推測",
    "pattern": "〜とする",
    "english": "Attempt to / be about to",
    "structure": "V意向形＋とする",
    "meaning": "Focus on the moment someone makes an effort or is about to act.",
    "examples": [
      {
        "jp": "名前を覚えようとする姿勢が大切だ。",
        "en": "Making an effort to remember names matters."
      },
      {
        "jp": "名刺を渡そうとすると、電話が鳴った。",
        "en": "Just as I was about to hand over my card, the phone rang."
      }
    ],
    "note": "変わろうとしている describes a change about to happen. Form the volitional first. 渡す becomes 渡そう and 覚える becomes 覚えよう.",
    "compareTo": "てみる means actually trying something to see the result."
  },
  {
    "id": 71,
    "unit": "会話 1 · 印象と推測",
    "pattern": "〜かと思うような",
    "english": "So striking it seems like",
    "structure": "まるで＋普通形＋かと思うような＋N",
    "meaning": "Describe a quality so vivid that it suggests an imagined scene.",
    "examples": [
      {
        "jp": "まるで昔からの友人かと思うような話し方だった。",
        "en": "They spoke as if we had been friends for years."
      },
      {
        "jp": "まるで絵の中にいるかと思うような景色だった。",
        "en": "The view made me feel as though I were inside a painting."
      }
    ],
    "note": "Finish with a noun naming what created the impression.",
    "compareTo": "ような makes a comparison directly. かと思う adds the observer’s reaction."
  },
  {
    "id": 72,
    "unit": "会話 1 · 印象と推測",
    "pattern": "〜それだけで",
    "english": "That alone is enough",
    "structure": "事実・行動。＋それだけで＋結果",
    "meaning": "Point back to a single detail that produces a result.",
    "examples": [
      {
        "jp": "名前を覚えてくれた。それだけでうれしかった。",
        "en": "They remembered my name. That alone made me happy."
      },
      {
        "jp": "一言お礼を言う。それだけで印象が変わる。",
        "en": "Say a word of thanks. That alone changes the impression you make."
      }
    ],
    "note": "Practice in pairs. Give one small action and have a partner supply the result.",
    "compareTo": "それだけだ ends the statement with “that is all”."
  },
  {
    "id": 73,
    "unit": "会話 1 · 印象と推測",
    "pattern": "〜でもあれば",
    "english": "If there were even something like",
    "structure": "N＋でもあれば",
    "meaning": "Suggest one possible thing that would help, often a modest one.",
    "examples": [
      {
        "jp": "写真でもあれば、顔を思い出せるのに。",
        "en": "If only I had a photo or something, I could recall the face."
      },
      {
        "jp": "地図でもあれば、道を説明しやすい。",
        "en": "A map or something similar would make directions easier to explain."
      }
    ],
    "note": "のに at the end suggests the helpful thing is missing.",
    "compareTo": "があれば names a condition directly. でも leaves alternatives open."
  },
  {
    "id": 74,
    "unit": "会話 1 · 印象と推測",
    "pattern": "〜とはいえ",
    "english": "Granted that … even so",
    "structure": "普通形・N＋とはいえ",
    "meaning": "Acknowledge a fact before limiting the conclusion someone might draw from it.",
    "examples": [
      {
        "jp": "初対面とはいえ、そんなに緊張しなくてもいい。",
        "en": "Granted it is your first meeting, you need not be so nervous."
      },
      {
        "jp": "便利になったとはいえ、まだ手間がかかる。",
        "en": "Even though it has become more convenient, it still takes effort."
      }
    ],
    "note": "Try accepting a positive review first, then mention one drawback.",
    "compareTo": "とはいうものの is a longer concession that often introduces a reservation."
  },

  // 会話 2 · 配慮と責任
  {
    "id": 75,
    "unit": "会話 2 · 配慮と責任",
    "pattern": "〜うちに",
    "english": "While … / before things change",
    "structure": "V辞書形・Vている・Vない・イ形・ナ形な・Nの＋うちに",
    "meaning": "An ongoing state gives time for a gradual change or a chance to act.",
    "examples": [
      {
        "jp": "何度も話すうちに、緊張がほぐれた。",
        "en": "As we talked more and more, I relaxed."
      },
      {
        "jp": "忘れないうちに、名前をメモしておこう。",
        "en": "I’ll jot down the name before I forget."
      }
    ],
    "note": "Ask whether the outcome happened naturally or someone seized an opportunity. Both readings are possible.",
    "compareTo": "間ずっと stresses the entire duration."
  },
  {
    "id": 76,
    "unit": "会話 2 · 配慮と責任",
    "pattern": "〜なさい",
    "english": "Do this (authoritative instruction)",
    "structure": "Vます形の語幹＋なさい",
    "meaning": "Give a firm instruction from a position of authority.",
    "examples": [
      {
        "jp": "先生は「よく聞きなさい」と言った。",
        "en": "The teacher said, “Listen carefully.”"
      },
      {
        "jp": "帰ったら手を洗いなさい。",
        "en": "Wash your hands when you get home."
      }
    ],
    "note": "With a colleague, soften 聞きなさい to 聞いていただけますか.",
    "compareTo": "てください is a request. なさい assumes the right to instruct."
  },
  {
    "id": 77,
    "unit": "会話 2 · 配慮と責任",
    "pattern": "〜ばかり",
    "english": "Nothing but / keep doing",
    "structure": "N＋ばかり・Vて＋ばかりいる",
    "meaning": "Highlight a repeated action or a one-sided selection, often with frustration.",
    "examples": [
      {
        "jp": "注意書きばかりで、読む気がしない。",
        "en": "It is all warnings, so I have no desire to read it."
      },
      {
        "jp": "弟は文句を言ってばかりいる。",
        "en": "My brother keeps complaining."
      }
    ],
    "note": "Listen for the speaker’s attitude. Is the repetition welcome?",
    "compareTo": "Vたばかり describes something that just happened."
  },
  {
    "id": 78,
    "unit": "会話 2 · 配慮と責任",
    "pattern": "〜たつもり",
    "english": "Thought I had done",
    "structure": "Vた形＋つもり",
    "meaning": "Describe your belief about a completed action, often when reality differs.",
    "examples": [
      {
        "jp": "伝えたつもりだったが、相手は知らなかった。",
        "en": "I thought I had passed it on, but the other person knew nothing about it."
      },
      {
        "jp": "丁寧に書いたつもりでも、冷たく聞こえることがある。",
        "en": "Even when I think I wrote politely, it can sound cold."
      }
    ],
    "note": "Tell a story about a message you thought you sent. End with what actually happened.",
    "compareTo": "伝えるつもり is a future intention. 伝えたつもり looks back."
  },
  {
    "id": 79,
    "unit": "会話 2 · 配慮と責任",
    "pattern": "〜のではないだろうか",
    "english": "Might we consider that…?",
    "structure": "普通形＋のではないだろうか（N・ナ形＋なのではないだろうか）",
    "meaning": "Frame an opinion as a question for the reader, especially in essays.",
    "examples": [
      {
        "jp": "言い方にも問題があるのではないだろうか。",
        "en": "Might the wording also be part of the problem?"
      },
      {
        "jp": "必要なのは思いやりなのではないだろうか。",
        "en": "Could consideration for others be what we need?"
      }
    ],
    "note": "Rewrite a blunt conclusion as a question. Keep the claim itself clear.",
    "compareTo": "のではないか is shorter. Adding だろうか makes the conclusion more tentative."
  },
  {
    "id": 80,
    "unit": "会話 2 · 配慮と責任",
    "pattern": "〜めったに",
    "english": "Rarely / hardly ever",
    "structure": "めったに＋Vない",
    "meaning": "Describe a very low frequency with a negative verb.",
    "examples": [
      {
        "jp": "知らない番号の電話にはめったに出ない。",
        "en": "I rarely answer calls from unknown numbers."
      },
      {
        "jp": "この住所はめったに使いません。",
        "en": "I hardly ever use this address."
      }
    ],
    "note": "When you hear めったに, predict the negative ending before it arrives.",
    "compareTo": "全く〜ない rules out every occurrence."
  },
  {
    "id": 81,
    "unit": "会話 2 · 配慮と責任",
    "pattern": "〜として",
    "english": "In the role of",
    "structure": "N＋として",
    "meaning": "Identify the role or capacity in which someone acts.",
    "examples": [
      {
        "jp": "管理者として情報を守る責任がある。",
        "en": "As an administrator, I have a duty to protect information."
      },
      {
        "jp": "友人として意見を言いたい。",
        "en": "I want to offer my view as a friend."
      }
    ],
    "note": "Give two opinions on the same issue, first as a friend and then as a manager.",
    "compareTo": "に対して identifies the target of an action."
  },
  {
    "id": 82,
    "unit": "会話 2 · 配慮と責任",
    "pattern": "〜に対して",
    "english": "Toward / in contrast to",
    "structure": "N＋に対して・普通形＋のに対して",
    "meaning": "Mark the recipient of an attitude or set two facts side by side.",
    "examples": [
      {
        "jp": "他人に対しても礼儀を守ろう。",
        "en": "Let’s be courteous to strangers too."
      },
      {
        "jp": "兄が慎重なのに対して、弟は大胆だ。",
        "en": "While the older brother is cautious, the younger one is bold."
      }
    ],
    "note": "Look for two parallel descriptions to spot the contrast reading.",
    "compareTo": "について introduces a topic, as in 個人情報について話す."
  },
  {
    "id": 83,
    "unit": "会話 2 · 配慮と責任",
    "pattern": "〜はずだ",
    "english": "Expected to be true",
    "structure": "普通形・ナ形な・Nの＋はずだ",
    "meaning": "State an expectation based on evidence or a known arrangement.",
    "examples": [
      {
        "jp": "昨日送ったから、もう届いているはずだ。",
        "en": "I sent it yesterday, so it should have arrived by now."
      },
      {
        "jp": "担当者なら、方法を知っているはずだ。",
        "en": "The person in charge should know how."
      }
    ],
    "note": "Give the evidence first. What makes you expect that result?",
    "compareTo": "べきだ expresses a judgment about what someone ought to do."
  },
  {
    "id": 84,
    "unit": "会話 2 · 配慮と責任",
    "pattern": "〜どちらにしても",
    "english": "Either way",
    "structure": "AかBか。どちらにしても＋結論",
    "meaning": "Show that the same conclusion holds for either of two possibilities.",
    "examples": [
      {
        "jp": "電話かメールか。どちらにしても本人に確認しよう。",
        "en": "Phone or email? Either way, let’s check with the person directly."
      },
      {
        "jp": "行くか休むか迷っている。どちらにしても今夜連絡する。",
        "en": "I’m deciding whether to go or take the day off. Either way, I’ll get in touch tonight."
      }
    ],
    "note": "Have a partner offer two choices. Reply with something you will do in both cases.",
    "compareTo": "ところで changes the topic. どちらにしても ties your conclusion to the choices just raised."
  },

  // 会話 3 · 日常と依頼
  {
    "id": 85,
    "unit": "会話 3 · 日常と依頼",
    "pattern": "〜ほどだ",
    "english": "To such an extent that",
    "structure": "普通形＋ほどだ",
    "meaning": "Use an image or consequence to convey the degree of something.",
    "examples": [
      {
        "jp": "会場は静かで、時計の音が聞こえるほどだ。",
        "en": "The hall is so quiet you can hear the clock."
      },
      {
        "jp": "忙しくて、昼ご飯を食べる時間もないほどだ。",
        "en": "I am so busy I barely have time for lunch."
      }
    ],
    "note": "Describe a crowded train without saying 混んでいる. What could you barely do?",
    "compareTo": "Nほど〜はない ranks one thing above all others."
  },
  {
    "id": 86,
    "unit": "会話 3 · 日常と依頼",
    "pattern": "〜つい",
    "english": "Without meaning to",
    "structure": "つい＋Vてしまう",
    "meaning": "Describe an unplanned reaction or a lapse in self-control.",
    "examples": [
      {
        "jp": "いい香りがして、つい店に入ってしまった。",
        "en": "It smelled so good that I went inside without thinking."
      },
      {
        "jp": "食事中もつい画面を見てしまう。",
        "en": "Even during meals I catch myself looking at the screen."
      }
    ],
    "note": "Describe a habit you want to change. Add the trigger first.",
    "compareTo": "ついさっき means just a moment ago."
  },
  {
    "id": 87,
    "unit": "会話 3 · 日常と依頼",
    "pattern": "〜と思われている",
    "english": "It is widely believed that",
    "structure": "普通形＋と思われている",
    "meaning": "Report a shared perception without necessarily endorsing it.",
    "examples": [
      {
        "jp": "この花は育てやすいと思われている。",
        "en": "This flower is generally thought to be easy to grow."
      },
      {
        "jp": "彼は無口だと思われている。",
        "en": "People generally think he is quiet."
      }
    ],
    "note": "Keep だ after a noun or a na-adjective. Then explain whether you agree.",
    "compareTo": "と思っている identifies a belief held by a particular person."
  },
  {
    "id": 88,
    "unit": "会話 3 · 日常と依頼",
    "pattern": "〜てきた",
    "english": "Has developed up to now",
    "structure": "Vて形＋きた",
    "meaning": "Look back at a process leading up to the present.",
    "examples": [
      {
        "jp": "子どもの頃から花を育ててきた。",
        "en": "I have grown flowers since childhood."
      },
      {
        "jp": "最近、花の名前が少しずつ分かってきた。",
        "en": "Lately I have gradually started to recognize flower names."
      }
    ],
    "note": "Use a starting point for a long habit or 少しずつ for a gradual change.",
    "compareTo": "ていく looks ahead from a reference point."
  },
  {
    "id": 89,
    "unit": "会話 3 · 日常と依頼",
    "pattern": "〜なくなった",
    "english": "No longer do",
    "structure": "Vない形のない→なくなった",
    "meaning": "Describe a change from a previous habit or ability.",
    "examples": [
      {
        "jp": "引っ越してから、あまり歩かなくなった。",
        "en": "Since moving I hardly walk anymore."
      },
      {
        "jp": "忙しくなって、庭の手入れができなくなった。",
        "en": "I got busy and could no longer tend the garden."
      }
    ],
    "note": "Compare 歩かなくなった with 歩けなくなった. Only the latter explicitly says you lost the ability.",
    "compareTo": "ない states the current situation without describing a change."
  },
  {
    "id": 90,
    "unit": "会話 3 · 日常と依頼",
    "pattern": "〜ながら",
    "english": "While doing another action",
    "structure": "Vます形の語幹＋ながら＋V",
    "meaning": "One person performs two actions at once. The final verb gives the main action.",
    "examples": [
      {
        "jp": "花を見ながら公園を歩いた。",
        "en": "I walked through the park looking at flowers."
      },
      {
        "jp": "画面を見ながらご飯を食べている。",
        "en": "I’m eating while looking at a screen."
      }
    ],
    "note": "Swap the actions to change the focus. For contrast, 知っていながら黙っていた means “I kept quiet even though I knew.”",
    "compareTo": "うちに can introduce a change that happens on its own."
  },
  {
    "id": 91,
    "unit": "会話 3 · 日常と依頼",
    "pattern": "〜てよかった",
    "english": "I’m glad I did",
    "structure": "Vて形＋よかった",
    "meaning": "Look back on an action with relief or satisfaction.",
    "examples": [
      {
        "jp": "花の名前を聞いてよかった。",
        "en": "I’m glad I asked the name of the flower."
      },
      {
        "jp": "早めに相談してよかった。",
        "en": "I’m glad I asked for advice early."
      }
    ],
    "note": "Give the reason for your relief in the following sentence.",
    "compareTo": "ばよかった often expresses regret about an action you did not take."
  },
  {
    "id": 92,
    "unit": "会話 3 · 日常と依頼",
    "pattern": "〜てほしい",
    "english": "Want someone to do something",
    "structure": "人に＋Vて形＋ほしい",
    "meaning": "State a wish about another person’s behavior.",
    "examples": [
      {
        "jp": "夜は静かにしてほしい。",
        "en": "I want you to keep it down at night."
      },
      {
        "jp": "友達を呼ぶ前に知らせてほしい。",
        "en": "I’d like you to let me know before inviting friends over."
      }
    ],
    "note": "For a negative wish use ないでほしい, as in まだ帰らないでほしい. A direct wish can sound demanding. Try turning it into a question with てもらえないかな.",
    "compareTo": "たい normally describes what the speaker wants to do personally."
  },
  {
    "id": 93,
    "unit": "会話 3 · 日常と依頼",
    "pattern": "〜てもらえないかな",
    "english": "Could you possibly…?",
    "structure": "Vて形＋もらえないかな",
    "meaning": "Make an informal request by wondering aloud whether someone could help.",
    "examples": [
      {
        "jp": "音を少し下げてもらえないかな。",
        "en": "Could you turn the volume down a little?"
      },
      {
        "jp": "ここに名前を書いてもらえないかな。",
        "en": "Could you write your name here?"
      }
    ],
    "note": "Use this with someone familiar. With a stranger try いただけませんか after the verb’s て form.",
    "compareTo": "てほしい states the desired action directly."
  },
  {
    "id": 94,
    "unit": "会話 3 · 日常と依頼",
    "pattern": "〜ように気をつける",
    "english": "Take care to / make sure not to",
    "structure": "V辞書形・Vない形＋ように気をつける",
    "meaning": "Respond to feedback by naming a specific precaution.",
    "examples": [
      {
        "jp": "夜は音を立てないように気をつける。",
        "en": "I’ll take care not to make noise at night."
      },
      {
        "jp": "次からは窓を閉めるように気をつける。",
        "en": "I’ll make sure to close the window next time."
      }
    ],
    "note": "Role-play a roommate’s complaint. Acknowledge it and promise one concrete change.",
    "compareTo": "ようにしている describes an ongoing effort or routine."
  },

  // ════════════════════════════════════════════
  //  ADD NEW UNITS BELOW THIS LINE
  //  Next id to use: 195
  //  Next unit label: Unit 5-1
  // ════════════════════════════════════════════
];
