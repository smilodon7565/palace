// 해부생리학2 기말 학습앱 — 20장(27문항) + 21장(11문항) = 38 기출 문항
window.ANAT_CH20_21 = [
  // ===== 20장 · 콩팥의 해부와 혈관 경로 (3개년) =====
  {
    id: "20-22-8", code: "22-8", ch: "20", nodeId: "20-4", group: "콩팥의 해부와 혈관 경로",
    kind: "mc", tier: "past", freq: 3, ppt: "20-1 11~12p · 18p · 26p",
    q: "콩팥의 구조에 대한 설명 중 옳은 것은?\nㄱ. 오른쪽 콩팥은 왼쪽보다 아래쪽에 위치해 있음.\nㄴ. 사구체는 콩팥 수질(medulla)에 존재함.\nㄷ. 원위세뇨관에는 주로 정맥이 위치해 있음.\nㄹ. 겉질콩팥단위(Cortical nephron)가 속질곁콩팥단위(Juxtamedullary nephron)보다 많이 존재함.",
    choices: ["ㄱ, ㄴ", "ㄴ, ㄹ", "ㄱ, ㄹ", "ㄱ, ㄴ, ㄷ", "ㄱ, ㄷ, ㄹ"],
    ans: 2, ansText: "③ ㄱ, ㄹ",
    explain: "○ ㄱ 간 때문에 오른쪽 콩팥이 약간 낮음.\n✕ ㄴ 사구체는 피질(cortex)에 존재.\n✕ ㄷ 세뇨관 주위엔 날세동맥에서 이어진 세관주위모세혈관(vasa recta) 분포.\n○ ㄹ 겉질 네프론 80% > 속질곁 네프론 20%.",
    related: ["23-7", "24-7"]
  },
  {
    id: "20-23-7", code: "23-7", ch: "20", nodeId: "20-4", group: "콩팥의 해부와 혈관 경로",
    kind: "mc", tier: "past", freq: 3, ppt: "20-1 14~17p · 21~22p",
    q: "다음 중 kidney에 관한 설명으로 옳지 않은 것은?",
    choices: [
      "신장은 두 개이다.",
      "신동맥은 세관의 원위세뇨관 부위를 지나고 나서 신정맥으로 바뀐다.",
      "속질곁콩팥단위는 헨리루프가 medulla 안쪽에 길게 뻗어있다.",
      "세관에서 생성된 소변은 ~, pelvis, ureter 순으로 방광으로 이동한다.",
      "헨리루프에서 하행이 근위세뇨관과 연결되어 있다."
    ],
    ans: 1, ansText: "②",
    explain: "신장 혈류는 모세혈관을 두 번 거칩니다: 들세동맥 → 사구체 모세혈관 → 날세동맥 → 세관주위모세혈관 → 정맥. 세뇨관 안을 지나는 게 아닙니다.\n✕ ② 혈액은 세관주위모세혈관을 거쳐 정맥이 됨(정답).",
    related: ["22-8", "24-7"]
  },
  {
    id: "20-24-7", code: "24-7", ch: "20", nodeId: "20-4", group: "콩팥의 해부와 혈관 경로",
    kind: "mc", tier: "past", freq: 3, ppt: "20-1 11~12p · 18~20p · 25~26p", corrected: true,
    q: "비뇨계에 대한 설명으로 옳지 않은 것은?",
    choices: [
      "오른쪽 신장이 왼쪽 신장보다 아래에 위치한다.",
      "사구체가 들세동맥과 날세동맥 사이를 지난다.",
      "사구체가 피질 쪽에 위치한다.",
      "세뇨관이 벽세포의 단층으로 되어있다.",
      "수질곁네프론이 소변 농축에 중요하다."
    ],
    ans: 3, ansText: "④ (추정)",
    warn: "족보 형광펜 ② 오기 교정: 사구체는 들세동맥-날세동맥 사이가 맞고(동맥-모세혈관-동맥), 세뇨관은 '단층 상피세포'이므로 ④가 오답입니다.",
    explain: "세관(tubular component)은 '단층 상피세포(single layer of epithelial cells)'로 되어 있습니다. '벽세포(parietal)'는 보우만주머니 바깥층(또는 위 벽세포) 용어입니다.",
    related: ["22-8", "23-7"]
  },

  // ===== 20장 · 사구체 여과막 · 여과 압력 · GFR 조절 (3개년) =====
  {
    id: "20-21-11", code: "21-11", ch: "20", nodeId: "20-2", group: "사구체 여과막 · 여과 압력 · GFR 조절",
    kind: "mc", tier: "past", freq: 3, ppt: "20-1 20p · 28p · 20-2 1p",
    q: "보우만 주머니 lumen에 있는 세포로 사구체 여과를 도와주는 세포는?",
    choices: ["발세포", "성상세포", "내피세포", "평활근세포"],
    ans: 0, ansText: "① 발세포 (podocyte)",
    explain: "사구체 여과막 3층: ① 창내피세포(혈액 쪽) ② 기저막 ③ 보우만주머니 안쪽층 = 발세포(podocyte, 발돌기 사이 여과 틈새).\n○ ① 발세포(정답).",
    related: ["22-9", "23-8"]
  },
  {
    id: "20-22-9", code: "22-9", ch: "20", nodeId: "20-2", group: "사구체 여과막 · 여과 압력 · GFR 조절",
    kind: "mc", tier: "past", freq: 3, ppt: "20-1 26p · 20-2 2~6p · 11p",
    q: "사구체에 대한 설명으로 옳지 않은 것은?",
    choices: [
      "속질곁네프론은 곁질네프론보다 수분 균형과 urine 농도를 조절하는데 더 중요하다.",
      "정상 상태에서는 세관 내 정수압이 사구체 모세혈관 정수압보다 높다.",
      "교감신경의 활성화는 GFR을 감소시킨다.",
      "발세포(Podocyte)는 사구체 세동맥 바깥쪽에 위치해 있다."
    ],
    ans: 1, ansText: "②",
    explain: "사구체 모세혈관 혈압(GBHP) 55 mmHg > 보우만주머니 정수압(CHP) 15 mmHg. 세관 정수압이 더 높으면 여과가 불가능합니다.\n✕ ② 세관(15) < 사구체(55)(정답).",
    related: ["21-11", "23-8", "예상 20-①"]
  },
  {
    id: "20-23-8", code: "23-8", ch: "20", nodeId: "20-2", group: "사구체 여과막 · 여과 압력 · GFR 조절",
    kind: "mc", tier: "past", freq: 3, ppt: "20-2 1~9p", ungradable: true,
    q: "다음 중 사구체에 관한 설명으로 옳지 않은 것은?",
    choices: [
      "발세포는 혈관 바깥에 존재한다.",
      "GFR의 autoregulation은 주로 세동맥 평활근에 의해 작동된다.",
      "교감신경이 활성화되면 ~ 분비가 늘어난다.",
      "(선지 미복원)",
      "혈액 내 삼투농도가 높아지면 감소된 여과액을 치밀반이 인지한다."
    ],
    ans: 3, ansText: "④ (미복원 선지 추정)",
    explain: "복원된 ①②③⑤가 모두 강의와 맞습니다(교감→들세동맥 수축+renin 분비 증가 / 혈액 교질삼투압↑→GFR↓→치밀반 감지). 자동조절 2기전(근원성+TGF) 모두 세동맥 평활근이 반응합니다.",
    related: ["21-11", "22-9", "25-9"]
  },

  // ===== 20장 · 토리곁장치(JGA) · RAAS · 신장의 혈압 조절 (3개년) =====
  {
    id: "20-21-13", code: "21-13", ch: "20", nodeId: "20-2", group: "토리곁장치(JGA) · RAAS · 신장의 혈압 조절",
    kind: "mc", tier: "past", freq: 3, ppt: "20-2 8~10p",
    q: "토리곁복합체 설명으로 옳지 않은 것은?",
    choices: [
      "치밀반은 ascending limb 근처에 있다.",
      "토리곁세포는 레닌을 분비하여 GFR을 감소시킨다.",
      "토리곁세포는 세관 내의 나트륨이온 농도 변화를 감지한다.",
      "레닌 분비가 증가하면 나트륨 재흡수가 증가한다."
    ],
    ans: 2, ansText: "③",
    explain: "JGA의 두 세포 역할 구분이 핵심입니다: 치밀반(macula densa, 상행지) = 세관 NaCl 감지 / 토리곁세포(JG cell, 들세동맥) = renin 분비.\n✕ ③ Na⁺ 농도 감지는 치밀반(정답).",
    related: ["21-주15", "22-서23", "25-9"]
  },
  {
    id: "20-21-주15", code: "21-주15", ch: "20", nodeId: "20-2", group: "토리곁장치(JGA) · RAAS · 신장의 혈압 조절",
    kind: "essay", tier: "past", freq: 3, ppt: "20-2 23~24p · 21 18p",
    q: "RAAS의 각 호르몬과 효소의 분비기관과 호르몬이 활성화되는 pathway를 쓰시오.",
    ansText: "신장 토리곁세포(Renin) → 간(Angiotensinogen→Ang I) → 폐(ACE→Ang II) → 부신피질(Aldosterone) → 원위·집합관 Na⁺·물 재흡수↑",
    checks: [
      "자극: NaCl↓, ECF 부피↓, 동맥혈압↓",
      "Renin (콩팥 토리곁세포) → Angiotensinogen (간) → Angiotensin I",
      "ACE (주로 폐) → Ang I을 Angiotensin II로 전환",
      "Aldosterone (부신피질, Ang II 자극) → 원위세뇨관·집합관 주세포 Na⁺ 재흡수↑ → 물 삼투 보존 → ECF·혈압↑",
      "Ang II 직접 작용: 세동맥 수축(말초저항↑), 바소프레신↑, 갈증↑"
    ],
    explain: "★ 11-11 강의 강력 암기 지정: 신장 Renin → 간 Angiotensinogen → Ang I → 폐 ACE → Ang II(세동맥 수축·ADH·갈증↑) → 부신피질 Aldosterone → 원위·집합관 Na⁺·물 재흡수↑ → 혈압·ECF 회복(음성되먹임).",
    related: ["21-13", "22-서23", "25-9", "예상 20-③"]
  },
  {
    id: "20-22-서23", code: "22-서23", ch: "20", nodeId: "20-2", group: "토리곁장치(JGA) · RAAS · 신장의 혈압 조절",
    kind: "essay", tier: "past", freq: 3, ppt: "20-2 5~11p · 23~24p",
    q: "토리곁장치(juxtaglomerular apparatus)에서 GFR 및 혈압을 조절하는 기전에 대해서 아는 대로 서술하시오.",
    ansText: "구조(치밀반+토리곁세포) / TGF(GFR 자동조절: adenosine·ATP 수축 vs NO 확장) / Renin→RAAS(장기 혈압) / 교감신경 / ANP 반대",
    checks: [
      "구조: 상행 헨리고리 치밀반(NaCl 감지) + 들세동맥 토리곁세포(renin 분비)",
      "TGF(세관사구체 되먹임): GFR↑→NaCl↑→치밀반 adenosine·ATP→들세동맥 수축→GFR↓ / 반대 시 NO 확장→GFR↑",
      "Renin → RAAS 장기 혈압 조절 (간→폐 ACE→Ang II→부신피질 알도스테론)",
      "외인성 교감신경: 혈압↓→들세동맥 수축→GFR↓→소변↓→체액 보존",
      "반대 방향: 혈압·ECF↑ → 심방 ANP → Na⁺ 재흡수·RAAS 억제"
    ],
    explain: "① 구조: 치밀반(NaCl 감지) + 토리곁세포(renin).\n② TGF(GFR 자동조절): GFR↑ 시 들세동맥 수축(adenosine·ATP), GFR↓ 시 확장(NO).\n③ Renin→RAAS: 장기 혈압·ECF 조절.\n④ 교감신경: 혈압↓ 시 들세동맥 수축→체액 보존.\n⑤ ANP: 반대 방향.",
    related: ["21-13", "21-주15", "25-9"]
  },
  {
    id: "20-25-9", code: "25-9", ch: "20", nodeId: "20-2", group: "토리곁장치(JGA) · RAAS · 신장의 혈압 조절",
    kind: "mc", tier: "past", freq: 3, ppt: "20-2 4~11p · 23~24p",
    q: "신장 매개 혈압조절에 관해 옳지 않은 것을 고르시오.",
    choices: [
      "안지오텐신 II는 세동맥을 수축시킬 수 있다.",
      "afferent 세동맥이 확장하면 소변량이 증가한다.",
      "GFR이 증가하면 renin도 증가한다.",
      "설사를 심하게 하면 GFR이 감소한다.",
      "심장 output 조절은 일시적인 혈압조절에 대한 작용이다."
    ],
    ans: 2, ansText: "③",
    explain: "Renin은 GFR↓, NaCl↓, 혈압↓일 때 분비됩니다. GFR이 증가하면 치밀반에 NaCl이 많이 도달해 renin은 '감소'합니다.\n✕ ③ GFR↑ → renin↓(정답).\n○ ④ 설사→탈수→교질삼투압↑→GFR↓.\n○ ⑤ 심박출량=단기, 신장=장기.",
    related: ["21-13", "21-주15", "22-서23", "신규-2"]
  },

  // ===== 20장 · 세관 재흡수 — Na⁺ · 포도당 · HCO₃⁻ · 구간별 수송체 (5개년) =====
  {
    id: "20-21-14", code: "21-14", ch: "20", nodeId: "20-1", group: "세관 재흡수 — Na⁺ · 포도당 · HCO₃⁻",
    kind: "mc", tier: "past", freq: 5, ppt: "20-2 17p · 21~22p · 27p",
    q: "옳지 않은 것은?",
    choices: [
      "(미복원)",
      "대부분 포도당은 헨리고리에서 흡수된다.",
      "집합관에서 나트륨은 유출된다.",
      "오줌의 산성은 인산과 암모니아에 의해 완충된다."
    ],
    ans: 1, ansText: "②",
    explain: "여과된 포도당은 헨리고리가 아니라 근위세뇨관(PCT) 전반부에서 SGLT로 거의 완전히 재흡수됩니다(Tm 375 mg/min).\n✕ ② 근위세뇨관(정답).",
    related: ["22-단10", "23-서3", "25-서1"]
  },
  {
    id: "20-22-단10", code: "22-단10", ch: "20", nodeId: "20-1", group: "세관 재흡수 — Na⁺ · 포도당 · HCO₃⁻",
    kind: "short", tier: "past", freq: 5, ppt: "20-2 15p · 17~18p",
    q: "나트륨의 재흡수 비중을 많이 차지하는 세포로 glucose, HCO₃⁻, 아미노산의 재흡수에 중요한 세관세포 이름은?",
    choices: null, ans: "근위세뇨관 세포 (proximal tubule cell)", ansText: "근위세뇨관 세포 (proximal tubule cell)",
    checks: ["근위세뇨관", "proximal tubule", "Na⁺ 67%"],
    explain: "근위세뇨관(PCT)에서 Na⁺ 67%, 포도당·아미노산·HCO₃⁻·물(65%)이 대량 재흡수됩니다.",
    related: ["21-14", "23-서3", "25-서1"]
  },
  {
    id: "20-22-11", code: "22-11", ch: "20", nodeId: "20-1", group: "세관 재흡수 — Na⁺ · 포도당 · HCO₃⁻",
    kind: "mc", tier: "past", freq: 5, ppt: "20-2 15p · 18p · 20~22p",
    q: "네프론의 재흡수에 대한 설명으로 옳지 않은 것은?",
    choices: [
      "상승 헨리루프의 세관세포는 Na⁺, Cl⁻, K⁺를 동시에 이동시킬 수 있다.",
      "나트륨/수소 이온 역수송체에 의해서 세관으로 이동된 수소이온은 소변의 pH를 낮춤에 있어 가장 중요하다.",
      "Aldosterone은 원위세뇨관 및 집합관에서 나트륨의 재흡수를 증가시킨다.",
      "나트륨은 하강 헨리루프에서 재흡수되지 않는다."
    ],
    ans: 1, ansText: "②",
    explain: "근위세뇨관의 Na⁺/H⁺ 역수송체로 분비된 H⁺는 대부분 여과된 HCO₃⁻를 회수하는 데 쓰입니다. 소변 pH를 실제로 낮추는(혈액보다 1000배 산성까지) 주역은 원위·집합관 A형 삽입세포의 H⁺-ATPase입니다.\n✕ ② 소변 산성화 핵심 = 삽입세포 H⁺-ATPase(정답).",
    related: ["23-9", "25-8", "22-서24"]
  },
  {
    id: "20-23-9", code: "23-9", ch: "20", nodeId: "20-1", group: "세관 재흡수 — Na⁺ · 포도당 · HCO₃⁻",
    kind: "short", tier: "past", freq: 5, ppt: "20-2 20p",
    q: "다음 중 세관 lumen 쪽에 Na⁺-K⁺-Cl⁻ symporter를 갖고 있는 세포는? (원문 영어 객관식)",
    choices: null, ans: "헨리고리 굵은 상행지 세포 (thick ascending limb)", ansText: "헨리고리 굵은 상행지 세포 (thick ascending limb of loop of Henle)",
    checks: ["상행지", "ascending limb", "NKCC2·물 불투과"],
    explain: "굵은 상행지 내강막의 Na⁺-K⁺-2Cl⁻ symporter(NKCC2)가 세 이온을 함께 재흡수하며, 물에는 불투과라 수질 고장성과 반류증폭의 핵심이 됩니다(loop 이뇨제 furosemide 타겟).",
    related: ["22-11", "25-서1"]
  },
  {
    id: "20-23-서3", code: "23-서3", ch: "20", nodeId: "20-1", group: "세관 재흡수 — Na⁺ · 포도당 · HCO₃⁻",
    kind: "essay", tier: "past", freq: 5, ppt: "20-2 17p · 27p",
    q: "신장에서 발생하는 당의 재흡수에 대해 아는 대로 서술하시오.",
    ansText: "사구체 자유 여과 → 근위세뇨관 전반부 내강 SGLT(Na⁺ 2차 능동) → 기저측 GLUT(촉진확산) / Tm 375 mg/min(역치 300 mg/100mL 초과 시 당뇨)",
    checks: [
      "사구체에서 자유롭게 여과 (여과액 농도 = 혈장 농도)",
      "근위세뇨관 전반부: 내강막 SGLT(Na⁺ 2차 능동수송) + 기저측막 GLUT(촉진확산) + 기저측 Na⁺/K⁺-ATPase 기울기 유지",
      "수송최대량(Tm): 375 mg/min, 신장 역치 약 300 mg/100 mL (초과 시 소변에 당 배설)",
      "임상: 당뇨병 고혈당→당뇨+삼투성 이뇨 / SGLT2 억제제(당뇨약)"
    ],
    explain: "① 여과: 사구체 자유 여과.\n② 재흡수(근위세뇨관 전반부): 내강 SGLT(Na⁺ 2차 능동) → 기저측 GLUT → 세관주위모세혈관.\n③ Tm: 최대 375 mg/min (신장 역치 약 300 mg/100mL). 예: 400×125=500 → 500−375=125 mg/min 배설.\n④ 임상: 당뇨·삼투성 이뇨, SGLT2 억제제.",
    related: ["21-14", "25-서1", "신규-1"]
  },
  {
    id: "20-24-8", code: "24-8", ch: "20", nodeId: "20-1", group: "세관 재흡수 — Na⁺ · 포도당 · HCO₃⁻",
    kind: "mc", tier: "past", freq: 5, ppt: "20-2 15~16p · 22p", ungradable: true,
    q: "옳지 않은 것은? (선지 ②③ 미복원)",
    choices: [
      "근위세뇨관에서 Na⁺ 대부분이 흡수된다.",
      "(미복원)",
      "(미복원)",
      "Na⁺와 K⁺의 antiporter(펌프)는 기저막(basolateral membrane)에 위치한다.",
      "암모니아와 ~(인산)은 완충 작용을 돕는다."
    ],
    ans: 1, ansText: "② 또는 ③ (미복원 선지)",
    explain: "복원된 ①(PCT 67%), ④(Na⁺/K⁺-ATPase는 기저측막, 신장 ATP 80%), ⑤(인산·암모니아 소변 완충) 모두 옳은 설명입니다.",
    related: ["25-서1", "22-단10"]
  },
  {
    id: "20-24-9", code: "24-9", ch: "20", nodeId: "20-1", group: "세관 재흡수 — Na⁺ · 포도당 · HCO₃⁻",
    kind: "mc", tier: "past", freq: 5, ppt: "20-2 21p · 20-3 4~5p",
    q: "Principal cell(주세포)의 작용에 관한 설명(영어)을 주고 해당 위치를 맞추는 문제",
    choices: ["헨리루프 상행지", "근위세뇨관", "원위세뇨관", "집합관", "헨리루프 하행지"],
    ans: 3, ansText: "④ 집합관 (강의 그림 기준)",
    explain: "주세포(principal cell)는 원위세뇨관 후반부~집합관에 분포하며 강의 그림(21p)은 집합관에 표시됩니다. 알도스테론(Na⁺ 재흡수↑·K⁺ 분비↑)과 바소프레신(AQP-2)의 표적입니다.",
    related: ["25-서1", "신규-3"]
  },
  {
    id: "20-24-10", code: "24-10", ch: "20", nodeId: "20-1", group: "세관 재흡수 — Na⁺ · 포도당 · HCO₃⁻",
    kind: "mc", tier: "past", freq: 5, ppt: "20-3 7p · 20-2 15p · 17p · 19p",
    q: "신장 세뇨관의 기작 중에서 틀린 것은?",
    choices: [
      "descending cell에서 나트륨은 투과되지 않는다.",
      "물은 근위세뇨관에서 가장 잘 재흡수된다.",
      "SGLT는 tubule cell에 작용한다.",
      "descending cell과 ascending cell 사이의 거리가 멀수록 반류증폭계가 잘 작동한다.",
      "(미복원)"
    ],
    ans: 3, ansText: "④",
    explain: "반류증폭계는 하행지와 상행지가 가까이(close proximity) 붙어 반대 방향으로 흘러야 효율적으로 작동합니다.\n✕ ④ 멀수록 → 가까울수록(정답).",
    related: ["21-18", "23-10", "예상 20-②"]
  },
  {
    id: "20-25-8", code: "25-8", ch: "20", nodeId: "20-1", group: "세관 재흡수 — Na⁺ · 포도당 · HCO₃⁻",
    kind: "mc", tier: "past", freq: 5, ppt: "20-2 18p · 20-3 11p",
    q: "다음 중 신장 재흡수에 대한 설명으로 옳지 않은 것은?",
    choices: [
      "(미복원)",
      "근위세뇨관의 tubule cell에서 혈액 내 pH를 HCO₃⁻로 중화시킨다.",
      "근위세뇨관에서 H⁺를 HCO₃⁻로 중화시킨다.",
      "아쿠아포린2를 통해 물의 재흡수(가 일어난다).",
      "(미복원)"
    ],
    ans: 1, ansText: "② (족보 표기)",
    explain: "근위세뇨관에서의 중화(H⁺ + 여과 HCO₃⁻ → H₂CO₃ → CO₂+H₂O)는 세포 안이 아니라 '세관 내강'에서 일어나며, 세포는 HCO₃⁻를 혈액으로 회수해 완충 능력을 회복합니다.\n✕ ②(족보 답).",
    related: ["22-11", "21-서30"]
  },
  {
    id: "20-25-서1", code: "25-서1", ch: "20", nodeId: "20-1", group: "세관 재흡수 — Na⁺ · 포도당 · HCO₃⁻",
    kind: "essay", tier: "past", freq: 5, ppt: "20-2 15~25p",
    q: "신장의 나트륨 재흡수를 설명하시오.",
    ansText: "기저측 Na⁺/K⁺-ATPase(ATP 80%) → PCT 67%(SGLT·Na⁺/H⁺) / 상행지 25%(NKCC2, 하행지 X) / 원위·집합관 8%(알도스테론↑ vs ANP↓)",
    checks: [
      "원동력: 기저측막 Na⁺/K⁺-ATPase (세포내 Na⁺ 낮게 유지, 신장 에너지 80% 소모)",
      "근위세뇨관 67%: Na⁺-포도당/아미노산 symporter, Na⁺/H⁺ antiporter(HCO₃⁻ 회수), 물 AQP-1 삼투 동반",
      "헨리고리: 하행지 Na⁺ 재흡수 없음 / 굵은 상행지 25% NKCC2(물 불투과→수질 고장성)",
      "원위·집합관 8%: 주세포 Na⁺ 누출통로+펌프, 알도스테론이 새 펌프·통로 합성(Na⁺재흡수↑·K⁺분비↑)",
      "호르몬 조절: RAAS(알도스테론↑) vs ANP(억제) → 물 동반 이동으로 ECF 부피·혈압 장기 조절"
    ],
    explain: "① 원동력: 기저측 Na⁺/K⁺-ATPase(ATP 80%).\n② 구간별: PCT 67%(SGLT·Na⁺/H⁺) / 헨리 하행지 X · 굵은 상행지 25%(NKCC2) / 원위·집합관 8%(주세포 알도스테론 조절).\n③ 조절: RAAS(알도스테론↑) vs ANP(억제).\n④ 의미: 물 동반 이동 → ECF 부피·혈압 장기 조절.",
    related: ["22-단10", "23-서3", "21-주15"]
  },

  // ===== 20장 · ANP · BNP (2개년) =====
  {
    id: "20-22-단13", code: "22-단13", ch: "20", nodeId: "20-2", group: "ANP · BNP",
    kind: "short", tier: "past", freq: 2, ppt: "20-2 25~26p",
    q: "심장에서 생성되는 호르몬으로 나트륨의 재흡수를 억제하여 소변의 나트륨 농도를 높이는 호르몬의 이름은?",
    choices: null, ans: "ANP (atrial natriuretic peptide)", ansText: "ANP (심방나트륨이뇨펩타이드)",
    checks: ["ANP", "심방 분비", "Na⁺ 재흡수·RAAS 억제"],
    explain: "Na⁺ 저류·ECF 팽창·혈압↑으로 심방이 늘어나면 ANP 분비 → Na⁺ 재흡수 직접 억제 + RAAS 억제 + 들세동맥 확장(GFR↑) + 교감 억제.",
    related: ["23-주4", "예상 20-③"]
  },
  {
    id: "20-23-주4", code: "23-주4", ch: "20", nodeId: "20-2", group: "ANP · BNP",
    kind: "short", tier: "past", freq: 2, ppt: "20-2 25~26p",
    q: "심장 심실에서 분비되는 peptide 호르몬으로 신장의 나트륨 재흡수를 억제하고 혈압을 감소시키는 호르몬의 이름은?",
    choices: null, ans: "BNP (B-type natriuretic peptide)", ansText: "BNP (심실 분비 · ANP와 같은 계열)",
    checks: ["BNP", "심실(Ventricles)", "ANP=심방 vs BNP=심실"],
    explain: "심방(Atria) → ANP, 심실(Ventricles) → BNP. 문항에 '심실'이 명시되었으므로 정확히는 BNP입니다.",
    related: ["22-단13", "예상 20-③"]
  },

  // ===== 20장 · 반류증폭계 · 바소프레신 · 소변 농축 (4개년) =====
  {
    id: "20-21-18", code: "21-18", ch: "20", nodeId: "20-3", group: "반류증폭계 · 바소프레신 · 소변 농축",
    kind: "mc", tier: "past", freq: 4, ppt: "20-3 6~11p", corrected: true,
    q: "역류증폭계에 대한 설명으로 옳지 않은 것은?",
    choices: [
      "Medulla로 갈수록 삼투농도가 증가한다.",
      "Descending limb에서 물의 재흡수는 세동맥과의 삼투 diffusion에 의해 일어난다.",
      "Ascending limb에서 나트륨 재흡수가 일어난다.",
      "집합관에서 물의 투과성을 높이는 호르몬은 cyclic GMP를 활성화시킨다."
    ],
    ans: 3, ansText: "④ (cGMP → cAMP)",
    warn: "족보 오답 교정: 21 족보에 ②만 체크되어 있으나 ④(cyclic GMP)가 명백한 오답(바소프레신은 cAMP 활성화)입니다!",
    explain: "바소프레신(ADH) → V₂ 수용체 → adenylyl cyclase → cAMP(cGMP X) → AQP-2 내강막 삽입.\n(②도 '세동맥'보다 '고장성 간질→vasa recta'가 정확하지만, ④의 cGMP가 명확한 틀린 서술입니다.)",
    related: ["22-12", "23-10", "24-주", "예상 20-②"]
  },
  {
    id: "20-22-12", code: "22-12", ch: "20", nodeId: "20-3", group: "반류증폭계 · 바소프레신 · 소변 농축",
    kind: "mc", tier: "past", freq: 4, ppt: "20-3 10~11p",
    q: "바소프레신 설명으로 옳지 않은 것은?",
    choices: [
      "뇌하수체 후엽에서 분비되어 네프론의 원위세뇨관 및 집합관에 주로 작용한다.",
      "ATP의 cAMP 전환을 유도한다.",
      "체내 수분이 과잉일 때 바소프레신의 작용이 억제된다.",
      "바소프레신은 기저막(basolateral membrane)의 아쿠아포린2(AQP2) 채널을 활성화시킨다."
    ],
    ans: 3, ansText: "④",
    explain: "바소프레신(ADH)은 소포의 AQP-2를 기저막이 아니라 '내강막(luminal membrane)'에 삽입합니다. 기저측에는 AQP-3/4가 상시 존재합니다.\n✕ ④ 내강막(정답).",
    related: ["21-18", "23-10", "24-주"]
  },
  {
    id: "20-23-10", code: "23-10", ch: "20", nodeId: "20-3", group: "반류증폭계 · 바소프레신 · 소변 농축",
    kind: "mc", tier: "past", freq: 4, ppt: "20-3 7~13p · 20-2 21p",
    q: "다음 중 신장의 조절에 대한 설명으로 옳지 않은 것은?",
    choices: [
      "하행 헨리루프는 수분의 이동이 용이하여 간질과 세관 내의 삼투농도가 같아진다.",
      "알도스테론은 주로 원위세뇨관 및 집합관의 나트륨 재흡수를 촉진시킨다.",
      "바소프레신의 작용이 없으면 100 mOsm 농도의 희석된 소변이 배출될 수 있다.",
      "바소프레신은 basolateral membrane 쪽에 존재하는 AQP-2의 양을 늘려 수분의 재흡수를 촉진시킨다.",
      "신장 medulla의 반류증폭계를 이용해 소변의 농도가 농축되면서 배출이 가능하다."
    ],
    ans: 3, ansText: "④",
    explain: "22-12 ④와 완전히 같은 함정입니다! AQP-2는 basolateral이 아니라 luminal(내강막)에 삽입됩니다.",
    related: ["21-18", "22-12", "24-주"]
  },
  {
    id: "20-24-주", code: "24-주", ch: "20", nodeId: "20-3", group: "반류증폭계 · 바소프레신 · 소변 농축",
    kind: "short", tier: "past", freq: 4, ppt: "20-3 11p",
    q: "바소프레신 작용 시 luminal membrane에 존재하는 물 수송체 이름은?",
    choices: null, ans: "AQP-2 (aquaporin-2)", ansText: "AQP-2 (aquaporin-2)",
    checks: ["AQP-2", "aquaporin-2", "내강막(luminal)"],
    explain: "아쿠아포린 위치 정리: AQP-1=근위세뇨관(65%, 일정) / AQP-2=집합관 주세포 내강막(ADH 조절) / AQP-3·4=주세포 기저측막(상시).",
    related: ["21-18", "22-12", "23-10"]
  },

  // ===== 20장 · 요소 · 요산 · 소변 조성 =====
  {
    id: "20-21-16", code: "21-16", ch: "20", nodeId: "20-3", group: "요소 · 요산 · 소변 조성",
    kind: "mc", tier: "past", freq: 1, ppt: "20-3 14~15p",
    q: "소변에 대해서 옳지 않은 것은?",
    choices: [
      "요소, 요산, 크레아티닌이 소변에 들어있다.",
      "물을 많이 먹을수록 소변양이 증가한다.",
      "소변 색깔의 원인은 글로빈 때문이다.",
      "암모니아가 소변의 냄새를 나게 한다."
    ],
    ans: 2, ansText: "③",
    explain: "소변의 노란색은 헤모글로빈의 '헴(heme)'이 분해된 색소인 urochrome(urobilin) 때문입니다. 글로빈은 아미노산으로 분해되어 재사용됩니다.\n✕ ③ 글로빈 → 헴(urobilin)(정답).",
    related: ["신규-4"]
  },

  // ===== 21장 · 체액의 구획 · 조성 · 삼투농도 (3개년) =====
  {
    id: "21-23-11", code: "23-11", ch: "21", nodeId: "21-2", group: "체액의 구획 · 조성 · 삼투농도",
    kind: "mc", tier: "past", freq: 3, ppt: "21 5~8p · 12p · 14p",
    q: "다음 중 체액에 대한 설명으로 옳지 않은 것은?",
    choices: [
      "몸에 존재하는 대부분의 단백질은 음이온성이다.",
      "혈장과 간질액 사이의 혈관벽은 투과도가 높은 편이다.",
      "세포외액 중에서 간질액이 혈장보다 차지하는 부피 비율이 크다.",
      "사구체여과율이 줄어들면 보존 체액량이 늘어난다.",
      "요붕증 환자는 삼투농도가 낮다."
    ],
    ans: 4, ansText: "⑤",
    explain: "요붕증(ADH 결핍·무반응)은 희석뇨가 대량 배설되어 자유수가 손실되므로 체액(ECF) 삼투농도가 '높아집니다'(고장성).\n✕ ⑤ 요붕증은 삼투농도 높음(정답).",
    related: ["24-11", "25-서3"]
  },
  {
    id: "21-24-11", code: "24-11", ch: "21", nodeId: "21-2", group: "체액의 구획 · 조성 · 삼투농도",
    kind: "mc", tier: "past", freq: 3, ppt: "21 6~8p · 12p · 14p",
    q: "체액 관련 옳지 않은 것은?",
    choices: [
      "Na⁺/K⁺ ATPase에 의하여 세포외액과 세포내액의 양이온 비율에 큰 차이가 난다.",
      "사구체여과율이 높아질수록 체액의 NaCl 양이 높아진다.",
      "요붕증은 고삼투의 원인이 될 수 있다.",
      "(미복원)",
      "세포외액이 세포간질액보다 혈장 volume 비율이 높다."
    ],
    ans: 1, ansText: "② (추정 · ⑤ 복원 주의)",
    warn: "복원 주의: ②(GFR↑→여과·배설 NaCl↑→체내 NaCl 감소)가 명백한 오답이며, ⑤도 '혈장 비율이 간질액보다 높다'로 읽히면 틀린 문장(간질액 80% > 혈장 20%)입니다.",
    explain: "GFR이 높아지면 Na⁺ 여과·배설이 증가해 체내 NaCl·체액량은 감소합니다(21장 12p). ECF 내 부피는 간질액 80% > 혈장 20%입니다.",
    related: ["23-11", "25-서3"]
  },
  {
    id: "21-25-서3", code: "25-서3", ch: "21", nodeId: "21-2", group: "체액의 구획 · 조성 · 삼투농도",
    kind: "essay", tier: "past", freq: 3, ppt: "21 5~9p",
    q: "ECF와 ICF에 대하여 아는 대로 설명하시오. [8점]",
    ansText: "총 42L(60%)=ICF 28L(2/3)+ECF 14L(1/3: 간질액 80%+혈장 20%) / 장벽(모세혈관벽 vs 세포막) / 이온(ECF Na⁺·Cl⁻ vs ICF K⁺·인산·단백질) / 부피(염·알도스테론) vs 삼투(물·ADH)",
    checks: [
      "부피 비율: 총 체액 42L(체중 60%) = ICF 28L(2/3, 40%) + ECF 14L(1/3, 20%: 간질액 80% + 혈장 20% + 림프·세포통과액)",
      "장벽: 혈장↔간질액=모세혈관벽(투과성↑, 단백질만 혈장↑) / ECF↔ICF=세포막(조성 다름)",
      "이온 조성: ECF(Na⁺, Cl⁻·HCO₃⁻) vs ICF(K⁺, PO₄³⁻·음이온성 단백질) ← 단백질 불투과 + Na⁺/K⁺-ATPase",
      "조절: ECF 부피(혈압)=염 평형(GFR·알도스테론·ANP) vs ECF 삼투(세포 크기)=물 평형(바소프레신·갈증)",
      "고장성→세포 수축(뇌 혼란·경련) / 저장성→세포 팽창(수분중독)"
    ],
    explain: "① 양: ICF 2/3(28L) vs ECF 1/3(14L: 간질액 80%+혈장 20%).\n② 장벽: 모세혈관벽(조성 유사) vs 세포막(조성 다름).\n③ 이온: ECF(Na⁺·Cl⁻·HCO₃⁻) vs ICF(K⁺·인산·음이온 단백질).\n④ 조절: 부피=염 평형(알도스테론), 삼투=물 평형(ADH).",
    related: ["23-11", "24-11", "예상 21-①"]
  },

  // ===== 21장 · Na⁺ 증가와 체액 조절 호르몬 =====
  {
    id: "21-21-19", code: "21-19", ch: "21", nodeId: "21-2", group: "Na⁺ 증가와 체액 조절 호르몬",
    kind: "short", tier: "past", freq: 2, ppt: "21 10~12p · 17~21p · 20-2 23~26p", corrected: true,
    q: "몸에 Na⁺ 증가 시 주요 체액 조절 호르몬(바소프레신, 알도스테론, ANP)의 변화 방향은? (원문 보기 미복원)",
    choices: null, ans: "바소프레신·갈증 ↑, 알도스테론(RAAS) ↓, ANP ↑ → Na⁺·물 배설 ↑", ansText: "바소프레신 ↑ (삼투압), 알도스테론(RAAS) ↓, ANP ↑",
    warn: "21 족보 필기 주의: '바소프레신↓'라고 잘못 적힌 필기가 있으나, 체내 Na⁺ 증가→삼투농도↑ 시 시상하부 삼투수용기가 자극되어 바소프레신은 ↑가 기본입니다!",
    checks: [
      "삼투농도 경로(즉시): Na⁺↑→삼투↑→시상하부 삼투수용기→바소프레신↑ + 갈증↑",
      "부피·혈압 경로: GFR↑, renin·Ang II·알도스테론↓, 심방 ANP↑",
      "결과: 소변으로 Na⁺(+물) 배설↑ → ECF 부피·혈압 정상화"
    ],
    explain: "① 삼투 경로: Na⁺↑→ECF 삼투↑→바소프레신↑·갈증↑.\n② 부피 경로: GFR↑, RAAS(알도스테론)↓, ANP↑ → Na⁺ 배설↑.",
    related: ["예상 21-①", "신규-6"]
  },

  // ===== 21장 · 콩팥의 pH 조절 — A형 · B형 삽입세포 (3개년) =====
  {
    id: "21-21-서30", code: "21-서30", ch: "21", nodeId: "21-1", group: "콩팥의 pH 조절 — A형 · B형 삽입세포",
    kind: "essay", tier: "past", freq: 3, ppt: "21 28~34p · 36p · 20-2 18p · 22p",
    q: "혈액에 CO₂가 많아지면 신장의 세뇨관세포(tubular cell)에서 일어나는 pH 완충 생리기전을 서술하시오. (10점)",
    ansText: "호흡성 산증 → 세관세포 CA(H⁺+HCO₃⁻) → PCT Na⁺/H⁺(여과 HCO₃⁻ 전량 회수) + A형 삽입세포(내강 H⁺-ATPase, 기저 AE1 새 HCO₃⁻) + 소변 인산·NH₃ 완충 → 20:1 회복",
    checks: [
      "상황: CO₂↑ → H⁺↑ → 호흡성 산증 (신장이 가장 중요한 보상)",
      "세관세포 내 CA: CO₂ + H₂O → H₂CO₃ → H⁺ + HCO₃⁻",
      "근위세뇨관(PCT): 내강 Na⁺/H⁺ antiporter로 H⁺ 분비 → 여과 HCO₃⁻ 전량 회수",
      "A형 삽입세포(원위·집합관): 내강 H⁺-ATPase로 H⁺ 배출 / 기저측 AE1(Cl⁻/HCO₃⁻)로 '새로운' HCO₃⁻ 혈액 회수",
      "소변 완충: HPO₄²⁻→H₂PO₄⁻(인산 완충) + NH₃→NH₄⁺(암모니아 분비↑) → 20:1 회복"
    ],
    explain: "① 호흡성 산증(CO₂↑→H⁺↑).\n② 세관세포 내 CA.\n③ PCT: Na⁺/H⁺ antiporter로 여과 HCO₃⁻ 전량 회수.\n④ A형 삽입세포: 내강 H⁺-ATPase + 기저측 AE1(새 HCO₃⁻ 혈액으로).\n⑤ 소변 완충: 인산(HPO₄²⁻)·암모니아(NH₃) → [HCO₃⁻]↑로 20:1 회복.",
    related: ["22-서24", "23-주5"]
  },
  {
    id: "21-22-서24", code: "22-서24", ch: "21", nodeId: "21-1", group: "콩팥의 pH 조절 — A형 · B형 삽입세포",
    kind: "essay", tier: "past", freq: 3, ppt: "21 31~34p · 20-2 22p",
    q: "신장의 A형 및 B형 삽입세포가 작용하는 pH 조절기전에 대해 아는 대로 서술하시오.",
    ansText: "공통(세포내 CA, 극성 반대) / A형(산증: 내강 H⁺-ATPase·기저 AE1→pH↑) / B형(알칼리증: 내강 Pendrin·기저 H⁺-ATPase→pH↓)",
    checks: [
      "공통: 원위세뇨관·집합관 삽입세포 내 CA(CO₂+H₂O→H⁺+HCO₃⁻), 두 세포는 극성이 정반대",
      "A형 삽입세포(산증 활성): 내강막 H⁺-ATPase(H⁺ 소변 배출, 인산·NH₃ 완충) / 기저측막 AE1(새 HCO₃⁻ 혈액으로) → 혈액 pH↑",
      "B형 삽입세포(알칼리증 활성): 내강막 Pendrin(Cl⁻/HCO₃⁻, HCO₃⁻ 소변 배설) / 기저측막 H⁺-ATPase(H⁺ 혈액으로) → 혈액 pH↓",
      "3방어선 정리: 화학완충계 → 호흡 → 신장(가장 느리지만 가장 강력)"
    ],
    explain: "A형(산증): 내강 H⁺-ATPase + 기저측 AE1 → 혈액 pH↑, 산성뇨.\nB형(알칼리증): 내강 Pendrin(Cl⁻/HCO₃⁻) + 기저측 H⁺-ATPase → 혈액 pH↓, 알칼리뇨.",
    related: ["21-서30", "23-주5"]
  },
  {
    id: "21-23-주5", code: "23-주5", ch: "21", nodeId: "21-1", group: "콩팥의 pH 조절 — A형 · B형 삽입세포",
    kind: "short", tier: "past", freq: 3, ppt: "21 32p", corrected: true,
    q: "B형 삽입세포에 존재하는 Cl⁻-HCO₃⁻ antiporter로 세뇨관 lumen 쪽에 존재하며 소변의 염기성화를 도와줄 수 있는 수송체의 이름은?",
    choices: null, ans: "Pendrin (펜드린)", ansText: "Pendrin (펜드린, SLC26A4)",
    warn: "★ 족보 오답 교정: 23 족보에 'NHE3(SLC9A3)'로 잘못 적혀 있으나 명백한 오답! 정답은 Pendrin이며 11-18 강의에서도 직접 강조했습니다.",
    checks: ["Pendrin", "펜드린", "B형 내강막 Cl⁻/HCO₃⁻"],
    explain: "B형 삽입세포 내강막의 Cl⁻/HCO₃⁻ 교환체 = Pendrin (소변으로 HCO₃⁻ 배설 → 알칼리증 보상). 비교: A형 기저측막 = AE1.",
    related: ["21-서30", "22-서24", "24-12"]
  },

  // ===== 21장 · pH 균형 · 산-염기 불균형 · HCO₃⁻/CO₂ = 20 (4개년) =====
  {
    id: "21-21-주20", code: "21-주20", ch: "21", nodeId: "21-1", group: "pH 균형 · 산-염기 불균형 · 20:1",
    kind: "short", tier: "past", freq: 4, ppt: "21 40~41p",
    q: "중탄산이온이 CO₂의 몇 배여야 적합한가?",
    choices: null, ans: "20배", ansText: "20배 (HCO₃⁻ : CO₂ = 20 : 1 → pH 7.4)",
    checks: ["20배", "20:1", "pH = 6.1 + log(20) = 7.4"],
    explain: "Henderson-Hasselbalch 식: pH = 6.1 + log(20/1) = 6.1 + 1.3 = 7.4. 11-18 강의에서 직접 '문제 내기 좋은 개념'으로 강조.",
    related: ["22-14", "23-12", "24-12", "예상 21-②"]
  },
  {
    id: "21-22-14", code: "22-14", ch: "21", nodeId: "21-1", group: "pH 균형 · 산-염기 불균형 · 20:1",
    kind: "mc", tier: "past", freq: 4, ppt: "21 25p · 34p · 38p · 40p",
    q: "다음 중 체내 pH 균형에 대해 옳지 않은 것은?",
    choices: [
      "정상 상태일 때 pH level은 7.4이다.",
      "비호흡성 산증이 나타나면 환기가 보상적으로 증가한다.",
      "체내에 산성화가 유도되면 신장에서 HCO₃⁻의 배설이 감소한다.",
      "체내 pH 균형이 정상일 때 HCO₃⁻가 CO₂보다 10배 많다."
    ],
    ans: 3, ansText: "④",
    explain: "정상 pH 7.4에서 HCO₃⁻는 CO₂보다 10배가 아니라 20배 많습니다.\n✕ ④ 10배 → 20배(정답).",
    related: ["21-주20", "23-12", "24-12"]
  },
  {
    id: "21-23-12", code: "23-12", ch: "21", nodeId: "21-1", group: "pH 균형 · 산-염기 불균형 · 20:1",
    kind: "mc", tier: "past", freq: 4, ppt: "21 28p · 31p · 35~40p",
    q: "다음 중 pH 조절에 대한 설명으로 옳지 않은 것은?",
    choices: [
      "A형 세관삽입세포는 혈관 내 pH를 높여준다.",
      "(산성증 관련 선지 — 미복원)",
      "HCO₃⁻가 CO₂보다 몰수가 20배 많을 때 이상적인 pH 밸런스가 유지된다.",
      "인산 완충 시스템은 소변의 pH에 중요하다.",
      "대사성 산증은 주로 체내 CO₂ 잔존량이 많아진 상태다."
    ],
    ans: 4, ansText: "⑤",
    explain: "체내 CO₂ 잔존량이 많아진 상태는 대사성 산증이 아니라 '호흡성 산증'입니다. 대사성 산증은 CO₂ 과잉 이외의 모든 산증(설사·케톤산·젖산·요독증)입니다.\n✕ ⑤ 호흡성 산증(정답).",
    related: ["21-주20", "22-14", "24-12", "예상 21-②"]
  },
  {
    id: "21-24-12", code: "24-12", ch: "21", nodeId: "21-1", group: "pH 균형 · 산-염기 불균형 · 20:1",
    kind: "mc", tier: "past", freq: 4, ppt: "21 32p · 36p · 40p",
    q: "틀린 것을 고르시오.",
    choices: [
      "호흡계 산증에 걸리면 신장이 보상적으로 pH를 맞춘다.",
      "CO₂가 많아지면 pH가 감소한다.",
      "HCO₃⁻가 CO₂의 20배가 되는 pH가 이상적이다.",
      "(미복원)",
      "B형 삽입세포가 HCO₃⁻를 ~해서 pH를 높인다."
    ],
    ans: 4, ansText: "⑤ (추정)",
    explain: "B형 삽입세포는 내강 Pendrin으로 HCO₃⁻를 소변으로 배설하고 H⁺를 혈액으로 보내 혈액 pH를 '낮춥니다'(알칼리증 보상). 혈액 pH를 높이는 것은 A형입니다.\n✕ ⑤ B형은 혈액 pH 낮춤(정답 추정).",
    related: ["21-주20", "22-14", "23-12", "23-주5"]
  }
];
