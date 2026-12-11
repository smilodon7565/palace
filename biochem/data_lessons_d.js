// 약품생화학2 — 레슨 보강판 (강의 자막 10-27~11-24 · Clicker 80문항 · 족보 대조 후 빠진 개념을 추가)
// data_lessons_a/b/c.js 뒤에 로드. 기존 단락·문항 ID는 그대로 두고, 새 단락은 뒤에 붙이고(단락 4~7), 얕은 단락에는 문항만 추가한다.
// 출처: Clicker 해설, 강의 자막 발언, 앱의 족보 해설. '일반 생화학 지식' 표시가 있는 부분은 강의 슬라이드 원문 대조 전. AI 작성.
(function () {
  const L = window.BIOCHEM_LESSONS = window.BIOCHEM_LESSONS || {};
  const add = (nid, paras) => { L[nid] = (L[nid] || []).concat(paras); };
  const addCq = (nid, pIdx, cqs) => { L[nid][pIdx].cq = L[nid][pIdx].cq.concat(cqs); };

  // ───────── 18-1 지방산 합성 ─────────
  add("18-1", [
    { t: "④ 지질의 역할과 NADPH의 두 얼굴", hook: "지질은 단순한 기름이 아니라 에너지 예비·신호·막의 재료이고, 합성의 환원력 NADPH는 방어에도 쓰입니다.",
      steps: ["지질의 큰 역할: 포도당을 쓸 수 없을 때의 에너지원, 그리고 생리활성 분자(신호전달).", "지방산 합성에 필요한 NADPH는 오탄당 인산 경로(PPP)에서 만든다.", "NADPH는 합성만 돕는 것이 아니라 산화된 글루타티온(GSSG)을 GSH로 되돌려 산화 스트레스를 막는다.", "그래서 NADPH는 '합성의 환원력 + 세포 방어의 재충전'이라는 두 얼굴을 가진다."],
      terms: [["GSH / GSSG", "환원형 / 산화형 글루타티온. NADPH로 GSSG를 다시 GSH로 되돌린다"], ["Redox stress", "산화환원 균형이 깨져 생기는 세포 스트레스"], ["PPP", "NADPH와 리보스-5-인산을 만드는 경로"], ["생리활성 분자", "신호전달에 쓰이는 지질(아이코사노이드, 스테로이드 등)"]],
      cq: [["mc", "NADPH가 하는 일로 맞는 것은?", ["지방산 합성의 환원 단계 + GSSG → GSH 재생", "β-산화에서 전자를 Complex I에 전달", "Acetyl-CoA를 Malonyl-CoA로 전환", "요소회로의 CPS I 활성화"], "10-27 강의: NADPH는 산화환원, GSH 재생에 중요"],
            ["ox", "지방산 합성에 필요한 NADPH는 주로 PPP에서 공급된다.", true, "합성 14 NADPH의 주 공급원"],
            ["mc", "다음 중 지질의 역할로 강의에서 강조한 것은?", ["포도당을 못 쓸 때의 에너지원과 신호전달", "유전정보 저장", "단백질 소화", "산소 운반"], "에너지 예비 + 신호분자"]] }
  ]);

  // ───────── 18-2 β-산화 (+ 17장 Clicker 범위) ─────────
  addCq("18-2", 1, [
    ["mc", "Palmitoyl-CoA(C16)가 8개의 Acetyl-CoA로 전환되는 전체 반응에서 함께 생성되는 것은?", ["7 NADH + 7 FADH₂", "8 NADH + 8 FADH₂", "8 NADH + 7 FADH₂", "14 NADH"], "7번 β-산화 × (FADH₂ 1 + NADH 1). CK 17-16"],
    ["mc", "Acyl-CoA에서 호흡사슬로 전자를 전달하는 올바른 순서는?", ["FADH₂ → ETF → ETF:Q oxidoreductase → Ubiquinone", "NADH → ETF → Complex II → Ubiquinone", "FADH₂ → Complex I → ETF → Ubiquinone", "ETF → FADH₂ → Ubiquinone → ETF:Q oxidoreductase"], "CK 17-14·24-30"]]);
  addCq("18-2", 2, [
    ["mc", "Stearoyl-CoA(CoA가 이미 붙은 C18)의 완전 산화로 얻는 ATP는?", ["122", "120", "106", "134"], "이미 활성화된 상태라 −2를 하지 않는다: 14n − 4. 유리 스테아르산은 120. CK 17-18"]]);
  add("18-2", [
    { t: "④ 지방을 꺼내 쓰기: 지방 동원과 글리세롤", hook: "저혈당 신호가 오면 지방세포가 TAG를 풀어 근육·간에 연료를 보냅니다.",
      steps: ["지방산의 공급원: 식이 지방, 지방세포에 저장된 TAG, 간에서 과잉 탄수화물을 지방으로 전환한 것. (과잉 아미노산 → 지방은 주된 경로가 아니다.)", "공복에는 인슐린이 줄고 카테콜아민 신호가 저장 TAG의 분해를 촉진한다.", "Perilipin은 지질 방울(lipid droplet)을 감싸는 피복 단백질이며, PKA가 인산화하면 리파아제가 접근할 수 있게 열린다.", "TAG가 분해되어 지방산은 근육·간으로 가서 산화되고, 글리세롤은 간에서 3단계 만에 Glyceraldehyde 3-phosphate가 되어 해당·포도당신생에 합류한다."],
      terms: [["Perilipin", "지질 방울의 피복 단백질. 인산화되면 TAG 분해 효소가 접근 가능"], ["호르몬 민감성 리파아제", "PKA 신호의 영향을 받으며 지방 방울의 다이아실글리세롤을 주로 분해하는 효소"], ["Lipid droplet", "TAG를 저장하는 세포 내 지질 방울"], ["Glyceraldehyde 3-phosphate", "글리세롤이 G3P → DHAP를 거쳐 도달하는 해당·포도당신생 합류 지점"]],
      cq: [["mc", "Clicker 17-5에서 혈당 저하 시 지방산 동원과 함께 제시한 호르몬은?", ["글루카곤", "인슐린", "렙틴", "아디포넥틴"], "CK 17-5 정답은 글루카곤. 사람의 지방조직에서 저장 TAG의 분해를 설명할 때는 낮은 인슐린과 카테콜아민–PKA 신호를 먼저 연결한다."],
            ["mc", "Perilipin은 무엇인가?", ["지질 방울을 감싸는 피복 단백질", "지방산을 미토콘드리아로 운반하는 효소", "ACC의 조절 인산화효소", "콜레스테롤 수송체"], "CK 17-4"],
            ["mc", "글리세롤이 3단계 만에 되는, 해당과정과 이어지는 물질은?", ["Glyceraldehyde 3-phosphate", "Pyruvate", "Oxaloacetate", "Acetyl-CoA"], "글리세롤 → G3P → DHAP → GAP. CK 17-6"],
            ["mc", "척추동물의 주된 지방산 연료 공급원이 아닌 것은?", ["과잉 식이 아미노산이 간에서 지방으로 전환", "식이 지방", "지방세포에 저장된 TAG", "간에서 과잉 탄수화물이 지방으로 전환"], "CK 17-1"]] },
    { t: "⑤ 왜 미토콘드리아 기질인가, 그리고 β-산화의 조절", hook: "합성은 세포질, 분해는 미토콘드리아 — 구획이 갈려야 헛수고가 없습니다.",
      steps: ["β-산화가 미토콘드리아 기질에서 일어나는 이유: 합성과 구획이 분리되어 조절이 맞물리고, 산화 효소가 거기 있으며, 생성된 Acetyl-CoA·NADH·FADH₂가 바로 TCA·호흡사슬로 이어진다.", "활성화 단계는 acyl-CoA synthetase의 아데닐화(ATP → AMP + PPi)와 pyrophosphatase의 PPi 분해, 즉 2 ATP 당량이다.", "조절은 두 층: 전사 조절(PPAR 등)과 CAT1을 통한 미토콘드리아 진입 조절.", "β-산화가 늘면 가장 직접 영향받는 경로는 TCA 회로(Acetyl-CoA·NADH·FADH₂ 공급)."],
      terms: [["Adenylylation", "ATP에서 AMP를 붙이는 활성화 방식(PPi 방출). 지방산 + CoA 연결에 쓰임"], ["Pyrophosphatase", "PPi를 두 개의 인산으로 쪼개 반응을 끝까지 밀어 주는 효소"], ["Mitochondrial matrix", "미토콘드리아 내막 안쪽 공간. β-산화·TCA 장소"], ["PPAR", "지질 대사 유전자를 켜는 핵수용체(전사 조절)"]],
      cq: [["mc", "β-산화가 일어나는 곳은?", ["미토콘드리아 기질", "세포질", "소포체", "핵"], "합성은 세포질. CK 17-7"],
            ["mc", "지방산에 CoA를 붙이는 데 충분한 에너지를 주는 기전은?", ["아데닐화(adenylylation) + PPi 가수분해", "단순 인산화", "탈수소", "카르복실화"], "ATP → AMP + PPi, 총 2 ATP 당량. CK 17-9"],
            ["ox", "β-산화는 전사 조절과 미토콘드리아로의 지방산 수송 조절 모두에 의해 조절된다.", true, "CK 17-11"],
            ["mc", "β-산화가 늘 때 가장 직접 영향을 받는 대사 경로는?", ["시트르산 회로(TCA)", "요소회로", "오탄당 인산 경로", "콜레스테롤 합성"], "Acetyl-CoA·NADH·FADH₂ 공급. CK 17-13"]] },
    { t: "⑥ 케톤체: 기아와 당뇨가 닮은 이유", hook: "굶을 때와 치료 안 한 당뇨에서 몸은 똑같이 '지금 굶고 있다'고 판단합니다.",
      steps: ["기아·미치료 당뇨에서는 포도당신생이 늘어 OAA가 소모된다.", "OAA가 모자라 β-산화로 넘쳐난 Acetyl-CoA가 TCA에 못 들어가고 쌓인다.", "간이 쌓인 Acetyl-CoA로 케톤체를 만들어 혈액으로 내보낸다.", "말초에서 D-β-hydroxybutyrate가 acetoacetate로 산화될 때 NADH가 생기고, 간은 케톤체를 쓰는 효소(transferase)가 없어 쓰지 않는다.", "부산물 아세톤은 연료가 못 되고 날숨으로 배출된다. 두 상황 모두 ketosis."],
      terms: [["Ketosis", "케톤체가 많아진 상태. 기아와 미치료 당뇨의 공통 결과"], ["Acetoacetate / D-β-hydroxybutyrate", "대표 케톤체. 서로 산화·환원으로 전환"], ["Acetone", "케톤체 부산물. 연료가 못 되고 날숨으로 배출"], ["OAA 고갈", "포도당신생에 OAA가 쓰여 TCA 입구가 막히는 상태"]],
      cq: [["mc", "기아와 치료 안 한 당뇨에서 모두 높은 농도로 생기는 분자는?", ["Acetyl-CoA", "Malonyl-CoA", "Citrate", "Pyruvate"], "OAA 고갈로 Acetyl-CoA가 쌓여 케톤체로. CK 17-27"],
            ["mc", "아세톤의 운명은?", ["날숨으로 배출", "TCA 연료로 산화", "포도당으로 전환", "콜레스테롤 합성 재료"], "CK 17-25"],
            ["ox", "D-β-hydroxybutyrate가 산화될 때 NADH가 생성된다.", true, "CK 17-26"],
            ["mc", "기아와 조절 안 된 당뇨병이 공통으로 일으키는 상태는?", ["케톤증(ketosis)", "저혈당", "고지혈증만", "빈혈"], "대사적으로 둘 다 기아 상태처럼 작동. CK 17-28"]] },
    { t: "⑦ 퍼옥시솜과 헷갈리는 선지 정리", hook: "'~가 아닌 것' 유형은 어느 구획·어느 효소인지만 분리하면 풉니다.",
      steps: ["퍼옥시솜 β-산화는 oxidase로 H₂O₂를 만든다. 퍼옥시솜에는 TCA 회로가 없어 생긴 Acetyl-CoA는 다른 곳으로 옮겨진다.", "다가불포화지방산: 같은 효소에 isomerase + reductase 추가(2,4-dienoyl-CoA reductase에 NADPH).", "홀수 지방산: propionyl-CoA → methylmalonyl-CoA → (B12) → succinyl-CoA. Malonyl-CoA는 관계없다.", "겨울잠 곰: TAG에는 질소가 없으므로 지방 산화로 아미노기가 나올 수 없다. NADP⁺는 β-산화 산물도 TCA 기질도 아니다."],
      terms: [["Peroxisome", "H₂O₂를 만드는 oxidase 중심의 산화 소기관"], ["2,4-Dienoyl-CoA reductase", "다가불포화 산화에서 NADPH를 쓰는 환원효소"], ["Methylmalonyl-CoA", "홀수 지방산 분해 중간체(B12 필요)"], ["TAG의 질소", "TAG에는 질소가 없다 → 아미노기 방출 불가"]],
      cq: [["mc", "퍼옥시솜 β-산화에 대한 설명 중 거짓은?", ["생성된 Acetyl-CoA가 퍼옥시솜 TCA 회로에서 소비된다", "oxidase가 H₂O₂를 만든다", "미토콘드리아와 별도의 산화 장소다", "Acetyl-CoA는 밖으로 이동한다"], "퍼옥시솜에는 TCA가 없다. CK 17-24"],
            ["mc", "홀수 탄소 지방산 β-산화와 관련 없는 것은?", ["Malonyl-CoA 중간체", "Propionyl-CoA", "Methylmalonyl-CoA", "비타민 B12 효소"], "Malonyl-CoA는 합성 중간체. CK 17-22"],
            ["ox", "다가불포화지방산 산화는 포화지방산과 같은 효소에 isomerase와 reductase가 추가된다.", true, "CK 17-20·17-21(NADPH)"]] }
  ]);

  // ───────── 18-3 콜레스테롤·지단백 ─────────
  addCq("18-3", 0, [
    ["ox", "콜레스테롤 합성에서 이소프렌은 지방산 합성의 Malonyl-CoA처럼 사슬을 늘리는 '축합 단위체'이다.", true, "10-27 강의: 지방산은 Malonyl-CoA, 콜레스테롤은 isoprene이 축합 단위체"]]);
  add("18-3", [
    { t: "④ 식이 지질의 여행: 소화 · 흡수 · Chylomicron · LPL", hook: "먹은 기름이 혈액에 실려 근육·지방조직에 닿기까지의 길입니다.",
      steps: ["지방은 물에 안 녹으므로 담즙산이 유화시켜 미셀을 만든다.", "췌장 리파아제가 TAG를 모노아실글리세롤 + 지방산으로 분해한다. TAG가 통째로 장 세포로 확산하는 것이 아니다.", "장 상피세포에서 TAG를 다시 조립해 Chylomicron에 싣고 림프를 거쳐 혈액으로 들어간다.", "말초 모세혈관에서 지단백질 리파아제(LPL)가 TAG를 분해하는데, Chylomicron·VLDL의 ApoC-II가 LPL을 활성화한다."],
      terms: [["Micelle", "담즙산이 지방을 감싼 작은 입자(흡수용 포장)"], ["Lipoprotein lipase (LPL)", "혈액 속 지단백의 TAG를 분해하는 효소"], ["ApoC-II", "LPL을 활성화하는 아포지단백질"], ["모노아실글리세롤", "TAG에서 지방산 2개가 떨어진 흡수 형태"]],
      cq: [["mc", "ApoC-II의 기능은?", ["지단백 리파아제(LPL)를 활성화", "LDL 수용체에 결합", "HDL의 콜레스테롤 에스터화", "콜레스테롤 합성 촉진"], "CK 17-2"],
            ["mc", "식이 지질 처리에 대한 설명 중 거짓은?", ["미셀 속 TAG가 그대로 장 세포로 확산한다", "담즙산이 지방을 유화한다", "리파아제가 TAG를 분해한다", "장 세포에서 Chylomicron이 만들어진다"], "TAG는 분해된 뒤 흡수. CK 17-3"],
            ["ox", "Chylomicron은 소장에서 식이 TAG를 말초로 운반한다.", true, "림프를 거쳐 혈액으로"]] },
    { t: "⑤ 스테로이드 호르몬 그림과 비타민 D", hook: "교수님이 '이 그림을 잘 기억하라'고 한 부분: 콜레스테롤 → Pregnenolone에서 길이 갈립니다.",
      steps: ["콜레스테롤이 Pregnenolone이라는 핵심 중간체가 된다.", "Progesterone을 거쳐 코르티코이드(당질: cortisol, 무기질: aldosterone) 가지로 간다. 무기질 코르티코이드는 고혈압 약의 표적과 연결된다.", "17-OH-Pregnenolone → DHEA를 거쳐 안드로젠 → 에스트로젠(estradiol)로 가는 성호르몬 가지.", "비타민 D도 콜레스테롤 유래: 피부에서 만들어진 cholecalciferol(D₃)이 간·신장에서 수산화되어 활성형 칼시트리올이 된다(18-2 20p)."],
      terms: [["Pregnenolone", "스테로이드 호르몬 합성의 공통 출발 중간체"], ["Progesterone", "코르티코이드 가지로 가는 중간체이자 성호르몬"], ["Cholecalciferol (D₃)", "비타민 D₃. 콜레스테롤 유래"], ["Aldosterone", "무기질 코르티코이드. 혈압·염분 조절"]],
      cq: [["mc", "스테로이드 호르몬 합성에서 콜레스테롤 다음의 공통 핵심 중간체는?", ["Pregnenolone", "Squalene", "Mevalonate", "Linoleate"], "11-3 52:43"],
            ["ox", "코르티코이드 가지는 Progesterone을 거쳐 간다.", true, "성호르몬 가지는 17-OH-Pregnenolone → DHEA"],
            ["mc", "비타민 D₃(cholecalciferol)의 전구체는?", ["콜레스테롤 유래 물질", "아라키돈산", "Linoleate", "Palmitate"], "콜레스테롤 대사산물"]] }
  ]);

  // ───────── 18-4 인지질·아이코사노이드 ─────────
  add("18-4", [
    { t: "④ 인지질 합성의 분기점: Phosphatidic acid", hook: "중간체 하나가 갈림길이 되어 여러 인지질과 TAG로 갈라집니다(18-2 2~3p).",
      steps: ["교수님: 인지질 합성에는 '분기점'이 되는 중간체가 있다(11-3).", "그 분기점이 Phosphatidic acid(PA)이다.", "PA에서 길이 갈려 TAG·Phosphatidylcholine(PC)·Phosphatidylethanolamine(PE) 쪽, 그리고 PI 등 다른 인지질 쪽으로 나뉜다.", "이렇게 만든 인지질은 막의 구성 성분이자 PIP₂처럼 신호전달의 출발점이 된다."],
      terms: [["Phosphatidic acid (PA)", "인지질 합성의 분기점 중간체"], ["PC / PE", "막의 대표 인지질"], ["PI", "Phosphatidylinositol. PIP₂·PIP₃의 원료"], ["분기점", "여러 경로로 갈라지는 중간체"]],
      cq: [["mc", "인지질 합성에서 여러 경로로 갈라지는 분기점 중간체는?", ["Phosphatidic acid", "Squalene", "Mevalonate", "Arachidonate"], "11-3 강의의 '분기점·중간체' 설명"],
            ["ox", "인지질은 막의 재료일 뿐 신호전달과는 관계가 없다.", false, "PIP₂ → DAG + IP₃ 등 신호전달의 출발점"],
            ["mc", "PIP₂의 원료가 되는 인지질은?", ["Phosphatidylinositol", "Phosphatidylcholine", "Phosphatidylserine", "Cardiolipin"], "PI가 인산화되어 PIP₂·PIP₃"]] },
    { t: "⑤ 아이코사노이드의 가족: PGI₂ · TXA₂ · LT", hook: "교수님은 구조를 외우기보다 '누가 어느 경로 산물인지'를 기억하라고 했습니다.",
      steps: ["아라키돈산(Linoleate 유래) → COX 경로: 프로스타글란딘(PGI₂ 등)과 트롬복산 A₂(TXA₂).", "아라키돈산 → LOX 경로: 류코트리엔(LT, C₄·D₄ 등).", "TXA₂는 혈소판 응집·혈관 수축, PGI₂는 짝으로 기억한다(PGI₂, TXA₂).", "류코트리엔은 약으로 많이 쓰이는 표적이며 아나필락시스 지연 반응과 천식에 중요하다."],
      terms: [["PGI₂", "프로스타글란딘 I₂. TXA₂와 짝으로 기억"], ["TXA₂", "혈소판 응집·혈관 수축"], ["LTC₄ / LTD₄", "류코트리엔의 종류. 천식·아나필락시스 지연 반응"], ["COX / LOX", "PG·TX / LT를 만드는 두 효소 경로"]],
      cq: [["mc", "류코트리엔이 특히 중요한 이유로 강의에서 언급한 것은?", ["약으로 많이 쓰이고 아나필락시스 지연 반응·천식과 관련", "혈소판 응집", "콜레스테롤 합성", "요산 생성"], "11-3 강의"],
            ["mc", "COX 경로의 산물이 아닌 것은?", ["Leukotriene", "Prostaglandin", "Thromboxane A₂", "PGI₂"], "LT는 LOX 경로"],
            ["ox", "TXA₂는 Linoleate 유래 아라키돈산에서 만들어진다.", true, "25-42 교정 문항"]] }
  ]);

  // ───────── 19-1 아미노기 전이 ─────────
  add("19-1", [
    { t: "④ 단백질 소화와 필수 아미노산, PLP의 다른 일", hook: "대사 앞단: 먹은 단백질이 아미노산이 되는 길과 PLP가 transaminase 전용이 아니라는 점.",
      steps: ["식이 단백질은 호르몬(가스트린·CCK)에 의해 위·췌장·소장의 단백질분해효소 분비를 자극한다.", "효소는 비활성 전구체로 분비된다(trypsinogen, chymotrypsinogen, procarboxypeptidase 등). 위장관의 산성·알칼리성 환경과 peptidase가 이를 활성화한다. CCK가 이들 췌장 효소 분비를 자극한다.", "분해된 아미노산은 점막 상피세포로 흡수된다.", "PLP는 aminotransferase뿐 아니라 탈카르복실화효소(GABA·히스타민 생성)에도 쓰인다.", "AST·ALT는 간 손상 지표로 쓰인다. 필수 아미노산 예: Threonine."],
      terms: [["Zymogen (전구효소)", "비활성 상태로 분비되어 필요한 곳에서 활성화되는 효소"], ["CCK", "콜레시스토키닌. 췌장 소화 효소 분비 자극"], ["α-Keto acid", "아미노기가 빠진 탄소 골격(아미노기 전이의 부산물)"], ["필수 아미노산", "몸이 못 만들어 먹어야 하는 아미노산(예: Thr)"]],
      cq: [["mc", "CCK가 분비를 자극하는 췌장 효소는?", ["trypsinogen, chymotrypsinogen, procarboxypeptidase 모두", "amylase만", "lipase만", "insulin"], "모두 단백질분해 전구효소. CK 18-2"],
            ["mc", "PLP에 대한 설명 중 거짓은?", ["transaminase에만 쓰이고 다른 효소에는 쓰이지 않는다", "비타민 B6 활성형이다", "GABA 생성 탈카르복실화에 쓰인다", "히스타민 생성에도 쓰인다"], "CK 18-6"],
            ["mc", "아미노기 전이 반응에서 아미노산이 아미노기를 잃고 되는 것은?", ["α-keto acid", "Urea", "Glutamine", "Ammonia"], "CK 18-5"],
            ["mc", "필수 아미노산은?", ["Threonine", "Glutamate", "Alanine", "Serine"], "CK 18-17. Glu·Ala·Ser·Asp는 비필수"]] }
  ]);

  // ───────── 19-2 요소회로 ─────────
  addCq("19-2", 0, [
    ["mc", "인체에서 요소회로가 진행되는 기관은?", ["간", "신장", "근육", "뇌"], "24-주7"]]);
  add("19-2", [
    { t: "④ 요소회로의 조절과 유전 결함", hook: "회로는 단백질을 많이 먹으면 켜지고, 고장 나면 식사로 암모니아 부담을 줄여야 합니다.",
      steps: ["장기 조절: 고단백 식이·기아 때 요소회로 효소 발현이 늘고, 고탄수·고지방 식이에서는 줄어든다.", "단기 조절: Arginine이 N-acetylglutamate 합성을 촉진 → CPS I 활성화.", "Ornithine과 Citrulline은 단백질에 쓰이지 않는 특이 α-아미노산 중간체이다.", "요소회로처럼 미토콘드리아와 세포질 두 구획이 필요한 다른 경로는 포도당신생합성이다.", "유전 결함이 있으면 암모니아가 쌓인다. 그러나 필수 아미노산이 필요하므로 단백질을 완전히 끊는 식이는 불가능하고, 저단백 + 대체 배설 요법을 쓴다."],
      terms: [["Ornithine / Citrulline", "단백질에 쓰이지 않는 α-아미노산. 요소회로 중간체"], ["N-acetylglutamate", "CPS I 필수 활성제(Arginine이 합성 촉진)"], ["Hyperammonemia", "혈중 암모니아가 높아진 상태(요소회로 결함의 결과)"], ["두 구획 경로", "요소회로, 포도당신생합성"]],
      cq: [["mc", "요소회로의 조절 방식은?", ["고단백·기아 시 효소 발현↑ + Arginine → NAG → CPS I 활성화 (모두)", "고탄수 식이에서 효소 발현↑", "인슐린에 의해서만", "조절 없음"], "CK 18-15 (모두 맞음)"],
            ["mc", "요소회로에서 중간체로 쓰이는 단백질 비구성 α-아미노산 두 개는?", ["Ornithine, Citrulline", "Glutamate, Aspartate", "Alanine, Glycine", "Serine, Threonine"], "CK 18-12"],
            ["mc", "요소회로처럼 미토콘드리아와 세포질 두 구획이 필요한 경로는?", ["포도당신생합성", "해당과정", "지방산 합성", "β-산화"], "CK 18-11"],
            ["ox", "요소회로 유전 결함 환자는 단백질을 전혀 먹지 않는 식이로 관리한다.", false, "필수 아미노산이 필요하므로 불가. CK 18-18"]] }
  ]);

  // ───────── 19-3 탄소 골격·일탄소 ─────────
  addCq("19-3", 0, [
    ["mc", "비타민 B12 결핍에 대한 설명 중 거짓은?", ["소적혈구가 만들어진다", "거대적아구성 빈혈이 생긴다", "메틸-THF가 갇힌다(folate trap)", "신경 증상이 나타난다"], "소적혈구가 아니라 미성숙 거대적혈구. CK 18-24"],
    ["mc", "THF 대사의 특징은?", ["다양한 산화 상태의 일탄소 단위를 운반한다", "CO₂만 운반한다", "메틸기만 운반한다", "아미노기를 운반한다"], "CK 18-23"]]);
  add("19-3", [
    { t: "④ 탄소 골격의 도착지와 분류", hook: "20개 아미노산의 뼈대가 어디로 가는지에 따라 '포도당 생성'과 '케톤 생성'이 갈립니다.",
      steps: ["도착지: Pyruvate, Acetyl-CoA, Acetoacetyl-CoA(케톤 생성), α-KG, Succinyl-CoA, Fumarate, OAA. Citrate는 아니다.", "포도당생성(glucogenic) 아미노산은 TCA 중간체(OAA 경유)를 거쳐 포도당이 된다.", "케톤생성(ketogenic) 아미노산은 Acetyl-CoA/Acetoacetyl-CoA를 거쳐 케톤체로 쓰인다. 순수 케톤생성은 Leucine·Lysine뿐이다.", "산화 과정에서 NADH(Complex I로 가 ATP 생성)와 CO₂도 만들어진다.", "Serine → Pyruvate 전환에서 카보닐 산소는 물에서 온다."],
      terms: [["Glucogenic", "포도당으로 전환 가능한 아미노산"], ["Ketogenic", "Acetyl-CoA 또는 Acetoacetyl-CoA를 만드는 아미노산. 그중 Leu와 Lys만 순수 케톤생성"], ["Acetoacetyl-CoA", "케톤체 생성으로 가는 중간체"], ["TCA 중간체", "α-KG, Succinyl-CoA, Fumarate, OAA"]],
      cq: [["mc", "아미노산의 분해 산물에 해당하지 않는 것은?", ["Citrate", "Pyruvate", "α-Ketoglutarate", "Fumarate"], "CK 18-19"],
            ["mc", "케톤생성 아미노산의 대사적 용도는?", ["케톤체 생성", "요소 합성", "헴 합성", "콜레스테롤 수송"], "CK 18-21"],
            ["mc", "대부분의 아미노산 산화에서 생겨 Complex I로 가서 ATP를 만드는 분자는?", ["NADH", "NADPH", "FADH₂ 단독", "GTP"], "CK 18-29"],
            ["ox", "Serine이 Pyruvate가 될 때 카보닐 산소는 물에서 유래한다.", true, "CK 18-25"]] }
  ]);

  // ───────── 19-4 아미노산 유래 분자 ─────────
  add("19-4", [
    { t: "④ 짝짓기 보강: Trp 파생물 · 폴리아민 · 방향족 합성 · 헴 마무리", hook: "'~에서 유래하지 않는 것' 문제는 짝을 정확히 알아야 풀립니다.",
      steps: ["Tryptophan 이화 중간체에서는 세로토닌·니코틴산(NAD)·인돌아세트산이 유래한다. Norepinephrine은 Tyr 유래이므로 해당하지 않는다.", "GABA는 Glutamate에서 만든다(Tyr 유래 아님). 도파민·노르에피네프린·에피네프린은 Tyr 유래.", "스퍼미딘 같은 폴리아민도 아미노산에서 유래한다.", "방향족 아미노산(Phe, Tyr, Trp)은 세균에서 chorismate 중간체까지 공통 경로로 합성된다.", "헴: δ-ALA가 필수 중간체이며 프로토포르피린에 철(Fe²⁺)을 넣는 것은 비효소적이 아니라 ferrochelatase가 촉매한다. NO는 혈압을 낮추고, 간 기능이 나쁘면 황달이 더 잘 생긴다."],
      terms: [["Chorismate", "세균의 방향족 아미노산 합성 공통 중간체"], ["δ-ALA", "Gly + Succinyl-CoA로 만든 헴 합성 필수 중간체"], ["Ferrochelatase", "프로토포르피린에 Fe²⁺를 넣는 효소"], ["폴리아민", "스퍼미딘 등 아미노산 유래 양전하 분자"]],
      cq: [["mc", "Tryptophan 이화 중간체에서 유래하지 않는 것은?", ["Norepinephrine", "Serotonin", "Nicotinic acid (NAD)", "Indoleacetate"], "Norepinephrine은 Tyr 유래. CK 18-27"],
            ["mc", "Tyrosine에서 유래하지 않는 신경전달물질은?", ["GABA", "Dopamine", "Norepinephrine", "Epinephrine"], "GABA는 Glu 유래. CK 22-26"],
            ["mc", "헴 합성에서 필수 중간체는?", ["δ-Aminolevulinate (δ-ALA)", "Mevalonate", "Orotate", "PRPP"], "CK 22-21"],
            ["ox", "프로토포르피린에 철이 들어가는 반응은 효소 없이 비효소적으로 일어난다.", false, "Ferrochelatase가 촉매. CK 22-22"]] }
  ]);

  // ───────── 20-1 퓨린·피리미딘 신생합성 ─────────
  addCq("20-1", 0, [
    ["mc", "DNA를 구성하는 데옥시리보뉴클레오타이드의 5탄당은?", ["Deoxyribose (2'-H)", "Ribose (2'-OH)", "Glucose", "Fructose"], "24-주2. 구조 구분: 2′-H(deoxy) vs 2′-OH(ribo)"]]);
  add("20-1", [
    { t: "④ 퓨린 합성의 재료와 인산화 마무리", hook: "퓨린 합성에 '직접 관여하는 것/아닌 것'과 AMP·GMP가 ATP·GTP가 되는 마지막 단계.",
      steps: ["퓨린과 히스티딘 합성 초기에는 PRPP와 ATP를 공통으로 쓴다.", "퓨린 합성에 직접 관여하는 것: PRPP, Gln, Asp, 엽산(THF), 구제 경로. Serine은 직접 관여하지 않는다(11-17 직접 풀이).", "첫 조절 단계(첫 효소)는 glutamine-PRPP amidotransferase, 완전한 퓨린 고리를 처음 완성하는 효소는 IMP synthase.", "GMP가 GTP가 되려면 nucleoside monophosphate kinase(GMP → GDP)와 nucleoside diphosphate kinase(GDP → GTP) 두 효소가 ATP를 이용한다."],
      terms: [["IMP synthase", "완전한 퓨린 고리를 만들어 IMP를 완성하는 효소"], ["Glutamine-PRPP amidotransferase", "PRPP + Gln로 퓨린 합성을 시작하는 조절 단계 효소"], ["NMP kinase / NDP kinase", "NMP → NDP, NDP → NTP로 인산을 하나씩 붙이는 효소"], ["Salvage pathway", "분해된 염기를 재활용하는 경로"]],
      cq: [["mc", "퓨린 뉴클레오타이드 합성에 직접 관여하지 않는 것은?", ["Serine", "Aspartate", "엽산(THF)", "Salvage 경로"], "11-17 강의 직접 풀이. CK 22-28"],
            ["mc", "퓨린과 히스티딘 합성 초기에 공통으로 쓰이는 두 분자는?", ["PRPP와 ATP", "Glutamine과 NADPH", "OAA와 GTP", "Acetyl-CoA와 CoA"], "CK 22-29 (24-3)"],
            ["mc", "ATP를 이용해 GTP를 만드는 데 필요한 효소는?", ["NMP kinase와 NDP kinase", "RNR만", "HGPRT", "ATCase"], "GMP→GDP→GTP. CK 22-33"],
            ["mc", "완전한 퓨린 고리를 처음 완성하는 효소는?", ["IMP synthase", "Glutamine-PRPP amidotransferase", "Thymidylate synthase", "CPS II"], "CK 22-30. 첫 조절 효소와 구분"]] }
  ]);

  // ───────── 20-2 dNTP·분해·질환 ─────────
  add("20-2", [
    { t: "④ RNR의 정체, 재활용 효소 이름, 분해 산물", hook: "'~에 대한 거짓 설명' 문제의 단골: 효소 개수와 이름 짝을 정확히.",
      steps: ["RNR은 단 하나의 효소가 4종 NDP를 모두 dNDP로 환원한다(퓨린용·피리미딘용이 따로 있지 않다). 이후 인산화되어 dNTP가 된다.", "RNR 활성부위의 Cys 티올 라디칼이 필수이므로, 이 Cys를 Met로 바꾸면 활성부위는 기능을 잃는다.", "Salvage: APRT는 Adenine → AMP, HGPRT는 Hypoxanthine·Guanine 재활용(결핍 시 Lesch-Nyhan).", "분해 산물: 퓨린은 요산(통풍·ADA 결핍 같은 질환), 티민은 TCA 중간체(Succinyl-CoA)를 만든다."],
      terms: [["RNR의 Cys 라디칼", "RNR 반응에 필수적인 티올 라디칼(Cys)"], ["APRT", "Adenine phosphoribosyltransferase. Adenine → AMP"], ["HGPRT", "Hypoxanthine-guanine PRT. 결핍 시 Lesch-Nyhan"], ["기전 기반 불활성화", "5-FU(FdUMP)가 TS를 자살 기질처럼 영구 불활성화"]],
      cq: [["mc", "dNTP 합성에 대한 설명 중 거짓은?", ["퓨린용 RNR과 피리미딘용 RNR이 따로 있다", "RNR이 NDP를 dNDP로 환원한다", "이후 인산화되어 dNTP가 된다", "전자는 Thioredoxin이 공급한다"], "하나의 RNR이 4종 NDP 전부. CK 22-35"],
            ["mc", "Salvage 경로에서 Adenine을 AMP로 만드는 효소는?", ["APRT", "HGPRT", "ADA", "Xanthine oxidase"], "HGPRT는 Hypoxanthine/Guanine. CK 22-39"],
            ["mc", "뉴클레오타이드 분해에 대한 옳은 설명은?", ["티민 분해는 TCA 회로 중간체를 만든다", "퓨린은 Lactate로 분해된다", "피리미딘은 요산이 된다", "분해 산물은 모두 지용성이다"], "CK 22-38"],
            ["mc", "RNR의 활성부위 Cys를 Met로 바꾸면?", ["활성부위가 기능을 잃는다", "활성이 높아진다", "변화 없음", "ATCase가 대신한다"], "Cys 티올 라디칼이 필수. CK 22-34"]] }
  ]);

  // ───────── 22-1 호르몬 계층·약 표적 ─────────
  add("22-1", [
    { t: "④ 호르몬의 계층과 약 표적 (11-24 강의)", hook: "'어떤 호르몬이 어디서 나와 어디를 자극하나'를 계층으로 묶어 두면 한 번에 풀립니다.",
      steps: ["시상하부가 뇌하수체 전엽에 자극 호르몬을 보내면 전엽이 ACTH·TSH·FSH·LH·GH·프로락틴을 만든다.", "ACTH → 부신피질 → 코르티솔. TSH → 갑상샘 → T₄·T₃(전반적 에너지 대사). FSH·LH → 생식샘. GH → 성장.", "프로락틴은 기본이 '억제 상태'이고 도파민이 억제하고 있어 억제가 풀려야 분비된다.", "후엽 호르몬(옥시토신·바소프레신)은 시상하부가 만들어 후엽에 저장한다. 소마토스타틴은 GH를 억제하며 시상하부와 췌장 모두에서 분비된다.", "췌장은 인슐린·글루카곤·소마토스타틴을, 부신 속질은 교감신경 자극으로 에피네프린·노르에피네프린을 낸다.", "약 표적의 50% 이상이 RTK와 GPCR이다. 신호가 전달되는 단계(2차 전령 포함) 하나하나가 약 표적이 되며 EGFR 차단제는 폐암 항암제로 쓰인다."],
      terms: [["ACTH", "부신피질을 자극해 코르티솔 분비"], ["TSH", "갑상샘을 자극해 T₄·T₃ 분비"], ["PIH (도파민)", "프로락틴 분비 억제"], ["EGFR", "RTK의 일종. 폐암 등에서 과발현, 차단제가 항암제"]],
      cq: [["mc", "ACTH가 자극하는 기관과 분비되는 호르몬은?", ["부신피질 – 코르티솔", "갑상샘 – T₄", "생식샘 – 테스토스테론", "췌장 – 인슐린"], "TSH는 갑상샘, FSH·LH는 생식샘"],
            ["ox", "프로락틴은 도파민이 억제하고 있어 억제가 풀려야 분비된다.", true, "기본이 억제 상태"],
            ["mc", "11-24 강의에서 약물 표적으로 함께 강조한 두 수용체 계열은?", ["RTK와 GPCR", "핵수용체와 이온채널", "GPCR과 효소 연결 채널", "RTK와 핵수용체"], "11-24 강의"],
            ["mc", "소마토스타틴이 분비되는 곳은?", ["시상하부와 췌장", "뇌하수체 후엽만", "부신 속질", "갑상샘"], "GH를 억제"]] }
  ]);
  // ───────── 22-2 조직별 대사 (보강 문항) ─────────
  addCq("22-2", 1, [
    ["ox", "성상세포(astrocyte)는 지방산을 대사할 수 있다고 알려져 있으나, 뉴런은 에너지의 대부분을 산화적 인산화로 얻고 포도당을 주 연료로 쓴다.", true, "11-24 강의. '뇌는 지방산을 못 쓴다'는 뉴런 기준"]]);
})();
