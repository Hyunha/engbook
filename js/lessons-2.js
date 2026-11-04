/* 수업 데이터 2: 시제, 조동사, 여러 가지 문장. 표기법은 lessons-1.js 맨 위 설명 참고. */
window.LESSONS.push(
{
  id: "past-be", part: "p5", title: "be동사의 과거 was, were",
  one: "am, is는 was로, are는 were로 바꾸면 '~이었다, ~에 있었다'가 돼요.",
  sections: [
    { h: "현재를 과거로 바꾸기",
      table: { head: ["현재", "과거", "주어"], rows: [
        ["am, is", "was", "I, he, she, it, 단수"],
        ["are", "were", "you, we, they, 복수"]
      ] },
      ex: [
        ["I/S|was/V|sick/C|yesterday/M", "나는 어제 아팠다."],
        ["They/S|were/V|at the park/M|last Sunday/M", "그들은 지난 일요일에 공원에 있었다."]
      ] },
    { h: "부정문과 의문문",
      p: "현재형과 만드는 방법이 같아요. 부정은 뒤에 not, 질문은 맨 앞으로 옮겨요. was not은 wasn't, were not은 weren't로 줄여요.",
      ex: [
        ["She/S|wasn't/V|at home/M", "그녀는 집에 없었다."],
        ["Were/V|you/S|busy/C|?", "너는 바빴니?  Yes, I was. / No, I wasn't."]
      ],
      tip: "과거를 나타내는 말을 찾으세요. yesterday, last week, ago, then이 보이면 과거 시제예요." }
  ],
  traps: [
    { bad: "I were tired.", good: "I was tired.", why: "I의 과거는 was예요." },
    { bad: "We was late.", good: "We were late.", why: "복수 주어는 were예요." },
    { bad: "He is sick yesterday.", good: "He was sick yesterday.", why: "yesterday가 있으니 과거형을 써요." }
  ],
  quiz: [
    { type: "fill", q: "빈칸에 was 또는 were를 쓰세요.", en: "My parents ___ in Jeju last week.", a: ["were"], why: "my parents는 복수이므로 were예요." },
    { type: "fill", q: "빈칸에 was 또는 were를 쓰세요.", en: "It ___ cold yesterday.", a: ["was"], why: "it은 단수이므로 was예요." },
    { type: "fix", q: "틀린 단어를 눌러 보세요.", s: ["She", "is", "at", "home", "last", "night."], at: 1, to: "was", why: "last night가 있으니 과거형 was를 써요." },
    { type: "order", q: "너는 어제 학교에 있었니?", w: ["at school", "Were", "yesterday", "you"], a: "Were you at school yesterday", why: "be동사 과거형을 맨 앞으로 옮겨요." },
    { type: "choice", q: "Was he your teacher? 의 대답으로 알맞은 것은?", o: ["Yes, he is.", "Yes, he was.", "Yes, he did.", "Yes, he were."], a: 1, why: "was로 물으면 was로 답해요." },
    { type: "order", q: "우리는 어제 바쁘지 않았다.", w: ["busy", "weren't", "We", "yesterday"], a: "We weren't busy yesterday", why: "주어 + weren't + 보어 + 때 순서예요." }
  ]
},
{
  id: "past-verb", part: "p5", title: "일반동사의 과거",
  one: "동사에 -ed를 붙이거나 불규칙 모양으로 바꿔요. 주어에 따라 달라지지 않아요.",
  sections: [
    { h: "규칙 변화: -ed 붙이기",
      table: { head: ["동사의 끝", "방법", "예"], rows: [
        ["대부분", "-ed", "walk → walked, play → played"],
        ["-e", "-d", "like → liked, love → loved"],
        ["자음 + y", "y를 i로 바꾸고 -ed", "study → studied, cry → cried"],
        ["단모음 + 단자음", "자음을 한 번 더 쓰고 -ed", "stop → stopped, plan → planned"]
      ] } },
    { h: "불규칙 변화: 많이 나오는 동사",
      p: "자주 쓰는 동사일수록 불규칙이 많아요. 한꺼번에 외우기보다 매일 5개씩 소리 내어 읽어 보세요.",
      table: { head: ["현재", "과거", "뜻", "현재", "과거", "뜻"], rows: [
        ["go", "went", "가다", "see", "saw", "보다"],
        ["come", "came", "오다", "eat", "ate", "먹다"],
        ["have", "had", "가지다", "drink", "drank", "마시다"],
        ["do", "did", "하다", "make", "made", "만들다"],
        ["get", "got", "얻다", "buy", "bought", "사다"],
        ["take", "took", "가져가다", "read", "read", "읽다"],
        ["write", "wrote", "쓰다", "put", "put", "놓다"],
        ["meet", "met", "만나다", "cut", "cut", "자르다"]
      ] },
      tip: "read는 과거형도 철자가 같지만 발음이 달라요. 현재는 [리드], 과거는 [레드]예요." },
    { h: "부정문과 의문문: did 하나로 끝",
      p: "주어가 누구든 <code>didn't</code>와 <code>Did</code>를 써요. 뒤의 동사는 언제나 원형이에요.",
      ex: [
        ["I/S|went/V|to the zoo/M|yesterday/M", "나는 어제 동물원에 갔다."],
        ["She/S|didn't go/V|to the zoo/M", "그녀는 동물원에 가지 않았다."],
        ["Did/A|you/S|eat/V|lunch/O|?", "너는 점심을 먹었니?  Yes, I did. / No, I didn't."]
      ] }
  ],
  traps: [
    { bad: "I goed to school.", good: "I went to school.", why: "go는 불규칙 동사예요." },
    { bad: "He didn't went home.", good: "He didn't go home.", why: "didn't 뒤에는 동사원형을 써요." },
    { bad: "Did you saw it?", good: "Did you see it?", why: "Did 뒤에도 동사원형을 써요." }
  ],
  quiz: [
    { type: "fill", q: "과거형을 쓰세요.", en: "study → ___", a: ["studied"], why: "자음 + y이므로 y를 i로 바꾸고 -ed예요." },
    { type: "fill", q: "과거형을 쓰세요.", en: "stop → ___", a: ["stopped"], why: "단모음 + 단자음이므로 p를 한 번 더 써요." },
    { type: "fill", q: "괄호의 동사를 과거형으로 쓰세요.", en: "We ___ a movie last night. (see)", a: ["saw"], why: "see의 과거형은 saw예요." },
    { type: "fill", q: "괄호의 동사를 과거형으로 쓰세요.", en: "My mom ___ a cake yesterday. (make)", a: ["made"], why: "make의 과거형은 made예요." },
    { type: "fix", q: "틀린 단어를 눌러 보세요.", s: ["Did", "she", "bought", "the", "book?"], at: 2, to: "buy", why: "Did 뒤에는 동사원형을 써요." },
    { type: "order", q: "나는 어제 아침을 먹지 않았다.", w: ["eat", "didn't", "breakfast", "I", "yesterday"], a: "I didn't eat breakfast yesterday", why: "didn't + 동사원형 + 목적어 + 때 순서예요." },
    { type: "choice", q: "과거형이 잘못 짝지어진 것은?", o: ["have - had", "go - went", "take - taked", "write - wrote"], a: 2, why: "take의 과거형은 took이에요." }
  ]
},
{
  id: "progressive", part: "p5", title: "현재진행형 be + -ing",
  one: "'지금 ~하고 있다'는 am, are, is 뒤에 동사-ing를 붙여요.",
  sections: [
    { h: "만드는 방법",
      ex: [
        ["I/S|am reading/V|a book/O", "나는 책을 읽고 있다."],
        ["He/S|is cooking/V|now/M", "그는 지금 요리하고 있다."],
        ["They/S|aren't sleeping/V", "그들은 자고 있지 않다."],
        ["Are/A|you/S|studying/V|?", "너는 공부하고 있니?  Yes, I am. / No, I'm not."]
      ],
      tip: "be동사의 과거를 쓰면 과거진행이 돼요. I was reading. (나는 읽고 있었다)" },
    { h: "-ing 붙이는 규칙",
      table: { head: ["동사의 끝", "방법", "예"], rows: [
        ["대부분", "-ing", "eat → eating, go → going"],
        ["-e", "e를 빼고 -ing", "make → making, come → coming"],
        ["-ie", "ie를 y로 바꾸고 -ing", "die → dying, lie → lying"],
        ["단모음 + 단자음", "자음을 한 번 더 쓰고 -ing", "run → running, sit → sitting"]
      ] } },
    { h: "진행형으로 쓰지 않는 동사",
      p: "상태를 나타내는 동사는 보통 진행형으로 쓰지 않아요. <code>like</code>, <code>love</code>, <code>know</code>, <code>want</code>가 대표적이에요. <code>have</code>는 '가지다'일 때는 진행형으로 쓰지 않지만, '먹다'일 때는 쓸 수 있어요." }
  ],
  traps: [
    { bad: "I reading a book.", good: "I am reading a book.", why: "be동사를 빼면 안 돼요." },
    { bad: "She is makeing a cake.", good: "She is making a cake.", why: "-e로 끝나면 e를 빼고 -ing를 붙여요." },
    { bad: "I am knowing him.", good: "I know him.", why: "know는 상태 동사이므로 진행형으로 쓰지 않아요." }
  ],
  quiz: [
    { type: "fill", q: "-ing 형태를 쓰세요.", en: "run → ___", a: ["running"], why: "단모음 + 단자음이므로 n을 한 번 더 써요." },
    { type: "fill", q: "-ing 형태를 쓰세요.", en: "write → ___", a: ["writing"], why: "e를 빼고 -ing를 붙여요." },
    { type: "fill", q: "빈칸에 알맞은 be동사를 쓰세요.", en: "My friends ___ playing soccer now.", a: ["are"], why: "복수 주어이므로 are예요." },
    { type: "order", q: "그녀는 지금 노래하고 있다.", w: ["singing", "She", "now", "is"], a: "She is singing now", why: "주어 + is + 동사-ing 순서예요." },
    { type: "fix", q: "틀린 단어를 눌러 보세요.", s: ["He", "is", "wanting", "a", "new", "phone."], at: 2, to: "wants", why: "want는 상태 동사예요. He wants a new phone.이 맞아요." },
    { type: "choice", q: "Is Tom sleeping? 의 대답으로 알맞은 것은?", o: ["Yes, he does.", "No, he doesn't.", "No, he isn't.", "No, he don't."], a: 2, why: "Is로 물으면 is로 답해요." }
  ]
},
{
  id: "future", part: "p5", title: "미래 will과 be going to",
  one: "will + 동사원형, be going to + 동사원형. 둘 다 '~할 것이다'예요.",
  sections: [
    { h: "will",
      p: "주어가 무엇이든 모양이 같아요. 뒤에는 동사원형을 써요. 부정은 will not, 줄여서 <code>won't</code>예요.",
      ex: [
        ["I/S|will help/V|you/O", "내가 너를 도와줄게."],
        ["It/S|won't rain/V|tomorrow/M", "내일은 비가 오지 않을 것이다."],
        ["Will/A|you/S|come/V|?", "너 올 거니?  Yes, I will. / No, I won't."]
      ] },
    { h: "be going to",
      p: "be동사는 주어에 맞춰 바꿔요. 이미 계획해 둔 일을 말할 때 자주 써요.",
      ex: [
        ["We/S|are going to visit/V|Busan/O|next week/M", "우리는 다음 주에 부산을 방문할 것이다."],
        ["She/S|is not going to buy/V|it/O", "그녀는 그것을 사지 않을 것이다."],
        ["Are/A|you/S|going to study/V|?", "너는 공부할 거니?"]
      ],
      tip: "미래를 나타내는 말을 찾으세요. tomorrow, next week, soon, later가 보이면 미래 시제예요." }
  ],
  traps: [
    { bad: "He will goes home.", good: "He will go home.", why: "will 뒤에는 동사원형을 써요." },
    { bad: "I will am a doctor.", good: "I will be a doctor.", why: "am의 동사원형은 be예요." },
    { bad: "She going to swim.", good: "She is going to swim.", why: "be동사가 빠지면 안 돼요." }
  ],
  quiz: [
    { type: "fix", q: "틀린 단어를 눌러 보세요.", s: ["My", "sister", "will", "is", "a", "singer."], at: 3, to: "be", why: "will 뒤에는 동사원형 be를 써요." },
    { type: "fill", q: "빈칸에 알맞은 be동사를 쓰세요.", en: "They ___ going to play baseball tomorrow.", a: ["are"], why: "they의 짝은 are예요." },
    { type: "fill", q: "will not의 줄임말을 쓰세요.", en: "I ___ tell him. (말하지 않을 거야)", a: ["won't", "will not"], why: "will not은 won't로 줄여요." },
    { type: "order", q: "우리는 내일 영화를 볼 것이다.", w: ["will", "We", "a movie", "tomorrow", "watch"], a: "We will watch a movie tomorrow", why: "주어 + will + 동사원형 + 목적어 + 때 순서예요." },
    { type: "order", q: "너는 이번 주말에 무엇을 할 거니?", w: ["going to", "What", "this weekend", "are", "do", "you"], a: "What are you going to do this weekend", why: "의문사 + be동사 + 주어 + going to + 동사원형 순서예요." },
    { type: "choice", q: "다음 문장과 뜻이 같은 것은? I will study hard.", o: ["I am studying hard.", "I am going to study hard.", "I studied hard.", "I study hard."], a: 1, why: "will과 be going to는 모두 미래를 나타내요." }
  ]
},
{
  id: "can-may", part: "p6", title: "조동사 can과 may",
  one: "조동사는 동사 앞에서 뜻을 더해 줘요. 뒤에는 항상 동사원형이에요.",
  sections: [
    { h: "조동사의 세 가지 규칙",
      p: "첫째, 뒤에 동사원형을 써요. 둘째, 주어가 he, she여도 -s를 붙이지 않아요. 셋째, 부정은 뒤에 not, 질문은 맨 앞으로 옮겨요. do나 does는 쓰지 않아요." },
    { h: "can",
      table: { head: ["뜻", "예", "해석"], rows: [
        ["~할 수 있다 (능력)", "She can swim.", "그녀는 수영할 수 있다."],
        ["~해도 된다 (허락)", "You can go now.", "너는 지금 가도 된다."],
        ["~해 주겠니? (부탁)", "Can you help me?", "나를 도와줄 수 있니?"]
      ] },
      ex: [
        ["I/S|can't ride/V|a bike/O", "나는 자전거를 탈 수 없다."],
        ["Can/A|you/S|speak/V|English/O|?", "너는 영어를 할 수 있니?  Yes, I can. / No, I can't."]
      ],
      tip: "can은 be able to로 바꿀 수 있어요. She can swim. = She is able to swim." },
    { h: "may",
      table: { head: ["뜻", "예", "해석"], rows: [
        ["~해도 된다 (허락)", "May I come in?", "들어가도 될까요?"],
        ["~일지도 모른다 (추측)", "He may be at home.", "그는 집에 있을지도 모른다."]
      ] } }
  ],
  traps: [
    { bad: "She cans swim.", good: "She can swim.", why: "조동사에는 -s를 붙이지 않아요." },
    { bad: "He can swims.", good: "He can swim.", why: "조동사 뒤에는 동사원형을 써요." },
    { bad: "Do you can swim?", good: "Can you swim?", why: "조동사가 있으면 do를 쓰지 않아요." }
  ],
  quiz: [
    { type: "fix", q: "틀린 단어를 눌러 보세요.", s: ["My", "brother", "can", "plays", "the", "guitar."], at: 3, to: "play", why: "can 뒤에는 동사원형을 써요." },
    { type: "order", q: "너는 일본어를 말할 수 있니?", w: ["speak", "you", "Japanese", "Can"], a: "Can you speak Japanese", why: "조동사 + 주어 + 동사원형 순서예요." },
    { type: "fill", q: "빈칸에 알맞은 말을 쓰세요. 같은 뜻이 되도록 합니다.", en: "Tom can cook. = Tom is ___ to cook.", a: ["able"], why: "can은 be able to로 바꿀 수 있어요." },
    { type: "choice", q: "You may go home.에서 may의 뜻은?", o: ["~해야 한다", "~해도 된다", "~할 수 없다", "~할 것이다"], a: 1, why: "허락을 나타내요." },
    { type: "choice", q: "It may rain tonight.의 뜻은?", o: ["오늘 밤 비가 와도 된다.", "오늘 밤 비가 올지도 모른다.", "오늘 밤 비가 왔다.", "오늘 밤 비가 와야 한다."], a: 1, why: "may는 추측을 나타낼 수 있어요." },
    { type: "order", q: "그녀는 수영을 할 수 없다.", w: ["swim", "She", "can't"], a: "She can't swim", why: "주어 + can't + 동사원형 순서예요." }
  ]
},
{
  id: "must-should", part: "p6", title: "조동사 must, have to, should",
  one: "must와 have to는 '꼭 해야 한다', should는 '하는 게 좋다'예요.",
  sections: [
    { h: "must와 have to: ~해야 한다",
      p: "<code>have to</code>는 조동사처럼 쓰지만 모양은 일반동사예요. 주어가 he, she이면 has to, 과거이면 had to가 돼요. must에는 과거형이 없어서 had to로 써요.",
      ex: [
        ["You/S|must wear/V|a helmet/O", "너는 헬멧을 써야 한다."],
        ["She/S|has to study/V|today/M", "그녀는 오늘 공부해야 한다."],
        ["I/S|had to wait/V|for an hour/M", "나는 한 시간을 기다려야 했다."]
      ] },
    { h: "부정문은 뜻이 달라져요",
      p: "시험에 정말 자주 나오는 부분이에요. 표로 구별해 두세요.",
      table: { head: ["표현", "뜻", "예"], rows: [
        ["must not (mustn't)", "~하면 안 된다 (금지)", "You must not run here."],
        ["don't have to", "~할 필요가 없다", "You don't have to run."]
      ] } },
    { h: "should: ~하는 게 좋다",
      p: "충고나 조언을 할 때 써요. must보다 부드러운 표현이에요.",
      ex: [
        ["You/S|should go/V|to bed/M|early/M", "너는 일찍 자는 게 좋겠다."],
        ["We/S|shouldn't eat/V|too much/O", "우리는 너무 많이 먹지 않는 게 좋다."]
      ] },
    { h: "must의 다른 뜻",
      p: "<code>must be</code>는 '~임에 틀림없다'라는 강한 추측도 나타내요. He must be tired. (그는 피곤한 것이 틀림없다)" }
  ],
  traps: [
    { bad: "He have to go.", good: "He has to go.", why: "주어가 he이므로 has to예요." },
    { bad: "She musts study.", good: "She must study.", why: "조동사에는 -s를 붙이지 않아요." },
    { bad: "You should to go.", good: "You should go.", why: "should 뒤에 to를 쓰지 않아요." }
  ],
  quiz: [
    { type: "choice", q: "You don't have to come.의 뜻은?", o: ["너는 오면 안 된다.", "너는 올 필요가 없다.", "너는 와야 한다.", "너는 올 수 없다."], a: 1, why: "don't have to는 '~할 필요가 없다'예요." },
    { type: "choice", q: "You must not touch it.의 뜻은?", o: ["너는 그것을 만져야 한다.", "너는 그것을 만질 필요가 없다.", "너는 그것을 만지면 안 된다.", "너는 그것을 만질 수 있다."], a: 2, why: "must not은 금지를 나타내요." },
    { type: "fill", q: "주어에 맞게 빈칸을 채우세요.", en: "My dad ___ to work on Saturday.", a: ["has"], why: "my dad는 3인칭 단수이므로 has to예요." },
    { type: "fill", q: "과거로 쓰세요.", en: "Yesterday I ___ to clean my room.", a: ["had"], why: "must나 have to의 과거는 had to예요." },
    { type: "fix", q: "틀린 단어를 눌러 보세요.", s: ["You", "should", "to", "drink", "water."], at: 2, to: "(삭제)", why: "should 뒤에는 바로 동사원형을 써요." },
    { type: "order", q: "너는 숙제를 해야 한다.", w: ["must", "your homework", "You", "do"], a: "You must do your homework", why: "주어 + must + 동사원형 + 목적어 순서예요." }
  ]
},
{
  id: "wh-questions", part: "p7", title: "의문사 의문문",
  one: "궁금한 내용을 묻는 말을 맨 앞에 놓고, 그 뒤는 보통 의문문 순서대로 써요.",
  sections: [
    { h: "의문사 6가지",
      table: { head: ["의문사", "뜻", "예"], rows: [
        ["who", "누구", "Who is she?"],
        ["what", "무엇", "What do you want?"],
        ["when", "언제", "When is your birthday?"],
        ["where", "어디", "Where do you live?"],
        ["why", "왜", "Why are you sad?"],
        ["how", "어떻게", "How do you go to school?"]
      ] } },
    { h: "문장 만드는 순서",
      p: "일반 의문문을 먼저 만들고, 그 앞에 의문사만 붙이면 돼요. 대답은 Yes, No가 아니라 물어본 내용으로 해요.",
      ex: [
        ["Where/W|is/V|my bag/S|?", "내 가방은 어디에 있니?  It's on the desk."],
        ["What/W|do/A|you/S|like/V|?", "너는 무엇을 좋아하니?  I like music."],
        ["Why/W|did/A|she/S|cry/V|?", "그녀는 왜 울었니?  Because she was sad."]
      ] },
    { h: "how + 단어: 얼마나",
      table: { head: ["표현", "묻는 것", "예"], rows: [
        ["How old", "나이", "How old are you?"],
        ["How tall", "키, 높이", "How tall is he?"],
        ["How much", "가격, 양", "How much is it?"],
        ["How many + 복수명사", "개수", "How many books do you have?"],
        ["How often", "얼마나 자주", "How often do you exercise?"]
      ] },
      tip: "Who가 주어일 때는 바로 동사가 와요. Who broke the window? (누가 창문을 깼니?) 이때 did를 쓰지 않아요." }
  ],
  traps: [
    { bad: "Where you live?", good: "Where do you live?", why: "일반동사 문장에는 do가 필요해요." },
    { bad: "What does she likes?", good: "What does she like?", why: "does 뒤에는 동사원형을 써요." },
    { bad: "How many book do you have?", good: "How many books do you have?", why: "How many 뒤에는 복수명사를 써요." }
  ],
  quiz: [
    { type: "order", q: "너는 어디에 사니?", w: ["do", "live", "Where", "you"], a: "Where do you live", why: "의문사 + do + 주어 + 동사원형 순서예요." },
    { type: "order", q: "그는 왜 화가 났니?", w: ["he", "Why", "angry", "is"], a: "Why is he angry", why: "의문사 + be동사 + 주어 순서예요." },
    { type: "fill", q: "빈칸에 알맞은 의문사를 쓰세요.", en: "___ is your birthday? - It's May 5th.", a: ["When"], why: "날짜를 답했으니 '언제'예요." },
    { type: "fill", q: "빈칸에 알맞은 말을 쓰세요.", en: "How ___ pencils do you have? - Three.", a: ["many"], why: "개수를 물을 때는 How many예요." },
    { type: "choice", q: "How often do you play soccer? 의 대답으로 알맞은 것은?", o: ["At the park.", "With my friends.", "Twice a week.", "Because it's fun."], a: 2, why: "얼마나 자주 하는지 물었으니 '일주일에 두 번'이에요." },
    { type: "fix", q: "틀린 단어를 눌러 보세요.", s: ["What", "did", "you", "ate", "for", "lunch?"], at: 3, to: "eat", why: "did 뒤에는 동사원형을 써요." },
    { type: "choice", q: "Do you like pizza? 와 달리 What do you like? 에는 어떻게 답할까요?", o: ["Yes, I do.", "No, I don't.", "I like pizza.", "Yes, I like."], a: 2, why: "의문사 질문에는 Yes, No로 답하지 않아요." }
  ]
},
{
  id: "imperative", part: "p7", title: "명령문, 제안문, 감탄문",
  one: "주어 없이 동사원형으로 시작하면 명령, What과 How로 시작하면 감탄이에요.",
  sections: [
    { h: "명령문과 제안문",
      table: { head: ["종류", "모양", "예"], rows: [
        ["~해라", "동사원형 ~", "Open the door."],
        ["~하지 마라", "Don't + 동사원형 ~", "Don't run here."],
        ["~해라 (be동사)", "Be + 형용사", "Be quiet."],
        ["~하지 마라 (be동사)", "Don't be + 형용사", "Don't be late."],
        ["~하자", "Let's + 동사원형", "Let's go."],
        ["~하지 말자", "Let's not + 동사원형", "Let's not go."]
      ] },
      tip: "명령문 + and는 '그러면', 명령문 + or는 '그렇지 않으면'이에요. Hurry up, or you'll be late. (서둘러, 그렇지 않으면 늦을 거야)" },
    { h: "감탄문",
      p: "'정말 ~하구나!'를 나타내요. 뒤의 주어와 동사는 빼도 돼요.",
      table: { head: ["시작", "모양", "예"], rows: [
        ["What", "What + a(n) + 형용사 + 명사 (+ 주어 + 동사)!", "What a nice car (it is)!"],
        ["How", "How + 형용사나 부사 (+ 주어 + 동사)!", "How tall (he is)!"]
      ] },
      p2: "구별법은 간단해요. 강조하는 말 뒤에 명사가 있으면 What, 없으면 How예요." }
  ],
  traps: [
    { bad: "Not run here.", good: "Don't run here.", why: "금지는 Don't + 동사원형으로 시작해요." },
    { bad: "Are quiet.", good: "Be quiet.", why: "명령문은 동사원형으로 시작하고, are의 원형은 be예요." },
    { bad: "Let's goes home.", good: "Let's go home.", why: "Let's 뒤에는 동사원형을 써요." },
    { bad: "How a nice car!", good: "What a nice car!", why: "명사 car가 있으니 What을 써요." }
  ],
  quiz: [
    { type: "fill", q: "알맞은 말을 쓰세요.", en: "___ kind to your friends. (친구들에게 친절해라)", a: ["Be"], why: "kind는 형용사이므로 be동사의 원형 Be로 시작해요." },
    { type: "fill", q: "알맞은 말을 쓰세요.", en: "___ eat in the library. (도서관에서 먹지 마라)", a: ["Don't", "Do not"], why: "금지는 Don't로 시작해요." },
    { type: "fill", q: "What 또는 How를 쓰세요.", en: "___ a beautiful day!", a: ["What"], why: "뒤에 명사 day가 있으니 What이에요." },
    { type: "fill", q: "What 또는 How를 쓰세요.", en: "___ fast he runs!", a: ["How"], why: "fast 뒤에 명사가 없으니 How예요." },
    { type: "order", q: "오늘 축구하자.", w: ["soccer", "play", "Let's", "today"], a: "Let's play soccer today", why: "Let's + 동사원형 순서예요." },
    { type: "choice", q: "Study hard, ___ you will pass the test. 빈칸에 알맞은 말은?", o: ["and", "or", "but", "so"], a: 0, why: "'열심히 공부해, 그러면 합격할 거야'이므로 and예요." },
    { type: "fix", q: "틀린 단어를 눌러 보세요.", s: ["Don't", "is", "late", "for", "school."], at: 1, to: "be", why: "be동사 명령문의 부정은 Don't be예요." }
  ]
},
{
  id: "there-is", part: "p7", title: "There is, There are",
  one: "'~이 있다'는 There is + 단수, There are + 복수예요.",
  sections: [
    { h: "뒤에 오는 말로 결정해요",
      p: "이 문장에서 There는 해석하지 않아요. 진짜 주어는 be동사 뒤에 있어서, 그 명사에 be동사를 맞춰요.",
      ex: [
        ["There|is/V|a cat/S|on the sofa/M", "소파 위에 고양이가 한 마리 있다."],
        ["There|are/V|three cats/S|on the sofa/M", "소파 위에 고양이가 세 마리 있다."],
        ["There|is/V|some milk/S|in the cup/M", "컵에 우유가 조금 있다. (셀 수 없는 명사는 단수 취급)"]
      ] },
    { h: "부정문, 의문문, 과거",
      ex: [
        ["There|isn't/V|a bank/S|near here/M", "이 근처에 은행이 없다."],
        ["Are/V|there/|any eggs/S|?", "달걀이 좀 있니?  Yes, there are. / No, there aren't."],
        ["There|were/V|many people/S|in the park/M", "공원에 많은 사람들이 있었다."]
      ] }
  ],
  traps: [
    { bad: "There is two books.", good: "There are two books.", why: "two books가 복수이므로 are를 써요." },
    { bad: "There are some water.", good: "There is some water.", why: "water는 셀 수 없어서 단수로 취급해요." },
    { bad: "There have a dog.", good: "There is a dog.", why: "'있다'를 have로 옮기면 안 돼요." }
  ],
  quiz: [
    { type: "fill", q: "is 또는 are를 쓰세요.", en: "There ___ many students in the gym.", a: ["are"], why: "many students는 복수예요." },
    { type: "fill", q: "is 또는 are를 쓰세요.", en: "There ___ a lot of water in the river.", a: ["is"], why: "water는 셀 수 없어서 단수 취급이에요." },
    { type: "fill", q: "알맞은 말을 쓰세요.", en: "There ___ a big tree here ten years ago.", a: ["was"], why: "ten years ago가 있고 a big tree가 단수이므로 was예요." },
    { type: "order", q: "상자 안에 사과 두 개가 있다.", w: ["two apples", "There", "in the box", "are"], a: "There are two apples in the box", why: "There are + 복수명사 + 장소 순서예요." },
    { type: "fix", q: "틀린 단어를 눌러 보세요.", s: ["There", "is", "five", "books", "on", "the", "desk."], at: 1, to: "are", why: "five books가 복수이므로 are예요." },
    { type: "choice", q: "Is there a park near here? 의 대답으로 알맞은 것은?", o: ["Yes, it is.", "Yes, there is.", "Yes, it does.", "Yes, there are."], a: 1, why: "there로 물으면 there로 답해요." }
  ]
}
);
