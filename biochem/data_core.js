// 약품생화학2 기말 학습앱 — 대사 지도(16노드+스토리), 슬라이드 45장, 생화학 드릴 4종, 비교표 8종
window.BIOCHEM_MAP_NODES = [
  // ① 세포질 · 지질·핵산 합성 (cytosol)
  {
    id: "18-1", ch: "18", area: "cytosol", name: "지방산 합성·ACC·조절", yrs: 2, lec: 1, wr: 1, x: 135, y: 120,
    big: "세포질 진행, 속도결정=ACC(Acetyl-CoA→Malonyl-CoA), 순서=축합→환원→탈수→환원, AMPK=억제",
    keys: ["세포질·NADPH(14)", "ACC(비오틴·RDS)", "축합→환원→탈수→환원", "촉진=인슐린·LXR / 억제=AMPK·글루카곤"],
    lecQuote: "10-27: ACC 효소명 꼭 암기, 에너지 부족 시 AMPK가 ACC를 인산화해 불활성화",
    warn: "24-27·25-41 단골 함정: 속도결정효소는 FAS가 아니라 ACC! 장소는 미토콘드리아 아닌 세포질!",
    story: [
      "에너지가 남아돌면 간과 지방조직의 세포질에서 탄수화물 유래 Acetyl-CoA를 모아 지방산(팔미테이트 C16)을 합성합니다. 미토콘드리아의 아세틸기 2탄소는 시트르산에 실려 세포질로 나온 뒤 Acetyl-CoA로 재생됩니다. 여기서 속도결정효소인 Acetyl-CoA carboxylase(ACC)가 비오틴과 ATP를 써서 Malonyl-CoA를 만들면서 합성이 본격 시작됩니다.",
      "이후 거대한 효소 복합체인 지방산 생성효소(FAS, ACP 팔 포함)가 Malonyl-CoA에서 2탄소씩 이어 붙이며 '축합 → 환원 → 탈수 → 환원'의 4단계를 7번 반복합니다(환원 단계마다 PPP 유래 NADPH 사용, 총 14 NADPH 소모). 포유류는 C9 너머에 이중결합을 못 넣으므로 linoleate와 α-linolenate는 식이로 꼭 먹어야 하는 필수지방산입니다.",
      "지방산 합성과 β-산화가 동시에 돌면 헛수고(futile cycle)가 되므로 정교하게 조절됩니다. 시트르산은 기존 ACC를 활성화하고, 식후의 인슐린–SREBP-1c 신호는 FAS 등 합성 효소의 발현을 늘립니다. 공복·운동 시 지방조직에서 저장 TAG 동원이 늘고, 간에서 ACC 활성이 떨어지면 Malonyl-CoA가 줄어 CAT1 억제가 약해집니다."
    ],
    summary: [
      "장소·재료: 세포질, Acetyl-CoA(시트르산 셔틀) + Malonyl-CoA + NADPH(14분자, PPP 유래) → Palmitate(C16)",
      "속도결정단계(RDS): Acetyl-CoA carboxylase(ACC, 비오틴 의존) → Acetyl-CoA를 Malonyl-CoA로 전환",
      "FAS 4단계 순서: 축합(Condensation) → 환원(Reduction, NADPH) → 탈수(Dehydration) → 환원(Reduction, NADPH)",
      "조절: 식후 인슐린–SREBP-1c → FAS 발현↑ / 시트르산 → ACC 활성↑, 팔미토일-CoA·AMPK → ACC 활성↓ / 공복·운동 → 지방조직 TAG 동원↑, 간의 말로닐-CoA↓ → CPT1 억제 완화"
    ]
  },
  {
    id: "18-3", ch: "18", area: "cytosol", name: "콜레스테롤·지단백·FH/NPC", yrs: 2, lec: 1, wr: 0, x: 135, y: 245,
    big: "Acetyl-CoA→Mevalonate(HMG-CoA 환원효소·스타틴)→Isoprene→Squalene→콜레스테롤, HDL=역수송",
    keys: ["HMG-CoA 환원효소=스타틴", "SCAP-SREBP-INSIG", "VLDL→LDL(간→말초) / HDL(말초→간)", "FH(LDL수용체)·NPC(라이소좀)"],
    lecQuote: "10-27: 55쪽 4단계 핵심 경로와 스타틴·SREBP 중요 / 11-3: 지단백 크기·조성 및 FH·NPC 둘 다 중요",
    warn: "24-31·25-46: 콜레스테롤은 에너지원으로 분해 불가! 담즙산·비타민D·스테로이드 호르몬(핵수용체) 전환",
    story: [
      "콜레스테롤의 모든 탄소는 Acetyl-CoA에서 출발하며, 교수님이 55쪽 핵심 4단계로 짚어주신 'Acetyl-CoA → Mevalonate → Isoprene → Squalene → Cholesterol' 흐름을 기억하면 됩니다(중간 세부 물질은 암기 불필요). 속도결정효소는 HMG-CoA reductase이며 고지혈증 약인 스타틴(statin)이 이 효소를 경쟁적으로 억제합니다. ER 스테롤이 부족하면 SCAP이 SREBP를 골지로 옮깁니다. 골지에서 잘려 나온 SREBP의 조절 부분이 핵으로 들어가 콜레스테롤 합성 효소와 LDL 수용체 발현을 높입니다.",
      "콜레스테롤과 중성지방(TAG)은 물에 안 녹아 지단백질(Lipoprotein, DNA는 당연히 없음)에 실려 이동합니다. 크기가 가장 크고 밀도가 낮은 Chylomicron은 소장 식이 TAG를 나르고, 간에서 만든 TAG는 VLDL → IDL → 콜레스테롤 에스터가 주성분인 LDL(간→말초 배달, ApoB-100)로 변합니다. 반대로 가장 작고 밀도가 높은 HDL은 말초의 남는 콜레스테롤을 간으로 회수(역수송)합니다.",
      "LDL이 세포에 들어갈 때는 ApoB-100이 LDL 수용체에 결합해 내포작용으로 들어가는데, LDL 수용체 유전자 결함으로 혈중 LDL이 치솟는 병이 가족성 고콜레스테롤혈증(FH)이고, 라이소좀에서 콜레스테롤을 빼내지 못해 축적되는 병이 니만-피크병 C형(NPC)입니다. 콜레스테롤은 에너지원으로는 못 쓰지만 담즙산·비타민 D·스테로이드 호르몬(프레그네놀론→프로게스테론 경유, 핵수용체 작용)의 원료가 됩니다."
    ],
    summary: [
      "4단계 핵심: Acetyl-CoA → Mevalonate(HMG-CoA reductase, 스타틴 표적) → Isoprene → Squalene → Cholesterol",
      "전사 조절: 콜레스테롤↓ → Insig 분해 → SCAP-SREBP 활성화 / LXR 활성화 → 지질 합성·배출 조절",
      "지단백질: Chylomicron(식이 TAG, 최대) < VLDL(간 TAG) < IDL < LDL(콜레스테롤 에스터, 간→말초, ApoB-100) < HDL(말초→간, 최소·고밀도)",
      "질환·전환: FH(LDL 수용체 결함) · NPC(라이소좀 배출 장애) / 콜레스테롤→담즙산·비타민D·스테로이드(핵수용체), 에너지원 불가"
    ]
  },
  {
    id: "18-4", ch: "18", area: "cytosol", name: "인지질·PIP₂·아이코사노이드·PAF", yrs: 2, lec: 1, wr: 1, x: 135, y: 375,
    big: "PIP₂+PLC→DAG(PKC)+IP₃(ER Ca²⁺), Linoleate→아라키돈산→COX(PG·TXA₂)/LOX(LT)",
    keys: ["PIP₂→DAG+IP₃ / PIP₃→PKB(AKT)", "PLA1·A2·C·D 절단부위", "Linoleate→PG·TXA₂·LT", "PAF(혈소판 활성인자)"],
    lecQuote: "11-3: PIP₂→DAG+IP₃, PKB=AKT 이명, PAF 합성·분해, 포스포리파제 약어, 류코트리엔(천식) 강조",
    warn: "25-42 족보 오답 교정! Linoleate 유래는 PG·LT뿐 아니라 TXA₂(트롬복산)도 포함(정답 2,3,4)!",
    story: [
      "세포막 인지질은 단순한 벽돌이 아니라 강력한 신호전달 출발점입니다. 막 인지질 PIP₂(Phosphatidylinositol 4,5-bisphosphate)에 Phospholipase C(PLC)가 작용하면 두 개의 2차 전령이 생깁니다: 막에 남은 Diacylglycerol(DAG)은 PKC를 활성화하고, 세포질로 퍼진 Inositol 1,4,5-trisphosphate(IP₃)는 소포체(ER)에서 Ca²⁺를 방출시킵니다. 한편 PIP₃는 단백질 인산화효소 PKB(=AKT, 두 이름 모두 암기)를 활성화합니다.",
      "포스포리파제는 자르는 결합 위치에 따라 PLA1, PLA2, PLC, PLD로 나뉘며, 특히 PLA2가 막 인지질에서 C20 불포화지방산인 아라키돈산(필수지방산 Linoleate에서 유래)을 잘라내면 아이코사노이드 합성이 시작됩니다. 아라키돈산은 COX 경로로 프로스타글란딘(PG)과 트롬복산(TXA₂)이 되고(NSAID·아스피린이 COX 억제), LOX 경로로 천식과 염증에 핵심인 류코트리엔(LT)이 됩니다.",
      "또한 포스파티딜콜린에 PLA2가 작용한 뒤 아세틸화가 일어나면 혈소판 응집과 염증을 유발하는 혈소판 활성인자(PAF)가 생성되며, 이는 PAF 아세틸 하이드롤라제에 의해 분해되어 꺼집니다."
    ],
    summary: [
      "PI 신호전달: PIP₂ + PLC → DAG(PKC 활성화) + IP₃(ER 내 Ca²⁺ 방출) / PIP₃ → PKB(=AKT) 활성화",
      "포스포리파제 & PAF: PLA1·PLA2·PLC·PLD 절단 부위 구분 / PAF(PLA2→아세틸화 생성, 아세틸 하이드롤라제 분해)",
      "아이코사노이드: 필수지방산 Linoleate → 아라키돈산(C20) → COX(PG, TXA₂; NSAID 표적) / LOX(LT, 천식)",
      "주의: Cholesterol과 Oleate는 Linoleate 유래가 아님! TXA₂는 반드시 Linoleate 유래에 포함"
    ]
  },
  {
    id: "20-1", ch: "20", area: "cytosol", name: "퓨린·피리미딘 신생합성", yrs: 2, lec: 1, wr: 0, x: 135, y: 500,
    big: "퓨린=PRPP(PPP) 위에 고리 조립→IMP(AMP/GMP), 피리미딘=CPS II·고리 완성 후 PRPP 결합·ATCase",
    keys: ["PPP→PRPP→첫 완성 고리 IMP", "IMP→AMP(Asp·Fumarate)/GMP", "피리미딘=CPS II(세포질)·PRPP 나중", "ATCase: CTP억제·ATP촉진"],
    lecQuote: "11-17: 퓨린 11효소 암기 불필요, PRPP·첫 효소·IMP 및 Clicker 3문항 직접 풀이 강조",
    warn: "24-5 vs 25-21 함정: 피리미딘도 뉴클레오타이드 완성에 PRPP 필요(단 고리 형성 후 결합), CPS I은 요소회로 전용!",
    story: [
      "뉴클레오타이드 신생합성(de novo)은 퓨린과 피리미딘의 조립 순서가 정반대입니다. 퓨린 합성은 오탄당 인산 경로(PPP)에서 만든 리보스-5-인산 → PRPP 당인산 골격 위에 글루타민이 첫 질소를 붙이며(효소: glutamine-PRPP amidotransferase) 고리를 차곡차곡 쌓아 올립니다. 11단계를 다 외울 필요는 없지만, 완전한 퓨린 고리가 처음 완성되는 중간체가 IMP(Inosinate)라는 점은 매년 출제됩니다.",
      "완성된 IMP는 두 갈래로 나뉘어 AMP(아데닐레이트)와 XMP → GMP(구아닐레이트)가 됩니다. 특히 IMP → AMP 전환에서는 아스파르테이트(Asp)가 질소를 주고 Fumarate가 부산물로 떨어져 나오는데, 이는 요소회로의 argininosuccinate 분해와 정확히 같은 전략입니다.",
      "반면 피리미딘 합성은 세포질 효소 CPS II(요소회로의 미토콘드리아 CPS I과 혼동 금지!)가 글루타민으로 Carbamoyl phosphate를 만든 뒤, Asp와 결합해 피리미딘 고리(orotate)를 먼저 다 만들고 나서 나중에 PRPP를 붙여 OMP → UMP → CTP로 완성합니다. 세균 피리미딘 합성의 대표 조절 효소인 ATCase는 최종 산물 CTP에 의해 억제되고 퓨린 신호인 ATP에 의해 촉진됩니다."
    ],
    summary: [
      "퓨린 de novo: PPP → PRPP(글루타민 최초 반응, PRPP amidotransferase) → 첫 완성 고리 IMP → AMP(Asp·Fumarate 부산물) / XMP → GMP",
      "피리미딘 de novo: 세포질 CPS II(Gln) + Asp → 고리(Orotate) 먼저 완성 → PRPP 결합 → OMP → UMP → CTP",
      "조절: 퓨린=IMP/AMP/GMP 피드백 억제 / 피리미딘 ATCase=CTP 억제(곡선 우측 이동), ATP 촉진(좌측 이동)",
      "구조 구분: 퓨린 염기(Adenine, Guanine, Hypoxanthine, Xanthine) vs 피리미딘(Cytosine, Uracil, Thymine); 2′-H(deoxy) vs 2′-OH(ribo)"
    ]
  },
  {
    id: "20-2", ch: "20", area: "cytosol", name: "dNTP·dTMP·퓨린분해·질환·항암제", yrs: 2, lec: 1, wr: 1, x: 135, y: 615,
    big: "RNR(NDP→dNDP, thioredoxin), dUMP→dTMP(엽산/TS), XO(요산·알로푸리놀), Lesch-Nyhan(HGPRT)",
    keys: ["RNR·thioredoxin(NDP→dNDP)", "dUMP→dTMP=엽산(THF)·5-FU·MTX", "Xanthine oxidase→요산(알로푸리놀)", "Lesch-Nyhan(HGPRT)·ADA 결핍"],
    lecQuote: "11-17: dUMP→dTMP(메틸렌-THF), 레쉬-니한 증후군(매년 별도 필기), 알로푸리놀·5-FU·MTX 표적 강조",
    warn: "24-서1 Lesch-Nyhan: HGPRT 결핍→재활용 차단→PRPP 축적→de novo 퓨린 합성 폭증→요산 과잉!",
    story: [
      "DNA 원료인 디옥시리보뉴클레오타이드(dNTP)는 처음부터 따로 만들지 않고, 리보뉴클레오타이드(NDP)를 Ribonucleotide reductase(RNR)가 환원해 dNDP로 바꿉니다(전자 공급: thioredoxin / glutaredoxin ← GSH · NADPH). 티민(dTMP)을 만들려면 반드시 dUMP → dTMP 전환을 거쳐야 하며, Thymidylate synthase(TS)와 비타민 B9인 엽산 유래 N⁵,N¹⁰-methylene-THF가 필수입니다. 항암제 5-FU(FdUMP)는 TS를 기전 기반 불활성화하고, Methotrexate(MTX)와 항생제 Trimethoprim은 엽산을 재생하는 DHFR을 억제합니다.",
      "퓨린 뉴클레오타이드가 분해되면 AMP/GMP → hypoxanthine/guanine → xanthine을 거쳐 Xanthine oxidase가 최종 산물인 요산(uric acid)을 만듭니다. 요산이 관절에 쌓이면 통풍(gout)이 생기며, 통풍약 Allopurinol이 Xanthine oxidase를 억제해 요산 생성을 막습니다(반면 피리미딘 분해는 수용성 산물·NH₄⁺·요소로 처리되며 lactate는 무관).",
      "퓨린 대사 유전질환 2가지는 최빈출입니다. Adenosine deaminase(ADA) 결핍증은 dATP가 100배 쌓여 RNR을 마비시키므로 림프구가 죽어 중증 복합 면역부전(SCID, 골수이식 치료)을 일으킵니다. Lesch-Nyhan 증후군은 퓨린 재활용(salvage) 효소인 HGPRT가 결핍되어 PRPP가 남고 de novo 합성이 폭주하면서 요산 과잉과 심각한 신경장애·자해 증상이 나타납니다(참고: Adenine 재활용 효소는 APRT)."
    ],
    summary: [
      "dNTP·dTMP: RNR(NDP→dNDP, thioredoxin·NADPH) / dUMP → dTMP(Thymidylate synthase + 엽산 N⁵,N¹⁰-methylene-THF)",
      "퓨린 분해 & 통풍: Hypoxanthine → Xanthine → Uric acid (Xanthine oxidase; 통풍약 Allopurinol 억제) / 피리미딘 분해≠lactate",
      "2대 유전질환: Lesch-Nyhan(HGPRT 결핍→PRPP↑→de novo↑→요산↑) / ADA 결핍(dATP↑→RNR 억제→SCID·골수이식)",
      "항암·항생 표적: 5-FU(FdUMP)→Thymidylate synthase / Methotrexate·Trimethoprim→DHFR(엽산 재생 차단)"
    ]
  },

  // ② 미토콘드리아 · 이화·요소회로 (mito)
  {
    id: "18-2", ch: "18", area: "mito", name: "카르니틴 셔틀·β-산화·ATP", yrs: 2, lec: 1, wr: 1, x: 470, y: 140,
    big: "C14↑=카르니틴 셔틀(CAT1, Malonyl-CoA 억제), 1단계 FADH₂(ETF:Q) · 3단계 NADH(Complex I), C16=106 ATP",
    keys: ["CAT1(CPT1)=속도조절", "1단계 FADH₂(Q) vs 3단계 NADH(I)", "C16=106 · C18=120 · C20=134", "홀수=B12·Succinyl-CoA / 케톤체"],
    lecQuote: "10-27: 카르니틴 셔틀과 β-산화 4단계가 가장 중요! 약사국시 Complex I 기출·106 ATP 계산 직접 강조",
    warn: "24-30·25-45: 1단계(acyl-CoA DH)는 FADH₂→ETF→Ubiquinone, 3단계(β-hydroxyacyl-CoA DH)는 NADH→Complex I!",
    story: [
      "공복이나 운동 시 지방산을 태워 에너지를 뽑는 β-산화는 미토콘드리아 기질에서 일어납니다(지방산 합성과 구획 분리). 세포질에서 지방산은 acyl-CoA synthetase에 의해 ATP 2당량(ATP→AMP+PPi)을 써서 acyl-CoA로 활성화되는데, 탄소 14개 이상의 장쇄 지방산은 내막을 그냥 통과하지 못해 '카르니틴 셔틀'을 탑니다. 외막의 Carnitine acyltransferase 1(CAT1/CPT1)이 속도조절 관문이며, 지방산 합성 중간체인 Malonyl-CoA가 CAT1을 억제해 동시 가동을 막습니다.",
      "기질에 들어온 acyl-CoA는 4단계 반복(① acyl-CoA dehydrogenase: FADH₂ 생성→ETF→ETF:Q oxidoreductase→Ubiquinone ② enoyl-CoA hydratase: 물 첨가 ③ β-hydroxyacyl-CoA dehydrogenase: NADH 생성→Complex I ④ thiolase: Acetyl-CoA 2탄소 절단)으로 쪼개집니다. 미토콘드리아 β-산화에는 oxidase가 포함되지 않습니다(peroxisome은 oxidase→H₂O₂ 생성).",
      "ATP 계산은 공식 하나로 끝납니다: 탄소 2n개 포화지방산은 (n−1)회 β-산화로 FADH₂(n−1)×1.5 + NADH(n−1)×2.5 + Acetyl-CoA(n)×10 − 활성화(2) ATP를 만듭니다. 따라서 팔미트산(C16)=106, 스테아르산(C18)=120(CoA 유도체 자체라면 122), C20=134 ATP입니다. 불포화지방산은 isomerase·reductase(NADPH)가 추가되고, 홀수 지방산은 마지막 3탄소 propionyl-CoA가 비타민 B12 효소를 거쳐 TCA의 succinyl-CoA로 들어갑니다."
    ],
    summary: [
      "활성화·수송: Acyl-CoA synthetase(2 ATP 소모) → 장쇄(C14↑)는 Carnitine shuttle (CAT1/CPT1 = Malonyl-CoA에 의해 억제)",
      "β-산화 4단계: ① 탈수소(FADH₂→ETF→Q) → ② 수화(hydratase) → ③ 탈수소(NADH→Complex I) → ④ 절단(thiolase)",
      "완전 산화 ATP: C16(팔미트산)=106 / C18(스테아르산)=120 (stearoyl-CoA=122) / C20=134 [공식: 14n − 6, CoA 시작 시 14n − 4]",
      "특수 산화·케톤체: 다가불포화=isomerase+reductase(NADPH) / 홀수=propionyl-CoA→B12→succinyl-CoA / 기아·당뇨→케톤체(아세톤 호기 배출)"
    ]
  },
  {
    id: "19-1", ch: "19", area: "mito", name: "아미노기 전이·PLP·암모니아 운반", yrs: 2, lec: 1, wr: 1, x: 470, y: 270,
    big: "4대 아미노산(Glu·Gln·Ala·Asp), 모든 아미노전이=PLP(Vit B6), 근육=Ala / 말초=Gln 운반",
    keys: ["PLP(비타민 B6)=aminotransferase", "AST(Asp→OAA) vs ALT(Ala→Pyr)", "GDH→NH₄⁺ + α-KG", "근육=Glc-Ala / 말초=Glutamine"],
    lecQuote: "11-10: 핵심 4대 아미노산(Ala·Glu·Gln·Asp) 약어·역할, 근육 Glucose-Alanine 회로 강조",
    warn: "25-33 함정: AST는 Asp→OAA(Pyruvate X!), 말초→간 암모니아 운반은 Glutamine이 참!",
    story: [
      "아미노산을 에너지로 쓰려면 먼저 독성이 강한 아미노기(-NH₂)를 안전하게 떼어내 간으로 보내야 합니다. 이 과정에서 중심 역할을 하는 4대 아미노산이 Glutamate, Glutamine, Alanine, Aspartate입니다. 1단계인 아미노기 전이반응(transamination)에서는 모든 aminotransferase가 비타민 B6 활성형인 Pyridoxal phosphate(PLP)를 보결분자단으로 써서 α-아미노기를 α-ketoglutarate로 모아 Glutamate를 만듭니다(예: AST는 Asp→OAA, ALT는 Ala→Pyruvate).",
      "2단계인 산화적 탈아미노화에서는 간 미토콘드리아의 Glutamate dehydrogenase(GDH)가 Glutamate에서 유리 암모니아(NH₄⁺)를 떼어내고 α-ketoglutarate를 재생합니다(이 1+2단계 결합이 transdeamination).",
      "독성 암모니아가 혈액을 그냥 돌아다니면 안 되므로 조직마다 안전한 택배차를 씁니다. 일반 말초 조직(뇌 등)은 Glutamate에 암모니아를 하나 더 붙여 무독성 Glutamine으로 간에 보내고(glutamine synthetase → 간 glutaminase), 격렬하게 운동하는 골격근은 피루브산에 암모니아를 붙인 Alanine을 혈액으로 내보내 간에서 요소 배출 + 포도당 재생 후 근육으로 돌려보내는 '포도당-알라닌 회로(Glucose-Alanine cycle)'를 돌립니다(운동 후 혈중 Alanine 급증!)."
    ],
    summary: [
      "아미노기 전이: L-Amino acid + α-KG ⇌ α-keto acid + Glutamate / 보결분자단 = PLP(비타민 B6 활성형)",
      "간 효소 구분: AST(Asp ⇌ OAA) vs ALT(Ala ⇌ Pyruvate) / 산화적 탈아미노화: GDH(Glu → NH₄⁺ + α-KG)",
      "암모니아 수송: 말초 조직 → 간 = Glutamine / 골격근 → 간 = Alanine (Glucose-Alanine cycle, 격렬한 운동 후 혈중 Ala↑)",
      "질소 배설 형태: 포유류·인간 = ureotelic(요소) / 어류 = ammonotelic / 조류·파충류 = uricotelic(요산)"
    ]
  },
  {
    id: "19-2", ch: "19", area: "mito", name: "요소회로 5단계 · TCA 연계", yrs: 2, lec: 1, wr: 1, x: 470, y: 400,
    big: "2개년 최다 10문항! 간 진행, N 2개(Carbamoyl-P + Asp), Fumarate→Malate→TCA(Krebs bicycle)",
    keys: ["4중간체: Orn·Cit·ArgSuc·Arg", "N 기원: Carbamoyl-P(CPS I) + Asp", "Fumarate→Malate(미토 진입)", "N-acetylglutamate→CPS I 활성"],
    lecQuote: "11-10: 요소회로 5단계 \"중요하기 때문에 하나씩 다시 볼게요\", TCA 회로 연계 전반적 기억 강조",
    warn: "24-20·25-35: Glutamate·Citrate는 요소회로 직접 구성요소 아님! Fumarate는 내막 직접 통과 불가→Malate로 전환!",
    story: [
      "요소회로(Urea cycle)는 2개년 기출 최다(10문항)를 기록한 1순위 단원입니다. 인체에서 요소회로는 오직 '간'에서만 일어나며, 앞 2단계는 미토콘드리아, 뒤 3단계는 세포질의 두 구획을 넘나듭니다. 요소(NH₂-CO-NH₂)의 질소 원자 2개는 ① 미토콘드리아의 CPS I이 NH₄⁺로 만든 Carbamoyl phosphate와 ② 세포질에서 합류하는 Aspartate에서 각각 하나씩 옵니다.",
      "회로 4대 핵심 중간체는 'Ornithine → Citrulline(미토→세포질 이동) → Argininosuccinate → Arginine → Urea 방출 + Ornithine 재생' 순으로 돕니다. 여기서 첫 단계 효소 CPS I은 N-acetylglutamate(Arginine이 합성을 촉진)에 의해 알로스테릭 활성화됩니다.",
      "요소회로는 1바퀴당 4 ATP 당량이 드는 비싼 과정이지만, 세포질에서 Argininosuccinate가 쪼개질 때 나오는 Fumarate가 TCA 회로와 손을 잡으며 에너지를 보충합니다(Krebs bicycle). Fumarate는 미토콘드리아 내막을 직접 통과하지 못하므로 세포질에서 Malate로 바뀐 뒤 미토콘드리아로 들어가 OAA로 산화되면서 NADH(2.5 ATP)를 만들어 에너지 비용을 회수합니다."
    ],
    summary: [
      "장소·구획: 간(Liver) 전용 / 미토콘드리아(CPS I → Carbamoyl-P + Ornithine → Citrulline) + 세포질(→ Argininosuccinate → Arginine → Urea + Ornithine)",
      "요소 N 2개 기원: ① Carbamoyl phosphate (미토 NH₄⁺, CPS I) + ② Aspartate (세포질)",
      "TCA 연계(Krebs bicycle): Argininosuccinate → Arginine + Fumarate → (세포질서 Malate 전환 후 미토 진입) → NADH 생성으로 에너지 보충",
      "조절·오답: Arginine → N-acetylglutamate↑ → CPS I 활성화 / Glutamate·Citrate는 직접 구성요소 아님"
    ]
  },
  {
    id: "19-3", ch: "19", area: "mito", name: "탄소골격·일탄소·PKU·MSUD·Gly", yrs: 2, lec: 1, wr: 1, x: 470, y: 530,
    big: "일탄소 3종(Biotin·THF·SAM), 악성빈혈=B12, PKU(PAH·아스파탐금지)·MSUD(Val·Ile·Leu)·Gly→옥살산결석",
    keys: ["일탄소: Biotin·THF·SAM(메틸)", "B12 결핍=악성빈혈(메틸-THF 트랩)", "PKU(PAH·다이어트소다X)·알캅톤뇨증", "MSUD(Val·Ile·Leu)·Gly→옥살산"],
    lecQuote: "11-10: 글리신 분해 3경로, PKU(PAH·BBB 경쟁), 알캅톤뇨증, MSUD(BCAA 3종) 꼭 기억 강조",
    warn: "24-주9·25-38: SAM(S-adenosylmethionine)은 메틸기 전달 조효소! 순수 케톤생성 아미노산은 Leu·Lys 2개!",
    story: [
      "아미노기를 뗀 20개 아미노산의 탄소 골격은 6대 주요 대사산물(Pyruvate, Acetyl-CoA, α-KG, Succinyl-CoA, Fumarate, OAA)로 모입니다. 이때 Leucine과 Lysine 단 2개는 포도당을 전혀 못 만드는 순수 케톤생성 아미노산입니다. 탄소 1개를 옮기는 반응에는 3대 조효소가 쓰입니다: CO₂(가장 산화)는 Biotin, 중간 산화상태는 Tetrahydrofolate(THF), 그리고 DNA 메틸화 등 생체 메틸기(-CH₃) 전달은 S-adenosylmethionine(SAM)이 담당합니다. 비타민 B12가 부족하면 엽산이 메틸-THF에 갇혀 거대적아구성 빈혈이 생길 수 있습니다. 악성빈혈은 내인자 부족으로 B12 흡수가 저하되는 경우입니다.",
      "글리신(Gly)은 3가지 길로 분해됩니다: ① 세린→피루브산 전환 ② 글리신 절단효소(CO₂ + NH₄⁺ + 메틸렌-THF) ③ D-아미노산 산화효소로 glyoxylate → oxalate가 되는데, 이 옥살산이 과하면 신장에 Calcium oxalate 결석을 만듭니다.",
      "유전성 아미노산 대사질환 3대장을 꼭 구분하세요. 페닐케톤뇨증(PKU)은 Phenylalanine hydroxylase(PAH) 결핍으로 Phe→Tyr 전환이 막혀 페닐피루브산 등이 쌓이고 뇌 아미노산 수송(BBB)을 방해해 지적장애를 일으키므로 아스파탐(다이어트 소다)을 피해야 합니다. 알캅톤뇨증은 티로신 분해 효소인 homogentisate 1,2-dioxygenase 결핍(흑색 소변)이고, 단풍당뇨증(MSUD)은 말초에서 분해되는 분지사슬 아미노산(BCAA: Val, Ile, Leu)의 BCKDH 결핍으로 단풍시럽 냄새 소변이 나옵니다."
    ],
    summary: [
      "일탄소 3조효소: Biotin(CO₂) · THF(중간 산화상태) · SAM(S-adenosylmethionine, 생체 메틸기 전달) / B12 결핍 → 메틸-THF 트랩·거대적아구성 빈혈 / 악성빈혈 → 내인자 부족으로 B12 흡수 저하",
      "글리신 분해 3경로: ① 세린→피루브산 ② 글리신 절단효소(CO₂+NH₄⁺+메틸렌-THF) ③ D-아미노산 산화효소→글리옥실산→옥살산(Ca-oxalate 결석)",
      "PKU & 알캅톤뇨증: PKU = PAH 결핍(Phe→Tyr 차단, BBB 경쟁·지적장애, 아스파탐/다이어트 소다 금지) / 알캅톤뇨증 = homogentisate 1,2-dioxygenase 결핍",
      "MSUD(단풍당뇨증): 분지사슬 아미노산(Val, Ile, Leu) 분해 효소 BCKDH 결핍 / 순수 케톤생성 아미노산 = Leu, Lys"
    ]
  },
  {
    id: "19-4", ch: "19", area: "mito", name: "아미노산 유래 분자 · 헴 · 황달", yrs: 2, lec: 1, wr: 0, x: 470, y: 645,
    big: "NO←Arg, 헴(유로빌린/스터코빌린)←Gly, GSH=Glu+Cys+Gly, 세로토닌←Trp, GABA←Glu, 도파민←Tyr",
    keys: ["Arg→NO / Gly→헴(δ-ALA)", "GSH(Glu·Cys·Gly, γ-결합)", "Trp→세로토닌 / Glu→GABA / Tyr→도파민", "신생아 황달=UGT1A1(포합)"],
    lecQuote: "11-17: GABA(←Glu), 세로토닌(←Trp), 도파민(←Tyr), 헴 합성과 황달(광선치료), GSH·NO 짝짓기 강조",
    warn: "24-10·25-28·29·30·31: '답 없음' 선지로 가장 자주 엮이는 암기 파트! 전구체 1:1 매칭 완벽 암기 필수",
    story: [
      "아미노산은 단백질 재료뿐 아니라 신경전달물질과 생리활성 분자의 출발점입니다. 1:1 짝짓기를 묶어 외우세요: Arginine → 일산화질소(NO, 혈관확장·cGMP·비아그라 PDE5 억제), Glycine(+숙시닐-CoA→δ-ALA) → 헴(Heme), Tryptophan → 세로토닌(SSRI 표적) 및 NAD/NADP, Glutamate → 억제성 신경전달물질 GABA(PLP 필요, 벤조다이아제핀 표적), Tyrosine → 도파민·노르에피네프린·에피네프린(카테콜아민), Histidine → 히스타민(PLP), Cysteine → 타우린(담즙염 포합).",
      "대표적인 항산화 3펩타이드인 글루타티온(Glutathione, GSH)은 Glutamate + Cysteine + Glycine 3개 아미노산으로 만들어지며(Glu의 γ-카복실기로 특이 결합), 환원형(-SH)이 독성 과산화물을 제거하며 redox buffer 역할을 합니다(NADPH로 재생).",
      "적혈구 수명이 다해 헴(Gly 유래)이 분해되면 빌리베르딘(녹색) → 빌리루빈(노란색, 지용성)이 되고, 간에서 UGT1A1(bilirubin UDP-glucuronosyltransferase)이 글루쿠론산을 붙여 수용성으로 만든 뒤 담즙으로 배설합니다. 장내세균이 이를 대변 색소 스터코빌린과 소변 색소 유로빌린으로 바꿉니다. 신생아는 간 UGT1A1 활성이 미숙해 지용성 빌리루빈이 쌓이는 신생아 황달이 오며, 청색 광선치료로 수용성 이성질체로 바꿔 배출시킵니다."
    ],
    summary: [
      "1:1 전구체 매칭: Arg→NO / Gly→헴(δ-ALA) / Trp→세로토닌·NAD / Glu→GABA / Tyr→도파민·카테콜아민 / His→히스타민 / Cys→타우린",
      "글루타티온(GSH): Glu + Cys + Gly (Glu γ-카복실기 결합) → 세포 내 항산화·redox buffer",
      "헴 합성·분해: Gly + Succinyl-CoA → δ-ALA → Protoporphyrin + Fe²⁺(ferrochelatase) → Heme / 분해 시 CO 발생 → 빌리루빈 → 유로빌린(소변)·스터코빌린(대변)",
      "신생아 황달: 간 빌리루빈 포합 효소(UGT1A1) 미숙 → 지용성 빌리루빈 축적 → 광선치료로 수용성 전환"
    ]
  },

  // ③ 조직 통합 · 호르몬 · 약물 · 신호전달 (organ)
  {
    id: "22-1", ch: "22", area: "organ", name: "호르몬 분류 · 1학기 RTK/GPCR", yrs: 0, lec: 1, wr: 0, x: 810, y: 140,
    big: "수용성=표면수용체(GPCR·RTK·빠름) vs 지용성=핵수용체(스테로이드·T₄·전사조절), 전엽 vs 후엽 암기",
    keys: ["1학기 RTK·GPCR 1문항 출제 예고!", "수용성(표면) vs 지용성(핵수용체)", "후엽=옥시토신·ADH / 전엽=6종", "억제=소마토스타틴·도파민(PIH)"],
    lecQuote: "11-24: \"1학기 RTK·GPCR 개요에서 한 문제 내겠습니다\", 뇌하수체 전엽/후엽·갑상샘 T₄ 다 외우기 강조",
    warn: "22장은 족보 복원본에 없지만 11-24 강의에서 시험 범위 포함 확정 + 1문항 직접 출제 예고!",
    story: [
      "호르몬은 물에 녹는 정도에 따라 작용 방식이 완전히 갈립니다. 펩타이드·카테콜아민 같은 수용성 호르몬은 세포막을 통과하지 못하므로 세포표면 수용체(GPCR 또는 RTK)에 결합해 cAMP·IP₃/DAG·인산화 연쇄반응으로 빠르게 효소 활성을 바꿉니다. 반면 스테로이드 호르몬과 갑상샘 호르몬(T₄) 같은 지용성 호르몬은 막을 뚫고 들어가 세포 내 핵수용체(Nuclear receptor)에 결합해 유전자 전사를 직접 조절합니다(작용은 느리지만 지속적).",
      "교수님이 1학기 내용에서 1문제 출제를 예고하신 두 축은 다음과 같습니다. GPCR(7회 막관통)은 리간드가 붙으면 Gα가 GDP→GTP로 바뀌며 활성화되어 Adenylyl cyclase(→cAMP→PKA)나 PLC(→IP₃/DAG→Ca²⁺/PKC)를 켭니다. 반면 인슐린 수용체 같은 RTK(수용체 타이로신 인산화효소)는 리간드 결합 시 이량체화·자가인산화를 거쳐 IRS-1 → PI3K/PKB(AKT) 경로(대사 조절)와 Ras-Raf-MEK-ERK(MAPK) 경로(세포 성장)를 켭니다.",
      "내분비 사령탑인 뇌하수체는 전엽(ACTH, TSH, FSH, LH, GH, 프로락틴)과 후엽(시상하부 합성·후엽 저장 분비: 옥시토신=자궁수축/젖분출, 바소프레신 ADH=수분 재흡수)을 반드시 구분하고, 시상하부의 억제성 호르몬인 소마토스타틴(GH 억제)과 도파민(PIH, 프로락틴 억제), 그리고 갑상샘의 티록신(T₄) 분비 기관도 정확히 연결해 두세요."
    ],
    summary: [
      "호르몬 2대 분류: 수용성(인슐린·글루카곤·에피네프린 → 표면 수용체, 빠름) vs 지용성(스테로이드·T₄·레티노산 → 핵수용체, 전사 조절)",
      "1학기 GPCR vs RTK(1문항 예고): GPCR(7TM, Gα-GTP → AC/cAMP/PKA 또는 PLC/IP₃·DAG) vs RTK(이량체·자가인산화 → PI3K/AKT·MAPK)",
      "뇌하수체 구분: 전엽(ACTH, TSH, FSH, LH, GH, Prolactin) vs 후엽(Oxytocin, Vasopressin/ADH) / 억제성=Somatostatin, Dopamine(PIH)",
      "세포 간 신호: 직접 접촉(PD-1/PD-L1·키트루다), 분비 인자(내분비·주변분비·자가분비), 세포외 소포(EV에 단백질·RNA 등 탑재)"
    ]
  },
  {
    id: "22-2", ch: "22", area: "organ", name: "조직별 대사 · 코리 회로", yrs: 0, lec: 1, wr: 0, x: 810, y: 280,
    big: "간=Glucokinase(높은 Km·G6P 비억제), 뇌=포도당·기아 시 케톤체, 갈색지방=UCP1, 근육=코리 회로",
    keys: ["간 Glucokinase(높은 Km·G6P 비억제)", "근육↔간 Cori cycle(젖산→포도당)", "갈색지방 UCP1(열발생)", "뇌=포도당(기아 시 케톤체)"],
    lecQuote: "11-24: \"이게 코리 회로이다. 코리 회로 기억하세요\", 간 글루코키나아제·갈색지방 UCP1 설명",
    warn: "코리 회로(근육 젖산→간 포도당) vs 포도당-알라닌 회로(근육 알라닌→간 요소+포도당) 구분 필수!",
    story: [
      "우리 몸의 장기는 저마다 대사 임무가 다릅니다. '간'은 혈당 완충 공장으로, 다른 조직의 Hexokinase와 달리 Km이 높고 G6P에 의해 억제되지 않는 Glucokinase(Hexokinase IV)를 써서 식후 혈당이 높을 때만 포도당을 넉넉히 받아 글리코겐으로 저장합니다.",
      "'뇌'는 지방산을 직접 에너지로 쓰지 못하므로 평소 포도당만 쓰다가(성상세포는 지방산 일부 활용), 며칠 이상 굶는 기아 상태가 되면 간이 만든 케톤체를 대체 연료로 씁니다. '지방조직'은 TAG를 저장하는 백색지방과 미토콘드리아 내막의 짝풀림 단백질 UCP1(thermogenin)으로 ATP 대신 열을 내는 갈색지방으로 나뉩니다.",
      "'골격근'은 격렬히 움직일 때 저장 글리코겐을 혐기성 해당으로 빠르게 태워 젖산(lactate)을 만듭니다. 근육은 포도당 신생합성을 못 하므로 젖산을 혈액으로 간에 보내고, 간이 이를 다시 포도당으로 만들어 근육에 돌려주는 순환이 바로 '코리 회로(Cori cycle)'입니다."
    ],
    summary: [
      "간(Liver): Glucokinase(Hexokinase IV) — 높은 Km(고혈당 시 작동), G6P에 의해 비억제 → 혈당 완충·글리코겐·포도당신생·케톤체 공급",
      "뇌(Brain): 평소 포도당 의존(지방산 직접 이용 불가) → 장기 기아 시 케톤체 적응",
      "지방조직: 백색지방(TAG 저장) vs 갈색지방(UCP1/thermogenin으로 양성자 기울기를 열로 발산)",
      "근육 & 코리 회로: 격렬한 운동 → 근육 젖산 생성 → 혈액 → 간 포도당신생 → 근육 재공급 (Cori cycle)"
    ]
  },
  {
    id: "22-3", ch: "22", area: "organ", name: "인슐린 분비 · 당뇨 1/2형 · 글루카곤", yrs: 0, lec: 1, wr: 0, x: 810, y: 425,
    big: "β세포: GLUT2→ATP↑→KATP 폐쇄(설포닐유레아)→Ca²⁺→인슐린, 1형(자가면역·DKA) vs 2형(저항성)",
    keys: ["β세포 KATP 폐쇄→Ca²⁺→인슐린", "설포닐유레아(톨부타마이드)=KATP 차단", "1형(자가면역·DKA↑) vs 2형(90%·저항성)", "인슐린=GLUT4 이동"],
    lecQuote: "11-24: 당뇨병 1형·2형 구분, 설포닐유레아 기전, 글루카곤·에피네프린 예외 출제 가능 공지",
    warn: "11-24 강의에서 넘어간 글루카곤·에피네프린 슬라이드도 예외적으로 시험에 낼 수 있다고 직접 공지!",
    story: [
      "강의의 GLUT2 모델에서는 식후 혈당이 오르면 췌장 β세포로 포도당이 들어가 대사되면서 세포 내 ATP/ADP 비율이 높아집니다. 이 ATP가 세포막의 ATP-민감성 K⁺ 통로(KATP)를 닫으면 막이 탈분극되고, 전압의존성 Ca²⁺ 통로가 열려 Ca²⁺가 유입되면서 인슐린 소포가 방출됩니다. 당뇨약 설포닐유레아(톨부타마이드 등)는 바로 이 KATP 통로를 직접 막아 인슐린 분비를 촉진합니다. 분비된 인슐린은 근육과 지방세포에서 GLUT4 수송체를 세포막으로 올려 혈당을 흡수시킵니다.",
      "당뇨병은 원인부터 다릅니다. 제1형 당뇨병(약 5%)은 자가면역으로 췌장 β세포가 파괴되어 인슐린이 절대 부족해지므로 지방 분해와 케톤체 생성이 폭주해 당뇨병성 케톤산증(DKA) 위험이 매우 높습니다. 제2형 당뇨병(90% 이상)은 비만 등으로 인슐린 저항성이 생겨 분비가 있어도 표적 조직이 반응하지 않는 상태입니다.",
      "저혈당 시 글루카곤은 간의 글리코겐 분해와 포도당신생을 촉진합니다. 스트레스·운동 때 에피네프린은 간·근육의 글리코겐과 지방조직의 지방을 동원하고, 코르티솔(당질코르티코이드)은 장기 스트레스에서 근육 단백질 분해와 간 포도당신생을 자극합니다."
    ],
    summary: [
      "인슐린 분비: 혈당↑ → β세포 GLUT2 → ATP↑ → KATP 채널 폐쇄 → 탈분극 → Ca²⁺ 유입 → 인슐린 방출 (약물: 설포닐유레아/톨부타마이드)",
      "인슐린 작용: 근육·지방 GLUT4 세포막 이동, 글리코겐·지방산 합성 촉진 / 분해 억제",
      "1형 vs 2형 당뇨: 1형(자가면역 β세포 파괴, 인슐린 결핍, DKA 빈발) vs 2형(>90%, 비만·인슐린 저항성, 상대적 분비 저하)",
      "혈당 상승 호르몬: 글루카곤(간 글리코겐 분해·포도당신생) · 에피네프린(근육/간 급속 동원) · 코르티솔(단백질 분해·포도당신생)"
    ]
  },
  {
    id: "22-4", ch: "22", area: "organ", name: "아디포카인 · AMPK · PPAR 약물", yrs: 0, lec: 1, wr: 0, x: 810, y: 565,
    big: "렙틴(식욕↓)·아디포넥틴(AMPK↑·인슐린 감수성), AMPK=에너지 센서, PPARα=피브레이트 / PPARγ=피오글리타존",
    keys: ["아디포넥틴→AMPK↑(메트포르민)", "AMPK: 합성↓(ACC·HMG-CoA) · 이화↑", "PPAR+RXR 이형이량체(핵수용체)", "PPARα=피브레이트 / PPARγ=피오글리타존"],
    lecQuote: "11-24: PPAR은 RXR과 결합해 지방 유전자 전사를 바꾸며 고중성지방혈증에 쓰인다고 설명(\"지금 알아두세요\"). PPARγ·피오글리타존은 \"주요 약물은 사실 아니\"라고 언급",
    warn: "AMPK는 18장(ACC 억제)과 22장(에너지 항상성·아디포넥틴·메트포르민) 양쪽을 관통하는 핵심 출제 키워드!",
    story: [
      "지방조직은 단순 창고가 아니라 호르몬(아디포카인)을 분비하는 내분비 기관입니다. 렙틴(Leptin)은 체지방량에 비례해 분비되어 시상하부의 α-MSH를 활성화하고 식욕을 억제합니다. 아디포넥틴(Adiponectin)은 AdipoR1/R2 수용체를 통해 AMPK를 활성화함으로써 지방산 산화를 늘리고 인슐린 감수성을 높여 줍니다(당뇨병 1차 약제 메트포르민도 AMPK 활성화 경로와 연결됩니다).",
      "AMPK는 세포 내 AMP/ATP 비율 상승(에너지 고갈)을 감지하는 총괄 에너지 센서입니다. AMPK가 켜지면 에너지 쓰는 합성 경로(ACC 억제→지방산 합성↓, HMG-CoA 환원효소 억제→콜레스테롤 합성↓)는 즉시 끄고, 에너지 만드는 이화 경로(포도당 흡수 GLUT4↑, 지방산 β-산화↑)는 켭니다.",
      "식이지질이 유전자 발현을 조절할 때는 핵수용체 PPAR이 RXR과 이형이량체(heterodimer)를 이루어 작동합니다. 교수님이 \"지금 알아두세요\"라며 설명한 약물 짝입니다(피오글리타존은 \"주요 약물은 아니다\"라고 언급): 고중성지방혈증 약 피브레이트(fibrate)는 간·근육의 지방산 산화를 올리는 PPARα 작용제이고, 당뇨병 인슐린 감수성 개선제 피오글리타존(pioglitazone, TZD)은 지방세포 분화·인슐린 감수성을 올리는 PPARγ 작용제입니다."
    ],
    summary: [
      "아디포카인: 렙틴(시상하부 α-MSH↑·식욕 억제) / 아디포넥틴(골격근 AdipoR1–AMPK / 간 AdipoR2–PPAR, 인슐린 감수성↑)",
      "AMPK(에너지 센서): AMP↑ 감지 → 동화 억제(ACC↓·HMG-CoA reductase↓) + 이화 촉진(GLUT4↑·β-산화↑) / 메트포르민 연계",
      "PPAR 핵수용체: RXR과 이형이량체 형성해 지질·당 대사 유전자 전사 조절",
      "PPAR 필수 약물: PPARα 작용제 = 피브레이트(Fibrate, 지방산 산화↑·TG↓) / PPARγ 작용제 = 피오글리타존(Pioglitazone, 인슐린 감수성↑)"
    ]
  }
];

