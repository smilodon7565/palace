// 약품생화학2 — 18장 지질 대사 (2024·2025 기출 + 강의 신규 예상, 총 25문항)
window.BIOCHEM_CH18_QUESTIONS = [
  {
    id: "B18-24-27", code: "24-27", ch: "18", nodeId: "18-1", group: "지방산 생합성 · ACC · 4단계 순서",
    kind: "mc", multi: true, tier: "past", freq: 2, ppt: "18-1 6~16p",
    q: "Fatty acid 합성 과정에 대한 설명 중 틀린 것을 모두 고르시오.",
    choices: [
      "속도결정단계는 Fatty acid synthase(FAS)가 촉매한다.",
      "주요 합성 장소는 미토콘드리아 기질이다.",
      "환원 단계에 NADPH가 사용된다.",
      "반응 순서는 탈수 → 환원 → 축합 → 환원 순이다.",
      "말로닐-CoA(Malonyl-CoA)가 2탄소 연장 공여체로 쓰인다."
    ],
    ans: [0, 1, 3], ansText: "①, ②, ④",
    explain: "✕ ① 속도결정효소는 FAS가 아니라 **Acetyl-CoA carboxylase(ACC)**입니다.\n✕ ② 지방산 합성은 **세포질(cytosol)**에서 일어납니다(미토콘드리아는 β-산화).\n○ ③ PPP 유래 NADPH가 환원 단계마다 사용됩니다.\n✕ ④ 올바른 순서는 **축합 → 환원 → 탈수 → 환원**입니다.\n○ ⑤ ACC가 만든 Malonyl-CoA가 탄소 공여체입니다.",
    related: ["24-주5", "25-41", "24-32"]
  },
  {
    id: "B18-24-주5", code: "24-주5", ch: "18", nodeId: "18-1", group: "지방산 생합성 · ACC",
    kind: "short", tier: "past", freq: 2, ppt: "18-1 10~11p",
    q: "지방산 생합성의 속도결정단계로 Acetyl-CoA를 Malonyl-CoA로 전환하는 효소 이름은?",
    choices: null, ans: "Acetyl-CoA carboxylase (ACC)", ansText: "Acetyl-CoA carboxylase (ACC)",
    checks: ["Acetyl-CoA carboxylase", "ACC", "비오틴 의존"],
    explain: "10-27 강의에서 효소 이름을 꼭 기억하라고 강조한 ACC입니다. 비오틴(biotin)을 조효소로 사용해 CO₂를 전달합니다.",
    related: ["24-27", "25-41"]
  },
  {
    id: "B18-25-41", code: "25-41", ch: "18", nodeId: "18-1", group: "지방산 생합성 · AMPK 조절",
    kind: "mc", tier: "past", freq: 2, ppt: "18-1 10~16p · 22장", ungradable: true,
    q: "지방산 생합성에 대한 설명으로 옳은 것은? (ㄷ 선지 미복원)\nㄱ. ACC가 속도조절 효소이다.\nㄴ. 축합 → 환원 → 탈수 → 환원 순으로 진행된다.\nㄷ. (미복원)\nㄹ. AMPK가 활성화되면 ACC가 활성화된다.",
    choices: ["ㄱ, ㄴ", "ㄱ, ㄹ", "ㄴ, ㄹ", "ㄱ, ㄴ, ㄷ (원문 미복원)", "답 없음"],
    ans: 0, ansText: "ㄱ, ㄴ (ㄷ 미복원 · 채점 보류)",
    warn: "학습용 · 채점 보류: ㄷ 선지가 미복원이라 자동채점·모의시험에서 제외했습니다. ㄱ(참)·ㄴ(참)·ㄹ(거짓: AMPK는 ACC를 인산화해 불활성화!)만 정확히 기억하세요.",
    explain: "○ ㄱ. ACC(Acetyl-CoA carboxylase)가 속도조절 단계.\n○ ㄴ. 축합 → 환원 → 탈수 → 환원 순서.\n✕ ㄹ. 에너지 고갈 센서 **AMPK는 ACC를 인산화하여 억제(불활성화)**합니다.",
    related: ["24-27", "25-47"]
  },
  {
    id: "B18-24-32", code: "24-32", ch: "18", nodeId: "18-1", group: "지질 합성 호르몬·전사 조절",
    kind: "mc", multi: true, tier: "past", freq: 2, ppt: "18-1 58~64p",
    q: "지질 합성을 촉진하는 것을 모두 고르시오.",
    choices: [
      "인슐린 (Insulin)",
      "글루카곤 (Glucagon)",
      "에피네프린 (Epinephrine)",
      "LXR의 활성화",
      "Insig degradation (Insig 분해)"
    ],
    ans: [0, 3, 4], ansText: "①, ④, ⑤",
    explain: "○ ① 인슐린: 지질 합성 촉진.\n✕ ②③ 글루카곤·에피네프린: 지방 분해 촉진, 합성 억제.\n○ ④ LXR 활성화: SREBP-1c 등 지질 합성 유전자 전사 촉진.\n○ ⑤ Insig 분해: SCAP-SREBP가 골지체→핵으로 이동해 지질·콜레스테롤 합성 촉진.",
    related: ["25-47", "25-41"]
  },
  {
    id: "B18-25-47", code: "25-47", ch: "18", nodeId: "18-1", group: "지질 합성 호르몬·AMPK 조절",
    kind: "mc", multi: true, tier: "past", freq: 2, ppt: "18-1 58~64p · 22장 23p",
    q: "지질 합성을 촉진하는 것을 모두 고르시오.",
    choices: [
      "글루카곤",
      "인슐린",
      "에피네프린",
      "LXR 활성화",
      "AMPK 활성화"
    ],
    ans: [1, 3], ansText: "②, ④",
    explain: "2024년 32번의 ⑤ Insig 분해가 2025년에 **AMPK 활성화(억제 인자!)**로 바뀌어 출제되었습니다.\n○ ② 인슐린, ④ LXR 활성화 = 지질 합성 촉진.\n✕ ① 글루카곤, ③ 에피네프린, ⑤ AMPK 활성화 = 모두 지질 합성 억제.",
    related: ["24-32", "25-41"]
  },
  {
    id: "B18-24-30", code: "24-30", ch: "18", nodeId: "18-2", group: "β-산화 4단계 · 전자전달계 연계",
    kind: "mc", tier: "past", freq: 2, ppt: "18-1 31~35p",
    q: "지방산 β-산화 4단계 중 미토콘드리아 호흡사슬의 복합체 I을 거치지 않고 유비퀴논(Q)으로 전자를 보내는 경로에 연결되는 단계는?",
    choices: [
      "1단계: Acyl-CoA dehydrogenase (탈수소)",
      "2단계: Enoyl-CoA hydratase (수화)",
      "3단계: β-hydroxyacyl-CoA dehydrogenase (탈수소)",
      "4단계: Thiolase (절단)",
      "답 없음"
    ],
    ans: 0, ansText: "① (1단계 Acyl-CoA dehydrogenase)",
    explain: "1단계의 Acyl-CoA dehydrogenase가 지방 아실-CoA에서 받은 전자로 결합된 FAD를 환원합니다. 전자는 ETF → ETF:Q oxidoreductase → **유비퀴논(Q)**으로 이동합니다.\n※ 참고: 3단계(β-hydroxyacyl-CoA dehydrogenase)는 **NADH**를 만들어 **Complex I**으로 전달합니다(약사국시·25-45 출제).",
    related: ["25-45", "25-4", "24-주10"]
  },
  {
    id: "B18-25-45", reconstructed: true, code: "25-45", ch: "18", nodeId: "18-2", group: "β-산화 4단계 · NADH 생성",
    kind: "mc", tier: "past", freq: 2, ppt: "18-1 33~34p", ungradable: true,
    q: "지방산 β-산화 4단계 중 NADH를 생성하여 전자전달계 Complex I으로 전자를 전달하는 단계는? (재구성: 실제 2025 원문은 β-산화 그림 A~D 중 NADH 생성 단계를 고르는 문제이며 선지·정답이 족보에 미기재. 아래 선지는 학습용으로 새로 만든 것)",
    choices: [
      "Acyl-CoA dehydrogenase (1단계)",
      "Enoyl-CoA hydratase (2단계)",
      "Acyl-CoA acetyltransferase / Thiolase (4단계)",
      "Carnitine acyltransferase 1 (수송)",
      "답 없음"
    ],
    ans: 4, ansText: "⑤ 답 없음 (정답 효소: 3단계 β-hydroxyacyl-CoA dehydrogenase)",
    explain: "10-27 강의에서 약사국시 기출로 직접 짚어준 핵심! **3단계 β-hydroxyacyl-CoA dehydrogenase**가 NADH를 생성해 Complex I으로 보냅니다. ※ 실제 시험 정답은 족보에 기록되지 않았습니다(정보분석관 추정: 3단계). 이 문항의 ⑤는 학습용 가정이므로 ‘답 없음 패턴’으로 외우지 말고, 그림에서 3단계(NADH→Complex I)를 찾으세요.",
    related: ["24-30", "25-4"]
  },
  {
    id: "B18-25-4", reconstructed: true, code: "25-4", ch: "18", nodeId: "18-2", group: "β-산화 반응 구성 (Clicker 직출제)",
    kind: "mc", tier: "past", freq: 2, ppt: "18-1 31~35p · Clicker L17-Q15",
    q: "[2025 영문 Clicker 직출제] The reactions of mitochondrial β oxidation do NOT include:",
    choices: [
      "a hydratase (enoyl-CoA hydratase)",
      "a thiolase (acyl-CoA acetyltransferase)",
      "a dehydrogenase (acyl-CoA / β-hydroxyacyl-CoA DH)",
      "an oxidase (or carnitine acyltransferase)",
      "답 없음"
    ],
    ans: 3, ansText: "④ an oxidase (또는 수송효소 CAT)",
    explain: "미토콘드리아 β-산화 4단계는 dehydrogenase(1·3단계), hydratase(2단계), thiolase(4단계)로 구성됩니다. **oxidase**는 H₂O₂를 만드는 퍼옥시솜(peroxisome) β-산화 효소입니다.",
    related: ["24-30", "25-45"]
  },
  {
    id: "B18-24-주10", code: "24-주10", ch: "18", nodeId: "18-2", group: "β-산화 ATP 계산",
    kind: "short", tier: "past", freq: 2, ppt: "18-1 42p · Clicker L17-Q18·19",
    q: "포화지방산 C18(스테아르산)과 C20(아라키드산)이 완전 β-산화될 때 생성되는 순 ATP 몰수를 각각 구하시오. (활성화 −2 ATP 반영)",
    choices: null, ans: "C18: 120 ATP / C20: 134 ATP", ansText: "C18: 120 mol / C20: 134 mol (참고: C16=106)",
    checks: ["공식 14n − 6 (n=탄소수/2)", "C18: 8회 산화 + 9 Acetyl-CoA − 2 = 120 ATP", "C20: 9회 산화 + 10 Acetyl-CoA − 2 = 134 ATP"],
    explain: "짝수 포화지방산(C=2n) 공식: **(n−1)×(1.5+2.5) + n×10 − 2 = 14n − 6**.\n- C16(팔미트산, n=8): 112−6 = **106 ATP**\n- C18(스테아르산, n=9): 126−6 = **120 ATP** *(단, Stearoyl-CoA 자체로 시작하면 활성화 불필요하므로 122 ATP!)*\n- C20(n=10): 140−6 = **134 ATP**",
    related: ["24-주12", "25-43"]
  },
  {
    id: "B18-24-주12", code: "24-주12", ch: "18", nodeId: "18-2", group: "카르니틴 셔틀",
    kind: "short", tier: "past", freq: 2, ppt: "18-1 29~30p · 38p",
    q: "탄소 14개 이상의 장쇄 지방산(long-chain fatty acid)이 미토콘드리아 내막을 통과할 때 사용하는 수송 시스템과 속도조절 핵심 효소 이름은?",
    choices: null, ans: "Carnitine shuttle / Carnitine acyltransferase 1 (CAT1, CPT1)", ansText: "카르니틴 셔틀 (Carnitine shuttle) / CAT1 (CPT1)",
    checks: ["카르니틴 셔틀 (Carnitine shuttle)", "Carnitine acyltransferase 1 (CAT1 / CPT1)", "Malonyl-CoA에 의해 억제"],
    explain: "12탄소 이하 지방산은 자유 확산하지만, C14 이상 장쇄 지방산은 **카르니틴 셔틀**을 이용하며 외막의 **CAT1(CPT1)**이 속도조절 효소입니다.",
    related: ["25-43", "24-주10"]
  },
  {
    id: "B18-25-43", code: "25-43", ch: "18", nodeId: "18-2", group: "카르니틴 셔틀 핵심 효소",
    kind: "mc", tier: "past", freq: 2, ppt: "18-1 30p · 38p",
    q: "장쇄 지방산(Long-chain fatty acid)을 세포질에서 미토콘드리아로 수송하는 데 관여하는 핵심 속도조절 효소는?",
    choices: [
      "Carnitine acyltransferase 1 (CAT1 / CPT1)",
      "Acetyl-CoA carboxylase (ACC)",
      "Acyl-CoA dehydrogenase",
      "HMG-CoA reductase",
      "답 없음"
    ],
    ans: 0, ansText: "① Carnitine acyltransferase 1",
    explain: "○ ① CAT1(CPT1)이 acyl-CoA를 acyl-carnitine으로 전환해 미토콘드리아 진입 속도를 결정하며, 지방산 합성 중간체인 Malonyl-CoA에 의해 억제됩니다.",
    related: ["24-주12", "24-27"]
  },
  {
    id: "B18-24-29", code: "24-29", ch: "18", nodeId: "18-3", group: "콜레스테롤 생합성",
    kind: "mc", tier: "past", freq: 2, ppt: "18-1 53~55p",
    q: "콜레스테롤 생합성의 중간체나 시작 물질이 아닌 것은?",
    choices: [
      "Acetyl-CoA",
      "Mevalonate",
      "Fumarate",
      "Activated isoprene",
      "Squalene"
    ],
    ans: 2, ansText: "③ Fumarate",
    explain: "10-27 강의 55쪽 핵심 4단계: **Acetyl-CoA → Mevalonate → Isoprene → Squalene → Cholesterol**. Fumarate는 TCA 회로 및 요소회로 중간체입니다.",
    related: ["24-31", "25-46"]
  },
  {
    id: "B18-24-31", code: "24-31", ch: "18", nodeId: "18-3", group: "콜레스테롤 대사 · 역할",
    kind: "mc", multi: true, tier: "past", freq: 2, ppt: "18-1 55~67p",
    q: "콜레스테롤에 대한 옳은 설명을 모두 고르시오.",
    choices: [
      "생합성 속도제한 효소는 HMG-CoA reductase이다.",
      "근육에서 완전 산화되어 주요 ATP 에너지원으로 쓰인다.",
      "간에서 담즙산(bile acid)으로 전환되어 배설된다.",
      "비타민 D와 스테로이드 호르몬의 전구체로 전환된다.",
      "콜레스테롤 유래 스테로이드 호르몬은 주로 세포표면 GPCR로만 작용한다."
    ],
    ans: [0, 2, 3], ansText: "①, ③, ④",
    explain: "○ ① HMG-CoA reductase(스타틴 표적).\n✕ ② 콜레스테롤 고리는 인체에서 에너지원으로 분해할 수 없습니다.\n○ ③④ 담즙산, 비타민 D, 스테로이드 호르몬 전구체.\n✕ ⑤ 스테로이드 호르몬은 지용성으로 **핵수용체(nuclear receptor)**에 결합합니다.",
    related: ["25-46", "24-29"]
  },
  {
    id: "B18-25-46", modified: true, code: "25-46", ch: "18", nodeId: "18-3", group: "콜레스테롤 생합성 · 핵수용체",
    kind: "mc", multi: true, tier: "past", freq: 2, ppt: "18-1 53~55p · 18-2 22p",
    q: "콜레스테롤 생합성 및 대사에 대한 옳은 설명을 모두 고르시오.",
    choices: [
      "HMG-CoA reductase가 속도결정 효소이며 스타틴의 표적이다.",
      "간에서 담즙산으로 전환된다.",
      "유래 호르몬(스테로이드)은 핵수용체(nuclear receptor)를 통해 전사를 조절한다.",
      "Squalene이 먼저 생성된 뒤 Mevalonate와 Isoprene으로 분해된다.",
      "모든 탄소 원자는 Acetyl-CoA에서 유래한다."
    ],
    ans: [0, 1, 2, 4], ansText: "①, ②, ③, ⑤",
    explain: "○ ①②③⑤ 모두 참.\n✕ ④ 순서가 반대입니다! **Acetyl-CoA → Mevalonate → Isoprene → Squalene → Cholesterol** 순입니다.",
    related: ["24-31", "24-29"]
  },
  {
    id: "B18-24-33", code: "24-33", ch: "18", nodeId: "18-3", group: "지단백질 구성",
    kind: "mc", tier: "past", freq: 2, ppt: "18-2 12~16p",
    q: "지단백질(Lipoprotein)에 포함될 수 없는 성분은?",
    choices: [
      "Triacylglycerol (TAG)",
      "Cholesterol & Cholesteryl ester",
      "Phospholipid (인지질)",
      "DNA",
      "Apolipoprotein"
    ],
    ans: 3, ansText: "④ DNA",
    explain: "지단백질은 소수성 핵(TAG·콜레스테롤 에스터)을 인지질·유리 콜레스테롤·아포지단백질이 감싼 구조이며, **DNA는 포함되지 않습니다**.",
    related: ["24-34", "25-48"]
  },
  {
    id: "B18-24-34", modified: true, code: "24-34", ch: "18", nodeId: "18-3", group: "지단백질 수송 방향",
    kind: "mc", tier: "past", freq: 2, ppt: "18-2 13~18p",
    q: "지단백질의 지질 흐름에 대한 설명으로 옳은 것은?\nㄱ. Chylomicron은 간에서 합성되어 말초로 콜레스테롤을 보낸다.\nㄴ. HDL은 말초 조직의 과잉 콜레스테롤을 간으로 역수송한다.\nㄷ. VLDL은 밀도가 가장 높고 입자 크기가 가장 작다.",
    choices: ["ㄱ", "ㄴ", "ㄷ", "ㄱ, ㄴ", "ㄴ, ㄷ"],
    ans: 1, ansText: "② (ㄴ)",
    explain: "✕ ㄱ. Chylomicron은 **소장**에서 식이 TAG를 림프→말초로 운반합니다.\n○ ㄴ. **HDL** = 말초 → 간 콜레스테롤 역수송(정답).\n✕ ㄷ. 가장 작고 밀도가 높은 것은 **HDL**입니다.",
    related: ["25-48", "24-33"]
  },
  {
    id: "B18-25-48", code: "25-48", ch: "18", nodeId: "18-3", group: "지단백질 VLDL→LDL",
    kind: "mc", tier: "past", freq: 2, ppt: "18-2 13~18p",
    q: "지방단백질(Lipoprotein)에 대한 설명으로 옳은 것은?\nㄱ. 간에서 분비된 VLDL은 말초에서 TAG를 내어주며 IDL을 거쳐 LDL로 전환된다.\nㄴ. LDL은 말초 조직에서 간으로 콜레스테롤을 회수한다.\nㄷ. LDL의 주성분은 다이아실글리세롤(DAG)이다.",
    choices: ["ㄱ", "ㄴ", "ㄷ", "ㄱ, ㄴ", "답 없음"],
    ans: 0, ansText: "① (ㄱ)",
    explain: "○ ㄱ. VLDL → IDL → LDL 전환은 참.\n✕ ㄴ. 말초→간 회수는 **HDL**(LDL은 간→말초).\n✕ ㄷ. LDL 주성분은 **콜레스테롤 에스터(cholesteryl ester)**입니다.",
    related: ["24-34", "신규-18-1"]
  },
  {
    id: "B18-24-28", modified: true, code: "24-28", ch: "18", nodeId: "18-4", group: "Linoleate → 아이코사노이드",
    kind: "mc", tier: "past", freq: 2, ppt: "18-1 21p · 18-2 26~30p", noAnsTrap: true,
    q: "다음 중 필수지방산 Linoleate에서 출발하지 않는 물질은?",
    choices: [
      "Arachidonate (아라키돈산)",
      "Prostaglandin (PG)",
      "Thromboxane (TXA₂)",
      "Leukotriene (LT)",
      "답 없음"
    ],
    ans: 4, ansText: "⑤ 답 없음 (①~④ 모두 Linoleate 유래!)",
    explain: "필수지방산 **Linoleate → Arachidonate(C20) → PG, TX(TXA₂), LT**가 모두 같은 계통입니다! 따라서 ①~④ 모두 Linoleate에서 출발하므로 **⑤ 답 없음**이 정답입니다.",
    related: ["25-42", "24-35"]
  },
  {
    id: "B18-25-42", code: "25-42", ch: "18", nodeId: "18-4", group: "Linoleate 유래 아이코사노이드 (족보 오답 교정)",
    kind: "mc", multi: true, tier: "past", freq: 2, ppt: "18-1 21p · 18-2 26~30p", corrected: true,
    q: "Linoleate가 출발 물질인 것을 모두 고르시오.",
    choices: [
      "Cholesterol",
      "TXA₂ (Thromboxane A₂)",
      "PG (Prostaglandin)",
      "LT (Leukotriene)",
      "Oleate"
    ],
    ans: [1, 2, 3], ansText: "②, ③, ④ (족보 '3,4' 오답 교정!)",
    warn: "🔧 족보 오답 교정: 2025 족보에는 '3, 4'만 적혀 있으나, TXA₂도 Linoleate→아라키돈산→COX 경로 산물이므로 2, 3, 4가 정답입니다(24-28과 일치).",
    explain: "○ ② TXA₂, ③ PG(COX 경로), ④ LT(LOX 경로)는 모두 Linoleate → 아라키돈산 유래입니다.\n✕ ① Cholesterol은 Acetyl-CoA 유래, ⑤ Oleate(18:1 Δ9)는 체내 스테아레이트 불포화로 합성됩니다.",
    related: ["24-28", "24-35"]
  },
  {
    id: "B18-24-35", code: "24-35", ch: "18", nodeId: "18-4", group: "아이코사노이드 · COX · 아라키돈산",
    kind: "mc", tier: "past", freq: 2, ppt: "18-2 26~30p",
    q: "아이코사노이드(Eicosanoid)에 대한 설명으로 옳은 것은?\nㄱ. 탄소 20개 불포화지방산(아라키돈산)에서 유래한다.\nㄴ. 트롬복산(TX)은 혈소판 응집과 혈관 수축에 관여한다.\nㄷ. 아라키돈산은 COX 효소를 거쳐 프로스타글란딘(PG)으로 전환된다.",
    choices: ["ㄱ", "ㄱ, ㄴ", "ㄴ, ㄷ", "ㄱ, ㄴ, ㄷ", "답 없음"],
    ans: 3, ansText: "④ (ㄱ, ㄴ, ㄷ)",
    explain: "ㄱ, ㄴ, ㄷ 모두 정확합니다. 참고로 NSAID(아스피린·이부프로펜)는 COX를 억제해 PG·TX 합성을 줄이고, 류코트리엔(LT)은 LOX 경로로 생성되어 천식과 깊게 관련됩니다.",
    related: ["24-28", "25-42"]
  },
  {
    id: "B18-24-서3", code: "24-서3", ch: "18", nodeId: "18-4", group: "PIP₂ → PLC → DAG + IP₃",
    kind: "essay", tier: "past", freq: 2, ppt: "18-2 6~7p",
    q: "막 인지질 PIP₂에 Phospholipase C(PLC)가 작용할 때 생성되는 산물 2개의 정식 명칭(full name)과 각각의 세포 내 신호전달 역할을 서술하시오.",
    choices: null, ans: "DAG(PKC 활성화) + IP₃(ER Ca²⁺ 방출)", ansText: "Diacylglycerol(DAG): PKC 활성화 / Inositol 1,4,5-trisphosphate(IP₃): ER 내 Ca²⁺ 방출",
    checks: [
      "Diacylglycerol (DAG) — 세포막에 남아 Protein kinase C(PKC) 활성화",
      "Inositol 1,4,5-trisphosphate (IP₃) — 소포체(ER) 수용체에 결합해 세포질로 Ca²⁺ 방출",
      "철자 주의: Inositol 1,4,5-trisphosphate (족보 'Inocitol' 오타 주의)"
    ],
    explain: "11-3 강의에서 매우 중요하다고 재강조한 GPCR–PLC 경로입니다. PIP₂가 쪼개져 나온 DAG는 막에서 PKC를 켜고, 수용성 IP₃는 ER에서 Ca²⁺를 방출해 Ca²⁺·PKC 신호를 완성합니다.",
    related: ["25-52", "신규-18-2"]
  },
  {
    id: "B18-25-52", modified: true, lesson: 1, code: "25-52", ch: "18", nodeId: "18-4", group: "PIP₂ 전구체 (답 없음 함정)",
    kind: "mc", tier: "past", freq: 2, ppt: "18-2 6~7p", noAnsTrap: true,
    q: "Phospholipase C(PLC)에 의해 분해되어 Diacylglycerol(DAG)과 Inositol 1,4,5-trisphosphate(IP₃)를 생성하는 막 인지질 전구체는?",
    choices: [
      "Phosphatidic acid (PA)",
      "Phosphatidylcholine (PC)",
      "Phosphatidylserine (PS)",
      "Phosphatidylglycerol (PG)",
      "답 없음"
    ],
    ans: 4, ansText: "⑤ 답 없음 (정답: PIP₂ = Phosphatidylinositol 4,5-bisphosphate)",
    explain: "PLC가 직접 자르는 기질은 **PIP₂(Phosphatidylinositol 4,5-bisphosphate)**입니다. PA(포스파티드산)는 PI와 PIP₂ 합성으로 이어질 수 있는 상류 중간체입니다. 복원본 선지 중 직접 기질이 없으므로 **⑤ 답 없음**입니다.",
    related: ["24-서3", "신규-18-2"]
  },
  // 강의 신규 예상 (18장)
  {
    id: "B18-NEW-1", code: "신규-18-1", ch: "18", nodeId: "18-3", group: "강의 신규 예상 · FH & NPC 질환",
    kind: "mc", tier: "lecture_new", freq: 1, ppt: "18-2 18~19p · 11-3 강의",
    q: "[강의 신규 예상] 11-3 강의에서 중요하다고 강조한 LDL 대사 관련 유전질환 2종(FH, NPC)에 대한 설명으로 옳지 않은 것은?",
    choices: [
      "가족성 고콜레스테롤혈증(FH)은 LDL 수용체 유전자 변이로 혈중 LDL 콜레스테롤이 급증하는 질환이다.",
      "LDL의 ApoB-100이 세포 표면 LDL 수용체에 인식되어 수용체 매개 내포작용으로 유입된다.",
      "니만-피크병 C형(NPC)은 라이소좀에서 콜레스테롤을 세포질로 배출하는 과정에 결함이 생겨 축적된다.",
      "FH 환자는 HDL 수용체가 과발현되어 혈중 콜레스테롤이 비정상적으로 낮아진다."
    ],
    ans: 3, ansText: "④",
    explain: "11-3 강의(44:48)에서 교수님이 FH와 NPC 두 질환을 모두 잘 알아두라고 직접 강조했습니다. FH는 LDL 수용체 결함으로 혈중 LDL이 극도로 높아져 조기 죽상경화증을 유발합니다.",
    related: ["25-48", "24-34"]
  },
  {
    id: "B18-NEW-2", code: "신규-18-2", ch: "18", nodeId: "18-4", group: "강의 신규 예상 · PIP₃/PKB(AKT) · PAF · PLA",
    kind: "mc", tier: "lecture_new", freq: 1, ppt: "18-2 6~10p · 11-3 강의",
    q: "[강의 신규 예상] 인지질 신호전달 및 포스포리파제(PLA·PLC·PLD)에 대한 설명으로 옳지 않은 것은?",
    choices: [
      "PIP₃는 단백질 인산화효소 PKB(다른 이름 AKT)를 활성화한다.",
      "혈소판 활성인자(PAF)는 포스파티딜콜린에 PLA₂ 작용과 아세틸화를 거쳐 합성된다.",
      "PAF는 아세틸 하이드롤라제(acetylhydrolase)에 의해 분해되어 활성이 꺼진다.",
      "포스포리파제 A₂(PLA₂)는 인지질의 인산-헤드그룹 결합을 잘라 IP₃를 직접 생성한다."
    ],
    ans: 3, ansText: "④",
    explain: "IP₃를 자르는 효소는 **PLC**이며, **PLA₂**는 글리세롤 2번 탄소의 지방산(아라키돈산 등) 에스터 결합을 절단해 아이코사노이드와 PAF 합성을 개시합니다(11-3 17:25, 25:08~26:16 강의 강조).",
    related: ["24-서3", "25-52"]
  },
  {
    id: "B18-NEW-3", code: "신규-18-3", ch: "18", nodeId: "18-3", group: "강의 신규 예상 · 스테로이드 합성 경로",
    kind: "mc", tier: "lecture_new", freq: 1, ppt: "18-2 22~24p · 11-3 강의",
    q: "[강의 신규 예상] 11-3 강의에서 그림을 잘 기억하라고 강조한 스테로이드 호르몬 합성 경로로 옳은 것은?",
    choices: [
      "콜레스테롤 → 프레그네놀론(Pregnenolone) 이후 프로게스테론(코르티코이드 가지) 및 17-OH-프레그네놀론→DHEA(성호르몬 가지)로 분기",
      "아라키돈산 → 프레그네놀론 → 콜레스테롤 → 에스트로겐",
      "프로게스테론 → 스쿠알렌 → 콜레스테롤 → 알도스테론",
      "리놀레이트 → 메발로네이트 → 코르티솔"
    ],
    ans: 0, ansText: "①",
    explain: "11-3 강의(52:43)에서 콜레스테롤 → **프레그네놀론(Pregnenolone)**을 거쳐 스테로이드 호르몬이 합성됨을 강조했습니다. 세부적으로는 프로게스테론을 거치는 코르티코이드 가지와 17-OH-프레그네놀론 → DHEA로 가는 성호르몬 가지로 분기합니다.",
    related: ["24-31", "25-46"]
  }
];
