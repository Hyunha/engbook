/* 수업 데이터 4: 문장의 5형식. 표기법은 lessons-1.js 맨 위 설명 참고.
 * slots: "S V C" 처럼 쓰면 그 형식의 뼈대를 색 블록으로 보여 준다. */
window.PARTS.push({ id: "p10", name: "문장의 5형식", desc: "동사 뒤를 보면 문장 구조가 보여요" });

window.LESSONS.push(
{
  id: "forms-intro", part: "p10", title: "5형식 한눈에 보기",
  one: "꾸미는 말을 빼고 동사 뒤에 무엇이 남는지 보면 형식을 알 수 있어요.",
  sections: [
    { h: "형식이 뭐예요?",
      p: "영어 문장의 뼈대를 다섯 가지 모양으로 나눈 것이에요. 동사마다 뒤에 무엇이 와야 하는지가 정해져 있어서, 형식을 알면 긴 문장도 구조가 보이고 해석도 쉬워져요." },
    { h: "다섯 가지 뼈대",
      ex: [
        ["Birds/S|fly/V", "1형식: 주어 + 동사. 새들은 난다."],
        ["He/S|is/V|happy/C", "2형식: 주어 + 동사 + 보어. 그는 행복하다."],
        ["I/S|like/V|music/O", "3형식: 주어 + 동사 + 목적어. 나는 음악을 좋아한다."],
        ["Mom/S|gave/V|me/I|a book/D", "4형식: 주어 + 동사 + ~에게 + ~을. 엄마는 내게 책을 주셨다."],
        ["The news/S|made/V|me/O|sad/C", "5형식: 주어 + 동사 + 목적어 + 보어. 그 소식은 나를 슬프게 했다."]
      ] },
    { h: "꾸미는 말은 형식에 넣지 않아요",
      p: "장소, 시간, 방법을 알려 주는 말은 빼도 문장이 성립해요. 그래서 아무리 길어도 형식을 따질 때는 세지 않아요. 아래 문장은 길어 보여도 뼈대는 Birds fly뿐이라서 1형식이에요.",
      ex: [
        ["Birds/S|fly/V|high/M|in the sky/M|every morning/M", "새들은 매일 아침 하늘 높이 난다."]
      ],
      tip: "'전치사 + 명사'는 거의 꾸미는 말이에요. in the sky, at school, with my friends 같은 덩어리는 먼저 지우고 생각하세요." }
  ],
  traps: [
    { bad: "He runs in the park. → 3형식", good: "He runs in the park. → 1형식", why: "in the park는 장소를 꾸미는 말이라서 목적어가 아니에요." }
  ],
  quiz: [
    { type: "choice", q: "문장의 형식을 정할 때 세지 않는 것은?", o: ["주어", "목적어", "보어", "꾸미는 말"], a: 3, why: "꾸미는 말은 빼도 문장이 성립하므로 형식에 넣지 않아요." },
    { type: "choice", q: "She sings well at school.에서 뼈대만 남기면?", o: ["She sings", "She well", "sings at school", "She at school"], a: 0, why: "well과 at school은 꾸미는 말이에요. 뼈대는 She sings예요." },
    { type: "choice", q: "We play soccer after school.의 형식은?", o: ["1형식", "2형식", "3형식", "4형식"], a: 2, why: "after school을 빼면 We play soccer가 남아요. 주어 + 동사 + 목적어예요." },
    { type: "choice", q: "The baby is sleeping on the bed.의 형식은?", o: ["1형식", "2형식", "3형식", "5형식"], a: 0, why: "on the bed를 빼면 The baby is sleeping만 남으니 1형식이에요." },
    { type: "choice", q: "'주어 + 동사 + ~에게 + ~을' 모양은 몇 형식일까요?", o: ["2형식", "3형식", "4형식", "5형식"], a: 2, why: "목적어가 두 개인 4형식이에요." },
    { type: "order", q: "새들은 하늘에서 난다.", w: ["in the sky", "fly", "Birds"], a: "Birds fly in the sky", why: "뼈대 Birds fly를 먼저 쓰고 꾸미는 말을 붙여요." }
  ]
},
{
  id: "forms-1", part: "p10", title: "1형식: 주어 + 동사",
  one: "주어와 동사만 있어도 뜻이 완성되는 문장이에요.",
  sections: [
    { h: "뼈대", slots: "S V",
      p: "뒤에 다른 말이 없어도 문장이 끝나요. 실제로는 꾸미는 말이 함께 오는 경우가 많지만 형식에는 넣지 않아요.",
      ex: [
        ["The sun/S|rises/V", "해가 뜬다."],
        ["He/S|lives/V|in Seoul/M", "그는 서울에 산다."],
        ["They/S|arrived/V|late/M", "그들은 늦게 도착했다."],
        ["There|is/V|a book/S|on the desk/M", "책상 위에 책이 있다."]
      ] },
    { h: "1형식을 자주 만드는 동사",
      table: { head: ["뜻", "동사"], rows: [
        ["이동", "go, come, run, walk, fly, arrive"],
        ["머무름, 존재", "live, stay, sit, be (~에 있다)"],
        ["일어남", "happen, rise, fall"],
        ["그 밖의 동작", "sleep, cry, smile, work"]
      ] },
      tip: "There is, There are 문장도 1형식이에요. There는 주어가 아니고 진짜 주어는 be동사 뒤에 있어요." }
  ],
  traps: [
    { bad: "He arrived the station.", good: "He arrived at the station.", why: "arrive는 목적어를 바로 받지 않아서 at이 필요해요." },
    { bad: "I go to home.", good: "I go home.", why: "home은 여기서 부사라서 to를 쓰지 않아요." },
    { bad: "The accident was happened.", good: "The accident happened.", why: "happen은 그대로 '일어나다'라서 be동사를 함께 쓰지 않아요." }
  ],
  quiz: [
    { type: "choice", q: "1형식 문장은 어느 것일까요?", o: ["She is kind.", "She smiled brightly.", "She likes me.", "She gave me a pen."], a: 1, why: "brightly는 꾸미는 말이므로 She smiled만 남아요." },
    { type: "choice", q: "There are two cats in the room.의 형식은?", o: ["1형식", "2형식", "3형식", "4형식"], a: 0, why: "There is, There are 문장은 1형식이에요." },
    { type: "fix", q: "틀린 단어를 눌러 보세요.", s: ["We", "went", "to", "home", "early."], at: 2, to: "(삭제)", why: "home은 부사로 쓰여서 to가 필요 없어요. We went home early.가 맞아요." },
    { type: "fill", q: "알맞은 전치사를 쓰세요.", en: "The train arrived ___ the station.", a: ["at"], why: "arrive 뒤에 장소를 쓰려면 at이나 in이 필요해요. 역은 좁은 지점이므로 at이에요." },
    { type: "order", q: "내 남동생은 소파에서 잔다.", w: ["on the sofa", "sleeps", "My brother"], a: "My brother sleeps on the sofa", why: "주어 + 동사를 쓰고 장소를 붙이는 1형식이에요." },
    { type: "choice", q: "He works at a bank.에서 at a bank의 역할은?", o: ["주어", "보어", "목적어", "꾸미는 말"], a: 3, why: "일하는 장소를 알려 주는 꾸미는 말이에요." }
  ]
},
{
  id: "forms-2", part: "p10", title: "2형식: 주어 + 동사 + 보어",
  one: "동사 뒤의 말이 주어를 설명해요. 주어 = 보어 관계예요.",
  sections: [
    { h: "뼈대", slots: "S V C",
      p: "보어 자리에는 명사나 형용사가 와요. 주어와 보어 사이에 등호를 넣어 말이 되면 2형식이에요.",
      ex: [
        ["My mom/S|is/V|a nurse/C", "우리 엄마는 간호사이다. (my mom = a nurse)"],
        ["He/S|became/V|a singer/C", "그는 가수가 되었다. (he = a singer)"],
        ["The leaves/S|turn/V|red/C|in fall/M", "나뭇잎은 가을에 빨갛게 변한다."]
      ] },
    { h: "2형식을 만드는 동사",
      table: { head: ["종류", "동사", "예"], rows: [
        ["~이다", "be", "He is tall."],
        ["~이 되다", "become, get, turn, grow", "It got dark."],
        ["~인 상태로 있다", "keep, stay", "Stay calm."],
        ["감각동사", "look, feel, sound, smell, taste", "You look tired."],
        ["~인 것 같다", "seem", "She seems happy."]
      ] } },
    { h: "감각동사는 시험 단골이에요",
      p: "'행복하게 보인다'처럼 한국어로 '~하게'라고 해석되어도 뒤에는 부사가 아니라 형용사를 써요. 뒤에 명사를 쓰려면 <code>like</code>를 붙여요.",
      ex: [
        ["You/S|look/V|happy/C", "너는 행복해 보인다."],
        ["This soup/S|tastes/V|good/C", "이 수프는 맛이 좋다."],
        ["She/S|looks like/V|a doctor/C", "그녀는 의사처럼 보인다."]
      ] }
  ],
  traps: [
    { bad: "You look happily.", good: "You look happy.", why: "감각동사 뒤에는 형용사를 써요." },
    { bad: "This sounds greatly.", good: "This sounds great.", why: "sound도 감각동사예요." },
    { bad: "She looks a doctor.", good: "She looks like a doctor.", why: "감각동사 뒤에 명사가 오면 like를 붙여요." }
  ],
  quiz: [
    { type: "fix", q: "틀린 단어를 눌러 보세요.", s: ["This", "cake", "tastes", "sweetly."], at: 3, to: "sweet.", why: "감각동사 뒤에는 형용사를 써요." },
    { type: "choice", q: "빈칸에 알맞은 말은? That sounds ___.", o: ["great", "greatly", "to great", "greatness"], a: 0, why: "sound 뒤에는 형용사를 써요." },
    { type: "fill", q: "빈칸에 알맞은 말을 쓰세요.", en: "He looks ___ his father. (아버지처럼)", a: ["like"], why: "감각동사 뒤에 명사가 오면 like가 필요해요." },
    { type: "choice", q: "He became a teacher.에서 a teacher의 역할은?", o: ["목적어", "보어", "꾸미는 말", "주어"], a: 1, why: "He = a teacher이므로 보어예요." },
    { type: "choice", q: "2형식 문장은 어느 것일까요?", o: ["He met a singer.", "He runs fast.", "He became a singer.", "He gave me a book."], a: 2, why: "He = a singer 관계가 있어요. met의 a singer는 만난 대상이라 목적어예요." },
    { type: "order", q: "날씨가 추워졌다.", w: ["cold", "It", "got"], a: "It got cold", why: "get 뒤에 형용사가 오면 '~해지다'예요." },
    { type: "order", q: "그 꽃은 좋은 냄새가 난다.", w: ["good", "smells", "The flower"], a: "The flower smells good", why: "감각동사 + 형용사 순서예요." }
  ]
},
{
  id: "forms-3", part: "p10", title: "3형식: 주어 + 동사 + 목적어",
  one: "동작의 대상이 동사 뒤에 와요. 주어 ≠ 목적어예요.",
  sections: [
    { h: "뼈대", slots: "S V O",
      p: "목적어는 보통 '~을, ~를'로 해석해요. 가장 많이 쓰이는 문장 모양이에요.",
      ex: [
        ["She/S|reads/V|a book/O|every day/M", "그녀는 매일 책을 읽는다."],
        ["He/S|met/V|a singer/O", "그는 가수를 만났다. (he ≠ a singer)"],
        ["I/S|love/V|them/O", "나는 그들을 사랑한다."]
      ] },
    { h: "목적어 자리에 올 수 있는 말",
      p: "명사와 대명사뿐 아니라, 앞에서 배운 to부정사와 동명사도 목적어가 될 수 있어요.",
      ex: [
        ["I/S|want/V|to go home/O", "나는 집에 가고 싶다."],
        ["She/S|enjoys/V|cooking/O", "그녀는 요리하는 것을 즐긴다."]
      ],
      tip: "대명사가 목적어이면 목적격을 써요. I love they.가 아니라 I love them.이에요." },
    { h: "전치사를 붙이면 안 되는 동사",
      p: "한국어 해석 때문에 전치사를 넣기 쉬운 동사들이에요. 바로 뒤에 목적어를 써요.",
      table: { head: ["동사", "한국어 뜻", "맞는 예"], rows: [
        ["enter", "~에 들어가다", "enter the room"],
        ["reach", "~에 도착하다", "reach the top"],
        ["marry", "~와 결혼하다", "marry him"],
        ["resemble", "~를 닮다", "resemble my mom"],
        ["discuss", "~에 대해 토론하다", "discuss the plan"]
      ] } }
  ],
  traps: [
    { bad: "She entered into the room.", good: "She entered the room.", why: "enter는 전치사 없이 목적어를 바로 받아요." },
    { bad: "He resembles with his dad.", good: "He resembles his dad.", why: "resemble 뒤에 with를 쓰지 않아요." },
    { bad: "We discussed about the problem.", good: "We discussed the problem.", why: "discuss 뒤에 about을 쓰지 않아요." }
  ],
  quiz: [
    { type: "choice", q: "He met a doctor.의 a doctor와 He is a doctor.의 a doctor를 차례로 말하면?", o: ["목적어, 보어", "보어, 목적어", "목적어, 목적어", "보어, 보어"], a: 0, why: "만난 대상은 목적어이고, He = a doctor인 것은 보어예요." },
    { type: "fix", q: "틀린 단어를 눌러 보세요.", s: ["They", "reached", "at", "the", "top."], at: 2, to: "(삭제)", why: "reach는 전치사 없이 목적어를 바로 받아요." },
    { type: "fix", q: "틀린 단어를 눌러 보세요.", s: ["I", "really", "like", "he."], at: 3, to: "him.", why: "목적어 자리에는 목적격 him을 써요." },
    { type: "choice", q: "I want to buy a bike.의 형식은?", o: ["1형식", "2형식", "3형식", "4형식"], a: 2, why: "to buy a bike 전체가 want의 목적어예요." },
    { type: "order", q: "민수는 방과 후에 야구를 한다.", w: ["after school", "plays", "Minsu", "baseball"], a: "Minsu plays baseball after school", why: "주어 + 동사 + 목적어 + 꾸미는 말 순서예요." },
    { type: "order", q: "나는 그림 그리는 것을 즐긴다.", w: ["drawing pictures", "enjoy", "I"], a: "I enjoy drawing pictures", why: "enjoy의 목적어로 동명사를 써요." }
  ]
},
{
  id: "forms-4", part: "p10", title: "4형식: 주어 + 동사 + ~에게 + ~을",
  one: "'누구에게 무엇을' 주는 문장이에요. 목적어가 두 개예요.",
  sections: [
    { h: "뼈대", slots: "S V I D",
      p: "순서가 꼭 '~에게'(사람) 먼저, '~을'(물건) 나중이에요. 이런 동사를 수여동사(주는 동사)라고 불러요.",
      ex: [
        ["He/S|gave/V|me/I|a pen/D", "그는 내게 펜을 주었다."],
        ["She/S|teaches/V|us/I|English/D", "그녀는 우리에게 영어를 가르친다."],
        ["Dad/S|bought/V|my sister/I|a bike/D", "아빠는 여동생에게 자전거를 사 주셨다."]
      ] },
    { h: "3형식으로 바꾸기",
      p: "'~을'을 앞으로 보내고, '~에게' 앞에 전치사를 넣으면 3형식이 돼요. 뜻은 같아요. 어떤 전치사를 쓰는지는 동사에 따라 정해져 있어요.",
      table: { head: ["전치사", "동사", "4형식 → 3형식"], rows: [
        ["to", "give, send, show, teach, tell, write, lend, bring", "He gave me a pen. → He gave a pen to me."],
        ["for", "buy, make, cook, get", "Mom made me a cake. → Mom made a cake for me."],
        ["of", "ask", "He asked me a question. → He asked a question of me."]
      ] },
      tip: "외우는 방법: to는 상대방에게 물건이 건너가는 동사, for는 상대방을 위해 애써 주는 동사예요." }
  ],
  traps: [
    { bad: "He gave a pen me.", good: "He gave me a pen.", why: "4형식은 '~에게'가 먼저예요. 물건을 먼저 쓰려면 to를 넣어요. He gave a pen to me." },
    { bad: "He gave to me a pen.", good: "He gave me a pen.", why: "4형식 순서에는 전치사를 쓰지 않아요." },
    { bad: "She bought a bag to me.", good: "She bought a bag for me.", why: "buy는 전치사 for와 함께 써요." },
    { bad: "He explained me the rule.", good: "He explained the rule to me.", why: "explain은 4형식으로 쓰지 않는 동사예요." }
  ],
  quiz: [
    { type: "order", q: "그는 나에게 편지를 보냈다.", w: ["me", "a letter", "He", "sent"], a: "He sent me a letter", why: "동사 + ~에게 + ~을 순서예요." },
    { type: "order", q: "엄마는 내게 저녁을 요리해 주셨다.", w: ["dinner", "cooked", "Mom", "me"], a: "Mom cooked me dinner", why: "동사 + ~에게 + ~을 순서예요." },
    { type: "fill", q: "3형식이 되도록 전치사를 쓰세요.", en: "My dad cooked dinner ___ us.", a: ["for"], why: "cook은 for와 함께 써요." },
    { type: "fill", q: "3형식이 되도록 전치사를 쓰세요.", en: "She showed the photo ___ me.", a: ["to"], why: "show는 to와 함께 써요." },
    { type: "fill", q: "3형식이 되도록 전치사를 쓰세요.", en: "Can I ask a favor ___ you?", a: ["of"], why: "ask는 of와 함께 써요." },
    { type: "fix", q: "틀린 단어를 눌러 보세요.", s: ["She", "made", "a", "cake", "to", "me."], at: 4, to: "for", why: "make는 전치사 for와 함께 써요." },
    { type: "choice", q: "He teaches us English.와 뜻이 같은 문장은?", o: ["He teaches English us.", "He teaches English to us.", "He teaches English for us.", "He teaches to us English."], a: 1, why: "teach는 to와 함께 써요." }
  ]
},
{
  id: "forms-5", part: "p10", title: "5형식: 주어 + 동사 + 목적어 + 보어",
  one: "보어가 목적어를 설명해요. 목적어 = 보어 관계예요.",
  sections: [
    { h: "뼈대", slots: "S V O C",
      p: "2형식의 보어는 주어를 설명하고, 5형식의 보어는 목적어를 설명해요. 목적어와 보어 사이에 등호를 넣어 말이 되는지 확인하세요.",
      ex: [
        ["The news/S|made/V|me/O|sad/C", "그 소식은 나를 슬프게 했다. (me = sad)"],
        ["We/S|call/V|him/O|Tom/C", "우리는 그를 톰이라고 부른다. (him = Tom)"],
        ["I/S|found/V|the book/O|easy/C", "나는 그 책이 쉽다는 것을 알았다. (the book = easy)"]
      ] },
    { h: "5형식을 만드는 동사",
      table: { head: ["동사", "뜻", "예"], rows: [
        ["make", "~을 …하게 만들다", "The song makes me happy."],
        ["keep", "~을 …하게 유지하다", "Keep your room clean."],
        ["find", "~이 …하다는 것을 알다", "I found it difficult."],
        ["call", "~을 …라고 부르다", "They call her Queen."],
        ["name", "~을 …라고 이름 짓다", "They named the baby Mina."]
      ] },
      tip: "미리 알아 두기: want me to go처럼 보어 자리에 to부정사가 오는 5형식도 있어요. 중학교 2학년에서 자세히 배워요." },
    { h: "4형식과 헷갈리지 마세요",
      p: "같은 make인데 형식이 달라요. 목적어와 그 뒤의 말이 같은 것을 가리키는지 확인하면 구별돼요.",
      ex: [
        ["She/S|made/V|me/I|a cake/D", "4형식: 그녀는 내게 케이크를 만들어 주었다. (me ≠ a cake)"],
        ["She/S|made/V|me/O|happy/C", "5형식: 그녀는 나를 행복하게 했다. (me = happy)"]
      ] }
  ],
  traps: [
    { bad: "The news made me sadly.", good: "The news made me sad.", why: "보어 자리에는 부사가 아니라 형용사를 써요." },
    { bad: "Keep your room cleanly.", good: "Keep your room clean.", why: "clean이 your room의 상태를 설명하는 보어예요." },
    { bad: "We call Tom him.", good: "We call him Tom.", why: "목적어 다음에 보어가 와요." }
  ],
  quiz: [
    { type: "fix", q: "틀린 단어를 눌러 보세요.", s: ["This", "song", "makes", "me", "happily."], at: 4, to: "happy.", why: "목적어를 설명하는 보어 자리이므로 형용사를 써요." },
    { type: "choice", q: "The song makes me happy.는 몇 형식일까요?", o: ["2형식", "3형식", "4형식", "5형식"], a: 3, why: "me = happy 관계가 있는 5형식이에요." },
    { type: "choice", q: "He made me a sandwich.는 몇 형식일까요?", o: ["2형식", "3형식", "4형식", "5형식"], a: 2, why: "me ≠ a sandwich이고 '내게 샌드위치를'이므로 4형식이에요." },
    { type: "order", q: "운동은 너를 건강하게 유지해 준다.", w: ["healthy", "keeps", "Exercise", "you"], a: "Exercise keeps you healthy", why: "동사 + 목적어 + 보어 순서예요." },
    { type: "order", q: "사람들은 그 개를 해피라고 부른다.", w: ["Happy", "People", "the dog", "call"], a: "People call the dog Happy", why: "call + 목적어 + 보어 순서예요." },
    { type: "fill", q: "알맞은 말을 쓰세요. (형용사 하나)", en: "Please keep the door ___. (문을 열어 두다)", a: ["open"], why: "보어 자리에 형용사 open을 써요." },
    { type: "choice", q: "I found the test difficult.의 뜻은?", o: ["나는 어려운 시험을 찾았다.", "나는 그 시험이 어렵다는 것을 알았다.", "나는 시험을 어렵게 만들었다.", "나는 시험에서 어려움을 찾았다."], a: 1, why: "the test = difficult 관계가 있는 5형식이에요." }
  ]
},
{
  id: "sentence-forms", part: "p10", title: "다섯 형식 구별하기",
  one: "동사 뒤에 남은 말의 개수와 등호 관계만 확인하면 돼요.",
  sections: [
    { h: "구별하는 순서",
      p: "먼저 꾸미는 말을 지우고, 동사 뒤에 몇 개가 남는지 세어 보세요. 그다음 등호를 넣어 확인해요.",
      table: { head: ["동사 뒤에 남은 말", "확인할 것", "형식"], rows: [
        ["없음", "", "1형식"],
        ["1개", "주어 = 그 말", "2형식"],
        ["1개", "주어 ≠ 그 말", "3형식"],
        ["2개", "앞의 말 ≠ 뒤의 말", "4형식"],
        ["2개", "앞의 말 = 뒤의 말", "5형식"]
      ] } },
    { h: "같은 동사, 다른 형식",
      p: "동사만 보고 형식을 정하면 틀려요. 하나의 동사가 여러 형식으로 쓰일 수 있기 때문이에요. <code>make</code>와 <code>get</code>이 대표적이에요.",
      ex: [
        ["He/S|made/V|a kite/O", "3형식: 그는 연을 만들었다."],
        ["He/S|made/V|me/I|a kite/D", "4형식: 그는 내게 연을 만들어 주었다."],
        ["He/S|made/V|me/O|angry/C", "5형식: 그는 나를 화나게 했다."],
        ["It/S|got/V|dark/C", "2형식: 날이 어두워졌다."],
        ["I/S|got/V|a letter/O", "3형식: 나는 편지를 받았다."]
      ] }
  ],
  traps: [
    { bad: "She made me a cake. → 5형식", good: "She made me a cake. → 4형식", why: "me와 a cake는 같은 것이 아니에요." },
    { bad: "I go to school by bus. → 3형식", good: "I go to school by bus. → 1형식", why: "to school과 by bus는 모두 꾸미는 말이에요." }
  ],
  quiz: [
    { type: "choice", q: "My sister walks to school.의 형식은?", o: ["1형식", "2형식", "3형식", "5형식"], a: 0, why: "to school은 꾸미는 말이라서 My sister walks만 남아요." },
    { type: "choice", q: "The milk smells bad.의 형식은?", o: ["1형식", "2형식", "3형식", "5형식"], a: 1, why: "감각동사 + 형용사인 2형식이에요." },
    { type: "choice", q: "Tom ate a sandwich for lunch.의 형식은?", o: ["1형식", "2형식", "3형식", "4형식"], a: 2, why: "for lunch를 빼면 주어 + 동사 + 목적어예요." },
    { type: "choice", q: "He teaches us English.의 형식은?", o: ["1형식", "3형식", "4형식", "5형식"], a: 2, why: "us(~에게) + English(~을)가 있는 4형식이에요." },
    { type: "choice", q: "They named their dog Max.의 형식은?", o: ["2형식", "3형식", "4형식", "5형식"], a: 3, why: "their dog = Max 관계가 있는 5형식이에요." },
    { type: "choice", q: "형식이 나머지와 다른 것은?", o: ["She looks tired.", "He is my uncle.", "They became friends.", "We know the teacher."], a: 3, why: "We know the teacher.는 3형식이고 나머지는 2형식이에요." },
    { type: "choice", q: "형식이 나머지와 다른 것은?", o: ["He gave me a pen.", "She told us a story.", "They made him angry.", "I sent her a card."], a: 2, why: "They made him angry.는 him = angry인 5형식이고 나머지는 4형식이에요." },
    { type: "choice", q: "다음 중 틀린 문장은?", o: ["You look great.", "She bought a hat for me.", "The news made him sadly.", "We call her Amy."], a: 2, why: "보어 자리에는 형용사를 써요. The news made him sad.가 맞아요." }
  ]
}
);