// 🖼️ 공식 강의 PDF에서 추출한 45장 핵심 슬라이드 (오프바이원 검증 완료)
window.BIOCHEM_NODE_FIGS = {
  "18-1": [
    { file: "img/18_1_p06.webp", cap: "18-1 6p · 지방산 분해 vs 합성 경로 비교" },
    { file: "img/18_1_p10.webp", cap: "18-1 10p · ACC & 비오틴 의존 카복실화 ★" },
    { file: "img/18_1_p12.webp", cap: "18-1 12p · FAS 4단계 반복 (축합→환원→탈수→환원)" },
    { file: "img/18_1_p21.webp", cap: "18-1 21p · 필수지방산 (Linoleate · α-Linolenate)" }
  ],
  "18-2": [
    { file: "img/18_1_p30.webp", cap: "18-1 30p · 카르니틴 셔틀 (CAT1/CPT1) ★" },
    { file: "img/18_1_p31.webp", cap: "18-1 31p · β-산화 1단계 (FADH₂ → ETF → Q)" },
    { file: "img/18_1_p33.webp", cap: "18-1 33p · β-산화 3단계 (NADH → Complex I) ★국시" },
    { file: "img/18_1_p42.webp", cap: "18-1 42p · 팔미트산(C16) 106 ATP 계산 ★" }
  ],
  "18-3": [
    { file: "img/18_1_p55.webp", cap: "18-1 55p · 콜레스테롤 합성 4단계 핵심 ★교수님 지정" },
    { file: "img/18_1_p58.webp", cap: "18-1 58p · LXR · SCAP-SREBP-INSIG 조절" },
    { file: "img/18_2_p18.webp", cap: "18-2 18p · LDL 수용체 매개 내포작용 (ApoB-100)" },
    { file: "img/18_2_p19.webp", cap: "18-2 19p · 가족성 고콜레스테롤혈증 (FH)" }
  ],
  "18-4": [
    { file: "img/18_2_p06.webp", cap: "18-2 6p · 인지질 대사산물 & PIP₂ 신호전달" }
  ],
  "19-1": [
    { file: "img/19_1_p08.webp", cap: "19-1 8p · 아미노산 이화 핵심 4대 아미노산" },
    { file: "img/19_1_p17.webp", cap: "19-1 17p · Aminotransferase & PLP (비타민 B6)" },
    { file: "img/19_1_p23.webp", cap: "19-1 23p · 말초→간 Glutamine 암모니아 운반" },
    { file: "img/19_1_p24.webp", cap: "19-1 24p · 근육→간 Glucose-Alanine 회로 ★" }
  ],
  "19-2": [
    { file: "img/19_1_p27.webp", cap: "19-1 27p · 요소회로(Urea cycle) 전체 개요 ★최빈출" },
    { file: "img/19_1_p28.webp", cap: "19-1 28p · CPS I (미토콘드리아 Carbamoyl-P)" },
    { file: "img/19_1_p34.webp", cap: "19-1 34p · 요소회로–TCA 연계 (Krebs bicycle) ★" }
  ],
  "19-3": [
    { file: "img/19_2_p06.webp", cap: "19-2 6p · 아미노산 이화 6대 주요 산물 총정리" },
    { file: "img/19_2_p08.webp", cap: "19-2 8p · 일탄소 전달 3조효소 (Biotin·THF·SAM)" },
    { file: "img/19_2_p12.webp", cap: "19-2 12p · Methionine · SAM 합성 & 비타민 B12" },
    { file: "img/19_2_p17.webp", cap: "19-2 17p · Glycine 분해 3경로 (옥살산 결석)" },
    { file: "img/19_2_p22.webp", cap: "19-2 22p · 페닐케톤뇨증 (PKU · PAH 결핍)" },
    { file: "img/19_2_p26.webp", cap: "19-2 26p · 알캅톤뇨증 (Homogentisate dioxygenase)" },
    { file: "img/19_2_p31.webp", cap: "19-2 31p · 단풍당뇨증 (MSUD · BCAA Val/Ile/Leu)" }
  ],
  "19-4": [
    { file: "img/19_2_p41.webp", cap: "19-2 41p · 헴의 분해 (빌리루빈 · 황달 · 유로빌린)" }
  ],
  "20-1": [
    { file: "img/20_p18.webp", cap: "20장 18p · 퓨린 de novo 합성 시작 (PRPP)" },
    { file: "img/20_p27.webp", cap: "20장 27p · IMP → AMP / GMP 분기 ★" },
    { file: "img/20_p31.webp", cap: "20장 31p · 피리미딘 신생합성 (CPS II · Asp · PRPP)" },
    { file: "img/20_p36.webp", cap: "20장 36p · 피리미딘 조절 (ATCase: CTP 억제 / ATP 촉진)" }
  ],
  "20-2": [
    { file: "img/20_p37.webp", cap: "20장 37p · Ribonucleotide reductase (NDP→dNDP)" },
    { file: "img/20_p40.webp", cap: "20장 40p · dUMP → dTMP (Thymidylate synthase · 엽산)" },
    { file: "img/20_p45.webp", cap: "20장 45p · 퓨린 분해 & Xanthine oxidase → 요산" },
    { file: "img/20_p51.webp", cap: "20장 51p · Lesch-Nyhan 증후군 (HGPRT 결핍) ★" },
    { file: "img/20_p55.webp", cap: "20장 55p · 항암제 표적 (5-FU · MTX · Trimethoprim)" }
  ],
  "22-1": [
    { file: "img/22_p02.webp", cap: "22장 2p · 호르몬 화학적 분류 (수용성 vs 지용성)" },
    { file: "img/22_p07.webp", cap: "22장 7p · 시상하부–뇌하수체–부신 축" }
  ],
  "22-2": [
    { file: "img/22_p11.webp", cap: "22장 11p · 간의 연료 대사 특이성 (Glucokinase)" },
    { file: "img/22_p13.webp", cap: "22장 13p · 근육 대사 & 코리 회로 (Cori cycle)" }
  ],
  "22-3": [
    { file: "img/22_p14.webp", cap: "22장 14p · 췌장 β세포 인슐린 분비 (KATP·설포닐유레아)" },
    { file: "img/22_p16.webp", cap: "22장 16p · 제1형 vs 제2형 당뇨병 비교" }
  ],
  "22-4": [
    { file: "img/22_p23.webp", cap: "22장 23p · 에너지 항상성 총괄 센서 AMPK" },
    { file: "img/22_p26.webp", cap: "22장 26p · PPAR 아형 & 약물 (피브레이트·피오글리타존)" }
  ]
};

