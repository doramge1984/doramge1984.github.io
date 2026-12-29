/* 학생 휴대폰 화면 */
const GIFT_FROM = Date.parse('2026-12-30T12:10:00+09:00');
function mountStudent(root, bus, base = '') {
  const L = SG.letters;
  let sec = 1, openAt = 0, round = null, cur = null, state = 'wait', result = null, shown = '', err = 0;
  let dev = SG.get('dev', null); if (!dev) { dev = Math.random().toString(36).slice(2, 10); SG.set('dev', dev); }
  if (bus.demo) dev = 'me';
  let nick = bus.demo ? '예시학생' : SG.get('nick', ''), nickR = bus.demo ? '' : SG.get('nickR', '');
  const when = r => +String(r || '').slice(1) || 0;
  const mine = bus.demo ? {} : SG.get('mine', {});
  const key = () => round + '_' + cur;
  root.classList.add('stu');
  root.innerHTML = `<header><p>세경고 3D건축인테리어과 AI 리터러시 특강</p><h1>AI가 도면을 그리는데,<br>나는 왜 건축을 배우지?</h1></header><main></main><footer>12월 30일(수) 11:00 · FlowDX 이애진</footer>`;
  const m = root.querySelector('main');

  function draw(force) {
    if (state === 'open' && SG.q[cur] && SG.q[cur].type === 'cho' && choUp && choK === key() && m.querySelector('.cho.open') && !force) return choUp();
    const k = [nick, round, cur + '-' + sec, state, JSON.stringify(result), JSON.stringify(mine[key()]), err > 2].join('|');
    if (k === shown && !force) return;
    // 글을 쓰는 중이면 화면을 바꾸지 않습니다.
    if (!force && k !== shown && m.querySelector('input:focus') && state === 'open' && shown.split('|').slice(1, 4).join() === k.split('|').slice(1, 4).join()) return;
    shown = k;
    root.classList.toggle('play', !!(nick && SG.q[cur] && state !== 'wait'));
    // 선물 페이지는 한 번 받으면 강의가 끝난 뒤에도 같은 주소에서 다시 볼 수 있습니다.
    if (cur === 17 && state !== 'wait') { if (!bus.demo) SG.set('gift', 1); return giftS(); }
    // 특강이 끝난 뒤(12월 30일 12시 10분부터)에는 누가 들어와도 선물 페이지가 바로 열립니다. 닉네임도 묻지 않습니다.
    if (!bus.demo && ((!round && SG.get('gift', 0)) || (state === 'wait' && Date.now() > GIFT_FROM))) return giftS();
    if (!nick) return join();
    const Q = SG.q[cur];
    if (!Q || state === 'wait') return void (m.innerHTML = `<section class="wait"><div class="plan"><i></i><i></i><i></i></div><h2>${SG.esc(nick)}님, 반가워요</h2><p>${err > 2 ? '연결이 잠깐 끊겼어요. 다시 찾고 있어요.' : '지금은 앞 화면을 봐 주세요. 문제가 나오면 여기도 바로 바뀌어요.'}</p></section>`);
    const a = mine[key()], open = state === 'open';
    if (Q.type === 'luck') { const w = !open && result && result.w; return void (m.innerHTML = `<section class="q"><p class="st">추첨</p>${w ? `<p class="luck">당첨!<small>${SG.esc(nick)}님, 이 화면을 보여 주세요</small></p>` : `<h2>${open ? '나무 전구에 내 이름이 걸렸어요' : '이번에는 다른 친구가 됐어요'}</h2><p>${open ? '불빛이 어디서 멈출까요? 앞 화면을 봐 주세요.' : '한 번 더 뽑을 수도 있어요. 앞 화면을 봐 주세요.'}</p>`}</section>`); }
    if (Q.type === 'make') return make(Q, a);
    if (Q.type === 'plan') return planS(Q);
    if (Q.type === 'cho') return choS(Q, a, open);
    if (Q.type === 'tap') return tapS(Q, a, open);
    if (Q.type === 'career') return careerS(Q);
    let h = `<section class="q ${open ? 'open' : 'closed'}"><p class="st">${open ? (a != null ? '보냈어요. 마감 전까지 바꿀 수 있어요' : Q.type === 'text' ? '지금 적어 주세요' : '지금 골라 주세요') : '마감했어요'}</p><h2>${Q.title}</h2>`;
    if (!open && result && result.w) h += `<p class="luck">당첨!<small>${SG.esc(nick)}님, 이 화면을 보여 주세요</small></p>`;
    if (!open && result && result.a != null) h += `<p class="res ${a === result.a ? 'ok' : 'no'}">${a == null ? '이번 문제는 못 골랐네요' : a === result.a ? '맞혔어요!' : '속았어요!'}${result.t ? `<small>${SG.esc(result.t)}</small>` : ''}</p>`;
    if (Q.type === 'photo') h += `<div class="ph">` + Q.img.map((n, i) => `<button data-i="${i}" ${open ? '' : 'disabled'} class="${a === i ? 'on' : ''} ${mark(i)}" aria-pressed="${a === i}"><img src="${base}img/s/${n}.jpg" alt="보기 ${L[i]}"><b>${L[i]}</b>${result && result.a != null ? `<span>${i === result.a ? '진짜' : 'AI'}</span>` : ''}</button>`).join('') + `</div>`;
    else {
      if (Q.img) h += `<img class="big" src="${base}img/s/${Q.img[0]}.jpg" alt="${Q.alt || '바닷가 언덕 위 도서관'}">`;
      if (Q.o) h += `<div class="op">` + Q.o.map((t, i) => `<button data-i="${i}" ${open ? '' : 'disabled'} class="${a === i ? 'on' : ''} ${mark(i)}" aria-pressed="${a === i}">${t}</button>`).join('') + `</div>`;
      if (Q.type === 'text') h += open ? `<form><input id="sgText" maxlength="${Q.max}" placeholder="${Q.hint}" value="${a ? SG.esc(a) : ''}" autocomplete="off" aria-label="답"><button>${a ? '바꿔 보내기' : '보내기'}</button></form><p class="sm">${Q.note}</p>` : `<p class="big-a">${a ? SG.esc(a) : '다음 문제를 기다려 주세요'}</p>`;
    }
    if (Q.anon) h += '<p class="sm">' + (Q.type === 'text' ? '앞 화면에 이름 없이 글만 보여요.' : '이 답은 이름 없이 숫자만 보여요.') + '</p>';
    h += `<p class="e" role="status"></p></section>`;
    m.innerHTML = h;
    if (!open && root.parentElement) (bus.demo ? root.parentElement : window).scrollTo(0, 0);
    if (open) {
      m.querySelectorAll('button[data-i]').forEach(b => b.onclick = () => send(+b.dataset.i, b));
      const f = m.querySelector('form'); if (f) f.onsubmit = e => { e.preventDefault(); const v = f.querySelector('input').value.trim(); if (v) { f.querySelector('input').blur(); send(v.slice(0, Q.max), f.querySelector('button')); } };
    }
  }
  // 들어오면 출석을 한 번 남깁니다. 문제를 하나도 안 풀어도 추첨에 들어갑니다.
  let inR = '';
  function here() { if (!nick || !round || inR === round || nickR !== round) return; const r = inR = round; bus.send('sg_ans', { r, q: 0, d: dev, n: nick, a: 'in' }).catch(() => { if (inR === r) inR = ''; }); }
  const mark = i => result && result.a != null ? (i === result.a ? 'right' : 'wrong') : '';
  function join() {
    m.innerHTML = `<section class="join"><h2>닉네임을 적고 들어오세요</h2><p>앞 화면에 내 답과 함께 보여요. 이름 대신 별명도 좋아요.</p><form><input id="sgNick" maxlength="10" placeholder="예: 바닥난방" autocomplete="off" aria-label="닉네임"><button>입장하기</button></form></section>`;
    m.querySelector('form').onsubmit = e => { e.preventDefault(); const v = m.querySelector('input').value.trim(); if (!v) return m.querySelector('input').focus(); nick = v; nickR = round || ''; if (!bus.demo) { SG.set('nick', nick); SG.set('nickR', nickR); } draw(true); };
  }
  function giftS() {
    const Q = SG.q[17]; root.classList.add('play');
    m.innerHTML = `<section class="gift"><p class="st">오늘의 선물</p><h2>${Q.title}</h2><p>집에서 이어서 해 보세요. 궁금한 것을 눌러 보세요.</p><button class="keep9">이 페이지, 나에게 보내 두기</button>
      <h3>제미나이에게 물어보기</h3><details><summary>AI에게 진로 인터뷰 받기</summary><pre>${SG.q[18].p}</pre><button data-c>문장 복사하기</button></details><details><summary>취업할까, 더 배울까? 세 사람의 토론 (ToT)</summary><dl><dt>학년과 고민을 내 이야기로 바꿔서</dt></dl><pre>${SG.q[18].t}</pre><button data-c>문장 복사하기</button></details><details><summary>부모님이 내 진로를 반대할 때 (ToT)</summary><dl><dt>괄호 안을 내 이야기로 바꿔서</dt></dl><pre>${SG.q[18].f}</pre><button data-c>문장 복사하기</button><dl><dt>알아 두기</dt><dd>AI가 말한 부모님 마음은 짐작이에요. 진짜 마음은 직접 여쭤보세요.</dd></dl></details><details><summary>의견이 팽팽할 때, 토론시키기 (ToT)</summary><dl><dt>상황과 사람만 바꿔서 써 보세요</dt></dl><pre>${SG.q[18].b}</pre><button data-c>문장 복사하기</button></details><details><summary>가고 싶은 곳에서 거꾸로 계획하기</summary>${back(SG.q[18])}</details><details><summary>내 도면으로 연습하기</summary><dl><dt>내가 그린 도면 사진을 넣고</dt></dl><pre>${SG.q[18].d}</pre><button data-c>문장 복사하기</button></details>${gem}
      <h3>자소서와 면접 준비</h3>${Q.jobs.map(w => `<details><summary>${w.t}</summary><dl><dt>이렇게 물어보세요</dt></dl><pre>${w.p}</pre><button data-c>문장 복사하기</button><dl><dt>알아 두기</dt><dd>${w.k}</dd></dl></details>`).join('')}
      <h3>선배들이 간 길</h3>
      ${Q.ways.map((w, i) => `<details><summary><b>${i + 1}</b>${w.t}</summary><dl><dt>선배들이 간 곳</dt><dd>${w.w}</dd><dt>알아 두기</dt><dd>${w.k}</dd><dt>제미나이 노트북에 넣을 자료</dt><dd>${w.f}</dd><dt>이렇게 물어보세요</dt></dl><pre>${w.p}</pre><button data-c="${i}">문장 복사하기</button></details>`).join('')}
      <h3>제미나이 노트북 쓰는 법</h3><ol><li>아래 버튼으로 열고, 새 노트북 만들기</li><li>자료(PDF, 사진, 링크) 넣기</li><li>복사한 문장 붙여 넣기</li></ol><a class="go" href="https://notebook.google.com" target="_blank" rel="noopener">제미나이 노트북 열기</a>
      <p class="chk">AI도 틀려요. 날짜, 인원, 자격은 <b>꼭 원래 공고에서 확인</b>하세요. 찾아내는 건 여러분 몫이에요.</p>
      <p class="sm">나중에 같은 주소로 들어와도 볼 수 있어요. 계정에 따라 나이 인증이나 학교의 허용이 필요해요. 선배들이 간 곳은 세경고 3D건축인테리어과 진로로드맵에서 가져왔어요.</p></section>`;
    m.querySelector('.keep9').onclick = async ev => {
      const b = ev.currentTarget;
      try { if (navigator.share) return await navigator.share({ title: '오늘의 선물, 내 진로에 써먹는 AI', url: SG.site }); await navigator.clipboard.writeText(SG.site); b.textContent = '주소를 복사했어요. 카톡 나에게 보내기에 붙여 넣으세요'; }
      catch (x) { if (x.name !== 'AbortError') b.textContent = '주소: ' + SG.site.replace('https://', ''); }
    };
    copies(); goal();
  }
  // 복사 버튼: 바로 위 문장을 복사합니다.
  function copies() {
    m.querySelectorAll('[data-c]').forEach(b => b.onclick = async () => {
      const pre = b.previousElementSibling;
      try { await navigator.clipboard.writeText(pre.textContent); b.textContent = '복사했어요'; }
      catch (x) { const r = document.createRange(); r.selectNodeContents(pre); const g = getSelection(); g.removeAllRanges(); g.addRange(r); b.textContent = '문장을 길게 눌러 복사해 주세요'; }
      setTimeout(() => { b.textContent = '문장 복사하기'; }, 2500);
    });
  }
  const gem = '<a class="go" href="https://gemini.google.com/app" target="_blank" rel="noopener">제미나이 열기</a>';
  const back = Q => `<label>가고 싶은 곳<input class="goalI" maxlength="24" placeholder="예: 구청 건축직 공무원"></label><pre class="goalP">${SG.esc(Q.r(''))}</pre><button data-c>문장 복사하기</button>`;
  function goal() { const i = m.querySelector('.goalI'); if (!i) return; const p = m.querySelector('.goalP'), up = () => { p.textContent = SG.q[18].r(i.value.trim()); }; i.value = bus.demo ? '' : SG.get('goal', ''); i.oninput = () => { up(); if (!bus.demo) SG.set('goal', i.value.trim()); }; up(); }
  // 진로 인터뷰 실습
  function careerS(Q) {
    const P = [
      ['AI에게 진로 인터뷰 받기', '붙여 넣고 보내면 AI가 하나씩 물어봐요. "몰라요"라고 해도 괜찮아요.', Q.p],
      ['취업할까, 더 배울까? 세 사람의 토론 (ToT)', '학년과 고민을 내 이야기로 바꿔서 보내 보세요.', Q.t],
      ['부모님과 의견이 다를 때 (ToT)', '괄호 안을 내 이야기로 바꿔 보세요. AI가 말한 부모님 마음은 짐작이에요. 진짜 마음은 직접 여쭤보세요.', Q.f]];
    const box = ([t, d, p]) => `<p>${d}</p><pre>${p}</pre><button data-c>문장 복사하기</button>`, now = P[sec - 1] || P[0];
    m.innerHTML = `<section class="gift now9"><p class="st">지금 화면의 문장</p><h2>${now[0]}</h2>${box(now)}${gem}
      <p class="chk">이름, 연락처, 성적, 자세한 집안 사정은 <b>쓰지 마세요.</b> AI의 추천은 참고만 하고, 정하는 건 내가 해요.</p>
      <h3>다른 문장도 있어요</h3>${P.filter(x => x !== now).map(x => `<details><summary>${x[0]}</summary>${box(x)}</details>`).join('')}<details><summary>가고 싶은 곳에서 거꾸로 계획하기</summary><p>가고 싶은 곳이 생기면 같은 대화에 이어서 물어보세요.</p>${back(Q)}<p class="sm">AI가 말한 날짜와 자격은 틀릴 수 있어요. 꼭 원래 공고에서 확인하세요.</p></details></section>`;
    if (root.parentElement) (bus.demo ? root.parentElement : window).scrollTo(0, 0);
    copies(); goal();
  }
  // 초성퀴즈: 네모 네 칸에 한 글자씩. 모두에게 거의 동시에 열리도록 문제가 나온 시각에서 4초 뒤에 칸이 열립니다.
  let choK = '', choV = '', choUp = null, choT = 0;
  function choS(Q, a, open) {
    clearTimeout(choT); if (choK !== key()) { choK = key(); choV = ''; } choUp = null;
    const wait = open && a == null ? Math.min(4000, openAt - Date.now()) : 0;
    if (wait > 60) {
      m.innerHTML = `<section class="cho"><p class="st">선물 퀴즈</p><h2>제일 먼저 맞히면 선물!</h2><p class="rdy">${Math.ceil(wait / 1000)}</p><p>곧 시작해요. 네 글자를 적을 준비를 하세요.</p></section>`;
      choT = setTimeout(() => draw(true), wait % 1000 || 1000); return;
    }
    if (!open) return void (m.innerHTML = `<section class="cho"><p class="st">마감했어요</p><h2>${Q.title}</h2><div class="bx4">${[...String(a || '').padEnd(Q.n)].slice(0, Q.n).map(c => `<b>${SG.esc(c)}</b>`).join('')}</div><p>${a == null ? '이번에는 못 보냈네요.' : '내가 보낸 답이에요.'} 정답과 1등은 앞 화면에 나와요.</p></section>`);
    m.innerHTML = `<section class="cho open"><p class="st">${a != null ? '보냈어요. 바꿔서 다시 보낼 수 있어요' : '지금! 제일 먼저 맞히면 선물'}</p><h2>${Q.title}</h2><p class="hn"></p><form><label class="bx4">${'<b></b>'.repeat(Q.n)}<input id="sgCho" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="send" aria-label="네 글자 답"></label><button>보내기</button></form><p class="e" role="status"></p></section>`;
    const f = m.querySelector('form'), inp = m.querySelector('input'), B = [...m.querySelectorAll('.bx4 b')], v = () => [...inp.value.replace(/\s/g, '')].slice(0, Q.n);
    const up = () => { const c = v(); choV = inp.value; B.forEach((b, k) => { b.textContent = c[k] || ''; b.className = (c[k] ? '' : 'h ') + (k === Math.min(c.length, Q.n - 1) ? 'cur' : ''); }); m.querySelector('.hn').textContent = '네모를 누르고 네 글자를 적으세요.'; };
    inp.value = choV; inp.oninput = up; choUp = up; up();
    f.onsubmit = e => { e.preventDefault(); const c = v().join(''); if ([...c].length < Q.n) { m.querySelector('.e').textContent = '네 글자를 다 적어 주세요.'; return inp.focus(); } inp.blur(); send(c, f.querySelector('button')); };
  }
  // 틀린 곳 찾기: AI가 만든 집 그림에서 도면과 다른 곳을 누릅니다.
  let tapK = '', tapP = [], tapZ = false;
  function tapS(Q, a, open) {
    if (tapK !== key()) { tapK = key(); tapP = (a || []).slice(); tapZ = false; }
    m.innerHTML = `<section class="tap ${open ? 'open' : 'closed'}"><p class="st">${!open ? '마감했어요' : a ? '보냈어요. 마감 전까지 바꿀 수 있어요' : '지금 찾아 주세요'}</p><h2>${Q.title}</h2><p>${open ? `도면을 보고, <b>AI가 만든 집에서 다른 곳</b>을 누르세요. ${Q.max}곳까지 돼요.` : '앞 화면에서 같이 확인해요.'}</p>
      <div class="cap"><b>우리가 준 도면</b><button class="zm" type="button"></button></div><div class="bx"><div><img src="${base}img/plan.jpg" alt="우리가 준 평면도"></div></div>
      <div class="cap"><b>AI가 만든 집</b><span>${open ? '여기를 누르세요' : ''}</span></div><div class="bx hs"><div><img src="${base}img/apt3d.jpg" alt="AI가 만든 3D 집"></div></div>
      ${open ? '<button class="snd" type="button"></button>' : ''}<p class="e" role="status"></p></section>`;
    const bx = [...m.querySelectorAll('.bx')], hs = bx[1].firstElementChild, z = m.querySelector('.zm'), snd = m.querySelector('.snd');
    const pins = () => {
      hs.querySelectorAll('i').forEach(x => x.remove());
      tapP.forEach((p, k) => { const x = document.createElement('i'); x.textContent = k + 1; x.style.left = p[0] + '%'; x.style.top = p[1] + '%'; hs.append(x); });
      if (snd) { snd.disabled = !tapP.length; snd.textContent = tapP.length ? `${tapP.length}곳 보내기` : '다른 곳을 눌러 보세요'; }
    };
    const zoom = () => { bx.forEach(b => b.classList.toggle('z', tapZ)); z.textContent = tapZ ? '작게 보기' : '크게 보기'; };
    // 크게 봤을 때 한쪽을 밀면 다른 쪽도 같은 자리로 따라옵니다.
    let lead = null, off = 0;
    bx.forEach((b, k) => b.addEventListener('scroll', () => { const o = bx[1 - k]; if (lead && lead !== b) return; lead = b; clearTimeout(off); off = setTimeout(() => { lead = null; }, 120); o.scrollLeft = b.scrollLeft; o.scrollTop = b.scrollTop / Math.max(1, b.scrollHeight - b.clientHeight) * (o.scrollHeight - o.clientHeight); }, { passive: true }));
    z.onclick = () => { tapZ = !tapZ; zoom(); };
    if (open) {
      hs.onclick = ev => {
        const c = hs.getBoundingClientRect(), x = (ev.clientX - c.left) / c.width * 100, y = (ev.clientY - c.top) / c.height * 100, e = m.querySelector('.e');
        const near = tapP.findIndex(p => Math.hypot((p[0] - x) / 100 * c.width, (p[1] - y) / 100 * c.height) < 22);
        e.textContent = '';
        if (near >= 0) tapP.splice(near, 1); else if (tapP.length >= Q.max) e.textContent = `${Q.max}곳을 다 골랐어요. 번호를 누르면 지워져요.`; else tapP.push([+x.toFixed(1), +y.toFixed(1)]);
        pins();
      };
      snd.onclick = () => { if (tapP.length) send(tapP.slice(), snd); };
    }
    pins(); zoom();
    // 마감 뒤 선생님이 순위를 보여 주면, 내 점수와 정답 자리가 나옵니다.
    if (!open && result && result.sp) {
      const hit = p => { let b = -1, m = 7; result.sp.forEach((d, k) => { const e = Math.hypot(p[0] - d[0], (p[1] - d[1]) * .69); if (e < m) { m = e; b = k; } }); return b; }, got = new Set((a || []).map(hit).filter(k => k >= 0));
      m.querySelector('h2').textContent = a ? `여섯 곳 중 ${got.size}곳을 찾았어요!` : '이번에는 못 보냈네요'; m.querySelector('.st').textContent = '내 점수';
      m.querySelector('.st').nextElementSibling.nextElementSibling.textContent = got.size > 3 ? '도면을 정말 잘 읽네요.' : got.size ? '잘 찾았어요. 못 찾은 곳도 살펴보세요.' : '아래 노란 동그라미가 정답이에요.';
      hs.querySelectorAll('i').forEach(x => x.remove());
      result.sp.forEach((d, k) => { const x = document.createElement('i'); x.className = got.has(k) ? 'ok' : 'ans'; x.textContent = got.has(k) ? '✓' : ''; x.style.left = d[0] + '%'; x.style.top = d[1] + '%'; hs.append(x); });
    }
  }
  // 도면 실습: 도면 저장 → 문장 복사 → 제미나이
  function planS(Q) {
    m.innerHTML = `<section class="mk pl"><h2>${Q.title}</h2><p>2~3명이 휴대폰 한 대로 같이 해요.</p>
      <img src="${base}img/plan_full.png" alt="방 세 개짜리 아파트 평면도"><div class="two"><button class="sv">도면 저장하기</button><button class="ci">도면 복사하기</button></div><p class="e" role="status"></p><p class="sm">둘 중 하나만 하면 돼요. 안 되면 화면을 캡처하세요.</p>
      <pre>${Q.ask}</pre><button class="cp">문장 복사하기</button><p class="e" role="status"></p><a class="go" href="https://gemini.google.com/app" target="_blank" rel="noopener">제미나이 열기</a>
      <ol><li><b>저장했으면</b> 입력창의 ＋를 눌러 도면 사진 올리기<br><b>복사했으면</b> 입력창을 길게 눌러 붙여넣기</li><li>여기로 돌아와 <b>문장을 복사</b>해서 붙여 넣고 보내기</li><li>기다리는 동안 도면을 잘 봐 두세요</li></ol><p class="sm">복사는 한 번에 하나만 돼요. 도면을 먼저 붙여 넣은 다음, 문장을 복사하세요.</p></section>`;
    const [e1, e] = m.querySelectorAll('.e'), src = base + 'img/plan_full.png', ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1);
    // 버튼을 누르는 순간 바로 쓰도록 도면을 미리 받아 둡니다.
    let png = fetch(src).then(x => x.ok ? x.blob() : Promise.reject()).then(x => new Blob([x], { type: 'image/png' })); png.catch(() => {});
    m.querySelector('.sv').onclick = async () => {
      // 아이폰은 공유 창의 '이미지 저장', 안드로이드와 컴퓨터는 바로 내려받기
      if (ios) try {
        const f = new File([await png], '평면도.png', { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [f] })) { e1.textContent = "'이미지 저장'을 눌러 주세요."; return void await navigator.share({ files: [f] }); }
      } catch (x) { if (x && x.name === 'AbortError') return; }
      const l = document.createElement('a'); l.href = src; l.download = '평면도.png'; document.body.append(l); l.click(); l.remove(); e1.textContent = '저장을 시작했어요. 갤러리나 다운로드 폴더에 있어요. 안 보이면 도면을 길게 눌러 저장하세요.';
    };
    m.querySelector('.ci').onclick = async () => {
      try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': png })]); e1.textContent = '도면을 복사했어요. 제미나이 입력창을 길게 눌러 붙여 넣으세요.'; }
      catch (x) { e1.textContent = '이 휴대폰에서는 복사가 안 돼요. 도면 저장하기를 눌러 주세요.'; }
    };
    m.querySelector('.cp').onclick = async () => {
      try { await navigator.clipboard.writeText(Q.ask); e.textContent = '복사했어요. 제미나이에 붙여 넣으세요.'; }
      catch (x) { const r = document.createRange(); r.selectNodeContents(m.querySelector('pre')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); e.textContent = '문장을 길게 눌러 복사해 주세요.'; }
    };
  }
  // 캔버스 실습: 빈칸 채우기 → 복사 → 제미나이 → 링크 올리기
  let v = bus.demo ? {} : SG.get('make', {});
  function make(Q, a) {
    if (!v.p && mine[round + '_5']) v.p = mine[round + '_5'];
    m.innerHTML = `<section class="mk"><h2>${Q.title}</h2><p>2~3명이 휴대폰 한 대로 같이 해요.</p>
      <label>아무도 안 가는 곳<input id="mkP" maxlength="20" placeholder="체육관 뒤 구석"></label>
      <label>이렇게 바꿀래요<input id="mkW" maxlength="24" placeholder="햇볕 드는 낮잠 자리"></label>
      <label>누가, 언제 써요?<input id="mkU" maxlength="24" placeholder="점심시간에 5명이"></label>
      <pre></pre><button class="cp">1. 복사하기</button><a class="go" href="https://gemini.google.com/app" target="_blank" rel="noopener">2. 제미나이 열기</a>
      <ol><li>입력창의 ＋를 누르고 <b>Canvas</b> 고르기</li><li>붙여 넣고 보내기</li><li>마음에 안 드는 곳 <b>하나만</b> 골라 고쳐 달라고 하기</li><li>공유를 눌러 링크 복사하기</li></ol>
      <label>3. 우리 작품 올리기<input id="mkL" inputmode="url" placeholder="복사한 링크를 붙여 넣기"></label><button class="up">${a ? '다시 올리기' : '올리기'}</button><p class="e" role="status">${a ? '올렸어요! 앞 화면을 보세요.' : ''}</p><p class="sm">이름이나 연락처는 넣지 마세요. 링크를 아는 사람은 누구나 볼 수 있어요.</p></section>`;
    const f = { p: m.querySelector('#mkP'), w: m.querySelector('#mkW'), u: m.querySelector('#mkU') }, pre = m.querySelector('pre'), e = m.querySelector('.e');
    const up = () => { for (const k in f) v[k] = f[k].value.trim(); pre.textContent = SG.prompt(v); if (!bus.demo) SG.set('make', v); };
    for (const k in f) { f[k].value = v[k] || ''; f[k].oninput = up; } up();
    m.querySelector('.cp').onclick = async ev => {
      const b = ev.currentTarget; let ok = false;
      try { await navigator.clipboard.writeText(pre.textContent); ok = true; } catch (x) { const t = document.createElement('textarea'); t.value = pre.textContent; document.body.append(t); t.select(); try { ok = document.execCommand('copy'); } catch (y) {} t.remove(); }
      b.textContent = ok ? '복사했어요' : '글을 길게 눌러 복사해 주세요'; setTimeout(() => { b.textContent = '1. 복사하기'; }, 2500);
    };
    m.querySelector('.up').onclick = ev => { const u = SG.link(m.querySelector('#mkL').value); if (!u) { e.textContent = '제미나이에서 공유로 복사한 링크를 붙여 넣어 주세요.'; return; } send(u, ev.currentTarget); };
  }
  async function send(a, btn) {
    const k = key(), q = cur; btn.classList.add('ing');
    try { await bus.send('sg_ans', { r: round, q, d: dev, n: nick, a }); mine[k] = a; if (!bus.demo) SG.set('mine', mine); draw(true); }
    catch (e) { btn.classList.remove('ing'); const p = m.querySelector('.e'); if (p) p.textContent = '전송이 안 됐어요. 한 번 더 눌러 주세요.'; }
  }
  let turn = 0;
  async function poll() {
    const my = ++turn;
    try {
      const c = (await bus.ctl())[0]; if (my !== turn) return; err = 0;
      const fresh = c && Date.now() - new Date(c.at) < 3 * 3600e3;
      round = fresh ? c.r : null; cur = fresh ? c.q : null; state = fresh && c.q ? c.s : 'wait';
      // 선생님이 새 강의를 시작하면 닉네임을 다시 받습니다.
      if (nick && round && round !== nickR) { if (nickR && when(round) > when(nickR)) nick = ''; if (!nickR || !nick) { nickR = round; if (!bus.demo) { SG.set('nick', nick); SG.set('nickR', nickR); } } }
      sec = (fresh && +c.sec) || 1; openAt = fresh && !c.h ? Date.parse(c.at) + 4000 : 0;
      result = state === 'closed' ? { sp: c.sp, a: c.a, t: c.t, w: c.w === dev || (c.ws || []).includes(dev) } : null;
    } catch (e) { err++; }
    draw(); here();
  }
  draw(true); poll();
  // 휴대폰을 다시 켜거나 다른 앱에서 돌아오면 바로 지금 화면을 받습니다.
  document.addEventListener('visibilitychange', () => { if (!document.hidden) poll(); }); addEventListener('pageshow', () => poll()); addEventListener('online', () => poll());
  (function loop() { setTimeout(async () => { if (!document.hidden) await poll(); loop(); }, bus.every + (bus.demo ? 0 : Math.random() * 600)); })();
}
