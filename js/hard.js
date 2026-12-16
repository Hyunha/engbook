/* 심화 문제. 수업 id별로 모아 둔다. 표기법은 lessons-1.js 맨 위 설명 참고.
 * 추가 유형: write {q, en(바꿀 문장, 없어도 됨), a:[허용 답...], why}  문장을 통째로 쓰는 문제 */
window.HARD = {
"parts-of-speech": [
  { type: "choice", q: "hard의 품사가 나머지와 다른 것은?", o: ["This is a hard question.", "It is hard work.", "He studies hard.", "The bed is hard."], a: 2, why: "He studies hard.의 hard는 동사를 꾸미는 부사예요. 나머지는 명사를 꾸미거나 주어를 설명하는 형용사예요." },
  { type: "choice", q: "He is a friendly boy.에서 friendly의 품사는?", o: ["명사", "동사", "형용사", "부사"], a: 2, why: "-ly로 끝나지만 명사 boy를 꾸미는 형용사예요." },
  { type: "choice", q: "This book is mine.과 This is mine.의 this를 차례로 말하면?", o: ["형용사, 대명사", "대명사, 형용사", "형용사, 형용사", "대명사, 대명사"], a: 0, why: "앞 문장의 this는 명사 book을 꾸미는 형용사이고, 뒤 문장의 this는 혼자 주어로 쓰인 대명사예요." },
  { type: "choice", q: "The early bird catches the worm.과 He gets up early.의 early를 차례로 말하면?", o: ["부사, 형용사", "형용사, 부사", "형용사, 형용사", "부사, 부사"], a: 1, why: "앞의 early는 명사 bird를 꾸미는 형용사이고, 뒤의 early는 동사 gets up을 꾸미는 부사예요." }
],
"word-order": [
  { type: "order", q: "내 여동생은 매일 아침 공원에서 우유를 마신다.", w: ["every morning", "drinks", "in the park", "My sister", "milk"], a: "My sister drinks milk in the park every morning", why: "주어 + 동사 + 목적어 뒤에 장소, 시간 순서로 붙여요." },
  { type: "choice", q: "My favorite subject is math.에서 주어 전체는?", o: ["My", "favorite subject", "My favorite subject", "math"], a: 2, why: "주어는 한 단어가 아닐 수 있어요. '내가 가장 좋아하는 과목은'까지가 주어예요." },
  { type: "choice", q: "The boy in the blue shirt is my brother.의 동사는?", o: ["boy", "shirt", "is", "brother"], a: 2, why: "in the blue shirt는 boy를 꾸미는 말이에요. 동사는 is예요." },
  { type: "write", q: "영어로 쓰세요. 그들은 도서관에서 영어를 공부한다.", a: ["They study English in the library", "They study English at the library"], why: "누가 + 한다 + 무엇을 + 어디서 순서예요." }
],
"be-present": [
  { type: "fill", q: "알맞은 be동사를 쓰세요.", en: "The students in my class ___ very kind.", a: ["are"], why: "주어는 class가 아니라 students예요. in my class는 꾸미는 말이에요." },
  { type: "fill", q: "알맞은 be동사를 쓰세요.", en: "The book on the desks ___ mine.", a: ["is"], why: "주어는 book 한 권이에요. 동사 바로 앞의 desks에 맞추면 안 돼요." },
  { type: "fix", s: ["My", "brother", "and", "sister", "is", "at", "home."], at: 4, to: "are", why: "brother and sister는 두 사람이므로 are예요." },
  { type: "choice", q: "어법상 올바른 문장은?", o: ["Mina and I am friends.", "You and Tom are brothers.", "My dog are cute.", "These pens is new."], a: 1, why: "You and Tom은 복수이므로 are가 맞아요." },
  { type: "write", q: "주어를 They로 바꿔 문장 전체를 다시 쓰세요.", en: "I am a student.", a: ["They are students"], why: "They에 맞춰 are로 바꾸고, a를 빼고 students로 써요." }
],
"be-neg-q": [
  { type: "write", q: "의문문으로 바꾸세요.", en: "Your brother is tall.", a: ["Is your brother tall"], why: "Is를 맨 앞으로 옮겨요. 주어 your brother는 덩어리로 움직이지 않아요." },
  { type: "write", q: "부정문으로 바꾸세요.", en: "These are my shoes.", a: ["These are not my shoes", "These aren't my shoes"], why: "are 뒤에 not을 넣어요." },
  { type: "choice", q: "Are you and Tom in the same class? 의 대답은?", o: ["Yes, I am.", "Yes, you are.", "Yes, we are.", "Yes, they are."], a: 2, why: "you and Tom에 답하는 사람은 '나와 톰'이므로 we로 답해요." },
  { type: "choice", q: "Is this your bag? 에 '아니'라고 답한 것은?", o: ["No, it isn't.", "No, I'm not.", "No, they aren't.", "No, you aren't."], a: 0, why: "this로 물으면 it으로 답해요." },
  { type: "fix", q: "Am I late? 의 대답에서 틀린 부분을 눌러 보세요.", s: ["Yes,", "you're."], at: 1, to: "you are.", why: "Yes 대답 끝에서는 줄임말을 쓰지 않아요." }
],
"verb-s": [
  { type: "fill", q: "괄호의 동사를 알맞게 쓰세요.", en: "The boy with two dogs ___ in my town. (live)", a: ["lives"], why: "주어는 dogs가 아니라 The boy예요." },
  { type: "fill", q: "괄호의 동사를 알맞게 쓰세요.", en: "Every student ___ a textbook. (have)", a: ["has"], why: "every 뒤의 명사는 단수로 취급해요." },
  { type: "fix", s: ["My", "mom", "and", "dad", "goes", "to", "work", "by", "car."], at: 4, to: "go", why: "mom and dad는 복수이므로 -es를 붙이지 않아요." },
  { type: "choice", q: "어법상 올바른 문장은?", o: ["She washs the dishes.", "He tries his best.", "The baby crys a lot.", "Tom haves a cat."], a: 1, why: "try는 자음 + y이므로 tries예요. washes, cries, has가 맞는 모양이에요." },
  { type: "write", q: "주어를 Mina로 바꿔 다시 쓰세요.", en: "They play the piano.", a: ["Mina plays the piano"], why: "Mina는 3인칭 단수이므로 plays예요." }
],
"do-does": [
  { type: "write", q: "부정문으로 바꾸세요.", en: "My sister likes carrots.", a: ["My sister doesn't like carrots", "My sister does not like carrots"], why: "doesn't를 넣고 likes를 원형 like로 바꿔요." },
  { type: "write", q: "의문문으로 바꾸세요.", en: "Your brother plays soccer.", a: ["Does your brother play soccer"], why: "Does를 앞에 쓰고 plays를 원형 play로 바꿔요." },
  { type: "choice", q: "어법상 올바른 문장은?", o: ["Does she has a pen?", "Do he like it?", "She doesn't have a pen.", "Are you know him?"], a: 2, why: "doesn't 뒤에 원형 have가 왔어요." },
  { type: "fill", q: "대답을 보고 빈칸을 채우세요.", en: "A: ___ your parents live here? B: Yes, they do.", a: ["Do"], why: "your parents는 복수이므로 Do로 물어요." }
],
"nouns": [
  { type: "fill", q: "괄호의 단어를 알맞게 쓰세요.", en: "I ate three ___ of bread. (piece)", a: ["pieces"], why: "bread는 셀 수 없어서 piece를 복수로 만들어요." },
  { type: "choice", q: "단수와 복수가 올바르게 짝지어진 것은?", o: ["foot - foots", "mouse - mouses", "tooth - teeth", "woman - womans"], a: 2, why: "tooth의 복수는 teeth예요. feet, mice, women이 맞는 모양이에요." },
  { type: "fix", s: ["I", "need", "some", "informations."], at: 3, to: "information.", why: "information은 셀 수 없어서 -s를 붙이지 않아요." },
  { type: "choice", q: "셀 수 있는 명사는?", o: ["money", "homework", "coin", "bread"], a: 2, why: "돈(money)은 셀 수 없지만 동전(coin)은 셀 수 있어요." },
  { type: "fix", s: ["She", "has", "two", "pair", "of", "shoes."], at: 3, to: "pairs", why: "두 켤레이므로 pair를 복수로 써요." }
],
"articles": [
  { type: "fill", q: "a 또는 an을 쓰세요.", en: "She is ___ honest girl.", a: ["an"], why: "honest의 h는 소리가 나지 않아 모음 소리로 시작해요." },
  { type: "fill", q: "a 또는 an을 쓰세요.", en: "It's ___ useful book.", a: ["a"], why: "useful은 '유'라는 소리로 시작해서 a를 써요." },
  { type: "choice", q: "관사의 쓰임이 틀린 것은?", o: ["an hour", "a university", "an MP3 player", "a honest boy"], a: 3, why: "honest는 모음 소리로 시작해서 an honest boy가 맞아요. MP3는 '엠'으로 시작해서 an이에요." },
  { type: "choice", q: "빈칸에 들어갈 말을 차례로 고르세요. ___ moon is bright. / I eat ___ dinner at seven.", o: ["A, the", "The, 쓰지 않음", "The, a", "쓰지 않음, the"], a: 1, why: "세상에 하나뿐인 moon에는 The, 식사 이름에는 관사를 쓰지 않아요." },
  { type: "fix", s: ["She", "goes", "to", "the", "bed", "at", "ten."], at: 3, to: "(삭제)", why: "잠자러 간다는 본래 목적이므로 go to bed로 써요." }
],
"pronouns": [
  { type: "fill", q: "알맞은 말을 쓰세요.", en: "This is not my pen. It is ___. (그녀의 것)", a: ["hers"], why: "'그녀의 것'은 hers예요." },
  { type: "fix", s: ["These", "are", "her", "shoes,", "not", "my."], at: 5, to: "mine.", why: "뒤에 명사가 없으니 '나의 것' mine을 써요." },
  { type: "choice", q: "빈칸에 알맞은 말은? Those books are ___.", o: ["our", "ours", "us", "we"], a: 1, why: "뒤에 명사가 없으므로 '우리의 것' ours예요." },
  { type: "choice", q: "It의 쓰임이 나머지와 다른 것은?", o: ["It is Monday today.", "It is cold outside.", "It is three o'clock.", "It is my bag."], a: 3, why: "It is my bag.의 it은 '그것'이에요. 나머지는 요일, 날씨, 시간을 말할 때 쓰는 it으로 해석하지 않아요." },
  { type: "write", q: "Mina and Tom을 대명사로 바꿔 다시 쓰세요.", en: "I like Mina and Tom.", a: ["I like them"], why: "두 사람이고 목적어 자리이므로 them이에요." }
],
"past-be": [
  { type: "write", q: "의문문으로 바꾸세요.", en: "They were at the library.", a: ["Were they at the library"], why: "were를 맨 앞으로 옮겨요." },
  { type: "fix", s: ["Were", "your", "brother", "at", "home", "last", "night?"], at: 0, to: "Was", why: "your brother는 단수이므로 Was예요." },
  { type: "fill", q: "was 또는 were를 쓰세요.", en: "My friends and I ___ late for school this morning.", a: ["were"], why: "My friends and I는 복수이므로 were예요." },
  { type: "choice", q: "Was Mina sick? 에 '아니'라고 답한 것은?", o: ["No, she isn't.", "No, she wasn't.", "No, she didn't.", "No, she weren't."], a: 1, why: "was로 물으면 wasn't로 답해요." },
  { type: "write", q: "끝에 yesterday를 넣어 과거 문장으로 바꾸세요.", en: "I am not busy.", a: ["I was not busy yesterday", "I wasn't busy yesterday"], why: "am not의 과거는 was not이에요." }
],
"past-verb": [
  { type: "fill", q: "괄호의 동사를 알맞게 쓰세요.", en: "Did he ___ to the party? (come)", a: ["come"], why: "Did 뒤에는 동사원형을 써요." },
  { type: "write", q: "부정문으로 바꾸세요.", en: "Tom went to the park.", a: ["Tom didn't go to the park", "Tom did not go to the park"], why: "didn't를 넣고 went를 원형 go로 바꿔요." },
  { type: "write", q: "의문문으로 바꾸세요.", en: "She bought a new bag.", a: ["Did she buy a new bag"], why: "Did를 앞에 쓰고 bought를 원형 buy로 바꿔요." },
  { type: "choice", q: "어법상 올바른 문장은?", o: ["He didn't saw me.", "They plaied soccer.", "We stopped talking.", "Did you went there?"], a: 2, why: "stop의 과거형은 stopped예요. saw는 see로, plaied는 played로, went는 go로 고쳐야 해요." },
  { type: "fix", s: ["My", "dad", "cutted", "the", "paper."], at: 2, to: "cut", why: "cut의 과거형은 cut이에요." }
],
"progressive": [
  { type: "write", q: "현재진행형으로 바꾸세요.", en: "He plays the guitar.", a: ["He is playing the guitar", "He's playing the guitar"], why: "is + playing으로 바꿔요." },
  { type: "write", q: "과거진행형으로 바꾸세요.", en: "We eat lunch.", a: ["We were eating lunch"], why: "we의 과거 be동사는 were예요." },
  { type: "choice", q: "진행형의 쓰임이 틀린 문장은?", o: ["She is lying on the sofa.", "He is having lunch.", "I am having a pencil.", "They are swimming."], a: 2, why: "'가지고 있다'의 have는 진행형으로 쓰지 않아요. I have a pencil.이 맞아요." },
  { type: "write", q: "의문문으로 바꾸세요.", en: "They are running.", a: ["Are they running"], why: "be동사를 맨 앞으로 옮겨요." },
  { type: "fill", q: "알맞은 be동사를 쓰세요.", en: "My mom ___ cooking when I came home. (요리하고 있었다)", a: ["was"], why: "과거에 하고 있던 일이므로 was + -ing예요." }
],
"future": [
  { type: "write", q: "be going to를 써서 바꾸세요.", en: "He will visit his uncle.", a: ["He is going to visit his uncle", "He's going to visit his uncle"], why: "will을 is going to로 바꿔요." },
  { type: "write", q: "의문문으로 바꾸세요.", en: "Mina is going to learn French.", a: ["Is Mina going to learn French"], why: "be동사 Is를 맨 앞으로 옮겨요." },
  { type: "choice", q: "It will be sunny tomorrow.의 부정문은?", o: ["It won't is sunny tomorrow.", "It won't be sunny tomorrow.", "It isn't will be sunny tomorrow.", "It will not is sunny tomorrow."], a: 1, why: "won't 뒤에 동사원형 be를 써요." },
  { type: "fix", s: ["Is", "she", "going", "to", "bought", "a", "car?"], at: 4, to: "buy", why: "going to 뒤에는 동사원형을 써요." },
  { type: "choice", q: "시제가 맞지 않는 문장은?", o: ["I will go there tomorrow.", "I went there yesterday.", "I went there tomorrow.", "I am going to go there tomorrow."], a: 2, why: "tomorrow는 미래이므로 과거형 went와 함께 쓸 수 없어요." }
],
"can-may": [
  { type: "write", q: "be able to를 써서 바꾸세요.", en: "She can speak Chinese.", a: ["She is able to speak Chinese", "She's able to speak Chinese"], why: "can을 is able to로 바꿔요." },
  { type: "choice", q: "He can't swim.을 과거로 바꾼 문장은?", o: ["He didn't can swim.", "He couldn't swim.", "He can't swam.", "He wasn't can swim."], a: 1, why: "can의 과거형은 could, 부정은 couldn't예요." },
  { type: "choice", q: "may의 뜻이 나머지와 다른 것은?", o: ["May I sit here?", "You may leave now.", "He may be sick.", "You may use my pen."], a: 2, why: "He may be sick.의 may는 추측이고 나머지는 허락이에요." },
  { type: "fix", s: ["She", "may", "is", "at", "home."], at: 2, to: "be", why: "조동사 뒤에는 동사원형 be를 써요." },
  { type: "write", q: "의문문으로 바꾸세요.", en: "You can ride a bike.", a: ["Can you ride a bike"], why: "Can을 맨 앞으로 옮겨요. do는 쓰지 않아요." }
],
"must-should": [
  { type: "write", q: "have to를 써서 바꾸세요.", en: "You must wear a helmet.", a: ["You have to wear a helmet"], why: "must를 have to로 바꿔요." },
  { type: "choice", q: "You don't have to hurry.와 뜻이 같은 문장은?", o: ["You must hurry.", "You need not hurry.", "You should hurry.", "You can't hurry."], a: 1, why: "'서두를 필요가 없다'는 뜻으로, need not과 같아요." },
  { type: "write", q: "끝에 yesterday를 넣어 과거 문장으로 바꾸세요.", en: "I must finish it.", a: ["I had to finish it yesterday"], why: "must에는 과거형이 없어서 had to를 써요." },
  { type: "fill", q: "알맞은 말을 쓰세요.", en: "She ___ have to go today. (갈 필요가 없다)", a: ["doesn't", "does not"], why: "주어가 she이므로 doesn't have to예요." },
  { type: "choice", q: "빈칸에 알맞은 말은? It's a secret. You ___ tell anyone.", o: ["must not", "don't have to", "have to", "should"], a: 0, why: "비밀이니까 말하면 안 된다는 금지의 must not이에요." }
],
"wh-questions": [
  { type: "write", q: "Busan을 묻는 의문문을 쓰세요.", en: "She lives in Busan.", a: ["Where does she live"], why: "장소를 물으니 Where이고, lives는 does + live로 바꿔요." },
  { type: "write", q: "a book을 묻는 의문문을 쓰세요.", en: "He bought a book.", a: ["What did he buy"], why: "물건을 물으니 What이고, bought는 did + buy로 바꿔요." },
  { type: "fill", q: "대답을 보고 빈칸을 채우세요.", en: "___ broke the window? - Tom did.", a: ["Who"], why: "사람을 묻고 있어요. Who가 주어라서 바로 동사가 와요." },
  { type: "choice", q: "대답이 Because I was sick.일 때 알맞은 질문은?", o: ["When were you absent?", "Why were you absent?", "Where were you?", "How were you?"], a: 1, why: "Because로 이유를 답하니 Why로 물어요." },
  { type: "fill", q: "대답을 보고 빈칸을 채우세요.", en: "How ___ is this bag? - It's 20 dollars.", a: ["much"], why: "가격을 물을 때는 How much예요." }
],
"imperative": [
  { type: "write", q: "부정 명령문으로 바꾸세요.", en: "Be noisy in class.", a: ["Don't be noisy in class", "Do not be noisy in class"], why: "be동사 명령문의 부정은 Don't be예요." },
  { type: "write", q: "What으로 시작하는 감탄문으로 바꾸세요. (주어와 동사까지 쓰세요)", en: "It is a very nice car.", a: ["What a nice car it is"], why: "What + a + 형용사 + 명사 + 주어 + 동사 순서예요." },
  { type: "write", q: "How로 시작하는 감탄문으로 바꾸세요. (주어와 동사까지 쓰세요)", en: "She is very smart.", a: ["How smart she is"], why: "How + 형용사 + 주어 + 동사 순서예요." },
  { type: "choice", q: "If you hurry, you will catch the bus.와 뜻이 같은 문장은?", o: ["Hurry, and you will catch the bus.", "Hurry, or you will catch the bus.", "Don't hurry, and you will catch the bus.", "Hurry, but you will catch the bus."], a: 0, why: "명령문 + and는 '그러면'이에요." },
  { type: "fill", q: "What 또는 How를 쓰세요.", en: "___ expensive shoes they are!", a: ["What"], why: "뒤에 명사 shoes가 있으니 What이에요. 복수라서 a를 쓰지 않았어요." }
],
"there-is": [
  { type: "write", q: "의문문으로 바꾸세요.", en: "There are many parks in this city.", a: ["Are there many parks in this city"], why: "be동사를 There 앞으로 옮겨요." },
  { type: "write", q: "부정문으로 바꾸세요.", en: "There was a bank here.", a: ["There wasn't a bank here", "There was not a bank here"], why: "was 뒤에 not을 넣어요." },
  { type: "fill", q: "is 또는 are를 쓰세요.", en: "There ___ a pen and two books on the desk.", a: ["is"], why: "be동사 바로 뒤에 나오는 명사 a pen에 맞춰요." },
  { type: "choice", q: "How many students are there in your class? 의 대답은?", o: ["Yes, there are.", "There are thirty.", "It is thirty.", "They have thirty."], a: 1, why: "개수를 물었으니 There are + 숫자로 답해요." },
  { type: "fix", s: ["There", "were", "much", "people", "in", "the", "park."], at: 2, to: "many", why: "people은 셀 수 있는 복수이므로 many예요." }
],
"adj-adv": [
  { type: "order", q: "나는 차가운 마실 것을 원한다.", w: ["to drink", "something", "I want", "cold"], a: "I want something cold to drink", why: "something + 형용사 + to부정사 순서예요." },
  { type: "choice", q: "He hardly studies.의 뜻은?", o: ["그는 열심히 공부한다.", "그는 거의 공부하지 않는다.", "그는 어렵게 공부한다.", "그는 항상 공부한다."], a: 1, why: "hardly는 '거의 ~않다'예요. hard와 뜻이 달라요." },
  { type: "fix", s: ["She", "dances", "beautiful."], at: 2, to: "beautifully.", why: "동사 dances를 꾸미므로 부사를 써요." },
  { type: "fill", q: "little 또는 few를 쓰세요.", en: "There is ___ milk in the bottle. (거의 없다)", a: ["little"], why: "milk는 셀 수 없으므로 little이에요." },
  { type: "choice", q: "빈도부사의 위치가 올바른 문장은?", o: ["She always is late.", "He never eats fish.", "I go often there.", "They usually are busy."], a: 1, why: "빈도부사는 일반동사 앞, be동사 뒤에 놓아요." }
],
"comparison": [
  { type: "write", q: "Ben을 주어로, short를 써서 같은 뜻으로 바꾸세요.", en: "Tom is taller than Ben.", a: ["Ben is shorter than Tom"], why: "톰이 더 크면 벤이 더 작아요." },
  { type: "fill", q: "괄호의 말을 최상급으로 쓰세요.", en: "This is the ___ movie of all. (interesting)", a: ["most interesting"], why: "긴 단어는 most를 앞에 써요." },
  { type: "fix", s: ["She", "is", "the", "most", "tallest", "girl."], at: 3, to: "(삭제)", why: "tallest가 이미 최상급이므로 most를 함께 쓰지 않아요." },
  { type: "choice", q: "Ben is not as tall as Tom.과 뜻이 같은 문장은?", o: ["Ben is taller than Tom.", "Tom is taller than Ben.", "Tom is as tall as Ben.", "Ben is the tallest."], a: 1, why: "'벤은 톰만큼 크지 않다'이므로 톰이 더 커요." },
  { type: "fill", q: "괄호의 말을 비교급으로 쓰세요.", en: "She sings ___ than me. (well)", a: ["better"], why: "well의 비교급은 better예요." }
],
"prepositions": [
  { type: "fill", q: "at, on, in 중 알맞은 말을 쓰세요.", en: "We go hiking ___ Sunday mornings.", a: ["on"], why: "in the morning이지만 특정 요일의 아침에는 on을 써요." },
  { type: "fill", q: "at, on, in 중 알맞은 말을 쓰세요.", en: "I was born ___ March 3rd.", a: ["on"], why: "월만 쓰면 in이지만 날짜까지 쓰면 on이에요." },
  { type: "fix", s: ["He", "left", "after", "eat", "dinner."], at: 3, to: "eating", why: "전치사 뒤에 동사를 쓸 때는 -ing로 바꿔요." },
  { type: "choice", q: "표현이 틀린 것은?", o: ["for two weeks", "during the class", "during three days", "for an hour"], a: 2, why: "숫자로 된 기간에는 for를 써요. for three days가 맞아요." },
  { type: "order", q: "고양이는 탁자와 의자 사이에 있다.", w: ["is", "The cat", "the table and the chair", "between"], a: "The cat is between the table and the chair", why: "between A and B 모양이에요." }
],
"conjunctions": [
  { type: "write", q: "because를 써서 두 문장을 이으세요.", en: "I was late. I missed the bus.", a: ["I was late because I missed the bus"], why: "이유인 문장 앞에 because를 써요." },
  { type: "write", q: "so를 써서 같은 뜻으로 바꾸세요.", en: "I stayed home because it rained.", a: ["It rained, so I stayed home", "It rained so I stayed home"], why: "원인을 먼저 쓰고 so 뒤에 결과를 써요." },
  { type: "fill", q: "괄호의 동사를 알맞게 쓰세요.", en: "When he ___ home tomorrow, I will call him. (come)", a: ["comes"], why: "when 부분은 미래의 일이어도 현재형을 써요." },
  { type: "fix", s: ["Because", "of", "he", "was", "sick,", "he", "stayed", "home."], at: 1, to: "(삭제)", why: "뒤에 주어와 동사가 있으므로 because만 써요." },
  { type: "choice", q: "If you don't hurry, you will be late.와 뜻이 같은 문장은?", o: ["Hurry, and you will be late.", "Hurry, or you will be late.", "Don't hurry, or you will be late.", "Hurry, so you will be late."], a: 1, why: "명령문 + or는 '그렇지 않으면'이에요." }
],
"to-infinitive": [
  { type: "write", q: "It으로 시작하는 문장으로 바꾸세요.", en: "To read books is fun.", a: ["It is fun to read books", "It's fun to read books"], why: "긴 주어를 뒤로 보내고 앞에 It을 써요." },
  { type: "choice", q: "I have a book to read.의 to read와 쓰임이 같은 것은?", o: ["She wants to sleep.", "I have no friends to help me.", "He went there to swim.", "I'm glad to meet you."], a: 1, why: "둘 다 앞의 명사를 꾸미는 형용사 역할이에요." },
  { type: "choice", q: "He came to see me.의 to see와 쓰임이 같은 것은?", o: ["I want to see him.", "She went to the park to run.", "I have something to say.", "My job is to teach."], a: 1, why: "둘 다 '~하기 위해'라는 목적을 나타내요." },
  { type: "write", q: "to부정사를 써서 한 문장으로 만드세요.", en: "He went to the store. He wanted to buy milk.", a: ["He went to the store to buy milk"], why: "'~하기 위해'는 to + 동사원형으로 나타내요." },
  { type: "fix", s: ["I", "want", "something", "drink."], at: 3, to: "to drink.", why: "something을 꾸미려면 to drink로 써요." }
],
"gerund": [
  { type: "fill", q: "괄호의 동사를 알맞게 쓰세요.", en: "Would you mind ___ the door? (open)", a: ["opening"], why: "mind 뒤에는 -ing를 써요." },
  { type: "choice", q: "빈칸에 들어갈 수 없는 것은? I ___ to read.", o: ["want", "hope", "enjoy", "plan"], a: 2, why: "enjoy 뒤에는 reading처럼 -ing를 써요." },
  { type: "fix", s: ["My", "hobby", "is", "collect", "stamps."], at: 3, to: "collecting", why: "보어 자리에 동사를 쓰려면 collecting이나 to collect로 바꿔요." },
  { type: "write", q: "동명사를 주어로 바꿔 쓰세요.", en: "To swim is fun.", a: ["Swimming is fun"], why: "To swim을 Swimming으로 바꿔요. swim은 m을 한 번 더 써요." },
  { type: "choice", q: "He stopped to smoke.의 뜻은?", o: ["그는 담배를 끊었다.", "그는 담배를 피우려고 멈췄다.", "그는 담배를 피우는 중이었다.", "그는 담배를 피운 적이 없다."], a: 1, why: "stop + to부정사는 '~하려고 멈추다'예요. '담배를 끊었다'는 He stopped smoking.이에요." }
],
"forms-intro": [
  { type: "choice", q: "My father drives to work every day.의 형식은?", o: ["1형식", "2형식", "3형식", "4형식"], a: 0, why: "to work와 every day를 빼면 My father drives만 남아요." },
  { type: "choice", q: "The girl with long hair likes music very much.의 형식은?", o: ["1형식", "2형식", "3형식", "5형식"], a: 2, why: "꾸미는 말을 빼면 The girl likes music이에요." },
  { type: "choice", q: "My little brother often sleeps on the sofa.의 뼈대는?", o: ["My little brother sleeps", "My little brother often", "sleeps on the sofa", "brother on the sofa"], a: 0, why: "often과 on the sofa는 꾸미는 말이에요." },
  { type: "choice", q: "He is happy.와 형식이 같은 문장은?", o: ["He likes me.", "She became a nurse.", "They run fast.", "I gave him a pen."], a: 1, why: "둘 다 주어 = 보어 관계인 2형식이에요." }
],
"forms-1": [
  { type: "choice", q: "Good students study hard at school.의 형식은?", o: ["1형식", "2형식", "3형식", "5형식"], a: 0, why: "hard는 부사, at school은 장소이므로 꾸미는 말이에요." },
  { type: "choice", q: "1형식이 아닌 문장은?", o: ["The baby cried loudly.", "There is a cat here.", "He became famous.", "She goes to school."], a: 2, why: "He = famous 관계가 있는 2형식이에요." },
  { type: "fix", s: ["They", "arrived", "Seoul", "at", "noon."], at: 1, to: "arrived in", why: "arrive는 전치사가 필요해요. 도시처럼 넓은 곳에는 in을 써요." },
  { type: "choice", q: "He runs a small shop.의 형식은?", o: ["1형식", "2형식", "3형식", "4형식"], a: 2, why: "여기서 run은 '운영하다'이고 a small shop이 목적어예요. 같은 동사도 형식이 달라질 수 있어요." }
],
"forms-2": [
  { type: "fill", q: "괄호의 단어를 알맞은 모양으로 쓰세요.", en: "The music sounds ___. (beauty)", a: ["beautiful"], why: "감각동사 뒤에는 형용사를 써요." },
  { type: "fix", s: ["He", "looks", "a", "kind", "man."], at: 1, to: "looks like", why: "뒤에 명사가 오므로 like를 붙여요." },
  { type: "choice", q: "어법상 올바른 문장은?", o: ["She looks sadly.", "It tastes greatly.", "He feels tired.", "It sounds niceness."], a: 2, why: "feel 뒤에 형용사 tired가 왔어요." },
  { type: "choice", q: "형식이 나머지와 다른 것은?", o: ["He got angry.", "He got a prize.", "It got cold.", "She got tired."], a: 1, why: "He got a prize.는 '상을 받았다'인 3형식이에요. 나머지는 '~해졌다'인 2형식이에요." },
  { type: "write", q: "영어로 쓰세요. 그는 슬퍼 보인다.", a: ["He looks sad"], why: "look + 형용사예요." }
],
"forms-3": [
  { type: "fix", s: ["He", "married", "with", "Jane."], at: 2, to: "(삭제)", why: "marry는 전치사 없이 목적어를 바로 받아요." },
  { type: "choice", q: "3형식이 아닌 문장은?", o: ["I know him.", "She became a doctor.", "He wants to go.", "They enjoy singing."], a: 1, why: "She = a doctor이므로 2형식이에요." },
  { type: "write", q: "영어로 쓰세요. 그녀는 그 방에 들어갔다.", a: ["She entered the room"], why: "enter는 into 없이 목적어를 바로 받아요." },
  { type: "choice", q: "My dream is to be a pilot.과 I hope to be a pilot.의 to be a pilot 역할을 차례로 말하면?", o: ["보어, 목적어", "목적어, 보어", "보어, 보어", "목적어, 목적어"], a: 0, why: "앞은 My dream = to be a pilot이라 보어이고, 뒤는 hope의 대상이라 목적어예요." }
],
"forms-4": [
  { type: "write", q: "3형식으로 바꾸세요.", en: "He bought me a bag.", a: ["He bought a bag for me"], why: "buy는 for와 함께 써요." },
  { type: "write", q: "4형식으로 바꾸세요.", en: "She sent a letter to him.", a: ["She sent him a letter"], why: "~에게 + ~을 순서로 쓰고 to를 빼요." },
  { type: "write", q: "3형식으로 바꾸세요.", en: "He asked me a question.", a: ["He asked a question of me"], why: "ask는 of와 함께 써요." },
  { type: "fix", s: ["He", "told", "a", "story", "for", "us."], at: 4, to: "to", why: "tell은 to와 함께 써요." },
  { type: "choice", q: "어법상 틀린 문장은?", o: ["Tell me a story.", "Show me your hand.", "Buy me a hat.", "Explain me the rule."], a: 3, why: "explain은 4형식으로 쓰지 않아요. Explain the rule to me.가 맞아요." }
],
"forms-5": [
  { type: "choice", q: "형식이 나머지와 다른 것은?", o: ["He made her sad.", "He made me a chair.", "He made them angry.", "He made us happy."], a: 1, why: "He made me a chair.는 '내게 의자를'인 4형식이고 나머지는 5형식이에요." },
  { type: "write", q: "영어로 쓰세요. 그 소식은 우리를 행복하게 했다.", a: ["The news made us happy"], why: "make + 목적어 + 형용사 순서예요." },
  { type: "choice", q: "I found the box empty.의 뜻은?", o: ["나는 빈 상자를 찾아 주었다.", "나는 상자가 비어 있다는 것을 알았다.", "나는 상자를 비웠다.", "나는 상자에서 빈 것을 찾았다."], a: 1, why: "the box = empty 관계가 있는 5형식이에요." },
  { type: "fix", s: ["You", "should", "keep", "your", "hands", "cleanly."], at: 5, to: "clean.", why: "your hands의 상태를 설명하는 보어이므로 형용사를 써요." },
  { type: "order", q: "그들은 그 아기를 민호라고 이름 지었다.", w: ["Minho", "named", "They", "the baby"], a: "They named the baby Minho", why: "name + 목적어 + 보어 순서예요." }
],
"sentence-forms": [
  { type: "choice", q: "The teacher gave us homework yesterday.의 형식은?", o: ["2형식", "3형식", "4형식", "5형식"], a: 2, why: "us(~에게) + homework(~을)가 있는 4형식이에요." },
  { type: "choice", q: "Her voice sounds sweet.의 형식은?", o: ["1형식", "2형식", "3형식", "5형식"], a: 1, why: "감각동사 + 형용사인 2형식이에요." },
  { type: "choice", q: "He keeps me busy.의 형식은?", o: ["2형식", "3형식", "4형식", "5형식"], a: 3, why: "me = busy 관계가 있는 5형식이에요." },
  { type: "choice", q: "문장과 형식의 짝이 틀린 것은?", o: ["It got dark. - 2형식", "He got a gift. - 3형식", "She got me a drink. - 4형식", "They got to the bus stop. - 3형식"], a: 3, why: "to the bus stop은 꾸미는 말이므로 1형식이에요." },
  { type: "choice", q: "두 문장의 형식이 같은 것은?", o: ["Fish swim. / She slept well.", "He is a pilot. / He met a pilot.", "She made a cake. / She made me a cake.", "I call him Ted. / I gave him a pen."], a: 0, why: "둘 다 1형식이에요. 나머지는 차례로 2와 3, 3과 4, 5와 4형식이에요." }
]
};
window.LESSONS.forEach(function (l) { l.hard = window.HARD[l.id] || []; });
