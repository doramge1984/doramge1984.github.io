/* 세경고 특강: 웹PPT와 학생 페이지가 함께 쓰는 문제와 연결 기능 */
const SG = {
  site: 'https://doramge1984.github.io/segyeong/',
  letters: ['A', 'B', 'C', 'D'],
  // 정답은 여기 적지 않습니다. 학생이 페이지 코드에서 볼 수 있기 때문입니다. 정답은 ppt/deck.js 에 있습니다.
  q: {
    1: { type: 'photo', title: '셋 중 진짜 있는 집은?', img: ['q1a', 'q1b', 'q1c'] },
    2: { type: 'photo', title: '셋 중 진짜 있는 회사 건물은?', img: ['q2a', 'q2b', 'q2c'] },
    3: { type: 'photo', title: '셋 중 진짜 있는 도시 건물은?', img: ['q3a', 'q3b', 'q3c'] },
    4: { type: 'one', title: '이 도서관은?', img: ['lib'], o: ['진짜 건물 사진', 'AI가 만든 이미지'] },
    5: { type: 'text', title: '우리 학교에서 아무도 안 가는 곳은?', hint: '예: 체육관 뒤 구석', max: 14, note: '사람 이름은 쓰지 말고 장소만 적어 주세요.' },
    6: { type: 'poll', anon: 1, title: 'AI가 도면을 그리는 시대, 지금 내 마음은?', o: ['기대된다', '불안하다', '별생각 없다', '잘 모르겠다'] },
    7: { type: 'poll', title: '이 도서관, 누구 거예요?', img: ['lib'], o: ['한 줄을 쓴 사람', 'AI', 'AI가 배운 건축가들', '누구 것도 아니다'] },
    8: { type: 'make', title: '아무도 안 가는 곳을 바꿔 보세요' },
    9: { type: 'poll', title: 'AI가 만든 이 집, 누구 거예요?', o: ['시킨 우리 것', 'AI 것', '아직 우리 것이 아니다'] },
    10: { type: 'poll', anon: 1, title: 'AI가 도면을 그리는 시대, 지금 내 마음은?', o: ['기대된다', '불안하다', '별생각 없다', '잘 모르겠다'] },
    12: { type: 'text', title: '이 건물을 진짜로 지어야 한다면, 뭐부터 물어볼래요?', img: ['q2b'], alt: 'AI가 만든 찻주전자 모양 건물', hint: '저 긴 주둥이는 뭐가 받치지?', max: 26, note: '궁금한 걸 한 줄로 적어 주세요. 엉뚱해도 좋아요.' },
    14: { type: 'plan', title: '도면을 주면, 그대로 지어 줄까?', ask: '이 평면도 그대로, 위에서 비스듬히 내려다본 3D 집 이미지로 만들어 줘. 지붕은 없애고 가구도 놓아 줘. 벽, 문, 창문 위치는 도면과 똑같이 해 줘.' },
    15: { type: 'poll', title: '도면과 몇 군데 달라요?', img: ['plan'], alt: '우리가 준 아파트 평면도', o: ['똑같아요', '1~2곳', '3~4곳', '5곳 넘게'] },
    18: { type: 'career', title: '나는 어느 길로 갈까?',
      p: '나는 건축을 배우는 고등학생이야. 내 진로를 바로 추천하지 말고, 나를 인터뷰하듯 한 번에 하나씩 질문 다섯 개를 해 줘. 내가 잘 모르겠다고 하면 더 쉽게 물어봐 줘. 다 듣고 나서 나에게 어울리는 길 두 가지와 그 이유를 말해 줘.',
      r: w => `나는 ${w || '(가고 싶은 곳)'}에 가고 싶어. 거기서 거꾸로 계산해서 올해, 이번 달, 이번 주에 할 일을 하나씩 알려 줘. 시험 날짜나 자격처럼 내가 직접 확인해야 할 것은 따로 표시해 줘.`,
      d: '내가 그린 도면이야. 고쳐 주지 말고, 선생님처럼 질문 세 개만 해 줘. 내가 답하면 그 답을 보고 다시 물어봐 줘.' },
    17: { type: 'gift', title: '내 진로에 써먹는 AI', jobs: [
      { t: '경험 한 줄에서 이야기 꺼내기', p: '내 경험을 정리하고 싶어. 써 주지 말고 나에게 먼저 물어봐 줘. 한 번에 하나씩, 네 가지를 물어봐 줘.\n1. 그때 무슨 일이 있었어? 뭘 해내고 싶었어?\n2. 그래서 너는 뭘 했어? 왜 그렇게 했어?\n3. 그래서 어떻게 됐어? 뭘 알게 됐어?\n4. 이 경험이 내가 지원하는 직무와 어떻게 이어질까?\n다 들으면 상황, 목표, 행동, 결과, 배운 점으로 나눠 표로 정리해 줘. 내가 말하지 않은 건 지어내지 마.\n지원하는 직무: (여기에 쓰기)\n내 경험 한 줄: (여기에 쓰기)', k: '실습, 알바, 축제, 모형 만들다 망한 일도 좋아요.' },
      { t: '회사 자소서, 거짓말 없이 쓰기', p: '위에서 정리한 내 경험으로 회사 자기소개서 문항에 답을 써 줘. 500자 안으로, 내가 한 행동과 이유를 중심으로 써 줘. 이 경험이 지원하는 직무와 어떻게 이어지는지도 써 줘. 내가 말하지 않은 경험, 숫자, 역할은 지어내지 마. 부족하면 [여기에 추가]로 남겨 줘.\n지원하는 직무: (여기에 쓰기)\n자기소개서 문항: (여기에 붙여 넣기)', k: '경험을 정리한 같은 대화에 이어서 붙여 넣으세요. 빈칸은 내가 채우고, 내 말투로 고치세요. AI를 써도 되는지 공고에서 먼저 확인하세요.' },
      { t: 'AI 면접 연습하기', p: '너는 (회사 이름)의 면접관이야. 내 자기소개서를 보고 질문을 하나씩 해 줘. 내가 답하면 꼬리 질문을 두 번 더 해 줘. 다 끝나면 내가 직접 한 행동이 드러났는지, 자기소개서와 맞는지 보고 고칠 점 세 가지만 알려 줘. 대답을 대신 써 주지는 마.\n내 자기소개서: (이름과 연락처는 빼고 붙여 넣기)', k: '대답하는 모습을 휴대폰으로 찍어 보세요. 1분 30초 안에 말하기, 카메라 렌즈 보기, 오래 멈추지 않기를 연습하면 좋아요. 진짜 면접에서는 AI의 도움을 받으면 안 돼요.' }], ways: [
      { t: '먼저 취업하고, 나중에 대학', w: '건축사사무소 설계팀 등', k: '3년 이상 일하면 재직자 전형으로 대학에 지원할 수 있어요. 학교 로드맵에는 홍익대, 건국대, 숭실대, 명지대, 동덕여대, 한성대, 광운대가 나와요.', f: '전산응용건축제도기능사 요약본이나 기출문제', p: '이 자료로 전산응용건축제도기능사 문제를 하나씩 내 줘. 틀리면 왜 틀렸는지 알려 주고, 마지막에 틀린 것만 다시 물어봐 줘.' },
      { t: '바로 대학', w: '한양대, 경희대, 단국대, 경기대 건축학과, 건국대 실내디자인학과 등', k: '건축사가 되고 싶다면, 인증받은 5년제 건축학과인지 꼭 확인하세요.', f: '가고 싶은 대학의 모집요강', p: '이 모집요강에서 특성화고 졸업(예정)자가 지원할 수 있는 전형만 찾아 줘. 모집 학과, 인원, 필요한 서류를 표로 정리하고, 몇 쪽에 있는지도 알려 줘.' },
      { t: '일과 공부를 같이, 조기취업형 계약학과', w: '한양대 에리카, 명지전문대', k: '일찍 취업해서 회사와 학교를 같이 다녀요. 어떤 회사에서 일하는지도 살펴보세요.', f: '조기취업형 계약학과 모집요강', p: '이 자료를 보고 입학부터 졸업까지 언제 무엇을 하는지 순서대로 정리해 줘. 언제부터 회사에서 일하는지, 내가 더 확인해야 할 것은 무엇인지도 알려 줘.' },
      { t: '건축을 아는 공무원', w: '파주·포천·연천교육지원청, 용산·종로·도봉구청, 화성·부천시청, 행정안전부', k: '기술계고 학생만 보는 시험이 따로 있어요. 뽑는 인원과 자격은 해마다 달라지니 새 공고를 확인하세요.', f: '건축계획, 건축구조 기출문제', p: '이 기출문제에서 자주 나오는 주제를 많이 나온 순서로 정리해 줘. 그리고 1위 주제부터 퀴즈를 하나씩 내 줘.' }] },
    16: { type: 'text', title: '“멋진 카페 그려 줘”를 정확하게 고쳐 보세요', hint: '10명이 앉는, 창이 큰 카페를…', max: 40, note: '무엇을, 누가, 어떻게 중에 하나만 더 넣어도 좋아요.' },
    19: { type: 'text', anon: 1, title: '우리 학교에서 “원래 그래” 하고 넘어간 불편한 것, 하나만!', hint: '복도가 너무 추워요', max: 22, note: '사람 말고, 건물이나 공간에서 찾아 주세요.' },
    13: { type: 'poll', title: '쓰레기 소각장을 지어 달래요. 이 일, 맡을래요?', o: ['맡을래요', '안 맡을래요'] },
    11: { type: 'text', title: '건축으로 풀어 보고 싶은 나의 질문은?', hint: '만약 ~라면?', max: 30, note: '“만약”으로 시작하면 쉬워요.' }
  },
  link: u => (String(u || '').match(/https:\/\/(share\.gemini\.google\/[\w-]+|gemini\.google\.com\/share\/[\w-]+|g\.co\/gemini\/share\/[\w-]+)/) || [''])[0],
  prompt: v => `우리 학교에서 아무도 안 가는 ${v.p || '(장소)'}을(를) ${v.w || '(바꾸고 싶은 공간)'}(으)로 바꾸는 웹앱을 만들어줘.
주로 ${v.u || '(누가, 언제)'} 쓰는 공간이야.
- 위에서 내려다본 평면도에서 가구를 손가락으로 끌어 옮길 수 있게 해줘.
- 시간을 바꾸는 막대를 넣어서 햇빛 방향과 그림자가 달라지게 해줘.
- 맨 위에 공간 이름과 '이렇게 바꾼 이유' 한 줄을 넣어줘.
- 휴대폰 세로 화면에 맞춰줘.`,
  esc: t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])),
  get(k, d) { try { const v = localStorage.getItem('sg-' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('sg-' + k, JSON.stringify(v)); } catch (e) {} }
};