// ⚡ 드릴 1: 장소 · 조절 스위치 · 수용체 빠른 짝짓기 (20문항)
window.BIOCHEM_SWITCH_DRILL = [
  { id: "sw-1", ch: "18", item: "지방산 생합성 (ACC · Fatty acid synthase)", options: ["세포질 (Cytosol)", "미토콘드리아 기질"], ans: 0, tip: "지방산 합성은 세포질(NADPH), β-산화는 미토콘드리아 기질(구획 분리)" },
  { id: "sw-2", ch: "18", item: "장쇄 지방산 β-산화 (Acyl-CoA → Acetyl-CoA)", options: ["세포질 (Cytosol)", "미토콘드리아 기질"], ans: 1, tip: "카르니틴 셔틀(CAT1)로 미토콘드리아 기질 진입 후 β-산화" },
  { id: "sw-3", ch: "18", item: "인슐린 · LXR 활성화 · Insig 분해(SREBP)", options: ["지질 합성 촉진 (ON)", "지질 합성 억제 (OFF)"], ans: 0, tip: "24-32·25-47 반복 출제: 인슐린, LXR, Insig 분해는 모두 지질 합성 촉진" },
  { id: "sw-4", ch: "18", item: "글루카곤 · 에피네프린 · AMPK 활성화", options: ["지질 합성 촉진 (ON)", "지질 합성 억제 (OFF)"], ans: 1, tip: "AMPK는 ACC를 인산화해 불활성화(지방산 합성 억제)" },
  { id: "sw-5", ch: "18", item: "Malonyl-CoA 증가가 카르니틴 셔틀(CAT1)에 미치는 영향", options: ["CAT1 활성화 (β-산화↑)", "CAT1 억제 (β-산화↓)"], ans: 1, tip: "지방산 합성 중(Malonyl-CoA↑)에는 CAT1을 막아 futile cycle 차단" },
  { id: "sw-6", ch: "18", item: "β-산화 1단계 (Acyl-CoA dehydrogenase, FADH₂)", options: ["Complex I으로 전자 전달", "ETF → ETF:Q → Ubiquinone(Q)"], ans: 1, tip: "1단계 FADH₂는 ETF 경유 Q로, 3단계 NADH가 Complex I으로 전달 (국시 기출)" },
  { id: "sw-7", ch: "18", item: "β-산화 3단계 (β-hydroxyacyl-CoA dehydrogenase, NADH)", options: ["Complex I으로 전자 전달", "ETF → ETF:Q → Ubiquinone(Q)"], ans: 0, tip: "3단계에서 생성된 NADH는 호흡사슬 Complex I으로 전자 전달" },
  { id: "sw-8", ch: "18", item: "LDL (ApoB-100, 주성분 콜레스테롤 에스터)", options: ["간 → 말초 조직 운반", "말초 조직 → 간 역수송"], ans: 0, tip: "VLDL → IDL → LDL은 간에서 말초로 콜레스테롤 배달" },
  { id: "sw-9", ch: "18", item: "HDL (가장 작고 밀도 높음)", options: ["간 → 말초 조직 운반", "말초 조직 → 간 역수송"], ans: 1, tip: "HDL은 말초의 과잉 콜레스테롤을 간으로 회수(역수송)" },
  { id: "sw-10", ch: "19", item: "Carbamoyl phosphate synthetase I (CPS I · 요소회로)", options: ["미토콘드리아 (NH₄⁺ 이용)", "세포질 (Glutamine 이용)"], ans: 0, tip: "CPS I = 미토콘드리아·요소회로·NH₄⁺ / CPS II = 세포질·피리미딘·Gln" },
  { id: "sw-11", ch: "20", item: "Carbamoyl phosphate synthetase II (CPS II · 피리미딘)", options: ["미토콘드리아 (NH₄⁺ 이용)", "세포질 (Glutamine 이용)"], ans: 1, tip: "25-21 함정 포인트: 피리미딘 합성은 세포질 CPS II 사용(CPS I 아님!)" },
  { id: "sw-12", ch: "19", item: "요소회로 3~5단계 (Argininosuccinate → Arginine → Urea)", options: ["미토콘드리아 기질", "세포질 (Cytosol)"], ans: 1, tip: "Citrulline이 미토콘드리아에서 세포질로 나온 뒤 3~5단계가 세포질에서 진행" },
  { id: "sw-13", ch: "19", item: "격렬한 운동 시 골격근 → 간 암모니아 운반체", options: ["Alanine (Glc-Ala cycle)", "Glutamine"], ans: 0, tip: "골격근은 Alanine(25-9 농구선수 기출), 일반 말초조직은 Glutamine" },
  { id: "sw-14", ch: "20", item: "피리미딘 합성 조절 효소 ATCase에 대한 CTP 작용", options: ["알로스테릭 촉진 (활성↑)", "알로스테릭 억제 (활성↓)"], ans: 1, tip: "최종 산물 CTP는 ATCase 억제, 퓨린 균형 신호 ATP는 ATCase 촉진" },
  { id: "sw-15", ch: "20", item: "PRPP가 고리 합성 '맨 처음'에 쓰이는 경로", options: ["퓨린 신생합성 (de novo)", "피리미딘 신생합성 (de novo)"], ans: 0, tip: "퓨린은 PRPP 위에 고리를 조립, 피리미딘은 고리(orotate) 완성 후 PRPP 결합" },
  { id: "sw-16", ch: "22", item: "스테로이드 호르몬 · 갑상샘 호르몬(T₄)", options: ["세포표면 수용체 (GPCR/RTK)", "세포 내 핵수용체 (전사조절)"], ans: 1, tip: "지용성 호르몬은 막을 통과해 핵수용체에 결합하여 유전자 발현 조절" },
  { id: "sw-17", ch: "22", item: "인슐린 수용체 (티로신 자가인산화 · IRS · PI3K/AKT)", options: ["GPCR (7회 막관통)", "RTK (수용체 타이로신 키나아제)"], ans: 1, tip: "11-24 강의 1문항 예고! 인슐린=RTK, 글루카곤·에피네프린=GPCR" },
  { id: "sw-18", ch: "22", item: "옥시토신 · 바소프레신(ADH) 분비 부위", options: ["뇌하수체 전엽", "뇌하수체 후엽"], ans: 1, tip: "시상하부 합성 → 뇌하수체 후엽 저장·분비 (전엽=ACTH·TSH·FSH·LH·GH·PRL)" },
  { id: "sw-19", ch: "22", item: "제1형 당뇨병 vs 제2형 당뇨병 중 DKA(케톤산증) 빈발", options: ["제1형 당뇨병 (자가면역·인슐린 결핍)", "제2형 당뇨병 (비만·인슐린 저항성)"], ans: 0, tip: "1형은 인슐린 절대 결핍으로 지방 분해·케톤체 폭주 → DKA 고위험" },
  { id: "sw-20", ch: "22", item: "간 Glucokinase (Hexokinase IV)의 Km 특성", options: ["낮은 Km · G6P에 의해 억제됨", "높은 Km · G6P에 의해 억제 안 됨"], ans: 1, tip: "간은 식후 고혈당일 때만 대량 포도당을 저장하도록 높은 Km·G6P 비억제" }
];

