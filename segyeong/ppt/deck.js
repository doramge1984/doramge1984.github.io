/* 강의용 웹PPT. 슬라이드를 더하려면 SLIDES 에 한 묶음을 더 넣으면 됩니다. */
const SLIDES = [
  // ① 시작 11:00~11:03
  { t: 'cover', n: `<p>안녕하세요, 여러분. AI를 가르치는 이애진입니다.</p><p>오늘 제목이 좀 세죠? "AI가 도면을 그리는데, 나는 왜 건축을 배우지?" 이 질문의 답을 오늘 같이 찾아볼 거예요.</p><p class="do">학생들이 들어오는 동안 이 화면을 띄워 두고, 먼저 온 학생부터 QR로 접속하게 합니다.</p>` },
  { t: 'qr', n: `<p>오늘은 휴대폰을 꺼내도 됩니다. 카메라로 QR을 비추고, 뜨는 링크를 눌러 주세요.</p><p>닉네임을 적고 들어오면 돼요. 별명도 좋아요. 퀴즈 정답자 중에서 추첨해서 선물을 줄 거예요.</p><p class="do">30초쯤 기다립니다. 안 되는 학생은 옆 친구와 같이 하게 합니다.</p>` },
  { t: 'poll', q: 6, n: `<p>먼저 하나만 물어볼게요. AI가 도면을 그리는 시대, 지금 내 마음은 어때요? 솔직하게 골라 주세요. 이 질문은 이름 없이 숫자만 나와요.</p><p class="do">→ 마감</p><p>이 결과를 기억해 두세요. 강의가 끝날 때 똑같이 다시 물어볼게요.</p>` },

  // ② 진짜 건물 찾기 11:03~11:08
  { t: 'rule', n: `<p>먼저 몸풀기 퀴즈 세 문제입니다. 이상한 건물 사진이 세 장씩 나와요. 그중 <b>진짜로 있는 건물은 딱 하나</b>, 나머지 두 개는 AI가 만들었어요.</p><p>건축과니까 다 맞힐 수 있죠? 휴대폰으로 A, B, C를 골라 주세요.</p>` },
  { t: 'photo', q: 1, a: 2, name: '바위 집', where: '포르투갈 파페 · 1974년 완공', say: '커다란 바위 네 개 사이에 지은 집', credit: '사진 Feliciano Guimarães, CC BY 2.0, 위키미디어 공용 (크기 조정)',
    n: `<p>첫 번째 문제. 셋 중 진짜 있는 집은 어떤 걸까요?</p><p class="do">20초쯤 기다립니다. 고른 이유를 한 명에게 물어보세요. "어디서 티가 났어요?"</p><p class="do">→ 마감하고 정답 공개</p><p>정답은 C, 포르투갈에 있는 바위 집이에요. 처음 인터넷에 사진이 퍼졌을 때 사람들도 합성이라고 의심했대요.</p>` },
  { t: 'photo', q: 2, a: 0, name: '바구니 건물', where: '미국 오하이오주 뉴어크 · 1997년', say: '바구니를 만들던 회사의 7층 본사', credit: '사진 Carol M. Highsmith, 미국 의회도서관',
    n: `<p>두 번째. 이번에는 회사 건물이에요. 바구니, 찻주전자, 구두. 진짜는?</p><p class="do">→ 마감하고 정답 공개</p><p>정답은 A, 바구니 건물이에요. 바구니를 만들던 회사가 본사를 진짜 바구니 모양으로 지었어요.</p>` },
  { t: 'photo', q: 3, a: 1, name: '책 주차장', where: '미국 캔자스시티 중앙도서관', say: '도서관 주차장 벽을 책등 모양으로', credit: '사진 미국 의회도서관 Highsmith 컬렉션',
    n: `<p>마지막 문제. 카메라, 책, 지퍼. 도시 한복판에 진짜 있는 건?</p><p class="do">→ 마감하고 정답 공개</p><p>정답은 B, 도서관 주차장이에요. 밋밋한 주차장 벽을 거대한 책장으로 바꿨어요.</p><p class="do">노란 추첨 버튼을 누르면 정답자 이름이 적힌 돌림판이 돌고, 한 명이 뽑힙니다. 뽑힌 학생 휴대폰에도 당첨이라고 떠요. 이미 뽑힌 사람은 다음 추첨에서 빠집니다.</p>` },

  // ③ AI 리터러시 11:08~11:16
  { t: 'say', big: '이제 AI가 만든 것과 진짜를<br>구분하기 힘들어요', sub: '하지만 건물은 그림과 달라요. <b>사람이 들어가 사는 곳</b>이니까요', n: `<p>이제 AI가 만든 것과 진짜를 구분하기 힘들어요. 여러분도 방금 헷갈렸죠? 앞으로는 더 힘들어질 거예요.</p><p><b>하지만</b> 건물은 그림과 달라요. 그림은 멋있으면 그만이지만, 건물은 사람이 들어가 사는 곳이잖아요. 무너지면 안 되죠.</p>` },
  { t: 'ask', steps: 1, a: '이거 진짜야, AI야?', b: '이거, 진짜로 지어도 괜찮아?', n: `<p>그러니까 질문을 바꿔 볼까요? 지금까지는 "이거 진짜야, AI야?"라고 물었죠.</p><p class="do">→ 를 누릅니다.</p><p>이제는 이렇게 물어보는 거예요. <b>"이거, 진짜로 지어도 괜찮아?"</b></p><p>이 질문에는 AI보다 여러분이 더 잘 답할 수 있어요. 한번 해 볼까요?</p>` },
  { t: 'build', q: 12, steps: 3, n: `<p>아까 이 찻주전자 건물, AI가 만들었죠. 여러분이 이 건물을 진짜로 지어야 한다면, <b>뭐부터 물어볼래요?</b> 휴대폰에 질문을 한 줄로 적어 주세요. 이름은 안 나와요.</p><p>예를 들면 이런 거요. "저 긴 주둥이는 뭐가 받치지?"</p><p class="do">2분. 올라오는 질문을 선생님이 읽어 주며 반응합니다. 누가 썼는지는 묻지 않습니다. 곤란한 글은 눌러서 지울 수 있습니다. → 를 누르면 마감되고, 건물 그림 위에 노란 질문이 나옵니다. → 를 누를 때마다 하나씩, 모두 세 개입니다.</p><p>저는 이런 게 궁금했어요. 저 긴 주둥이는 뭐가 받치지? 손잡이 안은 비었나? 불나면 어디로 나가지?</p><p>여러분 질문도 정말 좋았어요. 그런데 이상하지 않아요? AI는 이걸 하나도 안 물어보고 그렸어요.</p><p class="do">답이 잘 안 나올 때 던질 질문: 엘리베이터는 어디에 넣지? 창문은 누가 닦지? 돈은 얼마나 들까? · 주둥이 설명: 한쪽만 건물에 붙고 끝은 공중에 떠 있어서 무게를 버틸 방법이 필요해요.</p>` },
  { t: 'why', steps: 2, n: `<p>여러분은 이렇게 많이 물어봤는데, <b>AI는 왜 안 물어봤을까요?</b></p><p class="do">한두 명 대답을 기다립니다. 없으면 바로 → 를 누릅니다.</p><p>이 건물을 만들 때 AI에게 뭐라고 했는지 볼까요? 찻주전자 모양 7층 건물, 창문, 주차장, 맑은 날. 여기에 주둥이를 뭐가 받치는지, 불나면 어디로 나가는지, 그런 말이 있나요? 없죠.</p><p class="do">→</p><p><b>시킨 것만 한 거예요.</b> 겉모습만 시켰으니까, 겉모습만 그렸어요.</p><p class="do">화면의 문장은 제미나이에 실제로 넣은 말에서 건물을 설명한 부분입니다. 사진 비율과 "글자는 넣지 마"는 뺐습니다.</p>` },
  { t: 'who', on: 0, steps: 1, n: `<p>그럼 누가 물어봐야 할까요?</p><p>AI한테 "비상구도 넣어 줘" 하면 그려 주긴 해요. 그런데 그걸 넣어야 한다는 건 누가 알아야 하죠? 그리고 진짜 거기로 나갈 수 있는지는 누가 확인하죠?</p><p class="do">→</p><p><b>여러분이에요.</b> 그걸 지금 학교에서 배우고 있는 거예요.</p>` },
  { t: 'check', on: 0, title: '그래서, AI에게는 이렇게 물어요', li: ['지을 수 있어?', '왜 이렇게 생겼어?', '누가 책임져?'], n: `<p>그렇다고 백 가지를 다 물을 수는 없으니까, 딱 세 가지만 기억해요. 지을 수 있어? 왜 이렇게 생겼어? 누가 책임져?</p><p>퀴즈에서 본 건물 두 개로 한번 해 볼까요?</p>` },
  { t: 'vs', steps: 4, n: `<p>그럼 이 건물에 세 가지만 물어볼까요? 진짜 건물이랑 나란히 놓고요.</p><p>왼쪽은 진짜 있는 바구니 건물, 오른쪽은 AI가 만든 찻주전자 건물이에요. 둘 다 이상하게 생겼죠? 세 질문을 똑같이 던져 볼게요.</p><p class="do">→ 를 누를 때마다 한 줄씩 나옵니다. 찻주전자 쪽은 학생들에게 먼저 물어보세요. "찻주전자는요?"</p><p><b>지을 수 있어?</b> 바구니는 1997년에 7층으로 진짜 지었어요. 위에 달린 손잡이 하나가 약 75톤이래요. 그걸 버티게 누군가 계산한 거예요. 찻주전자는요? 몰라요.</p><p><b>왜 이렇게 생겼어?</b> 바구니를 만드는 회사니까요. 찻주전자는요? 이유가 없어요.</p><p><b>누가 책임져?</b> 설계한 회사 이름이 남아 있어요. 찻주전자는요? 아무도 없어요.</p><p class="do">→</p><p>바구니 건물은 물어보면 다 대답이 나와요. 찻주전자는 하나도 안 나오고요. <b>진짜 건물에는 이유가 있어요.</b></p><p>그런데 이 두 번째 질문, "왜?"를 기가 막히게 던진 건축가가 있어요.</p><p class="do">혹시 물어보면: 바구니 회사는 2018년에 문을 닫았고, 건물은 그 전에 팔렸어요. 설계는 NBBJ, 구조는 코르다 네메스 엔지니어링이 맡았어요.</p>` },

  // ④ 이유는 사람이 11:16~11:21
  { t: 'plant', ski: 0, q: 13, steps: 2, big: '우리 집 옆에<br>소각장이 들어온대요', sub: '여러분이 건축가라면<br>어떻게 할래요?', n: `<p>우리 집 바로 옆에 쓰레기 소각장이 들어온대요. 찬성이에요, 반대예요? 휴대폰으로 골라 주세요.</p><p class="do">15초쯤 기다립니다. → 를 누르면 마감되고 결과가 나옵니다.</p><p>반대가 많으면: 그렇죠. 꼭 필요하지만 우리 집 옆은 싫은 곳, 이런 걸 기피 시설이라고 해요.</p><p>찬성이 많으면: 오, 마음이 넓네요. 그런데 어른들에게 물어보면 반대가 훨씬 많을 거예요.</p><p class="do">→ 를 한 번 더 누르면 질문이 크게 나옵니다.</p><p><b>여러분이 건축가라면 어떻게 할래요?</b> 숨길까요? 멀리 보낼까요?</p><p class="do">대답이 없어도 괜찮습니다. 잠깐 생각할 시간을 주고 넘어갑니다.</p>` },
  { t: 'turn', steps: 2, li: ['안 보이게 숨긴다', '멀리 보낸다', '그냥 참는다'], big: '제일 싫은 곳을<br>제일 가고 싶은 곳으로<br>바꿀 수는 없을까?', n: `<p>보통은 이렇게 해요. 안 보이게 숨긴다. 멀리 보낸다. 아니면 그냥 참는다. 그런데 멀리 보내면, 거기 사는 사람은요? 또 싫겠죠. 문제가 없어진 게 아니라 옮겨 간 거예요.</p><p class="do">→ 를 누릅니다.</p><p>그런데 질문을 이렇게 바꿔 보면 어떨까요? <b>"제일 싫은 곳을, 제일 가고 싶은 곳으로 바꿀 수는 없을까?"</b></p><p>없애는 게 아니라 바꾸는 거예요. 이 질문을 AI한테 하면 AI도 아이디어를 막 내줄 거예요. 그런데 이 질문은 누가 먼저 해야 하죠?</p><p class="do">→ 를 누릅니다.</p><p><b>AI는 대답은 잘해요. 하지만 질문은 내가 해야 해요.</b> AI는 우리 동네에 살아 본 적이 없잖아요. 불편한 걸 느끼고 "바꿔 보자" 하고 마음먹는 건 사람이에요.</p><p class="do">→ 다음 장으로 넘깁니다.</p>` },
  { t: 'plant', ski: 1, steps: 2, lead: '이런 질문을<br>정말 잘한 사람이<br>있습니다', who: '비야케 잉겔스', whoSub: '덴마크의 건축가', big: '소각장에서<br>스키를 타면<br>어떨까?', sub: '덴마크의 건축가 비야케 잉겔스', n: `<p>그런데 <b>이런 질문을 정말 잘한 사람이 있습니다.</b></p><p class="do">한 박자 쉬고 → 를 누릅니다. 이름이 나옵니다.</p><p>덴마크의 건축가, 비야케 잉겔스예요. 이 사람은 소각장을 맡고 이런 생각을 했어요.</p><p class="do">→ 를 누릅니다. 네모난 소각장이 스키장으로 바뀝니다.</p><p><b>"소각장에서 스키를 타면 어떨까?"</b></p><p>에이, 말도 안 되죠? 소각장에서 스키라니요.</p><p class="do">3초 쉬고 → 를 누릅니다. 다음 장에 진짜 사진이 나옵니다.</p>` },
  { t: 'full', photo: 'ski', real: '진짜로<br>지었어요', where: '덴마크 코펜하겐의<br>소각장, 코펜힐', credit: '사진 Kallerna, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>, 위키미디어 공용 (크기와 여백 조정)', n: `<p><b>진짜로 지었어요.</b> 이건 AI 아니고 진짜 사진이에요. 뒤에 굴뚝에서 연기 나는 거 보이죠? 저기가 쓰레기 태우는 곳이에요. 그 지붕에서 사람이 스키를 타고 있어요. 눈이 아니라 초록색 바닥이라 여름에도 탈 수 있대요.</p><p>쓰레기를 태워 에너지를 만드는 건 그대로예요. <b>바뀐 건 질문이에요.</b></p><p>지붕이 왜 비스듬할까요? 안에 있는 기계들 높이가 서로 달라서, 거기에 맞춘 거래요. 이 모양에는 <b>이유가 있어요.</b></p><p>AI에게 "소각장 그려 줘" 하면 멋지게 그려 줄 거예요. 그런데 "여기서 스키를 타면 어떨까?"는 누가 먼저 물어야 할까요?</p>` },
  { t: 'full', photo: 'front', alt: '코펜힐 앞모습. 은빛 벽돌을 쌓은 듯한 높은 벽과 굴뚝, 옆으로 비스듬히 내려가는 지붕', real: '이게<br>소각장!', where: '높은 데는 85미터,<br>옆으로 내려가며<br>스키를 타요', credit: '사진 Cabstarcz, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>, 위키미디어 공용 (일부만 자름)', n: `<p>앞에서 보면 이렇게 생겼어요. 이게 쓰레기 태우는 곳이에요. 멋있죠?</p><p>높은 쪽이 85미터쯤 되고, 옆으로 비스듬히 내려가요. 그 비스듬한 지붕이 스키장이에요.</p><p class="do">설명을 길게 하지 말고 5초쯤 그냥 보여 주세요. 건축과 학생들은 벽면을 유심히 볼 거예요. "벽을 어떻게 만든 것 같아요?" 하고 물어봐도 좋습니다. 알루미늄 상자를 벽돌처럼 엇갈려 쌓은 모양입니다.</p>` },
  { t: 'hill', url: 'https://www.youtube.com/watch?v=RwSx5cY0xvo', n: `<p>하늘에서 보면 이래요. 비스듬한 지붕은 <b>스키장</b>이고, 옆면에는 85미터짜리 <b>클라이밍 벽</b>이 있어요. 제일 싫은 곳이, 제일 가고 싶은 곳이 된 거예요.</p><p>아까 우리 집 옆 소각장, 반대했던 사람? 이런 소각장이면 어때요?</p><p class="do">대답이 없어도 괜찮습니다. 노란 버튼을 누르면 1분 36초짜리 영상이 열립니다. 첫 장면부터 스키 타는 부분까지 약 20초만 보여 주세요. 11시 20분이 넘었으면 영상은 건너뜁니다.</p><p>방금 영상에는 AI로 만든 장면도 섞여 있대요. 건물은 진짜인데 장면은 AI인 거죠.</p>` },
  { t: 'quote', ko: '당신은, 당신의 <em>질문</em>이<br><u>데려가는 곳</u>에 있다.', en: 'You are where your questions take you.', who: '비야케 잉겔스, 소각장을 스키장으로 만든 건축가', url: 'https://www.youtube.com/watch?v=K-9wDoteVUM&t=944s', src: '셜록현준 인터뷰 15:46', n: `<p>이 건축가가 이런 말을 했어요. <b>"당신은, 당신의 질문이 데려가는 곳에 있다."</b></p><p class="do">한국어를 천천히 읽고, 영어도 한 번 읽어 줍니다. 3초쯤 쉽니다.</p><p>"어떻게 숨기지?"라고 물었으면 숨긴 소각장이 됐겠죠. "스키를 타면 어떨까?"라고 물었으니까 스키장이 된 거예요. 질문이 데려간 거죠.</p><p>누구나 같은 AI를 쓰는 시대예요. 그럼 뭐가 다를까요? <b>질문이 달라요.</b></p><p class="do">시간이 넉넉할 때만 아래 '인터뷰 보기'를 눌러 15:46에 바로 이 말이 나옵니다(You are where your questions take you). 16:14까지 약 30초만 보여 줍니다. 한글 자막을 켜 주세요.</p>` },
  { t: 'know', steps: 2, cho: ['ㅍ', 'ㄹ', 'ㅍ', 'ㅌ'], word: ['프', '롬', '프', '트'], n: `<p>그래서 AI 시대에는 질문이 정말 중요해요. 그럼 퀴즈! <b>AI에게 하는 질문을 뭐라고 할까요?</b></p><p class="do">바로 맞히면 → 를 두 번 눌러 정답으로 갑니다. 조용하면 → 를 한 번 눌러 초성을 보여 줍니다.</p><p>힌트 줄게요. ㅍ, ㄹ, ㅍ, ㅌ!</p><p class="do">→ 정답</p><p>맞아요, 프롬프트! 그럼 프롬프트를 어떻게 쓰면 잘 쓰는 걸까요? 딱 세 가지만 알려 줄게요.</p>` },
  { t: 'tips', li: [['정확하게 말하기', '', '무엇을, 누가, 어떻게'], ['거꾸로 물어보기', '리버스 프롬프트', '이걸 만들려면 뭐라고 써야 해?'], ['나에게 물어보게 하기', '메타 프롬프트', '나한테 먼저 질문해 줘']], n: `<p>딱 세 가지예요. 정확하게 말하기, 거꾸로 물어보기, 나에게 물어보게 하기. 하나씩 예를 보여 줄게요.</p>` },
  { t: 'tip1', steps: 1, n: `<p><b>첫 번째, 정확하게 말하기.</b> "멋진 집 그려 줘." 이러면 AI는 방이 몇 개인지, 누가 사는지 몰라요. 그래서 알아서 아무 집이나 그려요.</p><p class="do">→</p><p>이렇게 바꿔 볼까요? 방 3개, 4명이 살 집, 위에서 본 모습. <b>무엇을, 누가, 어떻게.</b> 이 세 가지만 넣어도 달라져요. 그럼 여러분이 한번 고쳐 볼까요?</p>` },
  { t: 'text', q: 16, end: '방금 쓴 게 바로 프롬프트예요', n: `<p>휴대폰을 보세요. "멋진 카페 그려 줘." 너무 두루뭉술하죠? 정확하게 고쳐 보세요. 몇 명이 앉는지, 누가 오는지, 창문은 어디 있는지. 하나만 넣어도 돼요.</p><p class="do">1분. 올라온 문장 두세 개를 읽어 줍니다. "창문을 바다 쪽으로? 이건 건축하는 사람이라서 쓸 수 있는 말이네요."</p><p class="do">→ 마감</p><p>방금 여러분이 쓴 게 바로 프롬프트예요.</p>` },
  { t: 'tip2', steps: 1, n: `<p><b>두 번째, 거꾸로 물어보기.</b> 이런 집을 그리고 싶은데 뭐라고 써야 할지 모르겠죠? 그럼 사진을 넣고 물어보세요. "이런 사진을 만들려면 뭐라고 써야 해?"</p><p class="do">→</p><p>AI가 이렇게 프롬프트를 써 줘요. 여기서 마음에 안 드는 말만 바꾸면 내 프롬프트가 돼요. 이걸 리버스 프롬프트라고 해요.</p><p class="do">답은 AI(클로드)가 이 사진을 보고 쓴 예입니다. 할 때마다 조금씩 다르게 나옵니다.</p>` },
  { t: 'back', steps: 1, ask: '학교에 작은 쉬는 공간을 설계하고 싶어. 바로 답하지 말고, 나에게 먼저 질문해 줘.', li: ['누가, 몇 명이 써요?', '얼마나 크고, 어디에 있어요?', '조용한 곳이에요, 떠드는 곳이에요?'], n: `<p><b>세 번째, 나에게 물어보게 하기.</b> 아까 AI는 먼저 안 물어본다고 했죠? 그러니까 물어보라고 시키는 거예요. 메타 프롬프트라고 해요. 저는 이걸 제일 추천해요.</p><p>제가 진짜로 해 봤어요. "학교에 작은 쉬는 공간을 설계하고 싶어. 바로 답하지 말고, 나에게 먼저 질문해 줘." 그랬더니 AI가 이렇게 되물었어요.</p><p>누가, 몇 명이 써요? 얼마나 크고, 어디에 있어요? 조용한 곳이에요, 떠드는 곳이에요?</p><p>자, <b>대답은 누가 하죠?</b> 여러분이 해야 해요. AI는 여러분 학교에 와 본 적이 없으니까요.</p><p class="do">→</p><p><b>알아야 대답할 수 있어요.</b> 공간을 재 봤어야 크기를 말하고, 친구들을 봤어야 누가 쓸지 말하죠. 방법은 세 가지지만 결국 하나예요. 아는 만큼 묻고, 아는 만큼 대답하는 거예요.</p><p class="do">제미나이에게 실제로 받은 질문 세 개를 짧게 줄인 것입니다. 할 때마다 다르게 묻습니다.</p>` },

  // ⑤ 도면을 넣으면 집이 돼요 11:23~11:34
  { t: 'match', steps: 1, n: `<p>자, 이제 좋은 질문을 할 줄 알게 됐어요. 그럼 끝일까요? <b>질문을 잘하면, 대답도 맞을까요?</b></p><p class="do">2~3초 기다렸다가 →</p><p>시험해 볼게요. 여러분이 제일 잘 아는 도면으로요. AI에게 도면을 주고 아주 정확하게 부탁할 거예요. "벽, 문, 창문 위치는 <b>도면과 똑같이</b> 해 줘."</p>` },
  { t: 'plan', q: 14, free: 1, n: `<p><b>도면을 주면, 그대로 지어 줄까요?</b> 똑같이 해 달라고 했으니 똑같은 집이 나와야겠죠? 휴대폰에 도면이 떴어요.</p><p>옆 친구와 2~3명씩, 휴대폰 한 대로 해요. <b>도면 저장하고, 문장 복사하고, 제미나이에 올리기.</b> 세 번만 누르면 돼요.</p><p class="do">오른쪽 시계를 누르면 7분이 갑니다. 만드는 데 1분쯤 걸립니다. 로그인이 안 되는 조에는 준비한 계정을 빌려주거나 옆 조와 합칩니다. 그래도 안 되면 다음 장의 그림으로 같이 찾으면 됩니다.</p><p>기다리는 동안 도면을 잘 봐 두세요. 방이 몇 개죠? 문은 어느 쪽으로 열리죠? 곧 물어볼 거예요.</p><p class="do">먼저 나온 조가 있으면 "우와, 한번 들어서 보여 줘요" 하고 분위기를 띄웁니다.</p>` },
  { t: 'spot', q: 15, steps: 7, d: [['발코니에 없던 칸막이가 생겼어요', 72.7, 92.5, 73.2, 82], ['바깥 창문이 난간으로 바뀌었어요', 57.5, 97, 53, 95], ['열려 있던 현관에 유리문이 생겼어요', 7.5, 36.5, 11.2, 34.5], ['욕실 세면대가 변기 옆에서 문 앞으로 갔어요', 23.5, 15.5, 18.3, 27], ['드레스룸 오른쪽에 옷장이 또 생겼어요', 91, 46, 92, 34], ['침실 3 문이 반대쪽으로 열려요', 17, 53, 20, 47]], n: `<p>AI가 정말 멋지게 만들었죠? 이건 제가 먼저 해 본 거예요. 자, 이제 여러분이 채점할 차례예요. 그런데 우리는 뭐라고 했죠? "도면과 <b>똑같이</b> 해 줘."</p><p>정말 똑같을까요? 자기 조 그림도 좋고, 이 그림도 좋아요. 도면과 비교해서 <b>몇 군데 다른지</b> 찾아서 골라 주세요.</p><p class="do">1분 30초쯤 줍니다. → 를 누르면 마감되고, 그다음부터 → 를 누를 때마다 다른 곳이 하나씩 나옵니다. 조마다 그림이 달라서 틀린 곳도 다릅니다.</p><p>발코니에 없던 칸막이가 생겼어요. 바깥 창문은 난간이 됐고요. 열려 있던 현관에 유리문이 생겼어요. 세면대는 자리를 옮겼어요. 드레스룸에 옷장이 또 생겼죠.</p><p class="do">여섯 번째를 누르기 전에</p><p>마지막은 진짜 어려워요. 침실 3의 문을 보세요. <b>문이 열리는 방향</b>이 달라요. 이건 도면 기호를 읽을 줄 알아야 보여요. 찾은 사람 있어요?</p>` },
  { t: 'say', big: 'AI는 그럴듯하게 그렸고,<br><u>여러분은 틀린 곳을 찾았어요</u>', sub: '도면을 읽을 줄 아니까요', n: `<p>똑같이 해 달라고 분명히 말했는데도 달랐어요. 그리고 AI는 "여기 틀렸어요" 하고 알려 주지 않아요.</p><p><b>AI는 그럴듯하게 그렸고, 여러분은 틀린 곳을 찾았어요. 도면을 읽을 줄 아니까요.</b></p><p>알아봐야 "칸막이는 없애 줘" 하고 고치라고 할 수 있어요. 모르면요? 그냥 멋지다 하고 넘어가겠죠. 그대로 지으면 큰일 나고요.</p>` },
  { t: 'text', on: 0, q: 5, end: '이제 여러분이 직접 바꿀 곳이에요', n: `<p>소각장만 기피 시설일까요? 우리 학교에도 있죠. 우리 학교에서 아무도 안 가는 곳은 어디예요? 휴대폰에 한 단어로 적어 주세요. 사람 이름은 쓰지 말고 장소만요.</p><p class="do">1분쯤 받습니다. 곤란한 답은 눌러서 지울 수 있습니다. → 를 누르면 마감됩니다.</p><p>이곳을 여러분보다 잘 아는 사람은 없어요. AI도 몰라요. 그럼 우리가 바꿔 볼까요?</p>` },
  { t: 'make', on: 0, q: 8, free: 1, n: `<p>옆 친구와 2~3명씩 모여서, 휴대폰 한 대로 해요. 휴대폰 화면에 빈칸 세 개가 있어요. 어디를, 무엇으로, 누가 언제 쓰는지 채워 주세요. 이 세 줄이 여러분의 이유예요.</p><p>아까 찻주전자 기억나죠? 겉모습만 시키면 겉모습만 나와요. 누가, 언제, 왜 쓰는지까지 말해 주세요.</p><p class="do">11시 22분쯤 시작, 12분. 오른쪽 시계를 누르면 시간이 갑니다. 로그인이 안 되는 팀에는 준비한 계정을 빌려주거나 옆 팀과 합칩니다.</p>` },
  { t: 'how', on: 0, q: 8, free: 1, n: `<p>복사했으면 제미나이를 열고, 입력창의 더하기를 눌러 Canvas를 고르세요. 그다음 붙여 넣고 보내면 돼요.</p><p>만드는 동안 옆 친구와 이야기해 보세요. <b>AI가 어디를 틀릴 것 같아요?</b></p><p>나왔으면 마음에 안 드는 곳을 딱 하나만 골라서 고쳐 달라고 하세요.</p>` },
  { t: 'gallery', on: 0, q: 8, free: 1, n: `<p>다 됐으면 공유를 눌러 링크를 복사하고, 휴대폰 화면 아래에 올려 주세요.</p><p class="do">이름을 누르면 작품이 새 창에서 열립니다. 두 팀에게 묻습니다. "여기는 왜 이렇게 바꿨어요?" 11시 35분에 마칩니다.</p>` },

  // ⑥ 내 것으로 11:35~11:40
  { t: 'level', steps: 3, li: [['묻기', '더 좋은 질문을 하려고'], ['알아듣기', 'AI의 대답을 이해하려고'], ['찾아내기', '대답에서 틀린 것을 찾으려고']], n: `<p>아까 틀린 데를 어떻게 알아봤죠? 도면을 배웠으니까요. 여러분이 지금 건축을 배우는 이유는 세 가지예요.</p><p class="do">→ 를 누를 때마다 하나씩 나옵니다.</p><p><b>더 좋은 질문을 하려고.</b> 그리고 <b>AI의 대답을 이해하려고.</b> 아무리 좋은 대답을 줘도 내가 못 알아들으면 소용없잖아요. 마지막으로 <b>틀린 것을 찾아내려고.</b> 방금 여러분이 한 거예요.</p><p>말로만 하면 잘 안 와닿죠? 하나씩 보여 줄게요.</p>` },
  { t: 'ex1', steps: 2, n: `<p><b>첫 번째, 묻기.</b> 카페를 하나 지어 볼게요. 건축을 배우기 전에는 이렇게 써요. "햇빛 잘 드는 예쁜 2층 카페 그려 줘."</p><p class="do">→</p><p>건축을 배우면 이렇게 쓸 수 있어요. "남향에 통창을 내고, 층고 4m인 2층 카페 그려 줘."</p><p>둘 다 햇빛 잘 드는 카페를 원해요. 그런데 어느 쪽이 원하는 그림을 받을까요? 남향, 통창, 층고. 여러분은 이 말을 알잖아요. 저는 이번에 배웠어요.</p><p class="do">→</p><p><b>아는 말이 많을수록, 더 정확하게 물을 수 있어요.</b></p>` },
  { t: 'ex2', steps: 2, n: `<p><b>두 번째, 알아듣기.</b> 그 카페를 두고 AI가 이렇게 말했다고 해 볼게요. "남향 통창은 여름에 더워요. 처마를 길게 빼면 어때요?"</p><p>건축을 배우기 전이라면 이랬을 거예요. "처마? 몰라, 알아서 해 줘." 대화가 여기서 끝나요.</p><p class="do">→</p><p>배운 뒤에는요? "좋아. 여름 해는 높으니까 처마로 가리고, 겨울 햇빛은 들어오게 해 줘." 대화가 이어지죠.</p><p class="do">→</p><p><b>알아들어야, 대화가 이어져요.</b></p><p class="do">AI의 대답은 이해를 돕기 위해 만든 예시입니다.</p>` },
  { t: 'ex3', steps: 3, n: `<p><b>세 번째, 찾아내기.</b> 드디어 AI가 카페를 그려 줬어요. 어때요?</p><p class="do">3초쯤 그림을 보게 합니다. 먼저 알아챈 학생이 있으면 말하게 합니다. →</p><p>배우기 전에는 "우와, 멋지다!" 하고 끝나요.</p><p class="do">→</p><p>배운 뒤에는 물어보게 돼요. <b>"어? 2층에 어떻게 올라가지?"</b> 계단이 없잖아요.</p><p class="do">→</p><p><b>알아야, 빠진 게 보여요.</b> 아까 도면에서 다른 곳을 찾아낸 것도 똑같아요.</p><p class="do">그림은 이해를 돕기 위해 만든 예시입니다.</p>` },
  { t: 'say', big: 'AI와의 협동은,<br><u>내 수준만큼 깊어져요</u>', sub: '잘 묻고, 알아듣고, 틀린 것을 찾아낼 수 있으니까요', n: `<p>모르면 "우와" 하고 거기서 끝나요. 알면 "여기는 왜 이래? 이렇게 바꿔 보자" 하고 대화가 이어져요.</p><p>내 수준이 높아질수록 AI와 더 깊이 이야기하고, 더 좋은 걸 같이 만들 수 있어요. <b>AI와의 협동은, 내 수준만큼 깊어져요.</b></p>` },
  { t: 'mat', steps: 1, li: ['학교에서<br>배운 것', '밖에서<br>겪은 것', '친구랑 지내면서<br>알게 된 것'], n: `<p>그럼 내 수준은 어디서 쌓일까요? 책상 앞에서만 쌓이는 게 아니에요. 학교에서 배운 것, 밖에서 겪은 것, 친구랑 지내면서 알게 된 것까지.</p><p class="do">→</p><p><b>전부 내 실력이 돼요.</b> 이 실력으로 선배들은 어디로 갔을까요?</p>` },
  { t: 'path', steps: 4, li: [['설계사무소', '도면 초안을 그려요', '진짜 지을 수 있는지 확인해요'], ['대학 건축학과', '아이디어를 잔뜩 내요', '이유를 붙여 하나를 골라요'], ['구청 · 교육청', '서류를 정리해요', '안전한지 판단하고 책임져요']], n: `<p>여러분 선배들 이야기예요. 설계사무소에 간 선배도 있고, 대학 건축학과에 간 선배도 있고, 구청이나 교육청에서 일하는 선배도 있어요. 그런데 어디를 가든 AI는 옆에 있을 거예요.</p><p class="do">→ 를 누를 때마다 하나씩 나옵니다.</p><p><b>설계사무소.</b> AI가 도면 초안을 그려 주면, 진짜 지을 수 있는지는 누가 봐요? 여러분이요.</p><p><b>대학.</b> AI가 아이디어를 백 개 내면, 이유를 붙여서 하나를 고르는 건 여러분이고요.</p><p><b>구청, 교육청.</b> AI가 서류를 정리해 줘도, 이 건물 안전하다고 도장 찍는 건 사람이에요.</p><p class="do">→</p><p><b>어느 길로 가든, 마지막 확인은 사람이 해요.</b> 그 사람이 여러분이에요.</p><p class="do">선배들이 간 곳은 학교 진로로드맵에서 가져왔습니다. 몇 년도인지 적혀 있지 않으니 "작년에"라고 하지 말고 "선배들은"이라고 말해 주세요. AI와 사람이 나눠 하는 일은 이해를 돕기 위한 예시입니다.</p>` },
  { t: 'check', title: '셋 다 내가 답할 수 있으면, 내 것이에요', li: ['지을 수 있어?', '왜 이렇게 생겼어?', '누가 책임져?'], n: `<p>그럼 AI가 만들어 준 게 정말 내 것인지는 어떻게 알까요? 아까 건물에게 물었던 세 가지, 기억나죠? 이번에는 나에게 묻는 거예요.</p><p>지을 수 있어? 왜 이렇게 생겼어? 누가 책임져? 셋 다 내가 대답할 수 있으면, 그건 여러분 거예요.</p>` },
  { t: 'poll', q: 10, cmp: 6, n: `<p>처음에 물었던 질문, 다시 한번 물어볼게요. AI가 도면을 그리는 시대, 지금 내 마음은 어때요?</p><p class="do">→ 마감하면 처음 결과와 나란히 나옵니다.</p><p>바뀐 사람도 있고 그대로인 사람도 있네요. 아직 불안해도 괜찮아요. 걱정한다는 건 진지하게 생각한다는 뜻이니까요.</p>` },
  { t: 'text', on: 0, q: 11, end: '이 질문이 여러분을 데려갈 거예요', n: `<p>마지막으로 하나만 써 주세요. 건축으로 풀어 보고 싶은 나의 질문. "만약"으로 시작하면 쉬워요. 만약 버스 정류장이 따뜻하다면? 이런 거요.</p><p class="do">1분. 두세 개 읽어 줍니다.</p>` },
  { t: 'secret', steps: 2, n: `<p>마지막으로 비밀 하나 말할게요.</p><p class="do">2초쯤 쉬고 →</p><p>오늘 본 이 화면, 휴대폰 퀴즈, 저 혼자 만든 게 아니에요. <b>AI랑 만들었어요.</b></p><p>AI가 만들어 주면 제가 물었어요. "이거 말이 돼?" "이거 이상한데?" 그렇게 수십 번을 고쳤어요. 그래서 이 강의는 제 거예요.</p><p>그런데 저는 건축을 안 배웠어요. AI가 도면을 잘못 그려도 저는 모르고 넘어가요.</p><p class="do">→</p><p><b>여러분은 알아보잖아요.</b> 그러니까 건축에서 이걸 할 수 있는 사람은 제가 아니라 여러분이에요.</p>` },
  { t: 'frames', q: 17, free: 1, steps: 1, f: [['q1c', 1974, '바위 집'], ['q2a', 1997, '바구니 건물'], ['front', 2019, '소각장 스키장']], n: `<p>오늘 본 진짜 건물들이에요. 1974년 바위 집, 1997년 바구니 건물, 2019년 소각장 스키장.</p><p class="do">→ 빈 액자가 나옵니다. 3초쯤 조용히 보여 줍니다.</p><p>이 칸은 비워 뒀어요. <b>여러분 자리예요.</b></p><p>AI가 만든 대단한 결과물은 앞으로 넘쳐날 거예요. 그걸 <b>내 것으로 만드는 사람</b>이 되어 주세요.</p><p>그리고 지금 휴대폰에 <b>선물</b>을 하나 보냈어요. 선배들이 간 길 네 가지랑, 그 길을 준비할 때 AI에게 쓸 문장이에요. 집에 가서 열어 보세요. 고맙습니다.</p><p class="do">이 화면에서는 →를 눌러도 넘어가지 않습니다. 띄운 채로 질문 하나를 받고, 앞에서 단체 사진을 찍습니다.</p>` },

  // 보관: 강의 순서에는 안 나오고 번호로만 갈 수 있습니다. 쓰려면 keep: 1 을 지우고 원하는 자리로 옮깁니다.
  { keep: 1, t: 'one', q: 4, a: 1, steps: 2, n: `<p>하나만 더요. 이건 어때요? 이번에는 평범하죠. 진짜 건물 사진일까요, AI가 만든 이미지일까요?</p><p class="do">→ 마감. 몇 명이 어느 쪽을 골랐는지만 나옵니다. 정답은 아직 안 나와요.</p><p>진짜 사진이라고 고른 사람? AI라고 고른 사람? 왜 그렇게 생각했어요?</p><p class="do">→ 정답 공개</p><p>AI예요. 제가 딱 한 줄을 써서 만들었어요. "바닷가 언덕 위에 있는 작은 도서관을 실제 건축 사진처럼 그려줘."</p>` },
  { keep: 1, t: 'say', big: '말도 안 되는 바위 집은 <u>진짜</u>,<br>진짜 같던 도서관은 <s>AI</s>', sub: '겉모습만 봐서는 몰라요', n: `<p>말도 안 되는 바위 집은 진짜였고, 진짜 같던 도서관은 AI였어요.</p><p>이상하다고 가짜가 아니고, 그럴듯하다고 진짜가 아니에요. 겉모습만 봐서는 몰라요.</p><p>그런데 AI가 그림만 만드는 게 아니에요.</p>` },
  { keep: 1, t: 'video', n: `<p>아까 그 도서관이에요. 이 그림을 다시 AI에게 주고 영상으로 만들어 달라고 했어요. 그 안으로 걸어 들어가 볼게요.</p><p class="do">4초 영상이 반복 재생됩니다. 두 번쯤 말없이 보여 주세요.</p><p>세상에 없는 건물인데, 진짜 다녀온 것 같죠?</p>` },
  { keep: 1, t: 'rule2', n: `<p>그럼 이 역량이 AI를 만나면 어떻게 될까요? 예전에는 역량에 노력을 더했어요. 이제는 역량에 AI를 <b>곱합니다.</b> 룰이 바뀐 거예요.</p>` },
  { keep: 1, t: 'mul', steps: 2, n: `<p>AI가 100이라고 해 볼게요. 내 역량이 10이면 1000이 돼요. 1이면 100이고요.</p><p class="do">→</p><p>그럼 0이면요? 0이에요. 아무리 좋은 AI를 쥐여 줘도 0이에요.</p><p><b>도면을 읽을 줄 모르면 0이에요.</b> 아까 문이 반대로 열려도 "와, 멋지다" 하고 넘어갔겠죠.</p>` },
  { keep: 1, t: 'poll', q: 9, n: `<p>그럼 아까 그 집으로 돌아가 볼게요. AI가 만든 이 집, 누구 거예요? 도면을 주고 시킨 우리 걸까요, 만든 AI 걸까요, 아니면 아직 우리 것이 아닐까요?</p><p class="do">→ 마감.</p><p>"우리 것"이 많다면: 자신감 좋아요. 그럼 틀린 여섯 군데도 우리가 책임져야겠네요?</p><p>"아직 아니다"가 많다면: 저는 이 답이 정말 좋아요. 뭐가 더 있으면 우리 것이 될까요?</p>` },
  { keep: 1, t: 'say', big: 'AI가 준 1000점은<br>아직 내 것이 아니에요', sub: '뜯어보고, 고치고, 내 말로 설명할 수 있을 때 내 것이 돼요', n: `<p>AI가 1000점짜리를 줘도 그대로 두면 아까 그 찻주전자 건물이에요. 그럴듯하지만 제 것이 아니죠.</p><p>여러분은 방금 AI가 만든 집을 도면과 하나씩 맞춰 보고, 틀린 데를 찾았어요. 그게 내 것으로 만드는 첫걸음이에요.</p>` },
  { t: 'say', on: 0, big: 'AI가 만든 대단한 결과물을<br><u>내 것으로 만드는 사람</u>', sub: '집에 가는 길에 불편한 공간 하나를 찍고, 질문 한 줄을 적어 보세요', n: `<p>AI가 도면을 그리는데 나는 왜 건축을 배울까요? AI가 만든 대단한 결과물은 앞으로 넘쳐날 거예요. 그러면 귀해지는 사람은 그걸 내 것으로 만드는 사람이에요.</p><p>AI 그림에는 이유가 없다고 했죠? <b>이유를 넣는 사람이 바로 여러분이에요.</b></p><p>오늘 할 일은 딱 하나예요. 집에 가는 길에 불편한 공간 하나를 찍고, 질문 한 줄을 적어 보세요. 고맙습니다.</p><p class="do">11시 40분. 질문 1개, 단체사진.</p>` },

  // 꺼 둔 장: 쓰고 싶으면 on: 0 을 on: 1 로 바꾸고 원하는 자리로 옮깁니다.
  { t: 'diff', on: 0, steps: 4, n: `<p>왼쪽은 AI가 처음 만든 도서관 그림이에요. 오른쪽은 그 그림을 다시 AI에게 주고 "이 안으로 걸어 들어가는 영상을 만들어 줘" 해서 나온 영상이고요. 그럼 당연히 같은 건물이어야 하죠? <b>이거, 같은 건물 맞아요?</b> 30초 동안 옆 친구와 다른 곳을 찾아보세요.</p><p class="do">손들고 말하게 한 뒤, →를 누를 때마다 하나씩 나옵니다.</p><p>AI는 자기가 만든 건물도 끝까지 지키지 못해요. 여러분이 그린 도면에는 유리문인데, 지어 놓고 보니 나무문이면요? 끝까지 같은 건물인지 지키는 사람이 필요해요.</p>` },
  { t: 'prob', on: 0, steps: 1, n: `<p>왜 이런 일이 생길까요? 여러분, 뒷말을 맞혀 보세요. "현관문을 열면, 가장 먼저 (    )이 보인다."</p><p class="do">답을 듣고 → 를 누릅니다.</p><p>신발장이죠? AI도 이렇게 해요. 맞는 것보다 그럴듯한 걸 골라요. 이 건물을 기억하는 게 아니라, 그럴듯한 다음 장면을 고르는 거예요. </p><p class="do">화면의 확률은 이해를 돕는 예시라고 꼭 말해 주세요.</p>` },
  { t: 'clip', on: 0, plain: 1, big: '그 눈은 어디서 생길까요?', sub: '유현준 건축가 · 셜록현준 11:50부터 12:29까지', url: 'https://www.youtube.com/watch?v=YRL6cOeVse0&t=710s', n: `<p>그럼 AI가 준 게 좋은지 나쁜지 알아보는 눈은 어디서 생길까요? 유현준 건축가의 말을 들어 볼게요.</p><p class="do">11:50부터 12:29까지 약 40초. 시간이 밀리면 건너뜁니다.</p><p>과제하고 지적받을 때 속상하죠? 공모전에서 떨어지면 더 속상하고요. 그런데 그게 바로 좋은 것과 나쁜 것을 가려내는 눈을 만드는 시간이래요.</p>` },
  { t: 'poll', on: 0, q: 7, side: 'lib', n: `<p>세 번째 질문이요. 이 도서관, 누구 거예요? 한 줄 쓴 저일까요, AI일까요, AI가 배운 수많은 건축가들일까요?</p><p class="do">→ 마감. 정답은 말하지 않습니다.</p><p>솔직히 저는 이걸 제 거라고 말하기가 좀 민망해요. 한 줄밖에 안 썼으니까요. 이따가 다시 물어볼게요.</p>` },
  { t: 'clip', on: 0, big: '몇 년 뒤에 다시 와', sub: '셜록현준, 12:58부터 13:21까지', url: 'https://www.youtube.com/watch?v=YRL6cOeVse0&t=778s', n: `<p class="do">노란 버튼을 눌러 12:58부터 13:21까지 약 20초만 보여 주고 이 화면으로 돌아옵니다. 인터넷이 느리면 말로 전합니다.</p><p>몇 년 뒤에 다시 오라고 하셨죠? 그래서… <b>AI가 다시 왔습니다.</b></p>` },
  { t: 'num', on: 0, a: '2주', b: '2시간', sub: '건물 10개 동의 납품용 도면을 만드는 시간', src: '디지털타임스, 써냅스 사례', n: `<p>도면도 마찬가지예요. 우리나라 한 회사는 건물 10개 동의 납품용 도면 만드는 일이 2주에서 2시간으로 줄었다고 해요.</p>` },
  { t: 'big', on: 0, a: '17%', sub: '“AI 덕분에 설계가 더 좋아졌다”고 답한 영국 건축사사무소 사람들', foot: '빨라진 것과 좋아진 것은 달라요', src: 'RIBA AI Report 2026을 소개한 Beale & Co 글', n: `<p>그런데 영국에서 건축가들에게 물었더니, AI 덕분에 설계가 더 좋아졌다고 답한 사람은 17%뿐이었어요.</p><p>빨라진 것과 좋아진 것은 다르다. 이거 하나만 기억해 두세요.</p><p class="do">강의 전에 RIBA 원문과 숫자를 한 번 맞춰 보세요.</p>` },
  { t: 'say', on: 0, big: '현장은 이런<br>신입을 원해요', sub: '스페이스에이디 최돈출 대표님', n: `<p>건축 현장에서 일하시는 최돈출 대표님께 여쭤볼게요. 신입에게 AI 잘 쓰는 것과 건축 기초, 뭘 먼저 보세요?</p><p class="do">2분</p>` },
].filter(x => x.on !== 0);

