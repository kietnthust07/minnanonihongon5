/* ===== PATCH: mở khóa 25 bài · thêm dạng câu hỏi · học từ mới · tự qua câu khi đúng ===== */
(function () {
  const $ = id => document.getElementById(id);
  const sh = shuffleArray;
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const AUTO_MS = 1000;
  const norm = s => String(s).toLowerCase().replace(/[^a-z]/g, '').replace(/ou|oo/g, 'o').replace(/uu/g, 'u').replace(/ii/g, 'i');
  const ALT = { shi: 'si', chi: 'ti', tsu: 'tu', fu: 'hu', ji: 'zi', ja: 'zya', ju: 'zyu', jo: 'zyo', sha: 'sya', shu: 'syu', sho: 'syo', cha: 'tya', chu: 'tyu', cho: 'tyo' };
  const disp = v => v.kanji || v.jp;
  const okTyp = v => v.jp.length <= 9 && /^[ぁ-んァ-ヶー]+$/.test(v.jp);
  const esc = s => String(s).replace(/'/g, "\\'");

  /* ---------- 1. MỞ KHÓA TẤT CẢ 25 BÀI ---------- */
  const _nav = renderNavigation;
  renderNavigation = function () {
    _nav();
    document.querySelectorAll('.lesson-item-btn').forEach(b => { b.disabled = false; b.removeAttribute('title'); });
  };

  const _rlv = renderLessonView;
  renderLessonView = function () {
    const n = state.currentLesson;
    if (LESSONS.find(l => l.n === n)) return _rlv();
    const t = LESSON_TITLES.find(x => x.n === n) || { title: '', topic: '' };
    const done = state.completedLessons.includes(n);
    mainEl.innerHTML = `
      <span class="tag-pill">Bài ${n} · ${t.topic}</span>
      <h2 class="serif-title" style="font-size:1.45rem;margin:4px 0 12px">${t.title}</h2>
      <div class="grammar-card"><p style="color:var(--text-secondary)">Bài này đã được mở khóa, nhưng dữ liệu từ vựng / ngữ pháp chưa được nạp vào file. Thêm bằng <code>LESSONS.push({ n: ${n}, ... })</code> theo cấu trúc của Bài 1 là web tự hiện đủ 6 tab.</p></div>
      <button class="btn-secondary" onclick="toggleLessonComplete(${n})">${done ? '✓ Đã hoàn thành' : 'Đánh dấu hoàn thành'}</button>`;
  };

  /* ---------- 2. TỰ QUA CÂU TIẾP THEO KHI TRẢ LỜI ĐÚNG (bài học) ---------- */
  window.quizNext = function () {
    activeQuiz.index++; activeQuiz.answered = false; activeQuiz.selectedTokens = [];
    renderLessonView();
  };
  const _fin = finalizeQuestion;
  finalizeQuestion = function (ok, q) {
    _fin(ok, q);
    if (!ok) return;
    const t = activeQuiz, i = t.index;
    const fb = $('quiz-feedback-area');
    if (fb) fb.insertAdjacentHTML('beforeend', '<div style="font-size:.8rem;color:var(--text-muted);margin-top:6px">⏩ Tự động sang câu tiếp theo…</div>');
    setTimeout(() => {
      if (activeQuiz === t && t.index === i && t.answered && state.currentView === 'lesson') quizNext();
    }, AUTO_MS);
  };

  /* ---------- 3. THÊM DẠNG CÂU HỎI TỪ VỰNG ---------- */
  function vQ(v, pool, forced) {
    const oth = sh(pool.filter(x => x.jp !== v.jp));
    const kinds = ['jp2vi', 'vi2jp', 'listen', 'tf', 'match'];
    if (/[一-龥]/.test(v.kanji || '')) kinds.push('reading', 'reading');
    if (okTyp(v)) kinds.push('typeRom', 'listenType', 'recall');
    const k = forced || pick(kinds), d = disp(v);
    const base = { vocabKey: v.key, explain: `Bài ${v.lessonN} — ${d} (${v.jp}) = ${v.vi}.` };
    const opts = f => sh([v, ...oth.slice(0, 3)]).map(f);
    const lab = x => x.kanji ? `${x.kanji} (${x.jp})` : x.jp;

    if (k === 'jp2vi') return { ...base, type: 'choice', prompt: `Nghĩa của từ 「${d}」 (${v.jp}) là gì?`, audioText: v.jp, options: opts(x => x.vi), answer: v.vi };
    if (k === 'vi2jp') return { ...base, type: 'choice', prompt: `Từ tiếng Nhật nào có nghĩa là: "${v.vi}"?`, options: opts(lab), answer: lab(v) };
    if (k === 'listen') return { ...base, type: 'choice', prompt: '🔊 Nghe và chọn nghĩa đúng:', audioText: v.jp, autoPlay: true, options: opts(x => x.vi), answer: v.vi };
    if (k === 'tf') {
      const wrong = Math.random() < 0.5 && oth.length > 0;
      return { ...base, type: 'choice', prompt: `「${d}」 có nghĩa là "${wrong ? oth[0].vi : v.vi}". Đúng hay sai?`, options: ['Đúng', 'Sai'], answer: wrong ? 'Sai' : 'Đúng' };
    }
    if (k === 'reading') return { ...base, type: 'choice', prompt: `Cách đọc của 「${v.kanji}」 là gì?`, options: opts(x => x.jp), answer: v.jp };
    if (k === 'typeRom') return { ...base, type: 'input', prompt: `Gõ romaji cách đọc của 「${d}」\n(${v.vi})`, answer: toRomaji(v.jp) };
    if (k === 'listenType') return { ...base, type: 'input', prompt: '🔊 Nghe và gõ romaji của từ bạn nghe được:', audioText: v.jp, autoPlay: true, answer: toRomaji(v.jp) };
    if (k === 'recall') return { ...base, type: 'input', prompt: `Gõ romaji của từ có nghĩa: "${v.vi}"`, answer: toRomaji(v.jp) };
    // match: ghép cặp 4 từ
    const ps = [v];
    for (const x of oth) if (ps.length < 4 && !ps.some(p => p.vi === x.vi)) ps.push(x);
    if (ps.length < 4) return vQ(v, pool, 'jp2vi');
    const pairs = sh(ps).map(x => ({ jp: disp(x), vi: x.vi }));
    return { type: 'match', prompt: 'Ghép từ tiếng Nhật với nghĩa tương ứng:', pairs, right: sh(pairs.map(p => p.vi)), selL: null, done: [], mistakes: 0, answer: pairs.map(p => `${p.jp} = ${p.vi}`).join(' · '), explain: 'Ghép cặp từ vựng.' };
  }

  function vocabQs(pool, n) {
    const top = sh(pool.slice(0, Math.max(n * 2, 12)));
    const out = [];
    for (let i = 0; i < n; i++) out.push(vQ(top[i % top.length], pool));
    return out;
  }

  const _gen = generatePracticeQuestions;
  generatePracticeQuestions = function (max, count = 8, focus = null, only = false) {
    if (focus) return _gen(max, count, focus, only);
    const { vocabPool } = getPoolUpToLesson(max, only);
    if (vocabPool.length < 4) return _gen(max, count, focus, only);
    const gram = _gen(max, Math.ceil(count / 3) * 2, null, only).filter(q => !q.vocabKey).slice(0, Math.floor(count / 3));
    return sh([...gram, ...vocabQs(vocabPool, count - gram.length)]);
  };

  /* ---------- 4. RUNNER: dạng gõ romaji, ghép cặp, pha "học từ mới" ---------- */
  const _rqr = renderQuizRunner;
  renderQuizRunner = function (c, n, isExam) {
    const A = activeQuiz;
    if (A.intro && A.introIdx < A.intro.length) {
      const v = A.intro[A.introIdx], last = A.introIdx + 1 >= A.intro.length;
      c.innerHTML = `<div style="max-width:560px;margin:0 auto">
        <div style="font-size:.88rem;color:var(--text-secondary);margin-bottom:8px"><strong>🌱 ${A.title}</strong> · Từ mới ${A.introIdx + 1}/${A.intro.length}</div>
        <div class="vocab-card" style="padding:26px;text-align:center">
          <span class="tag-pill">${v.type}</span>
          <div class="vocab-jp" style="font-size:2.2rem;margin:10px 0">${renderJpWithFurigana(v.jp, v.kanji)}</div>
          <div class="vocab-romaji">${toRomaji(v.jp)}</div>
          <div style="font-size:1.25rem;font-weight:700;margin:10px 0">${v.vi}</div>
          <button class="icon-btn" onclick="speakJapanese('${esc(v.jp)}')">🔊 Nghe</button>
        </div>
        <div style="text-align:center;margin-top:14px"><button class="btn-primary" onclick="learnNext()">${last ? 'Bắt đầu kiểm tra →' : 'Đã nhớ, từ tiếp →'}</button></div></div>`;
      if (A.introSpoken !== A.introIdx + 1) { A.introSpoken = A.introIdx + 1; setTimeout(() => speakJapanese(v.jp), 250); }
      return;
    }
    const q = A.questions[A.index];
    if (!q || (q.type !== 'input' && q.type !== 'match')) return _rqr(c, n, isExam);
    if (q.autoPlay && !A.answered) { setTimeout(() => speakJapanese(q.audioText), 200); q.autoPlay = false; }
    c.innerHTML = `<div style="max-width:620px;margin:0 auto">
      <div style="display:flex;justify-content:space-between;margin-bottom:10px;font-size:.88rem;color:var(--text-secondary)"><span><strong>${A.title}</strong></span><span>Câu ${A.index + 1} / ${A.questions.length} · Chuỗi đúng: 🔥 ${state.quizStats.streak}</span></div>
      <div class="vocab-card" style="padding:20px;margin-bottom:14px"><div style="white-space:pre-line;font-size:1.05rem;font-weight:600">${q.prompt}</div>${q.audioText ? `<div style="margin-top:8px"><button class="icon-btn" onclick="speakJapanese('${esc(q.audioText)}')">🔊 Nghe lại</button></div>` : ''}</div>
      <div id="quiz-interaction-area"></div><div id="quiz-feedback-area" style="margin-top:12px"></div></div>`;
    const a = $('quiz-interaction-area');
    if (q.type === 'input') {
      a.innerHTML = `<input id="quiz-input" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Gõ romaji…" onkeydown="if(event.key==='Enter')submitInput()" style="width:100%;padding:12px 14px;border-radius:12px;border:1.5px solid var(--card-border);background:var(--card-bg-elevated);font-size:16px;margin-bottom:10px">
        <div style="display:flex;gap:8px"><button class="btn-primary" onclick="submitInput()">Kiểm tra</button><button class="btn-secondary" onclick="submitInput(true)">Không biết</button></div>`;
      if (!A.answered) setTimeout(() => { const i = $('quiz-input'); if (i) i.focus(); }, 50);
    } else {
      const off = (vi, extra) => (q.done.includes(vi) || A.answered ? 'disabled' : '') + ' ' + (extra || '');
      const L = q.pairs.map((p, i) => `<button class="quiz-option jp-text ${q.done.includes(p.vi) ? 'correct' : ''}" ${off(p.vi)} style="${q.selL === i ? 'border-color:var(--torii-red);' : ''}" onclick="matchPick(0,${i})"><span>${p.jp}</span></button>`).join('');
      const R = q.right.map((vi, i) => `<button class="quiz-option ${q.done.includes(vi) ? 'correct' : ''}" ${off(vi)} onclick="matchPick(1,${i})"><span>${vi}</span></button>`).join('');
      a.innerHTML = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><div>${L}</div><div>${R}</div></div>`;
    }
  };

  window.submitInput = function (skip) {
    const A = activeQuiz, q = A.questions[A.index];
    if (A.answered) return;
    const i = $('quiz-input'), val = i ? i.value : '';
    if (!skip && !val.trim()) return;
    if (i) i.disabled = true;
    finalizeQuestion(!skip && norm(val) === norm(q.answer), q);
  };

  window.matchPick = function (side, i) {
    const A = activeQuiz, q = A.questions[A.index];
    if (A.answered) return;
    if (side === 0) { q.selL = i; renderLessonView(); return; }
    if (q.selL == null) return;
    const p = q.pairs[q.selL];
    if (q.right[i] === p.vi) q.done.push(p.vi); else q.mistakes++;
    q.selL = null;
    renderLessonView();
    if (q.done.length === q.pairs.length) finalizeQuestion(q.mistakes === 0, q);
  };

  /* ---------- 5. HỌC TỪ MỚI + ÔN TỪ VỰNG (nút trong tab Từ vựng) ---------- */
  window.learnNext = function () { activeQuiz.introIdx++; renderLessonView(); };

  window.startLearn = function (n) {
    const l = LESSONS.find(x => x.n === n);
    if (!l) return;
    let ws = l.vocab.filter(v => !state.masteredVocab[getVocabKey(n, v.jp)]);
    if (ws.length < 5) ws = l.vocab;
    ws = ws.slice(0, 5).map(v => ({ ...v, lessonN: n, key: getVocabKey(n, v.jp) }));
    const { vocabPool } = getPoolUpToLesson(n, true);
    const qs = [];
    ws.forEach(w => { qs.push(vQ(w, vocabPool, 'jp2vi')); qs.push(vQ(w, vocabPool, okTyp(w) ? 'typeRom' : 'vi2jp')); });
    activeQuiz = { questions: sh(qs), index: 0, score: 0, selectedTokens: [], answered: false, title: `Học từ mới · Bài ${n}`, mode: 'learn', lessonN: n, intro: ws, introIdx: 0 };
    state.currentLessonTab = 'practice'; saveState(); renderLessonView();
  };

  window.startReview = function (n) {
    const { vocabPool } = getPoolUpToLesson(n, true);
    activeQuiz = { questions: vocabQs(vocabPool, 10), index: 0, score: 0, selectedTokens: [], answered: false, title: `Ôn từ vựng Bài ${n}`, mode: 'practice', lessonN: n };
    state.currentLessonTab = 'practice'; saveState(); renderLessonView();
  };

  const _rlp = renderLessonPractice;
  renderLessonPractice = function (c, l) {
    if (activeQuiz.mode === 'learn' && activeQuiz.lessonN === l.n && activeQuiz.questions.length) return renderQuizRunner(c, l.n, false);
    _rlp(c, l);
  };

  const _rvc = renderLessonVocab;
  renderLessonVocab = function (c, l) {
    _rvc(c, l);
    c.insertAdjacentHTML('afterbegin', `<div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px"><button class="btn-primary" onclick="startLearn(${l.n})">🌱 Học 5 từ mới</button><button class="btn-secondary" onclick="startReview(${l.n})">🔁 Ôn từ vựng (nhiều dạng câu hỏi)</button></div>`);
  };

  /* ---------- 6. ÔN TẬP BẢNG CHỮ CÁI: 5 DẠNG CÂU HỎI + TỰ QUA CÂU ---------- */
  let kqType = 'mix';
  window.setKqType = function (t) { kqType = t; startKanaQuiz(); };

  startKanaQuiz = function () {
    const pool = [...KANA_DATA.basic, ...KANA_DATA.dakuten, ...KANA_DATA.yoon].filter(x => x[0]);
    const t = kqType === 'mix' ? pick(['read', 'pick', 'listen', 'type', 'convert']) : kqType;
    const tg = pick(pool);
    const useK = kanaQuizMode === 'katakana' || (kanaQuizMode === 'both' && Math.random() > 0.5);
    const ch = useK ? tg[1] : tg[0], other = useK ? tg[0] : tg[1];
    const seen = new Set();
    const d = sh(pool.filter(x => x[2] !== tg[2])).filter(x => !seen.has(x[2]) && seen.add(x[2])).slice(0, 3);
    const cur = { t, char: ch, rom: tg[2], sound: ch, answered: false, tip: KANA_DATA.confusableTips[ch] || '' };
    if (t === 'read') { cur.prompt = 'Chữ này đọc là gì?'; cur.options = sh([tg[2], ...d.map(x => x[2])]); cur.answer = tg[2]; }
    else if (t === 'pick') { cur.prompt = `Chọn chữ ${useK ? 'Katakana' : 'Hiragana'} đọc là:`; cur.options = sh([ch, ...d.map(x => useK ? x[1] : x[0])]); cur.answer = ch; }
    else if (t === 'listen') { cur.prompt = 'Nghe và chọn chữ đúng:'; cur.options = sh([ch, ...d.map(x => useK ? x[1] : x[0])]); cur.answer = ch; }
    else if (t === 'type') { cur.prompt = 'Gõ romaji của chữ này:'; cur.answer = tg[2]; }
    else { cur.prompt = `Chọn chữ ${useK ? 'Hiragana' : 'Katakana'} tương ứng:`; cur.options = sh([other, ...d.map(x => useK ? x[0] : x[1])]); cur.answer = other; }
    kanaQuizCurrent = cur;
    renderKanaView();
  };

  renderKanaQuizUI = function (c) {
    if (!kanaQuizCurrent || !kanaQuizCurrent.t) { startKanaQuiz(); return; }
    const k = kanaQuizCurrent;
    const mb = (m, l) => `<button class="btn-secondary" style="${kanaQuizMode === m ? 'background:var(--indigo-primary);color:#fff;' : ''}" onclick="kanaQuizMode='${m}';startKanaQuiz()">${l}</button>`;
    const tb = (t, l) => `<button class="sub-tab ${kqType === t ? 'active' : ''}" onclick="setKqType('${t}')">${l}</button>`;
    const big = k.t === 'listen' ? '🔊' : k.t === 'pick' ? k.rom : k.char;
    const body = k.t === 'type'
      ? `<div style="display:flex;gap:8px"><input id="kana-input" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Gõ romaji…" onkeydown="if(event.key==='Enter')checkKanaAnswer(null,this.value)" style="flex:1;padding:12px 14px;border-radius:12px;border:1.5px solid var(--card-border);background:var(--card-bg-elevated);font-size:16px"><button class="btn-primary" onclick="checkKanaAnswer(null,document.getElementById('kana-input').value)">Kiểm tra</button></div>`
      : `<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${k.options.map(o => `<button class="quiz-option jp-text" style="justify-content:center;font-weight:700" onclick="checkKanaAnswer(this,'${o}')">${o}</button>`).join('')}</div>`;
    c.innerHTML = `<div style="max-width:480px;margin:0 auto;text-align:center">
      <div style="display:flex;justify-content:center;gap:8px;margin-bottom:10px">${mb('hiragana', 'Hiragana')}${mb('katakana', 'Katakana')}${mb('both', 'Cả hai')}</div>
      <div class="sub-tabs" style="justify-content:center">${tb('mix', '🎲 Hỗn hợp')}${tb('read', 'Đọc chữ')}${tb('pick', 'Chọn chữ')}${tb('listen', 'Nghe')}${tb('type', 'Gõ romaji')}${tb('convert', 'Hira↔Kata')}</div>
      <div class="vocab-card" style="padding:26px;margin-bottom:16px"><span style="font-size:.85rem;color:var(--text-muted)">${k.prompt}</span>
        <div class="jp-text" style="font-size:${k.t === 'pick' ? '3rem' : '4rem'};font-weight:700;margin:8px 0">${big}</div>
        <button class="icon-btn" onclick="speakJapanese('${k.sound}')">🔊 Nghe âm thanh</button></div>
      ${body}<div id="kana-feedback" style="margin-top:14px;text-align:left"></div></div>`;
    if (k.t === 'listen' && !k.played) { k.played = true; setTimeout(() => speakJapanese(k.sound), 250); }
    if (k.t === 'type') setTimeout(() => { const i = $('kana-input'); if (i) i.focus(); }, 50);
  };

  checkKanaAnswer = function (btn, chosen) {
    const k = kanaQuizCurrent;
    if (k.answered) return;
    let ok;
    if (k.t === 'type') {
      const s = String(chosen || '').trim().toLowerCase();
      if (!s) return;
      ok = s === k.rom || s === ALT[k.rom];
    } else ok = chosen === k.answer;
    k.answered = true;
    speakJapanese(k.sound);
    recordQuizResult(ok);
    document.querySelectorAll('#kana-stage .quiz-option').forEach(b => {
      b.disabled = true;
      if (b.textContent === k.answer) b.classList.add('correct'); else if (b === btn && !ok) b.classList.add('wrong');
    });
    const inp = $('kana-input'); if (inp) inp.disabled = true;
    $('kana-feedback').innerHTML = `<div style="padding:12px;border-radius:12px;background:${ok ? 'var(--success-bg)' : 'var(--error-bg)'}">
      <strong>${ok ? '✓ Chính xác!' : `✗ Chưa đúng. Đáp án là "${k.answer}".`}</strong>
      ${!ok && k.tip ? `<p style="font-size:.88rem;margin-top:4px">💡 Mẹo nhớ: ${k.tip}</p>` : ''}
      <div style="margin-top:10px">${ok ? '<span style="font-size:.85rem;color:var(--text-muted)">⏩ Tự động sang câu tiếp theo… </span>' : ''}<button class="btn-primary" onclick="startKanaQuiz()">Câu tiếp theo →</button></div></div>`;
    if (ok) setTimeout(() => { if (kanaQuizCurrent === k && state.currentView === 'kana' && kanaTab === 'quiz') startKanaQuiz(); }, AUTO_MS);
  };

  /* Áp dụng ngay (danh sách bài đã render trước khi patch chạy) */
  if (document.readyState !== 'loading') { renderNavigation(); renderMain(); }
})();