// 💊 드릴 2: 전구체 → 생체분자 · 질환 · 약물 표적 짝짓기 (20문항)
window.BIOCHEM_PAIR_DRILL = [
  { id: "pr-1", ch: "19", item: "일산화질소 (NO · 혈관확장)", options: ["Arginine", "Glycine", "Tryptophan", "Tyrosine"], ans: 0, tip: "Arginine → NO + Citrulline (24-10, 25-31 연속 출제)" },
  { id: "pr-2", ch: "19", item: "헴(Heme) · 유로빌린 · 스터코빌린 전구체 아미노산", options: ["Arginine", "Glycine", "Cysteine", "Glutamate"], ans: 1, tip: "Glycine + Succinyl-CoA → δ-ALA → Heme (24-10, 25-28 출제)" },
  { id: "pr-3", ch: "19", item: "세로토닌 (Serotonin) · NAD/NADP 전구체", options: ["Tyrosine", "Tryptophan", "Histidine", "Glutamate"], ans: 1, tip: "Tryptophan → Serotonin (우울증·SSRI 표적, 11-10·11-17 반복 강조)" },
  { id: "pr-4", ch: "19", item: "억제성 신경전달물질 GABA 전구체 (PLP 필요)", options: ["Glycine", "Glutamate", "Tyrosine", "Tryptophan"], ans: 1, tip: "Glutamate 탈탄산 → GABA (벤조다이아제핀 표적, 11-17 강조)" },
  { id: "pr-5", ch: "19", item: "도파민 · 노르에피네프린 · 에피네프린 (카테콜아민)", options: ["Tryptophan", "Tyrosine", "Histidine", "Arginine"], ans: 1, tip: "Tyrosine → DOPA → Dopamine → NE → Epi (파킨슨·조현병)" },
  { id: "pr-6", ch: "19", item: "타우린(Taurine) 전구체 아미노산", options: ["Cysteine", "Glycine", "Serine", "Methionine"], ans: 0, tip: "Cysteine → Taurine (담즙염 포합, 24-10 출제)" },
  { id: "pr-7", ch: "19", item: "글루타티온(GSH) 구성 3개 아미노산", options: ["Glu · Cys · Gly", "Glu · Ala · Asp", "Gln · Cys · Ser", "Asp · Cys · Gly"], ans: 0, tip: "Glutamate(γ-카복실기 결합) + Cysteine + Glycine (24-주1, 25-30)" },
  { id: "pr-8", ch: "19", item: "신장 Calcium oxalate 결석 형성 관련 아미노산", options: ["Glycine", "Tryptophan", "Methionine", "Proline"], ans: 0, tip: "Glycine → glyoxylate → oxalate → Ca-oxalate 결석 (24-26, 25-40)" },
  { id: "pr-9", ch: "19", item: "페닐케톤뇨증 (PKU) 결핍 효소 & 금지 식품", options: ["PAH 결핍 · 아스파탐(다이어트 소다)", "BCKDH 결핍 · 단풍시럽", "Homogentisate dioxygenase 결핍", "UGT1A1 결핍"], ans: 0, tip: "Phe→Tyr 전환 효소 PAH 결핍 → 아스파탐(Phe 함유) 금지 (24-서2, 25-11·39)" },
  { id: "pr-10", ch: "19", item: "단풍당뇨증 (MSUD) 축적 아미노산", options: ["Val · Ile · Leu (BCAA)", "Phe · Tyr · Trp", "Arg · Lys · His", "Gly · Ala · Ser"], ans: 0, tip: "분지사슬 아미노산 Val, Ile, Leu의 BCKDH 결핍 (24-23, 25-39)" },
  { id: "pr-11", ch: "19", item: "알캅톤뇨증 (흑색 소변) 결핍 효소", options: ["Phenylalanine hydroxylase", "Homogentisate 1,2-dioxygenase", "BCKDH", "HGPRT"], ans: 1, tip: "11-10 강의에서 PKU와 함께 2대 질환으로 직접 강조!" },
  { id: "pr-12", ch: "19", item: "신생아 황달 원인 미숙 효소", options: ["Ferrochelatase", "Bilirubin UDP-glucuronosyltransferase (UGT1A1)", "Xanthine oxidase", "Arginase"], ans: 1, tip: "간 빌리루빈 포합 효소 UGT1A1 미숙 → 광선치료 (25-29)" },
  { id: "pr-13", ch: "20", item: "Lesch-Nyhan 증후군 결핍 효소", options: ["APRT", "HGPRT", "Adenosine deaminase (ADA)", "Xanthine oxidase"], ans: 1, tip: "HGPRT 결핍 → 퓨린 재활용 차단 → PRPP↑ → 요산 과잉·신경장애 (24-서1)" },
  { id: "pr-14", ch: "20", item: "dATP 100배 축적 → RNR 마비 → 중증 면역부전(SCID)", options: ["HGPRT 결핍", "Adenosine deaminase (ADA) 결핍", "Xanthine oxidase 결핍", "CPS I 결핍"], ans: 1, tip: "ADA 결핍증은 골수이식 등으로 치료 (24-주4, Clicker Q40)" },
  { id: "pr-15", ch: "18", item: "스타틴 (Statin · 고지혈증약) 표적 효소", options: ["Acetyl-CoA carboxylase (ACC)", "HMG-CoA reductase", "CAT1 (CPT1)", "COX"], ans: 1, tip: "콜레스테롤 합성 속도결정효소 HMG-CoA reductase 경쟁적 억제" },
  { id: "pr-16", ch: "20", item: "통풍약 알로푸리놀 (Allopurinol) 표적 효소", options: ["HGPRT", "Xanthine oxidase", "Thymidylate synthase", "DHFR"], ans: 1, tip: "Xanthine oxidase 억제 → 요산 생성 차단 (11-17 강조)" },
  { id: "pr-17", ch: "20", item: "항암제 5-Fluorouracil (5-FU → FdUMP) 표적", options: ["Thymidylate synthase (TS)", "Dihydrofolate reductase (DHFR)", "Ribonucleotide reductase", "ATCase"], ans: 0, tip: "5-FU는 FdUMP로 전환되어 Thymidylate synthase를 기전 기반 불활성화" },
  { id: "pr-18", ch: "20", item: "항암제 Methotrexate (MTX) · 항생제 Trimethoprim 표적", options: ["Thymidylate synthase", "Dihydrofolate reductase (DHFR)", "Xanthine oxidase", "PRPP amidotransferase"], ans: 1, tip: "엽산 유사체로 DHFR을 경쟁적 억제해 THF 재생 차단" },
  { id: "pr-19", ch: "22", item: "고중성지방약 피브레이트 (Fibrate) 표적 수용체", options: ["PPARα", "PPARγ", "LXR", "KATP 채널"], ans: 0, tip: "11-24 강의 설명: 피브레이트 = PPARα(고중성지방혈증) / 피오글리타존 = PPARγ(주요 약물은 아니라고 언급)" },
  { id: "pr-20", ch: "22", item: "당뇨병 약 피오글리타존 (Pioglitazone) 표적 수용체", options: ["PPARα", "PPARγ", "KATP 채널", "AdipoR1"], ans: 1, tip: "PPARγ 활성화 → 지방세포 분화·인슐린 감수성 개선 (설포닐유레아=KATP)" }
];

