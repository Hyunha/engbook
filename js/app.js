/* 블록 영문법 화면과 퀴즈 동작. 수업 내용은 lessons-*.js에 있다. */
(function () {
  "use strict";
  var PARTS = window.PARTS, LESSONS = window.LESSONS;
  var app = document.getElementById("app");
  var TAGS = { S: "주어", V: "동사", O: "목적어", C: "보어", M: "꾸미는 말", A: "도우미", W: "의문사", I: "~에게", D: "~을" };
  var PASS = 0.8;

  /* ---------- 기록: 이 기기에 저장하고, 로그인 상태면 계정에도 저장 ---------- */
  var KEY = "block-grammar-v1";
  var state = { done: {}, wrong: {}, cleared: {}, last: null };
  try {
    var saved = JSON.parse(localStorage.getItem(KEY) || "null");
    if (saved) state = Object.assign(state, saved);
  } catch (e) { /* 저장소를 못 쓰면 이번 방문 동안만 기억한다 */ }

  var remote = null, remoteTimer = null;
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* 무시 */ }
    updateCount();
    if (!remote) return;
    clearTimeout(remoteTimer);
    remoteTimer = setTimeout(function () {
      remote.set(JSON.parse(JSON.stringify(state))).catch(function () { /* 다음 저장 때 다시 시도 */ });
    }, 800);
  }
  function merge(other) {
    Object.keys(other.done || {}).forEach(function (k) {
      var mine = state.done[k], theirs = other.done[k];
      if (!mine) { state.done[k] = theirs; return; }
      state.done[k] = {
        best: Math.max(mine.best || 0, theirs.best || 0),
        passed: !!(mine.passed || theirs.passed),
        hard: Math.max(mine.hard || 0, theirs.hard || 0),
        hardTried: !!(mine.hardTried || theirs.hardTried)
      };
    });
    Object.assign(state.cleared, other.cleared || {});
    Object.keys(other.wrong || {}).forEach(function (k) {
      if (!state.wrong[k] || other.wrong[k].at > state.wrong[k].at) state.wrong[k] = other.wrong[k];
    });
    Object.keys(state.wrong).forEach(function (k) {
      if ((state.cleared[k] || 0) > state.wrong[k].at) delete state.wrong[k];
    });
    if (!state.last) state.last = other.last || null;
  }
  async function connectAccount() {
    if (!window.claude) return;
    try {
      var db = await claude.use("db"), user = await claude.use("user");
      if (!db || !user) return;
      var id = await user.id();
      if (!id) return;
      var doc = db.doc("data/users/" + id + "/progress");
      var snap = await doc.get();
      if (snap.exists) { merge(snap.data()); try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} route(); }
      remote = doc;
      if (Object.keys(state.done).length || Object.keys(state.wrong).length) save();
    } catch (e) { /* 계정 저장 없이도 그대로 동작한다 */ }
  }

  /* ---------- 작은 도구들 ---------- */
  function h(tag, attrs) {
    var el = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === "html") el.innerHTML = v;
      else if (k === "text") el.textContent = v;
      else if (k.slice(0, 2) === "on") el.addEventListener(k.slice(2), v);
      else if (k === "class") el.className = v;
      else el.setAttribute(k, v === true ? "" : v);
    });
    for (var i = 2; i < arguments.length; i++) {
      var c = arguments[i];
      if (c == null || c === false) continue;
      if (Array.isArray(c)) c.forEach(function (x) { if (x) el.append(x); });
      else el.append(c);
    }
    return el;
  }
  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function hasHangul(s) { return /[ㄱ-힣]/.test(s); }
  function norm(s) {
    return String(s).replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim().replace(/[.?!]+$/, "").toLowerCase();
  }
  function lessonById(id) { return LESSONS.find(function (l) { return l.id === id; }); }
  function partOf(l) { return PARTS.find(function (p) { return p.id === l.part; }); }
  function allQuestions(lessons, hard) {
    var out = [];
    lessons.forEach(function (l) {
      (hard ? l.hard : l.quiz).forEach(function (q, i) {
        out.push(Object.assign({}, q, { qid: l.id + ":" + (hard ? "h" : "") + i, lesson: l, hard: !!hard }));
      });
    });
    return out;
  }
  function questionById(qid) {
    var bits = qid.split(":"), l = lessonById(bits[0]);
    if (!l) return null;
    var hard = bits[1].charAt(0) === "h", q = (hard ? l.hard : l.quiz)[+bits[1].replace("h", "")];
    return q ? Object.assign({}, q, { qid: qid, lesson: l, hard: hard }) : null;
  }

  /* ---------- 듣기 ---------- */
  var canSpeak = "speechSynthesis" in window && typeof SpeechSynthesisUtterance === "function";
  function speak(text) {
    try {
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US"; u.rate = 0.85;
      speechSynthesis.speak(u);
    } catch (e) { /* 소리를 못 내는 환경이면 조용히 넘어간다 */ }
  }
  function sayButton(text) {
    if (!canSpeak) return null;
    return h("button", { class: "say", type: "button", "aria-label": "영어 문장 듣기: " + text, title: "듣기", html: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a4 4 0 0 0-2-3.5v7a4 4 0 0 0 2-3.5zM14.5 4.3v2.1a6 6 0 0 1 0 11.2v2.1a8 8 0 0 0 0-15.4z"/></svg>', onclick: function () { speak(text); } });
  }

  /* ---------- 문장 블록 ---------- */
  function parseChunks(src) {
    return src.split("|").map(function (bit) {
      var at = bit.lastIndexOf("/");
      return at < 0 ? { text: bit, tag: "" } : { text: bit.slice(0, at), tag: bit.slice(at + 1) };
    });
  }
  function chunkText(src) {
    return parseChunks(src).map(function (c) { return c.text; }).join(" ").replace(/\s+([?,.!])/g, "$1");
  }
  function sentence(src, ko) {
    return h("div", { class: "sent", lang: ko ? "ko" : "en" }, parseChunks(src).map(function (c) {
      return h("span", { class: "chunk" + (ko ? " ko" : "") + (c.tag ? " t-" + c.tag : "") },
        h("b", { text: c.text }),
        h("small", { lang: "ko", text: TAGS[c.tag] || " " }));
    }));
  }
  function example(ex) {
    var text = chunkText(ex[0]);
    return h("div", { class: "ex" },
      h("div", { class: "ex-row" }, sentence(ex[0]), sayButton(text)),
      h("p", { class: "ex-ko", text: ex[1] }));
  }
  function legend() {
    return h("div", { class: "legend", "aria-label": "색깔 안내" }, ["S", "V", "O", "C", "M"].map(function (t) {
      return h("span", { class: "chunk t-" + t }, h("b", { text: TAGS[t] }));
    }));
  }
  function table(t) {
    return h("div", { class: "table-wrap" }, h("table", {},
      h("thead", {}, h("tr", {}, t.head.map(function (c) { return h("th", { scope: "col", text: c }); }))),
      h("tbody", {}, t.rows.map(function (r) {
        return h("tr", {}, r.map(function (c) {
          return h("td", { lang: hasHangul(c) ? "ko" : "en", class: c.length > 28 ? "wrap-cell" : null, text: c });
        }));
      }))));
  }

  /* ---------- 선생님에게 물어보기 ---------- */
  var sampleFn = null, sampleOff = false;
  var sampleReady = window.claude ? claude.use("sample").then(function (s) { sampleFn = s; return s; }).catch(function () { return null; }) : Promise.resolve(null);
  function askClaude(topic, question, out, done) {
    out.hidden = false;
    out.textContent = "생각하고 있어요...";
    var prompt = "너는 한국 중학교 1학년 학생을 가르치는 친절한 영어 문법 선생님이야.\n" +
      "규칙: 한국어 해요체로 쉬운 말만 쓴다. 다섯 문장 이내로 답하고 짧은 영어 예문을 한두 개 넣는다. 마크다운 기호는 쓰지 않는다. " +
      "영어 공부와 상관없는 질문이면 '영어 문법에 관한 질문을 해 주세요.'라고만 답한다.\n\n" +
      "공부 중인 내용: " + topic + "\n학생의 질문: " + question.slice(0, 400);
    sampleFn(prompt, { modelTier: "quick", onText: function (d) { out.textContent = d.text; } })
      .then(function (r) { out.textContent = r.text; })
      .catch(function (e) {
        if (e && e.code === "not_granted") { sampleOff = true; out.textContent = "질문 기능이 허용되지 않았어요. 페이지를 새로고침하면 다시 허용할 수 있어요."; }
        else if (e && e.code === "rate_limited") out.textContent = "질문이 너무 많이 몰렸어요. 잠시 뒤에 다시 눌러 주세요.";
        else out.textContent = (e && e.text) || "답을 받지 못했어요. 잠시 뒤에 다시 눌러 주세요.";
      })
      .finally(done);
  }
  function askBox(lesson) {
    var box = h("section", { class: "sec", hidden: true });
    var out = h("div", { class: "ask-out", hidden: true, "aria-live": "polite" });
    var input = h("textarea", { id: "ask-" + lesson.id, rows: 2, maxlength: 400, "aria-label": "궁금한 점", placeholder: "예: be동사랑 일반동사를 같이 쓰면 왜 안 돼요?" });
    function send(q, btns) {
      btns.forEach(function (b) { b.disabled = true; });
      askClaude(lesson.title + " - " + lesson.one, q, out, function () { btns.forEach(function (b) { b.disabled = false; }); });
    }
    var easy = h("button", { class: "btn", type: "button", text: "더 쉽게 설명해 주세요" });
    var ask = h("button", { class: "btn", type: "button", text: "물어보기" });
    easy.onclick = function () { send("이 내용을 초등학생도 알 수 있게 쉽게 다시 설명해 주세요.", [easy, ask]); };
    ask.onclick = function () { if (input.value.trim()) send(input.value.trim(), [easy, ask]); else input.focus(); };
    box.append(h("h2", { text: "이해가 안 되는 부분이 있나요?" }),
      h("div", { class: "sheet ask" }, h("div", { class: "row" }, easy), h("div", { class: "ask-row" }, input, ask), out,
        h("p", { class: "note", text: "AI 선생님이 답해 줘요. 가끔 틀릴 수 있으니 이상하면 어른이나 학교 선생님께 확인하세요." })));
    sampleReady.then(function (s) { if (s) box.hidden = false; });
    return box;
  }

  /* ---------- 퀴즈 ---------- */
  var TYPE_NAME = { choice: "고르기", fill: "빈칸 채우기", order: "단어 배열", fix: "틀린 곳 찾기", write: "문장 쓰기" };
  function fullAnswer(q) {
    if (q.type === "choice") return q.o[q.a];
    if (q.type === "fill") return q.a[0];
    if (q.type === "write") return q.a[0] + (/^(What a|How smart)/.test(q.a[0]) ? "!" : /^(Is|Are|Was|Were|Does|Did|Can|Where|What)\b/.test(q.a[0]) ? "?" : ".");
    if (q.type === "order") return q.a + (/\?$/.test(q.q) ? "?" : ".");
    if (q.type === "fix") return q.to === "(삭제)" ? q.s[q.at] + " 빼기" : q.s[q.at] + " → " + q.to;
    return "";
  }
  function recordAnswer(q, right) {
    var now = Date.now();
    if (right) {
      if (state.wrong[q.qid]) {
        state.wrong[q.qid].streak = (state.wrong[q.qid].streak || 0) + 1;
        state.wrong[q.qid].at = now;
        if (state.wrong[q.qid].streak >= 2) { delete state.wrong[q.qid]; state.cleared[q.qid] = now; }
      }
    } else {
      state.wrong[q.qid] = { streak: 0, at: now };
    }
    save();
  }
  /* 문제 묶음을 차례로 풀게 한다. opts: record(오답 기록 여부), onDone(맞은 수, 결과 목록) */
  function runQuiz(mount, questions, opts) {
    var i = 0, right = 0, results = [];
    function next() {
      mount.replaceChildren();
      if (i >= questions.length) { opts.onDone(right, results); return; }
      mount.append(card(questions[i]));
    }
    function card(q) {
      var c = h("div", { class: "q-card" });
      var foot = h("div", { class: "quiz" });
      function finish(ok) {
        if (ok) right++;
        results.push({ q: q, ok: ok });
        if (opts.record !== false) recordAnswer(q, ok);
        var fb = h("div", { class: "feedback " + (ok ? "ok" : "no"), role: "status" },
          h("strong", { text: ok ? "맞았어요!" : "아쉬워요. 정답을 확인해 보세요." }),
          ok ? null : h("span", { class: "answer", text: fullAnswer(q) }),
          h("span", { text: q.why }));
        foot.append(fb);
        if (!ok && sampleFn && !sampleOff) {
          var out = h("div", { class: "ask-out", hidden: true, "aria-live": "polite" });
          var b = h("button", { class: "btn quiet", type: "button", text: "왜 그런지 AI 선생님께 더 물어보기" });
          b.onclick = function () {
            b.disabled = true;
            var en = q.en || (q.s ? q.s.join(" ") : "");
            askClaude(q.lesson.title, "문제: " + q.q + " " + en + "\n정답: " + fullAnswer(q) + "\n해설: " + q.why + "\n이 문제를 틀렸어요. 왜 이게 정답인지 알려 주세요.", out, function () { b.disabled = false; });
          };
          fb.append(b, out);
        }
        var nextBtn = h("button", { class: "btn main", type: "button", text: i + 1 < questions.length ? "다음 문제" : "결과 보기", onclick: function () { i++; next(); mount.scrollIntoView({ block: "nearest" }); } });
        foot.append(h("div", { class: "row" }, nextBtn));
        nextBtn.focus({ preventScroll: true });
      }
      c.append(h("div", { class: "q-meta" }, h("span", { text: (q.hard ? "심화 · " : "") + TYPE_NAME[q.type] + (opts.showLesson ? " · " + q.lesson.title : "") }), h("span", { text: (i + 1) + " / " + questions.length })));
      c.append(build(q, finish), foot);
      return c;
    }
    next();
  }
  function build(q, finish) {
    if (q.type === "choice") return buildChoice(q, finish);
    if (q.type === "fill" || q.type === "write") return buildFill(q, finish);
    if (q.type === "order") return buildOrder(q, finish);
    return buildFix(q, finish);
  }
  function buildChoice(q, finish) {
    var buttons = q.o.map(function (text, idx) {
      return h("button", { class: "opt" + (hasHangul(text) ? "" : " en"), type: "button", text: text, onclick: function () {
        buttons.forEach(function (b) { b.disabled = true; });
        buttons[q.a].classList.add("is-right");
        if (idx !== q.a) buttons[idx].classList.add("is-wrong");
        finish(idx === q.a);
      } });
    });
    return h("div", { class: "quiz" }, h("p", { class: "q-text", text: q.q }), h("div", { class: "opts" }, buttons));
  }
  function buildFill(q, finish) {
    var input = h("input", { id: "fill-" + q.qid.replace(":", "-"), type: "text", autocomplete: "off", autocapitalize: "off", spellcheck: "false", "aria-label": "답 쓰기" });
    var btn = h("button", { class: "btn main", type: "submit", text: "확인" });
    var form = h("form", { class: "fill-in" + (q.type === "write" ? " wide" : ""), onsubmit: function (ev) {
      ev.preventDefault();
      if (!input.value.trim()) { input.focus(); return; }
      input.disabled = true; btn.disabled = true;
      finish(q.a.some(function (a) { return norm(a) === norm(input.value); }));
    } }, input, btn);
    return h("div", { class: "quiz" }, h("p", { class: "q-text", text: q.q }), q.en ? h("p", { class: "q-en" + (q.type === "write" ? " src" : ""), lang: "en", text: q.en }) : null, form);
  }
  function buildOrder(q, finish) {
    var picked = [], locked = false;
    var pool = shuffle(q.w);
    var guard = 0;
    while (pool.join(" ") === q.a && guard++ < 8) pool = shuffle(q.w);
    var tray = h("div", { class: "tray" }), built = h("div", { class: "built", "aria-label": "만든 문장" });
    var check = h("button", { class: "btn main", type: "button", text: "확인", disabled: true });
    function draw() {
      tray.replaceChildren(); built.replaceChildren();
      pool.forEach(function (w, idx) {
        if (picked.indexOf(idx) >= 0) return;
        tray.append(h("button", { class: "chip", type: "button", lang: "en", text: w, disabled: locked, onclick: function () { picked.push(idx); draw(); } }));
      });
      picked.forEach(function (idx, pos) {
        built.append(h("button", { class: "chip", type: "button", lang: "en", text: pool[idx], disabled: locked, onclick: function () { picked.splice(pos, 1); draw(); } }));
      });
      check.disabled = locked || picked.length !== pool.length;
    }
    check.onclick = function () {
      locked = true; draw();
      finish(norm(picked.map(function (idx) { return pool[idx]; }).join(" ")) === norm(q.a));
    };
    draw();
    return h("div", { class: "quiz" }, h("p", { class: "q-text", text: q.q }),
      h("p", { class: "note", text: "단어를 순서대로 누르세요. 잘못 눌렀으면 위의 단어를 다시 누르면 돼요." }),
      built, tray, h("div", { class: "row" }, check));
  }
  function buildFix(q, finish) {
    var words = q.s.map(function (w, idx) {
      return h("button", { class: "word", type: "button", text: w, onclick: function () {
        words.forEach(function (b) { b.disabled = true; });
        words[q.at].classList.add("is-right");
        if (idx !== q.at) words[idx].classList.add("is-wrong");
        finish(idx === q.at);
      } });
    });
    return h("div", { class: "quiz" }, h("p", { class: "q-text", text: q.q || "틀린 단어를 눌러 보세요." }), h("div", { class: "words", lang: "en" }, words));
  }

  /* ---------- 화면: 목차 ---------- */
  var SAMPLES = [
    { ko: "나는/S|사과를/O|먹는다/V", en: "I/S|eat/V|an apple/O" },
    { ko: "그녀는/S|도서관에서/M|책을/O|읽는다/V", en: "She/S|reads/V|a book/O|in the library/M" },
    { ko: "우리는/S|어제/M|축구를/O|했다/V", en: "We/S|played/V|soccer/O|yesterday/M" }
  ];
  function viewHome() {
    var doneCount = LESSONS.filter(function (l) { return state.done[l.id] && state.done[l.id].passed; }).length;
    var nextLesson = (state.last && lessonById(state.last) && !(state.done[state.last] || {}).passed && lessonById(state.last)) ||
      LESSONS.find(function (l) { return !(state.done[l.id] || {}).passed; });
    var idx = 0;
    var cmpMount = h("div", { class: "compare" });
    function drawCmp() {
      var s = SAMPLES[idx];
      cmpMount.replaceChildren(
        h("div", { class: "cmp-row" }, h("span", { text: "한국어" }), sentence(s.ko, true)),
        h("div", { class: "cmp-row" }, h("span", { text: "영어" }), sentence(s.en)));
    }
    drawCmp();
    var started = doneCount > 0 || state.last;
    var hero = h("section", { class: "hero" },
      h("h1", { html: "영어 문장은 <mark>블록을 끼우는 순서</mark>만 알면 돼요" }),
      h("p", { class: "lede", text: "같은 색 블록끼리 비교해 보세요. 한국어는 동사가 맨 끝에 오고, 영어는 주어 바로 뒤에 와요. 중학교 1학년 문법을 이 방식으로 처음부터 차근차근 익혀요." }),
      h("div", { class: "sheet" }, cmpMount,
        h("div", { class: "row" }, h("button", { class: "btn quiet", type: "button", text: "다른 문장 보기", onclick: function () { idx = (idx + 1) % SAMPLES.length; drawCmp(); } }))),
      h("div", { class: "row" },
        nextLesson ? h("a", { class: "btn main", href: "#lesson-" + nextLesson.id, text: (started ? "이어서 공부하기: " : "첫 수업 시작하기: ") + nextLesson.title }) : h("a", { class: "btn main", href: "#mix", text: "섞어 풀기로 복습하기" }),
        started ? null : h("a", { class: "btn", href: "#check", text: "실력 진단부터 하기" })));

    var progress = h("section", { class: "progress", "aria-label": "진도" },
      h("div", { class: "progress-text" }, h("strong", { text: "내 진도" }), h("span", { text: "수업 " + LESSONS.length + "개 중 " + doneCount + "개 통과" })),
      h("div", { class: "bar", role: "progressbar", "aria-valuemin": 0, "aria-valuemax": LESSONS.length, "aria-valuenow": doneCount }, h("i", { style: "width:" + (doneCount / LESSONS.length * 100) + "%" })));

    var n = 0;
    var parts = PARTS.map(function (p) {
      var items = LESSONS.filter(function (l) { return l.part === p.id; });
      return h("section", { class: "part" },
        h("div", { class: "part-head" }, h("h2", { text: p.name }), h("span", { text: p.desc })),
        h("ol", { class: "lessons" }, items.map(function (l) {
          n++;
          var d = state.done[l.id];
          var pill = d && d.passed ? h("span", { class: "pill done", text: "통과 " + d.best + "점" }) :
            d ? h("span", { class: "pill try", text: "다시 도전 " + d.best + "점" }) : h("span", { class: "pill new", text: "시작 전" });
          return h("li", {}, h("a", { href: "#lesson-" + l.id },
            h("span", { class: "num", text: String(n) }),
            h("span", {}, h("span", { class: "l-title", text: l.title }), h("span", { class: "l-one", text: l.one })),
            h("span", {}, pill, d && d.hardTried ? h("span", { class: "pill hard", text: "심화 " + d.hard + "점" }) : null)));
        })));
    });

    var howTo = h("section", { class: "sec" },
      h("h2", { text: "이렇게 공부하세요" }),
      h("ol", { html: "<li>하루에 수업 하나만 해요. 예문은 듣기 버튼을 누르고 따라 읽어요.</li><li>수업 끝의 문제에서 80점을 넘으면 통과예요. 못 넘어도 괜찮으니 다음 날 다시 풀어요.</li><li>틀린 문제는 오답 노트에 모여요. 두 번 연속 맞히면 노트에서 사라져요.</li>" }));

    var confirm = false;
    var reset = h("button", { class: "btn quiet", type: "button", text: "학습 기록 모두 지우기" });
    reset.onclick = function () {
      if (!confirm) { confirm = true; reset.textContent = "정말 지울까요? 한 번 더 누르면 지워져요"; return; }
      state = { done: {}, wrong: {}, cleared: {}, last: null };
      save(); route();
    };
    return [hero, progress, howTo].concat(parts, [h("div", {}, reset)]);
  }

  /* ---------- 화면: 수업 ---------- */
  function viewLesson(l) {
    state.last = l.id; save();
    var index = LESSONS.indexOf(l), prev = LESSONS[index - 1], next = LESSONS[index + 1];
    var head = h("div", { class: "lesson-head" },
      h("p", { class: "crumb" }, h("a", { href: "#home", text: "목차" }), " · " + partOf(l).name + " · 수업 " + (index + 1)),
      h("h1", { text: l.title }),
      h("p", {}, h("span", { class: "one", text: l.one })));
    var secs = l.sections.map(function (s) {
      return h("section", { class: "sec" },
        h("h2", { text: s.h }),
        s.slots ? h("div", { class: "sent", "aria-label": "문장의 뼈대" }, s.slots.split(" ").map(function (t) {
          return h("span", { class: "chunk ko t-" + t }, h("b", { text: TAGS[t] }));
        })) : null,
        s.p ? h("p", { html: s.p }) : null,
        s.table ? table(s.table) : null,
        s.ex ? h("div", { class: "sheet" }, s.ex.map(example)) : null,
        s.p2 ? h("p", { html: s.p2 }) : null,
        s.tip ? h("p", { class: "tip", text: s.tip }) : null);
    });
    var traps = h("section", { class: "sec" }, h("h2", { text: "자주 하는 실수" }),
      h("div", { class: "traps" }, l.traps.map(function (t) {
        return h("div", { class: "trap" },
          h("span", { class: "bad", lang: "en", text: t.bad }),
          h("span", { class: "good", lang: "en", text: t.good }),
          h("span", { class: "why", text: t.why }));
      })));
    var mount = h("div", { class: "quiz", id: "quiz" });
    var quiz = h("section", { class: "sec" }, h("h2", { text: "확인 문제" }), mount);
    function start() {
      runQuiz(mount, allQuestions([l]), { onDone: function (right) {
        var score = Math.round(right / l.quiz.length * 100), passed = score >= PASS * 100;
        var prior = state.done[l.id] || { best: 0, passed: false };
        state.done[l.id] = { best: Math.max(prior.best, score), passed: prior.passed || passed };
        save();
        mount.append(h("div", { class: "q-card score" },
          h("h2", { text: passed ? "통과했어요!" : "조금만 더 해 봐요" }),
          h("p", { class: "big", text: score + "점" }),
          h("p", { text: l.quiz.length + "문제 중 " + right + "문제를 맞혔어요. " + (passed ? "틀린 문제는 오답 노트에서 다시 풀 수 있어요." : "위의 설명을 다시 읽고 도전해 보세요. 80점을 넘으면 통과예요.") }),
          h("div", { class: "row" },
            passed && next ? h("a", { class: "btn main", href: "#lesson-" + next.id, text: "다음 수업: " + next.title }) : null,
            h("button", { class: passed ? "btn" : "btn main", type: "button", text: "다시 풀기", onclick: start }))));
      } });
    }
    start();
    var hardMount = h("div", { class: "quiz", id: "hard-quiz" });
    function hardIntro() {
      hardMount.replaceChildren(h("div", { class: "row" },
        h("button", { class: "btn", type: "button", text: "심화 문제 풀기 (" + l.hard.length + "문제)", onclick: startHard })));
    }
    function startHard() {
      runQuiz(hardMount, allQuestions([l], true), { onDone: function (right) {
        var score = Math.round(right / l.hard.length * 100);
        var prior = state.done[l.id] || { best: 0, passed: false };
        state.done[l.id] = Object.assign({}, prior, { hard: Math.max(prior.hard || 0, score), hardTried: true });
        save();
        hardMount.append(h("div", { class: "q-card score" },
          h("h2", { text: score >= 60 ? "어려운 문제인데 잘했어요!" : "심화 문제는 틀려도 괜찮아요" }),
          h("p", { class: "big", text: score + "점" }),
          h("p", { text: l.hard.length + "문제 중 " + right + "문제를 맞혔어요. 틀린 문제는 오답 노트에 모아 두었어요." }),
          h("div", { class: "row" }, h("button", { class: "btn", type: "button", text: "다시 풀기", onclick: startHard }))));
      } });
    }
    hardIntro();
    var hardSec = l.hard.length ? h("section", { class: "sec" }, h("h2", { text: "심화 문제" }),
      h("p", { text: "확인 문제를 통과한 뒤에 도전해 보세요. 시험에서 자주 틀리는 함정과 문장을 직접 바꿔 쓰는 문제가 나와요. 통과 점수에는 들어가지 않아요." }),
      hardMount) : null;
    var nav = h("nav", { class: "foot-nav", "aria-label": "수업 이동" },
      prev ? h("a", { href: "#lesson-" + prev.id, text: "← " + prev.title }) : h("span"),
      next ? h("a", { href: "#lesson-" + next.id, text: next.title + " →" }) : h("span"));
    return [head, legend()].concat(secs, [traps, askBox(l), quiz, hardSec, nav]);
  }

  /* ---------- 화면: 실력 진단 ---------- */
  var CHECK = ["word-order:4", "be-present:4", "do-does:4", "pronouns:3", "past-verb:4", "can-may:0", "wh-questions:0", "comparison:4", "gerund:4", "sentence-forms:6"];
  function viewCheck() {
    var mount = h("div", { class: "quiz" });
    var qs = CHECK.map(questionById);
    runQuiz(mount, qs, { record: false, showLesson: false, onDone: function (right, results) {
      var firstMiss = results.find(function (r) { return !r.ok; });
      var target = firstMiss ? LESSONS.find(function (l) { return l.part === firstMiss.q.lesson.part; }) : null;
      mount.append(h("div", { class: "q-card score" },
        h("h2", { text: results.length + "문제 중 " + right + "문제를 맞혔어요" }),
        h("p", { text: target ? "'" + partOf(target).name + "' 부분부터 시작하면 좋겠어요. 그 앞은 잘 알고 있으니 빠르게 넘어가도 돼요." : "전부 맞혔어요! 섞어 풀기로 실력을 확인해 보세요." }),
        h("div", { class: "table-wrap" }, h("table", {}, h("tbody", {}, results.map(function (r) {
          return h("tr", {}, h("td", { text: partOf(r.q.lesson).name }), h("td", {}, h("span", { class: "pill " + (r.ok ? "done" : "try"), text: r.ok ? "맞음" : "복습 필요" })));
        })))),
        h("div", { class: "row" }, target ? h("a", { class: "btn main", href: "#lesson-" + target.id, text: "수업 시작: " + target.title }) : h("a", { class: "btn main", href: "#mix", text: "섞어 풀기" }))));
    } });
    return [h("div", { class: "lesson-head" }, h("h1", { text: "실력 진단" }), h("p", { text: "각 단원에서 한 문제씩, 모두 " + qs.length + "문제예요. 어디부터 공부하면 좋을지 알려 드려요. 점수는 기록되지 않으니 편하게 풀어 보세요." })), mount];
  }

  /* ---------- 화면: 섞어 풀기 ---------- */
  function viewMix() {
    var studied = LESSONS.filter(function (l) { return state.done[l.id]; });
    var mount = h("div", { class: "quiz" });
    function go(lessons, hard) {
      var qs = shuffle(allQuestions(lessons, hard)).slice(0, 10);
      runQuiz(mount, qs, { showLesson: true, onDone: function (right) {
        mount.append(h("div", { class: "q-card score" },
          h("h2", { text: "수고했어요" }),
          h("p", { class: "big", text: Math.round(right / qs.length * 100) + "점" }),
          h("p", { text: qs.length + "문제 중 " + right + "문제를 맞혔어요. 틀린 문제는 오답 노트로 들어갔어요." }),
          h("div", { class: "row" }, h("button", { class: "btn main", type: "button", text: "10문제 더 풀기", onclick: function () { go(lessons, hard); } }), h("a", { class: "btn", href: "#notes", text: "오답 노트 보기" }))));
      } });
    }
    go(studied.length ? studied : LESSONS);
    var scope = h("div", { class: "row" },
      h("span", { class: "note", text: studied.length ? "공부한 수업 " + studied.length + "개에서 내고 있어요." : "아직 공부한 수업이 없어서 전체 범위에서 내고 있어요." }),
      studied.length && studied.length < LESSONS.length ? h("button", { class: "btn quiet", type: "button", text: "전체 범위로 바꾸기", onclick: function () { go(LESSONS); } }) : null,
      h("button", { class: "btn quiet", type: "button", text: "심화 문제만 풀기", onclick: function () { go(studied.length ? studied : LESSONS, true); } }));
    return [h("div", { class: "lesson-head" }, h("h1", { text: "섞어 풀기" }), h("p", { text: "여러 수업의 문제를 10개씩 섞어서 내요. 시험 전에 풀어 보기 좋아요." })), scope, mount];
  }

  /* ---------- 화면: 오답 노트 ---------- */
  function viewNotes() {
    var ids = Object.keys(state.wrong).filter(questionById);
    var head = h("div", { class: "lesson-head" }, h("h1", { text: "오답 노트" }), h("p", { text: "틀린 문제가 여기에 모여요. 두 번 연속 맞히면 노트에서 사라져요." }));
    if (!ids.length) {
      return [head, h("div", { class: "sheet empty" }, h("p", { text: "지금은 비어 있어요. 수업의 확인 문제를 풀다가 틀리면 여기에서 다시 풀 수 있어요." }), h("div", { class: "row" }, h("a", { class: "btn main", href: "#home", text: "목차로 가기" })))];
    }
    var mount = h("div", { class: "quiz" });
    var startBtn = h("button", { class: "btn main", type: "button", text: ids.length + "문제 다시 풀기", onclick: function () {
      startBtn.parentNode.hidden = true;
      list.hidden = true;
      runQuiz(mount, shuffle(ids.map(questionById)), { showLesson: true, onDone: function (right, results) {
        var left = Object.keys(state.wrong).filter(questionById).length;
        mount.append(h("div", { class: "q-card score" },
          h("h2", { text: results.length + "문제 중 " + right + "문제를 맞혔어요" }),
          h("p", { text: left ? "노트에 " + left + "문제가 남았어요. 내일 다시 풀면 더 잘 기억나요." : "노트를 전부 비웠어요!" }),
          h("div", { class: "row" }, h("button", { class: "btn main", type: "button", text: "노트 다시 보기", onclick: route }))));
      } });
    } });
    var byLesson = {};
    ids.forEach(function (id) { var l = id.split(":")[0]; byLesson[l] = (byLesson[l] || 0) + 1; });
    var list = h("ul", { class: "lessons" }, Object.keys(byLesson).map(function (id) {
      var l = lessonById(id);
      return h("li", {}, h("a", { href: "#lesson-" + id }, h("span", { class: "num", text: "" }), h("span", { class: "l-title", text: l.title }), h("span", { class: "pill try", text: byLesson[id] + "문제" })));
    }));
    return [head, h("div", { class: "row" }, startBtn), list, mount];
  }

  /* ---------- 길 찾기 ---------- */
  function updateCount() {
    var el = document.getElementById("wrong-count"), n = Object.keys(state.wrong).length;
    if (el) el.textContent = n ? " " + n : "";
  }
  function route() {
    var name = (location.hash || "#home").slice(1), nodes, nav = name, title = "블록 영문법";
    if (name.indexOf("lesson-") === 0 && lessonById(name.slice(7))) { nodes = viewLesson(lessonById(name.slice(7))); nav = ""; }
    else if (name === "check") nodes = viewCheck();
    else if (name === "mix") nodes = viewMix();
    else if (name === "notes") nodes = viewNotes();
    else { nodes = viewHome(); nav = "home"; }
    app.replaceChildren.apply(app, nodes);
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      if (a.getAttribute("data-nav") === nav) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    updateCount();
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  route();
  connectAccount();
})();
