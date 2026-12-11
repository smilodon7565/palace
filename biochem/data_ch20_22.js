// 약품생화학2 — 20장 뉴클레오타이드 대사 & 22장 대사의 통합적 조절 + 1학기 RTK/GPCR (총 27문항)
window.BIOCHEM_CH20_22_QUESTIONS = [
  // ===== 20장 뉴클레오타이드 대사 기출 =====
  {
    id: "B20-24-2", code: "24-2", ch: "20", nodeId: "20-1", group: "퓨린계 염기 구분",
    kind: "mc", multi: true, tier: "past", freq: 1, ppt: "20장 5~10p",
    q: "다음 중 퓨린(Purine)계 염기에 해당하는 것을 모두 고르시오.",
    choices: ["아데닌 (Adenine)", "사이토신 (Cytosine)", "잔틴 (Xanthine)", "세로토닌 (Serotonin)", "구아닌 (Guanine)"],
    ans: [0, 2, 4], ansText: "① 아데닌, ③ 잔틴, ⑤ 구아닌",
    explain: "퓨린계 염기(이중 고리): **Adenine, Guanine, Hypoxanthine, Xanthine**.\n피리미딘계 염기(단일 고리): Cytosine, Uracil, Thymine.",
    related: ["24-주2", "24-14"]
  },
  {
    id: "B20-24-주2", code: "24-주2", ch: "20", nodeId: "20-1", group: "데옥시뉴클레오타이드 당",
    kind: "short", tier: "past", freq: 1, ppt: "20장 6~9p · 11-17 강의",
    q: "DNA를 구성하는 데옥시리보뉴클레오타이드(deoxyribonucleotide)에 들어 있는 5탄당의 이름은?",
    choices: null, ans: "데옥시리보스 (2′-deoxyribose)", ansText: "데옥시리보스 (Deoxyribose · 2′-H)",
    checks: ["데옥시리보스 (deoxyribose)", "RNA 리보스(2′-OH) vs DNA 데옥시리보스(2′-H)"],
    explain: "11-17 강의(37:42)에서 당(2′-OH vs 2′-H), 염기, 리보/데옥시 구분을 꼭 할 수 있어야 한다고 강조했습니다.",
    related: ["24-2", "24-12"]
  },
  {
    id: "B20-24-3", code: "24-3", ch: "20", nodeId: "20-1", group: "퓨린 합성 시작 · PRPP",
    kind: "short", tier: "past", freq: 2, ppt: "20장 18p · Clicker L22-Q29",
    q: "퓨린 신생합성(de novo)의 첫 번째 결정 단계에서 글루타민(Glutamine)이 처음 반응하는 리보스-인산 활성화 물질은?",
    choices: null, ans: "PRPP (5-phosphoribosyl-1-pyrophosphate)", ansText: "PRPP (5-phosphoribosyl-1-pyrophosphate)",
    checks: ["PRPP", "효소: glutamine-PRPP amidotransferase", "당인산 골격은 오탄당 인산 경로(PPP) 유래"],
    explain: "11-17 강의에서 교수님이 Clicker와 함께 직접 짚어준 핵심! PPP에서 온 리보스-5-인산이 **PRPP**가 된 뒤 글루타민과 반응합니다.",
    related: ["25-19", "24-주3", "25-20"]
  },
  {
    id: "B20-25-19", reconstructed: true, code: "25-19", ch: "20", nodeId: "20-1", group: "퓨린 당인산골격 합성 경로 (재구성)",
    kind: "mc", tier: "past", freq: 2, ppt: "20장 18p",
    q: "퓨린 뉴클레오타이드 신생합성에서 당인산 골격(리보스-5-인산 → PRPP)을 공급하는 주요 대사 경로는? (재구성: 2025 족보 원문 선지·정답 미기재)",
    choices: [
      "해당과정 (Glycolysis)",
      "시트르산 회로 (TCA cycle)",
      "요소회로 (Urea cycle)",
      "지방산 β-산화",
      "답 없음"
    ],
    ans: 4, ansText: "⑤ 답 없음 (정답: 오탄당 인산 경로, Pentose Phosphate Pathway · PPP)",
    explain: "PRPP의 원료인 리보스-5-인산은 **오탄당 인산 경로(PPP)**에서 공급됩니다. 학습용 보기에 PPP가 없으므로 **⑤ 답 없음**이 정답입니다. ※ 실제 2025 족보에는 원문 선지·정답이 복원되지 않아 재구성한 문항이므로 ‘오탄당 인산 경로(PPP)’ 자체를 암기하세요.",
    related: ["24-3", "24-주3"]
  },
  {
    id: "B20-24-주3", code: "24-주3", ch: "20", nodeId: "20-1", group: "최초 완성 퓨린 고리 · IMP",
    kind: "short", tier: "past", freq: 2, ppt: "20장 22p · Clicker L22-Q30",
    q: "퓨린 신생합성(de novo pathway)에서 완전한 퓨린 고리가 형성되는 가장 초기의 중간체 이름은? (약어 인정)",
    choices: null, ans: "IMP (Inosinate, 이노신산)", ansText: "IMP (Inosinate · 이노신산)",
    checks: ["IMP (Inosinate)", "IMP에서 AMP(아데닐레이트)와 XMP→GMP(구아닐레이트)로 분기"],
    explain: "2024 주관식 3번과 2025 객관식 20번에 연속 출제된 1순위 암기 항목! 첫 완성 고리 중간체는 **IMP(Inosinate)**입니다.",
    related: ["25-20", "25-22", "24-4"]
  },
  {
    id: "B20-25-20", reconstructed: true, code: "25-20", ch: "20", nodeId: "20-1", group: "첫 완성 퓨린 중간체 (Inosinate)",
    kind: "mc", tier: "past", freq: 2, ppt: "20장 22p",
    q: "퓨린 신생합성 과정에서 완전한 퓨린 고리가 처음으로 완성되는 중간체는?",
    choices: ["Orotidylate (OMP)", "Inosinate (IMP)", "Xanthylate (XMP)", "Adenylate (AMP)", "답 없음"],
    ans: 1, ansText: "② Inosinate (IMP)",
    explain: "○ ② 퓨린 신생합성의 첫 완성 고리 = **Inosinate(IMP)** (참고: OMP는 피리미딘 중간체).",
    related: ["24-주3", "25-22"]
  },
  {
    id: "B20-25-22", code: "25-22", ch: "20", nodeId: "20-1", group: "IMP 유래 산물 (답 없음 함정)",
    kind: "mc", tier: "past", freq: 1, ppt: "20장 26~27p", noAnsTrap: true,
    q: "다음 중 IMP(Inosinate)에서 유래하지 않는 물질은?",
    choices: ["아데닐레이트 (Adenylate)", "구아닐레이트 (Guanylate)", "AMP", "XMP (Xanthylate)", "답 없음"],
    ans: 4, ansText: "⑤ 답 없음 (①~④ 모두 IMP 유래!)",
    explain: "IMP → adenylosuccinate → **AMP(=아데닐레이트)**, IMP → **XMP** → **GMP(=구아닐레이트)**입니다. ①~④ 모두 IMP 유래이므로 **⑤ 답 없음**!",
    related: ["25-20", "24-4"]
  },
  {
    id: "B20-24-4", code: "24-4", ch: "20", nodeId: "20-1", group: "IMP→AMP Fumarate 부산물 (Clicker 직결)",
    kind: "mc", tier: "past", freq: 2, ppt: "20장 26p · Clicker L22-Q31",
    q: "이노신산(IMP)을 아데닐산(AMP)으로 전환할 때 Aspartate가 질소를 제공하고 Fumarate가 부산물로 나온다. 이와 동일한 전략을 쓰는 대사 과정은?",
    choices: ["시스테인 합성", "글루타민에서 글루탐산 합성", "오탄당 인산 경로", "요소회로 (Urea cycle)", "지방산 β-산화"],
    ans: 3, ansText: "④ 요소회로 (Urea cycle)",
    explain: "요소회로에서도 Aspartate가 Citrulline과 결합해 Argininosuccinate가 된 뒤 **Fumarate**를 부산물로 내보내고 Arginine을 만듭니다.",
    related: ["25-37", "24-주3"]
  },
  {
    id: "B20-24-5", code: "24-5", ch: "20", nodeId: "20-1", group: "피리미딘 합성 · PRPP 투입 시점",
    kind: "mc", tier: "past", freq: 2, ppt: "20장 31~35p", ungradable: true,
    q: "피리미딘 '고리(Orotate) 형성 단계'에 직접 관여하지 않는 것은? (※ 24-5 vs 25-21 쟁점 비교용)",
    choices: ["Glutamine (Gln)", "Aspartate (Asp)", "Carbamoyl phosphate (CPS II)", "PRPP", "답 없음"],
    ans: 3, ansText: "④ PRPP (고리 완성 후 OMP 단계에서 결합 · 채점 보류)",
    warn: "학습용 · 채점 보류: 피리미딘 '고리 형성'만 물으면 ④ PRPP가 빠져 맞지만, 피리미딘 '뉴클레오타이드 전체 신생합성'에서는 PRPP가 Orotate→OMP에 필수이므로 ⑤ 답 없음이 됩니다(25-21과 비교!).",
    explain: "퓨린은 PRPP 위에 고리를 조립하지만, 피리미딘은 **CPS II(Gln) + Asp**로 고리(Orotate)를 먼저 다 만든 뒤 나중에 **PRPP**를 붙여 OMP→UMP를 만듭니다.",
    related: ["25-21", "24-7"]
  },
  {
    id: "B20-25-21", code: "25-21", ch: "20", nodeId: "20-1", group: "피리미딘 신생합성 · CPS I vs II 함정",
    kind: "mc", tier: "past", freq: 2, ppt: "20장 31~32p", ungradable: true,
    q: "Pyrimidine nucleotides 신생합성에 관여하지 않는 것은? (2025 기출 복원 쟁점)\n① Gln ② Carbamoyl phosphate synthetase I (원문 'carbomoyl phospate 1') ③ Asp ④ PRPP ⑤ 답 없음",
    choices: ["Gln", "Carbamoyl phosphate (CPS I)", "Asp", "PRPP", "답 없음"],
    ans: 1, ansText: "② CPS I (단, 단순 'Carbamoyl-P' 오타였다면 ⑤ 답 없음 · 채점 보류)",
    warn: "학습용 · 채점 보류: ②가 요소회로 효소인 'CPS I'을 뜻한다면 피리미딘(세포질 CPS II)에 비관여이므로 ②가 정답, 단순 'Carbamoyl phosphate'의 복원 오타였다면 ①~④ 모두 관여해 ⑤ 답 없음입니다.",
    explain: "시험장 핵심 판별법: **CPS I = 미토콘드리아 · 요소회로(NH₄⁺)** / **CPS II = 세포질 · 피리미딘(Gln)**! 그리고 피리미딘 뉴클레오타이드 전체 합성에는 Gln, Asp, Carbamoyl-P(CPS II), PRPP 모두 관여합니다.",
    related: ["24-5", "24-7"]
  },
  {
    id: "B20-24-7", code: "24-7", ch: "20", nodeId: "20-1", group: "ATCase 알로스테릭 조절",
    kind: "mc", tier: "past", freq: 1, ppt: "20장 33p · 36p · Clicker L22-Q32",
    q: "세균 피리미딘 신생합성의 조절 효소인 Aspartate transcarbamoylase(ATCase)의 활성 곡선 해석으로 옳은 것은?\nㄱ. CTP를 첨가하면 활성 곡선이 왼쪽으로 이동(활성 증가)한다.\nㄴ. ATP를 첨가하면 알로스테릭 촉진으로 활성이 증가한다.\nㄷ. 최종 산물 CTP는 ATCase를 피드백 억제한다.",
    choices: ["ㄱ", "ㄴ", "ㄴ, ㄷ", "ㄱ, ㄷ", "ㄱ, ㄴ, ㄷ"],
    ans: 2, ansText: "③ (ㄴ, ㄷ)",
    explain: "세균 ATCase(20장 36p 그래프)는 피리미딘 최종 산물인 **CTP에 의해 억제**(곡선 우측 이동)되고, 퓨린과 균형을 맞추기 위해 **ATP에 의해 촉진**(곡선 좌측 이동)됩니다.",
    related: ["24-5", "25-21"]
  },
  {
    id: "B20-24-12", code: "24-12", ch: "20", nodeId: "20-2", group: "NDP → dNDP 전환 (RNR · Thioredoxin)",
    kind: "mc", multi: true, tier: "past", freq: 1, ppt: "20장 37~38p · Clicker L22-Q34·35",
    q: "리보뉴클레오타이드(NDP)를 디옥시리보뉴클레오타이드(dNDP)로 환원 전환하는 데 직접 관여하는 것을 모두 고르시오.",
    choices: [
      "Ribonucleotide reductase (RNR)",
      "Thioredoxin (또는 Glutaredoxin)",
      "Xanthine oxidase",
      "Carbamoyl phosphate synthetase I",
      "Arginase"
    ],
    ans: [0, 1], ansText: "① Ribonucleotide reductase, ② Thioredoxin",
    explain: "dNTP는 처음부터 합성하지 않고 **Ribonucleotide reductase(RNR)**가 NDP를 dNDP로 환원합니다(전자 공급: **Thioredoxin / Glutaredoxin** ← NADPH·GSH).",
    related: ["24-8", "24-주4"]
  },
  {
    id: "B20-24-8", code: "24-8", ch: "20", nodeId: "20-2", group: "dUMP → dTMP 전환 비타민 (엽산)",
    kind: "mc", tier: "past", freq: 2, ppt: "20장 40~41p · Clicker L22-Q36",
    q: "Thymidylate synthase가 dUMP를 dTMP로 전환할 때 반드시 필요한 보조인자(N⁵,N¹⁰-methylene-THF)의 유래 비타민은?",
    choices: ["엽산 (Folic acid, 비타민 B9)", "비타민 B1 (Thiamine)", "비타민 B6 (Pyridoxine)", "비타민 B12 (Cobalamin)", "비타민 C"],
    ans: 0, ansText: "① 엽산 (Folic acid, B9)",
    explain: "2024년 8번·2025년 27번 2년 연속 출제 + 11-17 강의 직접 강조! **dUMP → dTMP**에는 Thymidylate synthase와 **엽산(N⁵,N¹⁰-methylene-THF)**이 필수입니다.",
    related: ["25-27", "신규-20-1"]
  },
  {
    id: "B20-25-27", code: "25-27", ch: "20", nodeId: "20-2", group: "dUMP → dTMP (2년 연속)",
    kind: "mc", tier: "past", freq: 2, ppt: "20장 40~41p",
    q: "dUMP를 dTMP로 메틸화 전환하는 반응에 필수적으로 요구되는 비타민은?",
    choices: ["비타민 A", "비타민 B6", "엽산 (Folic acid)", "비타민 D", "답 없음"],
    ans: 2, ansText: "③ 엽산 (Folic acid)",
    explain: "엽산(THF)이 결핍되면 dTMP 합성이 막혀 DNA 복제가 저해됩니다(메토트렉세이트는 DHFR을 억제해 THF 재생을 차단).",
    related: ["24-8", "신규-20-1"]
  },
  {
    id: "B20-24-11", code: "24-11", ch: "20", nodeId: "20-2", group: "피리미딘 이화작용 산물",
    kind: "mc", tier: "past", freq: 1, ppt: "20장 47p · Clicker L22-Q38",
    q: "다음 중 피리미딘(Pyrimidine) 이화작용의 산물이 아닌 것은?",
    choices: ["Acetyl-CoA", "Urea (NH₄⁺ 경유)", "Succinyl-CoA", "Lactate", "답 없음"],
    ans: 3, ansText: "④ Lactate",
    explain: "피리미딘 분해는 수용성 산물을 생성합니다(20장 47p): NH₄⁺는 요소(urea)로 배설되고, C/U의 탄소골격은 β-alanine을 거쳐 **Acetyl-CoA**, T의 탄소골격은 β-aminoisobutyrate를 거쳐 **Succinyl-CoA**가 됩니다. **Lactate**는 생성되지 않습니다.",
    related: ["24-14"]
  },
  {
    id: "B20-24-14", code: "24-14", ch: "20", nodeId: "20-2", group: "Xanthine oxidase 작용 단계 (2년 연속)",
    kind: "mc", tier: "past", freq: 2, ppt: "20장 44~45p · Clicker L22-Q37",
    q: "Xanthine oxidase가 촉매하는 퓨린 이화작용 단계로 옳은 것은?",
    choices: [
      "Adenosine → Inosine",
      "Hypoxanthine → (Xanthine) → Uric acid",
      "Inosine → Hypoxanthine",
      "Guanine → Xanthine",
      "답 없음"
    ],
    ans: 1, ansText: "② Hypoxanthine → Uric acid",
    explain: "2024년 14번 + 2025년 15번(영문 Clicker) 2년 연속 출제! **Xanthine oxidase**는 hypoxanthine → xanthine → **uric acid(요산)** 두 산화 단계를 모두 촉매합니다(통풍약 Allopurinol의 표적).",
    related: ["25-15", "24-서1"]
  },
  {
    id: "B20-25-15", code: "25-15", ch: "20", nodeId: "20-2", group: "Xanthine oxidase (Clicker 영문 직출제)",
    kind: "mc", tier: "past", freq: 2, ppt: "20장 44~45p · Clicker L22-Q37",
    q: "[2025 영문 Clicker 직출제] Xanthine oxidase converts:",
    choices: [
      "adenosine to inosine.",
      "inosine to hypoxanthine.",
      "guanine to xanthine.",
      "hypoxanthine to uric acid."
    ],
    ans: 3, ansText: "④ hypoxanthine to uric acid.",
    explain: "○ ④ Xanthine oxidase는 hypoxanthine을 xanthine을 거쳐 **uric acid**로 산화시킵니다(adenosine→inosine은 ADA, guanine→xanthine은 guanine deaminase).",
    related: ["24-14", "24-주4"]
  },
  {
    id: "B20-24-주4", code: "24-주4", ch: "20", nodeId: "20-2", group: "ADA 결핍증 (SCID)",
    kind: "short", tier: "past", freq: 1, ppt: "20장 48p · Clicker L22-Q40",
    q: "이 효소가 결핍되면 림프구에 dATP가 약 100배 축적되어 Ribonucleotide reductase를 억제함으로써 중증 복합 면역부전(SCID, 골수이식 치료)을 일으킨다. 효소 이름은?",
    choices: null, ans: "Adenosine deaminase (ADA)", ansText: "Adenosine deaminase (ADA)",
    checks: ["Adenosine deaminase (철자 주의! 족보 'adenosie' 오타 주의)", "dATP 100배↑ → RNR 억제 → 림프구 사멸(SCID)"],
    explain: "퓨린 분해 효소인 **Adenosine deaminase(ADA)** 결핍증입니다.",
    related: ["24-12", "24-서1"]
  },
  {
    id: "B20-24-서1", code: "24-서1", ch: "20", nodeId: "20-2", group: "Lesch-Nyhan 증후군 (HGPRT 결핍)",
    kind: "essay", tier: "past", freq: 1, ppt: "20장 51p · 11-17 강의",
    q: "Lesch-Nyhan 증후군에서 HGPRT가 결핍될 때 일어나는 대사적 변화와 과잉 생성되는 최종 산물을 서술하시오.",
    choices: null, ans: "Salvage 경로 차단 → PRPP 축적 → de novo 퓨린 합성 폭증 → 요산(Uric acid) 과잉 생성(고요산혈증·신경장애)", ansText: "HGPRT 결핍 → 재활용(salvage) 차단 → PRPP↑ → de novo 퓨린 합성 폭증 → 요산(Uric acid) 과잉",
    checks: [
      "결핍 효소: HGPRT (hypoxanthine-guanine phosphoribosyltransferase)",
      "대사 변화: 퓨린 salvage(재활용) 경로 차단 → 소모되지 않은 PRPP 축적 → de novo 퓨린 합성 과활성화",
      "최종 산물 및 증상: 요산(Uric acid) 과잉 생성(고요산혈증·통풍) + 심각한 신경장애·자해 행동"
    ],
    explain: "11-17 강의(81:07)에서 교수님이 매년 별도 필기 노트를 띄워가며 강조한 핵심 질환입니다.",
    related: ["24-14", "신규-20-1"]
  },
  {
    id: "B20-NEW-1", code: "신규-20-1", ch: "20", nodeId: "20-2", group: "강의 신규 예상 · 항암제·통풍약 표적",
    kind: "mc", tier: "lecture_new", freq: 1, ppt: "20장 53~58p · 11-17 강의",
    q: "[강의 신규 예상] 뉴클레오타이드 대사 표적 약물과 그 작용 기전의 짝짓기로 옳지 않은 것은?",
    choices: [
      "Allopurinol — Xanthine oxidase(xanthine oxidoreductase)를 억제해 요산 생성을 감소시켜 통풍을 치료",
      "5-Fluorouracil (5-FU → FdUMP) — Thymidylate synthase 기전 기반 불활성화",
      "Methotrexate (MTX) · Trimethoprim — DHFR(dihydrofolate reductase) 경쟁적 억제",
      "5-Fluorouracil (5-FU) — 엽산 재생 효소 DHFR을 직접 억제하여 항암 작용"
    ],
    ans: 3, ansText: "④",
    explain: "5-FU(FdUMP)의 표적은 **Thymidylate synthase(TS)**이고, **DHFR**을 억제하는 약물이 Methotrexate와 Trimethoprim입니다(Clicker L22-Q41 & 11-17 강의 강조).",
    related: ["24-8", "24-14"]
  },

  // ===== 22장 대사의 통합적 조절 + 1학기 RTK/GPCR (11-24 강의 확정 범위 신규 예상 12문항) =====
  {
    id: "B22-NEW-1", code: "신규-22-1", ch: "22", nodeId: "22-1", group: "강의 출제 예고 · 1학기 RTK vs GPCR",
    kind: "mc", tier: "lecture_new", freq: 1, ppt: "22장 2~3p · 11-24 강의 (1문항 출제 예고!)",
    q: "[11-24 출제 직접 예고 · 1학기 복습] 세포표면 수용체인 GPCR과 RTK(수용체 타이로신 인산화효소) 신호전달 개요 비교로 옳지 않은 것은?",
    choices: [
      "GPCR은 7회 막관통 수용체로, 리간드 결합 시 Gα의 GDP가 GTP로 교환되며 활성화된다.",
      "글루카곤과 에피네프린(β-아드레날린 수용체)은 GPCR을 통해 Adenylyl cyclase → cAMP → PKA 경로를 활성화한다.",
      "인슐린 수용체는 RTK 계열로, 리간드 결합 시 자가인산화 후 IRS-1 → PI3K/PKB(AKT) 경로를 켠다.",
      "스테로이드 호르몬과 갑상샘 호르몬(T₄)은 수용성이므로 주로 세포표면 GPCR에만 결합한다."
    ],
    ans: 3, ansText: "④",
    explain: "11-24 강의(20:35)에서 **\"1학기 RTK·GPCR 개요에서 한 문제 내겠습니다\"**라고 직접 예고했습니다! 스테로이드·갑상샘 호르몬은 지용성으로 세포막을 통과해 **핵수용체(nuclear receptor)**에 결합합니다(갑상샘 호르몬의 핵수용체 작용은 주로 활성형 **T₃**를 통해 일어납니다).",
    related: ["신규-22-2", "신규-18-2"]
  },
  {
    id: "B22-NEW-2", code: "신규-22-2", ch: "22", nodeId: "22-1", group: "강의 강조 · 뇌하수체 전엽/후엽 · 주요 호르몬",
    kind: "mc", tier: "lecture_new", freq: 1, ppt: "22장 5~8p · 11-24 강의",
    q: "[강의 신규 예상] 11-24 강의에서 분비 기관과 역할을 다 외우라고 강조한 주요 호르몬 설명으로 옳지 않은 것은?",
    choices: [
      "뇌하수체 후엽에서는 옥시토신(자궁 수축·젖 분출)과 바소프레신(ADH, 수분 재흡수)이 분비된다.",
      "티록신(T₄)은 갑상샘에서 분비되어 전신 기초대사율을 높이는 지용성 호르몬이다.",
      "시상하부의 소마토스타틴은 성장호르몬(GH) 분비를, 도파민(PIH)은 프로락틴 분비를 억제한다.",
      "ACTH, TSH, FSH, LH는 모두 뇌하수체 후엽에서 직접 합성되어 분비된다."
    ],
    ans: 3, ansText: "④",
    explain: "ACTH, TSH, FSH, LH, GH, 프로락틴 6종은 **뇌하수체 전엽** 호르몬입니다. 후엽은 옥시토신과 바소프레신(ADH) 2종만 저장·분비합니다(11-24 26:14 강조).",
    related: ["신규-22-1", "신규-22-3"]
  },
  {
    id: "B22-NEW-3", code: "신규-22-3", ch: "22", nodeId: "22-2", group: "강의 강조 · 코리 회로 & 조직별 대사",
    kind: "mc", tier: "lecture_new", freq: 1, ppt: "22장 10~13p · 11-24 강의",
    q: "[강의 신규 예상] 조직별 연료 대사 특이성에 대한 설명으로 옳지 않은 것은?",
    choices: [
      "간의 Glucokinase(Hexokinase IV)는 Km이 높고 G6P에 의해 억제되지 않아 고혈당 시 포도당 저장에 유리하다.",
      "근육이 혐기성 해당으로 만든 젖산을 간으로 보내 포도당으로 재생해 돌려받는 순환을 코리 회로(Cori cycle)라 한다.",
      "갈색지방조직은 미토콘드리아 내막의 UCP1(thermogenin)을 이용해 ATP 합성 대신 열을 발생시킨다.",
      "뇌는 지방산을 주된 에너지원으로 직접 β-산화하며, 기아 시에는 케톤체를 전혀 사용하지 못한다."
    ],
    ans: 3, ansText: "④",
    explain: "뇌는 평소 **포도당**에 의존하며(지방산 직접 이용 불가), 장기 기아 상태가 되면 간이 만든 **케톤체**를 대체 에너지원으로 활용합니다(11-24 29:04~40:04 강의).",
    related: ["24-주6", "신규-22-4"]
  },
  {
    id: "B22-NEW-4", code: "신규-22-4", ch: "22", nodeId: "22-3", group: "강의 강조 · 인슐린 분비 & 설포닐유레아",
    kind: "mc", tier: "lecture_new", freq: 1, ppt: "22장 14~15p · 11-24 강의",
    q: "[강의 신규 예상] 췌장 β세포의 인슐린 분비 기전과 작용에 대한 설명으로 옳지 않은 것은?",
    choices: [
      "강의의 GLUT2 모델에서 혈당이 오르면 GLUT2로 포도당이 유입되어 세포 내 ATP가 증가한다.",
      "증가한 ATP가 ATP-민감성 K⁺ 채널(KATP)을 닫아 세포막 탈분극과 Ca²⁺ 유입을 일으켜 인슐린을 방출한다.",
      "당뇨병 약물 설포닐유레아(톨부타마이드 등)는 KATP 채널을 닫아 인슐린 분비를 촉진한다.",
      "인슐린은 근육과 지방세포에서 GLUT4 수송체를 세포 안 소포로 회수시켜 혈당 흡수를 억제한다."
    ],
    ans: 3, ansText: "④",
    explain: "인슐린은 근육·지방세포의 **GLUT4 수송체를 세포막 표면으로 이동(전위)**시켜 혈당 흡수를 촉진합니다(11-24 40:04~46:00 강의).",
    related: ["신규-22-5", "신규-22-6"]
  },
  {
    id: "B22-NEW-5", code: "신규-22-5", ch: "22", nodeId: "22-3", group: "강의 강조 · 당뇨병 1형 vs 2형",
    kind: "mc", tier: "lecture_new", freq: 1, ppt: "22장 16~18p · 11-24 강의",
    q: "[강의 신규 예상] 제1형 당뇨병과 제2형 당뇨병 비교로 옳지 않은 것은?",
    choices: [
      "제1형 당뇨병(~5%)은 자가면역에 의한 췌장 β세포 파괴로 인슐린이 절대적으로 부족하다.",
      "제1형 당뇨병은 인슐린 결핍으로 지방 분해와 케톤체 생성이 폭주해 당뇨병성 케톤산증(DKA) 위험이 높다.",
      "제2형 당뇨병(>90%)은 비만·유전 등으로 인한 말초 조직의 인슐린 저항성이 핵심 원인이다.",
      "제2형 당뇨병은 자가면역 질환이므로 경구 혈당강하제가 전혀 효과가 없고 발병 즉시 케톤산증이 필발한다."
    ],
    ans: 3, ansText: "④",
    explain: "자가면역 파괴 및 DKA 고위험은 **제1형 당뇨병**의 특징이며, 제2형 당뇨병은 인슐린 저항성이 핵심으로 메트포르민·설포닐유레아·피오글리타존 등 경구제가 1차 치료로 쓰입니다.",
    related: ["신규-22-4", "신규-22-6"]
  },
  {
    id: "B22-NEW-6", code: "신규-22-6", ch: "22", nodeId: "22-4", group: "강의 강조 · AMPK · 아디포카인 · PPAR 약물",
    kind: "mc", tier: "lecture_new", freq: 1, ppt: "22장 21~26p · 11-24 강의",
    q: "[강의 신규 예상] 11-24 강의에서 직접 암기를 지시한 아디포카인, AMPK, PPAR 약물에 대한 설명으로 옳지 않은 것은?",
    choices: [
      "아디포넥틴(Adiponectin)은 AdipoR1/R2를 통해 AMPK를 활성화하여 인슐린 감수성을 높인다.",
      "AMPK는 에너지 고갈(AMP↑)을 감지해 ACC와 HMG-CoA 환원효소를 억제하고 지방산 산화를 촉진한다.",
      "핵수용체 PPAR은 RXR과 이형이량체(heterodimer)를 이루어 유전자 발현을 조절한다.",
      "고중성지방약 피브레이트(Fibrate)는 PPARγ 작용제이고, 당뇨약 피오글리타존(Pioglitazone)은 PPARα 작용제이다."
    ],
    ans: 3, ansText: "④",
    explain: "11-24 강의(68:28)에서 PPAR 설명 중 PPARα는 고중성지방혈증(피브레이트), PPARγ는 피오글리타존·제2형 당뇨로 짚었습니다(피오글리타존은 \"주요 약물은 사실 아니\"라고 덧붙임). ④는 α와 γ가 뒤바뀌어 있습니다.",
    related: ["25-47", "신규-22-5"]
  },
  {
    id: "B22-NEW-7", code: "신규-22-7", ch: "22", nodeId: "22-3", group: "강의 예외 출제 가능 · 글루카곤·에피네프린·코르티솔",
    kind: "mc", tier: "lecture_new", freq: 1, ppt: "22장 19~20p · 11-24 강의",
    q: "[강의 신규 예상 · 예외 출제 가능 구간] 저혈당 및 스트레스 대응 호르몬(글루카곤·에피네프린·코르티솔)에 대한 설명으로 옳은 것을 모두 고르시오.",
    choices: [
      "글루카곤은 간에서 글리코겐 분해와 포도당 신생합성을 촉진해 혈당을 올린다.",
      "에피네프린은 근육과 간에서 글리코겐 분해, 지방조직에서 지방 분해를 빠르게 촉진한다.",
      "코르티솔(당질코르티코이드)은 근육 단백질 분해와 간 포도당 신생합성을 자극한다.",
      "글루카곤은 지방산 합성 효소 ACC를 탈인산화하여 지방 합성을 극대화한다."
    ],
    multi: true, ans: [0, 1, 2], ansText: "①, ②, ③",
    explain: "11-24 강의(49:35)에서 글루카곤·에피네프린 슬라이드는 예외적으로 출제할 수 있다고 공지했습니다. ④ 거짓: 글루카곤은 ACC를 인산화해 지방산 합성을 억제합니다.",
    related: ["24-32", "신규-22-4"]
  }
];