// 🧮 드릴 3A: β-산화 ATP 계산 연습 (4종)
window.BIOCHEM_ATP_DRILLS = [
  { id: "atp-1", name: "미리스트산 (Myristate, C14:0)", carbons: 14, rounds: 6, acetyl: 7, fadh2: 6, nadh: 6, act: -2, net: 92, coaNet: 94, note: "6×(1.5+2.5) + 7×10 − 2 = 24 + 70 − 2 = 92 ATP" },
  { id: "atp-2", name: "팔미트산 (Palmitate, C16:0) ★강의 강조", carbons: 16, rounds: 7, acetyl: 8, fadh2: 7, nadh: 7, act: -2, net: 106, coaNet: 108, note: "7×(1.5+2.5) + 8×10 − 2 = 28 + 80 − 2 = 106 ATP (Palmitoyl-CoA 시작은 108)" },
  { id: "atp-3", name: "스테아르산 (Stearate, C18:0) ★24기출·Clicker", carbons: 18, rounds: 8, acetyl: 9, fadh2: 8, nadh: 8, act: -2, net: 120, coaNet: 122, note: "8×(1.5+2.5) + 9×10 − 2 = 32 + 90 − 2 = 120 ATP (Stearoyl-CoA 시작은 122!)" },
  { id: "atp-4", name: "아라키드산 (Arachidate, C20:0) ★24기출", carbons: 20, rounds: 9, acetyl: 10, fadh2: 9, nadh: 9, act: -2, net: 134, coaNet: 136, note: "9×(1.5+2.5) + 10×10 − 2 = 36 + 100 − 2 = 134 ATP (공식: 14n − 6, n=C/2)" }
];