function mountDeck(root, bus, base = '../') {
  const $ = s => root.querySelector(s), L = SG.letters, esc = SG.esc;
  let i = 0, step = 0, timer = 0, list = [], closedList = {}, hide = new Set(), veil = new Set();
  let round = bus.demo ? 'DEMO' : SG.get('round', null); if (!round) { round = 'S' + Date.now(); SG.set('round', round); }
  if (!bus.demo) closedList = SG.get('closed-' + round, {});
  root.classList.add('deck');
  root.innerHTML = `<div class="stage"><div class="slide"></div><nav><button class="no" data-k="g" title="슬라이드 번호로 가기"></button><button data-k="n">대본</button><button data-k="f">전체 화면</button><button data-k="r">새 강의</button><button data-k="p" aria-label="이전">←</button><button data-k="x" aria-label="다음">→</button></nav><div class="jump" hidden></div></div><aside hidden></aside>`;
  const S = () => SLIDES[i], slide = $('.slide');
  const plan = `<svg class="plan" viewBox="0 0 700 620" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="9"><path d="M60 90H640V560H430M330 560H60V90M300 90V270M300 350V400H60M300 270H420M500 270H640M500 270V400"/></g><g fill="none" stroke="currentColor" stroke-width="2.5"><path d="M330 560V460A100 100 0 0 1 430 560M300 350H220A80 80 0 0 1 300 270M420 270V190A80 80 0 0 1 500 270"/><path d="M60 40H640M60 28V52M300 28V52M640 28V52M20 90V560M8 90H32M8 400H32M8 560H32" /></g><g class="q"><text x="170" y="300">왜?</text></g></svg>`;

  function html() {
    const s = S(), Q = SG.q[s.q];
    if (s.t === 'cover') return `<div class="cover"><div><p>세경고등학교 3D건축인테리어과</p><h1>AI가 도면을 그리는데,<br>나는 왜 건축을 배우지?</h1><p>12월 30일(수) 11:00 · FlowDX 이애진</p><div class="cq"><div class="qr"></div><p>먼저 들어와<br>기다려 주세요</p></div></div>${plan}</div>`;
    if (s.t === 'qr') return `<div class="join"><div class="qr"></div><div><h1>휴대폰 카메라로<br>비춰 주세요</h1><ol><li>아래에 뜨는 링크 누르기</li><li>닉네임 적기</li><li>입장하기</li></ol><p class="url">${SG.site.replace('https://', '')}</p></div></div>`;
    if (s.t === 'rule') return `<div class="rule"><h1>셋 중 진짜 건물은<br>딱 하나</h1><div class="abc"><b>A</b><b>B</b><b>C</b></div><p>나머지 둘은 AI가 만들었어요. 휴대폰으로 골라 주세요.</p></div>`;
    if (s.t === 'photo') return `<div class="photo ${step ? 'done' : ''}"><h2>${Q.title}</h2><div class="three">${Q.img.map((n, k) => `<figure class="${k === s.a ? 'real' : 'ai'}"><div class="im"><img src="${base}img/${n}.jpg" alt="보기 ${L[k]}"><b>${L[k]}</b>${step ? `<em>${k === s.a ? '진짜' : 'AI'}</em>` : ''}</div><div class="bar"><i></i></div><figcaption></figcaption></figure>`).join('')}</div>${step ? `<div class="ans"><p><strong>${s.name}</strong> ${s.say}<small>${s.where}</small></p><button class="pick">정답자 중 추첨하기</button><p class="cr">${s.credit}. 다른 두 장은 제미나이로 만든 이미지.</p></div>` : live()}</div>`;
    if (s.t === 'one') return `<div class="one ${step > 1 ? 'done' : ''}"><img src="${base}img/lib.jpg" alt="바닷가 언덕 위 작은 도서관"><div><h2>${step > 1 ? 'AI가 만들었어요' : Q.title}</h2>${step > 1 ? `<p class="line">바닷가 언덕 위에 있는 작은 도서관을 실제 건축 사진처럼 그려줘.</p>` : ''}${bars(Q.o, step > 1 ? s.a : null)}${step > 1 ? '' : step ? '<p class="live">여러분은 이렇게 골랐어요</p>' : live()}</div></div>`;
    if (s.t === 'poll' && s.side) return `<div class="one"><img src="${base}img/${s.side}.jpg" alt=""><div><h2>${Q.title}</h2>${bars(Q.o, null)}${step ? '<p class="live">이따가 다시 물어볼게요</p>' : live()}</div></div>`;
    if (s.t === 'poll') return `<div class="poll ${s.cmp && step ? 'cmp' : ''}"><h2>${Q.title}</h2>${s.cmp && step ? cmp(Q.o, s.cmp) : bars(Q.o, null) + (step ? (s.q === 6 ? '<p class="live">마칠 때 똑같이 다시 물어볼게요</p>' : '') : live())}</div>`;
    if (s.t === 'text') return `<div class="text ${s.q === 16 ? 'long' : ''}"><h2>${Q.title}</h2><div class="chips"></div>${step ? `<p class="live">${s.end || '이따가 여러분이 직접 바꿀 곳이에요'}</p>` : live()}</div>`;
    if (s.t === 'clip') return `<div class="say"><h1>${s.plain ? s.big : '“' + s.big + '”'}</h1><p>${s.sub}</p><a class="yel" href="${s.url}" target="_blank" rel="noopener">영상 열기</a></div>`;
    if (s.t === 'video') return `<div class="vid"><video src="${base}img/lib.mp4" poster="${base}img/lib1.jpg" autoplay muted loop playsinline></video><p>AI가 만든 그림을, AI가 영상으로 만들었어요</p></div>`;
    if (s.t === 'num') return `<div class="num"><p>${s.sub}</p><h1>${s.a}<i>→</i><u>${s.b}</u></h1><small>출처: ${s.src}</small></div>`;
    if (s.t === 'big') return `<div class="num"><h1 class="xl"><u>${s.a}</u></h1><p>${s.sub}</p><h2>${s.foot}</h2><small>출처: ${s.src}</small></div>`;
    if (s.t === 'turn') return `<div class="turn ${step ? 'on' : ''}"><div><p>보통은 이렇게 해요</p><ul>${s.li.map(x => `<li>${x}</li>`).join('')}</ul></div><h1><u>${s.big}</u></h1><h2 class="${step > 1 ? 'on' : ''}">AI는 대답은 잘해요.<br>하지만 <em>질문은 내가</em> 해야 해요.</h2></div>`;
    if (s.t === 'quote') return `<div class="quo"><h1>“${s.ko}”</h1><h2 lang="en">“${s.en}”</h2><p>${s.who} <a href="${s.url}" target="_blank" rel="noopener">인터뷰 보기</a></p></div>`;
    if (s.t === 'know') return `<div class="know"><h2>AI에게 하는 질문을 뭐라고 할까요?</h2><div class="${step > 1 ? 'ok' : ''}">${s.cho.map((c, k) => `<b>${step > 1 ? s.word[k] : step ? c : '?'}</b>`).join('')}</div></div>`;
    if (s.t === 'tips') return `<div class="tips"><h2>프롬프트 잘 쓰는 법, 세 가지</h2><ol>${s.li.map(([a, b, c], k) => `<li><b>${k + 1}</b><div><h3>${a}${b ? `<small>${b}</small>` : ''}</h3><p>${c}</p></div></li>`).join('')}</ol></div>`;
    if (s.t === 'tip1') return `<div class="tip"><h2 class="tipH"><b>1</b>정확하게 말하기</h2><div class="bad"><p>“멋진 집 그려 줘”</p><small>방은 몇 개? 누가 살아? AI가 알아서 정해요</small></div><div class="good ${step ? 'on' : 'off'}"><p>“<u>방 3개</u>, <u>4명이 살</u> 집을 <u>위에서 본 모습</u>으로 그려 줘”</p><ul><li>무엇을</li><li>누가</li><li>어떻게</li></ul></div></div>`;
    if (s.t === 'tip2') return `<div class="tip two2"><figure><img src="${base}img/q1c.jpg" alt="커다란 바위 사이에 지은 집"></figure><div><h2 class="tipH"><b>2</b>거꾸로 물어보기 <small>리버스 프롬프트</small></h2><p class="say1">“이런 사진을 만들려면 뭐라고 써야 해?”</p><div class="${step ? 'on' : 'off'}"><small>AI가 써 준 프롬프트</small><p>풀이 자란 언덕 위, 커다란 바위 사이에 끼어 있는 작은 돌집. 붉은 기와지붕, 구름 낀 하늘. 실제 건축 사진처럼.</p></div></div></div>`;
    if (s.t === 'back') return `<div class="back"><h2 class="tipH"><b>3</b>나에게 물어보게 하기 <small>메타 프롬프트</small></h2><p>“${s.ask}”</p><h2>AI가 이렇게 되물었어요</h2><ul>${s.li.map(x => `<li>${x}</li>`).join('')}</ul><h1 class="${step ? 'on' : 'off'}"><u>알아야 대답할 수 있어요</u></h1></div>`;
    if (s.t === 'level') return `<div class="level"><h2>여러분이 지금 건축을 배우는 이유</h2><ol>${s.li.map(([a, b], k) => `<li class="${k < step ? 'on' : 'off'}"><b>${a}</b><p>${b}</p></li>`).join('')}</ol></div>`;
    if (s.t === 'ex1') return `<div class="tip ex"><h2 class="tipH"><b>묻기</b></h2><div class="bad ${1 ? 'on' : 'off'}"><small>건축을 배우기 전</small><p>“햇빛 잘 드는 예쁜 2층 카페 그려 줘”</p></div><div class="good ${step ? 'on' : 'off'}"><small>건축을 배운 뒤</small><p>“<u>남향</u>에 <u>통창</u>을 내고, <u>층고 4m</u>인 2층 카페 그려 줘”</p></div><h1 class="${step > 1 ? 'on' : 'off'}"><u>아는 말이 많을수록, 더 정확하게 물을 수 있어요</u></h1></div>`;
    if (s.t === 'ex2') return `<div class="tip ex"><h2 class="tipH"><b>알아듣기</b></h2><p class="me"><small>AI</small>“남향 통창은 여름에 더워요. <u>처마</u>를 길게 빼면 어때요?”</p><div class="bad ${1 ? 'on' : 'off'}"><small>건축을 배우기 전</small><p>“처마? 몰라, 알아서 해 줘”</p></div><div class="good ${step ? 'on' : 'off'}"><small>건축을 배운 뒤</small><p>“좋아. 여름 해는 가리고, 겨울 햇빛은 들어오게 해 줘”</p></div><h1 class="${step > 1 ? 'on' : 'off'}"><u>알아들어야, 대화가 이어져요</u></h1></div>`;
    if (s.t === 'ex3') return `<div class="tip ex"><h2 class="tipH"><b>찾아내기</b> AI가 카페를 그려 줬어요</h2><div class="cf">${cafe(step > 1)}<div><div class="bad ${step ? 'on' : 'off'}"><small>건축을 배우기 전</small><p>“우와, 멋지다!”</p></div><div class="good ${step > 1 ? 'on' : 'off'}"><small>건축을 배운 뒤</small><p>“어? 2층에 어떻게 올라가지?”</p></div></div></div><h1 class="${step > 2 ? 'on' : 'off'}"><u>알아야, 빠진 게 보여요</u></h1></div>`;
    if (s.t === 'path') return `<div class="path"><h2>선배들은 이런 길로 갔어요</h2><div class="hd"><i></i><span>AI가 하는 일</span><span>여러분이 하는 일</span></div><ul>${s.li.map(([a, b, c], k) => `<li><b>${a}</b><p class="${k < step ? 'on' : 'off'}">${b}</p><p class="me2 ${k < step ? 'on' : 'off'}">${c}</p></li>`).join('')}</ul><h1 class="${step > 3 ? 'on' : 'off'}"><u>어느 길로 가든, 마지막 확인은 사람이 해요</u></h1></div>`;
    if (s.t === 'mat') return `<div class="mat"><h1>그 수준은 어디서 쌓일까요?</h1><div class="on"><ul>${s.li.map(x => `<li>${x}</li>`).join('')}</ul></div><h2 class="${step ? 'on' : 'off'}"><u>전부 내 실력이 돼요</u></h2></div>`;
    if (s.t === 'secret') return `<div class="match secret"><p>마지막으로, 비밀 하나</p><h1 class="${step ? 'on' : 'off'}">이 강의도<br>AI랑 만들었어요</h1><div class="${step > 1 ? 'on' : 'off'}"><b><u>건축은, 여러분이 할 수 있어요</u></b></div></div>`;
    if (s.t === 'frames') return `<div class="frames"><h2 class="${step ? 'on' : 'off'}">AI가 만든 대단한 결과물을 <u>내 것으로 만드는 사람</u></h2><div>${s.f.map(([i, y, t]) => `<figure><img src="${base}img/${i}.jpg" alt="${t}"><b>${y}</b><p>${t}</p></figure>`).join('')}<figure class="${step ? 'on' : 'off'}"><div></div><b>20__</b><p>지은 사람</p></figure></div></div>`;
    if (s.t === 'match') return `<div class="match"><p>질문을 잘하면,</p><h1>대답도 맞을까?</h1><div class="${step ? 'on' : 'off'}"><b><u>“도면과 똑같이 해 줘”</u></b></div></div>`;
    if (s.t === 'plan') return `<div class="planS"><figure><img src="${base}img/plan.jpg" alt="방 세 개짜리 아파트 평면도"></figure><div><h2>도면을 주면,<br>그대로 지어 줄까?</h2><ol><li><b>도면</b> 저장하기</li><li><b>문장</b> 복사하기</li><li>제미나이에 둘 다 넣기</li></ol>${clock()}<p>2~3명이 휴대폰 한 대로</p></div></div>`;
    if (s.t === 'spot') { const k = step - 1, dot = (a, b) => s.d.slice(0, Math.max(0, k)).map((x, j) => `<i class="${j === k - 1 ? 'now' : ''}" style="left:${x[a]}%;top:${x[b]}%">${j + 1}</i>`).join(''); return `<div class="spot"><h2>${k > 0 ? `<u>${k}. ${s.d[k - 1][0]}</u>` : 'AI가 도면대로 지었을까요?'}</h2><div><figure><img src="${base}img/plan.jpg" alt="우리가 준 평면도"><figcaption>우리가 준 도면</figcaption>${dot(1, 2)}</figure><figure><img src="${base}img/apt3d.jpg" alt="AI가 만든 3D 집"><figcaption>AI가 만든 집</figcaption>${dot(3, 4)}</figure></div>${step ? `<div class="sum">${Q.o.map((t, j) => `<div><span>${t} <b>${list.filter(x => x.a === j).length}명</b></span></div>`).join('')}</div>` : live()}</div>`; }
    if (s.t === 'hill') { const by = (n, u) => `사진 ${n}, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>, 위키미디어 공용 (일부만 자름)`; return `<div class="hill"><figure><img src="${base}img/hill.jpg" alt="하늘에서 본 코펜힐, 비스듬한 초록 지붕과 굴뚝"><b>지붕은 스키장</b><small>${by('Bob Collowân')}</small></figure><figure><img src="${base}img/climb.jpg" alt="코펜힐 옆면의 높은 클라이밍 벽"><b>옆면은 클라이밍 벽</b><small>${by('Kallerna')}</small></figure><div><h2>제일 싫은 곳이, 제일 가고 싶은 곳으로</h2><a class="yel" href="${s.url}" target="_blank" rel="noopener">영상 열기</a><p>유튜브 원숨이 | 원리가 숨어있는 이야기<br>일부 장면은 AI로 재구성</p></div></div>`; }
    if (s.t === 'full') return `<div class="full"><img src="${base}img/${s.photo}.jpg" alt="${s.alt || '소각장 지붕에서 스키를 타는 사람, 뒤로 연기가 나는 굴뚝'}"><h1><u>${s.real}</u></h1><p>${s.where}</p><small>${s.credit}</small></div>`;
    if (s.who && step < 2) return `<div class="plant"><div>${step ? `<p class="lead">${s.whoSub}</p><h1 class="nm"><u>${s.who}</u></h1>` : `<h1>${s.lead}</h1>`}</div>${plant(0)}</div>`;
    if (s.t === 'plant') return `<div class="plant"><div>${s.q ? (step > 1 ? `<h1 class="ask1"><u>${s.sub}</u></h1>` : `<h1>${s.big}</h1>` + bars(Q.o, null) + (step ? '' : live())) : `<h1>${s.big}</h1><p>${s.sub}</p>`}${s.url ? `<a class="yel" href="${s.url}" target="_blank" rel="noopener">영상 열기</a><small>${s.src}</small>` : ''}</div>${plant(s.ski)}</div>`;
    if (s.t === 'recall') { const t = top(); return `<div class="say"><p>아까 여러분이 고른 곳</p><h1>${t.length ? t.slice(0, 3).map(esc).join(', ') : '우리 학교에서<br>아무도 안 가는 곳'}</h1><p>여기를 일부러 가고 싶은 곳으로 바꿔 봐요</p></div>`; }
    if (s.t === 'make') return `<div class="mkS"><div><h1>아무도 안 가는 곳을<br>바꿔 보세요</h1><ol><li><b>어디를?</b> 체육관 뒤 구석</li><li><b>무엇으로?</b> 햇볕 드는 낮잠 자리</li><li><b>누가, 언제?</b> 점심시간에 5명이</li></ol><p>2~3명이 휴대폰 한 대로. 빈칸을 채우고 복사하세요.</p></div>${clock()}</div>`;
    if (s.t === 'how') return `<div class="how"><img src="${base}img/canvas.jpg" alt="제미나이 더하기 메뉴에서 Canvas를 고르는 화면"><div><h2>제미나이 캔버스로 만들기</h2><ol><li>입력창의 <b>＋</b> 누르기</li><li><b>Canvas</b> 고르기</li><li>붙여 넣고 보내기</li><li>마음에 안 드는 곳 <b>하나만</b> 고치기</li><li><b>공유</b>로 링크 복사해서 올리기</li></ol>${clock()}</div></div>`;
    if (s.t === 'gallery') return `<div class="text"><h2>우리가 바꾼 학교</h2><div class="chips gal"></div><p class="live"><b class="cnt">0</b>팀이 올렸어요</p></div>`;
    if (s.t === 'diff') { const D = ['나무 데크가 풀밭과 돌길로', '유리문이 큰 나무문으로', '사람과 벤치, 간판이 사라짐', '바위 해안이 완만한 해변으로']; return `<div class="diff"><h2>같은 건물 맞아요?</h2><div><figure><img src="${base}img/lib.jpg" alt="처음 만든 도서관 이미지"><figcaption>① AI가 만든 그림</figcaption></figure><figure><img src="${base}img/lib1.jpg" alt="영상의 첫 장면"><figcaption>② 그 그림으로 AI가 만든 영상</figcaption></figure></div><ul>${D.map((d, k) => `<li class="${k < step ? 'on' : ''}">${d}</li>`).join('')}</ul></div>`; }
    if (s.t === 'ask') return `<div class="ask ${step ? 'on' : ''}"><p>질문을 바꿔 볼까요?</p><h1>“${s.a}”</h1><h1>“${s.b}”</h1></div>`;
    if (s.t === 'build') return `<div class="build"><h2>진짜로 지어야 한다면, 뭐부터 물어볼래요?</h2><div><figure><img src="${base}img/q2b.jpg" alt="${Q.alt}">${step ? `<ul>${['저 긴 주둥이는 뭐가 받치지?', '손잡이 안은 비었나?', '불나면 어디로 나가지?'].slice(0, step).map(t => `<li>${t}</li>`).join('')}</ul>` : ''}</figure><div class="qs"><div class="chips"></div>${step ? '' : live()}</div></div></div>`;
    if (s.t === 'why') return `<div class="why"><figure><img src="${base}img/q2b.jpg" alt="AI가 만든 찻주전자 모양 건물"></figure><div><h1>AI는 왜<br>안 물어봤을까?</h1><div class="${step > 0 ? 'on' : ''}"><small>AI에게 시킨 말</small><p>찻주전자 모양으로 지은 7층 사무실 건물. 창문이 줄지어 있고 앞에는 주차장과 자동차가 있어. 맑은 날 길가에서 찍은 평범한 사진처럼.</p></div><h2 class="${step > 1 ? 'on' : ''}"><u>시킨 것만 했으니까요</u></h2></div></div>`;
    if (s.t === 'vs') { const V = [['지을 수 있어?', '1997년, 7층으로 지었어요'], ['왜 이렇게 생겼어?', '바구니 만드는 회사라서'], ['누가 책임져?', '건축회사 NBBJ가 설계했어요']]; return `<div class="vs"><div><i></i><figure><img src="${base}img/q2a.jpg" alt="진짜 있는 바구니 모양 건물"><figcaption>진짜</figcaption></figure><figure><img src="${base}img/q2b.jpg" alt="AI가 만든 찻주전자 모양 건물"><figcaption>AI</figcaption></figure>${V.map(([q, a], k) => `<b>${q}</b><p class="${k < step ? 'on' : ''}">${a}</p><p class="q ${k < step ? 'on' : ''}">?</p>`).join('')}</div><h2 class="${step > 3 ? 'on' : ''}"><u>진짜 건물에는 이유가 있어요</u></h2></div>`; }
    if (s.t === 'who') return `<div class="say who"><h1>그럼 누가<br>물어봐야 할까요?</h1><h2 class="${step ? 'on' : ''}"><u>건축을 배우는 여러분</u></h2><p class="${step ? 'on' : ''}">뭘 넣어야 하는지 알고, 정말 괜찮은지 확인할 수 있는 사람</p></div>`;
    if (s.t === 'prob') return `<div class="prob"><h1>현관문을 열면 가장 먼저<br><u>${step ? '신발장' : '&nbsp;?&nbsp;'}</u>이 보인다</h1><div class="${step ? 'on' : ''}">${[['신발장', 78], ['거울', 14], ['계단', 6], ['수영장', 2]].map(([t, n]) => `<p><span>${t}</span><i style="width:${step ? n * .7 : 0}%"></i><b>${n}%</b></p>`).join('')}</div><small>이해를 돕기 위한 예시 숫자예요. 실제 값은 AI마다 달라요.</small></div>`;
    if (s.t === 'rule2') return `<div class="eq"><p>예전</p><h1>역량 + 노력</h1><p>지금</p><h1>(역량 <u>× AI</u>) + 노력</h1></div>`;
    if (s.t === 'mul') return `<div class="eq mul">${[[10, 1000], [1, 100], [0, 0]].map(([a, r], k) => `<h1 class="${k <= step ? 'on' : ''} ${a ? '' : 'z'}"><span>${a}</span><i>× 100</i><b>= ${r}</b></h1>`).join('')}<p>역량 × AI</p></div>`;
    if (s.t === 'check') return `<div class="chk"><h2>${s.title}</h2><ol>${s.li.map(x => `<li>${x}</li>`).join('')}</ol></div>`;
    return `<div class="say"><h1>${s.big}</h1><p>${s.sub}</p></div>`;
  }
  // 2층 카페 단면 그림: 일부러 계단을 뺐습니다.
  const cafe = hit => { const man = (x, y) => `<g transform="translate(${x} ${y})" fill="#10243f"><circle cx="0" cy="-74" r="13"/><path d="M-13 0V-36Q-13-58 0-58Q13-58 13-36V0Z"/></g>`, tb = (x, y) => `<path d="M${x} ${y}V${y - 34}M${x - 34} ${y - 36}H${x + 34}" stroke="#10243f" stroke-width="7"/>`, win = y => `<path d="M530 ${y}V${y - 136}" stroke="#5aa9e6" stroke-width="16"/>`; return `<svg viewBox="0 0 700 520" role="img" aria-label="계단이 없는 2층 카페 그림"><circle cx="640" cy="62" r="34" fill="#ffd43b"/><path d="M100 480V130H530V480Z" fill="#eef4fc"/><g fill="none" stroke="#164a9c" stroke-width="13"><path d="M100 480V130M62 126H620M100 305H530M20 484H690"/></g>${win(298)}${win(474)}${man(200, 298)}${tb(262, 298)}${man(324, 298)}${man(150, 477)}<path d="M185 477V428H270V477" fill="#a9bbd6"/>${hit ? '<path d="M500 478V444H462V410H424V376H386V342H348V308" fill="none" stroke="#e2412e" stroke-width="10" stroke-dasharray="16 11"/><text x="352" y="452" text-anchor="middle" font-size="110" font-weight="700" fill="#e2412e">?</text>' : ''}</svg>`; };
  const clock = () => `<button class="clk">${mmss()}</button>`;
  let left = 7 * 60, run = 0; const mmss = () => String(Math.max(0, left) / 60 | 0).padStart(2, '0') + ':' + String(Math.max(0, left) % 60).padStart(2, '0');
  const top = () => { const m = new Map(); (closedList[5] || []).forEach(x => { const k = String(x.a).replace(/\s/g, ''); if (hide.has(k)) return; const o = m.get(k) || { t: x.a, n: 0 }; o.n++; m.set(k, o); }); return [...m.values()].sort((a, b) => b.n - a.n).map(o => o.t); };
  const cmp = (o, q0) => { const f = l => o.map((t, k) => (l || []).filter(x => x.a === k).length), A = f(closedList[q0]), B = f(list), M = Math.max(1, ...A, ...B); return `<div class="two"><p><i class="was"></i>처음 <i class="now"></i>지금</p>${o.map((t, k) => `<div><span>${t}</span><div><i class="was" style="width:${A[k] / M * 90}%"></i><b>${A[k]}명</b></div><div><i class="now" style="width:${B[k] / M * 90}%"></i><b>${B[k]}명</b></div></div>`).join('')}</div>`; };
  const plant = ski => `<svg viewBox="0 0 760 640" role="img" aria-label="${ski ? '지붕이 스키장이 된 소각장 그림' : '소각장 그림'}"><g fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round"><path d="${ski ? 'M60 560V470L620 150V560Z' : 'M60 560V300H620V560Z'}" fill="#ffffff1c"/><path d="M520 ${ski ? 205 : 300}V70H580V${ski ? 172 : 300}"/><path d="M20 560H740"/></g><g stroke="#fff" stroke-width="3" fill="none">${[130, 210, 290, 370, 450, 530].map(x => `<path d="M${x} 560V${ski ? 480 - (x - 60) * .571 + 40 : 340}"/>`).join('')}<path d="M540 50c-20-22 26-26 6-48M572 52c-20-22 26-26 6-48"/></g>${ski ? `<path d="M60 462L620 142" stroke="#ffd43b" stroke-width="18"/>${[[190, 380], [330, 300], [470, 220]].map(([x, y]) => `<g transform="translate(${x} ${y - 32}) rotate(-30)" stroke="#ffd43b" stroke-width="7" stroke-linecap="round"><circle r="9" cy="-34" fill="#ffd43b" stroke="none"/><path d="M0-22L4 0L-6 20M-30 24H26M4-14L20-2"/></g>`).join('')}` : ''}</svg>`;
  const live = () => `<p class="live"><b class="cnt">0</b>명이 ${['text', 'build'].includes(S().t) ? '적었어요' : '골랐어요'}</p>`;
  const bars = (o, a) => `<div class="bars">${o.map((t, k) => `<div class="${a === k ? 'right' : ''}"><span>${t}</span><div class="bar"><i></i></div><strong></strong></div>`).join('')}</div>`;

  function tally() {
    const s = S(), Q = SG.q[s.q]; if (!Q) return;
    const v = list, c = $('.cnt'); if (c) c.textContent = v.length;
    if (s.free) { const g = $('.gal'); if (g) g.innerHTML = v.filter(x => bus.demo || SG.link(x.a) === x.a).map(x => bus.demo ? `<button>${esc(x.n)}</button>` : `<a href="${esc(x.a)}" target="_blank" rel="noopener">${esc(x.n || '우리 팀')}</a>`).join('') || '<p class="empty">작품을 올리면 여기에 보여요</p>'; return; }
    if (s.cmp && step) return;
    if (s.t === 'text' || s.t === 'build') {
      const m = new Map(); v.forEach(x => { const t = String(x.a).trim(), k = t.replace(/\s/g, ''); if (!k || hide.has(k)) return; const o = m.get(k) || { t, n: 0, w: [] }; o.n++; if (x.n && !veil.has(x.d)) o.w.push(x.n); m.set(k, o); });
      $('.chips').innerHTML = (s.t === 'build' || s.q === 16 ? [...m].reverse() : [...m].sort((a, b) => b[1].n - a[1].n)).slice(0, 40).map(([k, o]) => `<button data-h="${esc(k)}" style="--n:${Math.min(o.n, 6)}">${esc(o.t)}${o.n > 1 ? `<b>${o.n}</b>` : ''}${o.w.length ? `<small>${esc(o.w.slice(0, 3).join(', '))}${o.w.length > 3 ? ` 외 ${o.w.length - 3}명` : ''}</small>` : ''}</button>`).join('') || '<p class="empty">답이 올라오면 여기에 보여요</p>';
      return;
    }
    // 마감 전에는 어느 쪽이 많은지 숨겨서, 앞 사람 답을 따라 고르지 않게 합니다.
    const show = step || s.t === 'poll', box = s.t === 'photo' ? root.querySelectorAll('figure') : root.querySelectorAll('.bars>div');
    box.forEach((e, k) => { const n = v.filter(x => x.a === k).length; e.querySelector('i').style.width = show && v.length ? n / v.length * 100 + '%' : 0; (e.querySelector('figcaption') || e.querySelector('strong')).textContent = show ? n + '명' : ''; names(e, k, show); });
    root.querySelectorAll('.sum>div').forEach((e, k) => names(e, k, 1));
  }
  // 누가 골랐는지: 칸에 들어가는 만큼 닉네임을 보여 주고, 누르면 모두 크게 보여 줍니다.
  const named = k => list.filter(x => x.a === k && !veil.has(x.d));
  function names(e, k, show) {
    if (SG.q[S().q].anon) return; let w = e.querySelector('.wn'); if (!w) { w = document.createElement('button'); w.className = 'wn'; w.dataset.w = k; w.title = '누르면 크게 보여요'; e.append(w); }
    const l = show ? named(k).map(x => x.n || '이름 없음') : [], put = n => { w.innerHTML = l.slice(0, n).map(t => `<span>${esc(t)}</span>`).join('') + (n < l.length ? `<b>외 ${l.length - n}명</b>` : ''); };
    w.style.visibility = l.length ? '' : 'hidden'; let n = l.length; put(n); while (n > 0 && w.scrollHeight > w.clientHeight + 2) put(--n);
  }
  function openNames(k) {
    const Q = SG.q[S().q], l = named(k);
    jump.innerHTML = `<div class="nmH"><h2>${Q.o ? Q.o[k] : L[k]} <u>${list.filter(x => x.a === k).length}명</u></h2><button data-k="z">닫기</button></div><div class="nmL">${l.map(x => `<button data-v="${esc(x.d)}" data-w2="${k}" title="누르면 이 이름을 가려요">${esc(x.n || '이름 없음')}</button>`).join('')}</div>`;
    jump.hidden = false;
  }
  function draw() {
    slide.innerHTML = html(); slide.dataset.t = S().t; $('.no').textContent = S().keep ? '보관 ' + (i + 1) : (i + 1) + ' / ' + SLIDES.filter(x => !x.keep).length; SG.set(bus.demo ? 'pos-demo' : 'pos', { i, at: Date.now() });
    $('aside').innerHTML = `<h3>대본</h3>` + S().n;
    slide.querySelectorAll('.qr').forEach(e => { if (window.QRCode) new QRCode(e, { text: SG.site, width: 480, height: 480, colorDark: '#10243f', colorLight: '#ffffff' }); });
    tally();
  }
  async function pull() { const s = S(), q = s.q, at = i; if (!q || step) return; try { const l = sgLatest(await bus.ans(round, q)); if (at === i && !step) { list = l; tally(); } off(false); } catch (e) { off(true); } }
  const off = b => root.classList.toggle('off', b);
  async function ctl(o) { try { await bus.send('sg_ctl', { r: round, ...o }); off(false); } catch (e) { off(true); } }
  function enter() {
    clearInterval(timer); const s = S(); list = [];
    if (s.q && !s.free && !['build', 'one', 'photo'].includes(s.t) && closedList[s.q]) { step = 1; list = closedList[s.q]; }
    draw();
    if (s.q && !step) { ctl({ q: s.q, s: 'open' }); pull(); timer = setInterval(pull, bus.demo ? 400 : 1800); if (bus.demo && bus.fake) bus.fake(round, s.q, s.a); }
    else if (!s.q) ctl({ q: 0, s: 'wait' });
  }
  async function close() {
    const s = S(); clearInterval(timer);
    try { list = sgLatest(await bus.ans(round, s.q)); } catch (e) { off(true); }
    step = 1; closedList[s.q] = list; if (!bus.demo) SG.set('closed-' + round, closedList);
    ctl({ q: s.q, s: 'closed', ...(s.a != null && s.t !== 'one' ? { a: s.a, t: s.name + ', ' + s.where } : {}) }); draw();
  }
  function go(d) {
    if (d > 0 && S().q && !S().free && !step) return close();
    if (d > 0 && S().steps && step < S().steps) { step++; if (S().t === 'one') ctl({ q: S().q, s: 'closed', a: S().a, t: '한 줄로 만든 이미지' }); return draw(); }
    const n = i + d; if (n < 0 || n >= SLIDES.length || (d > 0 && SLIDES[n].keep && !S().keep)) return; i = n; step = 0; enter();
  }
  // 추첨 돌림판: 정답자 이름이 돌다가 한 명에서 멈춥니다. 이번 강의에서 이미 당첨된 사람은 빼고 돌립니다.
  let won = bus.demo ? [] : SG.get('won-' + round, []), spin = 0;
  function pick() {
    if (spin) return; const s = S(), all = list.filter(x => x.a === s.a && !veil.has(x.d)), nm = x => x.n || '이름 없음';
    const ok = all.filter(x => !won.includes(x.d)).map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]), N = ok.length;
    jump.hidden = false;
    const head = `<div class="nmH"><h2>${esc(SG.q[s.q].title)} 정답자 ${all.length}명</h2><button data-k="z">닫기</button></div>`;
    if (!N) return void (jump.innerHTML = head + `<div class="luck"><h1>${all.length ? '정답자가 모두 당첨됐어요' : '정답자가 없어요'}</h1></div>`);
    const k = Math.floor(Math.random() * N), w = ok[k], A = 360 / N, C = ['#164a9c', '#ffd43b', '#dbe6f7'], fs = Math.min(40, 2000 / N), pt = d => [400 + 390 * Math.cos(d * Math.PI / 180), 400 + 390 * Math.sin(d * Math.PI / 180)].map(v => v.toFixed(1));
    const seg = ok.map((x, j) => { const c = N % 3 === 1 && j === N - 1 && N > 1 ? 1 : j % 3, size = Math.min(fs, 270 / Math.max(3, [...nm(x)].length));
      return (N === 1 ? `<circle cx="400" cy="400" r="390" fill="${C[1]}"/>` : `<path d="M400 400L${pt((j - .5) * A)}A390 390 0 ${A > 180 ? 1 : 0} 1 ${pt((j + .5) * A)}Z" fill="${C[c]}" stroke="#fff" stroke-width="2"/>`) + `<text transform="rotate(${j * A} 400 400)" x="774" y="400" dy=".35em" text-anchor="end" font-size="${size}" fill="${c || N === 1 ? '#10243f' : '#fff'}">${esc(nm(x))}</text>`; }).join('');
    jump.innerHTML = head + `<div class="roul"><div><svg viewBox="0 0 800 800" aria-hidden="true"><g>${seg}</g><circle cx="400" cy="400" r="46" fill="#fff" stroke="#10243f" stroke-width="8"/></svg><i></i></div><div class="luck"><p>누가 될까요?</p><h1></h1></div></div>`;
    // 바늘은 오른쪽(0도). 뽑힌 칸이 그 자리에 오도록 여러 바퀴 돌린 뒤 멈춥니다.
    const to = 360 * 7 - k * A + (Math.random() - .5) * A * .7, box = jump.querySelector('.luck'), at = i, r0 = round;
    const g = jump.querySelector('g'), an = g.animate([{ transform: 'rotate(0deg)' }, { transform: `rotate(${to}deg)` }], { duration: 6000, easing: 'cubic-bezier(.12,.7,.12,1)', fill: 'forwards' });
    spin = 1;
    an.finished.then(() => {
      spin = 0; if (jump.hidden || !box.isConnected || at !== i || r0 !== round) return;
      won.push(w.d); if (!bus.demo) SG.set('won-' + round, won);
      box.className = 'luck end'; box.innerHTML = `<p>당첨!</p><h1 style="--c:${Math.max(3, [...nm(w)].length)}">${esc(nm(w))}</h1><button class="pick">한 명 더 뽑기</button>`;
      ctl({ q: s.q, s: 'closed', a: s.a, t: s.name + ', ' + s.where, w: w.d });
    }).catch(() => { spin = 0; });
  }
  const notes = () => { const a = $('aside'); a.hidden = !a.hidden; };
  // 번호로 가기: 번호를 누르거나 숫자를 치면 목록이 열립니다.
  const NAME = { cover: '표지', qr: 'QR로 들어오기', video: '도서관 영상', build: '찻주전자, 뭐부터 물어볼래요?', why: 'AI는 왜 안 물어봤을까?', who: '그럼 누가 물어봐야 할까요?', vs: '바구니 건물과 찻주전자 건물', hill: '지붕은 스키장, 옆면은 클라이밍 벽', know: '초성퀴즈: 프롬프트', level: '건축을 배우는 이유: 묻기, 알아듣기, 찾아내기', ex1: '묻기: 카페 문장 비교', ex2: '알아듣기: 처마를 빼면 어때요?', ex3: '찾아내기: 2층 카페에 빠진 것', path: '선배들은 이런 길로 갔어요', mat: '그 수준은 어디서 쌓일까요?', tips: '프롬프트 잘 쓰는 법, 세 가지', tip1: '① 정확하게 말하기', tip2: '② 거꾸로 물어보기', back: '③ 나에게 물어보게 하기', secret: '비밀: 이 강의도 AI랑 만들었어요', frames: '빈 액자: 내 것으로 만드는 사람', match: '질문을 잘하면, 대답도 맞을까?', plan: '실습: 도면을 주면, 그대로 지어 줄까?', spot: '도면대로 지었을까? 다른 곳 찾기', make: '실습 1: 빈칸 채우기', how: '실습 2: 제미나이 캔버스', gallery: '실습 3: 우리가 바꾼 학교', rule: '셋 중 진짜 하나', rule2: '역량 × AI', mul: '10, 1, 0 × 100' };
  const title = x => String(NAME[x.t] || x.big || x.real || x.ko || x.b || x.title || (SG.q[x.q] || {}).title || '').replace(/<br>/g, ' ').replace(/<[^>]+>/g, '');
  const jump = $('.jump');
  function openJump(d) {
    jump.innerHTML = `<form><label>몇 번으로 갈까요? <input inputmode="numeric" maxlength="2" value="${d || ''}" autocomplete="off"></label><button>가기</button><button type="button" data-k="z">닫기</button></form><ol style="grid-template-rows:repeat(${Math.ceil(SLIDES.length / 3)},auto)">${SLIDES.map((x, k) => `<li><button data-g="${k}" class="${k === i ? 'on' : ''}"><b>${k + 1}</b>${x.keep ? '[보관] ' : ''}${title(x)}</button></li>`).join('')}</ol>`;
    jump.hidden = false; const f = jump.querySelector('input'); f.focus(); f.setSelectionRange(9, 9);
    jump.querySelector('form').onsubmit = e => { e.preventDefault(); const n = +f.value; if (n >= 1 && n <= SLIDES.length) to(n - 1); else { f.value = ''; f.placeholder = '1~' + SLIDES.length; f.focus(); } };
    if (!d) { const o = jump.querySelector('.on'); if (o) o.scrollIntoView({ block: 'center' }); }
  }
  const shut = () => { jump.hidden = true; spin = 0; jump.innerHTML = ''; };
  const to = n => { shut(); i = n; step = 0; enter(); };
  let sure = 0;
  root.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (e.target.closest('a')) return;
    if (b && b.dataset.g) return to(+b.dataset.g);
    if (b && b.classList.contains('pick')) return pick();
    if (b && b.dataset.w) return openNames(+b.dataset.w);
    if (b && b.dataset.v) { veil.add(b.dataset.v); tally(); return openNames(+b.dataset.w2); }
    if (e.target.closest('.jump')) { if (b && b.dataset.k === 'z') shut(); return; }
    if (!b) { if (e.target.closest('.stage')) go(1); return; }
    if (b.classList.contains('clk')) { clearInterval(run); if (run) { run = 0; return; } run = setInterval(() => { left--; root.querySelectorAll('.clk').forEach(x => { x.textContent = left > 0 ? mmss() : '마무리!'; }); if (left <= 0) { clearInterval(run); run = 0; } }, 1000); return; }
    if (b.dataset.h) { hide.add(b.dataset.h); return tally(); }
    const k = b.dataset.k; if (k === 'x') go(1); if (k === 'p') go(-1); if (k === 'n') notes(); if (k === 'g') { jump.hidden ? openJump() : shut(); }
    if (k === 'f') { try { document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen(); } catch (x) {} }
    if (k === 'r') { if (!sure) { sure = 1; b.textContent = '한 번 더 누르면 처음부터'; setTimeout(() => { sure = 0; b.textContent = '새 강의'; }, 3000); return; } sure = 0; b.textContent = '새 강의'; round = 'S' + Date.now(); if (!bus.demo) SG.set('round', round); closedList = {}; hide.clear(); veil.clear(); won = []; left = 7 * 60; clearInterval(run); run = 0; i = 0; step = 0; enter(); }
  });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !jump.hidden) return shut(); if (e.target.matches('input,textarea') || e.ctrlKey || e.metaKey) return; const k = e.key; if (/^[0-9]$/.test(k)) { e.preventDefault(); return openJump(k); } if (['ArrowRight', 'PageDown', ' '].includes(k)) { e.preventDefault(); go(1); } if (['ArrowLeft', 'PageUp'].includes(k)) { e.preventDefault(); go(-1); } if (k === 'n' || k === 'N' || k === 'ㅜ') notes(); if (k === 'f' || k === 'F' || k === 'ㄹ') $('[data-k=f]').click(); });
  // 새로고침해도 보던 장으로 돌아옵니다(2시간 안).
  const pos = SG.get(bus.demo ? 'pos-demo' : 'pos', null); if (pos && Date.now() - pos.at < 72e5 && SLIDES[pos.i]) i = pos.i;
  enter();
  return { go, to, list: () => openJump(), at: () => i };
}
