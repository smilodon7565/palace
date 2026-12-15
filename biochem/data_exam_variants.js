// 기존 족보·예상 문항 ID와 일대일로 대응하는 5지선다 학습용 변형.
window.BIOCHEM_EXAM_VARIANTS = {
  "B18-24-27": {
    q: "세포질 지방산 합성이 진행 중이다. ACC만 억제했을 때 새 malonyl-CoA의 양과, 남은 malonyl기가 FAS에서 거치는 반응 순서가 옳게 짝지어진 것은?",
    choices: [
      "감소 / 축합 → 환원 → 탈수 → 환원",
      "감소 / 축합 → 탈수 → 환원 → 환원",
      "증가 / 축합 → 환원 → 탈수 → 환원",
      "감소 / 환원 → 축합 → 탈수 → 환원",
      "증가 / 축합 → 탈수 → 환원 → 환원"
    ],
    ans: 0,
    explain: "세포질 ACC가 malonyl-CoA를 공급한다. FAS의 축합 뒤 두 번의 NADPH 의존 환원 사이에 탈수가 끼어 있다."
  },
  "B18-24-주5": {
    q: "간세포에 ATP와 HCO₃⁻, acetyl-CoA는 충분하지만 비오틴 의존 반응에서만 문제가 생겼다. 지방산 합성이 줄어든 직접 원인은?",
    choices: [
      "FAS가 acetyl-CoA를 만들지 못해 ACC의 카복실화 기질이 감소했다.",
      "ATP citrate lyase가 malonyl-CoA를 만들지 못해 ACC의 생성물이 감소했다.",
      "ACC가 malonyl-CoA를 만들지 못해 FAS의 연장 기질 공급이 감소했다.",
      "Malic enzyme이 acetyl-CoA를 카복실화하지 못해 FAS의 시작 기질이 감소했다.",
      "CPT1이 malonyl기를 카르니틴에 옮기지 못해 FAS의 연장 기질 공급이 감소했다."
    ],
    ans: 2,
    explain: "ACC는 비오틴과 ATP를 사용하여 acetyl-CoA를 카복실화한다. Malonyl-CoA는 FAS의 두 탄소 연장에 쓰인다."
  },
  "B18-25-41": {
    q: "간세포의 ATP가 감소하여 AMPK가 활성화됐다. ACC에 대한 직접 효과와 장쇄 지방산의 미토콘드리아 유입 변화로 가장 타당한 것은?",
    choices: [
      "ACC 인산화·활성화 → malonyl-CoA 증가 → CPT1 억제 완화",
      "ACC 탈인산화·억제 → malonyl-CoA 감소 → CPT1 억제 강화",
      "ACC 인산화·억제 → malonyl-CoA 증가 → CPT1 억제 강화",
      "ACC 탈인산화·활성화 → malonyl-CoA 감소 → CPT1 억제 완화",
      "ACC 인산화·억제 → malonyl-CoA 감소 → CPT1 억제 완화"
    ],
    ans: 4,
    explain: "AMPK는 ACC를 인산화해 억제한다. 그 결과 CPT1을 억제하는 malonyl-CoA가 줄어든다."
  },
  "B18-24-32": {
    q: "스테롤이 낮고 Insig가 분해되는 조건에서 인슐린과 LXR 활성화가 함께 나타났다. 간의 지방산 합성 유전자 발현이 오르는 기전으로 타당한 것은?",
    choices: [
      "Insig 감소로 SCAP–SREBP의 ER 이탈이 쉬워지고, 인슐린·LXR은 SREBP-1c를 통한 지방산 합성을 촉진한다.",
      "Insig 감소로 SCAP–SREBP의 ER 체류가 늘고, 인슐린·LXR은 SREBP-1c 전사를 높인다.",
      "Insig 감소로 SREBP 이동이 쉬워지지만, 인슐린·LXR은 SREBP-1c 전사를 함께 낮춘다.",
      "Insig 감소로 성숙 SREBP의 핵 이동이 막히고, LXR이 ACC를 직접 탈인산화한다.",
      "Insig 감소로 SCAP–SREBP가 ER에 머물고, LXR이 CPT1을 통해 지방산 합성을 높인다."
    ],
    ans: 0,
    explain: "Insig는 SCAP–SREBP를 ER에 붙잡는다. 인슐린과 LXR은 지방산 합성 유전자 발현을 유도하는 SREBP-1c 축을 촉진한다."
  },
  "B18-25-47": {
    q: "간세포에 인슐린과 LXR 작용을 모방하는 자극을 준 뒤 AMPK도 강제로 켰다. 지방산 합성 유전자 발현과 ACC의 단기 활성에 대해 옳은 것은?",
    choices: [
      "인슐린·LXR은 합성 유전자 발현을 억제하는 방향이고, AMPK는 ACC를 인산화해 활성화한다.",
      "인슐린·LXR은 합성 유전자 발현을 촉진하는 방향이고, AMPK는 ACC를 인산화해 단기 활성을 억제한다.",
      "인슐린·LXR은 합성 유전자 발현을 촉진하는 방향이고, AMPK는 ACC를 탈인산화해 활성화한다.",
      "인슐린·LXR은 합성 유전자 발현을 억제하는 방향이고, AMPK는 ACC를 탈인산화해 억제한다.",
      "인슐린·LXR은 합성 유전자 발현을 촉진하는 방향이고, AMPK는 CPT1만 조절하여 ACC에 영향이 없다."
    ],
    ans: 1,
    explain: "전사 조절과 효소 활성 조절은 다른 층위다. AMPK는 인슐린·LXR의 전사 효과와 별개로 ACC의 활성을 낮출 수 있다."
  },
  "B18-24-30": {
    q: "미토콘드리아에서 복합체 I만 억제했다. β-산화 반응의 전자 중 복합체 I을 통하지 않고 Q에 도달하는 직접 경로는?",
    choices: [
      "Acyl-CoA dehydrogenase → NADH → 복합체 I → Q",
      "β-Hydroxyacyl-CoA dehydrogenase → ETF → ETF:Q oxidoreductase → Q",
      "Enoyl-CoA hydratase → FADH₂ → 복합체 II → Q",
      "β-Ketothiolase → NADH → 복합체 I → Q",
      "Acyl-CoA dehydrogenase → ETF → ETF:Q oxidoreductase → Q"
    ],
    ans: 4,
    explain: "β-산화 첫 단계의 플라빈 전자는 전자전달 플라보단백질 ETF를 거쳐 Q에 전달된다. 3단계의 NADH는 복합체 I과 연결된다."
  },
  "B18-25-45": {
    q: "β-산화 기질에 trans-Δ²-enoyl-CoA를 넣고 hydratase를 정상으로 유지했다. NAD⁺를 제거할 때 직접 막히는 반응과 전자 경로는?",
    choices: [
      "trans-Δ²-enoyl-CoA → L-3-hydroxyacyl-CoA / 생성 NADH → 복합체 I",
      "L-3-hydroxyacyl-CoA → 3-ketoacyl-CoA / 생성 NADH → 복합체 I",
      "L-3-hydroxyacyl-CoA → 3-ketoacyl-CoA / 생성 플라빈 전자 → ETF",
      "3-ketoacyl-CoA → acetyl-CoA와 짧아진 acyl-CoA / 생성 NADH → 복합체 I",
      "포화 acyl-CoA → trans-Δ²-enoyl-CoA / 생성 NADH → 복합체 I"
    ],
    ans: 1,
    explain: "수화 다음 반응에서 3-hydroxyacyl-CoA dehydrogenase가 NAD⁺를 환원한다. Thiolase는 그 뒤 CoA로 케토아실 결합을 절단한다."
  },
  "B18-25-4": {
    q: "정제한 미토콘드리아 β-산화 효소계에 acyl-CoA를 직접 공급했다. 한 회전의 효소 배열과 카르니틴 셔틀의 관계는?",
    choices: [
      "산화효소 → 수화 → 탈수소 → 티올분해 / 카르니틴 전이효소는 수송 단계에 작용한다.",
      "탈수소 → 수화 → 탈수소 → 티올분해 / 카르니틴 전이효소는 수송 단계에 작용한다.",
      "탈수소 → 탈수 → 탈수소 → 가수분해 / 카르니틴 전이효소는 수송 단계에 작용한다.",
      "탈수소 → 수화 → 티올분해 → 탈수소 / CPT2가 회전의 두 번째 단계를 촉매한다.",
      "수화 → 탈수소 → 탈수소 → 티올분해 / CPT1이 회전의 마지막 단계를 촉매한다."
    ],
    ans: 1,
    explain: "미토콘드리아 β-산화의 첫 효소는 전자를 ETF에 주는 탈수소효소다. 카르니틴 전이효소는 기질을 공급하는 셔틀에 속한다."
  },
  "B18-24-주10": {
    q: "포화 짝수 지방산을 자유 지방산에서 완전히 산화시킨다. NADH당 2.5 ATP, FADH₂당 1.5 ATP, acetyl-CoA당 10 ATP, 활성화 비용 2 ATP일 때 C18 → C20의 변화는?",
    choices: [
      "β-산화 9 → 10회 / acetyl-CoA 9 → 10개 / 순 ATP 124 → 138",
      "β-산화 8 → 9회 / acetyl-CoA 8 → 9개 / 순 ATP 110 → 124",
      "β-산화 8 → 9회 / acetyl-CoA 9 → 10개 / 순 ATP 120 → 134",
      "β-산화 8 → 9회 / acetyl-CoA 9 → 10개 / 순 ATP 122 → 136",
      "β-산화 8 → 9회 / acetyl-CoA 9 → 10개 / 순 ATP 120 → 130"
    ],
    ans: 2,
    explain: "C18은 8×4+9×10−2=120, C20은 9×4+10×10−2=134다. 마지막 티올분해는 acetyl-CoA 두 개를 낸다."
  },
  "B18-24-주12": {
    q: "장쇄 acyl-CoA가 외막의 세포질 쪽에 공급됐다. 정상 셔틀을 따라 내막을 지나는 형태와 기질 쪽에서 일어나는 반응은?",
    choices: [
      "CPT2가 만든 acylcarnitine이 내막을 지나고 CPT1이 acyl-CoA를 재생한다.",
      "Acyl-CoA가 내막을 지나고 CPT2가 기질에서 acylcarnitine을 만든다.",
      "CPT1이 만든 acetylcarnitine이 내막을 지나고 CPT2가 장쇄 acyl-CoA를 재생한다.",
      "Free carnitine에 결합하지 않은 장쇄 아실기가 내막을 지나고 CPT1이 CoA를 연결한다.",
      "CPT1이 만든 acylcarnitine이 내막을 지나고 CPT2가 acyl-CoA를 재생한다."
    ],
    ans: 4,
    explain: "CPT1은 아실기를 카르니틴에 옮긴다. 내막 운반체가 acylcarnitine을 수송하면 CPT2가 기질 쪽에서 CoA에 아실기를 돌려준다."
  },
  "B18-25-43": {
    q: "카르니틴 셔틀의 효소를 각각 발현한 실험에서 malonyl-CoA에 의해 억제되는 반응을 찾는다. 옳은 것은?",
    choices: [
      "CPT2의 장쇄 acyl-CoA → acylcarnitine 전환",
      "CPT1의 acylcarnitine → 장쇄 acyl-CoA 전환",
      "CPT1의 장쇄 acyl-CoA → acylcarnitine 전환",
      "내막 translocase의 acylcarnitine → 장쇄 acyl-CoA 전환",
      "Acyl-CoA synthetase의 장쇄 acyl-CoA → acylcarnitine 전환"
    ],
    ans: 2,
    explain: "Malonyl-CoA는 CPT1을 억제해 합성 중인 지방산이 곧바로 미토콘드리아에서 산화되는 흐름을 줄인다."
  },
  "B18-24-29": {
    q: "간의 콜레스테롤 신생합성에서 탄소 골격의 직접 흐름을 순서대로 묶었다. 옳은 것은?",
    choices: [
      "Acetyl-CoA → fumarate → mevalonate → squalene",
      "Acetyl-CoA → HMG-CoA → squalene → mevalonate",
      "Acetyl-CoA → mevalonate → HMG-CoA → squalene",
      "Acetyl-CoA → HMG-CoA → mevalonate → squalene",
      "Fumarate → HMG-CoA → mevalonate → squalene"
    ],
    ans: 3,
    explain: "HMG-CoA가 환원되어 mevalonate가 되고, mevalonate 유래 활성 이소프렌 단위가 이어져 squalene이 된다. Fumarate는 이 경로의 직접 중간체가 아니다."
  },
  "B18-24-31": {
    q: "콜레스테롤 공급과 분배에 대한 설명을 고른다. 스타틴 표적과 콜레스테롤 유래 산물이 모두 맞는 것은?",
    choices: [
      "HMG-CoA synthase / 담즙산·스테로이드의 전구체이며 7-dehydrocholesterol은 비타민 D₃ 전구체",
      "HMG-CoA reductase / 담즙산·프로스타글란딘의 전구체이며 7-dehydrocholesterol은 비타민 D₃ 전구체",
      "HMG-CoA reductase / 담즙산·스테로이드의 전구체이며 squalene은 피부의 직접 비타민 D₃ 전구체",
      "Squalene synthase / 담즙산·류코트리엔의 전구체이며 7-dehydrocholesterol은 비타민 D₃ 전구체",
      "HMG-CoA reductase / 담즙산·스테로이드의 전구체이며 7-dehydrocholesterol은 비타민 D₃ 전구체"
    ],
    ans: 4,
    explain: "스타틴은 mevalonate 생성 효소를 억제한다. 콜레스테롤에서 담즙산과 스테로이드가 만들어지며, 비타민 D₃의 직접 전구체는 같은 합성 경로의 7-dehydrocholesterol이다."
  },
  "B18-25-46": {
    q: "표지 acetyl-CoA를 이용해 콜레스테롤을 합성시키고, 생성된 콜레스테롤로 스테로이드를 만든다. 예상할 결과는?",
    choices: [
      "콜레스테롤의 고리 탄소는 fumarate에서 유래하고, 스테로이드 수용체는 표적 유전자 전사를 조절한다.",
      "콜레스테롤 탄소 골격은 acetyl-CoA에서 유래하고, 스테로이드는 모두 세포막 GPCR에서만 작용한다.",
      "콜레스테롤 탄소 골격은 mevalonate를 거치지 않으며, 간에서 담즙산으로 전환된다.",
      "콜레스테롤 탄소 골격은 acetyl-CoA에서 유래하고, 전형적 스테로이드 수용체는 표적 유전자 전사를 조절한다.",
      "콜레스테롤의 고리 탄소는 acetyl-CoA에서 오지만 곁사슬은 aspartate에서 공급된다."
    ],
    ans: 3,
    explain: "콜레스테롤 탄소는 acetyl-CoA에서 유래하고 경로는 HMG-CoA reductase를 거친다. 콜레스테롤은 간에서 담즙산으로도 바뀌며, 전형적인 스테로이드 신호는 세포 내 수용체를 거친다."
  },
  "B18-24-33": {
    q: "정상 지단백질의 소수성 중심부와 혈장에 노출되는 표면을 재구성하려고 한다. 맞는 배치는?",
    choices: [
      "중심부 TAG·유리 콜레스테롤 / 표면 인지질·콜레스테릴 에스터·아포지단백질",
      "중심부 인지질·콜레스테릴 에스터 / 표면 TAG·유리 콜레스테롤·아포지단백질",
      "중심부 유리 콜레스테롤·아포지단백질 / 표면 인지질·콜레스테릴 에스터·TAG",
      "중심부 TAG·콜레스테릴 에스터 / 표면 인지질·유리 콜레스테롤·아포지단백질",
      "중심부 TAG·DNA / 표면 인지질·콜레스테릴 에스터·아포지단백질"
    ],
    ans: 3,
    explain: "TAG와 콜레스테릴 에스터는 소수성이 강해 중심부에 놓인다. 인지질과 유리 콜레스테롤, 아포지단백질은 표면에 위치하며 DNA는 정상 구조 성분이 아니다."
  },
  "B18-24-34": {
    q: "식사 유래 TAG, 간에서 새로 합성한 TAG, 말초에서 제거한 콜레스테롤을 따로 표지했다. 주된 초기 운반체의 순서는?",
    choices: [
      "VLDL / chylomicron / HDL",
      "Chylomicron / VLDL / HDL",
      "Chylomicron / LDL / VLDL",
      "HDL / VLDL / chylomicron",
      "Chylomicron / HDL / LDL"
    ],
    ans: 1,
    explain: "장 유래 지질은 chylomicron, 간 유래 TAG는 VLDL이 운반한다. HDL은 말초 콜레스테롤 회수에 관여한다."
  },
  "B18-25-48": {
    q: "간에서 분비된 apoB-100 지단백질 중 간에 바로 회수되지 않고 말초에서 TAG를 잃는 입자를 추적했다. 관찰할 변화는?",
    choices: [
      "VLDL → LDL → IDL / 남은 입자에서 TAG 비중이 증가한다.",
      "VLDL → IDL → HDL / 남은 입자가 주로 말초 콜레스테롤 역수송을 한다.",
      "VLDL → IDL → LDL / 남은 입자에서 콜레스테릴 에스터 비중이 증가한다.",
      "Chylomicron → IDL → LDL / 남은 입자에서 콜레스테릴 에스터 비중이 증가한다.",
      "VLDL → IDL → LDL / 남은 입자의 주된 중심 지질은 DAG가 된다."
    ],
    ans: 2,
    explain: "VLDL은 TAG를 잃고 IDL을 거쳐 LDL이 될 수 있다. LDL은 상대적으로 콜레스테릴 에스터가 풍부하다."
  },
  "B18-24-28": {
    q: "표지 linoleate가 arachidonate로 전환됐다. 표지가 이어지는 두 효소 계열과 생성물의 짝으로 옳은 것은?",
    choices: [
      "COX → prostaglandin·leukotriene / lipoxygenase → thromboxane",
      "COX → prostaglandin·thromboxane / lipoxygenase → leukotriene",
      "COX → leukotriene / lipoxygenase → prostaglandin·thromboxane",
      "COX → prostaglandin / lipoxygenase → thromboxane·leukotriene",
      "COX → thromboxane·leukotriene / lipoxygenase → prostaglandin"
    ],
    ans: 1,
    explain: "Linoleate에서 만들어지거나 식이에서 들어온 arachidonate가 두 경로로 갈라진다. COX는 PG와 TX, lipoxygenase는 LT 경로를 제공한다."
  },
  "B18-25-42": {
    q: "세포에 표지 linoleate로부터 유래한 arachidonate가 충분하다. COX만 완전히 억제하고 5-lipoxygenase를 유지하면 직접 합성이 차단되는 짝은?",
    choices: [
      "TXA₂와 leukotriene",
      "Prostaglandin과 leukotriene",
      "Arachidonate와 leukotriene",
      "Linoleate와 prostaglandin",
      "TXA₂와 prostaglandin"
    ],
    ans: 4,
    explain: "TXA₂와 PG는 arachidonate의 COX 경로 산물이다. LT는 5-lipoxygenase 가지에서 만들어질 수 있다."
  },
  "B18-24-35": {
    q: "활성화 혈소판에서 arachidonate로부터 생성되는 물질 중 혈소판 응집과 혈관 수축을 함께 유도하는 신호는?",
    choices: [
      "COX 산물 PGH₂를 거쳐 만들어지는 TXA₂",
      "COX 산물 PGH₂를 거쳐 만들어지는 PGI₂",
      "5-lipoxygenase 경로에서 만들어지는 LTB₄",
      "5-lipoxygenase 경로에서 만들어지는 TXA₂",
      "COX 산물 PGH₂를 거쳐 만들어지는 LTC₄"
    ],
    ans: 0,
    explain: "TXA₂는 COX 경로의 PGH₂에서 만들어진다. PGI₂는 혈소판 응집을 억제하고 혈관을 이완시키는 방향으로 작용한다."
  },
  "B18-24-서3": {
    q: "Gq–PLC 신호 직후 세포질 Ca²⁺가 일시적으로 증가했다. 막에 남는 생성물과 ER에서 Ca²⁺를 방출시키는 생성물의 짝으로 옳은 것은?",
    choices: [
      "막의 IP₃ → PKC 활성화 / DAG → ER의 IP₃ 수용체 활성화",
      "막의 DAG → PKC 활성화에 관여 / IP₃ → ER의 IP₃ 수용체 활성화",
      "막의 PIP₃ → PKC 활성화 / IP₂ → ER의 IP₃ 수용체 활성화",
      "막의 DAG → ER의 IP₃ 수용체 활성화 / IP₃ → 막 결합 PKC 활성화",
      "막의 phosphatidic acid → PKC 활성화 / IP₃ → ER의 ryanodine 수용체 직접 활성화"
    ],
    ans: 1,
    explain: "PLC가 PIP₂를 자르면 소수성 DAG는 막에 남고 수용성 IP₃는 ER의 IP₃ 수용체에 결합한다."
  },
  "B18-25-52": {
    q: "PLC가 절단하면 DAG와 inositol 1,4,5-trisphosphate가 나오고, PI3K가 인산화하면 PIP₃가 만들어진다. 이 두 반응의 공통 기질은?",
    choices: [
      "Phosphatidylinositol 3,4-bisphosphate",
      "Phosphatidylinositol 4-phosphate",
      "Phosphatidylinositol 3,4,5-trisphosphate",
      "Phosphatidylinositol 3,5-bisphosphate",
      "Phosphatidylinositol 4,5-bisphosphate"
    ],
    ans: 4,
    explain: "PI(4,5)P₂를 PLC가 절단하면 IP₃와 DAG가 생긴다. PI3K는 같은 지질의 3번 위치에 인산기를 붙인다."
  },
  "B18-NEW-1": {
    q: "세포 A는 LDL의 수용체 매개 유입부터 낮고, 세포 B는 유입은 가능하지만 LDL 유래 콜레스테롤이 후기 엔도솜·리소솜에 축적된다. 가장 잘 맞는 결함은?",
    choices: [
      "A: NPC 단백질 경로 / B: LDL 수용체 경로(FH)",
      "A: LCAT 경로 / B: CPT1 경로",
      "A: LDL 수용체 경로(FH) / B: NPC 단백질 경로",
      "A: LDL 수용체 경로(FH) / B: LCAT 경로",
      "A: NPC 단백질 경로 / B: SR-BI 경로"
    ],
    ans: 2,
    explain: "대표적인 LDL 수용체 결함형 FH는 혈중 LDL 제거가 저하된다. NPC 결함은 세포에 유입된 콜레스테롤의 엔도솜·리소솜 밖 이동을 막는다."
  },
  "B18-NEW-2": {
    q: "세 신호에서 처음 작용하는 효소 계열을 순서대로 고른다. ① 알킬아실 인지질의 sn-2 아실기를 떼어 PAF 합성 시작 ② PIP₂에서 IP₃와 DAG 생성 ③ PIP₃를 만들어 AKT 모집.",
    choices: [
      "PLA₂ / PLC / PI3K",
      "PLC / PLA₂ / PI3K",
      "PLA₂ / PLD / PI3K",
      "PLA₂ / PLC / PTEN",
      "PLD / PLC / PLA₂"
    ],
    ans: 0,
    explain: "PLA₂가 만든 lyso-PAF를 아세틸화하면 PAF가 되고, PAF acetylhydrolase가 아세틸기를 제거해 신호를 끈다. PLC는 PIP₂를 절단하고, PI3K가 만든 PIP₃는 AKT의 막 모집을 돕는다."
  },
  "B18-NEW-3": {
    q: "콜레스테롤에서 pregnenolone까지는 정상이나 CYP17A1의 17,20-lyase 활성만 크게 감소했다. 가장 직접적인 기전은?",
    choices: [
      "콜레스테롤 → pregnenolone 흐름이 감소하여 모든 스테로이드의 공통 전구체 공급이 줄어든다.",
      "Progesterone → 11-deoxycorticosterone 흐름이 감소하여 미네랄코르티코이드 공급이 선택적으로 줄어든다.",
      "17-OH-pregnenolone → DHEA 흐름이 증가하여 안드로겐 전구체 공급이 늘어난다.",
      "17-OH-pregnenolone → DHEA 흐름이 감소하여 안드로겐 전구체 공급이 줄어든다.",
      "Pregnenolone → progesterone 흐름이 막혀 DHEA가 형성될 수 없게 된다."
    ],
    ans: 3,
    explain: "DHEA는 17-OH-pregnenolone에 대한 CYP17A1의 17,20-lyase 반응으로 생성된다. 콜레스테롤에서 pregnenolone까지는 별도 효소 단계다."
  },
  "B19-24-19": {
    q: "간 미토콘드리아에서 CPS I은 정상인데 OTC만 억제했다. 직접 막히는 반응은?",
    choices: [
      "Carbamoyl phosphate + ornithine → citrulline + Pi",
      "Carbamoyl phosphate + aspartate → carbamoyl aspartate + Pi",
      "Citrulline + aspartate + ATP → argininosuccinate + AMP + PPi",
      "Argininosuccinate → arginine + fumarate",
      "Arginine + H₂O → ornithine + urea"
    ],
    ans: 0,
    explain: "OTC는 carbamoyl phosphate의 carbamoyl기를 ornithine에 전달해 citrulline을 만든다."
  },
  "B19-24-20": {
    q: "요소회로와 주변 대사의 물질이 함께 검출됐다. 요소회로 효소의 직접 기질 또는 중간체에 둘 다 해당하는 짝은?",
    choices: [
      "Glutamate와 carbamoyl phosphate",
      "Citrate와 citrulline",
      "Glutamate와 fumarate",
      "Aspartate와 carbamoyl phosphate",
      "Citrate와 ornithine"
    ],
    ans: 3,
    explain: "Aspartate는 citrulline에 합쳐지고, carbamoyl phosphate는 ornithine의 기질이다. Glutamate와 citrate는 회로 주변 대사물이다."
  },
  "B19-25-35": {
    q: "간세포에서 생성된 요소의 합성 직전 경로를 역추적한다. 요소를 방출하고 남는 물질이 다음 회전의 미토콘드리아 OTC 기질로 다시 투입되는 반응은?",
    choices: [
      "Argininosuccinate → fumarate + arginine",
      "Citrulline + aspartate → argininosuccinate",
      "Ornithine + carbamoyl phosphate → citrulline",
      "Glutamine → glutamate + NH₄⁺",
      "Arginine → urea + ornithine"
    ],
    ans: 4,
    explain: "Arginase는 arginine을 가수분해해 요소를 방출한다. 생성된 ornithine은 미토콘드리아에서 다시 OTC에 사용된다."
  },
  "B19-24-21": {
    q: "동위원소 재배치를 막은 간세포 효소계에서 NH₄⁺의 N만 ¹⁵N이고 aspartate의 N은 ¹⁴N이다. 이 회로가 직접 만든 요소의 질소는?",
    choices: [
      "¹⁵N 2개 / 두 질소가 모두 carbamoyl phosphate를 거친다.",
      "¹⁴N 2개 / 두 질소가 모두 aspartate를 거친다.",
      "¹⁵N 1개와 ¹⁴N 1개 / ¹⁵N은 aspartate를 거친다.",
      "¹⁵N 1개와 ¹⁴N 1개 / ¹⁵N은 carbamoyl phosphate를 거친다.",
      "¹⁵N 1개와 ¹⁴N 1개 / ¹⁵N은 재생되는 ornithine의 질소에서 공급된다."
    ],
    ans: 3,
    explain: "첫 질소는 CPS I이 NH₄⁺를 편입해 만든 carbamoyl phosphate, 둘째 질소는 세포질 aspartate에서 온다."
  },
  "B19-24-22": {
    q: "요소 1분자 합성의 ATP 비용과 fumarate 연계를 올바르게 짝지은 것은?",
    choices: [
      "ATP 3분자·고에너지 인산결합 3개 / fumarate → malate → OAA에서 NADH 회수 가능",
      "ATP 4분자·고에너지 인산결합 4개 / fumarate → malate → OAA에서 FADH₂ 회수 가능",
      "ATP 3분자·고에너지 인산결합 4개 / fumarate가 직접 acetyl-CoA로 전환되며 ATP 생성",
      "ATP 3분자·고에너지 인산결합 4개 / fumarate → malate → OAA에서 NADH 회수 가능",
      "ATP 2분자·고에너지 인산결합 4개 / malate → OAA에서 NADPH 회수 가능"
    ],
    ans: 3,
    explain: "CPS I에서 ATP 두 분자가 ADP로, argininosuccinate 합성에서 ATP 한 분자가 AMP로 바뀐다. Malate 산화에서 NADH가 생성될 수 있다."
  },
  "B19-24-주7": {
    q: "근육에서 온 alanine의 질소가 회로를 통해 요소로 배출되는 전체 과정의 주 기관과 세포 내 구획은?",
    choices: [
      "간 / 세포질에서 시작하고 미토콘드리아에서 요소를 방출한다.",
      "간 / 미토콘드리아에서 시작하고 세포질에서 요소를 방출한다.",
      "골격근 / 미토콘드리아에서 시작하고 세포질에서 요소를 방출한다.",
      "신장 / 세포질에서 시작하고 미토콘드리아에서 요소를 방출한다.",
      "간 / 시작과 방출 모두 미토콘드리아에서 일어난다."
    ],
    ans: 1,
    explain: "간에서 CPS I과 OTC는 미토콘드리아에 있고, citrulline 이후 반응과 arginase에 의한 요소 생성은 세포질에서 일어난다."
  },
  "B19-24-주8": {
    q: "세포질 요소회로 유래 fumarate의 탄소를 미토콘드리아로 보내고자 한다. 강의의 회로 연결 모델에서 올바른 순서는?",
    choices: [
      "세포질 fumarate → OAA → 내막 수송 → 기질에서 malate 생성",
      "세포질 fumarate → citrate → 내막 수송 → 기질에서 aspartate 직접 생성",
      "세포질 fumarate → malate → 내막 수송 → 기질에서 OAA 전환 가능",
      "세포질 fumarate 그대로 내막 수송 → 기질에서만 malate 생성",
      "세포질 fumarate → malate → 내막 수송 → 기질에서 pyruvate와 NH₄⁺ 직접 생성"
    ],
    ans: 2,
    explain: "Fumarate는 수화되어 malate가 되며, malate는 미토콘드리아로 들어가 OAA로 산화될 수 있다."
  },
  "B19-25-37": {
    q: "Argininosuccinate lyase만 차단했다. 상류 기질과 이 반응의 두 직접 생성물은 어떻게 변하는가?",
    choices: [
      "Argininosuccinate 축적 / ornithine과 urea의 해당 반응 유래 생성량 감소",
      "Citrulline 축적 / argininosuccinate와 fumarate의 해당 반응 유래 생성량 감소",
      "Argininosuccinate 축적 / arginine과 fumarate의 해당 반응 유래 생성량 감소",
      "Arginine 축적 / argininosuccinate와 malate의 해당 반응 유래 생성량 감소",
      "Argininosuccinate 축적 / arginine과 succinate의 해당 반응 유래 생성량 감소"
    ],
    ans: 2,
    explain: "이 lyase는 argininosuccinate를 arginine과 fumarate로 쪼갠다. Ornithine과 요소를 만드는 효소는 다음 단계의 arginase다."
  },
  "B19-24-13": {
    q: "ALT와 AST가 함께 활성을 잃었다. 두 효소의 공통 보결분자단을 보충하자 ALT의 pyruvate–alanine 전환과 AST의 OAA–aspartate 전환이 모두 회복됐다. 가장 타당한 조효소는?",
    choices: [
      "비타민 B₁ 유래 thiamine pyrophosphate",
      "비타민 B₆ 유래 pyridoxal phosphate",
      "비타민 B₂ 유래 FAD",
      "비타민 B₃ 유래 NAD⁺",
      "비타민 B₉ 유래 tetrahydrofolate"
    ],
    ans: 1,
    explain: "ALT와 AST는 아미노기를 옮기는 aminotransferase다. 두 효소 모두 B₆ 유래 PLP를 사용한다."
  },
  "B19-25-32": {
    q: "아미노기전달효소의 첫 반응에서 PLP와 아미노산 사이에 Schiff 염기가 만들어졌다. 첫 기질이 탄소골격으로 떨어져 나간 직후, 조효소와 두 번째 기질에 대한 설명은?",
    choices: [
      "PLP 형태가 NADH를 지니고 다음 α-케토산을 환원한다.",
      "PMP 형태가 CO₂를 지니고 다음 α-케토산을 카복실화한다.",
      "PMP 형태가 아미노기를 지니고 다음 α-케토산에 전달한다.",
      "PLP가 유리 NH₄⁺를 방출하고, 다음 α-케토산은 사용되지 않는다.",
      "PMP가 메틸기를 받아 다음 아미노산으로 전달한다."
    ],
    ans: 2,
    explain: "PLP가 첫 아미노산의 아미노기를 받아 pyridoxamine phosphate(PMP)가 되고, 두 번째 α-케토산에 아미노기를 주면서 PLP가 재생된다."
  },
  "B19-24-16": {
    q: "정제 AST에 aspartate와 α-ketoglutarate만 공급했다. 정반응에서 새로 생기는 두 물질은?",
    choices: [
      "Pyruvate와 glutamate",
      "Oxaloacetate와 glutamine",
      "Fumarate와 glutamate",
      "Oxaloacetate와 glutamate",
      "Succinate와 glutamine"
    ],
    ans: 3,
    explain: "Aspartate의 아미노기를 떼면 탄소골격은 oxaloacetate가 되고, 이를 받은 α-ketoglutarate는 glutamate가 된다."
  },
  "B19-24-17": {
    q: "¹⁵N-아미노산과 표지하지 않은 α-ketoglutarate를 aminotransferase에 공급했다. 정반응 직후 ¹⁵N이 있는 생성물과 원래 아미노산의 탄소골격 형태는?",
    choices: [
      "¹⁵N-glutamate / 대응하는 α-keto acid",
      "¹⁵N-glutamine / 대응하는 α-keto acid",
      "¹⁵NH₄⁺ / 대응하는 α-keto acid",
      "¹⁵N-glutamate / 대응하는 α-hydroxy acid",
      "¹⁵N-aspartate / 대응하는 α-keto acid"
    ],
    ans: 0,
    explain: "아미노기 전이는 유리 암모늄을 내놓지 않고 아미노기를 α-ketoglutarate로 옮겨 glutamate를 만든다."
  },
  "B19-24-18": {
    q: "간 미토콘드리아에 [아미노-¹⁵N]glutamate와 NAD⁺를 주고 GDH의 산화 방향만 관찰했다. 생성물 조합은?",
    choices: [
      "¹⁵N-aspartate + α-ketoglutarate + NADH",
      "¹⁵NH₄⁺ + oxaloacetate + NADH",
      "¹⁵NH₄⁺ + α-ketoglutarate + NAD⁺",
      "¹⁵N-glutamine + α-ketoglutarate + NADH",
      "¹⁵NH₄⁺ + α-ketoglutarate + NADH"
    ],
    ans: 4,
    explain: "Glutamate dehydrogenase의 산화적 탈아미노화에서 암모늄과 α-ketoglutarate가 나오고, 이 조건의 전자수용체 NAD⁺가 NADH로 환원된다."
  },
  "B19-25-33": {
    q: "말초에서 간으로 질소가 운반되고 간의 요소회로가 TCA 회로와 연결된다. 두 현상을 정확히 설명하는 것은?",
    choices: [
      "Glutamine은 암모니아를 운반하고, argininosuccinate 분해에서 나온 succinate가 TCA 회로와 연결된다.",
      "Alanine이 요소의 둘째 질소를 직접 공급하고, argininosuccinate가 fumarate를 방출한다.",
      "Glutamine이 요소의 둘째 질소를 직접 공급하고, AST가 aspartate를 pyruvate로 바꾼다.",
      "Glutamate가 carbamoyl phosphate 없이 ornithine에 질소를 넘기고, arginase가 fumarate를 만든다.",
      "Glutamine은 암모니아를 운반하고, argininosuccinate 분해에서 나온 fumarate가 TCA 회로와 연결된다."
    ],
    ans: 4,
    explain: "Glutamine은 안전한 질소 운반 형태다. 둘째 요소 질소의 직접 공여체는 aspartate이며 TCA 연결 물질 fumarate는 argininosuccinate lyase에서 나온다."
  },
  "B19-24-주6": {
    q: "운동 근육에서 [¹³C]pyruvate와 [¹⁵N]glutamate를 공급했다. 포도당–알라닌 회로를 따르면 두 표지가 간에서 어떻게 처리될 수 있는가?",
    choices: [
      "근육 AST가 두 표지를 aspartate에 모은다. 간에서 탄소는 포도당으로, 질소는 요소로 갈 수 있다.",
      "근육 ALT가 두 표지를 alanine에 모은다. 간에서 탄소는 요소로, 질소는 포도당으로 간다.",
      "근육 LDH가 두 표지를 lactate에 모은다. 간에서 탄소는 포도당으로, 질소는 요소로 간다.",
      "근육 ALT가 만든 alanine은 간에서 OAA로 직접 전환되며 질소를 NH₄⁺로 그대로 방출한다.",
      "근육 ALT가 두 표지를 alanine에 모은다. 간에서 탄소는 포도당으로, 질소는 요소로 갈 수 있다."
    ],
    ans: 4,
    explain: "근육 ALT는 glutamate의 아미노기를 pyruvate에 옮긴다. 간의 역반응은 pyruvate를 회수하며, glutamate로 옮겨진 질소는 요소 합성에 들어갈 수 있다."
  },
  "B19-25-9": {
    q: "장시간 운동 중 근육에서 해당과정 탄소와 아미노산 유래 질소가 하나의 혈중 아미노산에 실려 간으로 향했다. 그 아미노산과 근육의 직접 생성 반응은?",
    choices: [
      "Alanine / pyruvate가 glutamate에서 아미노기를 받는다.",
      "Alanine / oxaloacetate가 glutamate에서 아미노기를 받는다.",
      "Aspartate / pyruvate가 glutamate에서 아미노기를 받는다.",
      "Glutamine / lactate가 glutamate에서 아미노기를 받는다.",
      "Lactate / pyruvate가 glutamate에서 아미노기를 받는다."
    ],
    ans: 0,
    explain: "근육 ALT가 pyruvate와 glutamate로부터 alanine을 만든다. Lactate는 Cori 회로의 탄소 운반체이지만 질소는 운반하지 않는다."
  },
  "B19-24-24": {
    q: "지방산 합성의 bicarbonate 유래 CO₂ 편입과 dTMP 합성의 일탄소 단위 공급에 쓰이는 조효소를 순서대로 고르면?",
    choices: [
      "N⁵,N¹⁰-methylene-THF / 비오틴",
      "PLP / SAM",
      "비오틴 / FAD",
      "비오틴 / N⁵,N¹⁰-methylene-THF",
      "SAM / N¹⁰-formyl-THF"
    ],
    ans: 3,
    explain: "비오틴은 carboxylase에서 CO₂를 운반한다. N⁵,N¹⁰-methylene-THF는 thymidylate synthase 반응에 일탄소 단위를 공급한다."
  },
  "B19-24-주9": {
    q: "Methionine과 ATP를 이용해 만들어지고, 다른 분자에 메틸기를 넘긴 뒤 S-adenosylhomocysteine이 되는 물질은?",
    choices: [
      "5-Methyltetrahydrofolate",
      "S-Adenosylhomocysteine",
      "Methylcobalamin",
      "S-Adenosylmethionine",
      "N⁵,N¹⁰-Methylene-THF"
    ],
    ans: 3,
    explain: "Methionine adenosyltransferase가 SAM을 합성한다. SAM이 메틸기를 건네면 SAH가 된다."
  },
  "B19-25-38": {
    q: "DNA methyltransferase가 cytosine에 메틸기를 전달하는 반응을 정제 효소계에서 관찰했다. 직접 공여체와 공여 후 생성물은?",
    choices: [
      "5-Methyl-THF → DHF",
      "S-Adenosylhomocysteine → SAM",
      "Methylcobalamin → methylmalonyl-CoA",
      "SAM → S-adenosylhomocysteine",
      "N⁵,N¹⁰-Methylene-THF → DHF"
    ],
    ans: 3,
    explain: "DNA methyltransferase는 효소이고, 직접 메틸 공여체는 SAM이다. 메틸기를 잃은 SAM은 SAH가 된다."
  },
  "B19-24-25": {
    q: "위 벽세포 자가면역으로 내인성 인자가 감소한 악성빈혈의 생화학적 연쇄를 고른다.",
    choices: [
      "회장 엽산 흡수 감소 → methionine synthase와 methylmalonyl-CoA mutase의 B₁₂ 결합 증가",
      "회장 B₁₂ 흡수 감소 → thymidylate synthase가 B₁₂를 직접 잃어 단독으로 저하",
      "회장 B₁₂ 흡수 감소 → methionine synthase·methylmalonyl-CoA mutase 기능 저하",
      "회장 비오틴 흡수 감소 → PCC와 methionine synthase가 함께 저하",
      "회장 철 흡수 감소 → methionine synthase·methylmalonyl-CoA mutase 기능 저하"
    ],
    ans: 2,
    explain: "내인성 인자는 회장의 B₁₂ 흡수에 필요하다. 두 효소는 코발라민 의존적이며 thymidylate synthase의 직접 보조기질은 엽산 유도체다."
  },
  "B19-24-26": {
    q: "글리신 대사에서 유래한 glyoxylate가 oxalate 쪽으로 많이 전환됐다. 증가하기 쉬운 결정과 직접 원료의 짝은?",
    choices: [
      "옥살산칼슘 / oxalate",
      "요산염 / glyoxylate",
      "인산칼슘 / oxalate",
      "옥살산칼슘 / succinate",
      "시스틴 / glyoxylate"
    ],
    ans: 0,
    explain: "글리신 관련 대사의 glyoxylate는 oxalate로 전환될 수 있고, oxalate는 칼슘과 결정화할 수 있다."
  },
  "B19-25-40": {
    q: "Glycine 분해의 세 경로를 모두 반영하는 묶음은?",
    choices: [
      "Serine 경유 / glycine cleavage에서 propionyl-CoA 생성 / glyoxylate 경유",
      "Threonine 경유 / glycine cleavage에서 일탄소 단위 생성 / glyoxylate 경유",
      "Serine 경유 / glycine cleavage에서 일탄소 단위 생성 / glyoxylate 경유",
      "Serine 경유 / glycine cleavage에서 일탄소 단위 생성 / 직접 acetyl-CoA 전환",
      "Serine 경유 / glycine cleavage에서 oxaloacetate 생성 / methylmalonate 경유"
    ],
    ans: 2,
    explain: "글리신은 세린으로 전환되거나 glycine cleavage system에서 CO₂·NH₄⁺와 엽산 결합 일탄소 단위를 만들거나 glyoxylate 쪽으로 대사될 수 있다."
  },
  "B19-24-23": {
    q: "분지사슬 아미노산의 아미노기 전이는 정상이지만 그다음 산화적 탈카복실화가 공통으로 막혔다. 함께 축적되는 아미노산 묶음은?",
    choices: [
      "Val·Ile·Lys",
      "Val·Met·Leu",
      "Phe·Tyr·Trp",
      "Ala·Ile·Leu",
      "Val·Ile·Leu"
    ],
    ans: 4,
    explain: "BCKDH는 Val·Ile·Leu에서 나온 분지사슬 α-케토산을 처리한다. 결핍 시 이 아미노산과 대응 α-케토산이 축적된다."
  },
  "B19-24-서2": {
    q: "고전적 PKU에서 혈중 대사물 변화와 신경발달 장애를 연결하는 올바른 설명은?",
    choices: [
      "PAH 감소 → Phe 상승과 Tyr 합성 감소 → 과잉 Phe가 뇌의 다른 큰 중성 아미노산 유입과 경쟁",
      "PAH 감소 → Tyr 상승과 Phe 합성 감소 → 과잉 Tyr가 뇌의 Phe 유입과 경쟁",
      "PAH 감소 → Phe 상승과 Tyr 합성 감소 → 과잉 Phe가 분지사슬 α-케토산 탈수소효소 결핍을 유발",
      "BCKDH 감소 → Phe 상승과 Tyr 합성 감소 → 과잉 Phe가 뇌 수송과 경쟁",
      "PAH 감소 → Phe 상승과 Tyr 합성 증가 → 과잉 Tyr가 뇌 아미노산 유입을 차단"
    ],
    ans: 0,
    explain: "PAH는 Phe를 Tyr로 수산화한다. 과도한 Phe는 혈액뇌장벽에서 다른 큰 중성 아미노산의 수송과 경쟁해 뇌 기능과 발달에 영향을 준다."
  },
  "B19-25-11": {
    q: "고전적 PKU 영양 교육에서 무가당 음료라도 원료 표시를 살펴야 하는 근거는?",
    choices: [
      "아스파탐이 소화되어 Phe를 공급하고, PAH 결핍에서는 Phe → Tyr 전환이 저하된다.",
      "아스파탐이 소화되어 Tyr를 공급하고, PAH 결핍에서는 Tyr → Phe 전환이 저하된다.",
      "아스파탐이 분지사슬 α-케토산을 공급하고, PAH는 이를 산화한다.",
      "아스파탐이 oxalate를 공급하고, PAH는 이를 glycine으로 환원한다.",
      "아스파탐이 glycine을 공급하고, PAH 결핍에서는 glycine → serine 전환이 막힌다."
    ],
    ans: 0,
    explain: "아스파탐에는 Phe 성분이 들어 있다. 감미료가 무가당이어도 Phe 부하는 생길 수 있다."
  },
  "B19-25-39": {
    q: "A에서 Phe와 phenylpyruvate가, B에서 분지사슬 α-케토산들이 축적됐다. A와 B의 결함 배열은?",
    choices: [
      "A: BCKDH에 의한 산화적 탈카복실화 / B: PAH에 의한 수산화",
      "A: Tyrosinase에 의한 Tyr 산화 / B: PAH에 의한 수산화",
      "A: PAH에 의한 수산화 / B: ALT에 의한 아미노기 전이",
      "A: Homogentisate dioxygenase에 의한 산화 / B: BCKDH에 의한 산화적 탈카복실화",
      "A: PAH에 의한 수산화 / B: BCKDH에 의한 산화적 탈카복실화"
    ],
    ans: 4,
    explain: "A는 PKU의 Phe → Tyr 장애, B는 MSUD의 분지사슬 α-케토산 산화 장애에 해당한다."
  },
  "B19-24-10": {
    q: "간과 신경 조직에서 생성된 네 물질의 직접 아미노산 전구체를 순서대로 고른다. ① 헴 합성 첫 반응 ② serotonin 합성 ③ taurine 합성 ④ NOS의 NO 생성.",
    choices: [
      "Gly / Tyr / Cys / Arg",
      "Ser / Trp / Cys / Arg",
      "Gly / Trp / Cys / Arg",
      "Gly / Trp / Met / Orn",
      "Gly / His / Cys / Orn"
    ],
    ans: 2,
    explain: "Gly는 succinyl-CoA와 함께 헴 합성에 쓰인다. Serotonin은 Trp, taurine은 Cys, NO는 Arg에서 유래한다. Methionine은 cysteine을 공급할 수 있지만 이 경로에서 taurine의 가까운 아미노산 전구체는 cysteine이다."
  },
  "B19-25-28": {
    q: "소변 urobilin과 대변 stercobilin이 생기는 경로를 헴 합성의 시작 기질까지 이어 붙인 것으로 옳은 것은?",
    choices: [
      "Gly + acetyl-CoA → 헴 → bilirubin → biliverdin → 장내 urobilinogen",
      "Ser + succinyl-CoA → 헴 → biliverdin → bilirubin → 장내 urobilinogen",
      "Gly + succinyl-CoA → 헴 → biliverdin → bilirubin → 장내 urobilinogen",
      "Gly + succinyl-CoA → 헴 → bilirubin → biliverdin → 장내 urobilinogen",
      "Gly + succinyl-CoA → 헴 → bilirubin → 장에서 직접 urea"
    ],
    ans: 2,
    explain: "헴 합성의 첫 반응에는 glycine과 succinyl-CoA가 필요하다. 헴 분해는 biliverdin → bilirubin으로 이어지고, 장내 urobilinogen에서 배설 색소가 유래한다."
  },
  "B19-25-29": {
    q: "신생아에서 헴 분해는 진행되지만 간에서 bilirubin의 수용성이 충분히 높아지지 않는다. 직접 연관된 반응은?",
    choices: [
      "Heme oxygenase가 UDP-glucuronic acid에서 bilirubin에 glucuronyl기를 전달한다.",
      "UGT1A1이 UDP-glucuronic acid에서 bilirubin에 glucuronyl기를 전달한다.",
      "Biliverdin reductase가 bilirubin을 glucuronide 형태로 산화한다.",
      "UGT1A1이 biliverdin을 비포합 bilirubin으로 환원한다.",
      "Heme oxygenase가 bilirubin을 urobilinogen으로 환원한다."
    ],
    ans: 1,
    explain: "UGT1A1이 bilirubin을 글루쿠론산 포합해 수용성을 높인다. 이 활성이 미숙하면 비포합 bilirubin이 상승할 수 있다."
  },
  "B19-24-주1": {
    q: "GSH를 합성하는 두 ATP 의존성 연결 반응의 순서를 고른다.",
    choices: [
      "Glu의 γ-carboxyl기와 Cys 연결 → Gly 추가",
      "Glu의 α-carboxyl기와 Cys 연결 → Gly 추가",
      "Cys와 Gly를 먼저 연결 → Glu의 γ-carboxyl기 연결",
      "Gln의 γ-carboxyl기와 Cys 연결 → Gly 추가",
      "Glu의 γ-carboxyl기와 Met 연결 → Gly 추가"
    ],
    ans: 0,
    explain: "먼저 γ-glutamylcysteine이 만들어지고 다음에 glycine이 붙는다. GSH의 첫 결합은 glutamate 곁사슬의 γ-carboxyl기를 이용한다."
  },
  "B19-25-30": {
    q: "합성 효소계가 γ-glutamylcysteine까지 정상적으로 만들지만, 최종 단계의 아미노산이 부족하다. 필요한 아미노산과 최종 삼펩타이드 조합은?",
    choices: [
      "Gly / Glu–Cys–Gly",
      "Gln / Glu–Cys–Gln",
      "Gly / Gln–Cys–Gly",
      "Ser / Glu–Cys–Ser",
      "Cys / Glu–Gly–Cys"
    ],
    ans: 0,
    explain: "Glutathione synthetase가 γ-glutamylcysteine에 glycine을 붙인다. Cys의 thiol은 GSH의 산화환원 기능에 중요하다."
  },
  "B19-25-31": {
    q: "세포 내 NOS에 기질을 주었더니 NO와 요소회로 중간체 한 종이 함께 검출됐다. 기질과 중간체의 짝은?",
    choices: [
      "Ornithine → citrulline",
      "Arginine → citrulline",
      "Arginine → ornithine",
      "Citrulline → argininosuccinate",
      "Aspartate → fumarate"
    ],
    ans: 1,
    explain: "NOS는 arginine으로부터 NO와 citrulline을 만든다. Arginase는 같은 arginine을 쓰지만 ornithine과 요소를 생성한다."
  },
  "B19-NEW-1": {
    q: "A의 소변이 공기 중에서 검어졌고, B의 CPS I은 정상량인데 N-acetylglutamate가 부족하다. 두 관찰의 설명으로 옳은 것은?",
    choices: [
      "A: 분지사슬 α-케토산 축적 / B: 알로스테릭 억제가 풀려 CPS I 증가",
      "A: Phe·Tyr 분해의 homogentisate 축적 / B: 알로스테릭 활성화 부족으로 CPS I 저하",
      "A: PAH 결함에 의한 Tyr 축적 / B: 알로스테릭 활성화 부족으로 CPS I 저하",
      "A: homogentisate 축적 / B: N-acetylglutamate가 기질이므로 CPS II 저하",
      "A: leucine 분해산물 축적 / B: N-acetylglutamate가 요소의 둘째 질소를 공급하지 못함"
    ],
    ans: 1,
    explain: "알캅톤뇨증에서 homogentisate가 쌓인다. N-acetylglutamate는 CPS I의 알로스테릭 활성인자다. 대표적인 순수 케톤생성 아미노산은 Leu와 Lys다."
  },
  "B19-NEW-2": {
    q: "세 신경전달물질의 전구체를 순서대로 고른다. ① 직접 탈카복실화되어 GABA 생성 ② L-DOPA를 거쳐 dopamine 생성 ③ 5-HTP를 거쳐 serotonin 생성.",
    choices: [
      "Gln / Tyr / Trp",
      "Glu / His / Trp",
      "Glu / Tyr / His",
      "Glu / Tyr / Trp",
      "Asp / Trp / Tyr"
    ],
    ans: 3,
    explain: "GABA는 glutamate에서, dopamine은 tyrosine에서, serotonin은 tryptophan에서 생성된다. Histidine의 대표적 탈카복실화 산물은 histamine이다."
  },
  "B20-24-2": {
    q: "혼합물에서 피리미딘 골격을 가진 염기는 제거하고, 두 개의 융합 고리를 가진 퓨린 염기와 그 분해 중간체만 남겼다. 남는 묶음은?",
    choices: [
      "Adenine·guanine·orotate",
      "Adenine·guanine·xanthine",
      "Adenine·thymine·xanthine",
      "Guanine·cytosine·xanthine",
      "Uracil·orotate·xanthine"
    ],
    ans: 1,
    explain: "Adenine과 guanine은 퓨린 염기이며 xanthine도 퓨린 골격을 가진 분해 중간체다. Orotate는 피리미딘 합성 중간체다."
  },
  "B20-24-주2": {
    q: "같은 염기를 가진 ADP와 그에 대응하는 RNR 산물을 비교했다. 당과 인산에 생기는 변화는?",
    choices: [
      "3′-OH가 H로 바뀌어 3′-deoxyribose가 되고, 인산기 두 개는 유지된다.",
      "2′-OH가 H로 바뀌어 2′-deoxyribose가 되고, 인산기 한 개가 추가된다.",
      "2′-OH가 유지되고 5′-인산기 한 개가 제거된다.",
      "2′-OH가 H로 바뀌어 2′-deoxyribose가 되고, 인산기 두 개는 유지된다.",
      "2′-OH와 3′-OH가 각각 H로 바뀌고 인산기 두 개는 유지된다."
    ],
    ans: 3,
    explain: "RNR은 NDP의 리보스 2′-OH를 없애 dNDP를 만든다. 3′-OH와 인산의 개수는 유지된다."
  },
  "B20-24-3": {
    q: "Ribose-5-phosphate의 활성화는 정상이나 퓨린 신생합성의 첫 결정 반응이 막혔다. 막힌 반응의 직접 기질과 질소 공급원은?",
    choices: [
      "PRPP와 glutamine의 아미드 질소",
      "Ribose-5-phosphate와 aspartate의 아미노 질소",
      "PRPP와 glycine의 아미노 질소",
      "Orotate와 glutamine의 아미드 질소",
      "IMP와 glutamate의 아미노 질소"
    ],
    ans: 0,
    explain: "Glutamine–PRPP amidotransferase는 PRPP를 사용하여 5-phosphoribosylamine을 만든다. Glycine은 그 이후 단계에서 들어온다."
  },
  "B20-25-19": {
    q: "오탄당 인산 경로의 산화·비산화 분지를 모두 제한한 후 외부 ribose로 ribose-5-phosphate를 회복시켰더니 퓨린 합성이 개선됐다. 직접 회복된 연결은?",
    choices: [
      "Ribose-5-phosphate가 orotate로 바뀌고 퓨린 고리가 먼저 완성된다.",
      "Ribose-5-phosphate가 직접 IMP로 바뀌고 PRPP는 GMP 가지에만 쓰인다.",
      "Ribose-5-phosphate가 PRPP로 활성화되고 완성된 퓨린 고리가 신생합성 첫 단계에서 붙는다.",
      "Ribose-5-phosphate가 PRPP로 활성화되고 고리가 당 골격 위에서 조립된다.",
      "Ribose-5-phosphate가 ribonucleotide reductase에 의해 PRPP로 환원된다."
    ],
    ans: 3,
    explain: "오탄당 인산 경로의 ribose-5-phosphate는 PRPP의 전구체다. 퓨린 신생합성은 PRPP에서 시작해 당 위에 고리를 한 단계씩 조립한다."
  },
  "B20-24-주3": {
    q: "공통 퓨린 고리가 완성된 뒤 AMP와 GMP로의 두 분기만 동시에 차단했다. 분기에 바로 들어가는 공통 중간체는?",
    choices: [
      "XMP",
      "Adenylosuccinate",
      "IMP",
      "Inosine",
      "OMP"
    ],
    ans: 2,
    explain: "IMP가 퓨린 신생합성의 첫 완성 고리 뉴클레오타이드다. XMP와 adenylosuccinate는 각각 GMP와 AMP 가지에 있다."
  },
  "B20-25-20": {
    q: "IMP에서 AMP와 GMP를 만드는 에너지 교차 조절을 포함한 올바른 짝은?",
    choices: [
      "IMP → adenylosuccinate → AMP는 ATP 사용 / IMP → XMP → GMP는 GTP 사용",
      "IMP → XMP → AMP는 GTP 사용 / IMP → adenylosuccinate → GMP는 ATP 사용",
      "IMP → adenylosuccinate → AMP는 GTP 사용 / IMP → XMP → GMP는 ATP 사용",
      "IMP → adenylosuccinate → AMP는 GTP 사용 / IMP → XMP → GMP도 GTP 사용",
      "IMP → adenylosuccinate → AMP는 ATP 사용 / IMP → XMP → GMP도 ATP 사용"
    ],
    ans: 2,
    explain: "AMP 가지의 adenylosuccinate synthetase는 GTP를 쓰고 GMP 가지의 GMP synthetase는 ATP를 쓴다."
  },
  "B20-25-22": {
    q: "IMP의 고리가 유지되는 경로를 추적했다. AMP 가지 종착물, GMP 가지 중간체와 종착물을 그 순서대로 고르면?",
    choices: [
      "Adenylate / XMP / guanylate",
      "Adenylate / OMP / guanylate",
      "Guanylate / XMP / adenylate",
      "Adenylate / xanthine / guanylate",
      "Adenylate / adenylosuccinate / guanylate"
    ],
    ans: 0,
    explain: "Adenylate는 AMP, guanylate는 GMP와 같은 이름이다. AMP 가지 중간체는 adenylosuccinate이고, GMP 가지 중간체는 xanthylate(XMP)다. 염기 xanthine은 분해 경로의 물질이다."
  },
  "B20-24-4": {
    q: "[아미노-¹⁵N]aspartate를 AMP 합성 가지와 요소회로에 공급했다. 두 경로의 공통 반응 전략은?",
    choices: [
      "Asp의 질소를 fumarate에 남기고, 탄소골격을 AMP와 요소의 질소 자리에 각각 넣는다.",
      "Asp의 질소를 각각 AMP와 요소에 남기고, 탄소골격 일부를 두 경로 모두 fumarate로 방출한다.",
      "Asp 대신 glutamine의 질소를 두 최종 산물에 직접 넣고 두 경로가 fumarate를 방출한다.",
      "Asp의 질소는 AMP로 가지만 요소회로에서는 carbamoyl phosphate의 질소만 회수된다.",
      "Asp의 질소를 각각 AMP와 요소에 남기고, 탄소골격은 두 경로에서 succinate로 방출된다."
    ],
    ans: 1,
    explain: "AMP 가지는 adenylosuccinate, 요소회로는 argininosuccinate의 절단에서 fumarate를 내놓는다. Asp의 질소는 해당 최종 산물에 남는다."
  },
  "B20-24-5": {
    q: "진핵세포에서 orotate까지의 반응은 진행되지만 orotate 이후 첫 뉴클레오타이드 생성이 끊겼다. 직접 보충하면 그 단계를 살릴 수 있는 기질과 산물은?",
    choices: [
      "PRPP / IMP",
      "Glutamine / carbamoyl phosphate",
      "PRPP / OMP",
      "Ribose-5-phosphate / orotate",
      "Aspartate / dihydroorotate"
    ],
    ans: 2,
    explain: "피리미딘은 먼저 orotate 고리를 만든 뒤 PRPP의 당인산 골격을 붙여 OMP를 만들고, OMP에서 UMP가 생성된다."
  },
  "B20-25-21": {
    q: "사람 세포의 피리미딘 신생합성에서 carbamoyl phosphate 공급 반응과 당 골격이 붙는 시점이 모두 맞는 것은?",
    choices: [
      "세포질 CPS II가 glutamine을 사용 / orotate 형성 뒤 PRPP 사용",
      "미토콘드리아 CPS I이 NH₄⁺ 사용 / orotate 형성 뒤 PRPP 사용",
      "세포질 CPS II가 glutamine을 사용 / PRPP 위에서 orotate 고리 조립",
      "세포질 CPS I이 glutamine을 사용 / orotate 형성 뒤 PRPP 사용",
      "미토콘드리아 CPS II가 NH₄⁺ 사용 / PRPP 위에서 orotate 고리 조립"
    ],
    ans: 0,
    explain: "CPS II는 세포질 CAD 단백질의 효소 활성이고 glutamine을 이용한다. CPS I은 미토콘드리아의 요소회로 효소다."
  },
  "B20-24-7": {
    q: "세균 ATCase에 ATP 또는 CTP를 각각 첨가하고, 대조군의 속도 곡선이 가장 가파른 영역에서 기질 농도를 고정했다. 속도 변화와 조절 유형은?",
    choices: [
      "ATP는 속도 감소, CTP는 증가 / 둘 다 알로스테릭 조절",
      "ATP는 속도 증가, CTP는 감소 / 둘 다 알로스테릭 조절",
      "ATP와 CTP 모두 속도 감소 / 둘 다 최종산물 억제",
      "ATP는 속도 증가, CTP는 감소 / CTP가 aspartate의 경쟁 기질",
      "ATP와 CTP 모두 속도 증가 / 둘 다 ATP 가수분해를 촉진"
    ],
    ans: 1,
    explain: "세균 ATCase에서 ATP는 퓨린과 피리미딘 공급의 균형을 맞추는 활성인자이며, CTP는 피리미딘 최종 산물로서 음성 되먹임을 준다."
  },
  "B20-24-12": {
    q: "정제 효소계에서 ADP를 넣었는데 환원형 thioredoxin 공급을 차단하자 dADP 생성이 감소했다. 직접 반응의 해석은?",
    choices: [
      "RNR이 ADP의 3′ 위치를 환원하고 thioredoxin이 효소의 환원 상태 회복에 기여한다.",
      "RNR이 ADP의 2′ 위치를 환원하고 thioredoxin이 효소의 환원 상태 회복에 기여한다.",
      "Thioredoxin이 ADP를 직접 환원하고 RNR이 dADP를 dATP로 인산화한다.",
      "RNR이 AMP를 직접 dATP로 만들며 thioredoxin이 인산을 공급한다.",
      "RNR이 dADP를 ADP로 산화하고 thioredoxin이 남는 산소를 제거한다."
    ],
    ans: 1,
    explain: "RNR이 NDP의 2′-OH를 H로 바꾼다. Thioredoxin 또는 glutaredoxin 계통은 RNR을 환원 상태로 돌려놓는다."
  },
  "B20-24-8": {
    q: "dUMP가 dTMP로 바뀔 때 메틸기로 들어가는 탄소의 직접 공여체와 공여 후 생성물을 고른다.",
    choices: [
      "N¹⁰-Formyl-THF → DHF",
      "5-Methyl-THF → DHF",
      "SAM → S-adenosylhomocysteine",
      "N⁵,N¹⁰-Methylene-THF → 5-methyl-THF",
      "N⁵,N¹⁰-Methylene-THF → DHF"
    ],
    ans: 4,
    explain: "엽산 유래 N⁵,N¹⁰-methylene-THF는 탄소와 환원력을 제공하고 DHF로 산화된다."
  },
  "B20-25-27": {
    q: "정제 thymidylate synthase 반응에서 엽산 유도체 공급을 한정하고 DHFR을 억제했다. 반응이 지속되지 않는 이유는?",
    choices: [
      "dTMP 생성 때 생긴 THF가 DHFR 없이는 DHF로 산화되지 못해 반응이 정지한다.",
      "dTMP 생성 때 생긴 DHF를 DHFR이 THF로 재생하지 못해 활성 일탄소 엽산 풀이 고갈된다.",
      "DHFR이 dUMP를 dTMP로 직접 환원하지 못해 반응 첫 회차부터 불가능하다.",
      "DHFR이 dTMP를 dTDP로 인산화하지 못해 dUMP 공급이 끊긴다.",
      "DHFR이 SAM으로 dUMP에 메틸기를 전달하지 못해 반응이 정지한다."
    ],
    ans: 1,
    explain: "Thymidylate synthase의 직접 보조기질은 methylene-THF다. DHFR은 반응 산물인 DHF를 THF로 환원해 엽산을 재활용한다."
  },
  "B20-24-11": {
    q: "피리미딘 염기 분해에서 고리가 열린 뒤 형성되는 주요 분해 산물을 비교했다. 두 염기와 해당 산물이 모두 맞는 것은?",
    choices: [
      "Uracil → β-alanine / thymine → β-aminoisobutyrate",
      "Uracil → β-aminoisobutyrate / thymine → β-alanine",
      "Uracil → α-alanine / thymine → β-aminoisobutyrate",
      "Uracil → β-alanine / thymine → β-alanine",
      "Uracil → xanthine / thymine → β-aminoisobutyrate"
    ],
    ans: 0,
    explain: "Uracil은 β-alanine, thymine은 β-aminoisobutyrate로 분해된다. Thymine의 5번 탄소에 붙은 메틸기로 두 산물의 구조 차이를 설명할 수 있다. 강의에서는 후속 대사도 각각 acetyl-CoA 계열과 succinyl-CoA 계열에 연결한다."
  },
  "B20-24-14": {
    q: "사람 퓨린 분해계에서 hypoxanthine을 주었더니 xanthine과 uric acid가 차례로 생겼다. 이 두 단계를 모두 담당하는 작용은?",
    choices: [
      "ADA에 의한 연속 탈아미노화",
      "Xanthine oxidoreductase에 의한 연속 산화",
      "HGPRT에 의한 연속 인산리보실기 전이",
      "Uricase에 의한 연속 산화",
      "Purine nucleoside phosphorylase에 의한 연속 인산분해"
    ],
    ans: 1,
    explain: "Xanthine oxidoreductase가 hypoxanthine → xanthine과 xanthine → uric acid의 두 산화를 촉매한다."
  },
  "B20-25-15": {
    q: "Hypoxanthine의 신생 공급이 유지되는 시험관에서 xanthine oxidase 작용만 차단했다. 기질과 최종 산물에 대한 직접 예측은?",
    choices: [
      "Hypoxanthine에서 xanthine으로의 전환은 유지되고, xanthine에서 요산으로의 전환만 높아진다.",
      "Hypoxanthine에서 IMP로의 회수 반응만 차단되고, 요산 생성은 유지된다.",
      "Xanthine에서 hypoxanthine으로의 환원이 감소하고, uricase가 요산 생성을 대신한다.",
      "Hypoxanthine에서 xanthine으로의 전환이 저하되고, xanthine에서 요산으로의 전환도 저하된다.",
      "Adenosine에서 inosine으로의 탈아미노화가 차단되고, 두 산화 반응은 유지된다."
    ],
    ans: 3,
    explain: "두 산화 단계가 같은 효소 계통을 쓴다. IMP 회수는 HGPRT, adenosine 탈아미노화는 ADA 반응이다."
  },
  "B20-24-주4": {
    q: "림프구에서 deoxyadenosine이 증가했고 과량의 dATP가 새 dNDP 생성을 억제했다. 결핍 효소와 하류 표적은?",
    choices: [
      "HGPRT / ribonucleotide reductase",
      "ADA / ribonucleotide reductase",
      "ADA / thymidylate synthase",
      "Xanthine oxidase / dihydrofolate reductase",
      "Purine nucleoside phosphorylase / glutamine–PRPP amidotransferase"
    ],
    ans: 1,
    explain: "ADA 결핍은 deoxyadenosine과 dATP 축적을 일으킨다. 높은 dATP는 RNR의 활성을 억제해 림프구에 필요한 dNTP 균형을 깨뜨린다."
  },
  "B20-24-서1": {
    q: "HGPRT 결핍으로 요산 과잉이 생기는 연쇄를 고른다.",
    choices: [
      "Hypoxanthine·guanine 회수 감소 → PRPP 감소 → 신생합성 감소 → 요산 과잉",
      "Adenosine 탈아미노화 감소 → dATP 증가 → RNR 억제 → 요산 과잉",
      "Hypoxanthine·guanine 회수 증가 → PRPP 감소 → 신생합성 증가 → 요산 과잉",
      "Orotate 회수 감소 → PRPP 증가 → 피리미딘 분해 증가 → 요산 과잉",
      "Hypoxanthine·guanine 회수 감소 → PRPP 증가와 억제성 뉴클레오타이드 공급 저하 → 신생합성·분해 증가"
    ],
    ans: 4,
    explain: "HGPRT는 hypoxanthine과 guanine을 PRPP를 써서 각각 IMP와 GMP로 회수한다. 결핍 시 PRPP 증가와 되먹임 억제 약화가 퓨린 생산과 요산 생성을 늘린다."
  },
  "B20-NEW-1": {
    q: "세 약물이 일으키는 직접 효소 표적을 순서대로 고른다. ① allopurinol 계열 ② methotrexate ③ 5-FU의 FdUMP 대사체.",
    choices: [
      "Xanthine oxidoreductase / thymidylate synthase / DHFR",
      "HGPRT / DHFR / thymidylate synthase",
      "Xanthine oxidoreductase / DHFR / thymidylate synthase",
      "Xanthine oxidoreductase / RNR / thymidylate synthase",
      "ADA / DHFR / RNR"
    ],
    ans: 2,
    explain: "Allopurinol 계열은 요산 생성 효소를 억제한다. Methotrexate는 DHFR을, 5-FU에서 유래한 FdUMP는 thymidylate synthase를 억제한다."
  },
  "B22-NEW-1": {
    q: "세 신호의 초기 기전을 연결한다. ① insulin ② β-adrenergic 수용체 ③ 전형적 cortisol의 유전자 발현 효과.",
    choices: [
      "RTK 인산화 / GPCR의 Gs 활성화 / 세포 내 수용체의 전사 조절",
      "GPCR의 Gs 활성화 / RTK 인산화 / 세포 내 수용체의 전사 조절",
      "RTK 인산화 / GPCR의 Gi 활성화 / 세포 내 수용체의 전사 조절",
      "RTK 인산화 / GPCR의 Gs 활성화 / 세포표면 RTK의 직접 전사 조절",
      "핵수용체 활성화 / GPCR의 Gq 활성화 / 세포표면 GPCR의 전사 조절"
    ],
    ans: 0,
    explain: "Insulin 수용체는 RTK다. β-adrenergic 수용체는 대표적 Gs 연결 GPCR이며 cortisol은 세포 내 glucocorticoid 수용체로 전사를 조절한다."
  },
  "B22-NEW-2": {
    q: "시상하부와 뇌하수체를 비교한다. ACTH와 vasopressin의 합성·분비 위치를 올바르게 연결한 것은?",
    choices: [
      "ACTH는 전엽에서 합성·분비 / vasopressin은 시상하부에서 합성되어 후엽에서 분비",
      "ACTH는 시상하부에서 합성되어 후엽에서 분비 / vasopressin은 전엽에서 합성·분비",
      "ACTH는 전엽에서 합성·분비 / vasopressin도 후엽에서 합성·분비",
      "ACTH는 전엽에서 합성되어 후엽에서 분비 / vasopressin은 시상하부에서 합성되어 전엽에서 분비",
      "ACTH는 후엽에서 합성·분비 / vasopressin은 시상하부에서 합성되어 후엽에서 분비"
    ],
    ans: 0,
    explain: "전엽은 ACTH·TSH·FSH·LH 등을 직접 만든다. 후엽은 시상하부에서 만들어진 vasopressin과 oxytocin을 방출한다."
  },
  "B22-NEW-3": {
    q: "무산소성 운동 직후의 lactate와 장기 기아 때 간이 공급하는 뇌의 대체 연료에 대한 설명으로 옳은 것은?",
    choices: [
      "Lactate는 근육에서 포도당을 재생해 간에 공급하고, 장기 기아에서 뇌는 케톤체를 이용한다.",
      "Lactate에서 나온 질소가 간의 요소가 되고, 장기 기아에서 뇌는 케톤체를 이용한다.",
      "Lactate는 간에서 포도당으로 재생될 수 있고, 장기 기아에서 뇌는 간 유래 케톤체를 이용한다.",
      "Lactate는 간에서 포도당으로 재생되며, 장기 기아에서 뇌의 주 대체 연료는 장쇄 지방산 직접 산화다.",
      "Lactate는 간에서 케톤체로만 바뀌고, 뇌에 도달한 케톤체는 주로 다시 포도당으로 바뀐다."
    ],
    ans: 2,
    explain: "Cori 회로는 lactate의 탄소를 간에서 포도당으로 돌려보낸다. 장기 기아에서 뇌는 간이 합성한 케톤체를 에너지원으로 이용한다."
  },
  "B22-NEW-4": {
    q: "β세포에 설포닐유레아를 처리한 뒤, 분비된 인슐린에 골격근 세포를 노출했다. 두 세포에서의 변화가 올바르게 연결된 것은?",
    choices: [
      "β세포 KATP 열림 → 탈분극·Ca²⁺ 유입 / 근육의 막 GLUT4 증가",
      "β세포 KATP 닫힘 → 과분극·Ca²⁺ 유입 감소 / 근육의 막 GLUT4 증가",
      "β세포 KATP 닫힘 → 탈분극·Ca²⁺ 유입 / 근육의 막 GLUT4 감소",
      "β세포 KATP 닫힘 → 탈분극·Ca²⁺ 유입 / 근육의 막 GLUT4 증가",
      "β세포 Ca²⁺ 채널 닫힘 → 인슐린 분비 증가 / 근육의 막 GLUT4 증가"
    ],
    ans: 3,
    explain: "설포닐유레아가 KATP를 닫으면 탈분극과 전압의존성 Ca²⁺ 유입으로 인슐린 분비가 촉진된다. 인슐린은 근육의 세포막 GLUT4를 늘린다."
  },
  "B22-NEW-5": {
    q: "A는 자가면역에 의한 β세포 손실이 심하고, B는 초기 인슐린 저항성을 β세포가 분비 증가로 보상한다. 모델과 대사 변화의 연결은?",
    choices: [
      "A는 1형의 모델로 인슐린 부족이 지방분해·케톤생성을 낮춘다. B는 초기 2형의 모델이다.",
      "A는 2형의 모델로 자가면역이 주된 기전이다. B는 초기 1형의 모델이다.",
      "A는 1형의 모델이고 B도 인슐린 저항성이 보이면 반드시 1형이다.",
      "A는 2형의 모델이고 B는 β세포 손실로 인한 고인슐린 상태의 1형이다.",
      "A는 1형의 모델로 인슐린 부족이 지방분해·케톤생성을 높일 수 있다. B는 초기 2형의 모델이다."
    ],
    ans: 4,
    explain: "대표적인 1형은 자가면역성 β세포 파괴에 의한 인슐린 결핍이다. 초기 2형에서는 저항성을 보상하는 인슐린 분비 증가가 가능하다."
  },
  "B22-NEW-6": {
    q: "AMPK에 의한 ACC 조절과 두 PPAR 작용제를 모두 정확히 연결한 것은?",
    choices: [
      "AMPK → ACC 활성화 / fibrate → PPARα / pioglitazone → PPARγ",
      "AMPK → ACC 억제 / fibrate → PPARγ / pioglitazone → PPARα",
      "AMPK → ACC 억제 / fibrate → PPARγ / pioglitazone → PPARδ",
      "AMPK → ACC 활성화 / fibrate → PPARδ / pioglitazone → PPARα",
      "AMPK → ACC 억제 / fibrate → PPARα / pioglitazone → PPARγ"
    ],
    ans: 4,
    explain: "AMPK는 ACC를 인산화해 억제한다. Fibrate는 PPARα, pioglitazone은 PPARγ에 작용한다."
  },
  "B22-NEW-7": {
    q: "공복·급성 스트레스·지속 스트레스 반응의 주요 연결을 고른다.",
    choices: [
      "Glucagon → 간 포도당 생산 / epinephrine → 근육 glycogen 분해 / cortisol → 간 신생합성 지원",
      "Glucagon → 근육 glycogen 직접 분해 / epinephrine → 간 glycogen 분해 억제 / cortisol → 간 신생합성 지원",
      "Glucagon → 간 포도당 생산 억제 / epinephrine → 근육 glycogen 분해 / cortisol → 간 신생합성 지원",
      "Glucagon → 간 포도당 생산 / epinephrine → 근육 glycogen 분해 / cortisol → 간 신생합성 억제",
      "Glucagon → 간 포도당 생산 / epinephrine → 지방조직 지방분해 억제 / cortisol → 근육 단백질 분해 억제"
    ],
    ans: 0,
    explain: "Glucagon은 주로 간에 작용하고 epinephrine은 급성 상황에서 근육 glycogen과 지방조직 TAG의 분해를 촉진한다. Cortisol은 장시간 스트레스에서 간 신생합성과 기질 공급을 지원한다."
  },
  "B18-23-30": {
    q: "내막의 carnitine–acylcarnitine translocase만 억제했다. 외막 CPT1이 정상일 때 가장 직접적인 변화는?",
    choices: [
      "CPT1이 만든 장쇄 acyl-CoA가 내막을 지나지 못해 기질의 acylcarnitine 합성이 감소한다.",
      "CPT2가 만든 cytosolic acylcarnitine의 내막 통과가 증가한다.",
      "CPT1이 만든 장쇄 acylcarnitine이 내막을 더 잘 지나 기질 쪽 acyl-CoA가 증가한다.",
      "Acetyl-CoA의 내막 통과만 줄고 장쇄 acylcarnitine 통과는 유지된다.",
      "CPT1이 만든 장쇄 acylcarnitine의 내막 통과가 줄어 기질 쪽 acyl-CoA 재생이 감소한다."
    ],
    ans: 4,
    explain: "내막 운반체의 아실 운반 형태는 장쇄 acylcarnitine이다. CPT2가 기질 쪽에서 acyl-CoA를 재생한다."
  },
  "B18-23-34": {
    q: "홀수 사슬 지방산의 마지막 3탄소 산물 처리에서 propionyl-CoA는 축적되지만 methylmalonyl-CoA 생성이 줄었다. 가장 직접적인 결함과 필요 조효소는?",
    choices: [
      "Propionyl-CoA carboxylase 결함 / adenosylcobalamin",
      "Methylmalonyl-CoA mutase 결함 / 비오틴",
      "Propionyl-CoA carboxylase 결함 / 비오틴",
      "Methylmalonyl-CoA mutase 결함 / adenosylcobalamin",
      "Acetyl-CoA carboxylase 결함 / 비오틴"
    ],
    ans: 2,
    explain: "Propionyl-CoA carboxylase가 비오틴을 써서 methylmalonyl-CoA를 만든다. Mutase는 그 이후 succinyl-CoA 생성 단계에서 B₁₂를 사용한다."
  },
  "B18-23-35": {
    q: "초장쇄 지방산을 퍼옥시솜에서 짧게 만드는 첫 산화 반응과 생성된 부산물 처리에 맞는 짝은?",
    choices: [
      "Acyl-CoA dehydrogenase가 ETF로 전자를 보내 H₂O₂ 생성 / catalase가 분해",
      "Acyl-CoA oxidase가 NAD⁺를 환원 / catalase가 NADH 산화",
      "Acyl-CoA oxidase가 O₂로 전자를 보내 H₂O₂ 생성 / 복합체 I에서 직접 처리",
      "Acyl-CoA oxidase가 O₂로 전자를 보내 H₂O₂ 생성 / catalase가 분해",
      "Acyl-CoA oxidase가 Q를 직접 환원 / catalase가 QH₂ 산화"
    ],
    ans: 3,
    explain: "퍼옥시솜의 첫 산화 효소는 전자를 산소에 전달하여 H₂O₂를 만들며 catalase가 이를 제거한다."
  },
  "B19-23-39": {
    q: "¹⁵N을 glutamine의 곁사슬 아미드에만 표지했다. 간에서 질소를 풀어 CPS I에 공급하는 직접 반응은?",
    choices: [
      "Glutamine synthetase가 물을 써서 glutamate와 ¹⁵NH₄⁺ 생성",
      "GDH가 glutamine을 직접 α-ketoglutarate와 ¹⁵NH₄⁺로 전환",
      "AST가 glutamine을 산화해 oxaloacetate와 ¹⁵NH₄⁺ 생성",
      "Glutaminase가 glutamine의 α-아미노기를 제거해 ¹⁵N-glutamate 생성",
      "Glutaminase가 물을 써서 glutamate와 ¹⁵NH₄⁺ 생성"
    ],
    ans: 4,
    explain: "Glutaminase는 곁사슬 아미드 결합을 가수분해한다. 질소 표지는 방출된 암모늄에 남는다."
  },
  "B19-23-41": {
    q: "간세포에서 aspartate 탄소가 argininosuccinate로 들어갔다. 그 탄소가 회로에서 빠져나오는 직접 물질과 동시에 생성되는 물질은?",
    choices: [
      "Malate와 arginine",
      "Fumarate와 citrulline",
      "Succinate와 arginine",
      "Fumarate와 arginine",
      "OAA와 ornithine"
    ],
    ans: 3,
    explain: "Argininosuccinate lyase가 arginine과 fumarate를 동시에 만든다. 이때 나오는 fumarate가 TCA 연계의 출발점이다."
  },
  "B19-23-42": {
    q: "CoA·비오틴·FAD·SAM의 기능을 같은 순서대로 배열한 것은?",
    choices: [
      "메틸기 전달 / CO₂ 전달 / 산화환원 전자 전달 / 아실기 전달",
      "아실기 전달 / 산화환원 전자 전달 / CO₂ 전달 / 메틸기 전달",
      "아실기 전달 / 메틸기 전달 / 산화환원 전자 전달 / CO₂ 전달",
      "아실기 전달 / CO₂ 전달 / 산화환원 전자 전달 / 메틸기 전달",
      "CO₂ 전달 / 아실기 전달 / 산화환원 전자 전달 / 메틸기 전달"
    ],
    ans: 3,
    explain: "CoA는 티오에스터로 아실기를, 비오틴은 카복실화에서 CO₂를 운반한다. FAD는 산화환원 조효소, SAM은 메틸 공여체다. 2023 복원본에서 확인된 CoA 짝을 바탕으로 네 역할을 비교하도록 보기와 질문을 새로 만들었다."
  },
  "B19-23-43": {
    q: "표지 아미노산으로부터 glyoxylate를 거쳐 oxalate에 표지가 들어갔다. 해당 아미노산과 연결 산물은?",
    choices: [
      "Glycine / oxalate와 Ca²⁺의 결합으로 옥살산칼슘",
      "Glutamate / oxalate와 Ca²⁺의 결합으로 옥살산칼슘",
      "Glycine / oxalate와 요산의 결합으로 요산염",
      "Glycine / glyoxylate와 Ca²⁺의 결합으로 인산칼슘",
      "Valine / oxalate와 Ca²⁺의 결합으로 옥살산칼슘"
    ],
    ans: 0,
    explain: "Glycine 관련 경로에서 glyoxylate가 생성될 수 있고, oxalate로 산화된 뒤 Ca²⁺와 결합해 결정이 생길 수 있다."
  },
  "B19-23-44": {
    q: "방향족 아미노산의 벤젠 고리 para 위치에 OH를 도입하고 BH₄를 쓰는 효소가 결핍됐다. 정상 반응과 기대되는 변화는?",
    choices: [
      "PAH: Tyr → Phe / 결핍 시 Tyr 증가",
      "PAH: Phe → Tyr / 결핍 시 Phe 증가",
      "Tyrosine hydroxylase: Phe → Tyr / 결핍 시 Phe 증가",
      "PAH: Phe → L-DOPA / 결핍 시 dopamine만 감소",
      "Tyrosinase: Phe → Tyr / 결핍 시 Phe 증가"
    ],
    ans: 1,
    explain: "PAH는 phenylalanine을 para-hydroxylation해 tyrosine을 만든다. 이 효소 결핍은 고전적 PKU를 일으킨다."
  },
  "B19-23-45": {
    q: "Val·Ile·Leu 각각의 아미노기 전이 산물을 만들 수 있지만 세 산물 모두에서 CO₂ 방출과 acyl-CoA 형성이 감소했다. 가장 일관된 설명은?",
    choices: [
      "BCAT 결핍으로 최초 아미노기 전이만 감소했다.",
      "PAH 결핍으로 세 아미노산의 공통 수산화가 감소했다.",
      "BCKDH 결핍으로 분지사슬 α-케토산의 산화적 탈카복실화가 감소했다.",
      "GDH 결핍으로 세 아미노산의 탄소골격이 직접 산화되지 못했다.",
      "PCC 결핍으로 세 분지사슬 α-케토산의 공통 첫 아미노기 전이가 감소했다."
    ],
    ans: 2,
    explain: "BCAT가 만든 분지사슬 α-케토산을 BCKDH가 산화적 탈카복실화한다. 이 순서를 바탕으로 복원되지 않은 보기 대신 새 적용 상황을 만들었다."
  },
  "B19-23-46": {
    q: "Methionine synthase와 methylmalonyl-CoA mutase의 결함을 하나의 비타민 부족으로 설명한다. 두 효소가 사용하는 활성형의 순서는?",
    choices: [
      "Adenosylcobalamin / methylcobalamin",
      "Methylcobalamin / 비오틴",
      "5-Methyl-THF / adenosylcobalamin",
      "PLP / adenosylcobalamin",
      "Methylcobalamin / adenosylcobalamin"
    ],
    ans: 4,
    explain: "두 효소 모두 B₁₂를 사용한다. Methionine synthase는 methylcobalamin, mutase는 adenosylcobalamin을 직접 조효소로 쓴다."
  },
};