// ⚡ 드릴 3B: 탭 순서 배열 드릴 (6종)
window.BIOCHEM_ORDER_DRILLS = [
  {
    id: "ord-1", ch: "18", title: "지방산 생합성(FAS) 4단계 순서 (24-27·25-41 연속 기출)",
    hint: "Malonyl-CoA를 붙인 뒤 카보닐을 완전히 포화시킬 때까지 4단계",
    items: ["축합 (Condensation)", "환원 (Reduction · NADPH)", "탈수 (Dehydration · H₂O 제거)", "환원 (Reduction · NADPH)"]
  },
  {
    id: "ord-2", ch: "18", title: "지방산 β-산화 4단계 순서 (24-30·25-45 기출)",
    hint: "FADH₂ 생성 → 물 첨가 → NADH 생성 → Acetyl-CoA 절단",
    items: ["① Acyl-CoA dehydrogenase (FADH₂→Q)", "② Enoyl-CoA hydratase (수화)", "③ β-hydroxyacyl-CoA dehydrogenase (NADH→Complex I)", "④ Thiolase (Acetyl-CoA 절단)"]
  },
  {
    id: "ord-3", ch: "18", title: "콜레스테롤 생합성 핵심 4단계 (10-27 55쪽 지정)",
    hint: "Acetyl-CoA에서 출발해 HMG-CoA 환원효소 산물을 거쳐 고리화",
    items: ["Acetyl-CoA (3분자 축합)", "Mevalonate (HMG-CoA reductase 산물)", "활성 Isoprene 단위 (IPP/DPP)", "Squalene (C30 선형)", "Cholesterol (C27 고리)"]
  },
  {
    id: "ord-4", ch: "19", title: "요소회로(Urea cycle) 5단계 중간체 순서 (2개년 10문항)",
    hint: "미토콘드리아에서 시작해 세포질로 나갔다가 Ornithine으로 복귀",
    items: ["Carbamoyl phosphate (미토 · CPS I)", "Citrulline (Ornithine과 결합 → 세포질 이동)", "Argininosuccinate (Asp 결합)", "Arginine (+ Fumarate 방출)", "Urea 방출 + Ornithine 재생"]
  },
  {
    id: "ord-5", ch: "18", title: "지단백질 크기 큰 순 → 밀도 높은 순 (11-3 강조)",
    hint: "지질(TAG)이 많을수록 크고 가볍고, 단백질이 많을수록 작고 무거움",
    items: ["Chylomicron (최대 · 식이 TAG)", "VLDL (간 TAG)", "IDL (중간)", "LDL (콜레스테롤 에스터 · 간→말초)", "HDL (최소·최고밀도 · 말초→간)"]
  },
  {
    id: "ord-6", ch: "19", title: "헴(Heme) 분해 및 배설 경로 (25-28·29 기출)",
    hint: "헴 개환 → 녹색 → 노란색(지용성) → 간 포합 → 대변/소변 색소",
    items: ["Heme (Gly 유래 · CO 방출)", "Biliverdin (녹색)", "Bilirubin (노란색 · 지용성)", "Bilirubin diglucuronide (간 UGT1A1 포합)", "Stercobilin(대변) · Urobilin(소변)"]
  }
];

