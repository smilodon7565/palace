// 공유 2023년 복원본의 2026 기말 범위 발췌. archivePage는 PDF 쪽수다.
window.BIOCHEM_2023_QUESTIONS = [
  {
    id: "B18-23-30", code: "23-30", ch: "18", nodeId: "18-2", lesson: 1, archivePage: "1",
    kind: "mc", tier: "past", ppt: "18장 · 카르니틴 셔틀",
    q: "다음 중 미토콘드리아 내막을 통과할 수 있는 것은?",
    choices: ["Fatty acylcarnitine", "Palmitoyl-CoA", "Palmitic acid", "Oxaloacetate", "답 없음"],
    ans: 0, ansText: "① Fatty acylcarnitine (지방 아실카르니틴)",
    explain: "CPT1(카르니틴 팔미토일전이효소 1)이 장쇄 지방 아실기를 CoA에서 카르니틴으로 옮깁니다. 내막 수송체는 이 아실카르니틴을 기질 쪽으로 보내고, CPT2가 아실기를 다시 CoA에 붙입니다.",
    choiceNotes: [
      "아실카르니틴은 카르니틴-아실카르니틴 교환수송체로 내막을 건넙니다.",
      "팔미토일-CoA의 아실기가 카르니틴으로 옮겨진 뒤에 내막을 건넙니다.",
      "강의의 장쇄 지방산 β-산화 경로에서는 팔미트산을 활성화한 뒤 카르니틴 셔틀을 씁니다.",
      "옥살로아세트산의 탄소는 말산이나 아스파르트산으로 전환되어 셔틀에 실립니다.",
      "아실카르니틴이 해당합니다."
    ],
    related: ["25-43", "24-주12"]
  },
  {
    id: "B18-23-34", code: "23-34", ch: "18", nodeId: "18-2", lesson: 3, archivePage: "1",
    kind: "mc", tier: "past", ppt: "18장 · 홀수사슬 지방산", modified: true,
    q: "프로피오닐-CoA를 메틸말로닐-CoA로 바꾸는 반응이 막힐 때 생기는 대표 유전질환과 이 반응의 조효소가 바르게 짝지어진 것은?",
    choices: ["악성빈혈 — 비오틴", "프로피온산혈증 — 비오틴", "프로피온산혈증 — 피리독살 인산(PLP)", "젤웨거 증후군 — 티아민 피로인산(TPP)", "답 없음"],
    ans: 1, ansText: "② 프로피온산혈증 — 비오틴",
    explain: "프로피오닐-CoA 카복실화효소(PCC)는 비오틴을 써서 CO₂를 붙입니다. 고전적 프로피온산혈증은 PCC의 유전적 결함으로 생깁니다. 비오틴은 이 효소가 사용하는 조효소입니다. 다음 단계인 메틸말로닐-CoA → 석시닐-CoA에는 비타민 B₁₂가 쓰입니다.",
    choiceNotes: [
      "악성빈혈은 내인자 부족에 따른 비타민 B₁₂ 흡수 장애와 연결됩니다.",
      "PCC의 유전적 결함에 의한 질환과 PCC 반응의 조효소를 각각 맞게 연결했습니다.",
      "PLP는 아미노기 전이효소 등의 조효소입니다.",
      "젤웨거 증후군은 퍼옥시솜 형성 장애와 연결됩니다.",
      "②가 해당합니다."
    ],
    related: ["23-46", "24-25"]
  },
  {
    id: "B18-23-35", code: "23-35", ch: "18", nodeId: "18-2", lesson: 7, archivePage: "1",
    kind: "mc", multi: true, tier: "past", reconstructed: true, ppt: "18장 · 퍼옥시솜",
    q: "퍼옥시솜에 대한 설명으로 옳은 것을 모두 고르시오.",
    choices: ["카탈레이스가 과산화수소를 분해한다.", "지방산 β-산화가 일어난다.", "초장쇄 지방산을 먼저 짧게 만드는 데 관여한다.", "β-산화의 첫 단계 전자를 호흡사슬에 보내 직접 ATP를 만든다."],
    ans: [0, 1, 2], ansText: "① 카탈레이스, ② β-산화, ③ 초장쇄 사슬 단축",
    explain: "조합 선지는 복원본에 없어 확인되는 네 진술로 재구성했습니다. 퍼옥시솜에서는 첫 산화의 전자가 산소로 전달되어 H₂O₂가 생기고, 카탈레이스가 이를 물과 산소로 분해합니다. 짧아진 지방산은 미토콘드리아에서 더 산화될 수 있습니다.",
    choiceNotes: ["카탈레이스는 H₂O₂를 물과 산소로 분해합니다.", "퍼옥시솜에서도 사슬을 두 탄소씩 줄이는 β-산화가 일어납니다.", "초장쇄 지방산의 초기 사슬 단축에 관여합니다.", "첫 산화의 전자가 산소에 직접 전달됩니다."],
    related: ["24-30"]
  },
  {
    id: "B19-23-39", code: "23-39", ch: "19", nodeId: "19-1", lesson: 3, archivePage: "1–2",
    kind: "mc", tier: "past", modified: true, ppt: "19장 · 암모니아 운반",
    q: "L-글루타민 + H₂O → L-글루탐산 + NH₄⁺ 반응을 촉매하는 효소는?",
    choices: ["Aspartate transaminase", "Glutamate transaminase", "Glutamine dehydrogenase", "Glutamine synthetase", "Glutaminase"],
    ans: 4, ansText: "⑤ Glutaminase (글루타미나제)",
    explain: "복원본의 구조식을 반응식으로 표시했습니다. 글루타미나제는 물을 써서 글루타민 곁사슬의 아마이드 질소를 NH₄⁺로 떼어냅니다. 반대 방향에서 글루타민 합성효소는 ATP를 써서 글루탐산에 질소를 붙입니다.",
    choiceNotes: ["AST는 아스파르트산의 아미노기를 다른 분자로 옮깁니다.", "이 반응은 아미노기의 전이가 아닌 아마이드의 가수분해입니다.", "이름이 비슷한 glutamate dehydrogenase는 글루탐산의 산화적 탈아미노화에 관여합니다.", "글루타민 합성효소는 질소를 붙이는 쪽입니다.", "글루타미나제는 질소를 NH₄⁺로 떼는 쪽입니다."],
    related: ["24-18", "25-33"]
  },
  {
    id: "B19-23-41", code: "23-41", ch: "19", nodeId: "19-2", lesson: 3, archivePage: "2",
    kind: "short", tier: "past", reconstructed: true, ppt: "19-1 27p · 요소회로",
    q: "요소회로에서 아르기니노석신산(argininosuccinate)이 분해될 때 생성되는 물질 중 시트르산 회로의 중간체는?",
    ans: "Fumarate", ansText: "푸마르산(Fumarate)",
    explain: "아르기니노석신산 분해효소는 아르기니노석신산을 아르기닌과 푸마르산으로 자릅니다. 말산은 푸마르산에 물이 붙은 뒤 생기는 물질입니다. 복원본에 없는 객관식 선지 대신 단답으로 풀 수 있게 바꿨습니다.",
    related: ["25-37", "24-주8"]
  },
  {
    id: "B19-23-42", code: "23-42", ch: "19", nodeId: "19-3", lesson: 1, archivePage: "2",
    kind: "short", tier: "past", ungradable: true, ppt: "19장 · 조효소",
    q: "조효소와 그 역할이 옳게 짝지어진 것은? 복원본에는 ① Coenzyme A — 아실기 전달만 문장이 남아 있습니다. ② 비오틴, ③ FAD, ④ SAM의 설명과 ⑤ 선지는 미복원입니다.",
    ansText: "확인된 짝은 Coenzyme A — 아실기 전달입니다.",
    explain: "조효소 A(CoA)는 아실기를 티오에스터로 붙들어 반응 사이에 전달합니다. 비오틴은 카복실화효소 반응에서 CO₂를 운반하고, FAD는 산화·환원에서 전자를 받으며, SAM은 메틸기를 건넵니다.",
    related: ["24-24", "25-38"]
  },
  {
    id: "B19-23-43", code: "23-43", ch: "19", nodeId: "19-3", lesson: 2, archivePage: "2",
    kind: "short", tier: "past", reconstructed: true, ppt: "19장 · 글리신 분해",
    q: "분해 과정에서 글리옥실산과 옥살산을 거쳐 옥살산칼슘 결정 형성에 기여할 수 있는 아미노산은?",
    ans: "Glycine", ansText: "글리신(Glycine, Gly)",
    explain: "강의에서 다루는 경로는 글리신 → 글리옥실산 → 옥살산입니다. 옥살산이 칼슘 이온과 결합하면 옥살산칼슘 결정이 생길 수 있습니다. 객관식 선지는 미복원입니다.",
    related: ["24-26", "25-40"]
  },
  {
    id: "B19-23-44", code: "23-44", ch: "19", nodeId: "19-3", lesson: 3, archivePage: "2",
    kind: "mc", tier: "past", modified: true, ppt: "19장 · 페닐알라닌 대사",
    q: "복원 그림에서 벤젠 고리의 para 위치에 –OH가 붙습니다(페닐알라닌 → 타이로신). 이 반응의 효소와 효소 결핍으로 생기는 질환의 짝은?",
    choices: ["Tyrosine hydroxylase — 타이로신혈증 III형", "Homogentisate 1,2-dioxygenase — 알캅톤뇨증", "Phenylalanine hydroxylase — 페닐케톤뇨증", "Phenylalanine hydroxylase — 알캅톤뇨증", "Tyrosine aminotransferase — 타이로신혈증 II형"],
    ans: 2, ansText: "③ 페닐알라닌 수산화효소(PAH) — 페닐케톤뇨증(PKU)",
    explain: "PAH(페닐알라닌 수산화효소)가 페닐알라닌 고리에 –OH를 붙여 타이로신을 만듭니다. PAH 활성이 떨어지면 페닐알라닌이 쌓입니다. 그림은 반응 설명으로 옮겼고 복원 선지의 효소명 오기는 문맥에 맞게 표준화했습니다.",
    choiceNotes: ["타이로신 수산화효소는 타이로신에서 L-DOPA를 만드는 효소입니다.", "알캅톤뇨증의 효소 짝이지만, 타이로신 분해 중 호모젠티스산을 처리하는 반응입니다.", "PAH가 페닐알라닌을 타이로신으로 바꾸며, 결핍은 PKU와 연결됩니다.", "알캅톤뇨증은 PAH 결핍과 연결되지 않습니다.", "II형에 해당하는 효소 짝이지만, 타이로신의 아미노기를 옮기는 별도 반응입니다."],
    related: ["24-서2", "25-39"]
  },
  {
    id: "B19-23-45", code: "23-45", ch: "19", nodeId: "19-3", lesson: 3, archivePage: "2–3",
    kind: "short", tier: "past", ungradable: true, ppt: "19장 · 분지사슬 아미노산",
    q: "단풍당뇨증(MSUD) 설명 중 옳지 않은 것은? 복원본에서 류신·이소류신·발린과 BCKDH 복합체가 언급되지만, 각 선지의 설명은 남아 있지 않습니다.",
    ansText: "원래 오답 선지는 확인할 수 없습니다.",
    explain: "류신·이소류신·발린의 아미노기가 먼저 제거되어 분지사슬 α-케토산이 만들어집니다. BCKDH(분지사슬 α-케토산 탈수소효소 복합체)는 그 다음 산화적 탈카복실화를 촉매합니다. 이 복합체가 결핍되면 해당 아미노산과 케토산이 축적됩니다.",
    related: ["24-23", "25-39"]
  },
  {
    id: "B19-23-46", code: "23-46", ch: "19", nodeId: "19-3", lesson: 1, archivePage: "3",
    kind: "short", tier: "past", reconstructed: true, ppt: "19장 · 비타민 B₁₂",
    q: "다음 두 반응이 공통으로 사용하는 비타민은?\n① 5-메틸-THF가 메틸기를 건네 호모시스테인이 메티오닌이 된다.\n② 메틸말로닐-CoA가 석시닐-CoA로 바뀐다.",
    ans: "Vitamin B12", ansText: "비타민 B₁₂(코발라민)",
    explain: "메티오닌 합성효소는 메틸코발라민을 매개로 5-메틸-THF의 메틸기를 호모시스테인에 전달합니다. 메틸말로닐-CoA 뮤테이스는 아데노실코발라민을 써서 기질의 골격을 재배열합니다. 두 조효소는 모두 비타민 B₁₂ 유도체입니다.",
    related: ["23-34", "24-25"]
  }
];
