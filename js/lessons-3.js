/* 수업 데이터 3: 꾸미는 말과 잇는 말, 문장 넓히기(to부정사, 동명사). 표기법은 lessons-1.js 맨 위 설명 참고. */
window.LESSONS.push(
{
  id: "adj-adv", part: "p8", title: "형용사, 부사, 수량 표현",
  one: "형용사는 명사를, 부사는 동사와 형용사를 꾸며요.",
  sections: [
    { h: "형용사의 두 자리",
      p: "명사 바로 앞에서 꾸미거나, be동사 뒤에서 주어를 설명해요.",
      ex: [
        ["She/S|has/V|a cute dog/O", "그녀는 귀여운 개가 있다."],
        ["The dog/S|is/V|cute/C", "그 개는 귀엽다."]
      ],
      tip: "-thing으로 끝나는 말은 형용사가 뒤에서 꾸며요. something cold (차가운 것)" },
    { h: "부사 만들기",
      table: { head: ["형용사", "방법", "부사"], rows: [
        ["slow, kind", "대부분 -ly", "slowly, kindly"],
        ["happy, easy", "y를 i로 바꾸고 -ly", "happily, easily"],
        ["fast, early, hard", "모양이 같음", "fast, early, hard"],
        ["good", "불규칙", "well"]
      ] },
      p2: "<code>hardly</code>는 '거의 ~않다', <code>lately</code>는 '최근에'라는 다른 뜻이에요. friendly와 lovely는 -ly로 끝나지만 형용사예요." },
    { h: "빈도부사의 자리",
      p: "얼마나 자주 하는지 나타내는 부사예요. be동사와 조동사의 뒤, 일반동사의 앞에 놓아요. 100%에서 0% 순서로 <code>always</code>, <code>usually</code>, <code>often</code>, <code>sometimes</code>, <code>never</code>예요.",
      ex: [
        ["He/S|is/V|always/M|late/C", "그는 항상 늦는다."],
        ["I/S|usually/M|get up/V|at seven/M", "나는 보통 7시에 일어난다."],
        ["She/S|can/A|never/M|sing/V|well/M", "그녀는 결코 노래를 잘할 수 없다."]
      ] },
    { h: "수량 표현",
      table: { head: ["뜻", "셀 수 있는 명사", "셀 수 없는 명사"], rows: [
        ["많은", "many books", "much water"],
        ["많은 (둘 다)", "a lot of books", "a lot of water"],
        ["조금 있는", "a few books", "a little water"],
        ["거의 없는", "few books", "little water"]
      ] },
      p2: "<code>some</code>은 긍정문, <code>any</code>는 부정문과 의문문에 주로 써요. 단, 권유할 때는 Would you like some tea?처럼 의문문에도 some을 써요." }
  ],
  traps: [
    { bad: "He runs quick.", good: "He runs quickly.", why: "동사를 꾸미므로 부사를 써요." },
    { bad: "She speaks English good.", good: "She speaks English well.", why: "good의 부사는 well이에요." },
    { bad: "I go always to school.", good: "I always go to school.", why: "빈도부사는 일반동사 앞에 놓아요." },
    { bad: "I don't have many money.", good: "I don't have much money.", why: "money는 셀 수 없으므로 much예요." }
  ],
  quiz: [
    { type: "fill", q: "부사로 바꿔 쓰세요.", en: "easy → ___", a: ["easily"], why: "y를 i로 바꾸고 -ly예요." },
    { type: "fill", q: "부사로 바꿔 쓰세요.", en: "good → ___", a: ["well"], why: "good의 부사는 well이에요." },
    { type: "order", q: "나는 때때로 음악을 듣는다.", w: ["listen", "sometimes", "to music", "I"], a: "I sometimes listen to music", why: "빈도부사는 일반동사 앞이에요." },
    { type: "order", q: "그는 항상 친절하다.", w: ["kind", "always", "He", "is"], a: "He is always kind", why: "빈도부사는 be동사 뒤예요." },
    { type: "fix", q: "틀린 단어를 눌러 보세요.", s: ["There", "are", "much", "students", "here."], at: 2, to: "many", why: "students는 셀 수 있으므로 many예요." },
    { type: "choice", q: "빈칸에 알맞은 말은? I need ___ water.", o: ["a few", "a little", "many", "few"], a: 1, why: "water는 셀 수 없으므로 a little이에요." },
    { type: "choice", q: "I want something cold.에 대한 설명으로 맞는 것은?", o: ["cold가 동사이다.", "cold something으로 바꿔도 된다.", "-thing은 형용사가 뒤에서 꾸민다.", "something은 복수이다."], a: 2, why: "-thing으로 끝나는 말은 형용사가 뒤에 와요." }
  ]
},
{
  id: "comparison", part: "p8", title: "비교급과 최상급",
  one: "둘을 비교하면 -er + than, 셋 이상에서 최고면 the + -est예요.",
  sections: [
    { h: "모양 만들기",
      table: { head: ["단어의 끝", "방법", "원급 → 비교급 → 최상급"], rows: [
        ["대부분", "-er, -est", "tall → taller → tallest"],
        ["-e", "-r, -st", "large → larger → largest"],
        ["자음 + y", "y를 i로 바꾸고 -er, -est", "easy → easier → easiest"],
        ["단모음 + 단자음", "자음을 한 번 더 쓰고 -er, -est", "big → bigger → biggest"],
        ["3음절 이상, -ful, -ous 등", "앞에 more, most", "beautiful → more beautiful → most beautiful"]
      ] } },
    { h: "꼭 외워야 하는 불규칙",
      table: { head: ["원급", "비교급", "최상급"], rows: [
        ["good, well", "better", "best"],
        ["bad", "worse", "worst"],
        ["many, much", "more", "most"],
        ["little", "less", "least"]
      ] } },
    { h: "문장에서 쓰기",
      ex: [
        ["Tom/S|is/V|taller/C|than Ben/M", "톰은 벤보다 키가 크다."],
        ["Tom/S|is/V|the tallest/C|in his class/M", "톰은 그의 반에서 키가 가장 크다."],
        ["Tom/S|is/V|as tall as/C|Ben/M", "톰은 벤만큼 키가 크다."],
        ["This book/S|is/V|more interesting/C|than that one/M", "이 책은 저 책보다 더 재미있다."]
      ],
      tip: "as와 as 사이에는 -er이 없는 원래 모양을 써요. 비교급을 강조할 때는 much를 써요. much taller (훨씬 더 큰). very는 비교급 앞에 쓰지 않아요." }
  ],
  traps: [
    { bad: "He is more tall than me.", good: "He is taller than me.", why: "짧은 단어는 -er을 붙여요." },
    { bad: "This is gooder.", good: "This is better.", why: "good의 비교급은 better예요." },
    { bad: "She is tallest girl.", good: "She is the tallest girl.", why: "최상급 앞에는 the를 써요." },
    { bad: "It is very bigger.", good: "It is much bigger.", why: "비교급은 very가 아니라 much로 강조해요." }
  ],
  quiz: [
    { type: "fill", q: "비교급을 쓰세요.", en: "hot → ___", a: ["hotter"], why: "단모음 + 단자음이므로 t를 한 번 더 써요." },
    { type: "fill", q: "최상급을 쓰세요.", en: "happy → ___", a: ["happiest", "the happiest"], why: "y를 i로 바꾸고 -est예요." },
    { type: "fill", q: "비교급을 쓰세요.", en: "bad → ___", a: ["worse"], why: "bad의 비교급은 worse예요." },
    { type: "order", q: "한라산은 남산보다 높다.", w: ["Mt. Halla", "than", "higher", "is", "Mt. Nam"], a: "Mt. Halla is higher than Mt. Nam", why: "비교급 + than 순서예요." },
    { type: "fix", q: "틀린 단어를 눌러 보세요.", s: ["She", "is", "as", "taller", "as", "her", "mom."], at: 3, to: "tall", why: "as와 as 사이에는 원래 모양을 써요." },
    { type: "choice", q: "빈칸에 알맞은 말은? This is ___ movie of the year.", o: ["good", "better", "best", "the best"], a: 3, why: "최상급 앞에는 the를 써요." },
    { type: "choice", q: "비교급을 강조할 수 없는 말은? ( ) faster", o: ["much", "far", "even", "very"], a: 3, why: "very는 비교급을 강조할 수 없어요." }
  ]
},
{
  id: "prepositions", part: "p8", title: "시간과 장소의 전치사",
  one: "at은 콕 찍은 한 점, on은 표면이나 날짜, in은 넓은 공간이나 기간이에요.",
  sections: [
    { h: "시간: at, on, in",
      table: { head: ["전치사", "쓰는 곳", "예"], rows: [
        ["at", "시각, 특정한 때", "at 7 o'clock, at noon, at night"],
        ["on", "요일, 날짜", "on Monday, on May 5th, on my birthday"],
        ["in", "월, 계절, 연도, 하루의 때", "in May, in summer, in 2026, in the morning"]
      ] } },
    { h: "장소: at, on, in",
      table: { head: ["전치사", "쓰는 곳", "예"], rows: [
        ["at", "좁은 지점", "at the bus stop, at home"],
        ["on", "표면에 닿아 위에", "on the desk, on the wall"],
        ["in", "공간 안에, 넓은 지역", "in the box, in Seoul"]
      ] } },
    { h: "그 밖의 전치사",
      table: { head: ["전치사", "뜻", "예"], rows: [
        ["before / after", "~ 전에 / ~ 후에", "before dinner, after school"],
        ["for + 숫자 기간", "~ 동안", "for two hours"],
        ["during + 특정 기간", "~ 동안", "during the vacation"],
        ["under / over", "~ 아래에 / ~ 위에", "under the table"],
        ["next to / in front of / behind", "옆에 / 앞에 / 뒤에", "next to the bank"],
        ["between A and B", "A와 B 사이에", "between you and me"]
      ] },
      p2: "전치사 뒤에는 명사나 대명사의 목적격을 써요. with me는 맞지만 with I는 틀려요. 동사가 오면 -ing 모양으로 바꿔요." }
  ],
  traps: [
    { bad: "I get up in 7 o'clock.", good: "I get up at 7 o'clock.", why: "시각에는 at을 써요." },
    { bad: "See you in Monday.", good: "See you on Monday.", why: "요일에는 on을 써요." },
    { bad: "I slept during two hours.", good: "I slept for two hours.", why: "숫자로 된 기간에는 for를 써요." }
  ],
  quiz: [
    { type: "fill", q: "at, on, in 중 알맞은 말을 쓰세요.", en: "My birthday is ___ October.", a: ["in"], why: "월 앞에는 in이에요." },
    { type: "fill", q: "at, on, in 중 알맞은 말을 쓰세요.", en: "We have no school ___ Sunday.", a: ["on"], why: "요일 앞에는 on이에요." },
    { type: "fill", q: "at, on, in 중 알맞은 말을 쓰세요.", en: "School starts ___ 8:30.", a: ["at"], why: "시각 앞에는 at이에요." },
    { type: "fill", q: "at, on, in 중 알맞은 말을 쓰세요.", en: "There is a map ___ the wall.", a: ["on"], why: "벽의 표면에 붙어 있으니 on이에요." },
    { type: "choice", q: "빈칸에 알맞은 말은? I stayed there ___ the summer vacation.", o: ["for", "during", "at", "on"], a: 1, why: "the summer vacation은 특정 기간이므로 during이에요." },
    { type: "fix", q: "틀린 단어를 눌러 보세요.", s: ["He", "sat", "next", "to", "I."], at: 4, to: "me.", why: "전치사 뒤에는 목적격 me를 써요." },
    { type: "order", q: "은행은 우체국 옆에 있다.", w: ["the post office", "is", "next to", "The bank"], a: "The bank is next to the post office", why: "주어 + be동사 + 장소 순서예요." }
  ]
},
{
  id: "conjunctions", part: "p8", title: "접속사로 문장 잇기",
  one: "and, but, or, so는 대등하게 잇고, because, when, if는 이유와 때와 조건을 덧붙여요.",
  sections: [
    { h: "대등하게 잇는 말",
      table: { head: ["접속사", "뜻", "예"], rows: [
        ["and", "그리고", "I like cats and dogs."],
        ["but", "그러나", "He is small but strong."],
        ["or", "또는", "Do you want tea or coffee?"],
        ["so", "그래서", "I was tired, so I slept."]
      ] } },
    { h: "내용을 덧붙이는 말",
      table: { head: ["접속사", "뜻", "예"], rows: [
        ["because", "~ 때문에", "I stayed home because I was sick."],
        ["when", "~할 때", "When I got home, it was dark."],
        ["if", "만약 ~라면", "If it rains, I will stay home."],
        ["before / after", "~ 전에 / ~ 후에", "Wash your hands before you eat."],
        ["that", "~라는 것", "I think that he is kind."]
      ] },
      tip: "because 뒤에는 '주어 + 동사'가 와요. because of 뒤에는 명사가 와요. because of the rain처럼요." },
    { h: "미래인데 현재로 쓰는 경우",
      p: "when, if로 시작하는 부분은 미래의 일이어도 현재형으로 써요. 시험에 자주 나와요.",
      ex: [
        ["If it rains tomorrow,/M|I/S|will stay/V|home/M", "내일 비가 오면 나는 집에 있을 것이다."],
        ["When she comes,/M|we/S|will start/V", "그녀가 오면 우리는 시작할 것이다."]
      ] }
  ],
  traps: [
    { bad: "If it will rain tomorrow, I will stay home.", good: "If it rains tomorrow, I will stay home.", why: "if 부분은 미래여도 현재형을 써요." },
    { bad: "because of it was cold", good: "because it was cold", why: "주어와 동사가 오면 because만 써요." },
    { bad: "He was sick, because he stayed home.", good: "He was sick, so he stayed home.", why: "'아파서 집에 있었다'이므로 결과를 말하는 so를 써요." }
  ],
  quiz: [
    { type: "fill", q: "and, but, so 중 알맞은 말을 쓰세요.", en: "It was raining, ___ I took an umbrella.", a: ["so"], why: "비가 와서 우산을 챙겼어요. 결과를 말하므로 so예요." },
    { type: "fill", q: "and, but, so 중 알맞은 말을 쓰세요.", en: "I like math, ___ I don't like science.", a: ["but"], why: "서로 반대되는 내용이므로 but이에요." },
    { type: "fix", q: "틀린 단어를 눌러 보세요.", s: ["If", "I", "will", "see", "him,", "I", "will", "tell", "him."], at: 2, to: "(삭제)", why: "if 부분은 미래의 일이어도 현재형을 써요. If I see him, I will tell him.이 맞아요." },
    { type: "choice", q: "빈칸에 알맞은 말은? I can't go out ___ the snow.", o: ["because", "because of", "so", "but"], a: 1, why: "뒤에 명사 the snow가 왔으니 because of예요." },
    { type: "order", q: "나는 아팠기 때문에 학교에 가지 않았다.", w: ["because", "I", "I was sick", "didn't go to school"], a: "I didn't go to school because I was sick", why: "결과 + because + 이유 순서로 써요." },
    { type: "order", q: "네가 오면 나는 기쁠 것이다.", w: ["will be", "If you come,", "happy", "I"], a: "If you come, I will be happy", why: "If 부분을 앞에 쓰면 뒤에 쉼표를 찍고 나머지 문장을 이어요. if 부분은 현재형이에요." }
  ]
},
{
  id: "to-infinitive", part: "p9", title: "to부정사",
  one: "to + 동사원형은 명사, 형용사, 부사처럼 쓰여 문장을 넓혀 줘요.",
  sections: [
    { h: "한 번에 동사 두 개를 쓰고 싶을 때",
      p: "한 문장에는 동사를 나란히 쓸 수 없어요. I want go.는 틀려요. 그래서 뒤의 동사에 to를 붙여 다른 역할로 바꿔요. 역할은 세 가지예요." },
    { h: "1. 명사처럼: ~하는 것",
      p: "주어, 목적어, 보어 자리에 들어가요.",
      ex: [
        ["I/S|want/V|to go/O|home/M", "나는 집에 가기를 원한다."],
        ["To learn English/S|is/V|fun/C", "영어를 배우는 것은 재미있다."],
        ["My dream/S|is/V|to be a doctor/C", "내 꿈은 의사가 되는 것이다."]
      ],
      tip: "주어가 길면 It으로 바꿔 쓸 수 있어요. It is fun to learn English." },
    { h: "2. 형용사처럼: ~할, ~하는",
      p: "명사 바로 뒤에서 그 명사를 꾸며요.",
      ex: [
        ["I/S|have/V|a lot of homework/O|to do/M", "나는 해야 할 숙제가 많다."],
        ["She/S|wants/V|something/O|to drink/M", "그녀는 마실 것을 원한다."]
      ] },
    { h: "3. 부사처럼: ~하기 위해서, ~해서",
      p: "목적이나 감정의 이유를 나타내요.",
      ex: [
        ["He/S|went/V|to the store/M|to buy milk/M", "그는 우유를 사기 위해 가게에 갔다."],
        ["I/S|am/V|happy/C|to see you/M", "나는 너를 봐서 기쁘다."]
      ] }
  ],
  traps: [
    { bad: "I want go home.", good: "I want to go home.", why: "동사 두 개를 나란히 쓸 수 없어요." },
    { bad: "She wants to goes.", good: "She wants to go.", why: "to 뒤에는 동사원형을 써요." },
    { bad: "I have homework do.", good: "I have homework to do.", why: "'해야 할 숙제'는 명사 뒤에 to do를 붙여요." }
  ],
  quiz: [
    { type: "order", q: "나는 책을 읽고 싶다.", w: ["read", "I", "to", "a book", "want"], a: "I want to read a book", why: "want + to + 동사원형 순서예요." },
    { type: "order", q: "나는 먹을 것이 필요하다.", w: ["to eat", "need", "something", "I"], a: "I need something to eat", why: "something을 to eat이 뒤에서 꾸며요." },
    { type: "choice", q: "He got up early to catch the bus.에서 to catch의 뜻은?", o: ["잡는 것", "잡을", "잡기 위해", "잡았기 때문에"], a: 2, why: "일찍 일어난 목적을 말하므로 '잡기 위해'예요." },
    { type: "choice", q: "My plan is to travel.에서 to travel의 역할은?", o: ["주어", "목적어", "보어", "꾸미는 말"], a: 2, why: "My plan이 무엇인지 설명하므로 보어예요." },
    { type: "fix", q: "틀린 단어를 눌러 보세요.", s: ["She", "hopes", "to", "becomes", "a", "singer."], at: 3, to: "become", why: "to 뒤에는 동사원형을 써요." },
    { type: "fill", q: "같은 뜻이 되도록 빈칸을 채우세요.", en: "To swim is fun. = ___ is fun to swim.", a: ["It"], why: "긴 주어를 뒤로 보내고 앞에 It을 써요." }
  ]
},
{
  id: "gerund", part: "p9", title: "동명사 -ing",
  one: "동사에 -ing를 붙이면 '~하는 것'이라는 명사가 돼요.",
  sections: [
    { h: "동명사가 들어가는 자리",
      ex: [
        ["Swimming/S|is/V|fun/C", "수영하는 것은 재미있다. (주어)"],
        ["I/S|enjoy/V|reading books/O", "나는 책 읽는 것을 즐긴다. (목적어)"],
        ["My hobby/S|is/V|taking pictures/C", "내 취미는 사진을 찍는 것이다. (보어)"],
        ["She/S|is/V|good/C|at dancing/M", "그녀는 춤을 잘 춘다. (전치사 뒤)"]
      ],
      tip: "동명사 주어는 단수 취급해요. Reading books is fun.처럼 books가 있어도 is를 써요." },
    { h: "동사마다 뒤에 오는 모양이 달라요",
      p: "to부정사와 동명사를 구별하는 문제는 중학교 시험의 단골이에요.",
      table: { head: ["뒤에 오는 말", "동사"], rows: [
        ["-ing만", "enjoy, finish, stop, mind, keep, practice, give up"],
        ["to + 동사원형만", "want, hope, plan, decide, need, learn, promise"],
        ["둘 다 가능", "like, love, hate, start, begin"]
      ] },
      p2: "앞으로 할 일을 바라는 동사에는 to가 어울리고, 이미 하고 있는 일을 다루는 동사에는 -ing가 어울린다고 생각하면 외우기 쉬워요." }
  ],
  traps: [
    { bad: "I enjoy to swim.", good: "I enjoy swimming.", why: "enjoy 뒤에는 -ing를 써요." },
    { bad: "I want swimming.", good: "I want to swim.", why: "want 뒤에는 to + 동사원형을 써요." },
    { bad: "He is good at swim.", good: "He is good at swimming.", why: "전치사 뒤에 동사를 쓸 때는 -ing로 바꿔요." },
    { bad: "Reading books are fun.", good: "Reading books is fun.", why: "동명사 주어는 단수 취급이에요." }
  ],
  quiz: [
    { type: "fill", q: "괄호의 동사를 알맞은 모양으로 쓰세요.", en: "I finished ___ my homework. (do)", a: ["doing"], why: "finish 뒤에는 -ing를 써요." },
    { type: "fill", q: "괄호의 동사를 알맞은 모양으로 쓰세요.", en: "We decided ___ a car. (buy, 두 단어)", a: ["to buy"], why: "decide 뒤에는 to + 동사원형을 써요." },
    { type: "fill", q: "괄호의 동사를 알맞은 모양으로 쓰세요.", en: "Thank you for ___ me. (help)", a: ["helping"], why: "전치사 for 뒤에는 -ing를 써요." },
    { type: "fix", q: "틀린 단어를 눌러 보세요.", s: ["Playing", "games", "are", "exciting."], at: 2, to: "is", why: "동명사 주어는 단수 취급이므로 is예요." },
    { type: "choice", q: "빈칸에 들어갈 수 없는 것은? I ___ singing.", o: ["enjoy", "like", "want", "love"], a: 2, why: "want 뒤에는 to sing처럼 to + 동사원형을 써요." },
    { type: "order", q: "그는 공부하는 것을 멈췄다.", w: ["stopped", "studying", "He"], a: "He stopped studying", why: "stop + -ing는 '~하는 것을 멈추다'예요." }
  ]
}
);