// 🧩 드릴 4: 묶음 비교 암기표 8종 (🙈 가리고 떠올리기)
window.BIOCHEM_COMPARE_GROUPS = [
  {
    id: "cmp-1", ch: "18", title: "지방산 생합성 vs β-산화 완벽 대비",
    headers: ["구분", "지방산 생합성 (합성)", "β-산화 (분해)"],
    rows: [
      ["세포 내 장소", "세포질 (Cytosol)", "미토콘드리아 기질 (Matrix)"],
      ["운반체 / 셔틀", "시트르산 셔틀 (ACP에 결합)", "카르니틴 셔틀 CAT1 (CoA에 결합)"],
      ["속도결정 효소", "Acetyl-CoA carboxylase (ACC)", "Carnitine acyltransferase 1 (CAT1)"],
      ["조효소", "NADPH 소모 (PPP 유래)", "FADH₂(1단계) + NADH(3단계) 생성"],
      ["4단계 순서", "축합 → 환원 → 탈수 → 환원", "산화(FADH₂) → 수화 → 산화(NADH) → 절단"],
      ["호르몬·AMPK", "인슐린·LXR↑ / 글루카곤·AMPK↓", "글루카곤·에피네프린↑ / Malonyl-CoA↓"]
    ]
  },
  {
    id: "cmp-2", ch: "18", title: "지단백질(Lipoprotein) 5종 비교",
    headers: ["지단백질", "크기·밀도", "주성분", "수송 방향·특징"],
    rows: [
      ["Chylomicron", "최대 · 최저밀도", "식이 TAG", "소장 → 림프 → 말초 (ApoC-II→LPL 활성)"],
      ["VLDL", "큼 · 매우 낮음", "간 합성 TAG", "간 → 말초 조직 (TAG 방출 후 IDL→LDL)"],
      ["IDL", "중대 · 중간밀도", "TAG·콜레스테롤 에스터", "VLDL 잔여물 → 간 회수 또는 LDL 전환"],
      ["LDL", "중간 · 낮음", "콜레스테롤 에스터", "간 → 말초 (ApoB-100 · LDL 수용체 결함=FH)"],
      ["HDL", "최소 · 최고밀도", "단백질·인지질↑", "말초 → 간 역수송 (ApoA-I · 항동맥경화)"]
    ]
  },
  {
    id: "cmp-3", ch: "20", title: "퓨린 vs 피리미딘 신생합성 (De novo)",
    headers: ["구분", "퓨린 (A, G)", "피리미딘 (C, U, T)"],
    rows: [
      ["PRPP 투입 시점", "맨 처음 (PRPP 위에 고리 조립)", "나중 (Orotate 고리 완성 후 결합)"],
      ["Carbamoyl-P 효소", "사용 안 함", "CPS II (세포질 · Gln 이용, CPS I X)"],
      ["최초 완성 중간체", "IMP (Inosinate) → AMP / XMP·GMP", "OMP → UMP → UTP → CTP"],
      ["대표 조절 효소", "PRPP amidotransferase (IMP/AMP/GMP↓)", "ATCase (CTP 억제 / ATP 촉진)"]
    ]
  },
  {
    id: "cmp-4", ch: "19", title: "요소회로 CPS I vs 피리미딘 CPS II",
    headers: ["구분", "CPS I (요소회로)", "CPS II (피리미딘 합성)"],
    rows: [
      ["세포 내 위치", "미토콘드리아 기질", "세포질 (Cytosol)"],
      ["질소 공여체", "유리 암모니아 (NH₄⁺)", "Glutamine (Gln)"],
      ["알로스테릭 활성제", "N-acetylglutamate (필수)", "PRPP (UTP에 의해 억제)"]
    ]
  },
  {
    id: "cmp-5", ch: "19", title: "일탄소 전달 3대 조효소 (24-24 · 24-주9 · 25-38)",
    headers: ["조효소", "전달 형태 (산화상태)", "핵심 연계 비타민·특징"],
    rows: [
      ["Biotin", "CO₂ (가장 산화된 형태)", "ACC, Pyruvate carboxylase 등 카복실화"],
      ["THF (Tetrahydrofolate)", "중간 산화상태 (메틸렌·포르밀 등)", "엽산(B9), dUMP→dTMP(메틸렌-THF), 퓨린 C2·C8"],
      ["SAM (S-adenosylmethionine)", "메틸기 (-CH₃, 가장 환원)", "DNA·단백질 생체 메틸화 전담 (B12로 Met 재생)"]
    ]
  },
  {
    id: "cmp-6", ch: "19", title: "아미노산 유래 특수 생체분자 총정리",
    headers: ["출발 아미노산", "생성 물질", "임상·약물 키워드"],
    rows: [
      ["Arginine", "일산화질소 (NO) + Citrulline", "혈관확장 · cGMP · 실데나필(PDE5 억제)"],
      ["Glycine", "헴(Heme, δ-ALA) · 옥살산", "유로빌린/스터코빌린 · Ca-oxalate 신장결석"],
      ["Tryptophan", "세로토닌 · NAD/NADP", "우울증 · SSRI 표적"],
      ["Glutamate", "GABA (PLP 필요)", "억제성 신경전달물질 · 벤조다이아제핀"],
      ["Tyrosine", "도파민 · NE · Epi (카테콜아민)", "파킨슨병 · 조현병"],
      ["Glu + Cys + Gly", "글루타티온 (GSH)", "γ-카복실기 결합 · 항산화 redox buffer"],
      ["Cysteine / Histidine", "타우린(Cys) / 히스타민(His, PLP)", "담즙염 포합(타우린) · 알레르기(히스타민)"]
    ]
  },
  {
    id: "cmp-7", ch: "20", title: "뉴클레오타이드·지질 핵심 약물 표적",
    headers: ["약물", "표적 효소 / 수용체", "적응증 · 기전"],
    rows: [
      ["Statin (스타틴)", "HMG-CoA reductase", "고지혈증 · 콜레스테롤 합성 차단"],
      ["Allopurinol", "Xanthine oxidase", "통풍 · 요산 생성 억제"],
      ["5-FU (FdUMP)", "Thymidylate synthase (TS)", "항암제 · dUMP→dTMP 기전 기반 불활성화"],
      ["Methotrexate / Trimethoprim", "DHFR (엽산 재생)", "항암제(MTX) · 항생제(TMP)"],
      ["Fibrate (피브레이트)", "PPARα (핵수용체)", "고중성지방혈증 · 지방산 산화↑"],
      ["Pioglitazone (피오글리타존)", "PPARγ (핵수용체)", "제2형 당뇨 · 인슐린 감수성↑"],
      ["Sulfonylurea (톨부타마이드)", "췌장 β세포 KATP 채널", "제2형 당뇨 · KATP 폐쇄 → 인슐린 분비↑"]
    ]
  },
  {
    id: "cmp-8", ch: "22", title: "제1형 vs 제2형 당뇨병 & 신호전달(RTK vs GPCR)",
    headers: ["구분", "항목 A", "항목 B"],
    rows: [
      ["당뇨병 분류", "제1형 (~5%, 자가면역 β세포 파괴)", "제2형 (>90%, 비만·인슐린 저항성)"],
      ["당뇨 특징", "인슐린 절대 결핍 · DKA(케톤산증) 빈발", "초기 고인슐린혈증 → 점차 분비 저하"],
      ["신호전달 수용체", "GPCR (7TM · Gα-GTP → cAMP/PKA, PLC)", "RTK (이량체·자가인산화 → PI3K/AKT, MAPK)"],
      ["대표 호르몬", "글루카곤 · 에피네프린 (GPCR)", "인슐린 · 성장인자 (RTK)"]
    ]
  }
];
