/* 수업 데이터 1: 문장의 뼈대, be동사, 일반동사, 명사와 대명사
 *
 * 예문 표기: "I/S|am/V|a student/C" 처럼 덩어리/역할을 | 로 잇는다.
 * 역할: S 주어, V 동사, O 목적어, C 보어, M 꾸미는 말, A 도우미(조동사), W 의문사,
 *       I ~에게(간접목적어), D ~을(직접목적어), 역할 없으면 표시 없음.
 * 문제 유형:
 *   choice {q, en?, o:[...], a:정답번호, why}
 *   fill   {q, en, a:[허용 답...], why}             en의 ___ 자리에 넣는다
 *   order  {q(한국어 뜻), w:[단어...], a:"정답 문장", why}
 *   fix    {q?, s:[단어...], at:틀린 위치, to:"고친 말", why}
 */
window.PARTS = [
  { id: "p1", name: "문장의 뼈대", desc: "영어 문장이 어떻게 생겼는지부터" },
  { id: "p2", name: "be동사", desc: "am, are, is 완전히 익히기" },
  { id: "p3", name: "일반동사", desc: "-s와 do, does" },
  { id: "p4", name: "명사와 대명사", desc: "a, the, 복수형, I my me" },
  { id: "p5", name: "시제", desc: "과거, 진행, 미래" },
  { id: "p6", name: "조동사", desc: "can, must, should" },
  { id: "p7", name: "여러 가지 문장", desc: "의문사, 명령문, 감탄문" },
  { id: "p8", name: "꾸미는 말과 잇는 말", desc: "형용사, 비교, 전치사, 접속사" },
  { id: "p9", name: "문장 넓히기", desc: "to부정사, 동명사" }
];