/* 진행 신호(sg_ctl)와 답(sg_ans)을 주고받는 길. 학부모 교안과 같은 저장 공간을 씁니다. */
function sgLive() {
  const url = 'https://bklnkahbuglnrxpohgmm.supabase.co/rest/v1/comments';
  const h = { apikey: 'sb_publishable_iNyZyK0aRV0AeaFe6u2RFw_D2IiE-QP', 'Content-Type': 'application/json' };
  const rows = async q => {
    const r = await fetch(url + '?select=text,created_at&' + q, { headers: h, cache: 'no-store' });
    if (!r.ok) throw new Error(r.status);
    return (await r.json()).map(x => { try { return { ...JSON.parse(x.text), at: x.created_at }; } catch (e) { return null; } }).filter(Boolean);
  };
  return {
    every: 2500,
    async send(board, o) {
      const r = await fetch(url, { method: 'POST', headers: { ...h, Prefer: 'return=minimal' }, body: JSON.stringify({ board, text: JSON.stringify(o) }) });
      if (!r.ok) throw new Error(r.status);
    },
    ctl: () => rows('board=eq.sg_ctl&order=created_at.desc&limit=30'),
    ans: (r, q) => rows('board=eq.sg_ans&text=like.' + encodeURIComponent('{"r":"' + r + '","q":' + q + ',*') + '&order=created_at.asc&limit=1000')
  };
}

/* 미리보기: 인터넷 없이 한 화면 안에서만 주고받는 길 */
function sgDemo() {
  const ctl = [], ans = [];
  const now = () => new Date().toISOString();
  return {
    every: 400, demo: true,
    async send(b, o) { (b === 'sg_ctl' ? ctl : ans).push({ ...o, at: now() }); },
    ctl: async () => ctl.slice().reverse().slice(0, 30),
    ans: async (r, q) => ans.filter(x => x.r === r && x.q === q)
  };
}

/* 한 기기의 마지막 답만 셉니다. */
function sgLatest(list) { const m = new Map(); list.forEach(x => m.set(x.d, x)); return [...m.values()]; }