window.LESSONS = [
{
  id: "parts-of-speech", part: "p1", title: "단어의 8가지 역할 (품사)",
  one: "단어는 하는 일에 따라 8가지 그룹으로 나뉘어요.",
  sections: [
    { h: "품사를 왜 알아야 할까요?",
      p: "문법책의 설명은 대부분 품사 이름으로 되어 있어요. \"be동사 뒤에는 형용사가 온다\"라는 말을 이해하려면 형용사가 뭔지 알아야 해요. 지금 8개를 다 외우지 못해도 괜찮아요. 앞으로 계속 돌아와서 확인하면 돼요.",
      table: { head: ["품사", "하는 일", "예"], en: 2, rows: [
        ["명사", "사람, 물건, 개념의 이름", "Tom, apple, love"],
        ["대명사", "명사를 대신하는 말", "I, you, it, this"],
        ["동사", "동작이나 상태를 나타내는 말", "run, eat, is"],
        ["형용사", "명사를 꾸미거나 설명하는 말", "big, happy, red"],
        ["부사", "동사, 형용사 등을 꾸미는 말", "fast, very, always"],
        ["전치사", "명사 앞에서 장소, 시간을 알려 주는 말", "in, on, at"],
        ["접속사", "말과 말을 이어 주는 말", "and, but, because"],
        ["감탄사", "놀람, 기쁨을 나타내는 말", "wow, oh, oops"]
      ] } },
    { h: "같은 단어도 역할이 바뀔 수 있어요",
      p: "품사는 문장 안에서 어떤 일을 하는지로 정해져요. 예를 들어 <code>fast</code>는 두 가지로 쓰여요.",
      ex: [
        ["He/S|is/V|a fast runner/C", "그는 빠른 달리기 선수이다. (fast가 runner를 꾸미는 형용사)"],
        ["He/S|runs/V|fast/M", "그는 빠르게 달린다. (fast가 runs를 꾸미는 부사)"]
      ] }
  ],
  traps: [
    { bad: "She is beauty.", good: "She is beautiful.", why: "'아름답다'처럼 상태를 설명할 때는 명사(beauty)가 아니라 형용사(beautiful)를 써요." }
  ],
  quiz: [
    { type: "choice", q: "다음 중 동사는 어느 것일까요?", o: ["happy", "run", "apple", "very"], a: 1, why: "run(달리다)은 동작을 나타내는 동사예요. happy는 형용사, apple은 명사, very는 부사예요." },
    { type: "choice", q: "다음 중 명사를 꾸미는 형용사는 어느 것일까요?", o: ["quickly", "big", "and", "in"], a: 1, why: "big은 a big dog처럼 명사를 꾸며요." },
    { type: "choice", q: "He runs fast.에서 fast의 품사는?", o: ["명사", "동사", "형용사", "부사"], a: 3, why: "fast가 동사 runs를 꾸미고 있으니 부사예요." },
    { type: "choice", q: "말과 말을 이어 주는 접속사로 짝지어진 것은?", o: ["and, but", "in, on", "wow, oh", "I, you"], a: 0, why: "and(그리고), but(그러나)이 접속사예요. in, on은 전치사, I, you는 대명사예요." },
    { type: "choice", q: "Tom likes it.에서 it이 하는 일은?", o: ["동작을 나타낸다", "명사를 대신한다", "말을 이어 준다", "동사를 꾸민다"], a: 1, why: "it은 앞에 나온 명사를 대신하는 대명사예요." },
    { type: "fix", q: "틀린 단어를 눌러 보세요.", s: ["She", "is", "beauty."], at: 2, to: "beautiful.", why: "상태를 설명할 때는 명사가 아니라 형용사를 써요." }
  ]
},
{
  id: "word-order", part: "p1", title: "영어의 어순: 주어 + 동사",
  one: "영어는 '누가 + 한다 + 무엇을' 순서예요. 동사가 앞에 와요.",
  sections: [
    { h: "한국어와 가장 크게 다른 점",
      p: "한국어는 동사가 문장 맨 끝에 오지만, 영어는 주어 바로 다음에 와요. 그래서 영어 문장을 만들 때는 먼저 \"누가 어쩐다\"를 정하고, 나머지를 뒤에 붙이면 돼요.",
      ex: [
        ["I/S|eat/V|an apple/O", "나는 사과를 먹는다."],
        ["She/S|reads/V|a book/O|in the library/M", "그녀는 도서관에서 책을 읽는다."],
        ["We/S|play/V|soccer/O|after school/M", "우리는 방과 후에 축구를 한다."]
      ] },
    { h: "문장을 이루는 부품 5가지",
      table: { head: ["부품", "뜻", "예"], en: 2, rows: [
        ["주어", "문장의 주인공 (~은, ~는, ~이, ~가)", "Tom, I, My dog"],
        ["동사", "동작이나 상태 (~하다, ~이다)", "eats, is, runs"],
        ["목적어", "동작의 대상 (~을, ~를)", "an apple, music"],
        ["보어", "주어가 누구인지, 어떤지 설명", "a student, happy"],
        ["꾸미는 말", "장소, 시간, 방법을 덧붙이는 말", "at home, today"]
      ] } },
    { h: "목적어와 보어 구별하기",
      p: "목적어는 동작을 받는 대상이고, 보어는 주어를 설명하는 말이에요. 주어와 같은 것을 가리키면 보어예요. 아래 첫 문장에서 She와 a teacher는 같은 사람이에요.",
      ex: [
        ["She/S|is/V|a teacher/C", "그녀는 선생님이다. (She = a teacher)"],
        ["She/S|likes/V|the teacher/O", "그녀는 그 선생님을 좋아한다. (She ≠ the teacher)"]
      ],
      tip: "꼭 기억할 점: 영어 문장에는 원칙적으로 주어와 동사가 꼭 있어야 해요. 한국어처럼 주어를 빼면 안 돼요." }
  ],
  traps: [
    { bad: "I an apple eat.", good: "I eat an apple.", why: "한국어 순서대로 쓰면 틀려요. 동사가 주어 바로 뒤에 와요." },
    { bad: "Very happy.", good: "I am very happy.", why: "'나 정말 행복해'처럼 주어와 동사를 빼면 완전한 문장이 아니에요." }
  ],
  quiz: [
    { type: "order", q: "나는 음악을 좋아한다.", w: ["music", "I", "like"], a: "I like music", why: "주어(I) + 동사(like) + 목적어(music) 순서예요." },
    { type: "order", q: "그는 공원에서 달린다.", w: ["in the park", "runs", "He"], a: "He runs in the park", why: "주어 + 동사를 먼저 쓰고 장소는 뒤에 붙여요." },
    { type: "choice", q: "She is a nurse.에서 a nurse의 역할은?", o: ["주어", "동사", "목적어", "보어"], a: 3, why: "She와 a nurse가 같은 사람이니까 주어를 설명하는 보어예요." },
    { type: "choice", q: "Tom loves pizza.에서 pizza의 역할은?", o: ["주어", "동사", "목적어", "보어"], a: 2, why: "'피자를' 사랑한다. 동작의 대상이니까 목적어예요." },
    { type: "choice", q: "올바른 문장은 어느 것일까요?", o: ["Soccer play we.", "We soccer play.", "We play soccer.", "Play soccer we."], a: 2, why: "주어(We) + 동사(play) + 목적어(soccer) 순서예요." },
    { type: "order", q: "우리는 방과 후에 영어를 공부한다.", w: ["English", "study", "We", "after school"], a: "We study English after school", why: "누가(We) + 한다(study) + 무엇을(English) + 언제(after school) 순서예요." }
  ]
},
{
  id: "be-present", part: "p2", title: "be동사 am, are, is",
  one: "be동사는 '~이다, ~있다'이고, 주어에 따라 모양이 정해져요.",
  sections: [
    { h: "주어에 맞는 짝 찾기",
      table: { head: ["주어", "be동사", "줄임말"], en: 3, rows: [
        ["I", "am", "I'm"],
        ["You", "are", "You're"],
        ["We", "are", "We're"],
        ["They", "are", "They're"],
        ["He", "is", "He's"],
        ["She", "is", "She's"],
        ["It", "is", "It's"]
      ] },
      tip: "주어가 대명사가 아니어도 똑같아요. Tom은 he처럼 is, Tom and Jane은 they처럼 are, my dog는 it처럼 is를 써요." },
    { h: "be동사의 두 가지 뜻",
      p: "뒤에 명사나 형용사가 오면 '~이다', 장소가 오면 '~에 있다'로 해석해요.",
      ex: [
        ["I/S|am/V|a student/C", "나는 학생이다."],
        ["They/S|are/V|happy/C", "그들은 행복하다."],
        ["My bag/S|is/V|on the desk/M", "내 가방은 책상 위에 있다."]
      ] }
  ],
  traps: [
    { bad: "I happy.", good: "I am happy.", why: "happy는 형용사라서 동사가 아니에요. 동사 am이 꼭 필요해요." },
    { bad: "Tom and Jane is friends.", good: "Tom and Jane are friends.", why: "두 사람은 복수이므로 are를 써요." },
    { bad: "My friends is kind.", good: "My friends are kind.", why: "friends는 복수이므로 are를 써요." }
  ],
  quiz: [
    { type: "fill", q: "빈칸에 알맞은 be동사를 쓰세요.", en: "I ___ a middle school student.", a: ["am"], why: "I의 짝은 am이에요." },
    { type: "fill", q: "빈칸에 알맞은 be동사를 쓰세요.", en: "My sister ___ tall.", a: ["is"], why: "my sister는 한 사람(she)이므로 is예요." },
    { type: "fill", q: "빈칸에 알맞은 be동사를 쓰세요.", en: "Tom and I ___ good friends.", a: ["are"], why: "Tom and I는 we와 같아요. 복수이므로 are예요." },
    { type: "choice", q: "The books are on the table.의 뜻은?", o: ["책들은 탁자이다.", "책들은 탁자 위에 있다.", "책들을 탁자 위에 놓는다.", "탁자는 책들 위에 있다."], a: 1, why: "be동사 뒤에 장소가 오면 '~에 있다'예요." },
    { type: "fix", q: "틀린 단어를 눌러 보세요.", s: ["My", "friends", "is", "kind."], at: 2, to: "are", why: "friends는 복수이므로 are를 써요." },
    { type: "order", q: "그들은 교실에 있다.", w: ["are", "They", "in the classroom"], a: "They are in the classroom", why: "주어 + be동사 + 장소 순서예요." },
    { type: "choice", q: "줄임말이 잘못된 것은?", o: ["I'm", "You're", "He's", "They's"], a: 3, why: "They의 짝은 are이므로 They're가 맞아요." }
  ]
},
{
  id: "be-neg-q", part: "p2", title: "be동사 부정문과 의문문",
  one: "부정은 be동사 뒤에 not, 질문은 be동사를 맨 앞으로.",
  sections: [
    { h: "부정문: be동사 + not",
      p: "'~이 아니다, ~에 없다'라고 할 때는 be동사 바로 뒤에 <code>not</code>만 넣어요.",
      ex: [
        ["I/S|am not/V|hungry/C", "나는 배고프지 않다."],
        ["He/S|is not/V|a doctor/C", "그는 의사가 아니다."],
        ["They/S|aren't/V|at home/M", "그들은 집에 없다."]
      ],
      table: { head: ["원래 모양", "줄임말"], en: 2, rows: [
        ["is not", "isn't"],
        ["are not", "aren't"],
        ["am not", "줄여 쓰지 않아요 (I'm not은 가능)"]
      ] } },
    { h: "의문문: be동사를 주어 앞으로",
      p: "주어와 be동사의 자리만 바꾸고 물음표를 붙여요. 대답은 Yes나 No로 시작해요.",
      ex: [
        ["Are/V|you/S|a student/C|?", "너는 학생이니?  Yes, I am. / No, I'm not."],
        ["Is/V|she/S|your sister/C|?", "그녀는 네 여동생이니?  Yes, she is. / No, she isn't."]
      ],
      tip: "대답할 때 주의: 질문의 you에는 I로, your mom에는 she로 답해요. Yes로 답할 때는 줄임말을 쓰지 않아요. (Yes, I'm. 은 틀려요)" }
  ],
  traps: [
    { bad: "He not is a doctor.", good: "He is not a doctor.", why: "not은 be동사 뒤에 와요." },
    { bad: "You are a student?", good: "Are you a student?", why: "시험에서 의문문은 be동사를 주어 앞으로 옮겨서 써야 해요." },
    { bad: "Yes, I'm.", good: "Yes, I am.", why: "Yes 대답 끝에서는 줄임말을 쓰지 않아요." }
  ],
  quiz: [
    { type: "order", q: "그녀는 선생님이 아니다.", w: ["not", "She", "a teacher", "is"], a: "She is not a teacher", why: "be동사 바로 뒤에 not을 넣어요." },
    { type: "order", q: "너는 피곤하니?", w: ["tired", "you", "Are"], a: "Are you tired", why: "be동사를 맨 앞으로 옮겨요." },
    { type: "choice", q: "Is your mom a teacher? 에 대한 대답으로 알맞은 것은?", o: ["Yes, I am.", "Yes, she is.", "Yes, she's.", "No, she not."], a: 1, why: "your mom은 she로 받고, Yes 대답 끝에는 줄임말을 쓰지 않아요." },
    { type: "fill", q: "부정문이 되도록 줄임말을 쓰세요.", en: "They ___ at school. (그들은 학교에 없다)", a: ["aren't", "are not"], why: "are not의 줄임말은 aren't예요." },
    { type: "fix", q: "틀린 단어를 눌러 보세요.", s: ["I", "amn't", "a", "doctor."], at: 1, to: "am not", why: "am not은 줄여 쓰지 않아요. I am not 또는 I'm not으로 써요." },
    { type: "choice", q: "Are you hungry? 에 '아니'라고 답할 때 알맞은 것은?", o: ["No, you aren't.", "No, I amn't.", "No, I'm not.", "No, I not."], a: 2, why: "you로 물으면 I로 답해요. am not은 줄이지 않고 I'm not으로 써요." }
  ]
},
{
  id: "verb-s", part: "p3", title: "일반동사와 3인칭 단수 -s",
  one: "주어가 he, she, it 같은 '한 명 또는 하나'면 동사에 -s를 붙여요.",
  sections: [
    { h: "일반동사란?",
      p: "be동사와 조동사를 뺀 나머지 동사예요. eat, go, like처럼 동작이나 감정을 나타내요. 한 문장에는 be동사와 일반동사를 나란히 쓰지 않아요.",
      ex: [
        ["I/S|like/V|music/O", "나는 음악을 좋아한다."],
        ["She/S|likes/V|music/O", "그녀는 음악을 좋아한다."],
        ["They/S|like/V|music/O", "그들은 음악을 좋아한다."]
      ] },
    { h: "3인칭 단수가 뭐예요?",
      p: "나(I)와 너(you)를 뺀 나머지 중에서 하나인 것이에요. he, she, it, Tom, my dog, the school 모두 해당돼요. Tom and Jane이나 my friends처럼 둘 이상이면 해당되지 않아요." },
    { h: "-s를 붙이는 규칙",
      table: { head: ["동사의 끝", "방법", "예"], en: 2, rows: [
        ["대부분", "-s", "like → likes, read → reads"],
        ["-o, -s, -x, -ch, -sh", "-es", "go → goes, watch → watches"],
        ["자음 + y", "y를 i로 바꾸고 -es", "study → studies, fly → flies"],
        ["모음 + y", "-s", "play → plays, buy → buys"],
        ["불규칙", "모양이 바뀜", "have → has"]
      ] } }
  ],
  traps: [
    { bad: "He like soccer.", good: "He likes soccer.", why: "주어가 he이므로 -s를 붙여요." },
    { bad: "I am like music.", good: "I like music.", why: "like가 이미 동사이므로 am을 함께 쓰지 않아요. 한국어 '~한다'에 끌려서 많이 하는 실수예요." },
    { bad: "She studys hard.", good: "She studies hard.", why: "자음 + y로 끝나면 y를 i로 바꾸고 -es를 붙여요." },
    { bad: "My friends plays games.", good: "My friends play games.", why: "friends는 복수이므로 -s를 붙이지 않아요." }
  ],
  quiz: [
    { type: "fill", q: "괄호의 동사를 알맞은 모양으로 쓰세요.", en: "My brother ___ TV every day. (watch)", a: ["watches"], why: "-ch로 끝나면 -es를 붙여요." },
    { type: "fill", q: "괄호의 동사를 알맞은 모양으로 쓰세요.", en: "She ___ English hard. (study)", a: ["studies"], why: "자음 + y이므로 y를 i로 바꾸고 -es예요." },
    { type: "fill", q: "괄호의 동사를 알맞은 모양으로 쓰세요.", en: "He ___ a new bike. (have)", a: ["has"], why: "have의 3인칭 단수 모양은 has예요." },
    { type: "fill", q: "괄호의 동사를 알맞은 모양으로 쓰세요.", en: "My parents ___ in Busan. (live)", a: ["live"], why: "my parents는 복수이므로 -s를 붙이지 않아요." },
    { type: "fix", q: "틀린 단어를 눌러 보세요.", s: ["I", "am", "like", "pizza."], at: 1, to: "(삭제)", why: "like가 동사이므로 am을 빼야 해요. I like pizza.가 맞아요." },
    { type: "choice", q: "동사의 -s 형태가 틀린 것은?", o: ["goes", "plays", "fixes", "studys"], a: 3, why: "study는 studies가 맞아요." },
    { type: "order", q: "내 강아지는 고기를 좋아한다.", w: ["meat", "My dog", "likes"], a: "My dog likes meat", why: "my dog는 3인칭 단수이므로 likes를 써요." }
  ]
},
{
  id: "do-does", part: "p3", title: "일반동사 부정문과 의문문",
  one: "일반동사는 도우미 do, does가 있어야 부정문과 의문문을 만들 수 있어요.",
  sections: [
    { h: "부정문: don't, doesn't + 동사원형",
      p: "동사원형은 -s가 붙지 않은 원래 모양이에요. does에 이미 -s가 들어 있어서 뒤의 동사에는 붙이지 않아요.",
      ex: [
        ["I/S|don't like/V|fish/O", "나는 생선을 좋아하지 않는다."],
        ["They/S|don't play/V|tennis/O", "그들은 테니스를 하지 않는다."],
        ["She/S|doesn't like/V|fish/O", "그녀는 생선을 좋아하지 않는다."]
      ] },
    { h: "의문문: Do, Does + 주어 + 동사원형",
      ex: [
        ["Do/A|you/S|like/V|fish/O|?", "너는 생선을 좋아하니?  Yes, I do. / No, I don't."],
        ["Does/A|he/S|play/V|the piano/O|?", "그는 피아노를 치니?  Yes, he does. / No, he doesn't."]
      ],
      table: { head: ["주어", "부정", "의문"], en: 3, rows: [
        ["I, you, we, they, 복수", "don't + 원형", "Do ~ 원형?"],
        ["he, she, it, 단수", "doesn't + 원형", "Does ~ 원형?"]
      ] },
      tip: "be동사 문장과 헷갈리면 이렇게 확인해요. 문장에 am, are, is가 있으면 be동사 규칙, 없으면 do, does 규칙이에요." }
  ],
  traps: [
    { bad: "She doesn't likes fish.", good: "She doesn't like fish.", why: "doesn't 뒤에는 동사원형을 써요." },
    { bad: "He not plays tennis.", good: "He doesn't play tennis.", why: "일반동사 문장에는 not만 넣을 수 없어요." },
    { bad: "Does he plays the piano?", good: "Does he play the piano?", why: "Does 뒤의 동사도 원형이에요." },
    { bad: "Are you like fish?", good: "Do you like fish?", why: "like는 일반동사이므로 Do로 물어요." }
  ],
  quiz: [
    { type: "fill", q: "빈칸에 알맞은 말을 쓰세요.", en: "My dad ___ drink coffee. (아빠는 커피를 마시지 않는다)", a: ["doesn't", "does not"], why: "my dad는 3인칭 단수이므로 doesn't예요." },
    { type: "fill", q: "빈칸에 알맞은 말을 쓰세요.", en: "___ your sister like cats?", a: ["Does"], why: "your sister는 3인칭 단수이므로 Does로 물어요." },
    { type: "order", q: "너는 아침을 먹니?", w: ["eat", "you", "Do", "breakfast"], a: "Do you eat breakfast", why: "Do + 주어 + 동사원형 순서예요." },
    { type: "order", q: "그는 영어를 공부하지 않는다.", w: ["study", "doesn't", "He", "English"], a: "He doesn't study English", why: "doesn't 뒤에 동사원형 study를 써요." },
    { type: "fix", q: "틀린 단어를 눌러 보세요.", s: ["She", "doesn't", "goes", "to", "school."], at: 2, to: "go", why: "doesn't 뒤에는 동사원형을 써요." },
    { type: "choice", q: "Does Tom like music? 에 대한 대답은?", o: ["Yes, he likes.", "Yes, he is.", "Yes, he does.", "Yes, Tom do."], a: 2, why: "Does로 물으면 does로 답해요." },
    { type: "choice", q: "빈칸에 들어갈 말이 나머지와 다른 것은? ( ) you happy? / ( ) they students? / ( ) you like it? / ( ) we late?", o: ["첫 번째", "두 번째", "세 번째", "네 번째"], a: 2, why: "like는 일반동사이므로 세 번째만 Do를 써요. 나머지는 Are예요." }
  ]
},
{
  id: "nouns", part: "p4", title: "명사의 단수와 복수",
  one: "셀 수 있는 명사가 둘 이상이면 -s를 붙여요. 셀 수 없는 명사는 그대로예요.",
  sections: [
    { h: "복수형 만드는 법",
      table: { head: ["명사의 끝", "방법", "예"], en: 2, rows: [
        ["대부분", "-s", "book → books"],
        ["-s, -x, -ch, -sh", "-es", "bus → buses, box → boxes"],
        ["자음 + o", "-es (예외 있음)", "potato → potatoes, photo → photos"],
        ["자음 + y", "y를 i로 바꾸고 -es", "city → cities, baby → babies"],
        ["-f, -fe", "f를 v로 바꾸고 -es", "leaf → leaves, knife → knives"],
        ["불규칙", "모양이 바뀜", "man → men, child → children"],
        ["단수와 복수가 같음", "그대로", "sheep → sheep, fish → fish"]
      ] } },
    { h: "셀 수 없는 명사",
      p: "물질(water, milk), 추상적인 것(love, music), 고유한 이름(Korea, Tom)은 셀 수 없어요. a를 붙이거나 -s를 붙이지 않아요. 수를 세고 싶으면 담는 그릇을 세요.",
      ex: [
        ["I/S|drink/V|a glass of water/O", "나는 물 한 잔을 마신다."],
        ["She/S|wants/V|two pieces of cake/O", "그녀는 케이크 두 조각을 원한다."]
      ] }
  ],
  traps: [
    { bad: "I have two childs.", good: "I have two children.", why: "child의 복수형은 children이에요." },
    { bad: "I want a water.", good: "I want some water.", why: "water는 셀 수 없어서 a를 붙이지 않아요." },
    { bad: "Two glass of waters", good: "Two glasses of water", why: "복수가 되는 것은 그릇(glass)이고 water는 그대로예요." }
  ],
  quiz: [
    { type: "fill", q: "복수형을 쓰세요.", en: "city → ___", a: ["cities"], why: "자음 + y이므로 y를 i로 바꾸고 -es예요." },
    { type: "fill", q: "복수형을 쓰세요.", en: "box → ___", a: ["boxes"], why: "-x로 끝나면 -es를 붙여요." },
    { type: "fill", q: "복수형을 쓰세요.", en: "child → ___", a: ["children"], why: "불규칙 복수형이에요." },
    { type: "choice", q: "복수형이 틀린 것은?", o: ["leaves", "men", "toys", "sheeps"], a: 3, why: "sheep은 단수와 복수가 같아요." },
    { type: "choice", q: "셀 수 없는 명사로만 짝지어진 것은?", o: ["water, music", "book, milk", "apple, love", "desk, chair"], a: 0, why: "물질인 water와 추상적인 music은 셀 수 없어요." },
    { type: "fix", q: "틀린 단어를 눌러 보세요.", s: ["She", "drinks", "two", "cup", "of", "milk."], at: 3, to: "cups", why: "그릇을 복수로 써요. two cups of milk가 맞아요." }
  ]
},
{
  id: "articles", part: "p4", title: "관사 a, an, the",
  one: "처음 말하는 하나에는 a, an. 서로 아는 그것에는 the.",
  sections: [
    { h: "a와 an",
      p: "셀 수 있는 명사 하나 앞에 써요. 뒤에 오는 단어의 첫 '소리'가 모음(아, 에, 이, 오, 우)이면 an을 써요. 글자가 아니라 소리로 판단해요.",
      table: { head: ["a", "an"], en: 2, rows: [
        ["a book, a dog", "an apple, an egg"],
        ["a university (유니버시티)", "an hour (아워)"],
        ["a big apple", "an old book"]
      ] } },
    { h: "the를 쓰는 경우",
      table: { head: ["경우", "예"], en: 1, rows: [
        ["앞에서 말한 것을 다시 말할 때", "I have a dog. The dog is cute."],
        ["서로 알고 있는 것을 말할 때", "Open the door."],
        ["세상에 하나뿐인 것", "the sun, the moon"],
        ["악기를 연주할 때", "play the piano"]
      ] } },
    { h: "아무것도 쓰지 않는 경우",
      table: { head: ["경우", "예"], en: 1, rows: [
        ["식사 이름", "have breakfast"],
        ["운동 경기", "play soccer"],
        ["교통수단 (by와 함께)", "by bus, by subway"],
        ["본래 목적으로 가는 장소", "go to school, go to bed"]
      ] } }
  ],
  traps: [
    { bad: "I have a apple.", good: "I have an apple.", why: "apple은 모음 소리로 시작하므로 an이에요." },
    { bad: "I play the soccer.", good: "I play soccer.", why: "운동 경기에는 the를 쓰지 않아요." },
    { bad: "She plays piano.", good: "She plays the piano.", why: "시험에서는 악기 앞에 the를 써요." }
  ],
  quiz: [
    { type: "fill", q: "a 또는 an을 쓰세요.", en: "It is ___ old house.", a: ["an"], why: "바로 뒤의 old가 모음 소리로 시작해요." },
    { type: "fill", q: "a 또는 an을 쓰세요.", en: "He waited for ___ hour.", a: ["an"], why: "hour의 h는 소리가 나지 않아 '아워'로 시작해요." },
    { type: "fill", q: "a 또는 an을 쓰세요.", en: "My sister goes to ___ university.", a: ["a"], why: "university는 '유'라는 소리로 시작하기 때문에 a를 써요." },
    { type: "choice", q: "빈칸에 들어갈 말은? I saw a cat. ___ cat was white.", o: ["A", "An", "The", "아무것도 안 씀"], a: 2, why: "앞에서 말한 고양이를 다시 말하므로 The예요." },
    { type: "fix", q: "틀린 단어를 눌러 보세요.", s: ["We", "play", "the", "basketball", "after", "school."], at: 2, to: "(삭제)", why: "운동 경기 이름 앞에는 the를 쓰지 않아요." },
    { type: "choice", q: "관사의 쓰임이 올바른 것은?", o: ["go to the bed", "by a bus", "play the violin", "have the lunch"], a: 2, why: "악기 앞에는 the를 써요. 나머지는 관사 없이 go to bed, by bus, have lunch가 맞아요." }
  ]
},
{
  id: "pronouns", part: "p4", title: "인칭대명사와 지시대명사",
  one: "문장에서 어디에 놓이느냐에 따라 I, my, me, mine으로 모양이 바뀌어요.",
  sections: [
    { h: "인칭대명사 표",
      p: "이 표는 소리 내어 읽으면서 외우는 것이 가장 빨라요. 주어 자리, 명사 앞, 목적어 자리, '~의 것' 네 가지로 생각하세요.",
      table: { head: ["주격 (~은)", "소유격 (~의)", "목적격 (~을)", "소유대명사 (~의 것)"], en: 4, rows: [
        ["I", "my", "me", "mine"],
        ["you", "your", "you", "yours"],
        ["he", "his", "him", "his"],
        ["she", "her", "her", "hers"],
        ["it", "its", "it", "(거의 쓰지 않음)"],
        ["we", "our", "us", "ours"],
        ["they", "their", "them", "theirs"]
      ] },
      ex: [
        ["She/S|is/V|my friend/C", "그녀는 내 친구이다."],
        ["I/S|like/V|her/O", "나는 그녀를 좋아한다."],
        ["This bag/S|is/V|mine/C", "이 가방은 내 것이다."]
      ] },
    { h: "이것, 저것 (지시대명사)",
      table: { head: ["", "하나", "여러 개"], en: 2, rows: [
        ["가까운 것", "this", "these"],
        ["먼 것", "that", "those"]
      ] },
      ex: [
        ["This/S|is/V|my pen/C", "이것은 내 펜이다."],
        ["Those/S|are/V|my shoes/C", "저것들은 내 신발이다."]
      ],
      tip: "Is this your pen? 처럼 this와 that으로 물으면 it으로 답해요. Yes, it is." }
  ],
  traps: [
    { bad: "Me like him.", good: "I like him.", why: "주어 자리에는 주격 I를 써요." },
    { bad: "I like he.", good: "I like him.", why: "동사 뒤의 목적어 자리에는 목적격을 써요." },
    { bad: "This is me book.", good: "This is my book.", why: "명사 앞에는 소유격을 써요." },
    { bad: "These is my books.", good: "These are my books.", why: "these는 복수이므로 are예요." }
  ],
  quiz: [
    { type: "fill", q: "알맞은 말을 쓰세요.", en: "___ name is Mina. (그녀의)", a: ["Her"], why: "명사 name 앞이므로 소유격 Her예요." },
    { type: "fill", q: "알맞은 말을 쓰세요.", en: "I love ___. (그들을)", a: ["them"], why: "동사 뒤 목적어 자리이므로 them이에요." },
    { type: "fill", q: "알맞은 말을 쓰세요.", en: "This book is ___. (우리의 것)", a: ["ours"], why: "'우리의 것'은 ours예요." },
    { type: "fix", q: "틀린 단어를 눌러 보세요.", s: ["Tom", "and", "me", "are", "friends."], at: 2, to: "I", why: "주어 자리이므로 Tom and I가 맞아요." },
    { type: "choice", q: "빈칸에 알맞은 말은? ___ are my friends.", o: ["This", "That", "These", "It"], a: 2, why: "are가 왔으니 복수 주어 These를 써요." },
    { type: "choice", q: "Is that your bag? 의 대답으로 알맞은 것은?", o: ["Yes, that's.", "Yes, it is.", "Yes, this is.", "Yes, they are."], a: 1, why: "this, that으로 물으면 it으로 답해요." }
  ]
}
];
