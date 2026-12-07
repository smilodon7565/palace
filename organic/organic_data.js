// 유기약화학2(유기화학) 기말 대비 학습 데이터 (v1)
// 뼈대: 2023·2025 족보 문제+해설집(35쪽 최신판) + 원본 대조 + 2024 타교수 보충

const ORGANIC_DATA = {
  meta: {
    subject: "유기약화학2",
    examDate: "2026-12-08T10:00:00+09:00",
    professor: "이종국 교수님 (2023·2025 기준)",
    textbook: "McMurry 유기화학 (22, 23, 24, 25, 26, 27, 30장 · 21장 선수)"
  },

  // Tab 1: 경량 공부 자료 (35쪽 해설집 뼈대 + 묶음 비교표)
  units: [
    {
      id: "ch22",
      title: "22장 · 카보닐 α-치환 반응",
      subtitle: "pKa 산도, α-할로젠화·할로폼, LDA 알킬화, 말론산·아세토아세트산 합성",
      easyIntro: "카보닐(C=O) 바로 옆자리인 α-탄소의 수소(α-H)를 염기로 떼어낸 뒤, 그 자리에 브로민(Br)이나 새로운 탄소 사슬(R)을 끼워 넣는 'α자리 레고 조립' 단원입니다.",
      textbookPages: "p.809~839 (표 22-1 pKa p.816~817)",
      coreReactions: [
        {
          name: "1,3-다이카보닐 α-H 산도 순서",
          badge: "2년 연속 1번",
          equation: "다이케톤(pKa≈9) > β-케토에스터(≈11) > 말론산 에스터(≈13) > α-알킬 다이에스터",
          principle: [
            "두 C=O 사이 CH₂의 음전하가 양쪽 카보닐 O로 비편재화되어 산도가 매우 큼.",
            "에스터의 –OR은 공명으로 C=O에 전자를 밀어주므로 케톤보다 음전하 안정화 능력이 떨어짐.",
            "중심 α-탄소에 메틸기(EDG)가 치환되면 탄소 음이온을 불안정화시켜 산도가 더 감소함."
          ],
          jumpId: "q2023_1"
        },
        {
          name: "산 촉매 vs 염기 촉진 α-할로젠화 (할로폼)",
          badge: "2023 기출",
          equation: "산: 케톤 + Br₂/CH₃COOH → 모노브로민화 (+ pyridine/Δ → 엔온) | 염기: 메틸케톤 + Br₂/NaOH → H₃O⁺ → 카복실산 + CHBr₃",
          principle: [
            "산 촉매는 엔올 경유(속도 = k[케톤][H⁺]), 1회 브로민화 후 멈춤. pyridine(약한 염기) 가열 시 E2로 엔온 생성.",
            "염기 조건에서는 Br 치환 시 남은 α-H가 더 산성이 되어 3회 연속 치환(–CBr₃) 후 이탈해 할로폼 반응 진행."
          ],
          jumpId: "q2023_6_1"
        },
        {
          name: "LDA를 이용한 직접 α-알킬화 (락톤·나이트릴)",
          badge: "2년 연속 ⭐",
          equation: "락톤/나이트릴 + 1. LDA(1당량), THF, -78 °C → 2. R–X (1차/Me) → α-알킬화",
          principle: [
            "LDA(짝산 pKa≈36)는 부피가 크고 친핵성이 거의 없어 C=O 공격 없이 α-H만 정량 제거.",
            "NaOEt 같은 약한 염기를 쓰면 락톤의 C=O를 공격해 에스터 교환/개환 부반응 발생. 알킬화는 SN2이므로 1차·메틸·벤질 할라이드만 사용."
          ],
          jumpId: "q2023_6_5"
        },
        {
          name: "말론산 / 아세토아세트산 에스터 합성 & 탈카복실화",
          badge: "2025 기출 · 예상",
          equation: "말론산 에스터 + 1. NaOR, RX (또는 Br(CH₂)ₙBr) → 2. H₃O⁺, Δ → 카복실산 | 아세토아세트산 에스터 → 메틸 케톤",
          principle: [
            "β-다이카복실산이나 β-케토산은 가열 시 6원 고리 전이상태를 거쳐 CO₂가 빠지고 엔올 → 호변이성질화로 산/케톤 생성.",
            "다이브로모알케인 Br(CH₂)₅Br로 2회 알킬화하면 6원 고리 카복실산(cyclohexanecarboxylic acid) 형성."
          ],
          jumpId: "q2025_7"
        },
        {
          name: "나이트릴 직접 α-알킬화",
          badge: "2025 기출 ⭐",
          equation: "phenylacetonitrile + 1. LDA, THF → 2. CH₃I → 2-phenylpropanenitrile (라세미 혼합물)",
          principle: [
            "–CN의 α-H는 C≡N과 벤젠 고리 양쪽으로 음전하가 비편재화되어 산성이 큼.",
            "평면 탄소 음이온을 CH₃I가 위·아래 같은 확률로 SN2 공격 → 새 키랄 중심이 라세미 혼합물(물결선 결합)."
          ],
          jumpId: "q2025_30"
        }
      ],
      compareTable: {
        title: "22장 핵심 비교: 직접 알킬화 vs 말론산·아세토아세트산 합성",
        headers: ["방법", "염기", "생성물 골격", "핵심 포인트"],
        rows: [
          ["직접 알킬화 (락톤·나이트릴)", "LDA (1당량, -78°C)", "α-치환 락톤 / 나이트릴", "SN2 조건 (메틸/1차 RX만), 라세미 혼합물"],
          ["말론산 에스터 합성", "NaOEt (또는 NaOMe)", "R–CH₂COOH (카복실산)", "Br(CH₂)ₙBr 2회 알킬화 → 고리형 산"],
          ["아세토아세트산 에스터 합성", "NaOEt / EtOH", "R–CH₂COCH₃ (메틸 케톤)", "역합성 시 CH₃COCH₂–R에서 R 찾기"]
        ]
      }
    },
    {
      id: "ch23",
      title: "23장 · 카보닐 축합 반응",
      subtitle: "분자 내 알돌(5·6원환), Knoevenagel, Claisen·Dieckmann, Michael·Stork·Robinson",
      easyIntro: "한쪽 카보닐의 α-탄소가 다른 카보닐의 탄소(C=O의 C)를 공격해 두 조각을 이어 붙이거나(알돌·Claisen), 긴 사슬이 스스로 고리를 닫아 5·6원환을 만드는 단원입니다.",
      textbookPages: "p.840~875 (분자 내 알돌 p.849, Claisen p.850, Dieckmann p.854, Stork p.858, Robinson p.860)",
      coreReactions: [
        {
          name: "분자 내 알돌 축합 (1,4- vs 1,5-다이케톤)",
          badge: "2년 연속 ⭐",
          equation: "2,5-hexanedione + NaOH/EtOH → 3-methyl-2-cyclopentenone (5원환) | 2,6-heptanedione → 3-methyl-2-cyclohexenone (6원환)",
          principle: [
            "안정한 5·6원환을 만드는 쪽의 말단 α-H가 탈양성자화됨 (3·4원환은 고리 strain으로 불가).",
            "알돌 첨가 후 탈수는 E1cB 메커니즘(에놀레이트 → OH⁻ 이탈)으로 진행해 짝지은 엔온 생성."
          ],
          jumpId: "q2023_6_3"
        },
        {
          name: "Claisen 축합 & Dieckmann 고리화",
          badge: "2025 기출 · 예상",
          equation: "에스터 2분자(또는 1,6/1,7-다이에스터) + 1. NaOEt(1당량 이상) → 2. H₃O⁺ → β-케토 에스터",
          principle: [
            "사면체 중간체에서 –OR이 이탈(친핵성 아실 치환). 생성된 β-케토 에스터(pKa≈11)가 EtO⁻에 의해 비가역 탈양성자화되는 것이 반응 추진력 → 염기 1당량 이상 필수.",
            "Dieckmann: 1,6-다이에스터 → 5원환, 1,7-다이에스터(heptanedioate) → 6원환 β-케토 에스터."
          ],
          jumpId: "q2025_9"
        },
        {
          name: "Michael 첨가 · Stork 엔아민 · Robinson 고리화",
          badge: "2023 기출 · 예상 1순위",
          equation: "케톤 + pyrrolidine → 엔아민 + MVK → H₃O⁺ → 1,5-다이케톤 (+ NaOH, Δ → Δ¹⁽⁹⁾-2-octalone)",
          principle: [
            "Stork 엔아민: 중성 조건이라 다루기 쉽고, N 비공유 전자쌍이 밀려 α-탄소가 친핵체로 작동해 α,β-불포화 카보닐의 β-탄소에 1,4-공액 첨가.",
            "Robinson 고리화 = ① Michael 첨가(1,5-다이케톤) + ② 분자 내 알돌·탈수(6원환 엔온)."
          ],
          jumpId: "q2023_6_4"
        },
        {
          name: "혼합 알돌 (Claisen–Schmidt) & Knoevenagel형 축합",
          badge: "2025 기출 · 예상",
          equation: "benzaldehyde(2당량) + acetone → dibenzalacetone | cyclopentanone + ethyl acetoacetate → 짝지은 엔온에스터",
          principle: [
            "benzaldehyde는 α-H가 없어 에놀레이트를 못 만들고 친전자체로만 작용 → 혼합 알돌이 단일 생성물을 줌.",
            "Knoevenagel형: NaOEt가 더 산성인 β-케토에스터(pKa≈11)를 선택 탈양성자화해 케톤에 알돌 첨가 후 E1cB 탈수."
          ],
          jumpId: "q2025_13"
        }
      ],
      compareTable: {
        title: "23장 축합 반응 한눈에 구분",
        headers: ["반응", "친핵체", "친전자체", "주요 생성물"],
        rows: [
          ["분자 내 알돌", "말단 α-에놀레이트", "분자 내 케톤 C=O", "5·6원환 α,β-불포화 케톤 (E1cB 탈수)"],
          ["Knoevenagel (예상/2025-13)", "1,3-다이카보닐 (pKa≈11)", "알데하이드/케톤", "두 C=O와 짝지은 α,β-불포화 화합물"],
          ["Dieckmann", "에스터 α-에놀레이트", "분자 내 에스터 C=O", "5·6원환 β-케토 에스터 (–OR 이탈)"],
          ["Stork / Michael", "엔아민 / 안정화 에놀레이트", "MVK 등 α,β-불포화 케톤 β-C", "1,5-다이케톤 (+ 분자 내 알돌 시 Robinson)"]
        ]
      }
    },
    {
      id: "ch21_24",
      title: "21·24장 · 산 유도체 & 아민",
      subtitle: "아마이드 합성/환원, NH₃ 없는 아민 합성(Gabriel·Azide·Curtius), 환원성 아민화, Hofmann 제거, 염기도",
      easyIntro: "카복실산(–COOH)을 아마이드(–CONH–)로 바꾸거나, 질소(N)를 도입해 아민(–NH₂)을 만드는 단원입니다. 특히 시험에서는 'NH₃ 없이' 부반응 없이 1차 아민만 깔끔히 만드는 법을 자주 묻습니다.",
      textbookPages: "21장 p.759~771 · 24장 p.883~898",
      coreReactions: [
        {
          name: "산 염화물/카복실산 → 아마이드 (및 아민 환원)",
          badge: "2년 연속",
          equation: "RCOOH + SOCl₂ → RCOCl + R'₂NH (2당량 또는 pyridine) → 아마이드 (+ LiAlH₄ → 2차/3차 아민)",
          principle: [
            "산 + 아민을 그냥 섞으면 염만 생성되므로 SOCl₂로 –OH를 좋은 이탈기(chlorosulfite)로 활성화해야 함.",
            "부산물 HCl을 중화하기 위해 아민 2당량 또는 pyridine 필요. 2023-6(6) 원본은 LiAlH₄ 환원(이민 이온 경유)으로 아민까지 진행."
          ],
          jumpId: "q2023_6_6a"
        },
        {
          name: "NH₃ 없이 1차 아민 합성 (Gabriel · Azide · Curtius)",
          badge: "2년 연속 ⭐",
          equation: "알킬(ROH→RBr): Gabriel(phthalimide) / Azide(NaN₃→LiAlH₄) | 아릴/카복실산(RCOOH): Curtius(SOCl₂ → NaN₃ → Δ → H₂O)",
          principle: [
            "NH₃ 직접 알킬화는 1~4차 혼합물이 생기는 과다 알킬화 문제 발생.",
            "Gabriel·Azide는 SN2 기반이므로 아릴(벤젠 고리)에는 불가 → 벤조산→아닐린 전환에는 Curtius 자리옮김(또는 아마이드→Hofmann) 사용."
          ],
          jumpId: "q2023_6_9"
        },
        {
          name: "환원성 아민화 & Hofmann 제거 & 염기도 순서",
          badge: "2023·2025 기출",
          equation: "알데하이드/케톤 + R₂NH + NaBH(OAc)₃(또는 NaBH₃CN) → 아민 | RNH₂ + 과량 CH₃I → Ag₂O, H₂O, Δ → 덜 치환된 알켄",
          principle: [
            "환원성 아민화: carbinolamine → 이미늄 이온 → NaBH₃CN이 알데하이드보다 이미늄을 선택 환원.",
            "아민 염기도(짝산 pKa): 아마이드 < p-nitroaniline < aniline < p-toluidine < 알킬아민(cyclohexylamine)."
          ],
          jumpId: "q2025_20"
        },
        {
          name: "Hofmann 자리옮김 & [보충] Sandmeyer·헤테로고리",
          badge: "예상 4 · 2024 보충",
          equation: "benzamide + Br₂, NaOH → aniline (isocyanate 경유) | ArNH₂ + NaNO₂/HCl → ArN₂⁺ + CuX → Ar–X + N₂↑",
          principle: [
            "Hofmann 자리옮김(이탈기 Br⁻)은 Curtius(이탈기 N₂)와 동일하게 isocyanate를 거쳐 탄소 1개 적은 1차 아민 생성.",
            "Sandmeyer: 아릴 다이아조늄염(0~5 °C)에 CuCl/CuBr/CuCN 처리. 헤테로고리(imidazole, quinoline, indole) 구조 암기."
          ],
          jumpId: "qexp_4"
        }
      ],
      compareTable: {
        title: "핵심 비교: 'NH₃ 없이' 아민 만들기 4종",
        headers: ["방법", "출발물", "핵심 시약", "탄소 수 변화 / 적용 범위"],
        rows: [
          ["Gabriel 합성", "R–X (1차/벤질)", "potassium phthalimide → NaOH/H₂O 또는 N₂H₄", "탄소 수 유지 (아릴 X)"],
          ["Azide 합성", "R–X (1차/2차/벤질)", "NaN₃ → LiAlH₄, H₂O", "탄소 수 유지 (아릴 X)"],
          ["Curtius 자리옮김", "R–COOH / R–COCl", "SOCl₂ → NaN₃ → Δ(−N₂) → H₂O(−CO₂)", "탄소 1개 감소 (아릴 가능)"],
          ["Hofmann 자리옮김", "1차 아마이드 (RCONH₂)", "Br₂, NaOH, H₂O", "탄소 1개 감소 (아릴 가능)"]
        ]
      }
    },
    {
      id: "ch30",
      title: "30장 · 페리고리 반응",
      subtitle: "Cope·Claisen [3,3] 자리옮김, 전자고리화(4n/4n+2, 열/빛) 입체화학",
      easyIntro: "산·염기나 이온 중간체 없이, 열(Δ)이나 빛(hν)만 주면 전자가 고리 모양으로 한 바퀴 돌며 동시에 결합이 끊기고 생기는 '협동 반응' 단원입니다.",
      textbookPages: "p.1119~1132 (표 30-4 p.1132, Cope/Claisen p.1130)",
      coreReactions: [
        {
          name: "Cope & Claisen [3,3] 시그마결합 자리옮김",
          badge: "2년 연속 ⭐",
          equation: "1,5-heptadiene (Δ) → 3-methyl-1,5-hexadiene | allyl phenyl ether (250 °C) → o-allylphenol",
          principle: [
            "협동 [3,3] 반응(6원 고리 의자형 전이상태, 중간체 없음, 굽은 화살표 3개 순환).",
            "Claisen 자리옮김은 O가 하나 들어간 Cope로, cyclohexadienone 중간체 형성 후 호변이성질화로 방향족성 회복."
          ],
          jumpId: "q2023_6_8"
        },
        {
          name: "전자고리화 반응 입체화학 & HOMO/LUMO",
          badge: "예상 + 2024 보충",
          equation: "4n(뷰타다이엔계): 열=콘로테이션, 빛=디스로테이션 | 4n+2(헥사트라이엔계): 열=디스로테이션, 빛=콘로테이션",
          principle: [
            "열 반응은 바닥상태 HOMO 대칭, 광반응은 들뜬 상태 HOMO(=바닥상태 LUMO) 대칭으로 결정.",
            "양 끝 p 오비탈의 같은 위상끼리 겹치도록 회전하며, 치환기 위치(cis/trans)는 회전 방향과 출발 알켄 기하(E/Z)로 결정."
          ],
          jumpId: "qexp_6"
        },
        {
          name: "고리화 첨가 반응 ([4+2] vs [2+2] HOMO–LUMO)",
          badge: "2024 타교수 보충",
          equation: "4n+2 ([4+2] Diels-Alder, 6π): 열(Δ) 허용 | 4n ([2+2], 4π): 빛(hν) 허용",
          principle: [
            "한 반응물의 HOMO와 다른 반응물의 LUMO가 양 끝에서 같은 위상(suprafacial)으로 겹쳐야 협동 고리화 허용.",
            "[4+2]는 바닥상태 HOMO–LUMO가 같은 위상(열 허용), [2+2]는 들뜬 상태 HOMO(=LUMO)와 바닥상태 LUMO가 겹침(빛 허용)."
          ],
          jumpId: "q2024_7"
        }
      ],
      compareTable: {
        title: "30장 전자고리화 우드워드-호프만 규칙",
        headers: ["π 전자 수", "열 (Δ, 바닥상태 HOMO)", "빛 (hν, 들뜬상태 HOMO=LUMO)"],
        rows: [
          ["4n (4전자, 1,3-뷰타다이엔계)", "콘로테이션 (Conrotatory)", "디스로테이션 (Disrotatory)"],
          ["4n+2 (6전자, 1,3,5-헥사트라이엔계)", "디스로테이션 (Disrotatory)", "콘로테이션 (Conrotatory)"]
        ]
      }
    },
    {
      id: "ch25_26",
      title: "25·26장 · 탄수화물 & 아미노산",
      subtitle: "Fischer D/L 명명법, α/β 글리코사이드, 환원당·변광회전, 등전점(pI) 계산",
      easyIntro: "당(탄수화물)과 단백질 재료(아미노산)의 3차원 생김새를 평면에 그려 D/L·α/β로 읽고, 아미노산의 알짜 전하가 0이 되는 pH(등전점 pI)를 계산하는 단원입니다.",
      textbookPages: "25장 p.937~956 · 26장 p.975~977",
      coreReactions: [
        {
          name: "Maltose vs Cellobiose & 환원당·변광회전",
          badge: "2023 기출 · 예상",
          equation: "Maltose(α-1,4′ 결합, 소화 가능) vs Cellobiose(β-1,4′ 결합, 소화 불가) | 비환원당 = Sucrose",
          principle: [
            "사람은 α-glucosidase(아밀레이스)는 있으나 β-glucosidase(셀룰레이스)가 없어 cellobiose·셀룰로스를 분해 못함.",
            "자유 헤미아세탈이 있으면 환원당 & 변광회전(mutarotation) 가능. Sucrose는 두 아노머 탄소(C1–C2)가 결합해 비환원당."
          ],
          jumpId: "q2023_3"
        },
        {
          name: "탄수화물·아미노산 Fischer D/L 명명법 & 등전점(pI)",
          badge: "2023 기출 · 예상",
          equation: "D/L: 맨 아래 키랄 OH(당) / α-NH₂(아미노산)가 오른쪽=D, 왼쪽=L | pI = 쯔비터이온 양쪽 pKa 평균",
          principle: [
            "탄수화물은 C1 카보닐 위, 아미노산은 COOH 위·R 아래가 표준 Fischer 규약. D/L은 (R)/(S) 및 선광 방향(+/−)과 무관.",
            "산성 아미노산(Asp, Glu)은 두 산성 pKa 평균, 염기성 아미노산(Lys, Arg, His)은 두 염기성 pKa 평균. pH < pI이면 (+)전하 → (−)극 이동."
          ],
          jumpId: "q2023_4"
        },
        {
          name: "주요 아미노산 5종 구조·이름 판별",
          badge: "2024 타교수 보충",
          equation: "Ser(–CH₂OH) · Tyr(–CH₂PhOH) · Lys(–(CH₂)₄NH₂) · Cys(–CH₂SH) · Gly(–H)",
          principle: [
            "곁사슬(R기) 작용기로 즉시 구분: –OH(Ser), 페놀(Tyr), 4탄소 아민(Lys), 티올(Cys), 수소(Gly, 비키랄).",
            "주의: L-Cysteine은 곁사슬 S의 원자번호 때문에 D/L은 L이지만 R/S는 (R)임."
          ],
          jumpId: "q2024_8"
        }
      ]
    }
  ],

  // Tab 2: 빠른 확인 드릴 (산도/염기도 배열 + 전자고리화 판정 + 시약 플래시 + pI)
  drills: {
    ranking: [
      {
        id: "rank_acid_2023",
        title: "1번 고정 유형: β-다이카보닐 산도 증가 순서 배열",
        prompt: "아래 4개 화합물을 산도가 <b>증가하는 순서</b> (가장 약한 산 → 가장 강한 산)로 탭하여 배열하세요.",
        items: [
          { id: "c", label: "dimethyl 2-methylmalonate", sub: "CH₃O-CO-CH(CH₃)-CO-OCH₃", rank: 1 },
          { id: "d", label: "dimethyl malonate", sub: "CH₃O-CO-CH₂-CO-OCH₃", rank: 2 },
          { id: "b", label: "methyl acetoacetate", sub: "CH₃O-CO-CH₂-CO-CH₃", rank: 3 },
          { id: "a", label: "2,4-pentanedione", sub: "CH₃-CO-CH₂-CO-CH₃", rank: 4 }
        ],
        explanation: "pKa: α-메틸 다이에스터(>13) > 말론산 에스터(≈13) > 케토에스터(≈11) > 다이케톤(≈9). 케톤 C=O가 에스터보다 음전하 안정화에 유리하고, α-CH₃(EDG)는 음이온을 불안정화합니다. (2023·2025 기호만 바뀌어 연속 출제)"
      },
      {
        id: "rank_base_exp7",
        title: "아민 염기도 증가 순서 배열 (예상 7)",
        prompt: "아래 5개 화합물을 염기도가 <b>증가하는 순서</b> (가장 약한 염기 → 가장 강한 염기)로 탭하여 배열하세요.",
        items: [
          { id: "am", label: "acetamide", sub: "CH₃CONH₂", rank: 1 },
          { id: "no2", label: "p-nitroaniline", sub: "O₂N–C₆H₄–NH₂", rank: 2 },
          { id: "an", label: "aniline", sub: "C₆H₅–NH₂", rank: 3 },
          { id: "me", label: "p-toluidine", sub: "CH₃–C₆H₄–NH₂", rank: 4 },
          { id: "cy", label: "cyclohexylamine", sub: "C₆H₁₁–NH₂", rank: 5 }
        ],
        explanation: "아마이드(N 비공유전자쌍이 C=O 공명) < EWG 치환 아릴아민 < 아릴아민 < EDG 치환 아릴아민 < 알킬아민 순으로 염기도가 증가합니다."
      },
      {
        id: "rank_base_2024",
        title: "아민·헤테로고리 염기도 배열 (2024 타교수 보충)",
        prompt: "염기도가 <b>증가하는 순서</b> (약 → 강)로 배열하세요.",
        items: [
          { id: "an", label: "Aniline", sub: "C₆H₅–NH₂", rank: 1 },
          { id: "py", label: "Pyridine", sub: "C₅H₅N (6원 방향족 고리)", rank: 2 },
          { id: "nh3", label: "NH₃", sub: "암모니아", rank: 3 },
          { id: "et", label: "CH₃CH₂NH₂", sub: "ethylamine", rank: 4 },
          { id: "pyr", label: "Pyrrolidine", sub: "(CH₂)₄NH (5원 포화 고리)", rank: 5 }
        ],
        explanation: "Aniline(sp²/공명, ≈4.6) < Pyridine(sp² 비공명, ≈5.2) < NH₃(≈9.2) < 1차 알킬아민(≈10.7) < 2차 고리 알킬아민 Pyrrolidine(≈11.3)."
      }
    ],
    electrocyclic: [
      {
        id: "ec_6e_heat",
        title: "(2E,4Z,6E)-2,4,6-octatriene + 열(Δ)",
        electrons: "6π (4n+2)",
        condition: "열 (Δ)",
        rot: "디스로테이션 (Disrotatory)",
        product: "cis-5,6-dimethyl-1,3-cyclohexadiene",
        reason: "4n+2계 열 반응 → 바닥상태 HOMO(ψ₃, 양 끝 같은 위상) → 디스로테이션으로 겹침 → 두 메틸기가 같은 방향(cis)."
      },
      {
        id: "ec_6e_hv",
        title: "(2E,4Z,6E)-2,4,6-octatriene + 빛(hν)",
        electrons: "6π (4n+2)",
        condition: "빛 (hν)",
        rot: "콘로테이션 (Conrotatory)",
        product: "trans-5,6-dimethyl-1,3-cyclohexadiene",
        reason: "4n+2계 광반응 → 들뜬 상태 HOMO(=ψ₄, 양 끝 반대 위상) → 콘로테이션 → 두 메틸기가 반대 방향(trans)."
      },
      {
        id: "ec_4e_heat",
        title: "(2E,4Z)-2,4-hexadiene 고리 닫힘 + 열(Δ)",
        electrons: "4π (4n)",
        condition: "열 (Δ)",
        rot: "콘로테이션 (Conrotatory)",
        product: "cis-3,4-dimethylcyclobutene",
        reason: "4n계 열 반응 → 바닥상태 HOMO(ψ₂) → 콘로테이션. E,Z 다이엔을 콘로테이션으로 닫으면 cis. (E,E라면 trans)"
      },
      {
        id: "ec_4e_hv",
        title: "(2E,4Z)-2,4-hexadiene 고리 닫힘 + 빛(hν)",
        electrons: "4π (4n)",
        condition: "빛 (hν)",
        rot: "디스로테이션 (Disrotatory)",
        product: "trans-3,4-dimethylcyclobutene",
        reason: "4n계 광반응 → 들뜬 상태 HOMO(ψ₃) → 디스로테이션. E,Z 다이엔을 디스로테이션으로 닫으면 trans. (E,E라면 cis)"
      },
      {
        id: "ec_4e_open",
        title: "cis-3,4-dimethylcyclobutene 고리 열림 + 열(Δ)",
        electrons: "4π (4n)",
        condition: "열 (Δ)",
        rot: "콘로테이션 (Conrotatory)",
        product: "(2E,4Z)-2,4-hexadiene",
        reason: "4n계 열 개환 → 콘로테이션. cis 고리에서는 E,Z 다이엔이 생김."
      }
    ],
    flash: [
      { q: "cyclohexanone → 2-cyclohexenone", a: "1. Br₂, CH₃COOH  2. pyridine, 가열", tag: "22-3 α-브로민화+E2" },
      { q: "4-methylacetophenone → 4-methylbenzoic acid", a: "1. Br₂ (또는 I₂), NaOH, H₂O  2. H₃O⁺", tag: "22-6 할로폼" },
      { q: "2,5-hexanedione + NaOH, EtOH", a: "3-methyl-2-cyclopentenone (5원환)", tag: "23-6 분자 내 알돌" },
      { q: "2,6-heptanedione + NaOH, EtOH", a: "3-methyl-2-cyclohexenone (6원환)", tag: "23-6 분자 내 알돌" },
      { q: "cyclohexanone → 2-(3-oxobutyl)cyclohexanone", a: "1. pyrrolidine, H⁺(−H₂O)  2. MVK  3. H₃O⁺", tag: "23-11 Stork 엔아민" },
      { q: "γ-butyrolactone / δ-valerolactone → α-methyl lactone", a: "1. LDA (1당량), THF, −78 °C  2. CH₃I", tag: "22-7 직접 알킬화" },
      { q: "phenylacetonitrile → 2-phenylpropanenitrile", a: "1. LDA, THF  2. CH₃I (라세미 혼합물)", tag: "22-7 나이트릴 알킬화" },
      { q: "dimethyl malonate → cyclohexanecarboxylic acid", a: "1. NaOCH₃(2당량), Br(CH₂)₅Br  2. H₃O⁺, Δ", tag: "22-7 말론산 고리화" },
      { q: "diethyl heptanedioate → 2-benzylcyclohexanone", a: "1. NaOEt, EtOH(Dieckmann)  2. NaOEt, PhCH₂Br  3. H₃O⁺, Δ", tag: "23-9 Dieckmann" },
      { q: "benzoic acid → N,N-dimethylbenzamide", a: "1. SOCl₂  2. (CH₃)₂NH (2당량) 또는 pyridine", tag: "21-3·21-4 아마이드" },
      { q: "benzoyl chloride → N-methylbenzylamine (아민까지)", a: "1. CH₃NH₂ (2당량)  2. LiAlH₄  3. H₂O", tag: "2023-6(6) 원본" },
      { q: "benzyl alcohol → benzylamine (NH₃ 없이)", a: "1. PBr₃  2. K-phthalimide  3. NaOH/H₂O (또는 NaN₃ → LiAlH₄)", tag: "24-6 Gabriel/Azide" },
      { q: "benzoic acid → aniline (NH₃ 없이)", a: "1. SOCl₂  2. NaN₃  3. Δ(−N₂)  4. H₂O(−CO₂)", tag: "24-6 Curtius" },
      { q: "benzamide → aniline", a: "Br₂, NaOH, H₂O", tag: "24-6 Hofmann 자리옮김" },
      { q: "benzaldehyde → N,N-dimethylbenzylamine", a: "(CH₃)₂NH, NaBH(OAc)₃ (또는 NaBH₃CN, H⁺)", tag: "24-6 환원성 아민화" },
      { q: "cyclohexylamine → cyclohexene", a: "1. CH₃I (과량)  2. Ag₂O, H₂O  3. 가열", tag: "24-7 Hofmann 제거" },
      { q: "1,5-heptadiene + 가열 (Cope)", a: "3-methyl-1,5-hexadiene ([3,3] 자리옮김)", tag: "30-8 Cope" },
      { q: "allyl phenyl ether + 250 °C (Claisen)", a: "o-allylphenol (2-allylphenol)", tag: "30-8 Claisen" }
    ],
    piQuiz: [
      { id: "pi_ala", name: "Alanine (중성)", pkas: "pKa₁ = 2.34, pKa₂ = 9.69", ans: "6.01", formula: "(2.34 + 9.69) / 2 = 6.015 ≈ 6.01" },
      { id: "pi_asp", name: "Aspartic acid (산성)", pkas: "pKa₁ = 1.88, pKa₂ = 9.60, 곁사슬 = 3.65", ans: "2.77", formula: "두 산성 pKa 평균: (1.88 + 3.65) / 2 = 2.765 ≈ 2.77" },
      { id: "pi_lys", name: "Lysine (염기성)", pkas: "pKa₁ = 2.18, pKa₂ = 8.95, 곁사슬 = 10.53", ans: "9.74", formula: "두 염기성 pKa 평균: (8.95 + 10.53) / 2 = 9.74" }
    ]
  },

  // Tab 3 & 4: 백지 메커니즘·서술 인출 문항 (스포일러 완전 차단 설계)
  questions: [
    // === 1층: 2023 · 2025 이종국 교수님 기출 ===
    {
      id: "q2023_1",
      tier: 1,
      years: ["2023", "2025"],
      chapter: "22장",
      type: "order",
      promptTitle: "2023-1 · 2025-1 · 순서 배열",
      badges: ["🔥 2년 연속", "1번 고정"],
      provenance: "원본 확인",
      textbookRef: "22-5 α-수소 산도 (p.816~817, 표 22-1)",
      qImg: "img/q_2023_1.png",
      qText: "주어진 4개 β-다이카보닐 화합물을 산도가 증가하는 순서(약→강)로 나열하고 이유를 적으시오. (2025년은 (c)와 (d) 위치만 바뀜)",
      hint: "두 C=O 사이 CH₂의 음전하 안정화 능력(케톤 vs 에스터)과 α-탄소 알킬기(EDG) 효과를 비교하세요.",
      answerSummary: "2023 기준: (c) < (d) < (b) < (a)  |  2025 기준: (d) < (c) < (b) < (a)  [알킬 치환 다이에스터 < 다이에스터 < 케토에스터 < 다이케톤]",
      keySteps: [
        "1,3-다이케톤(pKa≈9) > β-케토에스터(≈11) > 말론산 에스터(≈13) > α-메틸 말론산 에스터.",
        "에스터의 –OR 공명이 카보닐의 전자 끄는 힘을 약화시켜 케톤보다 음전하 안정화 능력이 작음."
      ],
      mechImg: null,
      traps: "⚠️ 2023 손글씨 족보는 감소 순서((a)>(b)>(d)>(c))로 적었고, '-OCH₃ 있으면 pKa↑'라고 오기함. 실제 감소 원인은 α-CH₃의 EDG 효과이며, 질문은 '증가하는 순서'이므로 부등호 방향 주의!",
      checkItems: ["다이케톤 > 케토에스터 > 다이에스터 순", "α-CH₃(EDG) 불안정화 근거", "부등호 방향(증가 순: <)"]
    },
    {
      id: "q2023_3",
      tier: 1,
      years: ["2023"],
      chapter: "25·26장",
      type: "essay",
      promptTitle: "2023-3 · 이당류 효소 분해 차이 서술",
      badges: ["25장 서술"],
      provenance: "원본 확인",
      textbookRef: "25-8 이당류 (p.954~955) · 25-9 다당류 (p.956)",
      qImg: null,
      qText: "사람이 maltose는 분해하지만 cellobiose는 분해하지 못하는 이유를 글리코사이드 결합과 효소 관점에서 서술하시오.",
      hint: "두 포도당 사이의 아노머 결합(α vs β)과 사람의 소화 효소를 연결하세요.",
      answerSummary: "maltose는 α-1,4′-글리코사이드 결합, cellobiose는 β-1,4′-글리코사이드 결합이다. 사람은 α-결합을 끊는 효소(α-glucosidase, 아밀레이스)는 있으나 β-1,4′ 결합을 끊는 효소(β-glucosidase, 셀룰레이스)가 없어 cellobiose를 분해하지 못한다.",
      keySteps: [
        "maltose: α-1,4′-글리코사이드 결합 (axial, 녹말 단위)",
        "cellobiose: β-1,4′-글리코사이드 결합 (equatorial, 셀룰로스 단위)",
        "인체 효소 특이성: α-glucosidase 보유 / β-glucosidase(셀룰레이스) 없음"
      ],
      mechImg: null,
      traps: "참고: 둘 다 오른쪽 glucose가 자유 헤미아세탈이므로 환원당이며 변광회전(mutarotation)을 함. (비환원당은 sucrose)",
      checkItems: ["α-1,4′ vs β-1,4′ 결합 명시", "α-glucosidase(아밀레이스) 유무", "β-glucosidase(셀룰레이스) 부재"]
    },
    {
      id: "q2023_4",
      tier: 1,
      years: ["2023"],
      chapter: "25·26장",
      type: "essay",
      promptTitle: "2023-4 · 탄수화물·아미노산 D/L 명명법 서술",
      badges: ["25·26장 서술"],
      provenance: "원본 확인",
      textbookRef: "25-3 (p.937) · 26-1 (p.975)",
      qImg: null,
      qText: "Amino acid와 carbohydrate의 D/L 명명법을 Fischer 투영도 기준으로 간단히 서술하시오.",
      hint: "Fischer 투영도에서 위/아래에 무엇을 배치하고, 어느 작용기의 좌우 위치를 보는지 적으세요.",
      answerSummary: "탄수화물: C1(카보닐)을 맨 위에 두고 가장 아래 키랄 탄소의 –OH가 오른쪽이면 D, 왼쪽이면 L. 아미노산: COOH를 위, R기를 아래에 두고 α-탄소의 –NH₂(NH₃⁺)가 오른쪽이면 D, 왼쪽이면 L.",
      keySteps: [
        "탄수화물: 카보닐(C1) 위, 가장 먼(맨 아래) 키랄 탄소 OH 오른쪽=D / 왼쪽=L",
        "아미노산: COOH 위, R기 아래, α-NH₂ 오른쪽=D / 왼쪽=L",
        "기준: glyceraldehyde. D/L은 R/S 및 선광도(+/−)와 무관 (예: L-cysteine은 R)."
      ],
      mechImg: null,
      traps: "⚠️ 2023 손글씨 족보는 아미노산 아래쪽에 H를 두고 'L형=>R기 왼쪽'으로 적어 표준 Fischer 규약과 어긋남! 반드시 COOH 위 / R 아래 / NH₂ 좌(L)·우(D)로 적을 것.",
      checkItems: ["탄수화물: C1 위 + 맨 아래 키랄 OH 좌우", "아미노산: COOH 위·R 아래 + NH₂ 좌우", "D=오른쪽, L=왼쪽"]
    },
    {
      id: "q2023_6_1",
      orderImg: "img/o_q2023_6_1.png",
      tier: 1,
      years: ["2023"],
      chapter: "22장",
      type: "mechanism",
      promptTitle: "2023-6(1) · 반응·메커니즘",
      badges: ["22-3"],
      provenance: "원본 확인",
      textbookRef: "22-3 α-할로젠화 및 탈할로젠화수소 (p.812~814)",
      qImg: "img/q_2023_6_1.png",
      qText: "cyclohexanone으로부터 2-cyclohexenone을 합성하는 시약과 전체 반응 메커니즘을 그리시오.",
      hint: "1단계: 산 촉매 α-브로민화 (Br₂, CH₃COOH) → 2단계: 약한 염기 가열 E2 제거 (pyridine, Δ)",
      answerSummary: "1. Br₂, CH₃COOH  2. pyridine, 가열",
      keySteps: [
        "카보닐 양성자화 → 엔올 형성 (속도 결정 단계, 속도=k[케톤][H⁺])",
        "엔올 C=C가 Br₂ 친핵 공격 → 2-bromocyclohexanone (산 조건에서는 1회만 치환)",
        "pyridine이 β-H를 제거해 E2 → 2-cyclohexenone"
      ],
      mechImg: "img/m_2023_6_1.png",
      traps: "산 조건에서 엔올 경유 시 모노할로젠화에서 멈춤. 강염기/고온이 아니라 pyridine을 쓰는 이유는 SN2 치환 없이 E2만 유도하기 위함.",
      checkItems: ["시약 순서(Br₂/AcOH → pyridine/Δ)", "엔올 형성 및 C=C 공격 화살표", "E2 제거 화살표"]
    },
    {
      id: "q2023_6_2",
      orderImg: "img/o_q2023_6_2.png",
      tier: 1,
      years: ["2023"],
      chapter: "22장",
      type: "mechanism",
      promptTitle: "2023-6(2) · 반응·메커니즘",
      badges: ["22-6", "⚠️ 족보 오류 교정"],
      provenance: "원본 확인",
      textbookRef: "22-6 할로폼 반응 (p.819~820)",
      qImg: "img/q_2023_6_2.png",
      qText: "4-methylacetophenone을 4-methylbenzoic acid로 전환하는 시약과 메커니즘을 그리시오.",
      hint: "염기 촉진 할로폼 반응: 1. Br₂ (또는 I₂), NaOH, H₂O → 2. H₃O⁺",
      answerSummary: "1. Br₂ (또는 I₂, Cl₂), NaOH, H₂O  2. H₃O⁺",
      keySteps: [
        "OH⁻로 엔올레이트 형성 → Br₂ 치환 (Br의 유발 효과로 남은 α-H 산성 증가 → 3회 연속 치환, –CBr₃)",
        "OH⁻가 카보닐에 친핵성 첨가 → 사면체 중간체 → :CBr₃⁻ 이탈 (유발 효과로 안정화된 이탈기)",
        "양성자 이동(ArCOO⁻ + CHBr₃) 후 H₃O⁺ 산 처리로 카복실산 완성"
      ],
      mechImg: "img/m_2023_6_2.png",
      traps: "⚠️ 2023 손글씨 족보는 앞부분을 HBr 산 촉매로 잘못 그렸음! 산 촉매는 1번만 치환되므로 할로폼 반응은 반드시 염기(OH⁻) 엔올레이트 경로로 그려야 함. 마지막 H₃O⁺ 처리 필수.",
      checkItems: ["염기 조건(OH⁻) 엔올레이트 3회 브로민화", "사면체 중간체 → :CBr₃⁻ 이탈", "양성자 이동 + H₃O⁺ 마무리"]
    },
    {
      id: "q2023_6_3",
      orderImg: "img/o_q2023_6_3.png",
      tier: 1,
      years: ["2023"],
      chapter: "23장",
      type: "mechanism",
      promptTitle: "2023-6(3) · 반응·메커니즘",
      badges: ["🔥 2년 연속 유형", "⭐ 교재 예시"],
      provenance: "원본 확인",
      textbookRef: "23-6 분자 내 알돌 반응 (p.849~850, 그림 23-3)",
      qImg: "img/q_2023_6_3.png",
      qText: "2,5-hexanedione을 NaOH, EtOH로 처리할 때의 생성물과 전체 메커니즘을 그리시오.",
      hint: "5원환이 만들어지는 말단 메틸기(C1/C6)의 α-H를 제거해 분자 내 알돌 축합 + E1cB 탈수를 진행하세요.",
      answerSummary: "3-methyl-2-cyclopentenone (5원환 α,β-불포화 케톤)",
      keySteps: [
        "말단 C1(CH₃) α-H 제거 → 에놀레이트 (C3 에놀레이트는 3원환 strain으로 불가)",
        "분자 내 C5 카보닐 공격 → 5원환 알콕사이드 → 양성자화(β-hydroxy ketone)",
        "α-H 제거 후 E1cB 탈수(에놀레이트 → OH⁻ 이탈) → 짝지은 엔온"
      ],
      mechImg: "img/m_2023_6_3.png",
      traps: "탈수 단계에서 H⁺ 없이 OH⁻가 한 번에 빠지지 않고, 반드시 α-H 제거로 에놀레이트가 생긴 뒤 OH⁻가 이탈하는 E1cB로 그려야 함.",
      checkItems: ["C1 에놀레이트 선택 (5원환)", "고리화 후 β-hydroxy ketone", "E1cB 탈수(에놀레이트 → OH⁻ 이탈)"]
    },
    {
      id: "q2023_6_4",
      orderImg: "img/o_q2023_6_4.png",
      tier: 1,
      years: ["2023"],
      chapter: "23장",
      type: "mechanism",
      promptTitle: "2023-6(4) · 반응·메커니즘",
      badges: ["23-10·23-11"],
      provenance: "원본 확인",
      textbookRef: "23-11 Stork 엔아민 반응 (p.858) · 23-10 Michael 반응 (p.856)",
      qImg: "img/q_2023_6_4.png",
      qText: "cyclohexanone으로부터 2-(3-oxobutyl)cyclohexanone을 합성하는 시약과 메커니즘을 그리시오.",
      hint: "권장: pyrrolidine(H⁺, −H₂O)으로 엔아민을 만든 뒤 methyl vinyl ketone(MVK)과 반응 후 H₃O⁺ 가수분해.",
      answerSummary: "방법 ①(권장): 1. pyrrolidine, H⁺(−H₂O)  2. methyl vinyl ketone(MVK)  3. H₃O⁺ (Stork 엔아민) | 방법 ②: NaOEt, EtOH, MVK → H₃O⁺",
      keySteps: [
        "cyclohexanone + pyrrolidine → 엔아민 형성 (N 비공유전자쌍이 C=C로 밀려 α-C 친핵성)",
        "엔아민이 MVK의 β-탄소에 1,4-공액 첨가 → 이미늄+에놀레이트 중간체",
        "양성자 이동 후 H₃O⁺로 이미늄 가수분해 → 1,5-다이케톤 복원"
      ],
      mechImg: "img/m_2023_6_4.png",
      traps: "생성물(1,5-다이케톤)에 NaOH를 추가로 가열하면 Robinson 고리화(예상 3)로 이어짐.",
      checkItems: ["엔아민 형성 (pyrrolidine)", "MVK β-탄소 1,4-첨가 화살표", "이미늄 가수분해(H₃O⁺)"]
    },
    {
      id: "q2023_6_5",
      orderImg: "img/o_q2023_6_5.png",
      tier: 1,
      years: ["2023"],
      chapter: "22장",
      type: "mechanism",
      promptTitle: "2023-6(5) · 반응·메커니즘",
      badges: ["🔥 2년 연속", "⭐ 교재 예시"],
      provenance: "원본 확인",
      textbookRef: "22-7 직접 알킬화 (p.825: butyrolactone + LDA 예시)",
      qImg: "img/q_2023_6_5.png",
      qText: "γ-butyrolactone의 α-위치에 알킬기를 도입하는 시약과 메커니즘을 그리시오.",
      hint: "강하고 부피 큰 비친핵성 염기(LDA, THF, -78 °C) 후 1차 할로젠화 알킬(R–X)을 처리하세요.",
      answerSummary: "1. LDA, THF, −78 °C  2. R–X (예: CH₃I 또는 1-bromobutane)",
      keySteps: [
        "LDA가 α-H를 정량적으로 제거 → 리튬 에놀레이트 형성",
        "에놀레이트 α-탄소가 R–X(SN2) 공격 → α-alkyl lactone"
      ],
      mechImg: "img/m_2023_6_5.png",
      traps: "2023 원본 문제 그림의 치환기는 지그재그 사슬(부틸기 형태)이고 풀이는 CH₃I로 적혀 있음. 시험지 생성물 탄소 수에 맞춰 R–X를 적을 것. NaOEt는 락톤 개환 부반응으로 불가.",
      checkItems: ["LDA, THF, −78 °C 조건", "에놀레이트 형성 화살표", "SN2 알킬화 화살표"]
    },
    {
      id: "q2023_6_6a",
      tier: 1,
      years: ["2023"],
      chapter: "21·24장",
      type: "mechanism",
      promptTitle: "2023-6(6)-A · 반응·메커니즘 (해설집 판본)",
      badges: ["🔥 2년 연속", "판본 분리 A"],
      provenance: "원본 확인",
      textbookRef: "21-2 친핵성 아실 치환 (p.759) · 21-4 아민 분해 (p.771)",
      qImg: "img/q_2023_6_6a.png",
      qText: "benzoyl chloride로부터 N-methylbenzamide(아마이드)를 합성하는 시약과 메커니즘을 그리시오.",
      hint: "1차 아민(CH₃NH₂)을 쓰되, 생성되는 HCl을 중화할 염기 조건을 빠뜨리지 마세요.",
      answerSummary: "CH₃NH₂ (2당량) 또는 CH₃NH₂ + pyridine",
      keySteps: [
        "CH₃NH₂가 C=O 탄소에 친핵성 첨가 → 사면체 중간체",
        "C=O 재형성하며 Cl⁻ 이탈",
        "두 번째 아민(또는 pyridine)이 양성자 제거 → N-methylbenzamide"
      ],
      mechImg: "img/m_2023_6_6a.png",
      traps: "HCl이 발생하므로 아민 1당량만 쓰면 아민이 암모늄염이 되어 반응이 멈춤. 반드시 2당량(또는 pyridine) 표기!",
      checkItems: ["아민 2당량 또는 pyridine", "사면체 중간체 형성", "C=O 재형성+Cl⁻ 이탈+중화"]
    },
    {
      id: "q2023_6_6b",
      orderImg: "img/o_q2023_6_6b.png",
      tier: 1,
      years: ["2023"],
      chapter: "21·24장",
      type: "mechanism",
      promptTitle: "2023-6(6)-B · 반응·메커니즘 (원본 그림 판본)",
      badges: ["원본 대조 분리 B"],
      provenance: "원본 확인",
      textbookRef: "21-4 아민 분해 + 21-7/24장 아마이드 LiAlH₄ 환원",
      qImg: "img/q_2023_6_6b.png",
      qText: "[2023 원본 족보 그림 기준] benzoyl chloride로부터 N-methylbenzylamine(C=O 없는 2차 아민)을 합성하는 2단계 경로와 메커니즘을 그리시오.",
      hint: "① CH₃NH₂(2당량)로 아마이드를 먼저 만든 뒤, ② LiAlH₄로 카보닐을 CH₂로 환원(후 H₂O 처리)하세요.",
      answerSummary: "1. CH₃NH₂ (2당량)  2. LiAlH₄, ether 후 H₂O",
      keySteps: [
        "1단계(아실 치환): benzoyl chloride + CH₃NH₂(2당량) → N-methylbenzamide",
        "2단계(아마이드 환원): LiAlH₄의 H⁻ 공격 및 O–AlH₃ 복합체 형성 → 이민 이온(iminium ion) 경유 → 두 번째 H⁻ 공격 → N-methylbenzylamine"
      ],
      mechImg: "img/m_2023_6_6b.png",
      traps: "2023 원본 족보 그림은 아민(C=O 없음)이고, 35쪽 해설집은 아마이드(C=O 있음)로 수정해 풀었음. 시험에서 목표 구조에 C=O가 있는지 없는지 반드시 먼저 확인할 것!",
      checkItems: ["1단계 아마이드 합성", "2단계 LiAlH₄ 환원", "이민 이온 중간체 경유"]
    },
    {
      id: "q2023_6_7",
      orderImg: "img/o_q2023_6_7.png",
      tier: 1,
      years: ["2023"],
      chapter: "21·24장",
      type: "mechanism",
      promptTitle: "2023-6(7) · 반응·메커니즘",
      badges: ["24-7"],
      provenance: "원본 확인",
      textbookRef: "24-7 Hofmann 제거 반응 (p.897~898)",
      qImg: "img/q_2023_6_7.png",
      qText: "cyclohexylamine으로부터 cyclohexene을 얻는 시약과 메커니즘을 그리시오.",
      hint: "–NH₂는 나쁜 이탈기이므로 과량 CH₃I로 4차 암모늄염을 만든 뒤 Ag₂O, H₂O, 가열 조건을 사용하세요.",
      answerSummary: "1. CH₃I (과량)  2. Ag₂O, H₂O  3. 가열",
      keySteps: [
        "과량 CH₃I와 3회 SN2 반응 → 4차 암모늄 아이오다이드(–N⁺(CH₃)₃ I⁻)",
        "Ag₂O, H₂O 처리 → I⁻가 AgI로 침전되고 OH⁻ 공급",
        "가열 시 OH⁻가 β-H를 떼어내며 E2 제거 → cyclohexene + N(CH₃)₃"
      ],
      mechImg: "img/m_2023_6_7.png",
      traps: "비대칭 아민에서는 덜 치환된 알켄이 주생성물(Hofmann 규칙, Zaitsev와 반대).",
      checkItems: ["과량 CH₃I 철저 메틸화", "Ag₂O, H₂O (OH⁻ 교환)", "가열 E2 제거 화살표"]
    },
    {
      id: "q2023_6_8",
      orderImg: "img/o_q2023_6_8.png",
      tier: 1,
      years: ["2023", "2025"],
      chapter: "30장",
      type: "mechanism",
      promptTitle: "2023-6(8) · 2025-19 · 반응·메커니즘",
      badges: ["🔥 2년 연속 동일", "⭐ 교재 예시"],
      provenance: "원본 확인",
      textbookRef: "30-7·30-8 Cope 자리옮김 (p.1128~1130)",
      qImg: "img/q_2023_6_8.png",
      qText: "1,5-heptadiene을 가열할 때 일어나는 자리옮김 반응의 생성물과 메커니즘(화살표)을 그리시오.",
      hint: "C3–C4 σ결합이 끊기고 C1–C6에 새 σ결합이 생기는 협동 [3,3] 반응입니다.",
      answerSummary: "3-methyl-1,5-hexadiene (6원 고리 전이상태, 굽은 화살표 3개 순환)",
      keySteps: [
        "번호 매기기: CH₂=CH(1,2)–CH₂(3)–CH₂(4)–CH=CH(5,6)–CH₃",
        "협동 [3,3] 시그마결합 자리옮김: 3–4 σ결합 절단, 1–6 σ결합 형성, π결합 2개 이동 (의자형 TS, 중간체 없음)"
      ],
      mechImg: "img/m_2023_6_8.png",
      traps: "열역학적 평형은 더 치환된 출발물(1,5-heptadiene) 쪽이 유리하지만, 시험은 자리옮김 생성물을 물었으므로 3-methyl-1,5-hexadiene을 그려야 함.",
      checkItems: ["3-4 절단 / 1-6 결합 생성물", "화살표 3개 고리 순환", "중간체 없음 (협동 반응)"]
    },
    {
      id: "q2023_6_9",
      orderImg: "img/o_q2023_6_9.png",
      tier: 1,
      years: ["2023", "2025"],
      chapter: "21·24장",
      type: "mechanism",
      promptTitle: "2023-6(9) · 2025-35(추정) · 반응·메커니즘",
      badges: ["🔥 2년 연속", "2025-35 복원 추정"],
      provenance: "복원 추정",
      textbookRef: "24-6 Curtius 자리옮김 (p.893~896) · 21-3 SOCl₂ (p.763)",
      qImg: "img/q_2023_6_9.png",
      qText: "benzoic acid로부터 NH₃를 쓰지 않고 aniline을 합성하는 시약과 메커니즘을 그리시오. (2025-35는 출발물 '?' 복원 실패)",
      hint: "SOCl₂로 산 염화물을 만든 뒤 NaN₃, 가열(−N₂), H₂O(−CO₂)로 진행하는 자리옮김 반응입니다.",
      answerSummary: "1. SOCl₂  2. NaN₃  3. 가열 (−N₂)  4. H₂O (−CO₂)",
      keySteps: [
        "benzoic acid + SOCl₂ → benzoyl chloride + NaN₃ → acyl azide",
        "가열 시 N₂ 이탈과 동시에 페닐기가 C→N으로 이동(입체배치 유지) → phenyl isocyanate(Ph–N=C=O)",
        "H₂O 첨가 → carbamic acid → 자발적 탈카복실화(−CO₂) → aniline"
      ],
      mechImg: "img/m_2023_6_9.png",
      traps: "'NH₃ 없이' 조건이 있으면 아마이드 경유 Hofmann 자리옮김이 아니라 Curtius로 답해야 함. (2025-35 출발물이 만약 nitrobenzene이었다면 H₂/Pt 또는 Fe/SnCl₂ + H₃O⁺)",
      checkItems: ["SOCl₂ → NaN₃ 경로", "N₂ 이탈 + 페닐 이동 → isocyanate", "H₂O 첨가 → carbamic acid → −CO₂"]
    },
    {
      id: "q2025_6",
      orderImg: "img/o_q2025_6.png",
      tier: 1,
      years: ["2025"],
      chapter: "22장",
      type: "mechanism",
      promptTitle: "2025-6 · 반응·메커니즘",
      badges: ["🔥 2년 연속 유형"],
      provenance: "원본 확인",
      textbookRef: "22-7 직접 알킬화 (p.825~826)",
      qImg: "img/q_2025_6.png",
      qText: "δ-valerolactone을 1. LDA(1당량) 2. MeI로 처리할 때 생성물과 메커니즘을 그리시오.",
      hint: "2023-6(5)와 동일 메커니즘(고리 크기 5→6원환).",
      answerSummary: "3-methyltetrahydropyran-2-one (α-methyl-δ-valerolactone)",
      keySteps: [
        "LDA(THF, −78 °C)가 α-H를 정량 제거 → 에놀레이트",
        "CH₃I에 SN2 공격 → α-methyl-δ-valerolactone"
      ],
      mechImg: "img/m_2025_6.png",
      traps: "LDA 1당량만 쓰는 이유는 1회 알킬화를 위해서이고, NaOEt를 쓰면 락톤 개환 부반응이 일어남.",
      checkItems: ["α-H 제거 → 에놀레이트", "CH₃I SN2 화살표", "α-메틸 6원환 락톤 생성물"]
    },
    {
      id: "q2025_7",
      orderImg: "img/o_q2025_7.png",
      tier: 1,
      years: ["2025"],
      chapter: "22장",
      type: "mechanism",
      promptTitle: "2025-7 · 반응·메커니즘",
      badges: ["22-7"],
      provenance: "원본 확인",
      textbookRef: "22-7 말론산 에스터 합성 (p.820~822) · 21-3 LiAlH₄ · PCC",
      qImg: "img/q_2025_7.png",
      qText: "dimethyl malonate로부터 cyclohexanecarbaldehyde를 합성하는 다단계 시약과 메커니즘을 그리시오.",
      hint: "Br(CH₂)₅Br로 2회 알킬화 → H₃O⁺, 가열(탈카복실화)로 6원환 카복실산을 만든 뒤, 알코올 환원 → PCC 산화를 거치세요.",
      answerSummary: "1. NaOCH₃ (2당량, 최신 해설집은 NaOEt로 표기), Br(CH₂)₅Br  2. H₃O⁺, 가열  3. LiAlH₄ 후 H₃O⁺  4. PCC, CH₂Cl₂",
      keySteps: [
        "NaOCH₃ + Br(CH₂)₅Br로 2회 SN2 알킬화 → 6원환 다이에스터",
        "H₃O⁺, 가열: 에스터 가수분해 → 1,1-다이카복실산 → 6원 고리 TS 탈카복실화(−CO₂) → cyclohexanecarboxylic acid",
        "LiAlH₄ 환원(1차 알코올) → PCC(CH₂Cl₂)로 알데하이드 산화 (대안: 산→산염화물→LiAlH(O-t-Bu)₃)"
      ],
      mechImg: "img/m_2025_7.png",
      traps: "염기 표기: dimethyl malonate에는 메톡사이드(NaOCH₃)를 맞춰 쓰는 것이 원칙이지만, 어차피 2단계에서 에스터를 가수분해·탈카복실화하므로 NaOEt로 써도 최종 생성물은 같습니다(친구 최신 해설집은 NaOEt). 수업 필기에 적힌 쪽을 따르세요. 말론산 에스터 합성의 기본 생성물은 카복실산(–COOH)이므로, 목표인 알데하이드(–CHO)까지 가려면 3·4단계(LiAlH₄ 환원 → PCC 산화)를 빠뜨리지 말아야 합니다.",
      checkItems: ["Br(CH₂)₅Br 2회 알킬화", "6원 고리 TS 탈카복실화", "LiAlH₄ → PCC (또는 DIBAH 대안)"]
    },
    {
      id: "q2025_9",
      orderImg: "img/o_q2025_9.png",
      tier: 1,
      years: ["2025"],
      chapter: "23장",
      type: "mechanism",
      promptTitle: "2025-9 · 반응·메커니즘",
      badges: ["23-9 Dieckmann"],
      provenance: "원본 확인",
      textbookRef: "23-9 Dieckmann 고리화 (p.854) · 22-7 탈카복실화",
      qImg: "img/q_2025_9.png",
      qText: "diethyl heptanedioate로부터 2-benzylcyclohexanone을 합성하는 시약과 전체 메커니즘을 그리시오.",
      hint: "① Dieckmann 고리화(NaOEt)로 6원환 β-케토 에스터 → ② NaOEt, PhCH₂Br 알킬화 → ③ H₃O⁺, 가열(탈카복실화).",
      answerSummary: "1. NaOEt, EtOH  2. NaOEt, PhCH₂Br  3. H₃O⁺, 가열",
      keySteps: [
        "Dieckmann 고리화: 에놀레이트 → 분자 내 C=O 첨가 → 사면체 중간체 → EtO⁻ 이탈 → 6원환 β-케토 에스터",
        "두 C=O 사이 α-H 제거(추진력) 후 PhCH₂Br과 SN2 알킬화",
        "H₃O⁺, 가열: 에스터 가수분해 + 탈카복실화 → 2-benzylcyclohexanone"
      ],
      mechImg: "img/m_2025_9.png",
      traps: "1,7-다이에스터 → 6원환, 1,6-다이에스터 → 5원환. 알킬화 시 benzyl bromide의 C=O 인접 α-탄소에 붙는지 위치 확인.",
      checkItems: ["Dieckmann 6원환 사면체 중간체", "β-케토 에스터 벤질화(SN2)", "가수분해·탈카복실화"]
    },
    {
      id: "q2025_13",
      orderImg: "img/o_q2025_13.png",
      tier: 1,
      years: ["2025"],
      chapter: "23장",
      type: "mechanism",
      promptTitle: "2025-13 · 반응·메커니즘",
      badges: ["⭐ 연습문제 유사", "복원 추정"],
      provenance: "복원 추정",
      textbookRef: "23-1·23-3 알돌·탈수 · 연습문제 23-32, 23-38 (p.869, 871)",
      qImg: "img/q_2025_13.png",
      qText: "cyclopentanone + ethyl acetoacetate를 NaOEt, EtOH에서 반응시킬 때 생성물과 메커니즘을 그리시오.",
      hint: "pKa가 더 작은 ethyl acetoacetate(≈11)가 에놀레이트(친핵체)가 되어 cyclopentanone을 공격한 뒤 E1cB 탈수됩니다.",
      answerSummary: "ethyl 2-cyclopentylidene-3-oxobutanoate (Knoevenagel형 축합)",
      keySteps: [
        "NaOEt가 ethyl acetoacetate(pKa≈11)를 선택적으로 탈양성자화",
        "에놀레이트가 cyclopentanone(친전자체) 공격 → 알돌 생성물",
        "E1cB 탈수 → 두 카보닐과 짝지은 C=C 형성"
      ],
      mechImg: "img/m_2025_13.png",
      traps: "⚠️ 복원본에 생성물/추가 조건이 누락되어 Knoevenagel 축합으로 해석함. 만약 실제 문제에 RX나 산 처리가 있었다면 아세토아세트산 합성 쪽으로 풀어야 함.",
      checkItems: ["ethyl acetoacetate 에놀레이트 선택", "친핵성 첨가 알돌", "E1cB 탈수 짝지은 C=C"]
    },
    {
      id: "q2025_15",
      orderImg: "img/o_q2025_15.png",
      tier: 1,
      years: ["2025"],
      chapter: "21·24장",
      type: "mechanism",
      promptTitle: "2025-15 · 반응·메커니즘",
      badges: ["🔥 2년 연속 유형"],
      provenance: "원본 확인",
      textbookRef: "21-3 SOCl₂ (p.763~764) · 21-4 아민 분해 (p.771)",
      qImg: "img/q_2025_15.png",
      qText: "benzoic acid로부터 N,N-dimethylbenzamide를 합성하는 시약과 메커니즘을 그리시오.",
      hint: "산 + 아민을 바로 섞으면 염만 생기므로, 먼저 SOCl₂로 산 염화물을 만드세요.",
      answerSummary: "1. SOCl₂  2. (CH₃)₂NH (2당량) 또는 (CH₃)₂NH + pyridine",
      keySteps: [
        "benzoic acid + SOCl₂ → acyl chlorosulfite → benzoyl chloride (+ SO₂, HCl)",
        "(CH₃)₂NH 친핵성 첨가 → 사면체 중간체 → Cl⁻ 이탈 → 2번째 아민으로 중화"
      ],
      mechImg: "img/m_2025_15.png",
      traps: "1단계 SOCl₂ 메커니즘(acyl chlorosulfite 형성 및 Cl⁻ 공격)까지 꼼꼼히 그릴 수 있어야 함.",
      checkItems: ["SOCl₂ 산 염화물 전환 메커니즘", "(CH₃)₂NH 첨가·제거", "2당량(중화) 표기"]
    },
    {
      id: "q2025_16",
      orderImg: "img/o_q2025_16.png",
      tier: 1,
      years: ["2025"],
      chapter: "24장",
      type: "mechanism",
      promptTitle: "2025-16 · 반응·메커니즘",
      badges: ["24-6"],
      provenance: "원본 확인",
      textbookRef: "24-6 Gabriel 아민 합성 · Azide 합성 (p.890~891)",
      qImg: "img/q_2025_16.png",
      qText: "benzyl alcohol로부터 NH₃를 쓰지 않고 benzylamine을 합성하는 시약과 메커니즘을 그리시오.",
      hint: "먼저 PBr₃로 benzyl bromide를 만든 뒤, Gabriel 합성(potassium phthalimide) 또는 Azide(NaN₃ → LiAlH₄)를 쓰세요.",
      answerSummary: "1. PBr₃  2. potassium phthalimide  3. NaOH, H₂O (또는 H₂NNH₂)  [대안: 1. PBr₃ 2. NaN₃ 3. LiAlH₄ 후 H₂O]",
      keySteps: [
        "benzyl alcohol + PBr₃ → SN2로 benzyl bromide 생성",
        "phthalimide 음이온(두 C=O 사이 N–H pKa≈9)이 SN2 공격 → N-benzylphthalimide",
        "NaOH/H₂O (또는 H₂NNH₂)로 가수분해 → benzylamine"
      ],
      mechImg: "img/m_2025_16.png",
      traps: "NH₃ 직접 반응은 과다 알킬화로 혼합물이 되므로 불가. –OH를 –Br로 바꾸는 PBr₃(또는 TsCl/SOCl₂) 단계를 빼먹기 쉬움!",
      checkItems: ["PBr₃로 이탈기(Br) 도입", "phthalimide SN2", "가수분해/히드라진 분해"]
    },
    {
      id: "q2025_20",
      orderImg: "img/o_q2025_20.png",
      tier: 1,
      years: ["2025"],
      chapter: "24장",
      type: "mechanism",
      promptTitle: "2025-20 · 반응·메커니즘",
      badges: ["24-6"],
      provenance: "원본 확인",
      textbookRef: "24-6 환원성 아민화 (p.891~892, 그림 24-4)",
      qImg: "img/q_2025_20.png",
      qText: "benzaldehyde로부터 N,N-dimethylbenzylamine을 한 단계로 합성하는 시약과 메커니즘을 그리시오.",
      hint: "2차 아민 (CH₃)₂NH와 선택적 환원제 NaBH(OAc)₃ 또는 NaBH₃CN(H⁺)을 사용하세요.",
      answerSummary: "(CH₃)₂NH (약산 촉매), NaBH(OAc)₃ (또는 NaBH₃CN, H₂/Ni)",
      keySteps: [
        "benzaldehyde + (CH₃)₂NH → carbinolamine",
        "양성자화 후 탈수(−H₂O) → 이미늄 이온(iminium ion)",
        "NaBH(OAc)₃ / NaBH₃CN의 H⁻가 이미늄 탄소를 선택적으로 환원 → 3차 아민"
      ],
      mechImg: "img/m_2025_20.png",
      traps: "족보 정정본은 H₂/Ni(또는 NaBH₄, NaBH₃CN)로 풀이. NaBH₄는 알데하이드도 환원하므로, 쓴다면 이미늄이 생긴 뒤 넣는 것으로 표시. 한 번에 섞는 조건이면 NaBH(OAc)₃·NaBH₃CN이 안전.",
      checkItems: ["carbinolamine → 이미늄 이온", "선택 환원제(NaBH(OAc)₃/NaBH₃CN)", "하이드라이드 공격 화살표"]
    },
    {
      id: "q2025_30",
      orderImg: "img/o_q2025_30.png",
      tier: 1,
      years: ["2025"],
      chapter: "22장",
      type: "mechanism",
      promptTitle: "2025-30 · 반응·메커니즘",
      badges: ["⭐ 교재 예시", "치환기 모호"],
      provenance: "복원 추정",
      textbookRef: "22-7 나이트릴 직접 알킬화 (p.826)",
      qImg: "img/q_2025_30.png",
      qText: "phenylacetonitrile을 α-알킬화하여 2-phenylpropanenitrile(물결선 결합)을 만드는 시약과 메커니즘을 그리시오.",
      hint: "LDA, THF로 벤질/α-수소를 제거한 뒤 CH₃I(또는 대응 R–X)로 SN2 알킬화하세요.",
      answerSummary: "1. LDA, THF  2. CH₃I (라세미 혼합물)",
      keySteps: [
        "LDA가 –CN과 벤젠 고리로 공명 안정화된 α-H 제거 → 평면 α-음이온",
        "CH₃I가 평면 음이온 위·아래에서 동일 확률로 SN2 공격 → 라세미 혼합물(물결선)"
      ],
      mechImg: "img/m_2025_30.png",
      traps: "복원 그림에 따라 알킬 사슬 탄소 수(메틸 vs 부틸)가 모호할 수 있으니 시험지 생성물의 탄소 수를 세어 R–X를 적을 것. 물결선은 라세미체를 뜻함.",
      checkItems: ["LDA, THF 탈양성자화", "공명 안정화 α-음이온", "SN2 + 라세미체 설명"]
    },
    {
      id: "q2025_32",
      orderImg: "img/o_q2025_32.png",
      tier: 1,
      years: ["2025"],
      chapter: "23장",
      type: "mechanism",
      promptTitle: "2025-32 · 반응·메커니즘",
      badges: ["🔥 2년 연속 유형", "⭐ 교재 예시"],
      provenance: "원본 확인",
      textbookRef: "23-6 분자 내 알돌 반응 (p.849)",
      qImg: "img/q_2025_32.png",
      qText: "2,6-heptanedione을 NaOH, EtOH로 처리할 때 생성물과 메커니즘을 그리시오.",
      hint: "2023-6(3)의 6원환 버전입니다. 4원환 대신 6원환이 되는 말단 CH₃의 에놀레이트가 공격합니다.",
      answerSummary: "3-methyl-2-cyclohexenone",
      keySteps: [
        "C1(CH₃) 에놀레이트 형성 (C3 에놀레이트는 4원환이라 불리)",
        "C6 카보닐 분자 내 공격 → 6원환 알콕사이드 → β-hydroxy ketone",
        "E1cB 탈수(에놀레이트 → OH⁻ 이탈) → 3-methyl-2-cyclohexenone"
      ],
      mechImg: "img/m_2025_32.png",
      traps: "2023-6(3)(5원환)과 짝으로 외워두기. 반드시 E1cB 중간체 거쳐 탈수할 것.",
      checkItems: ["C1 에놀레이트(6원환)", "β-hydroxy ketone 중간체", "E1cB 탈수 화살표"]
    },

    // === 2층: 2024 손승환 교수님 보충 유형 ===
    {
      id: "q2024_6",
      tier: 2,
      years: ["2024(손승환)"],
      chapter: "30장",
      type: "mechanism",
      promptTitle: "2024-6 [보충] · 열/빛 생성물 + 오비탈 설명",
      badges: ["2024 타교수 보충", "HOMO/LUMO"],
      provenance: "원본 확인",
      textbookRef: "30-2~30-4 전자고리화 (p.1119~1123)",
      qImg: "img/q_2024_6.png",
      qText: "주어진 trans-3,4-dimethylcyclobutene의 열(Δ) 반응과 빛(hν) 반응 생성물을 그리고, 메커니즘을 오비탈과 HOMO, LUMO를 이용해 설명하시오.",
      hint: "4π(4n) 계이므로 열에서는 콘로테이션(바닥상태 HOMO ψ₂), 빛에서는 디스로테이션(들뜬상태 HOMO=ψ₃)으로 개환됩니다.",
      answerSummary: "열(Δ) → 콘로테이션 → (2E,4E)-2,4-hexadiene (또는 (2Z,4Z))  |  빛(hν) → 디스로테이션 → (2E,4Z)-2,4-hexadiene",
      keySteps: [
        "먼저 시작 물질을 봅니다: 이 문제는 trans(두 CH₃가 고리 반대쪽)입니다. 고리가 열리면 C3–C4 σ결합이 끊어지고 2,4-헥사다이엔(C=C 두 개)이 됩니다.",
        "열(Δ): 전자 4개(4π) 계의 바닥상태 HOMO는 ψ₂이고, 양 끝 p 오비탈의 부호가 서로 반대입니다. 같은 부호끼리 겹쳐 새 π결합을 만들려면 두 끝이 같은 방향으로 돌아야 하므로 콘로테이션입니다. trans에서는 두 CH₃가 모두 바깥으로 가서 (2E,4E)가 됩니다.",
        "빛(hν): 전자 하나가 위 오비탈로 올라가 HOMO가 ψ₃(=바닥상태 LUMO)로 바뀌고, 양 끝 부호가 서로 같아집니다. 이때는 두 끝이 반대 방향으로 돌아야 겹치므로 디스로테이션입니다. trans에서는 CH₃ 하나는 바깥, 하나는 안쪽이 되어 (2E,4Z)가 됩니다.",
        "답을 쓸 때: ① 생성물 구조 두 개 ② 열/빛에서 쓰는 HOMO(ψ₂ / ψ₃) ③ 양 끝 부호(반대 / 같음) ④ 회전 이름(콘로 / 디스로)을 순서대로 적으면 빠짐이 없습니다."
      ],
      mechImg: "img/m_2024_6.svg",
      traps: "4n과 4n+2가 서로 반대임에 주의! HOMO/LUMO 오비탈 마디(node) 수를 그려서 양 끝 위상을 확인하는 연습 필수.",
      checkItems: ["4n 열=콘로테이션 / 빛=디스로테이션", "HOMO(ψ₂) vs 들뜬HOMO(=LUMO, ψ₃) 위상", "치환기 E/Z 입체화학"]
    },
    {
      id: "q2024_7",
      tier: 2,
      years: ["2024(손승환)"],
      chapter: "30장",
      type: "essay",
      promptTitle: "2024-7 [보충] · 고리화 첨가 반응 서술",
      badges: ["2024 타교수 보충"],
      provenance: "원본 확인",
      textbookRef: "30-5~30-6 고리화 첨가 반응 (p.1124~1127)",
      qImg: null,
      qText: "고리화 첨가 반응(Cycloaddition)에 대해 π전자 수(4n+2 vs 4n), 열/빛 조건, HOMO-LUMO 상호작용을 중심으로 서술하시오.",
      hint: "[4+2] Diels-Alder (6π, 열적 허용)와 [2+2] (4π, 광화학적 허용)를 비교하세요.",
      answerSummary: "고리화 첨가 = 서로 다른 두 분자가 만나, 한 번에 새 결합 두 개를 만들며 고리 하나가 되는 협동 반응. 양쪽 π계가 각각 같은 면으로 결합하는(suprafacial–suprafacial) 경우, 참여하는 π전자가 4n+2개(예: [4+2], 6개)면 열(Δ)에서, 4n개(예: [2+2], 4개)면 빛(hν)에서 허용된다. 이유: 한 분자의 HOMO와 다른 분자의 LUMO가 새 결합이 생길 두 끝 모두에서 같은 부호끼리 겹쳐야 하기 때문이다.",
      keySteps: [
        "① 무슨 반응인가: 서로 다른 두 분자(예: 디엔 + 알켄)가 가까이 와서, 두 분자의 끝 탄소끼리 새 σ결합 2개를 동시에 만들며 고리 1개가 되는 반응입니다. 중간체 없이 한 단계로 끝나는 '협동' 반응이고, 전자 이동이 고리 모양으로 일어나서 페리고리 반응이라고 부릅니다.",
        "② [4+2], [2+2]의 숫자: 각 분자에서 반응에 참여하는 π전자(또는 탄소) 수입니다. [4+2]는 디엔 4개 + 알켄 2개 = 6π 전자(=4n+2, n=1). [2+2]는 알켄 2개 + 알켄 2개 = 4π 전자(=4n, n=1).",
        "③ HOMO와 LUMO가 왜 나오나: 두 분자가 결합하려면 한 분자의 전자(가장 높은 전자가 든 오비탈 = HOMO)가 다른 분자의 빈 오비탈 중 가장 낮은 것(LUMO)으로 건너가야 합니다. 그래서 '분자 A의 HOMO + 분자 B의 LUMO'가 만나는 모습만 보면 됩니다.",
        "④ 겹침 조건: 새 결합이 생길 두 곳(양 끝 탄소)에서 오비탈의 부호가 모두 같아야 합니다(+와 +, −와 −). 이렇게 같은 부호끼리 겹치면 결합이 만들어지고, 한 곳이라도 부호가 다르면(+와 −) 서로 상쇄되어 그 반응은 일어나지 않습니다(금지). 또 두 분자가 각각 한쪽 면(같은 면)에서만 결합하는 것을 suprafacial–suprafacial이라 하며, 이 문제의 규칙은 이 조건을 전제로 합니다.",
        "⑤ 열에서 [4+2](6π) 허용: 디엔의 HOMO(ψ₂)는 양 끝이 (+, −)이고, 알켄의 LUMO(π*)도 양 끝이 (+, −)입니다. 두 끝 모두 같은 부호끼리 만나므로 가열만으로 반응합니다(디일스–알더).",
        "⑥ 열에서 [2+2](4π) 금지: 바닥상태 알켄 A의 HOMO(π)는 양 끝이 (+, +), 알켄 B의 LUMO(π*)는 (+, −)입니다. 한 끝은 +와 +로 맞지만 다른 끝은 +와 −로 어긋나서 열에서는 일어나지 않습니다.",
        "⑦ 빛에서 [2+2](4π) 허용: 빛을 받으면 알켄 A의 전자 하나가 π에서 π*로 올라가고, 이제 A의 HOMO가 π*가 되어 양 끝이 (+, −)입니다. B의 LUMO(π*)도 (+, −)라서 두 끝이 모두 맞아 광화학적으로 일어납니다.",
        "⑧ 한 줄 규칙: 양쪽 π계가 각각 같은 면으로 결합하는(suprafacial–suprafacial) 협동 반응에서 참여하는 π전자 수가 4n+2개면 열, 4n개면 빛에서 허용됩니다. 시험에서는 먼저 전자 수를 세고(6개? 4개?), 열인지 빛인지 정한 뒤, 그 근거로 HOMO와 LUMO의 양 끝 부호를 씁니다."
      ],
      mechImg: "img/m_2024_7.svg",
      modelAnswer: [
        "<b>[정의]</b> 고리화 첨가 반응(cycloaddition)은 두 개의 π계(불포화 분자)가 한 단계(협동적)로 결합하여 두 개의 새로운 σ결합과 하나의 고리를 만드는 페리고리 반응이다.",
        "<b>[원리]</b> 협동적 고리화 첨가가 양쪽 π계 모두 같은 면으로 결합(suprafacial–suprafacial)하며 일어나려면, 한 분자의 HOMO와 다른 분자의 LUMO가 새 결합이 생기는 두 끝 모두에서 같은 위상(부호)으로 겹쳐야 한다. 겹침이 한 곳이라도 어긋나면 해당 조건에서는 대칭 금지된다.",
        "<b>[4n+2 → 열]</b> [4+2] Diels–Alder(6π): 디엔의 HOMO(ψ₂)의 양 끝은 (+, −), 친디엔체의 LUMO(π*)의 양 끝도 (+, −)이므로 두 곳 모두 위상이 일치하여 열(Δ)에서 허용된다.",
        "<b>[4n → 빛]</b> [2+2](4π): 바닥상태에서는 에텐의 HOMO(π, 양 끝 (+, +))와 상대 에텐의 LUMO(π*, 양 끝 (+, −))의 위상이 한 곳에서 어긋나 열에서는 금지된다. 빛(hν)을 쬐면 전자가 π에서 π*로 올라가 들뜬 분자의 HOMO가 π*(양 끝 (+, −))가 되어 상대 LUMO와 두 곳 모두 일치하므로 광화학적으로 허용된다.",
        "<b>[결론]</b> 양쪽 π계가 각각 같은 면으로 결합하는(suprafacial–suprafacial) 협동적 고리화 첨가에서 π전자 수가 4n+2이면 열반응, 4n이면 광반응에서 허용된다."
      ],      traps: "전자고리화(단분자 콘/디스)와 고리화 첨가(이분자 HOMO-LUMO [4+2]/[2+2])를 혼동하지 말 것.",
      checkItems: ["HOMO–LUMO 상호작용(같은 위상)", "4n+2 [4+2] 열적 허용", "4n [2+2] 광화학적 허용"]
    },
    {
      id: "q2024_8",
      tier: 2,
      years: ["2024(손승환)"],
      chapter: "25·26장",
      type: "essay",
      promptTitle: "2024-8 [보충] · 아미노산 구조 보고 이름 맞추기",
      badges: ["2024 타교수 보충"],
      provenance: "원본 확인",
      textbookRef: "26-1 아미노산의 구조와 이름 (표 26-1)",
      qImg: "img/q_2024_8.png",
      qText: "그림에 주어진 5개 아미노산의 이름을 순서대로 적으시오.",
      hint: "곁사슬(R기)을 확인하세요: –CH₂OH, –CH₂(p-OH-Ph), –(CH₂)₄NH₂, –CH₂SH, –H.",
      answerSummary: "왼쪽부터 순서대로: ① Serine (Ser)  ② Tyrosine (Tyr)  ③ Lysine (Lys)  ④ Cysteine (Cys)  ⑤ Glycine (Gly)",
      keySteps: [
        "–CH₂OH → Serine",
        "–CH₂–C₆H₄–OH → Tyrosine",
        "–(CH₂)₄NH₂ → Lysine",
        "–CH₂SH → Cysteine",
        "–H → Glycine (유일한 비키랄 아미노산)"
      ],
      mechImg: null,
      traps: "Cysteine(–CH₂SH)은 곁사슬 S의 원자번호 때문에 L-형이지만 입체배치가 (R)임. Glycine은 α-탄소에 H가 2개여서 비키랄임.",
      checkItems: ["Ser (–CH₂OH) / Tyr (페놀)", "Lys (4탄소 아민)", "Cys (티올) / Gly (–H)"]
    },
    {
      id: "q2024_5_5",
      tier: 2,
      years: ["2024(손승환)"],
      chapter: "24장",
      type: "essay",
      promptTitle: "2024-5(5) [보충] · Sandmeyer 반응 설명",
      badges: ["2024 타교수 보충"],
      provenance: "원본 확인",
      textbookRef: "24-8 아릴아민의 반응: 다이아조늄염과 Sandmeyer 반응",
      qImg: null,
      qText: "Sandmeyer 반응에 대해 출발물, 시약, 중간체, 생성물을 포함해 설명하시오.",
      hint: "아릴아민(ArNH₂) → NaNO₂, HCl/H₂SO₄(0~5 °C) → 아릴 다이아조늄염(ArN₂⁺) → CuX.",
      answerSummary: "1차 아릴아민(ArNH₂)을 NaNO₂, 강산(0~5 °C)으로 처리해 아릴 다이아조늄염(Ar–N₂⁺ X⁻)을 만든 뒤, Cu(I) 염(CuCl, CuBr, CuCN)과 반응시켜 N₂ 기체가 빠지면서 아릴 고리에 –Cl, –Br, –CN을 도입하는 반응.",
      keySteps: [
        "디아조화: ArNH₂ + NaNO₂ + HCl (0~5 °C) → Ar–N₂⁺ Cl⁻",
        "CuCl / CuBr / CuCN 처리 → Ar–Cl / Ar–Br / Ar–CN + N₂↑"
      ],
      mechImg: "img/m_2024_5_5.svg",
      traps: "참고: Ar–I는 KI, Ar–F는 HBF₄(Schiemann), Ar–OH는 H₂O 가열, Ar–H는 H₃PO₂ 사용.",
      checkItems: ["아릴 다이아조늄염(ArN₂⁺) 생성", "CuX (CuCl, CuBr, CuCN)", "N₂ 이탈 후 치환"]
    },
    {
      id: "q2024_1",
      tier: 2,
      years: ["2024(손승환)"],
      chapter: "24장",
      type: "essay",
      promptTitle: "2024-1 [보충] · 헤테로고리 및 아민 구조 그리기",
      badges: ["2024 타교수 보충"],
      provenance: "원본 확인",
      textbookRef: "24-1·24-9 아민 명명법 및 헤테로고리 아민",
      qImg: null,
      qText: "다음 화합물의 구조를 그리시오: (a) 1,4-butanediamine  (b) imidazole  (c) quinoline  (d) indole  (e) 4-amino-2-butanone",
      hint: "5원환 N 2개(imidazole), 벤젠+피리딘(quinoline), 벤젠+피롤(indole) 구조를 떠올리세요.",
      answerSummary: "(a) H₂N–(CH₂)₄–NH₂  (b) 1,3-위치에 N이 2개 있는 방향족 5원환  (c) 벤젠+피리딘 접합 이고리(N은 1번 위치)  (d) 벤젠+피롤 접합 이고리(NH는 1번 위치)  (e) H₂N–CH₂–CH₂–CO–CH₃",
      keySteps: [
        "(a) 1,4-뷰테인다이아민: 탄소 4개 사슬의 양 끝(1번, 4번 탄소)에 –NH₂가 하나씩 붙습니다. (e) 4-아미노-2-뷰탄온: 탄소 4개 사슬에서 2번 탄소가 C=O(케톤), 4번 탄소에 –NH₂입니다.",
        "(b) imidazole: 5원환 고리에 N이 2개 있고, 두 N이 탄소 하나를 사이에 두고 1번·3번 자리에 있습니다. 1번 N에만 H가 붙고(NH), 3번 N은 이중결합(=N–)입니다.",
        "(c) quinoline: 벤젠 고리와 피리딘 고리(N이 든 6원환)가 한 변을 같이 쓰며 붙은 구조로, N은 붙은 변 바로 옆(1번 자리)입니다. (d) indole: 벤젠 고리와 피롤 고리(NH가 든 5원환)가 붙은 구조로, NH가 붙은 변 바로 옆에 있습니다.",
        "구별법: 고리에 든 N의 개수(1개/2개)와 고리 크기(5원환/6원환)를 먼저 세면 pyrrole·pyridine·pyrimidine·imidazole이 섞이지 않습니다."
      ],
      mechImg: "img/m_2024_1.svg",
      traps: "Pyrrole(5원환 N 1개), Pyridine(6원환 N 1개), Pyrimidine(6원환 1,3-N)도 함께 구별할 것.",
      checkItems: ["imidazole (5원환 1,3-N)", "quinoline (6+6) vs indole (6+5)", "IUPAC 아민 명명(a, e)"]
    },

    // === 3층: 예상 문제 10선 (35쪽 해설집 Part 3) ===
    {
      id: "qexp_1",
      orderImg: "img/o_qexp_1.png",
      tier: 3,
      years: ["예상"],
      chapter: "23장",
      type: "mechanism",
      promptTitle: "예상 1 · 반응·메커니즘",
      badges: ["예상 10선", "23-7 Claisen"],
      provenance: "AI 풀이",
      textbookRef: "23-7 Claisen 축합 (p.850~851)",
      qImg: null,
      qText: "ethyl acetate 2분자를 NaOEt/EtOH로 처리하고 H₃O⁺로 마무리할 때 생성물·메커니즘을 쓰고, NaOEt가 1당량 이상 필요한 이유를 서술하시오.",
      hint: "사면체 중간체에서 –OEt가 이탈한 뒤 생성물 β-케토 에스터(pKa≈11)가 탈양성자화됩니다.",
      answerSummary: "ethyl acetoacetate. 생성된 β-케토 에스터(pKa≈11)가 EtO⁻에 의해 비가역적으로 탈양성자화되는 것이 평형 추진력이므로 염기가 1당량 이상 필요.",
      keySteps: [
        "에놀레이트 형성 → 2번째 ethyl acetate C=O 공격 → 사면체 중간체",
        "EtO⁻ 이탈 → ethyl acetoacetate",
        "EtO⁻로 두 C=O 사이 α-H 비가역 탈양성자화 → H₃O⁺ 산 처리로 복원"
      ],
      mechImg: "img/m_exp_1.png",
      traps: "α-H가 1개뿐인 에스터는 마지막 탈양성자화가 안 되어 Claisen 축합이 잘 일어나지 않음.",
      checkItems: ["사면체 중간체 → –OEt 이탈", "마지막 비가역 탈양성자화(1당량 이유)", "H₃O⁺ 마무리"]
    },
    {
      id: "qexp_2",
      tier: 3,
      years: ["예상"],
      chapter: "22장",
      type: "mechanism",
      promptTitle: "예상 2 · 역합성",
      badges: ["예상 10선", "22-7"],
      provenance: "AI 풀이",
      textbookRef: "22-7 아세토아세트산 에스터 합성 (p.823~824)",
      qImg: null,
      qText: "ethyl acetoacetate로부터 2-hexanone을 합성하는 과정을 쓰시오.",
      hint: "CH₃CO–CH₂–R 에서 R기(propyl)를 찾아 R–Br로 알킬화한 뒤 가수분해·탈카복실화하세요.",
      answerSummary: "1. NaOEt, EtOH  2. CH₃CH₂CH₂Br  3. H₃O⁺, 가열 (가수분해 + 탈카복실화)",
      keySteps: [
        "2-hexanone = CH₃CO–CH₂–(CH₂CH₂CH₃) → 1-bromopropane 도입",
        "H₃O⁺, 가열 시 6원 고리 TS로 CO₂ 이탈"
      ],
      mechImg: "img/m_exp_2.png",
      traps: "탄소 수 실수 주의: 2-hexanone(6탄소) = 아세톤 골격(3탄소) + R(3탄소, propyl).",
      checkItems: ["R = propyl 도출", "NaOEt + PrBr 알킬화", "H₃O⁺, 가열 탈카복실화"]
    },
    {
      id: "qexp_3",
      tier: 3,
      years: ["예상"],
      chapter: "23장",
      type: "mechanism",
      promptTitle: "예상 3 · 반응·메커니즘",
      badges: ["예상 10선", "출제 1순위"],
      provenance: "AI 풀이",
      textbookRef: "23-12 Robinson 고리화 (p.860)",
      qImg: null,
      qText: "cyclohexanone과 methyl vinyl ketone(MVK)을 NaOH 존재 하에 가열할 때 생기는 이고리 엔온을 그리고, 두 단계 반응의 이름을 쓰시오.",
      hint: "2023-6(4) Michael 첨가 + 2025-32 분자 내 알돌이 결합된 반응입니다.",
      answerSummary: "① Michael 첨가(→ 1,5-다이케톤)  ② 분자 내 알돌 + 탈수 → Δ¹⁽⁹⁾-2-octalone",
      keySteps: [
        "<b>[1단계 Michael 첨가]</b> ① OH⁻(염기)가 cyclohexanone의 α-탄소에 붙은 H를 떼어 에놀레이트(α-탄소가 음전하)를 만든다.",
        "② 에놀레이트의 α-탄소(전자 주는 쪽)가 MVK의 β-탄소(C=C 끝 CH₂, 전자 받는 쪽)를 공격한다. MVK의 C=C 전자는 C=O 쪽으로 밀려 MVK 쪽 O가 음전하를 가진 새 에놀레이트가 된다. (1,4-첨가 = 짝지음 첨가)",
        "③ MVK 쪽 에놀레이트의 α-탄소가 물에서 H⁺를 받아 케톤으로 돌아온다 → 1,5-다이케톤 2-(3-oxobutyl)cyclohexanone. 이것이 Michael 생성물이다.",
        "<b>[2단계 분자 내 알돌 + 탈수]</b> ④ OH⁻가 사슬 끝 CH₃(MVK에서 온 메틸 케톤의 CH₃)의 α-H를 뗀다 → 사슬 끝 에놀레이트. 이 CH₃를 고르는 이유: 고리 C=O 탄소를 공격했을 때 <b>6원환</b>이 되는 유일한 자리이기 때문(다른 α-H를 쓰면 4원환·8원환 등 불안정한 고리).",
        "⑤ 사슬 끝 탄소 음이온(전자 주는 쪽)이 고리의 C=O 탄소(전자 받는 쪽)를 공격해 새 C–C 결합을 만들고, C=O 전자는 O로 올라가 알콕사이드(O⁻)가 된다 → 6원환 두 개가 붙은 이고리 골격.",
        "⑥ 알콕사이드 O⁻가 물에서 H⁺를 받는다 → β-hydroxy ketone(알돌 생성물: C=O에서 두 칸 떨어진 β-탄소에 OH).",
        "⑦ 가열 조건에서 OH⁻가 C=O와 C–OH 사이 탄소(C1)의 α-H를 뗀다 → 에놀레이트.",
        "⑧ 에놀레이트 전자가 C1–C8a 사이로 밀려 들어와 C=C를 만들고, 동시에 OH⁻가 떨어진다(E1cB 탈수: 짝염기를 먼저 만든 뒤 이탈기가 나감) → C=C와 C=O가 공액된 Δ¹⁽⁹⁾-2-octalone. OH⁻는 다시 나오므로 촉매처럼 쓰인다."
      ],
      modelAnswer: [
        "생성물: Δ¹⁽⁹⁾-2-octalone (4,4a,5,6,7,8-hexahydronaphthalen-2(3H)-one) — 두 6원환이 붙은 구조, C=O(C2)와 C=C(C1=C8a, 고리 접합 탄소)가 공액.",
        "반응 이름: ① Michael 첨가 ② 분자 내 알돌 축합(알돌 첨가 + E1cB 탈수). 두 반응을 합쳐 Robinson 고리화(Robinson annulation)라고 한다.",
        "① Michael 첨가: OH⁻가 cyclohexanone α-H를 떼어 만든 에놀레이트가 MVK의 β-탄소를 공격(1,4-첨가) → 양성자화 → 1,5-다이케톤 2-(3-oxobutyl)cyclohexanone.",
        "② 분자 내 알돌: OH⁻가 사슬 끝 CH₃의 α-H를 떼고, 그 탄소 음이온이 고리 C=O 탄소를 공격해 6원환 형성 → β-hydroxy ketone.",
        "③ 탈수: 가열하면 OH⁻가 C1의 α-H를 떼고, 에놀레이트가 OH⁻를 밀어내며(E1cB) C=C 생성 → α,β-불포화 케톤(이고리 엔온)."
      ],
      mechImg: "img/m_exp_3.png",
      traps: "① 두 단계 반응 이름(Michael 첨가 → 분자 내 알돌 축합)을 모두 쓸 것. ② Michael은 MVK의 C=O 탄소가 아니라 <b>β-탄소</b>를 공격(1,4-첨가). ③ 알돌은 사슬 끝 CH₃가 고리 C=O를 공격해야 6원환 — 다른 α-H를 고르면 고리 크기가 틀림. ④ 이중결합은 C=O와 공액되는 C1=C8a(고리 접합 탄소 쪽)에 그린다. 탈수 전 β-hydroxy ketone에서 멈추면 감점.",
      checkItems: ["1단계 Michael 첨가(1,5-다이케톤)", "2단계 분자 내 알돌+탈수", "Δ¹⁽⁹⁾-2-octalone 이중결합 위치"]
    },
    {
      id: "qexp_4",
      orderImg: "img/o_qexp_4.png",
      tier: 3,
      years: ["예상"],
      chapter: "24장",
      type: "mechanism",
      promptTitle: "예상 4 · 반응·메커니즘 비교",
      badges: ["예상 10선", "24-6 Hofmann"],
      provenance: "AI 풀이",
      textbookRef: "24-6 Hofmann 및 Curtius 자리옮김 (p.893~896)",
      qImg: null,
      qText: "benzamide를 Br₂, NaOH 수용액으로 처리해 aniline을 얻는 메커니즘을 쓰고, Curtius 자리옮김과의 공통점·차이점을 쓰시오.",
      hint: "N-bromoamide → 탈양성자화 → 페닐기 이동 + Br⁻ 이탈 → isocyanate → CO₂ 이탈.",
      answerSummary: "공통점: isocyanate 중간체 경유, R기 입체배치 유지하며 C→N 이동, 탄소 1개 줄어든 1차 아민 생성.  차이점: Hofmann은 1차 아마이드+Br₂/NaOH(이탈기 Br⁻), Curtius는 acyl azide 가열(이탈기 N₂).  ※ 이름이 같은 Hofmann 제거는 아민 → 알켄(E2)으로 전혀 다른 반응.",
      keySteps: [
        "<b>[A. Hofmann 자리옮김: benzamide → aniline]</b> ① OH⁻가 아마이드 N에 붙은 H 하나를 뗀다 → 아마이드 음이온(N⁻). 아마이드 N–H는 옆 C=O가 음전하를 나눠 받아 줘서 일반 아민 N–H보다 산성이 강하다.",
        "② 아마이드 음이온의 N(전자 주는 쪽)이 Br₂의 Br 하나를 공격하고, Br–Br 결합 전자는 다른 Br이 가져가 Br⁻로 떨어진다 → N-bromoamide (Ph–CO–NHBr).",
        "③ OH⁻가 N에 남은 두 번째 H를 뗀다 → N-bromoamide 음이온. 이번 H는 C=O와 Br 둘 다 전자를 끌어가므로 ①보다 더 쉽게 떨어진다. (그래서 출발물은 N–H가 2개인 1차 아마이드여야 한다)",
        "④ <b>자리옮김(핵심)</b>: 카보닐 탄소에 붙어 있던 페닐기가 결합 전자쌍을 가진 채 N으로 옮겨 가고, 동시에 N–Br 결합 전자를 Br이 가져가 Br⁻로 떨어진다 → phenyl isocyanate (Ph–N=C=O). 페닐기는 붙어 있던 면 그대로 옮겨 가므로 입체배치가 유지된다.",
        "⑤ OH⁻(또는 물)가 isocyanate의 가운데 탄소(N과 O 사이, 전자가 부족한 쪽)를 공격하고, 생긴 N⁻가 물에서 H⁺를 받는다 → carbamic acid (Ph–NH–COOH).",
        "⑥ carbamic acid는 불안정해서 저절로 CO₂를 내놓는다(탈카복실화) → aniline (Ph–NH₂). 원래 C=O 탄소가 CO₂로 빠져나가므로 생성물은 출발물보다 탄소가 1개 적다.",
        "<b>[B. Curtius 자리옮김: benzoic acid → aniline]</b> ① SOCl₂가 카복실산의 OH를 Cl로 바꾼다 → benzoyl chloride (Ph–COCl). OH⁻는 나쁜 이탈기라서 먼저 좋은 이탈기(Cl⁻)로 바꾸는 단계.",
        "② 아자이드 이온 N₃⁻(전자 주는 쪽)가 산염화물의 C=O 탄소를 공격해 사면체 중간체를 만들고, C=O가 다시 생기면서 Cl⁻가 떨어진다(친핵성 아실 치환) → benzoyl azide (Ph–CO–N=N⁺=N⁻, acyl azide).",
        "③ <b>자리옮김(핵심, 가열)</b>: 페닐기가 결합 전자쌍을 가진 채 카보닐 탄소에서 N으로 옮겨 가고, 동시에 N₂ 기체가 떨어진다 → phenyl isocyanate (Ph–N=C=O). N₂는 아주 안정한 기체라 염기 없이 가열만으로 빠진다. 입체배치 유지.",
        "④ 물이 isocyanate 가운데 탄소를 공격 → 양성자 이동 → carbamic acid → 저절로 CO₂ 이탈 → aniline. (여기부터는 Hofmann ⑤⑥과 똑같다)",
        "<b>요점</b>: A와 B는 <b>isocyanate 이후가 완전히 같다</b>. 다른 것은 isocyanate를 만들기 전 N에 무엇을 붙여 두었다가 떨어뜨리느냐 — Hofmann은 Br(→Br⁻, 염기 조건), Curtius는 N₂(→N₂ 기체, 가열).",
        "Curtius 전체 그림 (2023-6(9)과 같은 반응)" + "<div class=\"img-box\" onclick=\"openZoom('img/m_2023_6_9.png')\" style=\"margin:8px 0;cursor:zoom-in;\"><img src=\"img/m_2023_6_9.png\" alt=\"Curtius 자리옮김 메커니즘\" style=\"max-width:100%;\" /><div class=\"img-cap\">🔍 Curtius 자리옮김 메커니즘 (누르면 확대)</div></div>",
        "<b>[C. Hofmann 제거: 아민 → 알켄] — 이름만 같고 전혀 다른 반응</b> ① 아민 N의 비공유 전자쌍이 CH₃I의 탄소를 공격하고 I⁻가 떨어진다(SN2). 이것을 과량 CH₃I로 세 번 반복(중간에 N–H의 H⁺는 빠짐) → 4차 암모늄 아이오다이드 R–N⁺(CH₃)₃ I⁻ (완전 메틸화).",
        "② Ag₂O, H₂O를 넣으면 Ag⁺가 I⁻와 만나 AgI로 가라앉고, 짝이온이 OH⁻로 바뀐다 → 4차 암모늄 수산화물 R–N⁺(CH₃)₃ OH⁻. (E2를 일으킬 염기 OH⁻를 바로 옆에 붙여 두는 단계)",
        "③ <b>가열 → E2 제거</b>: OH⁻가 N⁺가 붙은 탄소의 바로 옆 탄소(β-탄소)의 H를 떼고, 그 C–H 결합 전자가 C=C를 만들며, 동시에 –N⁺(CH₃)₃가 중성 N(CH₃)₃로 떨어진다 → 알켄 + N(CH₃)₃ + H₂O. β-H와 N⁺은 서로 반대편 일직선(anti-periplanar)이어야 한다.",
        "④ <b>방향(Hofmann 규칙)</b>: β-H가 여러 곳이면 <b>덜 치환된 알켄</b>이 주생성물. 이유: –N⁺(CH₃)₃가 크고 이탈 능력이 약해서, OH⁻가 덜 붐비고 산성이 상대적으로 큰 바깥쪽(CH₃ 등)의 β-H를 뗀다. (보통 E2의 Zaitsev 규칙 = 더 치환된 알켄과 반대)",
        "Hofmann 제거 전체 그림 (2023-6(7) cyclohexylamine → cyclohexene)" + "<div class=\"img-box\" onclick=\"openZoom('img/m_2023_6_7.png')\" style=\"margin:8px 0;cursor:zoom-in;\"><img src=\"img/m_2023_6_7.png\" alt=\"Hofmann 제거 메커니즘\" style=\"max-width:100%;\" /><div class=\"img-cap\">🔍 Hofmann 제거 메커니즘 (누르면 확대)</div></div>",
        "<b>[세 반응 한눈에 비교]</b>" + "<table class=\"cmp\"><tr><th></th><th>Hofmann 자리옮김</th><th>Curtius 자리옮김</th><th>Hofmann 제거</th></tr><tr><td>출발물</td><td>1차 아마이드 R–CONH₂ (N–H 2개 필요)</td><td>카복실산 R–COOH → 산염화물 → acyl azide R–CON₃</td><td>아민 (1차·2차·3차 모두 가능)</td></tr><tr><td>시약</td><td>Br₂, NaOH, H₂O (염기성)</td><td>① SOCl₂ ② NaN₃ ③ 가열 ④ H₂O</td><td>① CH₃I 과량 ② Ag₂O, H₂O ③ 가열</td></tr><tr><td>핵심 중간체</td><td>N-bromoamide → <b>isocyanate</b></td><td>acyl azide → <b>isocyanate</b></td><td><b>4차 암모늄</b> 수산화물 –N⁺(CH₃)₃ OH⁻</td></tr><tr><td>떠나는 것(이탈기)</td><td>Br⁻</td><td>N₂ (기체)</td><td>N(CH₃)₃ (중성 3차 아민)</td></tr><tr><td>핵심 단계</td><td>R이 C→N으로 이동 + Br⁻ 이탈 (동시)</td><td>R이 C→N으로 이동 + N₂ 이탈 (동시)</td><td>OH⁻가 β-H를 떼며 E2 제거</td></tr><tr><td>생성물</td><td>1차 아민 R–NH₂ + CO₂</td><td>1차 아민 R–NH₂ + CO₂ + N₂</td><td><b>알켄</b> (덜 치환된 쪽, Hofmann 규칙)</td></tr><tr><td>탄소 수</td><td>1개 줄어듦 (C=O 탄소가 CO₂로)</td><td>1개 줄어듦 (C=O 탄소가 CO₂로)</td><td>골격 탄소 그대로, N이 빠짐</td></tr><tr><td>입체화학</td><td>이동하는 R의 배치 유지</td><td>이동하는 R의 배치 유지</td><td>anti-periplanar(β-H와 N⁺이 반대편 일직선)</td></tr></table>"
      ],
      mechImg: "img/m_exp_4.png",
      modelAnswer: [
        "메커니즘: ① OH⁻가 N–H 제거 → ② N⁻가 Br₂ 공격, Br⁻ 이탈 → N-bromoamide ③ OH⁻가 두 번째 N–H 제거 ④ 페닐기가 C→N 이동하며 Br⁻ 이탈 → phenyl isocyanate ⑤ OH⁻/H₂O 첨가 → carbamic acid ⑥ −CO₂ → aniline.",
        "공통점: 둘 다 isocyanate(R–N=C=O)를 거치고, R기가 입체배치를 유지한 채 카보닐 탄소에서 N으로 이동하며, C=O 탄소가 CO₂로 빠져 탄소가 1개 적은 1차 아민이 생긴다.",
        "차이점: Hofmann은 1차 아마이드 + Br₂/NaOH(염기 조건), 이탈기 Br⁻. Curtius는 acyl azide(카복실산 → SOCl₂ → NaN₃)를 가열, 이탈기 N₂ 기체 — 염기·할로젠 없이 진행.",
        "(구분) Hofmann 제거는 아민 → 과량 CH₃I → Ag₂O → 가열(E2)로 덜 치환된 알켄을 만드는 반응으로, 자리옮김이 아니다."
      ],
      traps: "① Hofmann 제거(4차 암모늄염 → 알켄, E2, 덜 치환된 알켄)와 Hofmann 자리옮김(아마이드 → 탄소 1개 적은 1차 아민)을 절대 혼동하지 말 것. ② 자리옮김에서 이동하는 것은 R(페닐)기이고 떠나는 것은 Br⁻(Hofmann)/N₂(Curtius) — 이동과 이탈이 동시. ③ 생성 아민은 탄소가 1개 적다(벤즈아마이드 C7 → 아닐린 C6). ④ 'NH₃ 없이' 조건이면 Curtius.",
      checkItems: ["N-bromoamide 중간체", "페닐 이동 + Br⁻ 이탈 → isocyanate", "Curtius: acyl azide 가열, N₂ 이탈", "공통점(isocyanate·C 1개 감소·배치 유지)", "Hofmann 제거(아민→알켄, E2)와 구분"]
    },
    {
      id: "qexp_5",
      orderImg: "img/o_qexp_5.png",
      tier: 3,
      years: ["예상"],
      chapter: "30장",
      type: "mechanism",
      promptTitle: "예상 5 · 반응·메커니즘",
      badges: ["예상 10선", "30-8 Claisen"],
      provenance: "AI 풀이",
      textbookRef: "30-8 Claisen 자리옮김 (p.1130~1131)",
      qImg: null,
      qText: "allyl phenyl ether를 250 °C로 가열했을 때의 생성물과 메커니즘을 쓰시오.",
      hint: "O가 포함된 [3,3] 시그마결합 자리옮김 후 방향족성을 회복하는 호변이성질화가 일어납니다.",
      answerSummary: "o-allylphenol (2-allylphenol). [3,3] 자리옮김으로 cyclohexadienone 중간체 → 호변이성질화로 방향족성 회복.",
      keySteps: [
        "6원 고리 전이상태, 굽은 화살표 3개 순환 → 6-allyl-2,4-cyclohexadienone",
        "케토-엔올 호변이성질화로 방향족 고리 회복 → 2-allylphenol"
      ],
      mechImg: "img/m_exp_5.png",
      traps: "자리옮김 직후 생성물(cyclohexadienone)에서 멈추지 말고 반드시 호변이성질화로 페놀까지 그려야 함.",
      checkItems: ["[3,3] 화살표 3개", "cyclohexadienone 중간체", "호변이성질화 → o-allylphenol"]
    },
    {
      id: "qexp_6",
      tier: 3,
      years: ["예상"],
      chapter: "30장",
      type: "mechanism",
      promptTitle: "예상 6 · 고리화 입체화학",
      badges: ["예상 10선", "30-9 입체화학"],
      provenance: "AI 풀이",
      textbookRef: "30-2~30-4 · 표 30-4 (p.1119~1132)",
      qImg: null,
      qText: "(2E,4Z,6E)-2,4,6-octatriene을 (a) 가열, (b) 빛을 쪼였을 때 생기는 5,6-dimethyl-1,3-cyclohexadiene의 입체화학(cis/trans)과 근거를 쓰시오.",
      hint: "6전자(4n+2) 계: 열 = 디스로테이션, 빛 = 콘로테이션.",
      answerSummary: "(a) 가열 → 디스로테이션 → cis-5,6-dimethyl  |  (b) 빛(hν) → 콘로테이션 → trans-5,6-dimethyl",
      keySteps: [
        "먼저 출발 물질을 봅니다: 양 끝 이중결합이 모두 E라서, 닫히기 직전 모양에서 양 끝의 CH₃ 두 개가 모두 고리 바깥쪽을 향합니다. 이 두 끝 탄소끼리 새 σ결합을 만들어 6원환이 됩니다.",
        "열(Δ): 전자 6개(6π) 계의 바닥상태 HOMO는 ψ₃이고, 양 끝 p 오비탈의 부호가 서로 같습니다. 같은 부호끼리 겹치려면 두 끝이 서로 반대 방향으로 돌아야 하므로 디스로테이션이고, 두 CH₃가 고리의 같은 쪽을 향해 cis-5,6-다이메틸이 됩니다.",
        "빛(hν): 전자 하나가 위 오비탈로 올라가 HOMO가 ψ₄로 바뀌고, 양 끝 부호가 서로 반대가 됩니다. 이때는 두 끝이 같은 방향으로 돌아야 겹치므로 콘로테이션이고, 두 CH₃가 서로 반대쪽을 향해 trans-5,6-다이메틸이 됩니다.",
        "6π는 4π(2024-6)와 정반대입니다: 4π는 열=콘로, 6π는 열=디스로. 문제에서 전자 수(4n인지 4n+2인지)부터 세세요."
      ],
      mechImg: "img/m_exp_6.svg",
      traps: "Tab 2의 전자고리화 판정기에서 4n과 4n+2를 함께 반복 연습하세요.",
      checkItems: ["6π(4n+2) 구분", "열=디스(cis) / 빛=콘(trans)", "HOMO/LUMO 대칭 근거"]
    },
    {
      id: "qexp_7",
      tier: 3,
      years: ["예상"],
      chapter: "24장",
      type: "order",
      promptTitle: "예상 7 · 순서 배열",
      badges: ["예상 10선", "24-3·24-4"],
      provenance: "AI 풀이",
      textbookRef: "24-3·24-4 아민의 염기도 (p.883, p.886)",
      qImg: null,
      qText: "염기도가 증가하는 순서(약→강)로 나열하고 이유를 적으시오: aniline, p-nitroaniline, p-methylaniline(p-toluidine), cyclohexylamine, acetamide",
      hint: "N 비공유전자쌍의 비편재화(공명) 정도와 고리 치환기(EWG vs EDG)를 비교하세요.",
      answerSummary: "acetamide < p-nitroaniline < aniline < p-toluidine < cyclohexylamine",
      keySteps: [
        "아마이드: N 비공유전자쌍이 C=O로 공명 → 거의 염기성 없음.",
        "아릴아민: N 전자쌍이 벤젠 고리로 비편재화(알킬아민보다 약 10⁶배 약함). EWG(–NO₂)는 더 약하게, EDG(–CH₃)는 더 강하게."
      ],
      mechImg: "img/m_exp_7.svg",
      traps: "비교 기준은 짝산(암모늄 이온)의 pKa: 클수록 강한 염기 (cyclohexylamine ≈ 10.6, aniline ≈ 4.6).",
      checkItems: ["아마이드 최소 염기성", "아릴아민 EWG < 무치환 < EDG", "알킬아민 최대 염기성"]
    },
    {
      id: "qexp_8",
      tier: 3,
      years: ["예상"],
      chapter: "23장",
      type: "mechanism",
      promptTitle: "예상 8 · 반응·메커니즘",
      badges: ["예상 10선", "23-5 혼합 알돌"],
      provenance: "AI 풀이",
      textbookRef: "23-5 혼합 알돌 반응 (p.848)",
      qImg: null,
      qText: "benzaldehyde 2당량과 acetone 1당량을 NaOH/EtOH에서 반응시킬 때 생성물을 쓰고, benzaldehyde끼리 반응하지 않는 이유를 설명하시오.",
      hint: "benzaldehyde에는 α-수소가 없습니다.",
      answerSummary: "dibenzalacetone. benzaldehyde는 α-H가 없어 에놀레이트를 만들 수 없고 친전자체로만 작용하므로 혼합 알돌이 깨끗하게 단일 생성물을 준다.",
      keySteps: [
        "acetone 양쪽 메틸기에서 2회 알돌 축합 + 탈수 → dibenzalacetone",
        "benzaldehyde는 α-H 부재 → 자가 축합 불가"
      ],
      mechImg: "img/m_exp_8.png",
      traps: "2당량 조건이므로 양쪽 모두 축합된 dibenzalacetone을 그려야 함.",
      checkItems: ["dibenzalacetone 구조", "α-H 부재(친전자체 전용)", "자가 축합 불가 설명"]
    },
    {
      id: "qexp_9",
      tier: 3,
      years: ["예상"],
      chapter: "25·26장",
      type: "essay",
      promptTitle: "예상 9 · 비환원당 판별 & 변광회전(mutarotation) 정의",
      badges: ["예상 10선", "25장 서술"],
      provenance: "AI 풀이",
      textbookRef: "25-5·25-6·25-8 (p.941~955)",
      qImg: null,
      qText: "(1) maltose, lactose, cellobiose, sucrose 중 비환원당을 고르고 이유를 쓰시오. (2) 변광회전(mutarotation)이란?",
      hint: "아노머 탄소가 자유 헤미아세탈인지, 아니면 두 아노머 탄소가 서로 묶여 아세탈이 되었는지 확인하세요.",
      answerSummary: "(1) sucrose: glucose C1과 fructose C2(두 아노머 탄소)가 서로 결합해 자유 헤미아세탈이 없음 → 열린사슬 알데하이드가 안 생겨 Tollens/Benedict 음성. (2) 순수한 α- 또는 β-D-glucopyranose를 물에 녹이면 열린사슬 알데하이드를 거쳐 서로 바뀌어, 비선광도가 평형값(+52.6°, α:β ≈ 37:63)으로 변하는 현상.",
      keySteps: [
        "비환원당 = sucrose (자유 헤미아세탈 없음 → 열린사슬 X)",
        "변광회전 = α ⇌ 열린사슬 ⇌ β 평형에 따른 비선광도 변화(+52.6°)"
      ],
      mechImg: null,
      traps: "maltose, lactose, cellobiose는 모두 환원당임.",
      checkItems: ["sucrose 선택 + 아노머 C1-C2 결합", "자유 헤미아세탈 부재", "변광회전 정의(열린사슬 경유 평형)"]
    },
    {
      id: "qexp_10",
      tier: 3,
      years: ["예상"],
      chapter: "25·26장",
      type: "calc",
      promptTitle: "예상 10 · 아미노산 등전점(pI) 계산",
      badges: ["예상 10선", "26-2 계산"],
      provenance: "AI 풀이",
      textbookRef: "26-2 등전점 (p.976~977)",
      qImg: null,
      qText: "다음 아미노산의 등전점(pI)을 구하시오: (a) alanine (pKa₁ 2.34, pKa₂ 9.69)  (b) aspartic acid (pKa₁ 1.88, pKa₂ 9.60, 곁사슬 3.65)  (c) lysine (pKa₁ 2.18, pKa₂ 8.95, 곁사슬 10.53)",
      hint: "알짜 전하 0인 형태(쯔비터이온)를 사이에 둔 두 pKa의 평균을 구하세요.",
      answerSummary: "(a) 6.01  |  (b) 2.77 (두 산성 pKa 평균)  |  (c) 9.74 (두 염기성 pKa 평균)",
      keySteps: [
        "(a) 중성: (2.34 + 9.69) / 2 = 6.015 ≈ 6.01",
        "(b) 산성: (1.88 + 3.65) / 2 = 2.765 ≈ 2.77",
        "(c) 염기성: (8.95 + 10.53) / 2 = 9.74"
      ],
      mechImg: null,
      traps: "전기영동 문제 응용: pH < pI이면 (+)전하를 띠어 (−)극으로 이동, pH > pI이면 (−)전하를 띠어 (+)극으로 이동.",
      checkItems: ["중성/산성/염기성 pKa 선택", "산술 평균 계산 정확성", "전기영동 이동 방향(pH vs pI)"]
    },

    // === 25·26장 보강 ===
    {"id": "qadd_1", "tier": 3, "years": ["보강"], "chapter": "25·26장", "type": "essay", "promptTitle": "보강 1 · 당의 고리형 구조", "badges": ["25·26장 보강"], "provenance": "AI 풀이", "textbookRef": "강의 정리본(25장, 26장.pdf) 25.5", "qImg": null, "qText": "D-glucose가 고리형 헤미아세탈이 되는 과정을 설명하고, pyranose·furanose와 α·β 아노머를 구분하시오.", "hint": "어느 OH가 카보닐을 공격하는지, 새로 생기는 키랄 탄소가 어디인지 보세요.", "answerSummary": "D-glucose의 C5에 붙은 OH가 C1 알데하이드(C=O)를 공격해 고리를 닫으면, C1에 OH와 고리 산소(OR)가 함께 붙은 헤미아세탈이 된다. 고리 원자가 6개(C1~C5 + O)면 pyranose, 5개면 furanose. 고리가 닫히면서 C1이 새 키랄 중심(아노머 탄소)이 되고, Haworth 그림에서 C1-OH가 CH₂OH와 반대쪽(아래)이면 α, 같은 쪽(위)이면 β.", "keySteps": ["고리 닫기: C5-OH의 산소가 비공유전자쌍으로 C1(C=O 탄소, 전자가 부족한 탄소)을 공격한다(친핵 첨가). C=O의 산소는 C1에 붙은 OH가 되고, C5의 산소는 고리 안의 산소가 된다.", "헤미아세탈: 한 탄소(C1)에 –OH와 –OR(여기서는 고리 산소)이 함께 붙은 구조.", "고리 크기: C1·C2·C3·C4·C5와 산소 1개로 원자 6개 → pyranose(6원환). C4-OH가 C1을 공격하면 원자 5개 → furanose(5원환).", "α·β: 고리가 닫힐 때 C1의 새 OH가 위나 아래 중 한쪽을 향한다. D-당 Haworth 그림에서 C1-OH가 C6의 CH₂OH와 반대쪽(아래)이면 α, 같은 쪽(위)이면 β. (Fischer 투영도로 말하면 C1-OH가 C5 산소와 같은 쪽(cis)이면 α, 반대쪽(trans)이면 β — 같은 뜻이다.)", "Fischer → Haworth 옮기기: Fischer에서 오른쪽에 있던 OH는 Haworth에서 아래, 왼쪽에 있던 OH는 위로 간다. D-glucose는 C2·C4 OH 아래, C3 OH 위.", "fructose는 카보닐이 C2에 있다: C5-OH가 C2를 공격하면 furanose(5원환), C6-OH가 C2를 공격하면 pyranose(6원환)."], "mechImg": "img/m_add_1.svg", "traps": "의자형 D-glucose에서 β는 C1-OH가 equatorial(고리 옆으로 뻗음, 더 안정 → 평형에서 약 64%), α는 axial(고리 위아래로 뻗음, 약 36%). α와 β는 사슬형을 거쳐 서로 바뀐다(변광회전).", "checkItems": ["헤미아세탈 형성 위치", "pyranose / furanose", "α·β 판별"]},
    {"id": "qadd_2", "tier": 3, "years": ["보강"], "chapter": "25·26장", "type": "essay", "promptTitle": "보강 2 · 아노머 OH의 치환", "badges": ["25·26장 보강"], "provenance": "AI 풀이", "textbookRef": "강의 정리본(25장, 26장.pdf) 25.6", "qImg": null, "qText": "D-glucose를 산 촉매 하에 methanol로 처리할 때 생성물을 쓰고, 이 생성물이 변광회전을 하지 않는 이유를 설명하시오.", "hint": "헤미아세탈이 아세탈이 되면 열린 사슬로 돌아갈 수 있는지 생각하세요.", "answerSummary": "methyl α- 및 β-D-glucopyranoside 혼합물(글리코사이드, 아세탈). 아세탈은 중성 수용액에서 열린 사슬과 평형을 이루지 않아 변광회전이 없고 환원당이 아니다.", "keySteps": ["아노머 OH만 –OCH₃로 치환", "옥소카베늄 이온 경유 → α·β 혼합물", "아세탈 → 열린 사슬 불가 → 비환원·변광회전 없음"], "mechImg": null, "traps": "산 수용액에서는 다시 가수분해된다.", "checkItems": ["글리코사이드(아세탈) 구조", "α·β 혼합물", "변광회전 없는 이유"]},
    {"id": "qadd_3", "tier": 3, "years": ["보강"], "chapter": "25·26장", "type": "essay", "promptTitle": "보강 3 · Koenigs-Knorr 반응", "badges": ["25·26장 보강"], "provenance": "AI 풀이", "textbookRef": "강의 정리본(25장, 26장.pdf) 25.6", "qImg": null, "qText": "pentaacetyl glucose를 HBr로 처리한 뒤 Ag₂O 존재하에 알코올(ROH)과 반응시킬 때 생성물의 입체화학과 그 이유를 쓰시오.", "hint": "C2의 아세틸기가 반응 중에 무엇을 하는지(이웃 작용기 효과) 보세요.", "answerSummary": "β-글리코사이드. 아노머 브로마이드에서 Br⁻이 빠질 때 C2 아세톡시기가 아래쪽에서 관여해 고리형 옥소늄 중간체를 만들고, ROH는 반대쪽(위)에서 공격한다.", "keySteps": ["HBr → pyranosyl bromide", "C2 아세톡시기의 이웃 작용기 관여 → 고리형 중간체", "반대 면 공격 → β-글리코사이드(아세틸 보호 상태)"], "mechImg": null, "traps": "출발 브로마이드가 α든 β든 같은 β 생성물이 된다.", "checkItems": ["pyranosyl bromide", "이웃 작용기 중간체", "β 선택성"]},
    {"id": "qadd_4", "tier": 3, "years": ["보강"], "chapter": "25·26장", "type": "essay", "promptTitle": "보강 4 · 당의 환원과 산화", "badges": ["25·26장 보강"], "provenance": "AI 풀이", "textbookRef": "강의 정리본(25장, 26장.pdf) 25.6", "qImg": null, "qText": "D-glucose를 (a) NaBH₄ (b) Br₂, H₂O (c) 묽은 HNO₃, 가열로 처리할 때 생성물의 종류를 쓰고, uronic acid와 구분하시오.", "hint": "C1과 C6 중 어느 끝이 바뀌는지 정리하세요.", "answerSummary": "(a) alditol(D-glucitol) (b) aldonic acid(D-gluconic acid, C1만 산화) (c) aldaric acid(D-glucaric acid, C1·C6 모두 산화). uronic acid는 C6의 –CH₂OH만 –COOH가 된 것으로 효소로 만든다.", "keySteps": ["NaBH₄: –CHO → –CH₂OH", "Br₂/H₂O: –CHO → –COOH", "HNO₃: 양 끝 → –COOH / uronic acid: C6만"], "mechImg": null, "traps": "ketose인 fructose도 염기성 조건(Tollens·Benedict)에서는 환원당이다.", "checkItems": ["alditol", "aldonic vs aldaric", "uronic acid"]},
    {"id": "qadd_5", "tier": 3, "years": ["보강"], "chapter": "25·26장", "type": "essay", "promptTitle": "보강 5 · 아미노산 합성", "badges": ["25·26장 보강"], "provenance": "AI 풀이", "textbookRef": "강의 정리본(25장, 26장.pdf) 26.3, 22-4", "qImg": null, "qText": "propanoic acid 또는 pyruvic acid로부터 alanine을 합성하는 두 가지 방법을 쓰시오.", "hint": "하나는 α-브로민화 후 치환, 다른 하나는 환원성 아민화입니다.", "answerSummary": "① propanoic acid + Br₂, PBr₃ 후 H₂O(HVZ) → 2-bromopropanoic acid → 과량 NH₃(SN2) → alanine  ② pyruvic acid + NH₃, NaBH₄ → alanine(환원성 아민화). 둘 다 라세미체.", "keySteps": ["HVZ α-브로민화", "NH₃ SN2 치환", "α-케토산 → 이민 → 환원"], "mechImg": null, "traps": "실험실 합성은 라세미(D,L) 생성물이다.", "checkItems": ["HVZ 시약", "NH₃ 치환", "환원성 아민화·라세미"]},
    {"id": "qadd_6", "tier": 3, "years": ["보강"], "chapter": "25·26장", "type": "essay", "promptTitle": "보강 6 · pH에 따른 전하", "badges": ["25·26장 보강"], "provenance": "AI 풀이", "textbookRef": "강의 정리본(25장, 26장.pdf) 26.1~26.2", "qImg": null, "qText": "alanine이 (a) 강산성 (b) 등전점 (c) 강염기성에서 어떤 구조인지 그리고, zwitterion이 산과 염기로 작용하는 부위를 쓰시오.", "hint": "–COOH/–COO⁻와 –NH₃⁺/–NH₂를 따로 판단하세요.", "answerSummary": "(a) ⁺H₃N–CH(CH₃)–COOH (+1) (b) ⁺H₃N–CH(CH₃)–COO⁻ (0) (c) H₂N–CH(CH₃)–COO⁻ (−1). zwitterion에서 산은 –NH₃⁺, 염기는 –COO⁻.", "keySteps": ["산성: 양이온", "등전점: zwitterion", "염기성: 음이온"], "mechImg": null, "traps": "zwitterion의 산성 부위를 –COOH로 쓰지 않도록 주의.", "checkItems": ["세 가지 구조", "알짜 전하", "산·염기 부위"]},
    {"id": "qadd_7", "tier": 3, "years": ["보강"], "chapter": "25·26장", "type": "essay", "promptTitle": "보강 7 · 펩타이드 합성", "badges": ["25·26장 보강"], "provenance": "AI 풀이", "textbookRef": "강의 정리본(25장, 26장.pdf) 26.7", "qImg": null, "qText": "Ala–Ser를 선택적으로 합성하는 단계를 쓰시오. (보호기, 짝지음 시약, 탈보호 포함)", "hint": "N-말단이 될 아미노산은 아미노기를, C-말단이 될 아미노산은 카복실기를 보호하세요.", "answerSummary": "① Ala의 –NH₂를 Boc(또는 Fmoc)으로 보호 ② Ser의 –COOH를 methyl(또는 benzyl) ester로 보호 ③ DCC로 아마이드 결합 ④ 에스터 가수분해(NaOH), Boc 제거(CF₃COOH).", "keySteps": ["Boc-Ala", "Ser-OMe", "DCC 짝지음", "탈보호"], "mechImg": null, "traps": "보호 없이 섞으면 Ala-Ala, Ser-Ser, Ser-Ala가 함께 생긴다. Fmoc은 염기(piperidine)로 제거.", "checkItems": ["양쪽 보호", "DCC", "탈보호 조건"]},
    {"id": "qadd_8", "tier": 3, "years": ["보강"], "chapter": "25·26장", "type": "essay", "promptTitle": "보강 8 · 펩타이드 결합의 성질", "badges": ["25·26장 보강"], "provenance": "AI 풀이", "textbookRef": "강의 정리본(25장, 26장.pdf) 26.4", "qImg": null, "qText": "펩타이드(아마이드) 결합이 평면이고 회전이 제한되는 이유, 아마이드 N이 염기성이 약한 이유를 쓰고, cysteine 사이의 결합을 설명하시오.", "hint": "N의 비공유전자쌍이 어디로 가는지 보세요.", "answerSummary": "N 비공유전자쌍이 C=O와 공명해 C–N이 부분 이중결합 → 평면, 회전 제한, N–H는 C=O에 대해 주로 anti(180°). 전자쌍이 비편재화되어 염기성이 약하다. cysteine의 –SH 두 개는 산화되면 disulfide(S–S), 환원되면 다시 끊어진다.", "keySteps": ["공명 → 부분 이중결합", "비염기성", "산화 ⇄ 환원: disulfide"], "mechImg": null, "traps": "펩타이드는 왼쪽 N-말단, 오른쪽 C-말단으로 쓴다.", "checkItems": ["공명 구조", "평면·회전 제한", "disulfide"]}
  ],

  // Tab 4: 시험 직전 체크리스트 (35쪽 해설집 p.35)
  checklist: [
    "다이카보닐 산도 순서 (케톤 > 에스터, α-알킬은 산도↓)",
    "분자 내 알돌 5·6원환 + E1cB 탈수 화살표",
    "LDA 알킬화 (락톤·나이트릴) → SN2 조건",
    "말론산/아세토아세트산 에스터 합성 + 탈카복실화 6원 TS",
    "Claisen·Dieckmann (1,7-다이에스터 → 6원환)",
    "Michael / Stork / Robinson 고리화",
    "아민 합성: Gabriel, Azide, 환원성 아민화, Hofmann·Curtius ('NH₃ 없이' → Curtius/Gabriel)",
    "Hofmann 제거 (덜 치환된 알켄)",
    "Cope·Claisen [3,3] 화살표 3개",
    "전자고리화 콘/디스 표 & HOMO/LUMO 근거",
    "D/L (Fischer 규약), α/β 글리코사이드, 환원당, 등전점(pI) 계산"
  ]
};

ORGANIC_DATA.cards = {
 "ch22": [
  {
   "n": "α-H 산도 순서",
   "b": "2년 연속 1번",
   "q": "q2023_1",
   "flows": [],
   "k": "C=O 두 개 사이의 H일수록, 케톤 쪽일수록 잘 떨어진다.",
   "w": [
    "H가 떨어진 뒤 생기는 (−)를 [a:α-탄소] 양옆 C=O가 나눠 가진다",
    "에스터의 –OR은 C=O에 전자를 밀어 (−)를 덜 받아 준다",
    "CH₃는 전자를 밀어 (−)를 불안정하게 한다"
   ],
   "x": "문제는 '증가하는 순서'. 부등호 방향을 확인."
  },
  {
   "n": "α-할로젠화: 산 vs 염기",
   "b": "2023 기출",
   "q": "q2023_6_2",
   "flows": [
    {
     "h": "산 조건: 1번만",
     "f": "cyclohexanone",
     "r": "① Br₂, AcOH ② pyridine, Δ",
     "t": "2-cyclohexenone"
    },
    {
     "h": "염기 조건: 3번 (할로폼)",
     "f": "Ar–CO–CH₃",
     "r": "① Br₂, NaOH ② H₃O⁺",
     "t": "Ar–COOH + CHBr₃"
    }
   ],
   "k": "산은 한 번에서 멈추고, 염기는 세 번 간다.",
   "w": [
    "산: [n:엔올]이 [e:Br₂]를 공격. Br이 붙으면 다음 엔올화가 느려진다",
    "염기: Br이 붙을수록 남은 [a:α-H]가 더 잘 떨어진다"
   ],
   "x": "할로폼은 마지막 H₃O⁺를 빼먹지 말 것."
  },
  {
   "n": "LDA 직접 알킬화",
   "b": "2년 연속",
   "q": "q2023_6_5",
   "flows": [
    {
     "h": "락톤",
     "f": "γ-butyrolactone",
     "r": "① LDA, −78 °C ② CH₃I",
     "t": "α-methyl lactone"
    },
    {
     "h": "나이트릴",
     "f": "PhCH₂CN",
     "r": "① LDA ② CH₃I",
     "t": "PhCH(CH₃)CN"
    }
   ],
   "k": "LDA로 α-H를 먼저 다 떼고, 그다음 R–X를 넣는다.",
   "w": [
    "LDA는 덩치가 커서 C=O를 공격하지 않는다",
    "[n:에놀레이트의 α-탄소]가 [e:R–X의 탄소]를 SN2 공격"
   ],
   "x": "R–X는 메틸·1차만. NaOEt를 쓰면 락톤이 열린다."
  },
  {
   "n": "말론산 vs 아세토아세트산 합성",
   "b": "2025 기출",
   "q": "q2025_7",
   "flows": [
    {
     "h": "말론산 에스터 → 산",
     "f": "CH₂(CO₂R)₂",
     "r": "① NaOR, R–X ② H₃O⁺, Δ",
     "t": "R–CH₂COOH"
    },
    {
     "h": "아세토아세트산 에스터 → 메틸 케톤",
     "f": "CH₃COCH₂CO₂Et",
     "r": "① NaOEt, R–X ② H₃O⁺, Δ",
     "t": "CH₃COCH₂–R"
    }
   ],
   "k": "붙이고(알킬화), 자르고(가수분해), CO₂를 버린다.",
   "w": [
    "두 C=O 사이 [a:α-H]는 약한 염기로도 떨어진다",
    "β 위치에 C=O가 있는 산은 가열하면 CO₂가 빠진다"
   ],
   "x": "Br(CH₂)₅Br 한 개를 두 번 쓰면 6원 고리."
  }
 ],
 "ch23": [
  {
   "n": "분자 내 알돌: 5원환 vs 6원환",
   "b": "2년 연속",
   "q": "q2023_6_3",
   "flows": [
    {
     "h": "1,4-다이케톤 → 5원환",
     "f": "2,5-hexanedione",
     "r": "NaOH, EtOH",
     "t": "3-methyl-2-cyclopentenone"
    },
    {
     "h": "1,5-다이케톤 → 6원환",
     "f": "2,6-heptanedione",
     "r": "NaOH, EtOH",
     "t": "3-methyl-2-cyclohexenone"
    }
   ],
   "k": "자기 몸의 다른 C=O를 물어 5·6원환을 만든다.",
   "w": [
    "[n:α-탄소(에놀레이트)]가 [e:C=O 탄소]를 공격",
    "3·4원환은 고리 무리가 커서 만들지 않는다"
   ],
   "x": "탈수는 E1cB: α-H를 먼저 떼고 OH⁻가 나간다."
  },
  {
   "n": "Claisen vs Dieckmann",
   "b": "2025 기출",
   "q": "q2025_9",
   "flows": [
    {
     "h": "분자 2개",
     "f": "ethyl acetate × 2",
     "r": "① NaOEt ② H₃O⁺",
     "t": "ethyl acetoacetate"
    },
    {
     "h": "분자 1개 안에서",
     "f": "diethyl heptanedioate",
     "r": "① NaOEt ② H₃O⁺",
     "t": "6원환 β-케토 에스터"
    }
   ],
   "k": "에스터끼리의 알돌. 단, –OEt가 떨어져 나간다.",
   "w": [
    "[n:에스터 에놀레이트]가 [e:다른 에스터 C=O]를 공격",
    "생긴 β-케토 에스터의 [a:α-H]가 떨어지는 것이 추진력"
   ],
   "x": "염기는 1당량 이상. 1,6 → 5원환, 1,7 → 6원환."
  },
  {
   "n": "Michael · Stork · Robinson",
   "b": "2023 기출",
   "q": "q2023_6_4",
   "flows": [
    {
     "h": "Stork (Michael)",
     "f": "cyclohexanone",
     "r": "① pyrrolidine ② MVK ③ H₃O⁺",
     "t": "1,5-다이케톤"
    },
    {
     "h": "Robinson (Michael + 알돌)",
     "f": "cyclohexanone + MVK",
     "r": "NaOH, Δ",
     "t": "이고리 엔온"
    }
   ],
   "k": "Michael은 β-탄소 공격, Robinson은 거기에 고리 닫기까지.",
   "w": [
    "[n:엔아민 / 에놀레이트]가 [e:MVK의 β-탄소]를 공격"
   ],
   "x": "C=O 탄소가 아니라 β-탄소에 붙인다."
  },
  {
   "n": "혼합 알돌 vs Knoevenagel",
   "b": "2025 기출",
   "q": "q2025_13",
   "flows": [
    {
     "h": "한쪽은 α-H 없음",
     "f": "PhCHO × 2 + acetone",
     "r": "NaOH",
     "t": "dibenzalacetone"
    },
    {
     "h": "한쪽이 훨씬 산성",
     "f": "cyclopentanone + ethyl acetoacetate",
     "r": "NaOEt",
     "t": "C=C 축합 생성물"
    }
   ],
   "k": "누가 에놀레이트가 되는지부터 정한다.",
   "w": [
    "[n:α-H가 있고 더 산성인 쪽]이 공격한다",
    "[e:α-H가 없거나 덜 산성인 C=O]가 공격받는다"
   ],
   "x": "2025-13은 복원이 불완전해 추정이다."
  }
 ],
 "ch21_24": [
  {
   "n": "아마이드 만들기와 환원",
   "b": "2년 연속",
   "q": "q2023_6_6a",
   "flows": [
    {
     "h": "아마이드까지",
     "f": "RCOOH",
     "r": "① SOCl₂ ② R′₂NH (2당량)",
     "t": "RCONR′₂"
    },
    {
     "h": "아민까지",
     "f": "RCONHR′",
     "r": "① LiAlH₄ ② H₂O",
     "t": "RCH₂NHR′"
    }
   ],
   "k": "산은 먼저 산 염화물로 바꾼다.",
   "w": [
    "[n:아민 N]이 [e:C=O 탄소]를 공격 → Cl⁻ 이탈",
    "산에 아민을 바로 넣으면 염만 생긴다"
   ],
   "x": "HCl 중화용으로 아민 2당량 또는 pyridine."
  },
  {
   "n": "NH₃ 없이 1차 아민",
   "b": "2년 연속",
   "q": "q2023_6_9",
   "flows": [
    {
     "h": "알킬 할라이드: 탄소 수 그대로",
     "f": "R–Br",
     "r": "① phthalimide K ② NaOH",
     "t": "R–NH₂"
    },
    {
     "h": "카복실산: 탄소 1개 감소",
     "f": "R–COOH",
     "r": "① SOCl₂ ② NaN₃ ③ Δ ④ H₂O",
     "t": "R–NH₂ + CO₂"
    }
   ],
   "k": "탄소 수를 먼저 세면 방법이 정해진다.",
   "w": [
    "Gabriel·azide는 SN2라 벤젠 고리에 직접 붙일 수 없다",
    "Curtius는 R이 C에서 N으로 옮겨간다"
   ],
   "x": "벤조산 → 아닐린은 Curtius."
  },
  {
   "n": "환원성 아민화 vs Hofmann 제거",
   "b": "2023·2025",
   "q": "q2025_20",
   "flows": [
    {
     "h": "C=O → 아민",
     "f": "PhCHO",
     "r": "(CH₃)₂NH, NaBH(OAc)₃",
     "t": "PhCH₂N(CH₃)₂"
    },
    {
     "h": "아민 → 알켄",
     "f": "cyclohexylamine",
     "r": "① 과량 CH₃I ② Ag₂O, H₂O ③ Δ",
     "t": "cyclohexene"
    }
   ],
   "k": "하나는 C–N을 만들고, 하나는 C–N을 끊는다.",
   "w": [
    "환원성 아민화: [e:이미늄 탄소]에 [n:H⁻]",
    "Hofmann 제거: –N⁺(CH₃)₃가 좋은 이탈기"
   ],
   "x": "Hofmann 제거는 덜 치환된 알켄."
  },
  {
   "n": "Hofmann 자리옮김 · Sandmeyer",
   "b": "예상·2024",
   "q": "qexp_4",
   "flows": [
    {
     "h": "Hofmann 자리옮김",
     "f": "PhCONH₂",
     "r": "Br₂, NaOH",
     "t": "PhNH₂"
    },
    {
     "h": "Sandmeyer",
     "f": "ArNH₂",
     "r": "① NaNO₂, HCl, 0–5 °C ② CuX",
     "t": "Ar–X"
    }
   ],
   "k": "아마이드는 탄소를 잃고, 아릴아민은 N을 바꿔 끼운다.",
   "w": [
    "Hofmann은 isocyanate를 거친다(Curtius와 같음)"
   ],
   "x": "Hofmann 제거와 Hofmann 자리옮김을 구분."
  }
 ],
 "ch30": [
  {
   "n": "Cope vs Claisen [3,3]",
   "b": "2년 연속",
   "q": "q2023_6_8",
   "flows": [
    {
     "h": "Cope: 탄소만",
     "f": "1,5-heptadiene",
     "r": "Δ",
     "t": "3-methyl-1,5-hexadiene"
    },
    {
     "h": "Claisen: O 포함",
     "f": "allyl phenyl ether",
     "r": "250 °C",
     "t": "o-allylphenol"
    }
   ],
   "k": "6개 원자가 고리로 서서 화살표 3개가 동시에 돈다.",
   "w": [
    "3–4 결합이 끊기고 1–6 결합이 생긴다",
    "중간체 이온이 없다"
   ],
   "x": "Claisen은 마지막에 페놀로 돌아와야 끝."
  },
  {
   "n": "전자고리화",
   "b": "예상·2024",
   "q": "qexp_6",
   "flows": [
    {
     "h": "4π",
     "f": "(2E,4Z)-hexadiene",
     "r": "Δ → 콘 (빛이면 디스)",
     "t": "cis (빛: trans)"
    },
    {
     "h": "6π",
     "f": "(2E,4Z,6E)-octatriene",
     "r": "Δ → 디스 (빛이면 콘)",
     "t": "cis (빛: trans)"
    }
   ],
   "k": "전자 수(4n / 4n+2)와 조건(열 / 빛) 두 가지만 본다.",
   "w": [
    "HOMO 양 끝 위상이 같은 것끼리 겹치게 돈다"
   ],
   "x": "빛이면 열의 답을 뒤집는다."
  }
 ],
 "ch25_26": [
  {
   "n": "이당류와 환원당",
   "b": "2023 기출",
   "q": "q2023_3",
   "flows": [
    {
     "h": "Maltose",
     "f": "glucose × 2",
     "r": "α-1,4′",
     "t": "소화됨 · 환원당"
    },
    {
     "h": "Cellobiose",
     "f": "glucose × 2",
     "r": "β-1,4′",
     "t": "소화 안 됨 · 환원당"
    }
   ],
   "k": "결합이 α냐 β냐가 소화를 정한다.",
   "w": [
    "헤미아세탈이 남아 있으면 환원당",
    "sucrose는 두 아노머 탄소가 묶여 비환원당"
   ],
   "x": "둘 다 환원당이라는 점을 놓치지 말 것."
  },
  {
   "n": "D/L 과 등전점",
   "b": "2023 기출",
   "q": "q2023_4",
   "flows": [
    {
     "h": "D/L",
     "f": "당: 맨 아래 키랄 OH",
     "r": "아미노산: α-NH₂",
     "t": "오른쪽 D · 왼쪽 L"
    },
    {
     "h": "pI",
     "f": "중성: 두 pKa",
     "r": "산성/염기성: 비슷한 두 pKa",
     "t": "평균"
    }
   ],
   "k": "방향은 Fischer, pI는 두 pKa의 평균.",
   "w": [
    "pH < pI 이면 (+) 전하"
   ],
   "x": "D/L은 R/S, 선광 방향과 무관."
  },
  {
   "n": "아미노산 구조 5개",
   "b": "2024 보충",
   "q": "q2024_8",
   "flows": [],
   "k": "곁사슬만 보면 된다.",
   "w": [
    "Gly –H / Ser –CH₂OH / Cys –CH₂SH",
    "Tyr 페놀 / Lys –(CH₂)₄NH₂"
   ],
   "x": "L-cysteine은 R 배열."
  }
 ]
};
ORGANIC_DATA.steps = {
 "qexp_3": [
  ["img/s_exp_3_1.svg", "[Michael ①] OH⁻가 cyclohexanone의 α-H를 뗍니다 → 에놀레이트 (음전하가 α-탄소와 O에 퍼짐)"],
  ["img/s_exp_3_2.svg", "[Michael ②] 에놀레이트 α-탄소가 MVK의 β-탄소를 공격 → C=C 전자가 C=O 쪽으로 밀려 MVK 쪽 O⁻ (1,4-첨가)"],
  ["img/s_exp_3_3.svg", "[Michael ③] MVK 쪽 에놀레이트의 α-탄소가 물에서 H⁺를 받음 → 1,5-다이케톤"],
  ["img/s_exp_3_4.svg", "[알돌 ④] OH⁻가 사슬 끝 CH₃의 α-H를 뗍니다 → 고리 C=O를 공격하면 6원환이 되는 자리"],
  ["img/s_exp_3_5.svg", "[알돌 ⑤] 사슬 끝 탄소 음이온이 고리 C=O 탄소를 공격 → 새 6원환 + 알콕사이드(O⁻)"],
  ["img/s_exp_3_6.svg", "[알돌 ⑥] 알콕사이드 O⁻가 물에서 H⁺를 받음 → β-hydroxy ketone (알돌 생성물)"],
  ["img/s_exp_3_7.svg", "[탈수 ⑦] 가열: OH⁻가 C=O와 C–OH 사이 탄소(C1)의 α-H를 뗍니다 → 에놀레이트"],
  ["img/s_exp_3_8.svg", "[탈수 ⑧] 에놀레이트 전자가 밀려 C1=C8a 이중결합 생성, OH⁻ 이탈(E1cB) → Δ¹⁽⁹⁾-2-octalone"]
 ],
 "q2023_6_3": [
  [
   "img/s_2023_6_3_1.png",
   "OH⁻가 말단 CH₃의 α-H를 뗍니다 → 에놀레이트"
  ],
  [
   "img/s_2023_6_3_2.png",
   "에놀레이트 탄소(주는 쪽)가 반대편 C=O 탄소(받는 쪽)를 공격 → 5원환"
  ],
  [
   "img/s_2023_6_3_3.png",
   "O⁻가 물에서 H를 받고, OH⁻가 다시 α-H를 뗍니다"
  ],
  [
   "img/s_2023_6_3_4.png",
   "에놀레이트가 밀면서 OH⁻가 떨어짐(E1cB) → 엔온"
  ]
 ],
 "q2025_32": [
  [
   "img/s_2025_32_1.png",
   "OH⁻가 말단 CH₃의 α-H를 뗍니다 → 에놀레이트"
  ],
  [
   "img/s_2025_32_2.png",
   "에놀레이트 탄소가 반대편 C=O 탄소를 공격 → 6원환"
  ],
  [
   "img/s_2025_32_3.png",
   "O⁻가 물에서 H⁺를 받음 → β-hydroxy ketone"
  ],
  [
   "img/s_2025_32_4.png",
   "OH⁻가 고리의 α-H를 뗍니다 → 에놀레이트"
  ],
  [
   "img/s_2025_32_5.png",
   "에놀레이트가 밀면서 OH⁻ 이탈(E1cB) → 엔온"
  ]
 ],
 "q2023_6_5": [
  [
   "img/s_2023_6_5_2.png",
   "LDA의 N⁻(염기)가 α-H를 뗍니다 → 에놀레이트"
  ],
  [
   "img/s_2023_6_5_3.png",
   "α-탄소가 CH₃I의 탄소를 공격하고 I⁻가 떨어짐(SN2)"
  ]
 ],
 "q2025_6": [
  [
   "img/s_2025_6_1.png",
   "LDA가 α-H를 뗍니다 → 에놀레이트"
  ],
  [
   "img/s_2025_6_2.png",
   "α-탄소가 CH₃I를 공격(SN2) → α-메틸 락톤"
  ]
 ],
 "q2023_6_8": [
  [
   "img/s_2023_6_8_2.png",
   "화살표 3개가 동시에 돕니다. 3–4 결합이 끊기고 1–6 결합이 생깁니다"
  ]
 ],
 "q2023_6_6a": [
  [
   "img/s_2023_6_6a_2.png",
   "CH₃NH₂의 N(주는 쪽)이 C=O 탄소(받는 쪽)를 공격"
  ],
  [
   "img/s_2023_6_6a_3.png",
   "O⁻가 C=O를 다시 만들며 Cl⁻를 내보냄"
  ],
  [
   "img/s_2023_6_6a_4.png",
   "두 번째 아민이 N의 H⁺를 가져감 → 아마이드"
  ]
 ],
 "q2025_15": [
  [
   "img/s_2025_15_2.png",
   "SOCl₂로 –OH를 활성화하고 Cl⁻가 공격 → 산 염화물 (SO₂ 방출)"
  ],
  [
   "img/s_2025_15_3.png",
   "아민이 C=O를 공격 → 사면체 중간체 → Cl⁻ 이탈"
  ],
  [
   "img/s_2025_15_4.png",
   "두 번째 아민이 H⁺를 가져감 → 아마이드"
  ]
 ],
 "q2023_6_9": [
  [
   "img/s_2023_6_9_1.png",
   "SOCl₂ → 산 염화물, NaN₃ → acyl azide"
  ],
  [
   "img/s_2023_6_9_2.png",
   "가열: 페닐기가 C에서 N으로 옮겨가며 N₂ 이탈 → isocyanate"
  ],
  [
   "img/s_2023_6_9_3.png",
   "물이 isocyanate 탄소를 공격 → carbamic acid → CO₂ 이탈 → 아닐린"
  ]
 ]
};

// 반응 카드 구조식 (직접 그린 SVG)
ORGANIC_DATA.draws = {"ch22_0": [{"h": "왼쪽에서 오른쪽으로 갈수록 강한 산 (초록 = 떨어지는 H가 붙은 탄소)", "f": ["<svg viewBox=\"-71 -59 143 121\" width=\"164\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"가장 약함\"><circle cx=\"0.0\" cy=\"0.0\" r=\"11.5\" fill=\"#bbf7d0\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-23.2\" y1=\"-15.0\" x2=\"-23.2\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-28.8\" y1=\"-15.0\" x2=\"-28.8\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"28.8\" y1=\"-15.0\" x2=\"28.8\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.2\" y1=\"-15.0\" x2=\"23.2\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"-15.0\" x2=\"-42.1\" y2=\"-5.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"42.1\" y2=\"-5.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"0.0\" y2=\"30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"-26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"-46.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"end\" fill=\"#1e2433\">MeO</text><text x=\"46.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">OMe</text><text x=\"0.0\" y=\"58.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">가장 약함</text></svg>", "&lt;", "<svg viewBox=\"-71 -59 143 91\" width=\"164\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"pKa ≈ 13\"><circle cx=\"0.0\" cy=\"0.0\" r=\"11.5\" fill=\"#bbf7d0\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-23.2\" y1=\"-15.0\" x2=\"-23.2\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-28.8\" y1=\"-15.0\" x2=\"-28.8\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"28.8\" y1=\"-15.0\" x2=\"28.8\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.2\" y1=\"-15.0\" x2=\"23.2\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"-15.0\" x2=\"-42.1\" y2=\"-5.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"42.1\" y2=\"-5.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"-26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"-46.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"end\" fill=\"#1e2433\">MeO</text><text x=\"46.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">OMe</text><text x=\"0.0\" y=\"28.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">pKa ≈ 13</text></svg>", "&lt;", "<svg viewBox=\"-63 -59 134 91\" width=\"155\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"pKa ≈ 11\"><circle cx=\"0.0\" cy=\"0.0\" r=\"11.5\" fill=\"#bbf7d0\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-23.2\" y1=\"-15.0\" x2=\"-23.2\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-28.8\" y1=\"-15.0\" x2=\"-28.8\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"28.8\" y1=\"-15.0\" x2=\"28.8\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.2\" y1=\"-15.0\" x2=\"23.2\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"-15.0\" x2=\"-52.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"42.1\" y2=\"-5.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"-26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"46.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">OMe</text><text x=\"4.3\" y=\"28.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">pKa ≈ 11</text></svg>", "&lt;", "<svg viewBox=\"-63 -59 126 91\" width=\"145\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"pKa ≈ 9\"><circle cx=\"0.0\" cy=\"0.0\" r=\"11.5\" fill=\"#bbf7d0\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-23.2\" y1=\"-15.0\" x2=\"-23.2\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-28.8\" y1=\"-15.0\" x2=\"-28.8\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"28.8\" y1=\"-15.0\" x2=\"28.8\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.2\" y1=\"-15.0\" x2=\"23.2\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"-15.0\" x2=\"-52.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"52.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"-26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"0.0\" y=\"28.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">pKa ≈ 9</text></svg>"], "r": null, "t": null, "note": "OMe가 케톤(CH₃)으로 바뀔수록 산이 강해지고, α자리에 CH₃가 붙으면 약해집니다."}], "ch22_1": [{"h": "산 조건: 이중결합이 생김", "f": ["<svg viewBox=\"-47 -74 94 136\" width=\"108\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"cyclohexanone\"><circle cx=\"26.0\" cy=\"-15.0\" r=\"11.5\" fill=\"#bbf7d0\"/><line x1=\"0.0\" y1=\"-30.0\" x2=\"26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"0.0\" y2=\"30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"30.0\" x2=\"-26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"15.0\" x2=\"-26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"-15.0\" x2=\"0.0\" y2=\"-30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"2.8\" y1=\"-30.0\" x2=\"2.8\" y2=\"-50.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-30.0\" x2=\"-2.8\" y2=\"-50.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-55.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"0.0\" y=\"58.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">cyclohexanone</text></svg>"], "r": "① Br₂, AcOH ② pyridine, Δ", "t": ["<svg viewBox=\"-54 -74 107 136\" width=\"123\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"2-cyclohexenone\"><line x1=\"0.0\" y1=\"-30.0\" x2=\"26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><line x1=\"21.0\" y1=\"-11.0\" x2=\"21.0\" y2=\"11.0\" stroke=\"#7c3aed\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"0.0\" y2=\"30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"30.0\" x2=\"-26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"15.0\" x2=\"-26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"-15.0\" x2=\"0.0\" y2=\"-30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"2.8\" y1=\"-30.0\" x2=\"2.8\" y2=\"-50.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-30.0\" x2=\"-2.8\" y2=\"-50.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-55.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"0.0\" y=\"58.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">2-cyclohexenone</text></svg>"], "note": "α에 Br이 하나 붙었다가 HBr로 빠지면서 C=C가 생깁니다."}, {"h": "염기 조건: CH₃가 통째로 떨어짐", "f": ["<svg viewBox=\"-71 -40 166 98\" width=\"190\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"4-methylacetophenone\"><circle cx=\"75.0\" cy=\"26.0\" r=\"11.5\" fill=\"#bbf7d0\"/><line x1=\"30.0\" y1=\"0.0\" x2=\"15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.7\" y1=\"1.0\" x2=\"12.7\" y2=\"20.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"26.0\" x2=\"-15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"26.0\" x2=\"-30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-12.7\" y1=\"20.0\" x2=\"-23.7\" y2=\"1.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-30.0\" y1=\"0.0\" x2=\"-15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"-26.0\" x2=\"15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-11.0\" y1=\"-21.0\" x2=\"11.0\" y2=\"-21.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"-26.0\" x2=\"30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"30.0\" y1=\"0.0\" x2=\"60.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"62.4\" y1=\"1.4\" x2=\"72.7\" y2=\"-16.4\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"57.6\" y1=\"-1.4\" x2=\"67.8\" y2=\"-19.2\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"0.0\" x2=\"70.2\" y2=\"17.8\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-30.0\" y1=\"0.0\" x2=\"-60.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"75.0\" y=\"-21.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"69.0\" y=\"30.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">CH<tspan font-size=\"9\" dy=\"3\">3</tspan><tspan dy=\"-3\">&#8203;</tspan></text><text x=\"11.8\" y=\"54.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">4-methylacetophenone</text></svg>"], "r": "① Br₂, NaOH ② H₃O⁺", "t": ["<svg viewBox=\"-71 -40 159 98\" width=\"183\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"4-methylbenzoic acid\"><line x1=\"30.0\" y1=\"0.0\" x2=\"15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.7\" y1=\"1.0\" x2=\"12.7\" y2=\"20.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"26.0\" x2=\"-15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"26.0\" x2=\"-30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-12.7\" y1=\"20.0\" x2=\"-23.7\" y2=\"1.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-30.0\" y1=\"0.0\" x2=\"-15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"-26.0\" x2=\"15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-11.0\" y1=\"-21.0\" x2=\"11.0\" y2=\"-21.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"-26.0\" x2=\"30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"30.0\" y1=\"0.0\" x2=\"60.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"62.4\" y1=\"1.4\" x2=\"72.7\" y2=\"-16.4\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"57.6\" y1=\"-1.4\" x2=\"67.8\" y2=\"-19.2\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"0.0\" x2=\"70.2\" y2=\"17.8\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><line x1=\"-30.0\" y1=\"0.0\" x2=\"-60.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"75.0\" y=\"-21.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"75.0\" y=\"30.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><text x=\"8.4\" y=\"54.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">4-methylbenzoic acid</text></svg>", "+ CHBr₃"], "note": "CH₃의 H 3개가 Br로 바뀐 뒤 CBr₃가 떨어지고 OH가 남습니다."}], "ch22_2": [{"h": "락톤", "f": ["<svg viewBox=\"-54 -70 107 122\" width=\"123\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"γ-butyrolactone\"><circle cx=\"-24.3\" cy=\"-7.9\" r=\"11.5\" fill=\"#bbf7d0\"/><line x1=\"0.0\" y1=\"-25.5\" x2=\"17.8\" y2=\"-12.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"21.3\" y1=\"1.1\" x2=\"15.0\" y2=\"20.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"20.6\" x2=\"-15.0\" y2=\"20.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"20.6\" x2=\"-24.3\" y2=\"-7.9\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-24.3\" y1=\"-7.9\" x2=\"0.0\" y2=\"-25.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"2.8\" y1=\"-25.5\" x2=\"2.8\" y2=\"-46.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-25.5\" x2=\"-2.8\" y2=\"-46.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"24.3\" y=\"-3.3\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"0.0\" y=\"-50.9\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"0.0\" y=\"48.6\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">γ-butyrolactone</text></svg>"], "r": "① LDA, −78 °C ② CH₃I", "t": ["<svg viewBox=\"-74 -70 114 122\" width=\"131\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"α-methyl lactone\"><line x1=\"0.0\" y1=\"-25.5\" x2=\"17.8\" y2=\"-12.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"21.3\" y1=\"1.1\" x2=\"15.0\" y2=\"20.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"20.6\" x2=\"-15.0\" y2=\"20.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"20.6\" x2=\"-24.3\" y2=\"-7.9\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-24.3\" y1=\"-7.9\" x2=\"0.0\" y2=\"-25.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"2.8\" y1=\"-25.5\" x2=\"2.8\" y2=\"-46.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-25.5\" x2=\"-2.8\" y2=\"-46.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-24.3\" y1=\"-7.9\" x2=\"-42.0\" y2=\"-13.6\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><text x=\"24.3\" y=\"-3.3\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"0.0\" y=\"-50.9\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"-46.8\" y=\"-12.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"end\" fill=\"#1e2433\">CH<tspan font-size=\"9\" dy=\"3\">3</tspan><tspan dy=\"-3\">&#8203;</tspan></text><text x=\"-17.4\" y=\"48.6\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">α-methyl lactone</text></svg>"], "note": "초록 α자리에 CH₃ 하나가 붙습니다(보라 = 새 결합)."}, {"h": "나이트릴", "f": ["<svg viewBox=\"-41 -40 172 98\" width=\"198\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"PhCH₂CN\"><circle cx=\"60.0\" cy=\"0.0\" r=\"11.5\" fill=\"#bbf7d0\"/><line x1=\"30.0\" y1=\"0.0\" x2=\"15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.7\" y1=\"1.0\" x2=\"12.7\" y2=\"20.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"26.0\" x2=\"-15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"26.0\" x2=\"-30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-12.7\" y1=\"20.0\" x2=\"-23.7\" y2=\"1.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-30.0\" y1=\"0.0\" x2=\"-15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"-26.0\" x2=\"15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-11.0\" y1=\"-21.0\" x2=\"11.0\" y2=\"-21.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"-26.0\" x2=\"30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"30.0\" y1=\"0.0\" x2=\"60.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"0.0\" x2=\"90.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"90.0\" y1=\"0.0\" x2=\"112.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"90.0\" y1=\"4.0\" x2=\"112.0\" y2=\"4.0\" stroke=\"#1e2433\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"90.0\" y1=\"-4.0\" x2=\"112.0\" y2=\"-4.0\" stroke=\"#1e2433\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><text x=\"120.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">N</text><text x=\"45.0\" y=\"54.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">PhCH₂CN</text></svg>"], "r": "① LDA ② CH₃I", "t": ["<svg viewBox=\"-41 -40 142 124\" width=\"163\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"PhCH(CH₃)CN\"><line x1=\"30.0\" y1=\"0.0\" x2=\"15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.7\" y1=\"1.0\" x2=\"12.7\" y2=\"20.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"26.0\" x2=\"-15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"26.0\" x2=\"-30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-12.7\" y1=\"20.0\" x2=\"-23.7\" y2=\"1.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-30.0\" y1=\"0.0\" x2=\"-15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"-26.0\" x2=\"15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-11.0\" y1=\"-21.0\" x2=\"11.0\" y2=\"-21.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"-26.0\" x2=\"30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"30.0\" y1=\"0.0\" x2=\"60.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"0.0\" x2=\"75.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"75.0\" y1=\"26.0\" x2=\"85.2\" y2=\"43.7\" stroke=\"#1e2433\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"71.5\" y1=\"28.0\" x2=\"81.8\" y2=\"45.7\" stroke=\"#1e2433\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"78.5\" y1=\"24.0\" x2=\"88.7\" y2=\"41.7\" stroke=\"#1e2433\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"0.0\" x2=\"70.2\" y2=\"-17.8\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><text x=\"90.0\" y=\"56.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">N</text><text x=\"69.0\" y=\"-21.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">CH<tspan font-size=\"9\" dy=\"3\">3</tspan><tspan dy=\"-3\">&#8203;</tspan></text><text x=\"30.0\" y=\"80.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">PhCH(CH₃)CN</text></svg>"], "note": "같은 원리: α-H를 떼고 CH₃를 붙입니다."}], "ch22_3": [{"h": "말론산 에스터 → 카복실산", "f": ["<svg viewBox=\"-71 -59 143 91\" width=\"164\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"말론산 에스터\"><circle cx=\"0.0\" cy=\"0.0\" r=\"11.5\" fill=\"#bbf7d0\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-23.2\" y1=\"-15.0\" x2=\"-23.2\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-28.8\" y1=\"-15.0\" x2=\"-28.8\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"28.8\" y1=\"-15.0\" x2=\"28.8\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.2\" y1=\"-15.0\" x2=\"23.2\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"-15.0\" x2=\"-42.1\" y2=\"-5.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"42.1\" y2=\"-5.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"-26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"-46.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"end\" fill=\"#1e2433\">EtO</text><text x=\"46.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">OEt</text><text x=\"0.0\" y=\"28.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">말론산 에스터</text></svg>"], "r": "① NaOEt, R–X ② H₃O⁺, Δ", "t": ["<svg viewBox=\"-37 -59 102 91\" width=\"117\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"R–CH₂COOH\"><line x1=\"0.0\" y1=\"0.0\" x2=\"-19.1\" y2=\"-11.0\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"28.8\" y1=\"-15.0\" x2=\"28.8\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.2\" y1=\"-15.0\" x2=\"23.2\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"42.1\" y2=\"-5.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"-26.0\" y=\"-10.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text><text x=\"26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"52.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><text x=\"13.9\" y=\"28.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">R–CH₂COOH</text></svg>", "+ CO₂"], "note": "R을 붙이고, 에스터 하나는 CO₂로 날아가고 하나는 COOH가 됩니다."}, {"h": "아세토아세트산 에스터 → 메틸 케톤", "f": ["<svg viewBox=\"-71 -59 143 91\" width=\"164\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"아세토아세트산 에스터\"><circle cx=\"0.0\" cy=\"0.0\" r=\"11.5\" fill=\"#bbf7d0\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-23.2\" y1=\"-15.0\" x2=\"-23.2\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-28.8\" y1=\"-15.0\" x2=\"-28.8\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"28.8\" y1=\"-15.0\" x2=\"28.8\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.2\" y1=\"-15.0\" x2=\"23.2\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"-15.0\" x2=\"-42.1\" y2=\"-5.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"42.1\" y2=\"-5.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"-26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"-46.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"end\" fill=\"#1e2433\">CH<tspan font-size=\"9\" dy=\"3\">3</tspan><tspan dy=\"-3\">&#8203;</tspan></text><text x=\"46.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">OEt</text><text x=\"0.0\" y=\"28.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">아세토아세트산 에스터</text></svg>"], "r": "① NaOEt, R–X ② H₃O⁺, Δ", "t": ["<svg viewBox=\"-37 -59 100 91\" width=\"115\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"R–CH₂COCH₃\"><line x1=\"0.0\" y1=\"0.0\" x2=\"-19.1\" y2=\"-11.0\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"28.8\" y1=\"-15.0\" x2=\"28.8\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.2\" y1=\"-15.0\" x2=\"23.2\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"52.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"-26.0\" y=\"-10.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text><text x=\"26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"13.0\" y=\"28.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">R–CH₂COCH₃</text></svg>", "+ CO₂"], "note": "케톤 쪽은 남고 에스터 쪽이 CO₂로 빠집니다."}], "ch23_0": [{"h": "1,4-다이케톤 → 5원환", "f": ["<svg viewBox=\"-11 -59 152 121\" width=\"175\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"2,5-hexanedione\"><circle cx=\"0.0\" cy=\"0.0\" r=\"11.5\" fill=\"#bfdbfe\"/><circle cx=\"103.9\" cy=\"0.0\" r=\"11.5\" fill=\"#fecaca\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"52.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"52.0\" y1=\"0.0\" x2=\"77.9\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"77.9\" y1=\"-15.0\" x2=\"103.9\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"103.9\" y1=\"0.0\" x2=\"129.9\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"28.8\" y1=\"-15.0\" x2=\"28.8\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.2\" y1=\"-15.0\" x2=\"23.2\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"101.1\" y1=\"0.0\" x2=\"101.1\" y2=\"20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"106.7\" y1=\"0.0\" x2=\"106.7\" y2=\"20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"103.9\" y=\"34.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"65.0\" y=\"58.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">2,5-hexanedione</text></svg>"], "r": "NaOH, EtOH", "t": ["<svg viewBox=\"-79 -70 173 146\" width=\"199\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"3-methyl-2-cyclopentenone\"><line x1=\"0.0\" y1=\"-25.5\" x2=\"24.3\" y2=\"-7.9\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"24.3\" y1=\"-7.9\" x2=\"15.0\" y2=\"20.6\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><line x1=\"18.3\" y1=\"-5.6\" x2=\"11.5\" y2=\"15.3\" stroke=\"#7c3aed\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"20.6\" x2=\"-15.0\" y2=\"20.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"20.6\" x2=\"-24.3\" y2=\"-7.9\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-24.3\" y1=\"-7.9\" x2=\"0.0\" y2=\"-25.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"2.8\" y1=\"-25.5\" x2=\"2.8\" y2=\"-46.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-25.5\" x2=\"-2.8\" y2=\"-46.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"20.6\" x2=\"27.0\" y2=\"37.2\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-50.9\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"26.6\" y=\"49.5\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">CH<tspan font-size=\"9\" dy=\"3\">3</tspan><tspan dy=\"-3\">&#8203;</tspan></text><text x=\"7.3\" y=\"72.9\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">3-methyl-2-cyclopentenone</text></svg>", "+ H₂O"], "note": "파랑 탄소가 빨강 C=O 탄소를 물어 고리가 닫히고, 물이 빠져 C=C(보라)가 됩니다."}, {"h": "1,5-다이케톤 → 6원환", "f": ["<svg viewBox=\"-11 -59 178 91\" width=\"205\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"2,6-heptanedione\"><circle cx=\"0.0\" cy=\"0.0\" r=\"11.5\" fill=\"#bfdbfe\"/><circle cx=\"129.9\" cy=\"-15.0\" r=\"11.5\" fill=\"#fecaca\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"52.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"52.0\" y1=\"0.0\" x2=\"77.9\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"77.9\" y1=\"-15.0\" x2=\"103.9\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"103.9\" y1=\"0.0\" x2=\"129.9\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"129.9\" y1=\"-15.0\" x2=\"155.9\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"28.8\" y1=\"-15.0\" x2=\"28.8\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.2\" y1=\"-15.0\" x2=\"23.2\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"132.7\" y1=\"-15.0\" x2=\"132.7\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"127.1\" y1=\"-15.0\" x2=\"127.1\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"129.9\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"77.9\" y=\"28.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">2,6-heptanedione</text></svg>"], "r": "NaOH, EtOH", "t": ["<svg viewBox=\"-67 -74 166 136\" width=\"191\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"3-methyl-2-cyclohexenone\"><line x1=\"0.0\" y1=\"-30.0\" x2=\"26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><line x1=\"21.0\" y1=\"-11.0\" x2=\"21.0\" y2=\"11.0\" stroke=\"#7c3aed\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"0.0\" y2=\"30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"30.0\" x2=\"-26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"15.0\" x2=\"-26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"-15.0\" x2=\"0.0\" y2=\"-30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"2.8\" y1=\"-30.0\" x2=\"2.8\" y2=\"-50.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-30.0\" x2=\"-2.8\" y2=\"-50.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"42.1\" y2=\"24.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-55.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"46.0\" y=\"34.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">CH<tspan font-size=\"9\" dy=\"3\">3</tspan><tspan dy=\"-3\">&#8203;</tspan></text><text x=\"16.1\" y=\"58.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">3-methyl-2-cyclohexenone</text></svg>", "+ H₂O"], "note": "사슬이 탄소 하나 길어 6원환이 됩니다."}], "ch23_1": [{"h": "분자 2개 (Claisen)", "f": ["<svg viewBox=\"-11 -59 82 91\" width=\"95\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"주는 쪽\"><circle cx=\"0.0\" cy=\"0.0\" r=\"11.5\" fill=\"#bfdbfe\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"28.8\" y1=\"-15.0\" x2=\"28.8\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.2\" y1=\"-15.0\" x2=\"23.2\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"42.1\" y2=\"-5.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"46.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">OEt</text><text x=\"30.2\" y=\"28.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">주는 쪽</text></svg>", "+", "<svg viewBox=\"-11 -59 82 91\" width=\"95\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"받는 쪽\"><circle cx=\"26.0\" cy=\"-15.0\" r=\"11.5\" fill=\"#fecaca\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"28.8\" y1=\"-15.0\" x2=\"28.8\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.2\" y1=\"-15.0\" x2=\"23.2\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"42.1\" y2=\"-5.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"46.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">OEt</text><text x=\"30.2\" y=\"28.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">받는 쪽</text></svg>"], "r": "① NaOEt ② H₃O⁺", "t": ["<svg viewBox=\"-37 -44 134 91\" width=\"155\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"ethyl acetoacetate\"><line x1=\"2.8\" y1=\"0.0\" x2=\"2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-0.0\" x2=\"-2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"52.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"54.8\" y1=\"0.0\" x2=\"54.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"49.2\" y1=\"0.0\" x2=\"49.2\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"52.0\" y1=\"0.0\" x2=\"68.1\" y2=\"9.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"52.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"71.9\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">OEt</text><text x=\"30.2\" y=\"43.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">ethyl acetoacetate</text></svg>", "+ EtOH"], "note": "파랑 탄소가 빨강 C=O에 붙고 OEt가 떨어집니다."}, {"h": "분자 1개 안에서 (Dieckmann)", "f": ["<svg viewBox=\"-45 -44 247 91\" width=\"284\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"diethyl heptanedioate\"><circle cx=\"0.0\" cy=\"0.0\" r=\"11.5\" fill=\"#fecaca\"/><circle cx=\"129.9\" cy=\"15.0\" r=\"11.5\" fill=\"#bfdbfe\"/><line x1=\"2.8\" y1=\"0.0\" x2=\"2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-0.0\" x2=\"-2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-16.1\" y2=\"9.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"52.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"52.0\" y1=\"0.0\" x2=\"77.9\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"77.9\" y1=\"15.0\" x2=\"103.9\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"103.9\" y1=\"0.0\" x2=\"129.9\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"129.9\" y1=\"15.0\" x2=\"155.9\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"158.7\" y1=\"0.0\" x2=\"158.7\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"153.1\" y1=\"0.0\" x2=\"153.1\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"155.9\" y1=\"0.0\" x2=\"172.0\" y2=\"9.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"-20.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"end\" fill=\"#1e2433\">EtO</text><text x=\"155.9\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"175.9\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">OEt</text><text x=\"77.9\" y=\"43.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">diethyl heptanedioate</text></svg>"], "r": "① NaOEt ② H₃O⁺", "t": ["<svg viewBox=\"-37 -74 134 136\" width=\"155\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"6원환 β-케토 에스터\"><line x1=\"0.0\" y1=\"-30.0\" x2=\"26.0\" y2=\"-15.0\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"0.0\" y2=\"30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"30.0\" x2=\"-26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"15.0\" x2=\"-26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"-15.0\" x2=\"0.0\" y2=\"-30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"2.8\" y1=\"-30.0\" x2=\"2.8\" y2=\"-50.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-30.0\" x2=\"-2.8\" y2=\"-50.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"52.0\" y2=\"-30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"54.8\" y1=\"-30.0\" x2=\"54.8\" y2=\"-50.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"49.2\" y1=\"-30.0\" x2=\"49.2\" y2=\"-50.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"52.0\" y1=\"-30.0\" x2=\"68.1\" y2=\"-20.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-55.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"52.0\" y=\"-55.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"71.9\" y=\"-10.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">OEt</text><text x=\"30.2\" y=\"58.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">6원환 β-케토 에스터</text></svg>", "+ EtOH"], "note": "같은 분자의 양 끝이 만나 고리가 됩니다."}], "ch23_2": [{"h": "Stork/Michael: β-탄소에 붙임", "f": ["<svg viewBox=\"-47 -74 94 136\" width=\"108\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"cyclohexanone\"><circle cx=\"26.0\" cy=\"-15.0\" r=\"11.5\" fill=\"#bfdbfe\"/><line x1=\"0.0\" y1=\"-30.0\" x2=\"26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"0.0\" y2=\"30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"30.0\" x2=\"-26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"15.0\" x2=\"-26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"-15.0\" x2=\"0.0\" y2=\"-30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"2.8\" y1=\"-30.0\" x2=\"2.8\" y2=\"-50.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-30.0\" x2=\"-2.8\" y2=\"-50.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-55.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"0.0\" y=\"58.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">cyclohexanone</text></svg>", "+", "<svg viewBox=\"-11 -44 100 91\" width=\"115\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"MVK\"><circle cx=\"0.0\" cy=\"0.0\" r=\"11.5\" fill=\"#fecaca\"/><line x1=\"-1.4\" y1=\"2.4\" x2=\"24.6\" y2=\"17.4\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"1.4\" y1=\"-2.4\" x2=\"27.4\" y2=\"12.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"52.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"54.8\" y1=\"0.0\" x2=\"54.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"49.2\" y1=\"0.0\" x2=\"49.2\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"52.0\" y1=\"0.0\" x2=\"77.9\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"52.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"39.0\" y=\"43.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">MVK</text></svg>"], "r": "① pyrrolidine ② MVK ③ H₃O⁺", "t": ["<svg viewBox=\"-37 -74 178 136\" width=\"205\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"1,5-다이케톤\"><line x1=\"0.0\" y1=\"-30.0\" x2=\"26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"0.0\" y2=\"30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"30.0\" x2=\"-26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"15.0\" x2=\"-26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"-15.0\" x2=\"0.0\" y2=\"-30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"2.8\" y1=\"-30.0\" x2=\"2.8\" y2=\"-50.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-30.0\" x2=\"-2.8\" y2=\"-50.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"52.0\" y2=\"-30.0\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><line x1=\"52.0\" y1=\"-30.0\" x2=\"77.9\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"77.9\" y1=\"-15.0\" x2=\"103.9\" y2=\"-30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"106.7\" y1=\"-30.0\" x2=\"106.7\" y2=\"-50.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"101.1\" y1=\"-30.0\" x2=\"101.1\" y2=\"-50.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"103.9\" y1=\"-30.0\" x2=\"129.9\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-55.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"103.9\" y=\"-55.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"52.0\" y=\"58.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">1,5-다이케톤</text></svg>"], "note": "파랑 α-탄소가 MVK 끝의 빨강 β-탄소에 붙습니다."}, {"h": "Robinson: 거기서 고리 하나 더", "f": ["<svg viewBox=\"-37 -74 178 136\" width=\"205\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"1,5-다이케톤 (Michael 생성물)\"><line x1=\"0.0\" y1=\"-30.0\" x2=\"26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"0.0\" y2=\"30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"30.0\" x2=\"-26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"15.0\" x2=\"-26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"-15.0\" x2=\"0.0\" y2=\"-30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"2.8\" y1=\"-30.0\" x2=\"2.8\" y2=\"-50.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-30.0\" x2=\"-2.8\" y2=\"-50.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"52.0\" y2=\"-30.0\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><line x1=\"52.0\" y1=\"-30.0\" x2=\"77.9\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"77.9\" y1=\"-15.0\" x2=\"103.9\" y2=\"-30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"106.7\" y1=\"-30.0\" x2=\"106.7\" y2=\"-50.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"101.1\" y1=\"-30.0\" x2=\"101.1\" y2=\"-50.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"103.9\" y1=\"-30.0\" x2=\"129.9\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-55.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"103.9\" y=\"-55.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"52.0\" y=\"58.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">1,5-다이케톤 (Michael 생성물)</text></svg>"], "r": "NaOH, Δ", "t": ["<svg viewBox=\"-115 -44 152 106\" width=\"175\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"Δ¹⁽⁹⁾-2-octalone\"><line x1=\"0.0\" y1=\"-30.0\" x2=\"26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"0.0\" y2=\"30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"30.0\" x2=\"-26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"15.0\" x2=\"-26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"-15.0\" x2=\"0.0\" y2=\"-30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"-15.0\" x2=\"-52.0\" y2=\"-30.0\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><line x1=\"-31.9\" y1=\"-12.7\" x2=\"-51.0\" y2=\"-23.7\" stroke=\"#7c3aed\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><line x1=\"-52.0\" y1=\"-30.0\" x2=\"-77.9\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-77.9\" y1=\"-15.0\" x2=\"-77.9\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-77.9\" y1=\"15.0\" x2=\"-52.0\" y2=\"30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-52.0\" y1=\"30.0\" x2=\"-26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-76.5\" y1=\"-17.4\" x2=\"-95.6\" y2=\"-28.4\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-79.3\" y1=\"-12.6\" x2=\"-98.4\" y2=\"-23.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"-103.9\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"-39.0\" y=\"58.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">Δ¹⁽⁹⁾-2-octalone</text></svg>", "+ H₂O"], "note": "분자 내 알돌 + 탈수로 6원환이 하나 더 생깁니다."}], "ch23_3": [{"h": "혼합 알돌: α-H 없는 알데하이드", "f": ["<svg viewBox=\"-41 -40 127 98\" width=\"146\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"PhCHO × 2\"><circle cx=\"60.0\" cy=\"0.0\" r=\"11.5\" fill=\"#fecaca\"/><line x1=\"30.0\" y1=\"0.0\" x2=\"15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.7\" y1=\"1.0\" x2=\"12.7\" y2=\"20.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"26.0\" x2=\"-15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"26.0\" x2=\"-30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-12.7\" y1=\"20.0\" x2=\"-23.7\" y2=\"1.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-30.0\" y1=\"0.0\" x2=\"-15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"-26.0\" x2=\"15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-11.0\" y1=\"-21.0\" x2=\"11.0\" y2=\"-21.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"-26.0\" x2=\"30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"30.0\" y1=\"0.0\" x2=\"60.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"62.4\" y1=\"1.4\" x2=\"72.7\" y2=\"-16.4\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"57.6\" y1=\"-1.4\" x2=\"67.8\" y2=\"-19.2\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"75.0\" y=\"-21.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"22.5\" y=\"54.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">PhCHO × 2</text></svg>", "+", "<svg viewBox=\"-37 -44 74 91\" width=\"85\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"acetone\"><circle cx=\"-26.0\" cy=\"15.0\" r=\"11.5\" fill=\"#bfdbfe\"/><circle cx=\"26.0\" cy=\"15.0\" r=\"11.5\" fill=\"#bfdbfe\"/><line x1=\"2.8\" y1=\"0.0\" x2=\"2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-0.0\" x2=\"-2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"0.0\" y=\"43.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">acetone</text></svg>"], "r": "NaOH, EtOH", "t": ["<svg viewBox=\"-141 -44 282 136\" width=\"324\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"dibenzalacetone\"><line x1=\"2.8\" y1=\"0.0\" x2=\"2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-0.0\" x2=\"-2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-24.6\" y1=\"12.6\" x2=\"-50.6\" y2=\"-2.4\" stroke=\"#7c3aed\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-27.4\" y1=\"17.4\" x2=\"-53.4\" y2=\"2.4\" stroke=\"#7c3aed\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"-52.0\" y1=\"0.0\" x2=\"-77.9\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-77.9\" y1=\"15.0\" x2=\"-103.9\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-83.9\" y1=\"17.3\" x2=\"-103.0\" y2=\"6.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-103.9\" y1=\"0.0\" x2=\"-129.9\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-129.9\" y1=\"15.0\" x2=\"-129.9\" y2=\"45.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-124.9\" y1=\"19.0\" x2=\"-124.9\" y2=\"41.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-129.9\" y1=\"45.0\" x2=\"-103.9\" y2=\"60.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-103.9\" y1=\"60.0\" x2=\"-77.9\" y2=\"45.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-103.0\" y1=\"53.7\" x2=\"-83.9\" y2=\"42.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-77.9\" y1=\"45.0\" x2=\"-77.9\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"27.4\" y1=\"17.4\" x2=\"53.4\" y2=\"2.4\" stroke=\"#7c3aed\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"24.6\" y1=\"12.6\" x2=\"50.6\" y2=\"-2.4\" stroke=\"#7c3aed\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"52.0\" y1=\"0.0\" x2=\"77.9\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"77.9\" y1=\"15.0\" x2=\"77.9\" y2=\"45.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"82.9\" y1=\"19.0\" x2=\"82.9\" y2=\"41.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"77.9\" y1=\"45.0\" x2=\"103.9\" y2=\"60.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"103.9\" y1=\"60.0\" x2=\"129.9\" y2=\"45.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"104.9\" y1=\"53.7\" x2=\"123.9\" y2=\"42.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"129.9\" y1=\"45.0\" x2=\"129.9\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"129.9\" y1=\"15.0\" x2=\"103.9\" y2=\"-0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"123.9\" y1=\"17.3\" x2=\"104.9\" y2=\"6.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"103.9\" y1=\"-0.0\" x2=\"77.9\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"0.0\" y=\"88.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">dibenzalacetone</text></svg>", "+ 2 H₂O"], "note": "acetone 양쪽 α-탄소가 PhCHO를 하나씩 붙잡고 물이 빠집니다."}, {"h": "Knoevenagel형: 더 산성인 쪽이 공격", "f": ["<svg viewBox=\"-33 -38 100 95\" width=\"115\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"cyclopentanone\"><circle cx=\"25.5\" cy=\"0.0\" r=\"11.5\" fill=\"#fecaca\"/><line x1=\"25.5\" y1=\"0.0\" x2=\"7.9\" y2=\"24.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"7.9\" y1=\"24.3\" x2=\"-20.6\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-20.6\" y1=\"15.0\" x2=\"-20.6\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-20.6\" y1=\"-15.0\" x2=\"7.9\" y2=\"-24.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"7.9\" y1=\"-24.3\" x2=\"25.5\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"25.5\" y1=\"2.8\" x2=\"47.5\" y2=\"2.8\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"25.5\" y1=\"-2.8\" x2=\"47.5\" y2=\"-2.8\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"55.5\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"17.4\" y=\"52.3\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">cyclopentanone</text></svg>", "+", "<svg viewBox=\"-63 -59 134 91\" width=\"155\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"ethyl acetoacetate\"><circle cx=\"0.0\" cy=\"0.0\" r=\"11.5\" fill=\"#bfdbfe\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-23.2\" y1=\"-15.0\" x2=\"-23.2\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-28.8\" y1=\"-15.0\" x2=\"-28.8\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"-15.0\" x2=\"-52.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"28.8\" y1=\"-15.0\" x2=\"28.8\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.2\" y1=\"-15.0\" x2=\"23.2\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"42.1\" y2=\"-5.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"-26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"46.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">OEt</text><text x=\"4.3\" y=\"28.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">ethyl acetoacetate</text></svg>"], "r": "NaOEt, EtOH", "t": ["<svg viewBox=\"-32 -66 152 150\" width=\"174\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"축합 생성물\"><line x1=\"25.5\" y1=\"0.0\" x2=\"7.9\" y2=\"24.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"7.9\" y1=\"24.3\" x2=\"-20.6\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-20.6\" y1=\"15.0\" x2=\"-20.6\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-20.6\" y1=\"-15.0\" x2=\"7.9\" y2=\"-24.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"7.9\" y1=\"-24.3\" x2=\"25.5\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"25.5\" y1=\"2.8\" x2=\"55.5\" y2=\"2.8\" stroke=\"#7c3aed\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"25.5\" y1=\"-2.8\" x2=\"55.5\" y2=\"-2.8\" stroke=\"#7c3aed\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"55.5\" y1=\"0.0\" x2=\"70.5\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"70.5\" y1=\"-23.2\" x2=\"92.5\" y2=\"-23.2\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"70.5\" y1=\"-28.8\" x2=\"92.5\" y2=\"-28.8\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"70.5\" y1=\"-26.0\" x2=\"55.5\" y2=\"-52.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"55.5\" y1=\"0.0\" x2=\"70.5\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"68.1\" y1=\"24.6\" x2=\"57.8\" y2=\"42.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"72.9\" y1=\"27.4\" x2=\"62.7\" y2=\"45.1\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"70.5\" y1=\"26.0\" x2=\"89.1\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"100.5\" y=\"-21.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"55.5\" y=\"56.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"94.5\" y=\"30.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">OEt</text><text x=\"44.2\" y=\"80.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">축합 생성물</text></svg>", "+ H₂O"], "note": "두 C=O 사이 탄소가 고리 C=O 탄소와 C=C를 만듭니다."}], "ch21_24_0": [{"h": "산 → 아마이드: OH 자리에 N", "f": ["<svg viewBox=\"-41 -40 129 98\" width=\"148\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"benzoic acid\"><circle cx=\"60.0\" cy=\"0.0\" r=\"11.5\" fill=\"#fecaca\"/><line x1=\"30.0\" y1=\"0.0\" x2=\"15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.7\" y1=\"1.0\" x2=\"12.7\" y2=\"20.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"26.0\" x2=\"-15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"26.0\" x2=\"-30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-12.7\" y1=\"20.0\" x2=\"-23.7\" y2=\"1.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-30.0\" y1=\"0.0\" x2=\"-15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"-26.0\" x2=\"15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-11.0\" y1=\"-21.0\" x2=\"11.0\" y2=\"-21.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"-26.0\" x2=\"30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"30.0\" y1=\"0.0\" x2=\"60.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"62.4\" y1=\"1.4\" x2=\"72.7\" y2=\"-16.4\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"57.6\" y1=\"-1.4\" x2=\"67.8\" y2=\"-19.2\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"0.0\" x2=\"70.2\" y2=\"17.8\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"75.0\" y=\"-21.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"75.0\" y=\"30.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><text x=\"23.4\" y=\"54.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">benzoic acid</text></svg>"], "r": "① SOCl₂ ② (CH₃)₂NH", "t": ["<svg viewBox=\"-41 -40 157 124\" width=\"181\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"N,N-dimethylbenzamide\"><line x1=\"30.0\" y1=\"0.0\" x2=\"15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.7\" y1=\"1.0\" x2=\"12.7\" y2=\"20.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"26.0\" x2=\"-15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"26.0\" x2=\"-30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-12.7\" y1=\"20.0\" x2=\"-23.7\" y2=\"1.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-30.0\" y1=\"0.0\" x2=\"-15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"-26.0\" x2=\"15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-11.0\" y1=\"-21.0\" x2=\"11.0\" y2=\"-21.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"-26.0\" x2=\"30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"30.0\" y1=\"0.0\" x2=\"60.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"62.4\" y1=\"1.4\" x2=\"72.7\" y2=\"-16.4\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"57.6\" y1=\"-1.4\" x2=\"67.8\" y2=\"-19.2\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"0.0\" x2=\"70.2\" y2=\"17.8\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><line x1=\"83.0\" y1=\"26.0\" x2=\"105.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"70.2\" y1=\"34.2\" x2=\"60.0\" y2=\"52.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"75.0\" y=\"-21.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"75.0\" y=\"30.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">N</text><text x=\"37.5\" y=\"80.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">N,N-dimethylbenzamide</text></svg>"], "note": "C=O는 그대로이고 OH가 N으로 바뀝니다."}, {"h": "아마이드 → 아민: C=O가 CH₂로", "f": ["<svg viewBox=\"-41 -40 157 98\" width=\"181\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"N-methylbenzamide\"><line x1=\"30.0\" y1=\"0.0\" x2=\"15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.7\" y1=\"1.0\" x2=\"12.7\" y2=\"20.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"26.0\" x2=\"-15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"26.0\" x2=\"-30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-12.7\" y1=\"20.0\" x2=\"-23.7\" y2=\"1.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-30.0\" y1=\"0.0\" x2=\"-15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"-26.0\" x2=\"15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-11.0\" y1=\"-21.0\" x2=\"11.0\" y2=\"-21.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"-26.0\" x2=\"30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"30.0\" y1=\"0.0\" x2=\"60.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"62.4\" y1=\"1.4\" x2=\"72.7\" y2=\"-16.4\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"57.6\" y1=\"-1.4\" x2=\"67.8\" y2=\"-19.2\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"0.0\" x2=\"70.2\" y2=\"17.8\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"86.4\" y1=\"26.0\" x2=\"105.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"75.0\" y=\"-21.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"75.0\" y=\"30.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">NH</text><text x=\"37.5\" y=\"54.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">N-methylbenzamide</text></svg>"], "r": "① LiAlH₄ ② H₂O", "t": ["<svg viewBox=\"-41 -40 157 98\" width=\"181\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"N-methylbenzylamine\"><circle cx=\"60.0\" cy=\"0.0\" r=\"11.5\" fill=\"#bbf7d0\"/><line x1=\"30.0\" y1=\"0.0\" x2=\"15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.7\" y1=\"1.0\" x2=\"12.7\" y2=\"20.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"26.0\" x2=\"-15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"26.0\" x2=\"-30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-12.7\" y1=\"20.0\" x2=\"-23.7\" y2=\"1.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-30.0\" y1=\"0.0\" x2=\"-15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"-26.0\" x2=\"15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-11.0\" y1=\"-21.0\" x2=\"11.0\" y2=\"-21.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"-26.0\" x2=\"30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"30.0\" y1=\"0.0\" x2=\"60.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"0.0\" x2=\"70.2\" y2=\"17.8\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"86.4\" y1=\"26.0\" x2=\"105.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"75.0\" y=\"30.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">NH</text><text x=\"37.5\" y=\"54.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">N-methylbenzylamine</text></svg>"], "note": "산소가 없어지고 초록 CH₂가 남습니다."}], "ch21_24_1": [{"h": "탄소 수 그대로 (Gabriel)", "f": ["<svg viewBox=\"-41 -40 129 98\" width=\"148\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"benzyl bromide\"><line x1=\"30.0\" y1=\"0.0\" x2=\"15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.7\" y1=\"1.0\" x2=\"12.7\" y2=\"20.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"26.0\" x2=\"-15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"26.0\" x2=\"-30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-12.7\" y1=\"20.0\" x2=\"-23.7\" y2=\"1.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-30.0\" y1=\"0.0\" x2=\"-15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"-26.0\" x2=\"15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-11.0\" y1=\"-21.0\" x2=\"11.0\" y2=\"-21.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"-26.0\" x2=\"30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"30.0\" y1=\"0.0\" x2=\"60.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"0.0\" x2=\"70.2\" y2=\"17.8\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"75.0\" y=\"30.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">Br</text><text x=\"23.4\" y=\"54.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">benzyl bromide</text></svg>"], "r": "① phthalimide K ② NaOH", "t": ["<svg viewBox=\"-41 -40 136 98\" width=\"156\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"benzylamine\"><line x1=\"30.0\" y1=\"0.0\" x2=\"15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.7\" y1=\"1.0\" x2=\"12.7\" y2=\"20.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"26.0\" x2=\"-15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"26.0\" x2=\"-30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-12.7\" y1=\"20.0\" x2=\"-23.7\" y2=\"1.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-30.0\" y1=\"0.0\" x2=\"-15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"-26.0\" x2=\"15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-11.0\" y1=\"-21.0\" x2=\"11.0\" y2=\"-21.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"-26.0\" x2=\"30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"30.0\" y1=\"0.0\" x2=\"60.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"0.0\" x2=\"70.2\" y2=\"17.8\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><text x=\"69.0\" y=\"30.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">NH<tspan font-size=\"9\" dy=\"3\">2</tspan><tspan dy=\"-3\">&#8203;</tspan></text><text x=\"26.8\" y=\"54.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">benzylamine</text></svg>"], "note": "Br 자리에 NH₂. 탄소 7개 → 7개."}, {"h": "탄소 1개 감소 (Curtius)", "f": ["<svg viewBox=\"-41 -40 129 98\" width=\"148\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"benzoic acid (C7)\"><circle cx=\"60.0\" cy=\"0.0\" r=\"11.5\" fill=\"#fecaca\"/><line x1=\"30.0\" y1=\"0.0\" x2=\"15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.7\" y1=\"1.0\" x2=\"12.7\" y2=\"20.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"26.0\" x2=\"-15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"26.0\" x2=\"-30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-12.7\" y1=\"20.0\" x2=\"-23.7\" y2=\"1.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-30.0\" y1=\"0.0\" x2=\"-15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"-26.0\" x2=\"15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-11.0\" y1=\"-21.0\" x2=\"11.0\" y2=\"-21.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"-26.0\" x2=\"30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"30.0\" y1=\"0.0\" x2=\"60.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"62.4\" y1=\"1.4\" x2=\"72.7\" y2=\"-16.4\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"57.6\" y1=\"-1.4\" x2=\"67.8\" y2=\"-19.2\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"0.0\" x2=\"70.2\" y2=\"17.8\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"75.0\" y=\"-21.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"75.0\" y=\"30.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><text x=\"23.4\" y=\"54.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">benzoic acid (C7)</text></svg>"], "r": "① SOCl₂ ② NaN₃ ③ Δ ④ H₂O", "t": ["<svg viewBox=\"-41 -40 120 98\" width=\"139\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"aniline (C6)\"><line x1=\"30.0\" y1=\"0.0\" x2=\"15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.7\" y1=\"1.0\" x2=\"12.7\" y2=\"20.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"26.0\" x2=\"-15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"26.0\" x2=\"-30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-12.7\" y1=\"20.0\" x2=\"-23.7\" y2=\"1.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-30.0\" y1=\"0.0\" x2=\"-15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"-26.0\" x2=\"15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-11.0\" y1=\"-21.0\" x2=\"11.0\" y2=\"-21.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"-26.0\" x2=\"30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"30.0\" y1=\"0.0\" x2=\"48.6\" y2=\"0.0\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><text x=\"54.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">NH<tspan font-size=\"9\" dy=\"3\">2</tspan><tspan dy=\"-3\">&#8203;</tspan></text><text x=\"19.2\" y=\"54.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">aniline (C6)</text></svg>", "+ CO₂"], "note": "C=O 탄소가 CO₂로 빠지고 N이 고리에 바로 붙습니다."}], "ch21_24_2": [{"h": "환원성 아민화: C–N 만들기", "f": ["<svg viewBox=\"-41 -40 127 98\" width=\"146\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"benzaldehyde\"><circle cx=\"60.0\" cy=\"0.0\" r=\"11.5\" fill=\"#fecaca\"/><line x1=\"30.0\" y1=\"0.0\" x2=\"15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.7\" y1=\"1.0\" x2=\"12.7\" y2=\"20.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"26.0\" x2=\"-15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"26.0\" x2=\"-30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-12.7\" y1=\"20.0\" x2=\"-23.7\" y2=\"1.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-30.0\" y1=\"0.0\" x2=\"-15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"-26.0\" x2=\"15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-11.0\" y1=\"-21.0\" x2=\"11.0\" y2=\"-21.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"-26.0\" x2=\"30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"30.0\" y1=\"0.0\" x2=\"60.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"62.4\" y1=\"1.4\" x2=\"72.7\" y2=\"-16.4\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"57.6\" y1=\"-1.4\" x2=\"67.8\" y2=\"-19.2\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"75.0\" y=\"-21.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"22.5\" y=\"54.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">benzaldehyde</text></svg>"], "r": "(CH₃)₂NH, NaBH(OAc)₃", "t": ["<svg viewBox=\"-42 -40 160 124\" width=\"184\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"N,N-dimethylbenzylamine\"><line x1=\"30.0\" y1=\"0.0\" x2=\"15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.7\" y1=\"1.0\" x2=\"12.7\" y2=\"20.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"26.0\" x2=\"-15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"26.0\" x2=\"-30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-12.7\" y1=\"20.0\" x2=\"-23.7\" y2=\"1.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-30.0\" y1=\"0.0\" x2=\"-15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"-26.0\" x2=\"15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-11.0\" y1=\"-21.0\" x2=\"11.0\" y2=\"-21.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"-26.0\" x2=\"30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"30.0\" y1=\"0.0\" x2=\"60.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"0.0\" x2=\"70.2\" y2=\"17.8\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><line x1=\"83.0\" y1=\"26.0\" x2=\"105.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"70.2\" y1=\"34.2\" x2=\"60.0\" y2=\"52.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"75.0\" y=\"30.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">N</text><text x=\"37.5\" y=\"80.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">N,N-dimethylbenzylamine</text></svg>"], "note": "O가 빠지고 그 탄소에 N(CH₃)₂가 붙습니다."}, {"h": "Hofmann 제거: C–N 끊기", "f": ["<svg viewBox=\"-41 -40 120 98\" width=\"139\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"cyclohexylamine\"><line x1=\"30.0\" y1=\"0.0\" x2=\"15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"26.0\" x2=\"-15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"26.0\" x2=\"-30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-30.0\" y1=\"0.0\" x2=\"-15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"-26.0\" x2=\"15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"-26.0\" x2=\"30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"30.0\" y1=\"0.0\" x2=\"48.6\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"54.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">NH<tspan font-size=\"9\" dy=\"3\">2</tspan><tspan dy=\"-3\">&#8203;</tspan></text><text x=\"19.2\" y=\"54.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">cyclohexylamine</text></svg>"], "r": "① CH₃I 과량 ② Ag₂O, H₂O ③ Δ", "t": ["<svg viewBox=\"-41 -40 82 98\" width=\"94\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"cyclohexene\"><line x1=\"30.0\" y1=\"0.0\" x2=\"15.0\" y2=\"26.0\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><line x1=\"23.7\" y1=\"1.0\" x2=\"12.7\" y2=\"20.0\" stroke=\"#7c3aed\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"26.0\" x2=\"-15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"26.0\" x2=\"-30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-30.0\" y1=\"0.0\" x2=\"-15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"-26.0\" x2=\"15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"-26.0\" x2=\"30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"54.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">cyclohexene</text></svg>", "+ N(CH₃)₃"], "note": "N과 옆 탄소의 H가 빠지고 C=C가 생깁니다."}], "ch21_24_3": [{"h": "Hofmann 자리옮김", "f": ["<svg viewBox=\"-41 -40 136 98\" width=\"156\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"benzamide\"><line x1=\"30.0\" y1=\"0.0\" x2=\"15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.7\" y1=\"1.0\" x2=\"12.7\" y2=\"20.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"26.0\" x2=\"-15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"26.0\" x2=\"-30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-12.7\" y1=\"20.0\" x2=\"-23.7\" y2=\"1.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-30.0\" y1=\"0.0\" x2=\"-15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"-26.0\" x2=\"15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-11.0\" y1=\"-21.0\" x2=\"11.0\" y2=\"-21.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"-26.0\" x2=\"30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"30.0\" y1=\"0.0\" x2=\"60.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"62.4\" y1=\"1.4\" x2=\"72.7\" y2=\"-16.4\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"57.6\" y1=\"-1.4\" x2=\"67.8\" y2=\"-19.2\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"0.0\" x2=\"70.2\" y2=\"17.8\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"75.0\" y=\"-21.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"69.0\" y=\"30.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">NH<tspan font-size=\"9\" dy=\"3\">2</tspan><tspan dy=\"-3\">&#8203;</tspan></text><text x=\"26.8\" y=\"54.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">benzamide</text></svg>"], "r": "Br₂, NaOH", "t": ["<svg viewBox=\"-41 -40 120 98\" width=\"139\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"aniline\"><line x1=\"30.0\" y1=\"0.0\" x2=\"15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.7\" y1=\"1.0\" x2=\"12.7\" y2=\"20.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"26.0\" x2=\"-15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"26.0\" x2=\"-30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-12.7\" y1=\"20.0\" x2=\"-23.7\" y2=\"1.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-30.0\" y1=\"0.0\" x2=\"-15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"-26.0\" x2=\"15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-11.0\" y1=\"-21.0\" x2=\"11.0\" y2=\"-21.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"-26.0\" x2=\"30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"30.0\" y1=\"0.0\" x2=\"48.6\" y2=\"0.0\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><text x=\"54.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">NH<tspan font-size=\"9\" dy=\"3\">2</tspan><tspan dy=\"-3\">&#8203;</tspan></text><text x=\"19.2\" y=\"54.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">aniline</text></svg>", "+ CO₂"], "note": "C=O 탄소가 빠집니다."}, {"h": "Sandmeyer", "f": ["<svg viewBox=\"-41 -40 120 98\" width=\"139\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"aniline\"><line x1=\"30.0\" y1=\"0.0\" x2=\"15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.7\" y1=\"1.0\" x2=\"12.7\" y2=\"20.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"26.0\" x2=\"-15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"26.0\" x2=\"-30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-12.7\" y1=\"20.0\" x2=\"-23.7\" y2=\"1.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-30.0\" y1=\"0.0\" x2=\"-15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"-26.0\" x2=\"15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-11.0\" y1=\"-21.0\" x2=\"11.0\" y2=\"-21.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"-26.0\" x2=\"30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"30.0\" y1=\"0.0\" x2=\"48.6\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"54.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">NH<tspan font-size=\"9\" dy=\"3\">2</tspan><tspan dy=\"-3\">&#8203;</tspan></text><text x=\"19.2\" y=\"54.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">aniline</text></svg>"], "r": "① NaNO₂, HCl, 0–5 °C ② CuCl", "t": ["<svg viewBox=\"-41 -40 114 98\" width=\"131\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"chlorobenzene\"><line x1=\"30.0\" y1=\"0.0\" x2=\"15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.7\" y1=\"1.0\" x2=\"12.7\" y2=\"20.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"26.0\" x2=\"-15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"26.0\" x2=\"-30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-12.7\" y1=\"20.0\" x2=\"-23.7\" y2=\"1.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-30.0\" y1=\"0.0\" x2=\"-15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"-26.0\" x2=\"15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-11.0\" y1=\"-21.0\" x2=\"11.0\" y2=\"-21.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"-26.0\" x2=\"30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"30.0\" y1=\"0.0\" x2=\"48.6\" y2=\"0.0\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><text x=\"60.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">Cl</text><text x=\"15.9\" y=\"54.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">chlorobenzene</text></svg>", "+ N₂"], "note": "NH₂ 자리가 Cl(또는 Br, CN)로 바뀝니다."}], "ch30_0": [{"h": "Cope (탄소만)", "f": ["<svg viewBox=\"-11 -48 116 114\" width=\"134\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"1,5-heptadiene\"><line x1=\"30.0\" y1=\"-34.0\" x2=\"0.0\" y2=\"-17.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"29.0\" y1=\"-27.7\" x2=\"5.9\" y2=\"-14.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"-17.0\" x2=\"0.0\" y2=\"17.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"17.0\" x2=\"30.0\" y2=\"34.0\" stroke=\"#dc2626\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-dasharray=\"4 4\"/><line x1=\"30.0\" y1=\"34.0\" x2=\"60.0\" y2=\"17.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"17.0\" x2=\"60.0\" y2=\"-17.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"55.0\" y1=\"13.0\" x2=\"55.0\" y2=\"-13.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"-17.0\" x2=\"76.1\" y2=\"-26.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"80.0\" y=\"-27.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">CH<tspan font-size=\"9\" dy=\"3\">3</tspan><tspan dy=\"-3\">&#8203;</tspan></text><text x=\"47.2\" y=\"62.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">1,5-heptadiene</text></svg>"], "r": "Δ", "t": ["<svg viewBox=\"-31 -48 153 114\" width=\"176\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"3-methyl-1,5-hexadiene\"><line x1=\"30.0\" y1=\"-34.0\" x2=\"0.0\" y2=\"-17.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"-17.0\" x2=\"0.0\" y2=\"17.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"5.0\" y1=\"-13.0\" x2=\"5.0\" y2=\"13.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"30.0\" y1=\"34.0\" x2=\"60.0\" y2=\"17.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"31.0\" y1=\"27.7\" x2=\"54.1\" y2=\"14.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"17.0\" x2=\"60.0\" y2=\"-17.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"-17.0\" x2=\"30.0\" y2=\"-34.0\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"-17.0\" x2=\"76.1\" y2=\"-26.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"80.0\" y=\"-27.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">CH<tspan font-size=\"9\" dy=\"3\">3</tspan><tspan dy=\"-3\">&#8203;</tspan></text><text x=\"46.1\" y=\"62.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">3-methyl-1,5-hexadiene</text></svg>"], "note": "빨강 점선 결합이 끊기고 보라 결합이 생기며, 이중결합 2개가 한 칸씩 옮겨갑니다."}, {"h": "Claisen (O 포함)", "f": ["<svg viewBox=\"-37 -44 152 106\" width=\"175\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"allyl phenyl ether\"><line x1=\"26.0\" y1=\"-15.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"21.0\" y1=\"-11.0\" x2=\"21.0\" y2=\"11.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"0.0\" y2=\"30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"30.0\" x2=\"-26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-1.0\" y1=\"23.7\" x2=\"-20.0\" y2=\"12.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"15.0\" x2=\"-26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"-15.0\" x2=\"-0.0\" y2=\"-30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-20.0\" y1=\"-12.7\" x2=\"-1.0\" y2=\"-23.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-0.0\" y1=\"-30.0\" x2=\"26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"45.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"58.9\" y1=\"-26.0\" x2=\"77.9\" y2=\"-15.0\" stroke=\"#dc2626\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-dasharray=\"4 4\"/><line x1=\"77.9\" y1=\"-15.0\" x2=\"77.9\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"76.5\" y1=\"17.4\" x2=\"102.5\" y2=\"32.4\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"79.3\" y1=\"12.6\" x2=\"105.3\" y2=\"27.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"52.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"39.0\" y=\"58.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">allyl phenyl ether</text></svg>"], "r": "250 °C", "t": ["<svg viewBox=\"-37 -44 152 106\" width=\"175\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"o-allylphenol\"><line x1=\"26.0\" y1=\"-15.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"21.0\" y1=\"-11.0\" x2=\"21.0\" y2=\"11.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"0.0\" y2=\"30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"30.0\" x2=\"-26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-1.0\" y1=\"23.7\" x2=\"-20.0\" y2=\"12.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"15.0\" x2=\"-26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"-15.0\" x2=\"-0.0\" y2=\"-30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-20.0\" y1=\"-12.7\" x2=\"-1.0\" y2=\"-23.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-0.0\" y1=\"-30.0\" x2=\"26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"42.1\" y2=\"-24.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"52.0\" y2=\"30.0\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><line x1=\"52.0\" y1=\"30.0\" x2=\"77.9\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"76.5\" y1=\"17.4\" x2=\"102.5\" y2=\"32.4\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"79.3\" y1=\"12.6\" x2=\"105.3\" y2=\"27.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"52.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><text x=\"39.0\" y=\"58.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">o-allylphenol</text></svg>"], "note": "O–C가 끊기고 고리의 옆자리(ortho)에 C–C가 생깁니다."}], "ch30_1": [{"h": "4π → 4원환", "f": ["<svg viewBox=\"-31 -59 120 166\" width=\"138\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"(2E,4Z)-hexadiene\"><line x1=\"0.0\" y1=\"0.0\" x2=\"0.0\" y2=\"30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"1.4\" y1=\"2.4\" x2=\"27.4\" y2=\"-12.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-1.4\" y1=\"-2.4\" x2=\"24.6\" y2=\"-17.4\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-1.4\" y1=\"32.4\" x2=\"24.6\" y2=\"47.4\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"1.4\" y1=\"27.6\" x2=\"27.4\" y2=\"42.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"26.0\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"45.0\" x2=\"42.1\" y2=\"35.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"45.0\" y2=\"-4.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"45.0\" x2=\"26.0\" y2=\"65.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">CH<tspan font-size=\"9\" dy=\"3\">3</tspan><tspan dy=\"-3\">&#8203;</tspan></text><text x=\"46.0\" y=\"34.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">CH<tspan font-size=\"9\" dy=\"3\">3</tspan><tspan dy=\"-3\">&#8203;</tspan></text><text x=\"52.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><text x=\"26.0\" y=\"79.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><text x=\"29.1\" y=\"103.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">(2E,4Z)-hexadiene</text></svg>"], "r": "Δ (콘)  /  hν (디스)", "t": ["<svg viewBox=\"-11 -35 84 120\" width=\"96\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"Δ: cis\"><line x1=\"0.0\" y1=\"0.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"5.0\" y1=\"4.0\" x2=\"5.0\" y2=\"28.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"32.0\" x2=\"32.0\" y2=\"32.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"32.0\" y1=\"32.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><line x1=\"32.0\" y1=\"0.0\" x2=\"0.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><polygon points=\"32.0,0.0 48.0,-10.3 42.3,-16.0\" fill=\"#1e2433\"/><polygon points=\"32.0,32.0 42.3,48.0 48.0,42.3\" fill=\"#1e2433\"/><text x=\"47.2\" y=\"-16.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">CH<tspan font-size=\"9\" dy=\"3\">3</tspan><tspan dy=\"-3\">&#8203;</tspan></text><text x=\"47.2\" y=\"57.8\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">CH<tspan font-size=\"9\" dy=\"3\">3</tspan><tspan dy=\"-3\">&#8203;</tspan></text><text x=\"30.9\" y=\"81.2\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">Δ: cis</text></svg>", "또는", "<svg viewBox=\"-11 -35 84 120\" width=\"96\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"hν: trans\"><line x1=\"0.0\" y1=\"0.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"5.0\" y1=\"4.0\" x2=\"5.0\" y2=\"28.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"32.0\" x2=\"32.0\" y2=\"32.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"32.0\" y1=\"32.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><line x1=\"32.0\" y1=\"0.0\" x2=\"0.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><polygon points=\"32.0,0.0 48.0,-10.3 42.3,-16.0\" fill=\"#1e2433\"/><line x1=\"33.5\" y1=\"34.5\" x2=\"34.5\" y2=\"33.5\" stroke=\"#1e2433\" stroke-width=\"1.4\"/><line x1=\"35.1\" y1=\"37.0\" x2=\"37.0\" y2=\"35.1\" stroke=\"#1e2433\" stroke-width=\"1.4\"/><line x1=\"36.6\" y1=\"39.5\" x2=\"39.5\" y2=\"36.6\" stroke=\"#1e2433\" stroke-width=\"1.4\"/><line x1=\"38.2\" y1=\"42.0\" x2=\"42.0\" y2=\"38.2\" stroke=\"#1e2433\" stroke-width=\"1.4\"/><line x1=\"39.7\" y1=\"44.5\" x2=\"44.5\" y2=\"39.7\" stroke=\"#1e2433\" stroke-width=\"1.4\"/><line x1=\"41.3\" y1=\"47.0\" x2=\"47.0\" y2=\"41.3\" stroke=\"#1e2433\" stroke-width=\"1.4\"/><text x=\"47.2\" y=\"-16.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">CH<tspan font-size=\"9\" dy=\"3\">3</tspan><tspan dy=\"-3\">&#8203;</tspan></text><text x=\"47.2\" y=\"57.8\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">CH<tspan font-size=\"9\" dy=\"3\">3</tspan><tspan dy=\"-3\">&#8203;</tspan></text><text x=\"30.9\" y=\"81.2\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">hν: trans</text></svg>"], "note": "양 끝 탄소가 이어져(보라) 4원환이 됩니다. 쐐기 = 앞, 점선 쐐기 = 뒤."}, {"h": "6π → 6원환", "f": ["<svg viewBox=\"-27 -78 147 144\" width=\"169\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"(2E,4Z,6E)-octatriene\"><line x1=\"30.0\" y1=\"-34.0\" x2=\"0.0\" y2=\"-17.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"29.0\" y1=\"-27.7\" x2=\"5.9\" y2=\"-14.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"-17.0\" x2=\"0.0\" y2=\"17.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"17.0\" x2=\"30.0\" y2=\"34.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"5.9\" y1=\"14.6\" x2=\"29.0\" y2=\"27.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"30.0\" y1=\"34.0\" x2=\"60.0\" y2=\"17.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"17.0\" x2=\"60.0\" y2=\"-17.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"55.0\" y1=\"13.0\" x2=\"55.0\" y2=\"-13.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"30.0\" y1=\"-34.0\" x2=\"30.0\" y2=\"-54.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"-17.0\" x2=\"76.1\" y2=\"-26.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"30.0\" y=\"-59.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">CH<tspan font-size=\"9\" dy=\"3\">3</tspan><tspan dy=\"-3\">&#8203;</tspan></text><text x=\"80.0\" y=\"-27.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">CH<tspan font-size=\"9\" dy=\"3\">3</tspan><tspan dy=\"-3\">&#8203;</tspan></text><text x=\"46.1\" y=\"62.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">(2E,4Z,6E)-octatriene</text></svg>"], "r": "Δ (디스)  /  hν (콘)", "t": ["<svg viewBox=\"-11 -78 116 144\" width=\"134\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"Δ: cis\"><line x1=\"30.0\" y1=\"-34.0\" x2=\"0.0\" y2=\"-17.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"-17.0\" x2=\"0.0\" y2=\"17.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"5.0\" y1=\"-13.0\" x2=\"5.0\" y2=\"13.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"17.0\" x2=\"30.0\" y2=\"34.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"30.0\" y1=\"34.0\" x2=\"60.0\" y2=\"17.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"31.0\" y1=\"27.7\" x2=\"54.1\" y2=\"14.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"17.0\" x2=\"60.0\" y2=\"-17.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"-17.0\" x2=\"30.0\" y2=\"-34.0\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><polygon points=\"30.0,-34.0 34.0,-54.5 26.0,-54.5\" fill=\"#1e2433\"/><polygon points=\"60.0,-17.0 78.1,-22.8 74.1,-29.8\" fill=\"#1e2433\"/><text x=\"30.0\" y=\"-59.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">CH<tspan font-size=\"9\" dy=\"3\">3</tspan><tspan dy=\"-3\">&#8203;</tspan></text><text x=\"80.0\" y=\"-27.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">CH<tspan font-size=\"9\" dy=\"3\">3</tspan><tspan dy=\"-3\">&#8203;</tspan></text><text x=\"47.2\" y=\"62.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">Δ: cis</text></svg>", "또는", "<svg viewBox=\"-11 -78 116 144\" width=\"134\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"hν: trans\"><line x1=\"30.0\" y1=\"-34.0\" x2=\"0.0\" y2=\"-17.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"-17.0\" x2=\"0.0\" y2=\"17.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"5.0\" y1=\"-13.0\" x2=\"5.0\" y2=\"13.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"17.0\" x2=\"30.0\" y2=\"34.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"30.0\" y1=\"34.0\" x2=\"60.0\" y2=\"17.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"31.0\" y1=\"27.7\" x2=\"54.1\" y2=\"14.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"17.0\" x2=\"60.0\" y2=\"-17.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"-17.0\" x2=\"30.0\" y2=\"-34.0\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><polygon points=\"30.0,-34.0 34.0,-54.5 26.0,-54.5\" fill=\"#1e2433\"/><line x1=\"62.8\" y1=\"-17.8\" x2=\"62.1\" y2=\"-19.0\" stroke=\"#1e2433\" stroke-width=\"1.4\"/><line x1=\"65.6\" y1=\"-18.7\" x2=\"64.3\" y2=\"-21.0\" stroke=\"#1e2433\" stroke-width=\"1.4\"/><line x1=\"68.4\" y1=\"-19.5\" x2=\"66.4\" y2=\"-23.1\" stroke=\"#1e2433\" stroke-width=\"1.4\"/><line x1=\"71.3\" y1=\"-20.4\" x2=\"68.6\" y2=\"-25.1\" stroke=\"#1e2433\" stroke-width=\"1.4\"/><line x1=\"74.1\" y1=\"-21.2\" x2=\"70.7\" y2=\"-27.1\" stroke=\"#1e2433\" stroke-width=\"1.4\"/><line x1=\"76.9\" y1=\"-22.1\" x2=\"72.8\" y2=\"-29.1\" stroke=\"#1e2433\" stroke-width=\"1.4\"/><text x=\"30.0\" y=\"-59.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">CH<tspan font-size=\"9\" dy=\"3\">3</tspan><tspan dy=\"-3\">&#8203;</tspan></text><text x=\"80.0\" y=\"-27.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">CH<tspan font-size=\"9\" dy=\"3\">3</tspan><tspan dy=\"-3\">&#8203;</tspan></text><text x=\"47.2\" y=\"62.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">hν: trans</text></svg>"], "note": "전자 수가 6이면 4π와 회전 방식이 반대입니다."}], "ch25_26_2": [{"h": "아미노 뼈대는 같고 위로 뻗은 곁사슬만 다릅니다", "f": ["<svg viewBox=\"-45 -14 110 91\" width=\"127\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"Gly\"><line x1=\"0.0\" y1=\"0.0\" x2=\"-16.1\" y2=\"9.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.2\" y1=\"15.0\" x2=\"23.2\" y2=\"35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"28.8\" y1=\"15.0\" x2=\"28.8\" y2=\"35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"42.1\" y2=\"5.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"-20.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"end\" fill=\"#1e2433\">H<tspan font-size=\"9\" dy=\"3\">2</tspan><tspan dy=\"-3\">&#8203;</tspan>N</text><text x=\"26.0\" y=\"49.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"52.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><text x=\"9.6\" y=\"73.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">Gly</text></svg>", "<svg viewBox=\"-45 -59 110 136\" width=\"127\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"Ser\"><line x1=\"0.0\" y1=\"0.0\" x2=\"-16.1\" y2=\"9.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.2\" y1=\"15.0\" x2=\"23.2\" y2=\"35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"28.8\" y1=\"15.0\" x2=\"28.8\" y2=\"35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"42.1\" y2=\"5.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"0.0\" y2=\"-30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"-30.0\" x2=\"16.1\" y2=\"-39.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"-20.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"end\" fill=\"#1e2433\">H<tspan font-size=\"9\" dy=\"3\">2</tspan><tspan dy=\"-3\">&#8203;</tspan>N</text><text x=\"26.0\" y=\"49.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"52.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><text x=\"26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><text x=\"9.6\" y=\"73.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">Ser</text></svg>", "<svg viewBox=\"-45 -59 110 136\" width=\"127\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"Cys\"><line x1=\"0.0\" y1=\"0.0\" x2=\"-16.1\" y2=\"9.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.2\" y1=\"15.0\" x2=\"23.2\" y2=\"35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"28.8\" y1=\"15.0\" x2=\"28.8\" y2=\"35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"42.1\" y2=\"5.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"0.0\" y2=\"-30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"-30.0\" x2=\"16.1\" y2=\"-39.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"-20.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"end\" fill=\"#1e2433\">H<tspan font-size=\"9\" dy=\"3\">2</tspan><tspan dy=\"-3\">&#8203;</tspan>N</text><text x=\"26.0\" y=\"49.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"52.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><text x=\"26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">SH</text><text x=\"9.6\" y=\"73.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">Cys</text></svg>", "<svg viewBox=\"-69 -134 134 211\" width=\"154\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"Lys\"><line x1=\"0.0\" y1=\"0.0\" x2=\"-16.1\" y2=\"9.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.2\" y1=\"15.0\" x2=\"23.2\" y2=\"35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"28.8\" y1=\"15.0\" x2=\"28.8\" y2=\"35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"42.1\" y2=\"5.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"0.0\" y2=\"-30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"-30.0\" x2=\"-26.0\" y2=\"-45.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"-45.0\" x2=\"-26.0\" y2=\"-75.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"-75.0\" x2=\"-52.0\" y2=\"-90.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-52.0\" y1=\"-90.0\" x2=\"-52.0\" y2=\"-110.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"-20.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"end\" fill=\"#1e2433\">H<tspan font-size=\"9\" dy=\"3\">2</tspan><tspan dy=\"-3\">&#8203;</tspan>N</text><text x=\"26.0\" y=\"49.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"52.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><text x=\"-52.0\" y=\"-115.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">NH<tspan font-size=\"9\" dy=\"3\">2</tspan><tspan dy=\"-3\">&#8203;</tspan></text><text x=\"-2.2\" y=\"73.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">Lys</text></svg>", "<svg viewBox=\"-45 -104 162 181\" width=\"187\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"Tyr\"><line x1=\"0.0\" y1=\"0.0\" x2=\"-16.1\" y2=\"9.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.2\" y1=\"15.0\" x2=\"23.2\" y2=\"35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"28.8\" y1=\"15.0\" x2=\"28.8\" y2=\"35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"42.1\" y2=\"5.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"0.0\" y2=\"-30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"-30.0\" x2=\"26.0\" y2=\"-45.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-45.0\" x2=\"52.0\" y2=\"-30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"31.9\" y1=\"-47.3\" x2=\"51.0\" y2=\"-36.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"52.0\" y1=\"-30.0\" x2=\"77.9\" y2=\"-45.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"77.9\" y1=\"-45.0\" x2=\"77.9\" y2=\"-75.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"72.9\" y1=\"-49.0\" x2=\"72.9\" y2=\"-71.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"77.9\" y1=\"-75.0\" x2=\"52.0\" y2=\"-90.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"52.0\" y1=\"-90.0\" x2=\"26.0\" y2=\"-75.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"51.0\" y1=\"-83.7\" x2=\"31.9\" y2=\"-72.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-75.0\" x2=\"26.0\" y2=\"-45.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"77.9\" y1=\"-75.0\" x2=\"94.1\" y2=\"-84.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"-20.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"end\" fill=\"#1e2433\">H<tspan font-size=\"9\" dy=\"3\">2</tspan><tspan dy=\"-3\">&#8203;</tspan>N</text><text x=\"26.0\" y=\"49.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"52.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><text x=\"103.9\" y=\"-85.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><text x=\"35.6\" y=\"73.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">Tyr</text></svg>"], "r": null, "t": null, "note": "–H / –CH₂OH / –CH₂SH / 탄소 4개 + NH₂ / 페놀."}]};

// 교재 연습 65문제 (친구 정리본 최신판 기준 2026-12-06 교체: 22~27장, 기출 표시 문제는 24-03 외 제외)
ORGANIC_DATA.practice = [{"id": "22-02", "ch": "22", "type": "서술", "q": ["img/p/22-02_q1.png"], "a": ["img/p/22-02_a1.png"]}, {"id": "22-03", "ch": "22", "type": "생성물·메커니즘", "q": ["img/p/22-03_q1.png"], "a": ["img/p/22-03_a1.png"]}, {"id": "22-05", "ch": "22", "type": "합성", "q": ["img/p/22-05_q1.png"], "a": ["img/p/22-05_a1.png"]}, {"id": "22-07", "ch": "22", "type": "합성", "q": ["img/p/22-07_q1.png"], "a": ["img/p/22-07_a1.png"]}, {"id": "22-08", "ch": "22", "type": "합성", "q": ["img/p/22-08_q1.png"], "a": ["img/p/22-08_a1.png", "img/p/22-08_a2.png"]}, {"id": "22-10", "ch": "22", "type": "합성", "q": ["img/p/22-10_q1.png"], "a": ["img/p/22-10_a1.png"]}, {"id": "22-13", "ch": "22", "type": "생성물·메커니즘", "q": ["img/p/22-13_q1.png"], "a": ["img/p/22-13_a1.png"]}, {"id": "22-14", "ch": "22", "type": "생성물·메커니즘", "q": ["img/p/22-14_q1.png"], "a": ["img/p/22-14_a1.png"]}, {"id": "22-16", "ch": "22", "type": "합성", "q": ["img/p/22-16_q1.png"], "a": ["img/p/22-16_a1.png"]}, {"id": "23-01", "ch": "23", "type": "생성물·메커니즘", "q": ["img/p/23-01_q1.png"], "a": ["img/p/23-01_a1.png", "img/p/23-01_a2.png"]}, {"id": "23-02", "ch": "23", "type": "생성물·메커니즘", "q": ["img/p/23-02_q1.png"], "a": ["img/p/23-02_a1.png"]}, {"id": "23-03", "ch": "23", "type": "생성물·메커니즘", "q": ["img/p/23-03_q1.png"], "a": ["img/p/23-03_a1.png"]}, {"id": "23-04", "ch": "23", "type": "서술", "q": ["img/p/23-04_q1.png"], "a": ["img/p/23-04_a1.png"]}, {"id": "23-06", "ch": "23", "type": "생성물·메커니즘", "q": ["img/p/23-06_q1.png"], "a": ["img/p/23-06_a1.png"]}, {"id": "23-07", "ch": "23", "type": "생성물·메커니즘", "q": ["img/p/23-07_q1.png"], "a": ["img/p/23-07_a1.png"]}, {"id": "23-08", "ch": "23", "type": "생성물·메커니즘", "q": ["img/p/23-08_q1.png"], "a": ["img/p/23-08_a1.png"]}, {"id": "23-10", "ch": "23", "type": "생성물·메커니즘", "q": ["img/p/23-10_q1.png"], "a": ["img/p/23-10_a1.png"]}, {"id": "23-11", "ch": "23", "type": "생성물·메커니즘", "q": ["img/p/23-11_q1.png"], "a": ["img/p/23-11_a1.png"]}, {"id": "23-13", "ch": "23", "type": "생성물·메커니즘", "q": ["img/p/23-13_q1.png"], "a": ["img/p/23-13_a1.png", "img/p/23-13_a2.png"]}, {"id": "23-14", "ch": "23", "type": "서술", "q": ["img/p/23-14_q1.png"], "a": ["img/p/23-14_a1.png"]}, {"id": "23-15", "ch": "23", "type": "합성", "q": ["img/p/23-15_q1.png"], "a": ["img/p/23-15_a1.png", "img/p/23-15_a2.png"]}, {"id": "24-01", "ch": "24", "type": "순서 나열", "q": ["img/p/24-01_q1.png"], "a": ["img/p/24-01_a1.png"]}, {"id": "24-02", "ch": "24", "type": "합성", "q": ["img/p/24-02_q1.png"], "a": ["img/p/24-02_a1.png"]}, {"id": "24-03", "ch": "24", "type": "생성물·메커니즘", "q": ["img/p/24-03_q1.png"], "a": ["img/p/24-03_a1.png"]}, {"id": "24-07", "ch": "24", "type": "합성", "q": ["img/p/24-07_q1.png"], "a": ["img/p/24-07_a1.png"]}, {"id": "24-09", "ch": "24", "type": "합성", "q": ["img/p/24-09_q1.png"], "a": ["img/p/24-09_a1.png"]}, {"id": "24-10", "ch": "24", "type": "생성물·메커니즘", "q": ["img/p/24-10_q1.png"], "a": ["img/p/24-10_a1.png", "img/p/24-10_a2.png"], "note": "해설 글에는 N-브로민화·Br⁻라고 적혀 있지만 이 문제의 시약은 Cl₂입니다. N-Cl, Cl⁻로 읽으세요."}, {"id": "24-14", "ch": "24", "type": "생성물·메커니즘", "q": ["img/p/24-14_q1.png"], "a": ["img/p/24-14_a1.png"]}, {"id": "24-15", "ch": "24", "type": "합성", "q": ["img/p/24-15_q1.png"], "a": ["img/p/24-15_a1.png", "img/p/24-15_a2.png"]}, {"id": "24-16", "ch": "24", "type": "합성", "q": ["img/p/24-16_q1.png"], "a": ["img/p/24-16_a1.png"]}, {"id": "24-17", "ch": "24", "type": "합성", "q": ["img/p/24-17_q1.png"], "a": ["img/p/24-17_a1.png"]}, {"id": "24-18", "ch": "24", "type": "합성", "q": ["img/p/24-18_q1.png"], "a": ["img/p/24-18_a1.png"]}, {"id": "24-19", "ch": "24", "type": "생성물·메커니즘", "q": ["img/p/24-19_q1.png"], "a": ["img/p/24-19_a1.png"]}, {"id": "24-20", "ch": "24", "type": "서술", "q": ["img/p/24-20_q1.png"], "a": ["img/p/24-20_a1.png"]}, {"id": "24-21", "ch": "24", "type": "합성", "q": ["img/p/24-21_q1.png"], "a": ["img/p/24-21_a1.png", "img/p/24-21_a2.png"]}, {"id": "25-02", "ch": "25", "type": "서술", "q": ["img/p/25-02_q1.png"], "a": ["img/p/25-02_a1.png"]}, {"id": "25-03", "ch": "25", "type": "생성물·메커니즘", "q": ["img/p/25-03_q1.png"], "a": ["img/p/25-03_a1.png"]}, {"id": "25-04", "ch": "25", "type": "생성물·메커니즘", "q": ["img/p/25-04_q1.png"], "a": ["img/p/25-04_a1.png"]}, {"id": "25-05", "ch": "25", "type": "서술", "q": ["img/p/25-05_q1.png"], "a": ["img/p/25-05_a1.png"]}, {"id": "25-06", "ch": "25", "type": "서술", "q": ["img/p/25-06_q1.png"], "a": ["img/p/25-06_a1.png"]}, {"id": "25-08", "ch": "25", "type": "서술", "q": ["img/p/25-08_q1.png"], "a": ["img/p/25-08_a1.png"]}, {"id": "26-02", "ch": "26", "type": "서술", "q": ["img/p/26-02_q1.png"], "a": ["img/p/26-02_a1.png"]}, {"id": "26-03", "ch": "26", "type": "합성", "q": ["img/p/26-03_q1.png"], "a": ["img/p/26-03_a1.png"]}, {"id": "26-04", "ch": "26", "type": "합성", "q": ["img/p/26-04_q1.png"], "a": ["img/p/26-04_a1.png"]}, {"id": "26-05", "ch": "26", "type": "합성", "q": ["img/p/26-05_q1.png"], "a": ["img/p/26-05_a1.png"]}, {"id": "26-06", "ch": "26", "type": "서술", "q": ["img/p/26-06_q1.png"], "a": ["img/p/26-06_a1.png"], "note": "앞서 확인한 26장 강의자료에는 Edman 분해가 없었습니다. 우선순위는 낮게 보세요."}, {"id": "26-07", "ch": "26", "type": "서술", "q": ["img/p/26-07_q1.png"], "a": ["img/p/26-07_a1.png"]}, {"id": "26-08", "ch": "26", "type": "서술", "q": ["img/p/26-08_q1.png"], "a": ["img/p/26-08_a1.png"]}, {"id": "27-01", "ch": "27", "type": "생성물·메커니즘", "q": ["img/p/27-01_q1.png"], "a": ["img/p/27-01_a1.png"]}, {"id": "27-02", "ch": "27", "type": "서술", "q": ["img/p/27-02_q1.png"], "a": ["img/p/27-02_a1.png"]}, {"id": "27-03", "ch": "27", "type": "생성물·메커니즘", "q": ["img/p/27-03_q1.png"], "a": ["img/p/27-03_a1.png"]}, {"id": "27-04", "ch": "27", "type": "서술", "q": ["img/p/27-04_q1.png"], "a": ["img/p/27-04_a1.png"]}, {"id": "27-05", "ch": "27", "type": "서술", "q": ["img/p/27-05_q1.png"], "a": ["img/p/27-05_a1.png"]}, {"id": "27-06", "ch": "27", "type": "서술", "q": ["img/p/27-06_q1.png"], "a": ["img/p/27-06_a1.png"]}, {"id": "27-07", "ch": "27", "type": "서술", "q": ["img/p/27-07_q1.png"], "a": ["img/p/27-07_a1.png"]}, {"id": "27-08", "ch": "27", "type": "서술", "q": ["img/p/27-08_q1.png"], "a": ["img/p/27-08_a1.png"]}, {"id": "27-09", "ch": "27", "type": "서술", "q": ["img/p/27-09_q1.png"], "a": ["img/p/27-09_a1.png"]}, {"id": "30-01", "ch": "30", "type": "서술", "q": ["img/p/30-01_q1.png"], "a": ["img/p/30-01_a1.png"]}, {"id": "30-02", "ch": "30", "type": "서술", "q": ["img/p/30-02_q1.png"], "a": ["img/p/30-02_a1.png"]}, {"id": "30-03", "ch": "30", "type": "서술", "q": ["img/p/30-03_q1.png"], "a": ["img/p/30-03_a1.png"]}, {"id": "30-04", "ch": "30", "type": "생성물·메커니즘", "q": ["img/p/30-04_q1.png"], "a": ["img/p/30-04_a1.png"], "note": "원본 그림의 화살표가 겹쳐 알아보기 어렵습니다. 정답 글([1,5] 수소 이동)을 기준으로 보세요."}, {"id": "30-05", "ch": "30", "type": "생성물·메커니즘", "q": ["img/p/30-05_q1.png"], "a": ["img/p/30-05_a1.png"]}, {"id": "30-06", "ch": "30", "type": "생성물·메커니즘", "q": ["img/p/30-06_q1.png"], "a": ["img/p/30-06_a1.png"]}, {"id": "30-08", "ch": "30", "type": "생성물·메커니즘", "q": ["img/p/30-08_q1.png"], "a": ["img/p/30-08_a1.png"]}, {"id": "30-09", "ch": "30", "type": "서술", "q": ["img/p/30-09_q1.png"], "a": ["img/p/30-09_a1.png"]}];

// 2026-12-04 25·26·30장 카드 추가 (강의자료 대조), 헷갈림 Q&A, 연습문제 연결 — cardExtra
ORGANIC_DATA.cards.ch25_26.push(...[{"n": "아노머 α·β 와 변광회전", "b": "강의 25.5", "q": "qadd_1", "flows": [], "k": "C5의 OH가 C1의 C=O를 물어 고리가 되고, C1에 새 OH가 생긴다.", "w": ["[n:C5–OH]가 [e:C1 카보닐 탄소]를 공격 → 고리형 헤미아세탈", "6원환 = pyranose, 5원환 = furanose", "물에서 열렸다 닫히며 α⇌β가 바뀌는 것이 변광회전"], "x": "β가 더 많은 이유: OH가 모두 수평방향(equatorial)."}, {"n": "당의 환원·산화와 글리코사이드", "b": "강의 25.6", "q": "qadd_4", "flows": [], "k": "위(C1)와 아래(C6) 중 어느 끝이 바뀌었는지만 보면 이름이 정해진다.", "w": ["글리코사이드: 산 촉매 + ROH → 아노머 –OH가 –OR (아세탈)", "Koenigs–Knorr: pentaacetyl glucose → HBr → ROH, Ag₂O → β-글리코사이드"], "x": "글리코사이드(아세탈)는 환원당이 아니고 변광회전도 없다."}, {"n": "다당류 4가지", "b": "강의 25.9", "q": "qexp_9", "flows": [{"h": "저장 다당류", "f": "glucose 여러 개", "r": "α-1,4 (가지는 α-1,6)", "t": "녹말 · 글리코겐"}, {"h": "구조 다당류", "f": "glucose 여러 개", "r": "β-1,4", "t": "셀룰로스 (사람은 소화 못함)"}], "k": "α면 저장용(녹말·글리코겐), β면 구조용(셀룰로스).", "w": ["Cellulose: β-1,4", "Amylose: α-1,4 (가지 없음)", "Amylopectin: α-1,4 + α-1,6 가지", "Glycogen: amylopectin보다 크고 가지가 더 많음"], "x": "가지는 1→6 결합이다."}, {"n": "아미노산 합성 2가지", "b": "강의 26.3", "q": "qadd_5", "flows": [], "k": "NH₂를 α자리에 넣는 두 길: Br을 거치거나, C=O를 거치거나.", "w": ["① [e:α-Br 탄소]를 [n:NH₃]가 SN2", "② α-케토산 + NH₃ → 이민 → NaBH₄ 환원"], "x": "강의자료 반응 요약에서 acetamidomalonate 합성과 Edman 분해에는 “안 함” 표시가 있다."}, {"n": "펩타이드 결합과 합성", "b": "강의 26.4·26.7", "q": "qadd_7", "flows": [{"h": "Ala–Leu 만들기", "f": "Boc–Ala + Leu–OCH₃", "r": "DCC", "t": "Boc–Ala–Leu–OCH₃"}, {"h": "보호기 제거", "f": "Boc–Ala–Leu–OCH₃", "r": "① CF₃COOH ② NaOH, H₂O", "t": "Ala–Leu"}], "k": "원하는 N과 원하는 COOH만 남기고 나머지는 잠근다.", "w": ["① N 보호 (Boc 또는 Fmoc) ② COOH 보호 (methyl/benzyl ester)", "③ DCC로 결합 ④ 보호기 제거", "펩타이드 C–N은 공명 때문에 평면, 회전 제한"], "x": "Boc는 산(CF₃COOH)으로, 에스터는 염기(NaOH)로 제거한다."}]);
ORGANIC_DATA.cards.ch30.push(...[{"n": "고리화 첨가 [4+2] · [2+2]", "b": "2024 보충", "q": "q2024_7", "flows": [], "k": "두 분자의 π 전자를 더해서 6이면 열, 4면 빛.", "w": ["[n:한쪽 HOMO]와 [e:다른 쪽 LUMO]의 양 끝 위상이 맞아야 한다", "다이에스터의 cis/trans는 생성물에 그대로 남는다 (maleate → cis, fumarate → trans)"], "x": "전자고리화(분자 1개, 콘/디스)와 다르다. 이쪽은 분자 2개."}, {"n": "시그마 자리옮김: [1,5] · [5,5]", "b": "강의 30", "q": "qexp_5", "flows": [], "k": "[m,n]은 끊긴 σ결합의 두 끝에서 새 결합 자리까지 센 번호.", "w": ["끊긴 결합의 두 원자를 각각 1번으로 센다", "[1,5]: H는 1번 그대로, 반대쪽 5번 탄소로 이동", "[3,3] Cope·Claisen도 같은 읽는 법"], "x": "[5,5]는 ortho가 아니라 para 자리에 붙는다."}]);
Object.assign(ORGANIC_DATA.draws, {"ch25_26_3": [{"h": "열린 사슬을 사이에 두고 α와 β가 서로 바뀝니다 (보라 = 아노머 OH)", "f": ["<svg viewBox=\"0 0 160 148\" width=\"176\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"α-D-glucopyranose 37%\"><line x1=\"26\" y1=\"70\" x2=\"52\" y2=\"50\" stroke=\"#1e2433\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"52\" y1=\"50\" x2=\"93\" y2=\"50\" stroke=\"#1e2433\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"110\" y1=\"55\" x2=\"130\" y2=\"70\" stroke=\"#1e2433\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"130\" y1=\"70\" x2=\"104\" y2=\"92\" stroke=\"#1e2433\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"104\" y1=\"92\" x2=\"52\" y2=\"92\" stroke=\"#1e2433\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"52\" y1=\"92\" x2=\"26\" y2=\"70\" stroke=\"#1e2433\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"102\" y=\"55\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><line x1=\"52\" y1=\"50\" x2=\"52\" y2=\"32\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"52\" y=\"27\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">CH₂OH</text><line x1=\"104\" y1=\"92\" x2=\"104\" y2=\"108\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"104\" y=\"121\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><line x1=\"52\" y1=\"92\" x2=\"52\" y2=\"76\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"52\" y=\"73\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><line x1=\"26\" y1=\"70\" x2=\"26\" y2=\"88\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"26\" y=\"101\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">HO</text><line x1=\"130\" y1=\"70\" x2=\"130\" y2=\"92\" stroke=\"#7c3aed\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"133\" y=\"107\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#7c3aed\">OH</text><text x=\"118\" y=\"74\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#647087\">1</text><text x=\"78\" y=\"142\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#647087\">α-D-glucopyranose 37%</text></svg>", "⇌", "<svg viewBox=\"0 0 154 178\" width=\"154\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"열린 사슬 (아주 조금)\"><g transform=\"translate(22,0)\"><text x=\"55\" y=\"16\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">CHO</text><line x1=\"55\" y1=\"22\" x2=\"55\" y2=\"138\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"36\" y1=\"38\" x2=\"74\" y2=\"38\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"22\" y=\"43\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><text x=\"89\" y=\"43\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><line x1=\"36\" y1=\"66\" x2=\"74\" y2=\"66\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"22\" y=\"71\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">HO</text><text x=\"89\" y=\"71\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><line x1=\"36\" y1=\"94\" x2=\"74\" y2=\"94\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"22\" y=\"99\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><text x=\"89\" y=\"99\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><line x1=\"36\" y1=\"122\" x2=\"74\" y2=\"122\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"22\" y=\"127\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><text x=\"89\" y=\"127\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><text x=\"55\" y=\"153\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">CH₂OH</text><text x=\"55\" y=\"172\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#647087\">열린 사슬 (아주 조금)</text></g></svg>", "⇌", "<svg viewBox=\"0 0 160 148\" width=\"176\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"β-D-glucopyranose 63%\"><line x1=\"26\" y1=\"70\" x2=\"52\" y2=\"50\" stroke=\"#1e2433\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"52\" y1=\"50\" x2=\"93\" y2=\"50\" stroke=\"#1e2433\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"110\" y1=\"55\" x2=\"130\" y2=\"70\" stroke=\"#1e2433\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"130\" y1=\"70\" x2=\"104\" y2=\"92\" stroke=\"#1e2433\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"104\" y1=\"92\" x2=\"52\" y2=\"92\" stroke=\"#1e2433\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"52\" y1=\"92\" x2=\"26\" y2=\"70\" stroke=\"#1e2433\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"102\" y=\"55\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><line x1=\"52\" y1=\"50\" x2=\"52\" y2=\"32\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"52\" y=\"27\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">CH₂OH</text><line x1=\"104\" y1=\"92\" x2=\"104\" y2=\"108\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"104\" y=\"121\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><line x1=\"52\" y1=\"92\" x2=\"52\" y2=\"76\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"52\" y=\"73\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><line x1=\"26\" y1=\"70\" x2=\"26\" y2=\"88\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"26\" y=\"101\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">HO</text><line x1=\"130\" y1=\"70\" x2=\"130\" y2=\"50\" stroke=\"#7c3aed\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"135\" y=\"43\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#7c3aed\">OH</text><text x=\"118\" y=\"74\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#647087\">1</text><text x=\"78\" y=\"142\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#647087\">β-D-glucopyranose 63%</text></svg>"], "r": null, "t": null, "note": "D-당 Haworth에서 아노머 OH가 CH₂OH와 반대쪽(아래)이면 α, 같은 쪽(위)이면 β."}], "ch25_26_4": [{"h": "환원: 위 CHO가 CH₂OH로", "f": ["<svg viewBox=\"0 0 154 178\" width=\"154\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"D-glucose\"><g transform=\"translate(22,0)\"><text x=\"55\" y=\"16\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">CHO</text><line x1=\"55\" y1=\"22\" x2=\"55\" y2=\"138\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"36\" y1=\"38\" x2=\"74\" y2=\"38\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"22\" y=\"43\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><text x=\"89\" y=\"43\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><line x1=\"36\" y1=\"66\" x2=\"74\" y2=\"66\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"22\" y=\"71\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">HO</text><text x=\"89\" y=\"71\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><line x1=\"36\" y1=\"94\" x2=\"74\" y2=\"94\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"22\" y=\"99\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><text x=\"89\" y=\"99\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><line x1=\"36\" y1=\"122\" x2=\"74\" y2=\"122\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"22\" y=\"127\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><text x=\"89\" y=\"127\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><text x=\"55\" y=\"153\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">CH₂OH</text><text x=\"55\" y=\"172\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#647087\">D-glucose</text></g></svg>"], "r": "NaBH₄", "t": ["<svg viewBox=\"0 0 154 178\" width=\"154\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"D-glucitol (alditol)\"><g transform=\"translate(22,0)\"><text x=\"55\" y=\"16\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#7c3aed\">CH₂OH</text><line x1=\"55\" y1=\"22\" x2=\"55\" y2=\"138\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"36\" y1=\"38\" x2=\"74\" y2=\"38\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"22\" y=\"43\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><text x=\"89\" y=\"43\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><line x1=\"36\" y1=\"66\" x2=\"74\" y2=\"66\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"22\" y=\"71\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">HO</text><text x=\"89\" y=\"71\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><line x1=\"36\" y1=\"94\" x2=\"74\" y2=\"94\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"22\" y=\"99\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><text x=\"89\" y=\"99\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><line x1=\"36\" y1=\"122\" x2=\"74\" y2=\"122\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"22\" y=\"127\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><text x=\"89\" y=\"127\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><text x=\"55\" y=\"153\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">CH₂OH</text><text x=\"55\" y=\"172\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#647087\">D-glucitol (alditol)</text></g></svg>"], "note": "-itol = 알코올. 위아래가 모두 CH₂OH."}, {"h": "약한 산화: 위만 COOH", "f": ["<svg viewBox=\"0 0 154 178\" width=\"154\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"D-glucose\"><g transform=\"translate(22,0)\"><text x=\"55\" y=\"16\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">CHO</text><line x1=\"55\" y1=\"22\" x2=\"55\" y2=\"138\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"36\" y1=\"38\" x2=\"74\" y2=\"38\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"22\" y=\"43\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><text x=\"89\" y=\"43\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><line x1=\"36\" y1=\"66\" x2=\"74\" y2=\"66\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"22\" y=\"71\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">HO</text><text x=\"89\" y=\"71\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><line x1=\"36\" y1=\"94\" x2=\"74\" y2=\"94\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"22\" y=\"99\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><text x=\"89\" y=\"99\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><line x1=\"36\" y1=\"122\" x2=\"74\" y2=\"122\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"22\" y=\"127\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><text x=\"89\" y=\"127\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><text x=\"55\" y=\"153\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">CH₂OH</text><text x=\"55\" y=\"172\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#647087\">D-glucose</text></g></svg>"], "r": "Br₂, H₂O", "t": ["<svg viewBox=\"0 0 154 178\" width=\"154\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"D-gluconic acid (aldonic)\"><g transform=\"translate(22,0)\"><text x=\"55\" y=\"16\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#7c3aed\">COOH</text><line x1=\"55\" y1=\"22\" x2=\"55\" y2=\"138\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"36\" y1=\"38\" x2=\"74\" y2=\"38\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"22\" y=\"43\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><text x=\"89\" y=\"43\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><line x1=\"36\" y1=\"66\" x2=\"74\" y2=\"66\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"22\" y=\"71\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">HO</text><text x=\"89\" y=\"71\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><line x1=\"36\" y1=\"94\" x2=\"74\" y2=\"94\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"22\" y=\"99\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><text x=\"89\" y=\"99\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><line x1=\"36\" y1=\"122\" x2=\"74\" y2=\"122\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"22\" y=\"127\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><text x=\"89\" y=\"127\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><text x=\"55\" y=\"153\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">CH₂OH</text><text x=\"55\" y=\"172\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#647087\">D-gluconic acid (aldonic)</text></g></svg>"], "note": "-onic = 위(C1)만 산화."}, {"h": "센 산화: 위아래 모두 COOH", "f": ["<svg viewBox=\"0 0 154 178\" width=\"154\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"D-glucose\"><g transform=\"translate(22,0)\"><text x=\"55\" y=\"16\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">CHO</text><line x1=\"55\" y1=\"22\" x2=\"55\" y2=\"138\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"36\" y1=\"38\" x2=\"74\" y2=\"38\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"22\" y=\"43\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><text x=\"89\" y=\"43\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><line x1=\"36\" y1=\"66\" x2=\"74\" y2=\"66\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"22\" y=\"71\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">HO</text><text x=\"89\" y=\"71\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><line x1=\"36\" y1=\"94\" x2=\"74\" y2=\"94\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"22\" y=\"99\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><text x=\"89\" y=\"99\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><line x1=\"36\" y1=\"122\" x2=\"74\" y2=\"122\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"22\" y=\"127\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><text x=\"89\" y=\"127\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><text x=\"55\" y=\"153\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">CH₂OH</text><text x=\"55\" y=\"172\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#647087\">D-glucose</text></g></svg>"], "r": "묽은 HNO₃, Δ", "t": ["<svg viewBox=\"0 0 154 178\" width=\"154\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"D-glucaric acid (aldaric)\"><g transform=\"translate(22,0)\"><text x=\"55\" y=\"16\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#7c3aed\">COOH</text><line x1=\"55\" y1=\"22\" x2=\"55\" y2=\"138\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"36\" y1=\"38\" x2=\"74\" y2=\"38\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"22\" y=\"43\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><text x=\"89\" y=\"43\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><line x1=\"36\" y1=\"66\" x2=\"74\" y2=\"66\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"22\" y=\"71\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">HO</text><text x=\"89\" y=\"71\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><line x1=\"36\" y1=\"94\" x2=\"74\" y2=\"94\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"22\" y=\"99\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><text x=\"89\" y=\"99\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><line x1=\"36\" y1=\"122\" x2=\"74\" y2=\"122\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"22\" y=\"127\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><text x=\"89\" y=\"127\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><text x=\"55\" y=\"153\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#7c3aed\">COOH</text><text x=\"55\" y=\"172\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#647087\">D-glucaric acid (aldaric)</text></g></svg>"], "note": "-aric = 양 끝 모두 산화."}, {"h": "효소 산화: 아래만 COOH", "f": ["<svg viewBox=\"0 0 154 178\" width=\"154\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"D-glucose\"><g transform=\"translate(22,0)\"><text x=\"55\" y=\"16\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">CHO</text><line x1=\"55\" y1=\"22\" x2=\"55\" y2=\"138\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"36\" y1=\"38\" x2=\"74\" y2=\"38\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"22\" y=\"43\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><text x=\"89\" y=\"43\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><line x1=\"36\" y1=\"66\" x2=\"74\" y2=\"66\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"22\" y=\"71\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">HO</text><text x=\"89\" y=\"71\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><line x1=\"36\" y1=\"94\" x2=\"74\" y2=\"94\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"22\" y=\"99\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><text x=\"89\" y=\"99\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><line x1=\"36\" y1=\"122\" x2=\"74\" y2=\"122\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"22\" y=\"127\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><text x=\"89\" y=\"127\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><text x=\"55\" y=\"153\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">CH₂OH</text><text x=\"55\" y=\"172\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#647087\">D-glucose</text></g></svg>"], "r": "효소", "t": ["<svg viewBox=\"0 0 154 178\" width=\"154\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"D-glucuronic acid (uronic)\"><g transform=\"translate(22,0)\"><text x=\"55\" y=\"16\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">CHO</text><line x1=\"55\" y1=\"22\" x2=\"55\" y2=\"138\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"36\" y1=\"38\" x2=\"74\" y2=\"38\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"22\" y=\"43\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><text x=\"89\" y=\"43\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><line x1=\"36\" y1=\"66\" x2=\"74\" y2=\"66\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"22\" y=\"71\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">HO</text><text x=\"89\" y=\"71\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><line x1=\"36\" y1=\"94\" x2=\"74\" y2=\"94\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"22\" y=\"99\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><text x=\"89\" y=\"99\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><line x1=\"36\" y1=\"122\" x2=\"74\" y2=\"122\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"22\" y=\"127\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><text x=\"89\" y=\"127\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><text x=\"55\" y=\"153\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#7c3aed\">COOH</text><text x=\"55\" y=\"172\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#647087\">D-glucuronic acid (uronic)</text></g></svg>"], "note": "-uronic = 아래(C6)만 산화. 시약으로는 안 되고 효소로."}], "ch25_26_6": [{"h": "① 카복실산에서 (HVZ 후 NH₃)", "f": ["<svg viewBox=\"-89 -44 154 121\" width=\"177\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"4-methylpentanoic acid\"><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.2\" y1=\"15.0\" x2=\"23.2\" y2=\"35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"28.8\" y1=\"15.0\" x2=\"28.8\" y2=\"35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"42.1\" y2=\"5.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"15.0\" x2=\"-52.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-52.0\" y1=\"0.0\" x2=\"-77.9\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-52.0\" y1=\"0.0\" x2=\"-52.0\" y2=\"-30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"26.0\" y=\"49.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"52.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><text x=\"-12.1\" y=\"73.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">4-methylpentanoic acid</text></svg>"], "r": "① Br₂, PBr₃  ② H₂O", "t": ["<svg viewBox=\"-89 -44 154 121\" width=\"177\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"α-bromo acid\"><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.2\" y1=\"15.0\" x2=\"23.2\" y2=\"35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"28.8\" y1=\"15.0\" x2=\"28.8\" y2=\"35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"42.1\" y2=\"5.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"15.0\" x2=\"-52.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-52.0\" y1=\"0.0\" x2=\"-77.9\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-52.0\" y1=\"0.0\" x2=\"-52.0\" y2=\"-30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"0.0\" y2=\"-20.5\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><text x=\"26.0\" y=\"49.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"52.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><text x=\"0.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">Br</text><text x=\"-12.1\" y=\"73.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">α-bromo acid</text></svg>", "NH₃ (과량) ➜", "<svg viewBox=\"-89 -44 154 121\" width=\"177\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"leucine (R,S)\"><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.2\" y1=\"15.0\" x2=\"23.2\" y2=\"35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"28.8\" y1=\"15.0\" x2=\"28.8\" y2=\"35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"42.1\" y2=\"5.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"15.0\" x2=\"-52.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-52.0\" y1=\"0.0\" x2=\"-77.9\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-52.0\" y1=\"0.0\" x2=\"-52.0\" y2=\"-30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"0.0\" y2=\"-20.5\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><text x=\"26.0\" y=\"49.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"52.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><text x=\"0.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">NH<tspan font-size=\"9\" dy=\"3\">2</tspan><tspan dy=\"-3\">&#8203;</tspan></text><text x=\"-12.1\" y=\"73.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">leucine (R,S)</text></svg>"], "note": "α자리에 Br을 먼저 달고, NH₃가 SN2로 바꿔 끼웁니다."}, {"h": "② α-케토산에서 (환원성 아민화)", "f": ["<svg viewBox=\"-37 -44 102 121\" width=\"117\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"pyruvic acid\"><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.2\" y1=\"15.0\" x2=\"23.2\" y2=\"35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"28.8\" y1=\"15.0\" x2=\"28.8\" y2=\"35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"42.1\" y2=\"5.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"2.8\" y1=\"0.0\" x2=\"2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-0.0\" x2=\"-2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"26.0\" y=\"49.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"52.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><text x=\"0.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"13.9\" y=\"73.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">pyruvic acid</text></svg>"], "r": "NH₃, NaBH₄", "t": ["<svg viewBox=\"-37 -44 102 121\" width=\"117\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"alanine (R,S)\"><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.2\" y1=\"15.0\" x2=\"23.2\" y2=\"35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"28.8\" y1=\"15.0\" x2=\"28.8\" y2=\"35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"42.1\" y2=\"5.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"0.0\" y2=\"-20.5\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><text x=\"26.0\" y=\"49.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"52.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><text x=\"0.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">NH<tspan font-size=\"9\" dy=\"3\">2</tspan><tspan dy=\"-3\">&#8203;</tspan></text><text x=\"13.9\" y=\"73.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">alanine (R,S)</text></svg>"], "note": "C=O가 이민이 된 뒤 환원됩니다. 둘 다 생성물은 라세미."}], "ch30_2": [{"h": "[4+2] Diels–Alder: 열로 됨", "f": ["<svg viewBox=\"-17 -44 61 106\" width=\"70\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"다이엔 (4π)\"><line x1=\"26.0\" y1=\"-30.0\" x2=\"0.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"25.0\" y1=\"-23.7\" x2=\"6.0\" y2=\"-12.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"-15.0\" x2=\"0.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"15.0\" x2=\"26.0\" y2=\"30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"6.0\" y1=\"12.7\" x2=\"25.0\" y2=\"23.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"13.0\" y=\"58.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">다이엔 (4π)</text></svg>", "+", "<svg viewBox=\"-34 -29 67 76\" width=\"78\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"친다이엔 (2π)\"><line x1=\"-2.8\" y1=\"-15.0\" x2=\"-2.8\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"2.8\" y1=\"-15.0\" x2=\"2.8\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"43.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">친다이엔 (2π)</text></svg>"], "r": "Δ", "t": ["<svg viewBox=\"-40 -44 81 106\" width=\"93\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"cyclohexene\"><line x1=\"0.0\" y1=\"-30.0\" x2=\"26.0\" y2=\"-15.0\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"0.0\" y2=\"30.0\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"30.0\" x2=\"-26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"15.0\" x2=\"-26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-21.0\" y1=\"11.0\" x2=\"-21.0\" y2=\"-11.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"-15.0\" x2=\"0.0\" y2=\"-30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"58.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">cyclohexene</text></svg>"], "note": "π 전자 6개(4n+2). 새 σ결합 2개(보라)가 같은 면에서 동시에 생깁니다."}, {"h": "[2+2]: 빛이 있어야 됨", "f": ["<svg viewBox=\"-27 -29 54 76\" width=\"62\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"알켄 (2π)\"><line x1=\"-2.8\" y1=\"-15.0\" x2=\"-2.8\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"2.8\" y1=\"-15.0\" x2=\"2.8\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"43.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">알켄 (2π)</text></svg>", "+", "<svg viewBox=\"-27 -29 54 76\" width=\"62\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"알켄 (2π)\"><line x1=\"-2.8\" y1=\"-15.0\" x2=\"-2.8\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"2.8\" y1=\"-15.0\" x2=\"2.8\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"43.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">알켄 (2π)</text></svg>"], "r": "hν", "t": ["<svg viewBox=\"-40 -29 81 76\" width=\"93\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"cyclobutane\"><line x1=\"15.0\" y1=\"-15.0\" x2=\"15.0\" y2=\"15.0\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"15.0\" x2=\"-15.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"15.0\" x2=\"-15.0\" y2=\"-15.0\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"-15.0\" x2=\"15.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"43.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">cyclobutane</text></svg>"], "note": "π 전자 4개(4n). 열로는 위상이 어긋나 안 됩니다."}], "ch30_3": [{"h": "[1,5] 수소 이동 (실온, 25 °C)", "f": ["<svg viewBox=\"-35 -66 71 118\" width=\"81\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"5-methyl\"><line x1=\"0.0\" y1=\"-25.5\" x2=\"24.3\" y2=\"-7.9\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"24.3\" y1=\"-7.9\" x2=\"15.0\" y2=\"20.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"18.3\" y1=\"-5.6\" x2=\"11.5\" y2=\"15.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"20.6\" x2=\"-15.0\" y2=\"20.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"20.6\" x2=\"-24.3\" y2=\"-7.9\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-11.5\" y1=\"15.3\" x2=\"-18.3\" y2=\"-5.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-24.3\" y1=\"-7.9\" x2=\"0.0\" y2=\"-25.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"-25.5\" x2=\"-10.2\" y2=\"-43.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"-25.5\" x2=\"10.3\" y2=\"-43.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"-9.0\" y=\"-46.9\" font-size=\"13\" font-weight=\"700\" text-anchor=\"end\" fill=\"#1e2433\">CH<tspan font-size=\"9\" dy=\"3\">3</tspan><tspan dy=\"-3\">&#8203;</tspan></text><text x=\"15.0\" y=\"-46.9\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><text x=\"0.0\" y=\"48.6\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">5-methyl</text></svg>"], "r": "[1,5] H", "t": ["<svg viewBox=\"-35 -70 71 122\" width=\"81\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"1-methyl\"><line x1=\"0.0\" y1=\"-25.5\" x2=\"24.3\" y2=\"-7.9\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"24.3\" y1=\"-7.9\" x2=\"15.0\" y2=\"20.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"20.6\" x2=\"-15.0\" y2=\"20.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"11.0\" y1=\"15.6\" x2=\"-11.0\" y2=\"15.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"20.6\" x2=\"-24.3\" y2=\"-7.9\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-24.3\" y1=\"-7.9\" x2=\"0.0\" y2=\"-25.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-18.1\" y1=\"-6.2\" x2=\"-0.3\" y2=\"-19.1\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"-25.5\" x2=\"0.0\" y2=\"-46.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-50.9\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">CH<tspan font-size=\"9\" dy=\"3\">3</tspan><tspan dy=\"-3\">&#8203;</tspan></text><text x=\"0.0\" y=\"48.6\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">1-methyl</text></svg>", "[1,5] H ➜", "<svg viewBox=\"-35 -70 71 122\" width=\"81\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"2-methyl\"><line x1=\"0.0\" y1=\"-25.5\" x2=\"24.3\" y2=\"-7.9\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.3\" y1=\"-19.1\" x2=\"18.1\" y2=\"-6.2\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"24.3\" y1=\"-7.9\" x2=\"15.0\" y2=\"20.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"20.6\" x2=\"-15.0\" y2=\"20.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"20.6\" x2=\"-24.3\" y2=\"-7.9\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-11.5\" y1=\"15.3\" x2=\"-18.3\" y2=\"-5.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-24.3\" y1=\"-7.9\" x2=\"0.0\" y2=\"-25.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"-25.5\" x2=\"0.0\" y2=\"-46.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-50.9\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">CH<tspan font-size=\"9\" dy=\"3\">3</tspan><tspan dy=\"-3\">&#8203;</tspan></text><text x=\"0.0\" y=\"48.6\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">2-methyl</text></svg>"], "note": "H 하나가 옮겨가며 이중결합 위치가 바뀝니다. 셋이 섞여 있게 됩니다."}, {"h": "[5,5] 자리옮김 (강의자료 예상문제 3번)", "f": ["<svg viewBox=\"-41 -66 256 124\" width=\"294\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"빨강 점선이 끊김\"><line x1=\"30.0\" y1=\"0.0\" x2=\"15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.7\" y1=\"1.0\" x2=\"12.7\" y2=\"20.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"26.0\" x2=\"-15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"26.0\" x2=\"-30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-12.7\" y1=\"20.0\" x2=\"-23.7\" y2=\"1.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-30.0\" y1=\"0.0\" x2=\"-15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"-26.0\" x2=\"15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-11.0\" y1=\"-21.0\" x2=\"11.0\" y2=\"-21.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"-26.0\" x2=\"30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"30.0\" y1=\"0.0\" x2=\"52.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"68.0\" y1=\"0.0\" x2=\"90.0\" y2=\"0.0\" stroke=\"#dc2626\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-dasharray=\"4 4\"/><line x1=\"90.0\" y1=\"0.0\" x2=\"105.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"105.0\" y1=\"-23.2\" x2=\"135.0\" y2=\"-23.2\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"105.0\" y1=\"-28.8\" x2=\"135.0\" y2=\"-28.8\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"135.0\" y1=\"-26.0\" x2=\"150.0\" y2=\"-52.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"150.0\" y1=\"-49.2\" x2=\"180.0\" y2=\"-49.2\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"150.0\" y1=\"-54.8\" x2=\"180.0\" y2=\"-54.8\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"180.0\" y1=\"-52.0\" x2=\"190.2\" y2=\"-34.2\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"60.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"189.0\" y=\"-21.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">CH<tspan font-size=\"9\" dy=\"3\">3</tspan><tspan dy=\"-3\">&#8203;</tspan></text><text x=\"86.8\" y=\"54.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">빨강 점선이 끊김</text></svg>"], "r": "Δ, [5,5]", "t": ["<svg viewBox=\"-73 -66 234 124\" width=\"269\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"para 자리에 연결\"><line x1=\"30.0\" y1=\"0.0\" x2=\"15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.7\" y1=\"1.0\" x2=\"12.7\" y2=\"20.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"26.0\" x2=\"-15.0\" y2=\"26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"26.0\" x2=\"-30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-12.7\" y1=\"20.0\" x2=\"-23.7\" y2=\"1.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-30.0\" y1=\"0.0\" x2=\"-15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-15.0\" y1=\"-26.0\" x2=\"15.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-11.0\" y1=\"-21.0\" x2=\"11.0\" y2=\"-21.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"-26.0\" x2=\"30.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-30.0\" y1=\"0.0\" x2=\"-48.6\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"30.0\" y1=\"0.0\" x2=\"60.0\" y2=\"0.0\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"0.0\" x2=\"70.2\" y2=\"17.8\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"0.0\" x2=\"75.0\" y2=\"-26.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"75.0\" y1=\"-23.2\" x2=\"105.0\" y2=\"-23.2\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"75.0\" y1=\"-28.8\" x2=\"105.0\" y2=\"-28.8\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"105.0\" y1=\"-26.0\" x2=\"120.0\" y2=\"-52.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"120.0\" y1=\"-49.2\" x2=\"150.0\" y2=\"-49.2\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"120.0\" y1=\"-54.8\" x2=\"150.0\" y2=\"-54.8\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"-60.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">HO</text><text x=\"69.0\" y=\"30.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">CH<tspan font-size=\"9\" dy=\"3\">3</tspan><tspan dy=\"-3\">&#8203;</tspan></text><text x=\"44.1\" y=\"54.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">para 자리에 연결</text></svg>"], "note": "O–C가 끊기고 사슬 반대 끝이 para 자리에 붙은 뒤, 호변이성질화로 페놀이 됩니다."}]});
ORGANIC_DATA.confuse = {"ch22_0": [["에스터가 케톤보다 α-H 산성이 약한 이유는?", "에스터의 O가 비공유 전자쌍을 C=O 쪽으로 이미 밀어 주고 있어서, α-탄소의 (−)를 받아 줄 여유가 적습니다."], ["pKa가 크면 강한 산인가요?", "반대입니다. pKa가 작을수록 강한 산. 9(다이케톤)가 13(말론산 에스터)보다 강합니다."], ["“산도가 증가하는 순서”는 어느 쪽부터 쓰나요?", "약한 산부터 강한 산 순서, 즉 pKa가 큰 것부터 씁니다."], ["EDG, EWG가 뭔가요?", "EDG는 전자를 주는 기(메틸 등) → 음이온을 불안정하게 해 산도 감소. EWG는 전자를 당기는 기(C=O, CN) → 산도 증가."]], "ch22_1": [["산 조건은 왜 한 번만, 염기는 왜 세 번?", "Br은 전자를 당깁니다. 산 조건에서는 엔올 만들기가 어려워지고, 염기 조건에서는 남은 H가 더 잘 떨어집니다."], ["할로폼은 아무 케톤이나 되나요?", "CH₃–C=O가 있는 메틸 케톤이어야 합니다."], ["pyridine은 왜 SN2를 안 하고 제거하나요?", "약한 염기이고 α-Br 자리를 파고들기보다 옆 H를 떼어 C=O와 짝지은 C=C(E2)를 만듭니다."], ["엔올(enol)과 에놀레이트(enolate)는 뭐가 다른가요?", "엔올은 C=C–OH인 중성 분자(산 조건), 에놀레이트는 H가 빠진 음이온 C=C–O⁻(염기 조건). 에놀레이트가 훨씬 센 친핵체입니다."]], "ch22_2": [["LDA와 NaOEt는 언제 구분해 쓰나요?", "C=O 하나짜리를 알킬화하면 LDA(전부 에놀레이트로). C=O 두 개 사이 H(pKa 9~13)는 NaOEt로 충분합니다."], ["비대칭 케톤은 어느 α에 붙나요?", "LDA, −78 °C는 덜 치환된(덜 막힌) 쪽 H를 뗍니다. 2-methylcyclohexanone → 2,6-dimethyl."], ["왜 3차 할라이드는 안 되나요?", "SN2가 막혀 E2 제거가 일어납니다."]], "ch22_3": [["말론산과 아세토아세트산, 어느 것을 고르나요?", "목표가 –COOH면 말론산 에스터, CH₃–C=O(메틸 케톤)면 아세토아세트산 에스터."], ["CO₂는 아무 카복실산에서나 빠지나요?", "β 위치에 C=O가 있어야 합니다(6원 고리 전이상태)."], ["염기의 알콕사이드는 왜 에스터와 맞추나요?", "다르면 에스터 교환이 일어나 섞입니다. 에틸 에스터에는 NaOEt."]], "ch23_0": [["어느 α-H를 떼야 하나요?", "고리를 닫았을 때 5·6원환이 되는 쪽. 2,5-hexanedione에서 가운데 탄소를 쓰면 3원환이라 안 됩니다."], ["고리 크기는 어떻게 세나요?", "공격하는 α-탄소부터 공격받는 C=O 탄소까지의 원자 수가 고리 크기입니다."], ["E1cB가 뭔가요?", "α-H가 먼저 떨어져 음이온이 되고, 그 뒤 β의 OH⁻가 나가는 2단계 제거입니다."]], "ch23_1": [["알돌과 Claisen 축합의 차이는?", "알돌은 C=O가 알데하이드/케톤이라 O⁻가 OH가 됩니다. Claisen은 에스터라 OR이 떨어지고 C=O가 다시 생깁니다."], ["Claisen 축합과 Claisen 자리옮김은 같은 건가요?", "전혀 다릅니다. 축합(23장)은 에스터 2개, 자리옮김(30장)은 allyl 에터를 가열하는 [3,3]."], ["마지막 H₃O⁺는 왜 필요한가요?", "생성물이 염기 때문에 음이온 상태라서 산으로 H를 돌려줍니다."]], "ch23_2": [["1,2-첨가와 1,4-첨가 중 왜 1,4?", "안정화된(약한) 에놀레이트와 엔아민은 β-탄소를 공격합니다."], ["Michael, Stork, Robinson 구분은?", "Michael: 에놀레이트가 β 공격. Stork: 에놀레이트 대신 엔아민. Robinson: Michael 후 분자 내 알돌까지."], ["엔아민은 무엇으로 만드나요?", "케톤 + 2차 아민(pyrrolidine), 산 촉매. 끝나면 H₃O⁺로 케톤을 되돌립니다."]], "ch23_3": [["혼합 알돌이 한 가지 생성물이 되려면?", "한쪽에 α-H가 없거나, 한쪽이 훨씬 산성이어야 합니다."], ["에놀레이트가 되는 쪽과 공격받는 쪽은?", "α-H가 있고 더 산성인 쪽이 에놀레이트. 알데하이드는 케톤보다 공격받기 쉽습니다."]], "ch21_24_0": [["LiAlH₄로 아마이드를 환원하면 알코올인가요?", "아닙니다. 아민이 됩니다. C=O가 CH₂로 바뀌고 N은 남습니다. 에스터는 알코올이 됩니다."], ["왜 아민을 2당량 쓰나요?", "하나는 반응하고, 하나는 나오는 HCl을 잡습니다."]], "ch21_24_1": [["Curtius와 Hofmann 자리옮김의 차이는?", "출발물과 이탈기만 다릅니다. Curtius는 acyl azide(N₂ 이탈), Hofmann은 아마이드 + Br₂(Br⁻ 이탈). 둘 다 isocyanate, 탄소 1개 감소."], ["벤젠에 바로 붙은 NH₂는 왜 Gabriel이 안 되나요?", "SN2는 벤젠 고리 탄소에서 일어나지 않습니다."], ["NH₃에 R–X를 바로 넣으면?", "생긴 아민이 또 반응해 2차·3차·4차가 섞입니다."]], "ch21_24_2": [["Hofmann 제거와 Hofmann 자리옮김은?", "제거: 아민 + CH₃I, Ag₂O, 가열 → 알켄. 자리옮김: 아마이드 + Br₂, NaOH → 아민."], ["Hofmann 제거는 왜 덜 치환된 알켄?", "–N⁺(CH₃)₃가 커서 덜 막힌 쪽 H가 떨어집니다. 일반 E2(Zaitsev)와 반대."], ["NaBH₄ 대신 NaBH(OAc)₃를 쓰는 이유는?", "약해서 알데하이드는 두고 이미늄만 골라 환원합니다."], ["pyrrole은 왜 염기가 아닌가요?", "N의 전자쌍이 방향족 고리에 쓰입니다. pyridine의 전자쌍은 남아 있어 염기입니다."]], "ch21_24_3": [["다이아조늄에서 무엇을 넣으면 무엇이 되나요?", "CuCl → Cl, CuBr → Br, CuCN → CN, NaI → I, Cu₂O/Cu(NO₃)₂/H₂O → OH, H₃PO₂ → H."], ["왜 0~5 °C인가요?", "다이아조늄염이 따뜻하면 분해됩니다."], ["isocyanate가 뭔가요?", "R–N=C=O. 자리옮김의 중간 생성물이고, 물을 만나면 CO₂가 빠지며 R–NH₂가 됩니다."]], "ch30_0": [["Cope와 Claisen은 어떻게 구분하나요?", "6원 배열에 O가 있으면 Claisen, 탄소뿐이면 Cope."], ["Claisen 생성물에서 어디까지 그려야 하나요?", "dienone에서 멈추지 말고 페놀로 돌아온 것까지. ortho가 막혀 있으면 한 번 더 옮겨 para로 갑니다."], ["1,5-heptadiene이 더 안정한데 왜 3-methyl-1,5-hexadiene이 답인가요?", "평형은 더 치환된 1,5-heptadiene 쪽이 유리한 것이 맞습니다. 다만 기출은 1,5-heptadiene의 “자리옮김 생성물”을 물었으므로 3-methyl-1,5-hexadiene을 그립니다."]], "ch30_1": [["전자 수는 어떻게 세나요?", "열린 사슬 쪽의 이중결합 수 × 2. cyclobutene을 여는 문제도 열린 다이엔(4π)으로 셉니다."], ["콘과 디스는 뭔가요?", "양 끝이 같은 방향으로 돌면 콘, 서로 반대로 돌면 디스."], ["한 줄로 외우면?", "열 + 짝수 쌍(4n) = 콘. 쌍이 홀수면 뒤집고, 빛이면 한 번 더 뒤집습니다."], ["HOMO와 LUMO가 뭔가요?", "HOMO는 전자가 든 가장 높은 오비탈, LUMO는 비어 있는 가장 낮은 오비탈. 빛을 받으면 전자 하나가 올라가 원래 LUMO가 새 HOMO가 됩니다."]], "ch30_2": [["suprafacial은 콘/디스와 같은 말인가요?", "아닙니다. supra/antara는 결합이 같은 면인지 반대 면인지(고리화 첨가·자리옮김), 콘/디스는 전자고리화의 회전 방향입니다."]], "ch30_3": [["[3,3]의 숫자는 이동한 칸 수인가요?", "새 σ결합이 생긴 원자의 번호입니다. 끊긴 결합의 두 원자를 각각 1번으로 셉니다."]], "ch25_26_0": [["환원당은 어떻게 알아보나요?", "아노머 탄소에 OH가 남은 곳(헤미아세탈)이 하나라도 있으면 환원당."], ["maltose와 lactose의 차이는?", "maltose는 glucose 2개 α-1,4. lactose는 galactose + glucose의 β-1,4."]], "ch25_26_1": [["D/L, R/S, (+)/(−), α/β는 뭐가 다른가요?", "D/L: Fischer에서 기준 탄소의 방향. R/S: 우선순위 규칙. (+)/(−): 빛이 도는 방향(실험값). α/β: 고리의 아노머 OH 방향."], ["pI에서 어느 pKa 두 개를 평균 내나요?", "전하가 0인 형태의 바로 앞뒤 두 개. 산성 아미노산은 작은 두 개, 염기성은 큰 두 개."], ["전기영동에서 어느 극으로 가나요?", "pH < pI면 (+)전하 → (−)극. pH > pI면 (−)전하 → (+)극."]], "ch25_26_2": [["아미노산 20개는 어떻게 나뉘나요?", "중성 15, 산성 2, 염기성 3. proline만 2차 아민. 필수 아미노산은 9개."]], "ch25_26_3": [["Fischer에서 α/β는?", "맨 아래 키랄 탄소의 O와 아노머 OH가 cis면 α, trans면 β (강의자료 표현)."], ["aldose와 ketose, 이름 규칙은?", "aldo = 알데하이드, keto = 케톤. glucose는 aldohexose, fructose는 ketohexose, ribose는 aldopentose. 강의자료 본문 한 줄은 ribose를 잘못 적었으니(“케토헵토오스(ketopentose)”) 그림의 aldopentose로 외우세요."]], "ch25_26_4": [["alditol, aldonic, aldaric, uronic이 헷갈려요.", "-itol: 위가 알코올. -onic: 위만 산. -aric: 양쪽 산. -uronic: 아래만 산."], ["케톤인 fructose가 왜 환원당인가요?", "염기에서 enediol을 거쳐 알도스(glucose, mannose)로 바뀝니다."], ["헤미아세탈과 아세탈(글리코사이드) 차이는?", "C1에 OH가 남으면 헤미아세탈(열림 가능), OR이 되면 아세탈(물에서 안 열림)."]], "ch25_26_5": [["cellulose와 녹말은 둘 다 glucose인데 왜 다른가요?", "결합이 β냐 α냐만 다릅니다. 사람의 α-glycosidase는 β를 못 끊습니다."]], "ch25_26_6": [["생성물이 왜 L-아미노산이 아니라 라세미인가요?", "평면 상태를 거치거나 선택성이 없어 R,S가 함께 생깁니다."]], "ch25_26_7": [["Ala–Ser와 Ser–Ala는 같은가요?", "다릅니다. 왼쪽이 N-말단, 오른쪽이 C-말단입니다."], ["아마이드 N은 왜 염기가 아닌가요?", "전자쌍이 C=O와의 공명에 쓰입니다."], ["이황화 결합은?", "cysteine의 SH 두 개가 산화되면 S–S, 환원되면 끊어집니다."]]};
ORGANIC_DATA.cardPractice = {"ch22_1": ["22-02", "22-03", "22-05"], "ch22_2": ["22-13", "22-14", "22-16"], "ch22_3": ["22-07", "22-08", "22-10"], "ch23_0": ["23-06"], "ch23_1": ["23-07", "23-08", "23-10"], "ch23_2": ["23-11", "23-13", "23-14"], "ch23_3": ["23-01", "23-02", "23-03", "23-04"], "ch21_24_0": ["24-03"], "ch21_24_1": ["24-02", "24-07"], "ch21_24_2": ["24-09", "24-14", "24-01", "24-20"], "ch21_24_3": ["24-10", "24-15", "24-16", "24-17", "24-18", "24-19"], "ch30_0": ["30-05", "30-06", "30-08"], "ch30_1": ["30-01", "30-02", "30-09"], "ch30_2": ["30-03"], "ch30_3": ["30-04"], "ch25_26_1": ["26-02"], "ch25_26_3": ["25-02"], "ch25_26_4": ["25-03", "25-04", "25-05"], "ch25_26_5": ["25-08"], "ch25_26_6": ["26-03", "26-04", "26-05"], "ch25_26_7": ["26-07"]};
ORGANIC_DATA.cards.ch25_26[1].flows = [{h:"D/L 판정",f:"Fischer로 세운다",r:"당: 맨 아래 키랄 OH · 아미노산: α-NH₂",t:"오른쪽 D · 왼쪽 L"},{h:"pI 계산",f:"전하 0인 형태를 찾는다",r:"그 앞뒤 pKa 두 개",t:"평균"}];
[["26-04","강의자료 26장 반응 요약에 이 합성(acetamidomalonate)은 “안 함” 표시가 있습니다. 우선순위는 낮게."],["26-06","강의자료 26장 반응 요약에 Edman 분해는 “안 함” 표시가 있습니다."],["25-06","Kiliani–Fischer·Wohl은 25장 강의자료에서 찾지 못했습니다. 우선순위는 낮게."],["25-05","meso 알다르산 판별은 25장 강의자료에서 찾지 못했습니다."],["26-08","단백질 1~4차 구조는 26장 강의자료에서 찾지 못했습니다."]].forEach(([id,n]) => { const p = ORGANIC_DATA.practice.find(x => x.id === id); if (p) p.note = n; });
// 개념별 기본 확인문제
ORGANIC_DATA.check = {"ch22_0": [{"q": "다음 중 pKa가 가장 작은(가장 강한 산) 것은?", "a": "1,3-다이케톤", "x": ["β-케토 에스터", "말론산 다이에스터", "α-메틸 말론산 에스터"], "why": "케톤 C=O 두 개가 (−)를 가장 잘 나눠 가집니다 (pKa 약 9)."}, {"q": "에스터의 α-H가 케톤보다 덜 산성인 이유는?", "a": "–OR이 C=O에 전자를 밀어 주기 때문", "x": ["–OR이 전자를 강하게 빼기 때문", "에스터에는 α-H가 없어서", "C=O가 없어서"], "why": "공명으로 이미 전자를 받아, α자리의 (−)를 받을 여유가 적습니다."}, {"q": "두 C=O 사이 탄소에 CH₃가 붙으면 산도는?", "a": "약해진다", "x": ["강해진다", "변하지 않는다"], "why": "CH₃는 전자를 주어 음이온을 불안정하게 합니다."}], "ch22_1": [{"q": "cyclohexanone에 Br₂/AcOH 후 pyridine, Δ 처리하면?", "a": "2-cyclohexenone", "x": ["2,2,6,6-tetrabromocyclohexanone", "cyclohexanol"], "why": "한 번 브로민화 후 HBr이 빠져 α,β-불포화 케톤이 됩니다."}, {"q": "메틸 케톤에 Br₂/NaOH, 이어서 H₃O⁺를 하면?", "a": "카복실산 + CHBr₃", "x": ["α-브로모 케톤 하나만", "알코올 + HBr"], "why": "CH₃가 CBr₃가 되어 떨어지는 할로폼 반응입니다."}, {"q": "염기 조건 할로젠화가 한 번에서 멈추지 않는 이유는?", "a": "Br이 붙으면 남은 α-H가 더 산성이 되어서", "x": ["Br이 붙으면 α-H가 없어져서", "Br₂가 촉매라서"], "why": "Br이 전자를 당겨 다음 탈양성자화가 더 빨라집니다."}], "ch22_2": [{"q": "LDA를 쓰는 가장 큰 이유는?", "a": "덩치 큰 강염기라 C=O를 공격하지 않고 α-H만 모두 떼서", "x": ["약한 염기라 평형을 만들려고", "친핵체로 C=O에 붙으려고"], "why": "LDA는 α-H를 정량적으로 제거합니다."}, {"q": "LDA 알킬화에 쓰기 알맞은 R–X는?", "a": "CH₃I", "x": ["(CH₃)₃C–Br", "bromobenzene"], "why": "SN2이므로 메틸·1차가 알맞습니다."}, {"q": "2-methylcyclohexanone에 LDA(−78 °C) 후 CH₃I의 주생성물은?", "a": "2,6-dimethylcyclohexanone", "x": ["2,2-dimethylcyclohexanone", "1,2-dimethylcyclohexanol"], "why": "덜 막힌 쪽 α-H가 떨어집니다."}], "ch22_3": [{"q": "말론산 에스터 합성의 최종 생성물 골격은?", "a": "R–CH₂–COOH", "x": ["R–CH₂–CO–CH₃", "R–CH₂–OH"], "why": "알킬화 → 가수분해 → 탈카복실화 후 카복실산."}, {"q": "2-pentanone을 아세토아세트산 에스터 합성으로 만들 때 필요한 R–X는?", "a": "bromoethane", "x": ["1-bromopropane", "bromomethane"], "why": "CH₃COCH₂–R에서 R = 에틸."}, {"q": "가열할 때 CO₂가 쉽게 빠지는 산은?", "a": "β 위치에 C=O가 있는 산", "x": ["α 위치에 알킬이 있는 모든 산", "벤조산"], "why": "6원 고리 전이상태가 가능해야 합니다."}], "ch23_0": [{"q": "2,5-hexanedione + NaOH, Δ의 생성물 고리는?", "a": "5원환 (3-methyl-2-cyclopentenone)", "x": ["3원환", "7원환"], "why": "5·6원환이 되는 쪽 α-탄소가 공격합니다."}, {"q": "2,6-heptanedione + NaOH, Δ의 생성물은?", "a": "3-methyl-2-cyclohexenone", "x": ["3-methyl-2-cyclopentenone", "cycloheptanone"], "why": "1,5-다이케톤은 6원환."}, {"q": "알돌 탈수의 메커니즘은?", "a": "E1cB (α-H가 먼저 떨어지고 OH⁻ 이탈)", "x": ["SN1", "E1 (탄소 양이온 먼저)"], "why": "염기 조건이라 음이온을 거칩니다."}], "ch23_1": [{"q": "Claisen 축합의 생성물은?", "a": "β-케토 에스터", "x": ["β-하이드록시 알데하이드", "1,5-다이케톤"], "why": "에스터 에놀레이트가 다른 에스터에 붙고 OR이 떨어집니다."}, {"q": "diethyl heptanedioate의 Dieckmann 고리화로 생기는 고리는?", "a": "6원환 β-케토 에스터", "x": ["5원환", "7원환"], "why": "1,7-다이에스터(heptanedioate)는 6원환."}, {"q": "Claisen 축합에 염기가 1당량 이상 필요한 이유는?", "a": "생성물의 α-H가 떨어지는 것이 반응을 끌고 가서", "x": ["염기가 환원제라서", "물을 제거하려고"], "why": "그래서 마지막에 H₃O⁺로 다시 H를 줍니다."}], "ch23_2": [{"q": "Michael 첨가에서 친핵체가 붙는 자리는?", "a": "α,β-불포화 카보닐의 β-탄소", "x": ["C=O 탄소", "C=O 산소"], "why": "1,4-공액 첨가입니다."}, {"q": "Robinson 고리화는?", "a": "Michael 첨가 후 분자 내 알돌", "x": ["Claisen 후 탈카복실화", "알돌 후 환원"], "why": "6원환 엔온이 생깁니다."}, {"q": "Stork 반응에서 엔아민을 만드는 시약은?", "a": "케톤 + pyrrolidine (2차 아민)", "x": ["케톤 + LiAlH₄", "케톤 + NaOH"], "why": "마지막에 H₃O⁺로 케톤을 되돌립니다."}], "ch23_3": [{"q": "benzaldehyde가 혼합 알돌에서 친전자체로만 작용하는 이유는?", "a": "α-H가 없어서", "x": ["C=O가 없어서", "α-H가 너무 산성이라"], "why": "에놀레이트를 만들 수 없습니다."}, {"q": "benzaldehyde(2당량) + acetone + NaOH의 생성물은?", "a": "dibenzalacetone", "x": ["benzoin", "benzyl alcohol만"], "why": "acetone 양쪽 α에서 한 번씩 축합합니다."}, {"q": "Knoevenagel형 축합에서 먼저 에놀레이트가 되는 것은?", "a": "β-케토에스터처럼 C=O 두 개 사이에 H가 있는 쪽", "x": ["케톤(α-H 한쪽)", "알코올"], "why": "더 산성인 쪽이 공격합니다."}], "ch21_24_0": [{"q": "카복실산에 아민을 그냥 섞으면 먼저 생기는 것은?", "a": "암모늄 카복실레이트 염", "x": ["아마이드", "에스터"], "why": "그래서 SOCl₂로 산 염화물을 만듭니다."}, {"q": "아마이드를 LiAlH₄ 후 H₂O 처리하면?", "a": "아민", "x": ["1차 알코올", "알데하이드"], "why": "C=O가 CH₂로 바뀌고 N은 남습니다."}, {"q": "산 염화물 + 아민에서 아민을 2당량 쓰는 이유는?", "a": "하나가 HCl을 중화해야 해서", "x": ["두 번 아실화하려고", "촉매라서"], "why": "pyridine으로 대신할 수 있습니다."}], "ch21_24_1": [{"q": "벤조산에서 aniline을 만드는 알맞은 방법은?", "a": "Curtius 자리옮김", "x": ["Gabriel 합성", "NH₃ 직접 알킬화"], "why": "탄소 1개가 줄고 아릴에도 됩니다."}, {"q": "1-bromo-2-phenylethane → 2-phenylethylamine (탄소 수 유지)은?", "a": "① NaN₃ ② LiAlH₄", "x": ["Curtius 자리옮김", "Hofmann 자리옮김"], "why": "azide 합성(또는 Gabriel)은 탄소 수가 그대로입니다."}, {"q": "benzyl bromide에서 탄소를 하나 늘려 2-phenylethylamine을 만들려면?", "a": "① NaCN ② LiAlH₄", "x": ["① NaN₃ ② LiAlH₄", "Gabriel 합성"], "why": "CN이 탄소 하나를 더합니다."}], "ch21_24_2": [{"q": "환원성 아민화에서 환원되는 중간체는?", "a": "이민 / 이미늄 이온", "x": ["에놀레이트", "isocyanate"], "why": "NaBH₃CN, NaBH(OAc)₃가 C=N을 환원합니다."}, {"q": "Hofmann 제거의 주생성물은?", "a": "덜 치환된 알켄", "x": ["더 치환된 알켄", "1차 알코올"], "why": "큰 이탈기 때문에 덜 막힌 H가 떨어집니다."}, {"q": "pyrrole과 pyridine 중 더 강한 염기는?", "a": "pyridine", "x": ["pyrrole", "같다"], "why": "pyrrole의 N 전자쌍은 방향족성에 쓰입니다."}], "ch21_24_3": [{"q": "Hofmann 자리옮김에서 탄소 수는?", "a": "1개 줄어든다", "x": ["1개 늘어난다", "그대로"], "why": "C=O 탄소가 CO₂로 빠집니다."}, {"q": "ArNH₂ → NaNO₂/HCl → CuCN의 생성물은?", "a": "Ar–CN", "x": ["Ar–NH–CN", "Ar–OH"], "why": "Sandmeyer 반응."}, {"q": "다이아조늄염을 만드는 온도는?", "a": "0~5 °C", "x": ["100 °C", "250 °C"], "why": "높으면 N₂가 빠지며 분해됩니다."}], "ch30_0": [{"q": "[3,3] 자리옮김에서 끊기는 σ결합은 (번호 기준)?", "a": "3–4", "x": ["1–6", "1–2"], "why": "3–4가 끊기고 1–6이 생깁니다."}, {"q": "allyl phenyl ether를 가열하면?", "a": "o-allylphenol", "x": ["phenol + propene", "m-allylphenol"], "why": "Claisen 자리옮김 후 호변이성질화."}, {"q": "Cope 반응의 중간체는?", "a": "없다 (협동 반응)", "x": ["탄소 양이온", "라디칼"], "why": "화살표 3개가 동시에 움직입니다."}], "ch30_1": [{"q": "4π계(뷰타다이엔)의 열 전자고리화는?", "a": "콘로테이션", "x": ["디스로테이션", "일어나지 않는다"], "why": "4n, 열 = 콘."}, {"q": "6π계의 광 전자고리화는?", "a": "콘로테이션", "x": ["디스로테이션", "회전 없음"], "why": "열은 디스, 빛이면 반대."}, {"q": "(2E,4Z,6E)-2,4,6-octatriene을 가열하면 두 CH₃는?", "a": "cis", "x": ["trans", "라세미라 구분 없음"], "why": "6π 열 = 디스 → cis-5,6-dimethyl."}], "ch30_2": [{"q": "열로 허용되는 고리화 첨가는?", "a": "[4+2]", "x": ["[2+2]", "둘 다 안 됨"], "why": "π 전자 6개 (4n+2)."}, {"q": "[2+2] 고리화 첨가를 일으키는 조건은?", "a": "빛 (hν)", "x": ["가열", "산 촉매"], "why": "들뜬 상태 오비탈의 위상이 맞습니다."}, {"q": "diethyl maleate(cis)를 Diels–Alder에 쓰면 두 에스터는?", "a": "cis", "x": ["trans", "사라진다"], "why": "출발 알켄의 입체가 유지됩니다."}], "ch30_3": [{"q": "5-methylcyclopentadiene이 실온에서 이성질체 혼합물이 되는 이유는?", "a": "[1,5] 수소 이동", "x": ["[3,3] 자리옮김", "라디칼 반응"], "why": "H가 옮겨가며 이중결합 위치가 바뀝니다."}, {"q": "[5,5] 자리옮김으로 페닐 에터의 사슬이 붙는 자리는?", "a": "para", "x": ["ortho", "meta"], "why": "6+4 원자 배열이라 para에 닿습니다."}, {"q": "[m,n] 표기에서 번호 1은?", "a": "끊기는 σ결합의 두 원자", "x": ["새로 생기는 결합의 두 원자", "산소 원자만"], "why": "거기서부터 새 결합 자리까지 셉니다."}], "ch25_26_0": [{"q": "비환원당은?", "a": "sucrose", "x": ["maltose", "lactose"], "why": "두 아노머 탄소가 서로 묶여 있습니다."}, {"q": "cellobiose의 결합은?", "a": "β-1,4′", "x": ["α-1,4′", "α-1,6′"], "why": "사람 효소가 못 끊습니다."}, {"q": "lactose를 이루는 당은?", "a": "galactose + glucose", "x": ["glucose + fructose", "glucose 2개"], "why": "β-1,4 결합."}], "ch25_26_1": [{"q": "Fischer 투영에서 D-당은?", "a": "맨 아래 키랄 탄소의 OH가 오른쪽", "x": ["맨 위 키랄 OH가 왼쪽", "선광이 (+)인 것"], "why": "D/L은 선광 방향과 무관합니다."}, {"q": "alanine(pKa 2.34, 9.69)의 pI는?", "a": "약 6.01", "x": ["약 2.34", "약 12.03"], "why": "두 pKa의 평균."}, {"q": "pH가 pI보다 낮으면 아미노산의 알짜 전하는?", "a": "(+)", "x": ["(−)", "0"], "why": "H⁺가 많아 양성자가 붙습니다. 전기영동에서 (−)극으로."}], "ch25_26_2": [{"q": "곁사슬이 –CH₂SH인 아미노산은?", "a": "cysteine", "x": ["serine", "lysine"], "why": "SH(티올)."}, {"q": "키랄 중심이 없는 아미노산은?", "a": "glycine", "x": ["alanine", "tyrosine"], "why": "곁사슬이 H입니다."}, {"q": "염기성 아미노산은?", "a": "lysine", "x": ["serine", "tyrosine"], "why": "곁사슬에 NH₂가 있습니다."}], "ch25_26_3": [{"q": "α와 β 아노머가 다른 곳은?", "a": "C1(아노머 탄소)의 OH 방향", "x": ["C5의 CH₂OH 유무", "탄소 수"], "why": "고리가 닫히며 새로 생긴 키랄 중심입니다."}, {"q": "변광회전이 일어나는 이유는?", "a": "열린 사슬을 거쳐 α와 β가 서로 바뀌어서", "x": ["결합이 영구히 끊겨서", "D가 L로 바뀌어서"], "why": "평형에서 β 약 63%, α 약 37%."}, {"q": "pyranose는 몇 원 고리인가?", "a": "6원", "x": ["5원", "4원"], "why": "5원 고리는 furanose."}], "ch25_26_4": [{"q": "D-glucose + Br₂/H₂O의 생성물은?", "a": "aldonic acid (위만 COOH)", "x": ["aldaric acid", "alditol"], "why": "약한 산화."}, {"q": "D-glucose + NaBH₄의 생성물은?", "a": "D-glucitol (alditol)", "x": ["gluconic acid", "glucuronic acid"], "why": "CHO → CH₂OH."}, {"q": "methyl glucoside의 성질은?", "a": "환원당이 아니고 변광회전을 안 한다", "x": ["환원당이다", "물에서 바로 열린다"], "why": "아세탈이라 중성 물에서 안 열립니다."}], "ch25_26_5": [{"q": "β-1,4 결합으로 된 것은?", "a": "cellulose", "x": ["amylose", "glycogen"], "why": "구조용 다당류."}, {"q": "amylopectin의 가지 결합은?", "a": "α-1,6", "x": ["β-1,4", "α-1,2"], "why": "1→6으로 갈라집니다."}, {"q": "가지가 가장 많은 것은?", "a": "glycogen", "x": ["amylose", "cellulose"], "why": "amylopectin보다 크고 가지가 많습니다."}], "ch25_26_6": [{"q": "카복실산에서 α-아미노산을 만드는 순서는?", "a": "Br₂, PBr₃ → H₂O → NH₃", "x": ["NH₃ → Br₂", "LiAlH₄ → NH₃"], "why": "HVZ 후 SN2."}, {"q": "pyruvic acid + NH₃, NaBH₄의 생성물은?", "a": "alanine", "x": ["glycine", "lactic acid만"], "why": "α-케토산의 환원성 아민화."}, {"q": "위 방법들로 만든 아미노산의 입체는?", "a": "라세미 (R,S)", "x": ["L만", "D만"], "why": "선택성이 없습니다."}], "ch25_26_7": [{"q": "펩타이드 결합 형성에 쓰는 시약은?", "a": "DCC", "x": ["LDA", "NaBH₄"], "why": "카복실산을 활성화합니다."}, {"q": "Boc 보호기를 떼는 조건은?", "a": "CF₃COOH (산)", "x": ["NaOH (염기)", "H₂O만"], "why": "에스터는 NaOH로 뗍니다."}, {"q": "펩타이드의 C–N 결합은?", "a": "공명으로 이중결합 성격이 있어 평면", "x": ["자유롭게 회전", "강한 염기성"], "why": "아마이드 N은 염기가 아닙니다."}]};
// 확인문제 상세 해설
Object.entries({"ch22_0": ["α-H가 떨어지고 남는 (−)전하를 많이 나눠 가질수록 산이 강합니다.<br>1,3-다이케톤은 양옆의 케톤 C=O 두 개가 모두 (−)를 받아 pKa 약 9로 가장 강합니다.<br>에스터는 –OR이 자기 C=O에 전자를 밀고 있어 덜 받아 줍니다: β-케토 에스터(약 11) → 말론산 에스터(약 13). α-메틸이 붙으면 더 약해집니다.", "에스터의 –OR 산소에는 비공유 전자쌍이 있어 옆의 C=O로 전자를 밀어 줍니다(공명).<br>이미 전자를 받고 있는 C=O는 α자리에서 넘어오는 (−)를 받을 여유가 적습니다.<br>그래서 음이온이 덜 안정하고, 케톤(pKa 약 19~20)보다 에스터(약 25)의 α-H가 덜 산성입니다.", "H⁺를 잃고 남는 것은 탄소 음이온(에놀레이트)입니다.<br>CH₃는 전자를 밀어 주는 기(EDG)라, 이미 (−)인 자리에 전자를 더 얹어 불안정하게 합니다.<br>음이온이 불안정하면 H⁺를 잘 내놓지 않으므로 산도가 약해집니다."], "ch22_1": ["① 산(AcOH)에서 케톤이 엔올이 되고, 엔올이 Br₂를 공격해 α-Br 케톤이 됩니다(한 번에서 멈춤).<br>② 약한 염기 pyridine을 가열하면 Br과 옆 탄소(β)의 H가 HBr로 빠집니다(E2).<br>그 결과 C=O와 이어진 C=C가 생긴 2-cyclohexenone이 됩니다.", "① 염기가 CH₃의 H를 떼고 Br이 붙는 일이 세 번 반복되어 –CBr₃가 됩니다.<br>② OH⁻가 C=O를 공격하면 CBr₃⁻가 이탈기가 되어 떨어지고 카복실산(염 상태)이 남습니다.<br>③ H₃O⁺를 넣으면 RCOOH, 떨어진 조각은 CHBr₃(브로모폼)입니다. 이것이 할로폼 반응입니다.", "Br은 전자를 당기는 원자입니다.<br>Br이 하나 붙으면 같은 탄소의 남은 H가 더 산성이 되어, 처음보다 더 빨리 떨어집니다.<br>그래서 하나에서 못 멈추고 계속 치환됩니다. 산 조건은 반대로 Br 때문에 다음 엔올화가 느려져 한 번에서 멈춥니다."], "ch22_2": ["LDA는 아주 강한 염기라서 α-H를 거의 100% 한꺼번에 떼어 에놀레이트를 만듭니다.<br>동시에 아이소프로필기 두 개 때문에 덩치가 커서 C=O 탄소에는 달라붙지 못합니다.<br>NaOEt 같은 작은 염기는 C=O를 공격해 에스터·락톤을 바꿔 버릴 수 있습니다.", "에놀레이트가 R–X를 공격하는 단계는 SN2입니다. 뒤에서 들어갈 공간이 있어야 합니다.<br>메틸·1차 할라이드는 막힘이 적어 잘 됩니다.<br>3차((CH₃)₃CBr)는 SN2 대신 제거가 일어나고, bromobenzene은 벤젠 탄소라 SN2가 안 됩니다.", "2-methylcyclohexanone의 α자리는 두 곳입니다: CH₃가 있는 C2와 반대쪽 C6.<br>LDA는 덩치가 커서 덜 막힌 C6의 H를 뗍니다(−78 °C, 속도론적 에놀레이트).<br>그 자리에 CH₃가 붙어 2,6-dimethylcyclohexanone이 됩니다."], "ch22_3": ["말론산 에스터 CH₂(COOEt)₂의 가운데 탄소에 R을 붙입니다(NaOEt, R–X).<br>산 수용액에서 가열하면 두 에스터가 COOH 두 개가 되고, 그중 하나가 CO₂로 빠집니다.<br>남는 것은 R–CH₂–COOH, 즉 ‘R이 붙은 아세트산’입니다.", "아세토아세트산 에스터로 만든 것은 CH₃CO–CH₂–R 꼴입니다.<br>2-pentanone은 CH₃CO–CH₂–CH₂CH₃이므로 CH₃COCH₂를 떼고 남는 R = CH₂CH₃(에틸)입니다.<br>따라서 bromoethane을 씁니다.", "CO₂가 빠지려면 COOH의 H, β자리 C=O의 O까지 포함한 6원 고리 전이상태가 만들어져야 합니다.<br>β 위치에 C=O가 있는 산(β-케토산, 1,3-다이카복실산)만 이 모양이 됩니다.<br>빠진 뒤 엔올이 생기고 곧 케톤/산으로 돌아옵니다."], "ch23_0": ["2,5-hexanedione에서는 끝의 CH₃(C1) 탄소가 음이온이 되어 C5의 C=O를 공격할 수 있습니다.<br>C1→C5를 세면 C1, C2, C3, C4, C5로 5원환입니다.<br>가운데 C3를 쓰면 3원환이라 고리 무리가 커서 되지 않습니다. 탈수 후 3-methyl-2-cyclopentenone.", "2,6-heptanedione은 사슬이 탄소 하나 더 깁니다.<br>C1이 C6의 C=O를 공격하면 C1~C6, 여섯 원자의 고리가 됩니다.<br>물이 빠지면 3-methyl-2-cyclohexenone입니다.", "염기 조건에서는 먼저 C=O 옆의 α-H가 떨어져 음이온(에놀레이트)이 됩니다.<br>그 다음 단계에서 β자리의 OH⁻가 나가며 C=C가 생깁니다.<br>음이온(conjugate base)을 거치는 1분자 제거라서 E1cB라고 부릅니다. SN1·E1은 탄소 양이온을 거치는 산성 쪽 경로입니다."], "ch23_1": ["한 에스터의 α-탄소가 음이온이 되어 다른 에스터의 C=O를 공격합니다.<br>사면체 중간체에서 –OR이 떨어지며 C=O가 다시 생깁니다.<br>결과는 C=O 두 개가 1,3 관계인 β-케토 에스터입니다.", "heptanedioate는 C1(C=O)부터 C7(C=O)까지 탄소 7개 사슬입니다: EtOOC–CH₂CH₂CH₂CH₂CH₂–COOEt.<br>C2의 α-탄소가 반대쪽 C7의 C=O를 공격합니다. 고리에 들어가는 원자는 C2, C3, C4, C5, C6, C7 → 6개입니다.<br>C1의 에스터는 고리 밖에 곁가지로 남습니다. 생성물은 ethyl 2-oxocyclohexanecarboxylate(6원환 β-케토 에스터).<br>세는 법: ‘사슬 탄소 수 − 1’. 1,6-다이에스터(hexanedioate) → 5원환, 1,7(heptanedioate) → 6원환. 7원환이 아닌 이유는 C1이 고리에 들어가지 않기 때문입니다.", "Claisen의 앞 단계들은 평형이라 그대로는 생성물이 적습니다.<br>생긴 β-케토 에스터의 가운데 H(pKa 약 11)를 EtO⁻가 떼어 가면 되돌아가지 못해 반응이 끝까지 갑니다.<br>이때 염기가 소모되므로 1당량 이상이 필요하고, 마지막에 H₃O⁺로 H를 돌려줍니다."], "ch23_2": ["α,β-불포화 카보닐은 C=O 탄소와 β-탄소 두 곳이 (+)성질입니다.<br>안정한 에놀레이트나 엔아민은 β-탄소에 붙습니다(1,4-첨가).<br>붙은 뒤 에놀이 케톤으로 돌아와 1,5-다이카보닐이 됩니다.", "Robinson 고리화는 두 반응을 이어 붙인 것입니다.<br>① Michael 첨가로 1,5-다이케톤을 만들고 ② 염기로 분자 내 알돌 + 탈수를 합니다.<br>결과는 새 6원환 안에 C=C–C=O가 있는 엔온입니다.", "케톤에 2차 아민(pyrrolidine)을 산 촉매로 넣으면 물이 빠지고 N–C=C, 즉 엔아민이 생깁니다.<br>N의 전자쌍 덕분에 α-탄소가 친핵체가 됩니다.<br>Michael 첨가 뒤 H₃O⁺로 다시 케톤으로 되돌립니다."], "ch23_3": ["에놀레이트가 되려면 C=O 옆 탄소에 H(α-H)가 있어야 합니다.<br>benzaldehyde의 C=O 옆은 벤젠 고리 탄소라 α-H가 없습니다.<br>그래서 공격받는 쪽만 되고, 혼합 알돌 생성물이 깔끔해집니다.", "acetone은 양쪽에 CH₃가 있어 α-H가 두 방향에 있습니다.<br>benzaldehyde가 2당량이면 양쪽에서 알돌 + 탈수가 한 번씩 일어납니다.<br>생성물은 PhCH=CH–CO–CH=CHPh (dibenzalacetone)입니다.", "두 C=O 사이의 H는 pKa 약 11로 보통 케톤(약 19)보다 훨씬 산성입니다.<br>그래서 약한 염기에서 먼저 에놀레이트가 됩니다.<br>이것이 상대 C=O를 공격하고 탈수합니다."], "ch21_24_0": ["카복실산은 산, 아민은 염기라서 만나면 가장 먼저 H⁺가 옮겨갑니다.<br>RCOO⁻ H₃N⁺R′ 염이 되면 아민의 비공유 전자쌍이 없어져 C=O를 공격하지 못합니다.<br>그래서 SOCl₂로 산 염화물(RCOCl)을 먼저 만듭니다.", "LiAlH₄가 아마이드의 C=O에 H⁻를 주면, N의 전자쌍이 O를 밀어내 이미늄이 생깁니다.<br>이미늄이 H⁻를 한 번 더 받아 CH₂–N이 됩니다.<br>그래서 C=O → CH₂, 생성물은 아민입니다. 에스터를 환원하면 알코올이 되는 것과 구분하세요.", "산 염화물과 아민이 반응하면 아마이드와 함께 HCl이 나옵니다.<br>HCl은 남은 아민을 R′NH₃⁺로 만들어 반응을 못 하게 합니다.<br>그래서 하나는 반응용, 하나는 HCl 잡기용으로 2당량(또는 아민 1당량 + pyridine)."], "ch21_24_1": ["조건: 벤젠 고리에 N을 직접 붙여야 하고, 탄소는 7개 → 6개로 줄어야 합니다.<br>Curtius는 acyl azide에서 N₂가 빠지며 벤젠 고리가 C에서 N으로 옮겨갑니다(isocyanate → H₂O → aniline).<br>Gabriel·NH₃ 알킬화는 SN2라 벤젠 탄소에는 안 됩니다.", "출발물도 생성물도 탄소 8개이므로 Br 자리를 N으로 바꾸기만 하면 됩니다.<br>N₃⁻가 SN2로 Br을 밀어내고, LiAlH₄가 azide를 NH₂로 환원합니다.<br>Curtius·Hofmann은 탄소가 하나 줄어 맞지 않습니다.", "benzyl bromide는 탄소 7개, 2-phenylethylamine은 8개입니다.<br>CN⁻가 SN2로 붙으면 탄소가 하나 늘고(PhCH₂CN), LiAlH₄가 CN을 CH₂NH₂로 환원합니다.<br>azide나 Gabriel은 탄소 수가 늘지 않습니다."], "ch21_24_2": ["C=O와 아민이 만나 물이 빠지면 C=N(이민, 2차 아민이면 이미늄)이 생깁니다.<br>NaBH₃CN·NaBH(OAc)₃는 약한 환원제라 알데하이드는 거의 두고 이미늄을 골라 환원합니다.<br>결과는 새 C–N 단일결합입니다.", "CH₃I 과량으로 –N⁺(CH₃)₃를 만들고 Ag₂O, 가열로 E2 제거를 합니다.<br>이탈기가 아주 커서 염기는 덜 막힌 쪽 β-H를 뗍니다.<br>그래서 덜 치환된 알켄(Hofmann 생성물)이 주가 됩니다. 일반 E2의 Zaitsev와 반대입니다.", "pyridine의 N 전자쌍은 고리 평면 바깥쪽 sp² 오비탈에 있어 H⁺를 받을 수 있습니다.<br>pyrrole의 N 전자쌍은 방향족 6π 전자의 일부입니다.<br>pyrrole이 H⁺를 받으면 방향족성이 깨지므로 거의 염기가 아닙니다."], "ch21_24_3": ["RCONH₂에 Br₂, NaOH를 쓰면 N에 Br이 붙고 R이 N으로 옮겨가 R–N=C=O가 됩니다.<br>물이 더해진 뒤 CO₂가 빠집니다.<br>C=O 탄소가 사라지므로 탄소 1개 적은 R–NH₂가 됩니다.", "ArNH₂ + NaNO₂/HCl은 다이아조늄염 ArN₂⁺를 만듭니다.<br>CuCN을 넣으면 N₂가 기체로 빠지고 그 자리에 CN이 붙습니다.<br>CuCl → Cl, CuBr → Br도 같은 방식입니다.", "다이아조늄의 N₂는 아주 좋은 이탈기라 불안정합니다.<br>따뜻하면 N₂가 먼저 빠져 다른 생성물(예: 페놀)이 됩니다.<br>그래서 0~5 °C에서 만들어 바로 씁니다."], "ch30_0": ["사슬에 1-2-3 / 1′-2′-3′처럼 번호를 붙이면 6개 원자가 고리 모양으로 섭니다.<br>C3–C3′에 해당하는 σ결합(통 번호로 3–4)이 끊기고, 양 끝(1–6)에 새 σ결합이 생깁니다.<br>동시에 π결합 두 개가 한 칸씩 이동합니다.", "allyl phenyl ether를 가열하면 O–CH₂가 끊기고 allyl 끝 탄소가 고리의 ortho 탄소에 붙습니다([3,3]).<br>잠깐 생긴 dienone은 방향족이 아닙니다.<br>ortho의 H가 O로 옮겨가 방향족성을 되찾아 o-allylphenol이 됩니다.", "Cope는 페리고리 반응입니다.<br>결합이 끊기고 생기는 일이 하나의 고리형 전이상태에서 동시에 일어납니다.<br>그래서 탄소 양이온·음이온·라디칼 중간체가 없습니다."], "ch30_1": ["4π는 4n입니다. 열 반응은 바닥상태 HOMO(ψ2)의 양 끝 위상을 봅니다.<br>ψ2는 양 끝의 위아래가 서로 반대라, 같은 위상끼리 겹치려면 두 끝이 같은 방향으로 돌아야 합니다.<br>같은 방향 회전 = 콘로테이션.", "6π(4n+2)의 열 반응은 디스입니다.<br>빛을 쬐면 전자 하나가 올라가 HOMO가 바뀌고 대칭도 반대가 됩니다.<br>그래서 6π 광반응은 콘로테이션입니다.", "6π 전자고리화이고 조건이 열이므로 디스로테이션입니다.<br>(2E,4Z,6E)는 양 끝 CH₃가 모두 바깥쪽을 향한 같은 모양입니다.<br>두 끝이 서로 반대로 돌면 두 CH₃가 같은 면에 놓여 cis-5,6-dimethyl-1,3-cyclohexadiene. 빛이면 trans입니다."], "ch30_2": ["[4+2]는 π 전자 4 + 2 = 6개(4n+2)입니다.<br>한쪽 HOMO와 다른 쪽 LUMO의 양 끝 위상이 같은 면에서 바로 맞습니다.<br>그래서 가열만으로 됩니다. [2+2]는 위상이 어긋납니다.", "[2+2]는 π 전자 4개라 바닥상태에서는 HOMO–LUMO 위상이 한쪽에서 어긋납니다.<br>빛으로 한 분자를 들뜨게 하면 HOMO가 원래 LUMO 모양이 되어 위상이 맞습니다.<br>그래서 hν가 필요합니다.", "Diels–Alder는 두 결합이 동시에, 같은 면에서 생깁니다.<br>친다이엔의 C=C가 돌 틈이 없어 치환기의 상대 위치가 그대로 남습니다.<br>cis인 maleate → cis, trans인 fumarate → trans."], "ch30_3": ["5-methylcyclopentadiene의 sp³ 탄소에 있는 H가 [1,5]로 옮겨갑니다(실온에서 가능).<br>H가 옮겨가면 이중결합 위치도 함께 바뀌어 1-methyl, 2-methyl 이성질체가 생깁니다.<br>이것이 반복되어 섞인 상태가 됩니다.", "[5,5]는 끊기는 결합의 두 원자(O와 CH₂)를 각각 1번으로 셉니다.<br>고리 쪽: O(1) – ipso(2) – ortho(3) – meta(4) – para(5).<br>새 결합은 5번끼리 생기므로 para 자리에 붙습니다. ortho는 3번이라 [3,3]일 때입니다.", "[m,n]의 숫자는 이동 거리 표시를 위한 원자 번호입니다.<br>출발점은 끊기는 σ결합의 양 끝 원자 두 개이며, 둘 다 1번입니다.<br>거기서 각 사슬을 따라 새 결합이 생기는 원자까지 센 번호가 m, n입니다."], "ch25_26_0": ["환원당이 되려면 아노머 탄소에 OH가 남아(헤미아세탈) 알데하이드로 열릴 수 있어야 합니다.<br>sucrose는 glucose C1과 fructose C2, 두 아노머 탄소끼리 결합해 둘 다 잠겼습니다.<br>maltose·lactose는 한쪽 아노머 탄소가 비어 있어 환원당입니다.", "cellobiose는 glucose 두 개가 β-1,4′로 이어진 것입니다(cellulose의 반복 단위).<br>사람의 효소는 α 결합용이라 β 결합을 끊지 못합니다.<br>α-1,4′는 maltose, α-1,6′는 amylopectin의 가지입니다.", "lactose(젖당)는 galactose의 C1이 glucose의 C4에 β로 연결된 이당류입니다.<br>glucose + fructose는 sucrose, glucose 2개는 maltose·cellobiose입니다.<br>glucose 쪽 아노머가 비어 있어 환원당입니다."], "ch25_26_1": ["Fischer 투영은 가장 산화된 탄소(CHO)를 위에 둡니다.<br>CHO에서 가장 먼 키랄 탄소(맨 아래 키랄)의 OH가 오른쪽이면 D, 왼쪽이면 L입니다.<br>선광 (+)/(−)는 실험값이라 D/L과 따로입니다.", "pI는 알짜 전하 0인 형태(쯔비터이온)의 앞뒤 pKa 평균입니다.<br>(2.34 + 9.69) ÷ 2 = 6.015 → 약 6.01.<br>2.34는 COOH의 pKa, 12.03은 두 값을 더하기만 한 값입니다.", "pH가 pI보다 낮다는 것은 그 아미노산 기준으로 H⁺가 많은 환경입니다.<br>COO⁻에도 H⁺가 붙고 NH₃⁺는 유지되어 알짜 (+)가 됩니다.<br>전기영동에서 (+)전하는 (−)극으로 갑니다."], "ch25_26_2": ["cysteine의 곁사슬은 –CH₂SH(티올)입니다.<br>serine은 –CH₂OH, lysine은 –(CH₂)₄NH₂입니다.<br>SH 두 개가 산화되면 이황화 결합(S–S)을 만듭니다.", "키랄 중심은 서로 다른 기 4개가 필요합니다.<br>glycine의 α-탄소에는 H가 두 개(곁사슬이 H)라 조건이 안 됩니다.<br>그래서 D/L 구분도 없습니다.", "염기성 아미노산은 곁사슬에 H⁺를 받는 질소가 있는 것입니다(Lys, Arg, His).<br>lysine은 –(CH₂)₄NH₂를 가집니다.<br>serine의 OH, tyrosine의 페놀 OH는 염기가 아닙니다."], "ch25_26_3": ["α와 β는 고리가 닫힐 때 새로 생긴 키랄 중심(C1, 아노머 탄소)의 OH 방향만 다릅니다.<br>D-당 Haworth에서 CH₂OH와 반대쪽이면 α, 같은 쪽이면 β입니다.<br>다른 탄소는 모두 같습니다.", "고리형 헤미아세탈은 물에서 다시 알데하이드 사슬로 열릴 수 있습니다.<br>다시 닫힐 때 OH가 위·아래 어느 쪽으로도 생길 수 있습니다.<br>그래서 α⇌β가 바뀌며 선광도가 변하고, 평형은 β 약 63%, α 약 37%.", "pyran은 산소 1개 + 탄소 5개의 6원 고리입니다.<br>그 모양의 당을 pyranose라고 합니다.<br>산소 1개 + 탄소 4개의 5원 고리(furan 모양)는 furanose."], "ch25_26_4": ["Br₂/H₂O는 약한 산화제라 알데하이드(C1)만 COOH로 바꿉니다.<br>위만 산이면 aldonic acid(gluconic acid)입니다.<br>양 끝 모두면 aldaric(HNO₃), 아래만이면 uronic(효소).", "NaBH₄는 C=O를 환원합니다.<br>C1의 CHO가 CH₂OH가 되어 위아래가 모두 알코올입니다.<br>이런 당알코올이 alditol이고, glucose에서는 D-glucitol(sorbitol).", "methyl glucoside는 아노머 탄소가 –OCH₃인 아세탈입니다.<br>아세탈은 중성 물에서 열리지 않아 알데하이드가 생기지 않습니다.<br>그래서 환원당이 아니고 변광회전도 없습니다. 산 수용액에서는 가수분해됩니다."], "ch25_26_5": ["cellulose는 glucose가 β-1,4로 곧게 이어진 구조용 다당류입니다.<br>amylose는 α-1,4, glycogen은 α-1,4에 α-1,6 가지를 가집니다.<br>α는 저장용, β는 구조용으로 기억하세요.", "amylopectin의 주사슬은 α-1,4입니다.<br>가지가 시작되는 곳은 주사슬 glucose의 C6에 다른 사슬의 C1이 붙습니다.<br>이것이 α-1,6 결합입니다.", "amylose는 가지가 없고, cellulose도 곧은 사슬입니다.<br>amylopectin은 가지가 있고, glycogen은 그보다 더 크고 가지가 더 잦습니다.<br>가지 끝이 많아 필요할 때 glucose를 빨리 꺼낼 수 있습니다."], "ch25_26_6": ["① Br₂, PBr₃ 후 H₂O(HVZ)로 α자리에 Br을 답니다.<br>② 과량 NH₃가 SN2로 Br을 NH₂로 바꿉니다.<br>NH₃를 먼저 넣으면 카복실산과 염만 만듭니다.", "pyruvic acid는 CH₃–CO–COOH, α자리가 C=O입니다.<br>NH₃와 이민을 만들고 NaBH₄가 환원하면 CH₃–CH(NH₂)–COOH.<br>곁사슬이 CH₃이므로 alanine입니다.", "HVZ 경로나 환원성 아민화에는 한쪽 입체만 만드는 장치가 없습니다.<br>α-탄소의 위·아래에서 같은 확률로 반응합니다.<br>그래서 R과 S가 반반인 라세미 혼합물입니다."], "ch25_26_7": ["카복실산은 그대로는 아민과 염을 만들 뿐입니다.<br>DCC가 COOH를 활성화해 아민이 공격할 수 있게 하고, 자신은 urea가 됩니다.<br>LDA는 염기, NaBH₄는 환원제입니다.", "Boc은 산에 약한 보호기입니다.<br>CF₃COOH를 넣으면 CO₂와 tert-butyl 조각이 떨어지고 아민이 돌아옵니다.<br>methyl 에스터는 이때 남고, NaOH 가수분해로 따로 뗍니다.", "아마이드 N의 비공유 전자쌍이 C=O 쪽으로 퍼집니다(공명).<br>C–N이 이중결합 성격을 띠어 회전이 어렵고 주변 원자가 한 평면에 놓입니다.<br>같은 이유로 이 N은 염기성이 거의 없습니다."]}).forEach(([k, list]) => list.forEach((w, i) => { ORGANIC_DATA.check[k][i].why = w; }));

// 교재 정리본 개념 보강 카드 8개 + 기출 구분
ORGANIC_DATA.cards.ch22.push(...[{"n": "HVZ 반응 (카복실산 α-브로민화)", "b": "교재", "q": "qadd_5", "flows": [], "k": "카복실산은 산 브로민화물로 바뀐 뒤 α자리에 Br이 붙는다.", "w": ["PBr₃가 COOH를 COBr로 바꾼다", "산 브로민화물은 [n:엔올]이 되기 쉽고, 이것이 [e:Br₂]를 공격", "마지막 H₂O가 COBr를 다시 COOH로 되돌린다"], "x": "[a:α-H]가 있어야 한다. 마지막에 알코올을 넣으면 α-브로모 에스터가 된다."}, {"n": "케토–엔올 호변이성질화", "b": "교재", "q": "", "flows": [{"h": "2-methylcyclohexanone의 엔올 둘", "f": "2-methylcyclohexanone", "r": "H⁺ 또는 OH⁻", "t": "2-methyl-1-cyclohexen-1-ol (더 안정) · 6-methyl-1-cyclohexen-1-ol"}], "k": "α-H가 옮겨가며 C=O ⇌ C=C–OH. 엔올은 조금뿐이지만 반응을 한다.", "w": ["산·염기 둘 다 촉매", "이중결합에 치환기가 많은 엔올이 더 안정", "두 C=O 사이 H는 엔올 비율이 크다 (짝지음 + 분자 내 수소결합)"], "x": "공명 구조가 아니라 원자(H)가 실제로 옮겨가는 이성질체다."}]);
ORGANIC_DATA.cards.ch23.push(...[{"n": "알돌 반응 (같은 분자끼리)", "b": "교재", "q": "", "flows": [], "k": "α-탄소가 다른 분자의 C=O를 공격해 β-하이드록시 카보닐.", "w": ["[n:에놀레이트 α-탄소]가 [e:C=O 탄소]를 공격", "가열하면 탈수해 α,β-불포화 카보닐 (E1cB)"], "x": "α-H가 없으면(benzaldehyde 등) 자기 알돌을 못 한다."}, {"n": "혼합 Claisen 축합", "b": "교재", "q": "", "flows": [], "k": "α-H 없는 에스터를 받개로 쓰면 생성물이 하나로 모인다.", "w": ["[n:케톤 또는 다른 에스터의 α-탄소]가 [e:에스터 C=O]를 공격", "–OEt 이탈 → 1,3-다이카보닐"], "x": "받개 예: ethyl formate, ethyl benzoate, diethyl carbonate."}]);
ORGANIC_DATA.cards.ch21_24.push(...[{"n": "아민 염기도와 헤테로고리", "b": "교재", "q": "qexp_7", "flows": [{"h": "약한 염기 → 강한 염기", "f": "acetamide < pyrrole < p-nitroaniline", "r": "<", "t": "aniline < p-methylaniline < pyridine < cyclohexylamine"}], "k": "N의 전자쌍이 얼마나 남아 있는가를 본다.", "w": ["아마이드·pyrrole: 전자쌍이 공명/방향족에 쓰여 거의 염기가 아님", "aniline류: 전자쌍이 벤젠에 일부 퍼짐 (NO₂는 더 약하게, CH₃는 더 강하게)", "pyridine: 전자쌍이 남아 있음 / 알킬아민: 가장 강함"], "x": "‘증가하는 순서’는 약한 것부터."}, {"n": "아닐린 만들기와 다이아조늄 활용", "b": "타교수 2024", "q": "q2024_5_5", "flows": [{"h": "3,5-dibromotoluene", "f": "p-methylaniline", "r": "① Br₂ 2당량 ② NaNO₂, HCl ③ H₃PO₂", "t": "3,5-dibromotoluene"}, {"h": "o-methylbenzoic acid", "f": "o-methylaniline", "r": "① NaNO₂, HCl ② CuCN ③ H₃O⁺", "t": "o-methylbenzoic acid"}], "k": "NO₂로 넣고 환원 → 다이아조늄 → 원하는 기로 교체.", "w": ["벤젠 → HNO₃, H₂SO₄ → 환원(Fe, HCl 후 NaOH 또는 H₂/Pd) → aniline", "CuCl·CuBr·CuCN·NaI·Cu₂O/H₂O → Cl·Br·CN·I·OH, H₃PO₂ → H", "다이아조늄 + phenol → 아조 화합물 (para 자리 짝지음)"], "x": "CN으로 바꾼 뒤 H₃O⁺ 가수분해하면 COOH가 된다."}]);
ORGANIC_DATA.cards.ch25_26.push(...[{"n": "당 사슬 늘리고 줄이기 · meso 알다르산", "b": "교재만", "q": "", "flows": [{"h": "사슬 +1", "f": "D-arabinose", "r": "Kiliani–Fischer", "t": "D-glucose + D-mannose"}, {"h": "사슬 −1", "f": "D-arabinose", "r": "Wohl", "t": "D-erythrose"}], "k": "Kiliani–Fischer는 탄소 +1, Wohl은 탄소 −1.", "w": ["Kiliani–Fischer: HCN → H₂, Pd/BaSO₄ → H₃O⁺, 새 C2에서 에피머 두 개", "Wohl: NH₂OH → Ac₂O(나이트릴) → NaOEt(HCN 이탈)", "HNO₃ 산화로 meso가 되는 D-알도헥소스: allose, galactose"], "x": "25장 강의자료에서는 찾지 못한 내용."}, {"n": "아미도말론산 합성 · Edman · 단백질 구조", "b": "교재만", "q": "", "flows": [{"h": "aspartic acid", "f": "acetamidomalonate", "r": "① NaOEt, BrCH₂CO₂Et ② H₃O⁺, Δ", "t": "(R,S)-aspartic acid"}], "k": "합성 하나, 분석 하나, 구조 네 단계.", "w": ["diethyl acetamidomalonate: NaOEt, R–X → H₃O⁺, Δ → α-아미노산(라세미)", "Edman: phenyl isothiocyanate → N-말단 하나만 PTH 유도체로 떨어짐", "1차 서열 / 2차 α-나선·β-병풍 / 3차 한 사슬의 입체 / 4차 소단위체 조립"], "x": "강의자료 요약에 앞의 두 가지는 “안 함” 표시, 4단계 구조는 자료에서 찾지 못함."}]);
Object.assign(ORGANIC_DATA.draws, {"ch22_4": [{"h": "HVZ: COOH의 α자리에 Br", "f": ["<svg viewBox=\"-63 -14 128 91\" width=\"147\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"butanoic acid\"><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.2\" y1=\"15.0\" x2=\"23.2\" y2=\"35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"28.8\" y1=\"15.0\" x2=\"28.8\" y2=\"35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"42.1\" y2=\"5.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"15.0\" x2=\"-52.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"26.0\" y=\"49.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"52.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><text x=\"0.9\" y=\"73.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">butanoic acid</text></svg>"], "r": "① Br₂, PBr₃ ② H₂O", "t": ["<svg viewBox=\"-69 -44 140 121\" width=\"161\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"2-bromobutanoic acid\"><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.2\" y1=\"15.0\" x2=\"23.2\" y2=\"35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"28.8\" y1=\"15.0\" x2=\"28.8\" y2=\"35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"42.1\" y2=\"5.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"15.0\" x2=\"-52.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"0.0\" y2=\"-20.5\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><text x=\"26.0\" y=\"49.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"52.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><text x=\"0.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">Br</text><text x=\"0.9\" y=\"73.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">2-bromobutanoic acid</text></svg>"], "note": "COOH는 그대로, 바로 옆(α) 탄소에 Br 하나 (보라)."}], "ch23_4": [{"h": "알돌 첨가 → 가열하면 탈수", "f": ["<svg viewBox=\"-11 -29 100 76\" width=\"115\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"butanal × 2\"><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"52.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"53.4\" y1=\"2.4\" x2=\"72.4\" y2=\"-8.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"50.6\" y1=\"-2.4\" x2=\"69.6\" y2=\"-13.4\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"77.9\" y=\"-10.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"39.0\" y=\"43.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">butanal × 2</text></svg>"], "r": "NaOH, EtOH", "t": ["<svg viewBox=\"-63 -59 178 136\" width=\"205\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"β-hydroxy 알데하이드\"><line x1=\"0.0\" y1=\"0.0\" x2=\"-26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"15.0\" x2=\"-52.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-0.0\" y2=\"30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-1.4\" y1=\"32.4\" x2=\"17.7\" y2=\"43.4\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"1.4\" y1=\"27.6\" x2=\"20.5\" y2=\"38.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"-15.0\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"26.0\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"52.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"52.0\" y1=\"0.0\" x2=\"77.9\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"77.9\" y1=\"-15.0\" x2=\"103.9\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"26.0\" y=\"49.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><text x=\"26.0\" y=\"73.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">β-hydroxy 알데하이드</text></svg>", "Δ, −H₂O ➜", "<svg viewBox=\"-63 -29 178 106\" width=\"205\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"2-ethyl-2-hexenal\"><line x1=\"0.0\" y1=\"0.0\" x2=\"-26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"15.0\" x2=\"-52.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-0.0\" y2=\"30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-1.4\" y1=\"32.4\" x2=\"17.7\" y2=\"43.4\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"1.4\" y1=\"27.6\" x2=\"20.5\" y2=\"38.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"1.4\" y1=\"2.4\" x2=\"27.4\" y2=\"-12.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-1.4\" y1=\"-2.4\" x2=\"24.6\" y2=\"-17.4\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"52.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"52.0\" y1=\"0.0\" x2=\"77.9\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"77.9\" y1=\"-15.0\" x2=\"103.9\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"26.0\" y=\"49.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"26.0\" y=\"73.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">2-ethyl-2-hexenal</text></svg>"], "note": "한 분자의 α-탄소가 다른 분자의 CHO 탄소에 붙습니다."}], "ch23_5": [{"h": "혼합 Claisen: α-H 없는 에스터가 받개", "f": ["<svg viewBox=\"-47 -74 94 136\" width=\"108\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"cyclohexanone\"><line x1=\"0.0\" y1=\"-30.0\" x2=\"26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"0.0\" y2=\"30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"30.0\" x2=\"-26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"15.0\" x2=\"-26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"-15.0\" x2=\"0.0\" y2=\"-30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"2.8\" y1=\"-30.0\" x2=\"2.8\" y2=\"-50.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-30.0\" x2=\"-2.8\" y2=\"-50.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-55.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"0.0\" y=\"58.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">cyclohexanone</text></svg>", "+", "<svg viewBox=\"-37 -44 126 91\" width=\"145\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"ethyl formate\"><line x1=\"2.8\" y1=\"0.0\" x2=\"2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-0.0\" x2=\"-2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"19.1\" y2=\"11.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"32.9\" y1=\"11.0\" x2=\"52.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"52.0\" y1=\"0.0\" x2=\"77.9\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-19.1\" y2=\"11.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"-26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><text x=\"26.0\" y=\"43.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">ethyl formate</text></svg>"], "r": "① NaOEt ② H₃O⁺", "t": ["<svg viewBox=\"-60 -74 147 136\" width=\"169\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"2-formylcyclohexanone\"><line x1=\"0.0\" y1=\"-30.0\" x2=\"26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"0.0\" y2=\"30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"30.0\" x2=\"-26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"15.0\" x2=\"-26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"-15.0\" x2=\"0.0\" y2=\"-30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"2.8\" y1=\"-30.0\" x2=\"2.8\" y2=\"-50.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-30.0\" x2=\"-2.8\" y2=\"-50.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"52.0\" y2=\"-30.0\" stroke=\"#7c3aed\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><line x1=\"54.8\" y1=\"-30.0\" x2=\"54.8\" y2=\"-50.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"49.2\" y1=\"-30.0\" x2=\"49.2\" y2=\"-50.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-55.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"52.0\" y=\"-55.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"13.0\" y=\"58.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">2-formylcyclohexanone</text></svg>"], "note": "케톤의 α-탄소에 CHO가 붙고 OEt가 떨어집니다."}]});
Object.assign(ORGANIC_DATA.check, {"ch22_4": [{"q": "butanoic acid에 Br₂, PBr₃ 후 H₂O를 처리하면?", "a": "2-bromobutanoic acid", "x": ["4-bromobutanoic acid", "butanoyl bromide가 그대로 남음"], "why": "HVZ 반응은 α자리(COOH 바로 옆 C2)에 Br을 답니다.<br>PBr₃가 만든 COBr는 마지막 H₂O에서 다시 COOH가 됩니다."}, {"q": "HVZ에서 Br₂와 반응하는 중간체는?", "a": "산 브로민화물의 엔올", "x": ["카복실레이트 음이온", "탄소 양이온"], "why": "카복실산 자체는 엔올이 잘 안 됩니다.<br>PBr₃로 COBr가 되면 엔올화가 쉬워지고, 그 C=C가 Br₂를 공격합니다."}, {"q": "HVZ 생성물에 NH₃(과량)를 처리하면?", "a": "α-아미노산", "x": ["β-아미노산", "아민만 남고 COOH가 없어짐"], "why": "α-Br을 NH₃가 SN2로 바꿔 NH₂가 됩니다.<br>26장의 아미노산 합성이 바로 이 순서입니다."}], "ch22_5": [{"q": "2-methylcyclohexanone의 두 엔올 중 더 안정한 것은?", "a": "C=C에 CH₃가 붙은 쪽 (치환이 더 많음)", "x": ["CH₃에서 먼 쪽 C=C", "둘이 같다"], "why": "이중결합은 치환기가 많을수록 안정합니다.<br>C1=C2(CH₃) 엔올이 4치환이라 더 안정합니다."}, {"q": "케토형과 엔올형의 관계는?", "a": "H와 이중결합 위치가 다른 구조 이성질체", "x": ["공명 구조", "거울상 이성질체"], "why": "공명은 원자는 그대로이고 전자만 다릅니다.<br>호변이성질체는 H가 실제로 옮겨갑니다."}, {"q": "엔올 비율이 가장 큰 것은?", "a": "2,4-pentanedione", "x": ["acetone", "cyclohexanone"], "why": "두 C=O를 가진 화합물의 엔올은 C=C–C=O 짝지음과 분자 내 수소결합으로 안정합니다.<br>단순 케톤은 거의 전부 케토형입니다."}], "ch23_4": [{"q": "butanal 2분자의 알돌 첨가 생성물은?", "a": "2-ethyl-3-hydroxyhexanal", "x": ["4-hydroxyoctanal", "butanoic acid"], "why": "한 분자의 C2가 α-탄소, 다른 분자의 CHO 탄소(C1)를 공격합니다.<br>새 결합의 β자리에 OH, α자리에 에틸이 남습니다."}, {"q": "알돌 생성물을 가열하면?", "a": "α,β-불포화 카보닐 (탈수)", "x": ["원래보다 긴 알케인", "에스터"], "why": "α-H와 β-OH가 물로 빠집니다.<br>C=C가 C=O와 짝지어져 안정합니다."}, {"q": "자기 알돌을 하지 못하는 것은?", "a": "benzaldehyde", "x": ["acetaldehyde", "butanal"], "why": "α-H가 없으면 에놀레이트를 만들 수 없습니다.<br>benzaldehyde는 받개로만 작용합니다."}], "ch23_5": [{"q": "혼합 Claisen이 깔끔하게 되는 받개 에스터는?", "a": "ethyl formate (α-H 없음)", "x": ["ethyl acetate", "ethyl propanoate"], "why": "α-H가 없으면 스스로 에놀레이트가 되지 못해 받개 역할만 합니다.<br>α-H가 있는 에스터 둘을 섞으면 생성물이 여러 개가 됩니다."}, {"q": "cyclohexanone + ethyl formate, ① NaOEt ② H₃O⁺의 생성물은?", "a": "2-formylcyclohexanone", "x": ["ethyl cyclohexanecarboxylate", "cyclohexylmethanol"], "why": "케톤의 α-탄소가 formate의 C=O를 공격하고 OEt가 떨어집니다.<br>결과는 α자리에 CHO가 붙은 1,3-다이카보닐입니다."}, {"q": "Claisen 축합에서 떨어져 나가는 것은?", "a": "⁻OEt", "x": ["H₂O", "CO₂"], "why": "받개가 에스터라 사면체 중간체에서 –OR이 이탈합니다.<br>알돌은 OH⁻(탈수 때)가 나가는 것과 구분하세요."}], "ch21_24_4": [{"q": "가장 강한 염기는?", "a": "cyclohexylamine", "x": ["aniline", "pyrrole"], "why": "알킬아민은 N 전자쌍이 퍼지지 않고, 알킬기가 전자를 밀어 줍니다.<br>aniline은 벤젠으로, pyrrole은 방향족 고리에 전자쌍이 쓰입니다."}, {"q": "aniline보다 약한 염기는?", "a": "p-nitroaniline", "x": ["p-methylaniline", "cyclohexylamine"], "why": "NO₂는 전자를 강하게 당겨 N 전자쌍을 더 빼 갑니다.<br>CH₃는 반대로 염기도를 높입니다."}, {"q": "pyrrole이 거의 염기가 아닌 이유는?", "a": "N의 전자쌍이 방향족 6π에 포함되어서", "x": ["N에 전자쌍이 원래 없어서", "고리가 5원환이라 휘어서"], "why": "H⁺를 받으면 방향족성이 깨집니다.<br>pyridine의 전자쌍은 6π에 안 들어가 남아 있습니다."}], "ch21_24_5": [{"q": "벤젠에서 aniline을 만드는 순서는?", "a": "HNO₃/H₂SO₄ 후 환원", "x": ["NH₃와 직접 가열", "NaN₃ 후 LiAlH₄"], "why": "벤젠 고리에는 SN2가 안 됩니다.<br>나이트로화(친전자 치환)로 N을 넣고 Fe/HCl 또는 H₂/Pd로 환원합니다."}, {"q": "ArN₂⁺를 ArH로 바꾸는 시약은?", "a": "H₃PO₂", "x": ["CuCN", "Cu₂O, H₂O"], "why": "H₃PO₂는 다이아조늄 자리를 H로 바꿉니다.<br>NH₂로 위치를 조절한 뒤 지울 때 씁니다 (3,5-dibromotoluene)."}, {"q": "benzenediazonium과 phenol의 반응은?", "a": "para 자리에서 아조 짝지음", "x": ["O에 페닐이 붙은 에터", "N₂가 빠지고 벤젠"], "why": "다이아조늄은 약한 친전자체라 활성 고리의 para를 공격합니다.<br>N=N이 남은 색 있는 아조 화합물이 됩니다."}], "ch25_26_8": [{"q": "Kiliani–Fischer 합성의 결과는?", "a": "탄소 1개 늘고 C2 에피머 두 개", "x": ["탄소 1개 줄어듦", "알다르산"], "why": "HCN이 CHO에 붙어 탄소가 하나 늘어납니다.<br>새 키랄 중심이 두 방향으로 생깁니다."}, {"q": "D-arabinose를 Wohl 분해하면?", "a": "D-erythrose", "x": ["D-glucose", "D-ribose"], "why": "Wohl은 C1을 떼어 탄소 5개 → 4개.<br>남은 배치로 D-erythrose입니다."}, {"q": "HNO₃ 산화로 meso 알다르산을 주는 D-알도헥소스는?", "a": "allose와 galactose", "x": ["glucose와 mannose", "idose와 gulose"], "why": "양 끝이 COOH가 되었을 때 분자 안에 대칭면이 있어야 합니다.<br>allose와 galactose의 OH 배열이 위아래 대칭입니다."}], "ch25_26_9": [{"q": "Edman 분해 시약은?", "a": "phenyl isothiocyanate", "x": ["DCC", "ninhydrin"], "why": "PITC가 N-말단 NH₂에 붙습니다.<br>약산에서 그 아미노산 하나만 PTH 유도체로 떨어져 서열을 읽습니다."}, {"q": "acetamidomalonate에서 aspartic acid를 만들 때 R–X는?", "a": "BrCH₂CO₂Et", "x": ["CH₃I", "PhCH₂Br"], "why": "aspartic acid의 곁사슬은 –CH₂COOH입니다.<br>에스터 형태로 붙인 뒤 H₃O⁺, 가열로 COOH가 됩니다."}, {"q": "α-나선과 β-병풍은 몇 차 구조?", "a": "2차", "x": ["1차", "4차"], "why": "주사슬의 C=O와 N–H 사이 수소결합으로 생기는 국소 모양입니다.<br>1차는 서열, 3차는 한 사슬 전체 입체, 4차는 여러 사슬 조립."}]});
Object.assign(ORGANIC_DATA.confuse, {"ch22_4": [["HVZ와 케톤의 α-브로민화는 뭐가 다른가요?", "케톤은 Br₂만으로(산 촉매) 되지만, 카복실산은 엔올이 잘 안 돼 PBr₃로 COBr를 먼저 만듭니다."]], "ch22_5": [["엔올과 에놀레이트는?", "엔올은 중성 C=C–OH, 에놀레이트는 음이온 C=C–O⁻."]], "ch23_4": [["알돌 “첨가”와 “축합”은?", "첨가는 β-하이드록시 카보닐까지, 축합은 물이 빠진 α,β-불포화 카보닐까지."]], "ch23_5": [["Michael 주개와 받개는?", "주개: β-다이케톤, β-케토 에스터, 말론산 에스터, β-케토 나이트릴, 나이트로 화합물, 엔아민. 받개: α,β-불포화 알데하이드·케톤·에스터·나이트릴·아마이드·나이트로 화합물."]], "ch21_24_4": [["pKa는 무엇의 pKa인가요?", "짝산(R–NH₃⁺)의 pKa. 클수록 강한 염기입니다."]], "ch21_24_5": [["Sandmeyer의 범위는?", "좁게는 CuCl·CuBr·CuCN. NaI, H₃PO₂, 짝지음은 같은 다이아조늄의 다른 활용입니다."]], "ch25_26_8": [["에피머가 뭔가요?", "키랄 중심 한 곳만 배치가 다른 입체이성질체."]], "ch25_26_9": [["Edman은 C-말단부터 읽나요?", "아니요, N-말단부터 하나씩."]]});
Object.assign(ORGANIC_DATA.cardPractice, {"ch22_1": ["22-03"], "ch22_4": ["22-05"], "ch22_5": ["22-02"], "ch23_3": ["23-03", "23-04"], "ch23_4": ["23-01", "23-02"], "ch23_5": ["23-08"], "ch23_2": ["23-11", "23-13", "23-14"], "ch21_24_2": ["24-09", "24-14"], "ch21_24_4": ["24-01", "24-20"], "ch21_24_3": ["24-10"], "ch21_24_5": ["24-15", "24-16", "24-17", "24-18", "24-19"], "ch25_26_4": ["25-03", "25-04"], "ch25_26_8": ["25-05", "25-06"], "ch25_26_6": ["26-03", "26-05"], "ch25_26_9": ["26-04", "26-06", "26-08"]});
ORGANIC_DATA.examTag = {"ch22_0": ["g", "2023·2025 1번"], "ch22_1": ["g", "2023-6(1)·(2)"], "ch22_2": ["g", "2023-6(5)·2025-6·30"], "ch22_3": ["g", "2025-7"], "ch23_0": ["g", "2023-6(3)·2025-32"], "ch23_1": ["g", "2025-9"], "ch23_2": ["g", "2023-6(4)"], "ch23_3": ["g", "2025-13 (복원 추정)"], "ch21_24_0": ["g", "2023-6(6)·2025-15"], "ch21_24_1": ["g", "2023-6(9)·2025-16"], "ch21_24_2": ["g", "2023-6(7)·2025-20"], "ch21_24_3": ["s", "Sandmeyer 2024 · Hofmann은 예상"], "ch30_0": ["g", "2023-6(8)·2025-19"], "ch30_1": ["s", "2024 타교수"], "ch30_2": ["s", "2024 타교수"], "ch30_3": ["n", ""], "ch25_26_0": ["g", "2023-3"], "ch25_26_1": ["g", "2023-4"], "ch25_26_2": ["s", "2024 타교수"], "ch25_26_3": ["n", ""], "ch25_26_4": ["n", ""], "ch25_26_5": ["n", ""], "ch25_26_6": ["n", ""], "ch25_26_7": ["n", ""], "ch22_4": ["n", ""], "ch22_5": ["n", ""], "ch23_4": ["n", ""], "ch23_5": ["n", ""], "ch21_24_4": ["n", ""], "ch21_24_5": ["s", "2024-5(5)"], "ch25_26_8": ["n", ""], "ch25_26_9": ["n", ""]};

// 2026-12-04 용어·생김새
ORGANIC_DATA.terms = [{"k": "term_a", "title": "① 작용기 생김새: C=O가 있는 것들", "intro": "C=O(<b>카보닐</b>) 옆에 <b>무엇이 붙었는지</b>만 보면 이름이 정해집니다. R은 “탄소 사슬 아무거나”라는 뜻입니다.", "items": [{"n": "카보닐 (carbonyl)", "s": "<svg viewBox=\"-37 -44 74 73\" width=\"85\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><line x1=\"2.8\" y1=\"0.0\" x2=\"2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-0.0\" x2=\"-2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-19.1\" y2=\"11.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"19.1\" y2=\"11.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"-26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">?</text><text x=\"26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">?</text></svg>", "m": "C=O 덩어리 자체. 아래 것들의 공통 부품.", "see": "탄소와 산소의 이중결합. C는 δ+, O는 δ−.", "trap": "화합물 종류 이름이 아니라 부품 이름입니다."}, {"n": "알데하이드 (aldehyde, -al)", "s": "<svg viewBox=\"-37 -44 74 73\" width=\"85\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><line x1=\"2.8\" y1=\"0.0\" x2=\"2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-0.0\" x2=\"-2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-19.1\" y2=\"11.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"19.1\" y2=\"11.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"-26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text><text x=\"26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text></svg>", "m": "C=O 옆 한쪽이 <b>H</b>.", "see": "–CHO 로 줄여 씀. 사슬 <b>끝</b>에만 있음.", "trap": "–CHO(알데하이드)와 –COH, –OH(알코올)를 구분."}, {"n": "케톤 (ketone, -one)", "s": "<svg viewBox=\"-37 -44 76 73\" width=\"87\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><line x1=\"2.8\" y1=\"0.0\" x2=\"2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-0.0\" x2=\"-2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-19.1\" y2=\"11.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"16.1\" y2=\"9.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"-26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text><text x=\"26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R′</text></svg>", "m": "C=O 양쪽이 <b>모두 탄소</b>.", "see": "사슬 <b>중간</b>에 C=O. 예: acetone.", "trap": "H가 직접 붙으면 케톤이 아니라 알데하이드."}, {"n": "카복실산 (-oic acid)", "s": "<svg viewBox=\"-37 -44 76 73\" width=\"87\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><line x1=\"2.8\" y1=\"0.0\" x2=\"2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-0.0\" x2=\"-2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-19.1\" y2=\"11.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"16.1\" y2=\"9.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"-26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text><text x=\"26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text></svg>", "m": "C=O 옆에 <b>OH</b>.", "see": "–COOH 또는 –CO₂H. 산성.", "trap": "C=O와 OH가 <b>같은 탄소</b>에 있어야 합니다."}, {"n": "에스터 (ester, -oate)", "s": "<svg viewBox=\"-37 -44 82 73\" width=\"95\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><line x1=\"2.8\" y1=\"0.0\" x2=\"2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-0.0\" x2=\"-2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-19.1\" y2=\"11.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"16.1\" y2=\"9.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"-26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text><text x=\"20.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">OR′</text></svg>", "m": "C=O 옆에 <b>O–탄소</b>.", "see": "–COOR, –CO₂R. 예: ethyl acetate.", "trap": "에터(R–O–R)는 C=O가 없습니다."}, {"n": "산 염화물 (acid chloride)", "s": "<svg viewBox=\"-37 -44 76 73\" width=\"87\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><line x1=\"2.8\" y1=\"0.0\" x2=\"2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-0.0\" x2=\"-2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-19.1\" y2=\"11.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"16.1\" y2=\"9.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"-26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text><text x=\"26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">Cl</text></svg>", "m": "C=O 옆에 <b>Cl</b>.", "see": "–COCl. 반응성이 가장 큼.", "trap": ""}, {"n": "산 무수물 (anhydride)", "s": "<svg viewBox=\"-63 -59 126 73\" width=\"145\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><line x1=\"-6.9\" y1=\"-4.0\" x2=\"-26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-23.2\" y1=\"-15.0\" x2=\"-23.2\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-28.8\" y1=\"-15.0\" x2=\"-28.8\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"-15.0\" x2=\"-45.0\" y2=\"-4.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"6.9\" y1=\"-4.0\" x2=\"26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"28.8\" y1=\"-15.0\" x2=\"28.8\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.2\" y1=\"-15.0\" x2=\"23.2\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"45.0\" y2=\"-4.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"-26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"-52.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text><text x=\"26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"52.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text></svg>", "m": "C=O 두 개가 <b>O 하나</b>로 연결.", "see": "(RCO)₂O. 예: Ac₂O.", "trap": ""}, {"n": "아마이드 (amide)", "s": "<svg viewBox=\"-37 -44 82 73\" width=\"95\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><line x1=\"2.8\" y1=\"0.0\" x2=\"2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-0.0\" x2=\"-2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-19.1\" y2=\"11.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"16.1\" y2=\"9.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"-26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text><text x=\"20.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">NH<tspan font-size=\"9\" dy=\"3\">₂</tspan><tspan dy=\"-3\">&#8203;</tspan></text></svg>", "m": "C=O 옆에 <b>N</b>.", "see": "–CONH₂, –CONHR, –CONR₂.", "trap": "아민은 C=O가 없는 N. 아마이드 N은 염기가 거의 아님."}, {"n": "나이트릴 (nitrile)", "s": "<svg viewBox=\"-41 -14 82 28\" width=\"94\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><line x1=\"0.0\" y1=\"0.0\" x2=\"-22.0\" y2=\"-0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"22.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"22.0\" y2=\"4.0\" stroke=\"#1e2433\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"-4.0\" x2=\"22.0\" y2=\"-4.0\" stroke=\"#1e2433\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><text x=\"-30.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text><text x=\"30.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">N</text></svg>", "m": "C≡N 삼중결합.", "see": "–CN. C=O는 없지만 카복실산 가족 (가수분해하면 COOH).", "trap": ""}]}, {"k": "term_b", "title": "② C=O가 없는 기본 작용기", "intro": "산소·질소가 있어도 <b>C=O가 없으면</b> 아래 부류입니다.", "items": [{"n": "알코올 (alcohol, -ol)", "s": "<svg viewBox=\"-41 -44 82 88\" width=\"94\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><line x1=\"0.0\" y1=\"0.0\" x2=\"0.0\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"0.0\" y2=\"20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-22.0\" y2=\"-0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"22.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><text x=\"0.0\" y=\"34.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><text x=\"-30.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text><text x=\"30.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text></svg>", "m": "sp³ 탄소에 OH.", "see": "–OH.", "trap": "옆에 C=O가 붙으면 카복실산이 됩니다."}, {"n": "페놀 (phenol)", "s": "<svg viewBox=\"-37 -74 74 118\" width=\"85\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><line x1=\"0.0\" y1=\"-30.0\" x2=\"26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"1.0\" y1=\"-23.7\" x2=\"20.0\" y2=\"-12.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"0.0\" y2=\"30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"12.7\" x2=\"1.0\" y2=\"23.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"30.0\" x2=\"-26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"15.0\" x2=\"-26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-21.0\" y1=\"11.0\" x2=\"-21.0\" y2=\"-11.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"-15.0\" x2=\"0.0\" y2=\"-30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"-30.0\" x2=\"0.0\" y2=\"-50.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-55.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text></svg>", "m": "<b>벤젠 고리에 직접</b> OH.", "see": "알코올보다 산성이 셈 (음이온이 고리에 퍼짐).", "trap": ""}, {"n": "에터 (ether)", "s": "<svg viewBox=\"-37 -14 76 43\" width=\"87\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><line x1=\"-6.9\" y1=\"4.0\" x2=\"-19.1\" y2=\"11.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"6.9\" y1=\"4.0\" x2=\"16.1\" y2=\"9.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"-26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text><text x=\"26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R′</text></svg>", "m": "O 양쪽이 탄소.", "see": "R–O–R′. C=O 없음.", "trap": "에스터와 이름이 비슷하지만 다릅니다."}, {"n": "아민 (amine)", "s": "<svg viewBox=\"-37 -14 76 43\" width=\"87\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><line x1=\"-9.9\" y1=\"5.7\" x2=\"-19.1\" y2=\"11.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"9.9\" y1=\"5.7\" x2=\"16.1\" y2=\"9.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">NH</text><text x=\"-26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text><text x=\"26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R′</text></svg>", "m": "N에 탄소가 붙음.", "see": "RNH₂(1차), R₂NH(2차), R₃N(3차). 염기이자 친핵체.", "trap": "1차·2차·3차는 <b>N에 붙은 탄소 수</b>."}, {"n": "알켄 (alkene, -ene)", "s": "<svg viewBox=\"-37 -40 104 69\" width=\"120\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><line x1=\"0.0\" y1=\"2.8\" x2=\"30.0\" y2=\"2.8\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"-2.8\" x2=\"30.0\" y2=\"-2.8\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-19.1\" y2=\"11.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"30.0\" y1=\"0.0\" x2=\"49.1\" y2=\"-11.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-10.2\" y2=\"-17.8\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"-26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text><text x=\"56.0\" y=\"-10.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text><text x=\"-15.0\" y=\"-21.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text></svg>", "m": "C=C 이중결합.", "see": "전자가 많아 친전자체를 공격.", "trap": ""}]}, {"k": "term_c", "title": "③ α-탄소 · 에놀 · 에놀레이트 (22·23장 핵심)", "intro": "기준은 항상 <b>C=O</b>입니다. C=O 바로 옆 탄소가 α, 그 다음이 β. C=O의 탄소 자체는 α가 아닙니다.", "items": [{"n": "α-탄소 · α-수소", "s": "<svg viewBox=\"-37 -44 126 121\" width=\"145\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"초록 = α탄소, 그 다음이 β\"><circle cx=\"26.0\" cy=\"15.0\" r=\"11.5\" fill=\"#bbf7d0\"/><line x1=\"2.8\" y1=\"0.0\" x2=\"2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-0.0\" x2=\"-2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-19.1\" y2=\"11.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"52.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"52.0\" y1=\"0.0\" x2=\"77.9\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"26.0\" y2=\"35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"-26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text><text x=\"26.0\" y=\"49.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text><text x=\"26.0\" y=\"73.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#647087\">초록 = α탄소, 그 다음이 β</text></svg>", "m": "C=O <b>바로 옆</b> 탄소와 거기 붙은 H.", "see": "α-H는 비교적 산성 (pKa 약 19~20, 케톤).", "trap": "알데하이드의 CHO 수소는 α-H가 <b>아닙니다</b>."}, {"n": "엔올 (enol)", "s": "<svg viewBox=\"-11 -59 74 73\" width=\"85\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><line x1=\"1.4\" y1=\"2.4\" x2=\"27.4\" y2=\"-12.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-1.4\" y1=\"-2.4\" x2=\"24.6\" y2=\"-17.4\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"26.0\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"45.0\" y2=\"-4.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><text x=\"52.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text></svg>", "m": "<b>en</b>(C=C) + <b>ol</b>(OH).", "see": "C=C 탄소에 OH가 직접 붙음. 중성.", "trap": "케토형과는 H 위치가 다른 이성질체(호변이성질체)."}, {"n": "에놀레이트 (enolate) — O⁻ 모양", "s": "<svg viewBox=\"-11 -59 74 73\" width=\"85\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><line x1=\"1.4\" y1=\"2.4\" x2=\"27.4\" y2=\"-12.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-1.4\" y1=\"-2.4\" x2=\"24.6\" y2=\"-17.4\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"26.0\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"45.0\" y2=\"-4.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O⁻</text><text x=\"52.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text></svg>", "m": "α-H를 <b>염기가 떼어간 음이온</b>.", "see": "C=C–O⁻. 음전하가 있음.", "trap": "엔올(중성, OH)과 한 글자 차이지만 훨씬 센 친핵체."}, {"n": "에놀레이트 — C⁻ 모양 (같은 것)", "s": "<svg viewBox=\"-13 -59 76 73\" width=\"87\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><line x1=\"9.9\" y1=\"-5.7\" x2=\"26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"28.8\" y1=\"-15.0\" x2=\"28.8\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.2\" y1=\"-15.0\" x2=\"23.2\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"45.0\" y2=\"-4.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">C⁻</text><text x=\"26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"52.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text></svg>", "m": "위 그림의 <b>공명 구조</b>. 두 개가 따로 있는 게 아닙니다.", "see": "반응은 보통 <b>α-탄소</b>에서 일어남.", "trap": ""}, {"n": "1,3-다이카보닐", "s": "<svg viewBox=\"-63 -59 126 73\" width=\"145\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><circle cx=\"0.0\" cy=\"0.0\" r=\"11.5\" fill=\"#bbf7d0\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-23.2\" y1=\"-15.0\" x2=\"-23.2\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-28.8\" y1=\"-15.0\" x2=\"-28.8\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"-15.0\" x2=\"-45.0\" y2=\"-4.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"28.8\" y1=\"-15.0\" x2=\"28.8\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"23.2\" y1=\"-15.0\" x2=\"23.2\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"45.0\" y2=\"-4.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"-26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"-52.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text><text x=\"26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"52.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text></svg>", "m": "C=O 두 개 사이에 탄소 하나.", "see": "가운데(초록) H는 pKa 약 9~13으로 더 산성.", "trap": ""}, {"n": "α,β-불포화 카보닐 (enone)", "s": "<svg viewBox=\"-37 -44 126 73\" width=\"145\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><line x1=\"2.8\" y1=\"0.0\" x2=\"2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-0.0\" x2=\"-2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-19.1\" y2=\"11.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"27.4\" y1=\"17.4\" x2=\"53.4\" y2=\"2.4\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"24.6\" y1=\"12.6\" x2=\"50.6\" y2=\"-2.4\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"52.0\" y1=\"0.0\" x2=\"77.9\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"-26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text></svg>", "m": "C=O 바로 옆에 C=C (α와 β 사이).", "see": "알돌 탈수 생성물. Michael 받개.", "trap": "엔올과 다름: 여기는 OH가 없고 C=O가 살아 있음."}, {"n": "β-하이드록시 카보닐 (알돌)", "s": "<svg viewBox=\"-37 -44 126 73\" width=\"145\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><line x1=\"2.8\" y1=\"0.0\" x2=\"2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-0.0\" x2=\"-2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-19.1\" y2=\"11.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"52.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"52.0\" y1=\"0.0\" x2=\"52.0\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"52.0\" y1=\"0.0\" x2=\"77.9\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"-26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text><text x=\"52.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text></svg>", "m": "β-탄소에 OH.", "see": "<b>ald</b>ehyde + alcoh<b>ol</b> = aldol.", "trap": ""}]}, {"k": "term_d", "title": "④ C=O에 뭔가 붙어서 생기는 것 · 반응 역할어", "intro": "이민·엔아민·아세탈은 C=O의 O가 다른 것으로 바뀐 모양입니다.", "items": [{"n": "이민 (imine)", "s": "<svg viewBox=\"-37 -59 76 88\" width=\"87\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><line x1=\"2.8\" y1=\"0.0\" x2=\"2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-0.0\" x2=\"-2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"6.9\" y1=\"-34.0\" x2=\"16.1\" y2=\"-39.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-19.1\" y2=\"11.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"19.1\" y2=\"11.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">N</text><text x=\"26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R′</text><text x=\"-26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text><text x=\"26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text></svg>", "m": "C=O 대신 <b>C=N</b>.", "see": "<b>1차</b> 아민 + 알데하이드/케톤.", "trap": ""}, {"n": "엔아민 (enamine)", "s": "<svg viewBox=\"-11 -59 74 73\" width=\"85\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><line x1=\"1.4\" y1=\"2.4\" x2=\"27.4\" y2=\"-12.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-1.4\" y1=\"-2.4\" x2=\"24.6\" y2=\"-17.4\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"26.0\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"45.0\" y2=\"-4.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">NR′<tspan font-size=\"9\" dy=\"3\">₂</tspan><tspan dy=\"-3\">&#8203;</tspan></text><text x=\"52.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text></svg>", "m": "<b>en</b>(C=C) + <b>amine</b>(N).", "see": "<b>2차</b> 아민 + 케톤. C=C 옆에 N.", "trap": "이민은 C=N, 엔아민은 C=C–N."}, {"n": "헤미아세탈", "s": "<svg viewBox=\"-41 -44 82 88\" width=\"94\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><line x1=\"0.0\" y1=\"0.0\" x2=\"0.0\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"0.0\" y2=\"20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-22.0\" y2=\"-0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"22.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><text x=\"0.0\" y=\"34.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OR′</text><text x=\"-30.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text><text x=\"30.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text></svg>", "m": "한 탄소에 <b>OH 하나 + OR 하나</b>.", "see": "알코올 1분자가 붙은 중간 단계. 당의 고리가 이것.", "trap": ""}, {"n": "아세탈", "s": "<svg viewBox=\"-41 -44 82 88\" width=\"94\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><line x1=\"0.0\" y1=\"0.0\" x2=\"0.0\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"0.0\" y2=\"20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-22.0\" y2=\"-0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"22.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OR′</text><text x=\"0.0\" y=\"34.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OR′</text><text x=\"-30.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text><text x=\"30.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text></svg>", "m": "한 탄소에 <b>OR 두 개</b>.", "see": "알코올 2분자 + 산. C=O 보호기.", "trap": "에스터는 C=O가 있고, 아세탈은 없습니다."}, {"n": "친핵체 (nucleophile)", "s": "", "m": "전자를 <b>주는</b> 쪽. “핵(+)을 좋아함”.", "see": "음전하나 비공유전자쌍, C=C. 예: 에놀레이트, CN⁻, NH₃.", "trap": "굽은 화살표는 항상 여기서 출발."}, {"n": "친전자체 (electrophile)", "s": "", "m": "전자를 <b>받는</b> 쪽.", "see": "δ+ 탄소. 예: C=O의 C, 알킬 할라이드의 C, Br₂.", "trap": ""}, {"n": "이탈기 (leaving group)", "s": "", "m": "전자쌍을 들고 <b>떨어져 나가는</b> 부분.", "see": "Cl⁻, Br⁻, ⁻OR, H₂O 등.", "trap": "H⁻와 R⁻는 거의 못 나감 → 알데하이드·케톤은 첨가에서 멈춤."}, {"n": "친핵성 첨가 / 아실 치환 / α-치환", "s": "", "m": "C=O 반응 3대 유형.", "see": "첨가: C=O의 C에 붙고 끝(알데하이드·케톤). 아실 치환: 붙은 뒤 이탈기가 나감(에스터 등). α-치환: 옆 탄소의 H가 바뀜.", "trap": ""}]}];
Object.assign(ORGANIC_DATA.check, {"term_a": [{"q": "이 구조의 이름은?<div class=\"q-svg\"><svg viewBox=\"-37 -44 76 73\" width=\"87\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><line x1=\"2.8\" y1=\"0.0\" x2=\"2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-0.0\" x2=\"-2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-19.1\" y2=\"11.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"16.1\" y2=\"9.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"-26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text><text x=\"26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R′</text></svg></div>", "a": "케톤", "x": ["알데하이드", "에스터", "에터"], "why": "① C=O를 먼저 찾습니다. 있습니다.<br>② 양옆을 봅니다. 왼쪽 탄소(R), 오른쪽 탄소(R′). <b>둘 다 탄소</b> → 케톤.<br>✗ 알데하이드는 한쪽이 H. ✗ 에스터는 한쪽이 O–R. ✗ 에터는 C=O가 없습니다."}, {"q": "이 구조의 이름은?<div class=\"q-svg\"><svg viewBox=\"-37 -44 74 73\" width=\"85\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><line x1=\"2.8\" y1=\"0.0\" x2=\"2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-0.0\" x2=\"-2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-19.1\" y2=\"11.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"19.1\" y2=\"11.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"-26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text><text x=\"26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text></svg></div>", "a": "알데하이드", "x": ["케톤", "알코올", "카복실산"], "why": "C=O 옆 한쪽이 <b>H</b>이면 알데하이드(–CHO).<br>H가 있으니 사슬의 끝에만 올 수 있습니다.<br>✗ 알코올은 C=O 없이 OH만. ✗ 카복실산은 H 자리에 OH."}, {"q": "이 구조의 이름은?<div class=\"q-svg\"><svg viewBox=\"-37 -44 82 73\" width=\"95\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><line x1=\"2.8\" y1=\"0.0\" x2=\"2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-0.0\" x2=\"-2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-19.1\" y2=\"11.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"16.1\" y2=\"9.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"-26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text><text x=\"20.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">OR′</text></svg></div>", "a": "에스터", "x": ["에터", "케톤", "카복실산"], "why": "C=O 옆에 <b>O–R′</b> → 에스터.<br>✗ 에터(R–O–R)는 C=O가 없습니다.<br>✗ 카복실산은 O 뒤가 R′가 아니라 <b>H</b>입니다."}, {"q": "이 구조의 이름은?<div class=\"q-svg\"><svg viewBox=\"-37 -44 82 73\" width=\"95\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><line x1=\"2.8\" y1=\"0.0\" x2=\"2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-0.0\" x2=\"-2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-19.1\" y2=\"11.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"16.1\" y2=\"9.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"-26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text><text x=\"20.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"start\" fill=\"#1e2433\">NH<tspan font-size=\"9\" dy=\"3\">₂</tspan><tspan dy=\"-3\">&#8203;</tspan></text></svg></div>", "a": "아마이드", "x": ["아민", "이민", "나이트릴"], "why": "C=O 옆에 <b>N</b> → 아마이드.<br>✗ 아민은 C=O가 없는 N. ✗ 이민은 C=N. ✗ 나이트릴은 C≡N.<br>N의 전자쌍이 C=O 쪽으로 퍼져 있어 염기성이 거의 없습니다."}, {"q": "CH₃CH₂CHO는 무엇인가?", "a": "알데하이드", "x": ["케톤", "알코올", "에터"], "why": "줄임식 –CHO = C(=O)H.<br>끝 탄소가 C=O이면서 H를 가지므로 알데하이드 (propanal).<br>✗ 알코올이면 –CH₂OH처럼 씁니다."}, {"q": "CH₃COCH₃는 무엇인가?", "a": "케톤", "x": ["알데하이드", "에스터", "에터"], "why": "가운데 –CO– 는 C=O.<br>양쪽이 CH₃(탄소) → 케톤 (acetone).<br>✗ 에터라면 CH₃–O–CH₃로 O가 사슬을 잇는 모양입니다. –CO–와 –O–를 구분하세요."}, {"q": "CH₃COOCH₂CH₃는 무엇인가?", "a": "에스터", "x": ["카복실산", "케톤", "산 무수물"], "why": "–COO– 뒤에 탄소가 오면 에스터 (ethyl acetate).<br>✗ –COOH처럼 H로 끝나면 카복실산.<br>✗ 산 무수물은 C=O가 두 개."}, {"q": "C=O에 Cl이 붙은 것의 이름은?", "a": "산 염화물", "x": ["알킬 염화물", "산 무수물", "아마이드"], "why": "RCOCl = 산 염화물 (acid chloride).<br>✗ 알킬 염화물은 Cl이 C=O가 아닌 sp³ 탄소에 붙습니다.<br>Cl⁻는 좋은 이탈기라 카복실산 유도체 중 반응성이 가장 큽니다."}], "term_b": [{"q": "이 구조의 이름은?<div class=\"q-svg\"><svg viewBox=\"-37 -74 74 118\" width=\"85\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><line x1=\"0.0\" y1=\"-30.0\" x2=\"26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"1.0\" y1=\"-23.7\" x2=\"20.0\" y2=\"-12.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"0.0\" y2=\"30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"12.7\" x2=\"1.0\" y2=\"23.7\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"30.0\" x2=\"-26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"15.0\" x2=\"-26.0\" y2=\"-15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-21.0\" y1=\"11.0\" x2=\"-21.0\" y2=\"-11.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-26.0\" y1=\"-15.0\" x2=\"0.0\" y2=\"-30.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"-30.0\" x2=\"0.0\" y2=\"-50.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-55.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text></svg></div>", "a": "페놀", "x": ["알코올", "에터", "케톤"], "why": "벤젠 고리에 OH가 <b>직접</b> 붙으면 페놀.<br>✗ 벤젠에서 CH₂를 하나 건너 OH가 있으면(benzyl alcohol) 알코올입니다."}, {"q": "이 구조의 이름은?<div class=\"q-svg\"><svg viewBox=\"-37 -14 76 43\" width=\"87\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><line x1=\"-6.9\" y1=\"4.0\" x2=\"-19.1\" y2=\"11.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"6.9\" y1=\"4.0\" x2=\"16.1\" y2=\"9.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"-26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text><text x=\"26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R′</text></svg></div>", "a": "에터", "x": ["에스터", "알코올", "케톤"], "why": "O 양쪽이 탄소이고 C=O가 없음 → 에터.<br>✗ 에스터는 반드시 C=O가 있습니다."}, {"q": "(CH₃)₂NH는 몇 차 아민인가?", "a": "2차", "x": ["1차", "3차", "아마이드"], "why": "N에 붙은 <b>탄소 수</b>를 셉니다. CH₃ 두 개 → 2차.<br>✗ 알코올의 1·2·3차는 “OH 탄소”가 기준이라 세는 방법이 다릅니다.<br>2차 아민은 케톤과 만나면 엔아민이 됩니다."}, {"q": "다음 중 C=O가 <b>없는</b> 것은?", "a": "에터", "x": ["에스터", "아마이드", "케톤"], "why": "에터는 R–O–R′.<br>에스터(–COO–), 아마이드(–CON), 케톤(–CO–)은 모두 C=O를 가집니다."}, {"q": "R–CH₂–OH는 무엇인가?", "a": "알코올", "x": ["알데하이드", "카복실산", "페놀"], "why": "sp³ 탄소(CH₂)에 OH → 1차 알코올.<br>산화하면 알데하이드(CHO), 더 산화하면 카복실산(COOH)이 됩니다."}], "term_c": [{"q": "초록색으로 표시한 탄소의 이름은?<div class=\"q-svg\"><svg viewBox=\"-37 -44 126 103\" width=\"145\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><circle cx=\"26.0\" cy=\"15.0\" r=\"11.5\" fill=\"#bbf7d0\"/><line x1=\"2.8\" y1=\"0.0\" x2=\"2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-0.0\" x2=\"-2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-19.1\" y2=\"11.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"52.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"52.0\" y1=\"0.0\" x2=\"77.9\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"26.0\" y2=\"35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"-26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text><text x=\"26.0\" y=\"49.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text></svg></div>", "a": "α-탄소", "x": ["β-탄소", "카보닐 탄소", "γ-탄소"], "why": "① C=O를 찾습니다. ② 그 탄소 <b>바로 옆</b>이 α.<br>✗ 카보닐 탄소는 O가 이중결합으로 붙은 바로 그 탄소입니다.<br>여기 붙은 H가 α-H이고, 염기가 떼어갈 수 있습니다."}, {"q": "이 구조의 이름은?<div class=\"q-svg\"><svg viewBox=\"-11 -59 74 73\" width=\"85\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><line x1=\"1.4\" y1=\"2.4\" x2=\"27.4\" y2=\"-12.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-1.4\" y1=\"-2.4\" x2=\"24.6\" y2=\"-17.4\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"26.0\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"45.0\" y2=\"-4.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text><text x=\"52.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text></svg></div>", "a": "엔올", "x": ["에놀레이트", "알코올", "α,β-불포화 케톤"], "why": "C=C에 <b>OH</b>가 직접 붙음 → en + ol = 엔올.<br>✗ 에놀레이트는 H가 없고 O⁻.<br>✗ α,β-불포화 케톤은 C=O가 있어야 합니다."}, {"q": "이 구조의 이름은?<div class=\"q-svg\"><svg viewBox=\"-11 -59 74 73\" width=\"85\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><line x1=\"1.4\" y1=\"2.4\" x2=\"27.4\" y2=\"-12.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-1.4\" y1=\"-2.4\" x2=\"24.6\" y2=\"-17.4\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"26.0\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"45.0\" y2=\"-4.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O⁻</text><text x=\"52.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text></svg></div>", "a": "에놀레이트", "x": ["엔올", "카복실레이트", "알콕사이드"], "why": "C=C–<b>O⁻</b> → 에놀레이트 음이온.<br>✗ 엔올은 중성(OH). ✗ 카복실레이트는 O=C–O⁻. ✗ 알콕사이드는 옆에 C=C 없는 R–O⁻.<br>전하가 O와 α-C에 퍼져 있어 안정합니다."}, {"q": "에놀레이트는 어떻게 만들어지나?", "a": "염기가 α-H를 떼어냄", "x": ["염기가 C=O의 C에 붙음", "산이 O에 H⁺를 줌", "환원제가 H⁻를 줌"], "why": "α-H를 떼면 남은 전자쌍이 C=O로 넘어가 공명합니다.<br>✗ C=O의 C에 붙는 것은 친핵성 첨가.<br>대표 염기: LDA(거의 전부 에놀레이트로), NaOEt(일부만, 평형)."}, {"q": "에놀레이트의 O⁻ 그림과 C⁻ 그림의 관계는?", "a": "공명 구조 (같은 이온 하나)", "x": ["호변이성질체", "서로 다른 두 화합물", "거울상 이성질체"], "why": "원자 위치는 그대로이고 <b>전자 위치만</b> 다릅니다 → 공명.<br>✗ 호변이성질체(케토⇌엔올)는 <b>H 원자가 이동</b>합니다.<br>알킬화·알돌에서는 보통 C쪽(α-탄소)이 공격합니다."}, {"q": "acetaldehyde CH₃CHO의 α-H는 몇 개?", "a": "3개", "x": ["1개", "4개", "0개"], "why": "C=O 탄소는 CHO의 C. 그 옆 탄소는 CH₃ → α-H 3개.<br>✗ CHO에 붙은 H는 C=O 탄소의 H이므로 α-H가 아닙니다."}, {"q": "α-H가 <b>없어서</b> 에놀레이트를 못 만드는 것은?", "a": "benzaldehyde", "x": ["acetone", "cyclohexanone", "propanal"], "why": "benzaldehyde의 α-탄소는 벤젠 고리 탄소인데 H가 붙어 있지 않습니다.<br>나머지는 sp³ α-탄소에 H가 있습니다.<br>그래서 benzaldehyde는 알돌에서 “받개”로만 쓰입니다."}, {"q": "α-H가 가장 산성인 것은?", "a": "1,3-다이카보닐 (두 C=O 사이)", "x": ["케톤", "에스터", "알케인"], "why": "음전하를 <b>C=O 두 곳</b>에 나눌 수 있어 가장 안정합니다 (pKa 약 9~13).<br>케톤 약 19~20, 에스터 약 25, 알케인 약 50.<br>pKa가 <b>작을수록</b> 산성이 셉니다."}, {"q": "이 구조의 이름은?<div class=\"q-svg\"><svg viewBox=\"-37 -44 126 73\" width=\"145\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><line x1=\"2.8\" y1=\"0.0\" x2=\"2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-0.0\" x2=\"-2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-19.1\" y2=\"11.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"27.4\" y1=\"17.4\" x2=\"53.4\" y2=\"2.4\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"24.6\" y1=\"12.6\" x2=\"50.6\" y2=\"-2.4\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"52.0\" y1=\"0.0\" x2=\"77.9\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"-26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text></svg></div>", "a": "α,β-불포화 케톤", "x": ["엔올", "β-하이드록시 케톤", "에놀레이트"], "why": "C=O가 있고 α–β 사이에 C=C.<br>✗ 엔올은 C=O가 사라지고 OH가 있습니다.<br>알돌 생성물을 가열(탈수)하면 이 모양이 됩니다."}, {"q": "이 구조처럼 β-탄소에 OH가 있는 것은 어느 반응의 생성물인가?<div class=\"q-svg\"><svg viewBox=\"-37 -44 126 73\" width=\"145\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><line x1=\"2.8\" y1=\"0.0\" x2=\"2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-0.0\" x2=\"-2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-19.1\" y2=\"11.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"26.0\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"15.0\" x2=\"52.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"52.0\" y1=\"0.0\" x2=\"52.0\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"52.0\" y1=\"0.0\" x2=\"77.9\" y2=\"15.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">O</text><text x=\"-26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text><text x=\"52.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OH</text></svg></div>", "a": "알돌 반응", "x": ["Claisen 축합", "HVZ 반응", "Wittig 반응"], "why": "에놀레이트 α-C가 다른 C=O를 공격하면 β-하이드록시 카보닐.<br>✗ Claisen은 β-<b>케토</b> 에스터(C=O). ✗ HVZ는 α-Br. ✗ Wittig는 C=C."}], "term_d": [{"q": "이 구조의 이름은?<div class=\"q-svg\"><svg viewBox=\"-37 -59 76 88\" width=\"87\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><line x1=\"2.8\" y1=\"0.0\" x2=\"2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-2.8\" y1=\"-0.0\" x2=\"-2.8\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"6.9\" y1=\"-34.0\" x2=\"16.1\" y2=\"-39.3\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-19.1\" y2=\"11.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"19.1\" y2=\"11.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">N</text><text x=\"26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R′</text><text x=\"-26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text><text x=\"26.0\" y=\"19.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text></svg></div>", "a": "이민", "x": ["엔아민", "아마이드", "아민"], "why": "<b>C=N</b> 이중결합 → 이민.<br>✗ 엔아민은 C=C–N. ✗ 아마이드는 C=O–N.<br>1차 아민 + 케톤/알데하이드로 만듭니다."}, {"q": "이 구조의 이름은?<div class=\"q-svg\"><svg viewBox=\"-11 -59 74 73\" width=\"85\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><line x1=\"1.4\" y1=\"2.4\" x2=\"27.4\" y2=\"-12.6\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"-1.4\" y1=\"-2.4\" x2=\"24.6\" y2=\"-17.4\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"26.0\" y2=\"-35.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"-15.0\" x2=\"45.0\" y2=\"-4.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"26.0\" y=\"-40.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">NR′<tspan font-size=\"9\" dy=\"3\">₂</tspan><tspan dy=\"-3\">&#8203;</tspan></text><text x=\"52.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text></svg></div>", "a": "엔아민", "x": ["이민", "엔올", "아마이드"], "why": "en(C=C) + amine(N) → C=C 옆에 N.<br>2차 아민은 N에 H가 하나뿐이라 C=N을 중성으로 만들 수 없고, 대신 α-H를 잃어 C=C가 됩니다."}, {"q": "한 탄소에 OR 두 개가 붙은 것은?<div class=\"q-svg\"><svg viewBox=\"-41 -44 82 88\" width=\"94\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;\" role=\"img\" aria-label=\"구조식\"><line x1=\"0.0\" y1=\"0.0\" x2=\"0.0\" y2=\"-20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"0.0\" y2=\"20.5\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"-22.0\" y2=\"-0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"22.0\" y2=\"0.0\" stroke=\"#1e2433\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"-25.4\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OR′</text><text x=\"0.0\" y=\"34.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">OR′</text><text x=\"-30.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">R</text><text x=\"30.0\" y=\"4.6\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#1e2433\">H</text></svg></div>", "a": "아세탈", "x": ["에스터", "에터", "헤미아세탈"], "why": "OR 두 개 = 아세탈.<br>✗ 헤미아세탈은 OH 하나 + OR 하나.<br>✗ 에스터는 C=O + OR."}, {"q": "에놀레이트 + CH₃Br에서 친핵체는?", "a": "에놀레이트", "x": ["CH₃Br", "Br⁻", "용매"], "why": "전자(음전하)를 주는 쪽이 친핵체 → 에놀레이트의 α-C.<br>CH₃Br의 C는 δ+라서 친전자체, Br⁻는 이탈기.<br>화살표: 에놀레이트 → CH₃의 C, C–Br 전자 → Br."}, {"q": "케톤 C=O에서 친전자체 자리는?", "a": "C=O의 탄소", "x": ["C=O의 산소", "α-수소", "α-탄소의 전자"], "why": "O가 전자를 끌어가 C가 δ+ → 친핵체가 C를 공격합니다.<br>α-H는 “산”으로 작용하는 자리입니다.<br>한 분자에 두 반응 자리가 있다는 것이 22·23장의 핵심입니다."}, {"q": "에스터는 치환이 되는데 케톤은 첨가에서 멈추는 이유는?", "a": "에스터에는 나갈 수 있는 이탈기(–OR)가 있어서", "x": ["케톤이 C=O가 없어서", "에스터가 α-H가 없어서", "케톤이 염기라서"], "why": "친핵체가 붙어 사면체 중간체가 된 뒤, C=O가 다시 생기려면 하나가 나가야 합니다.<br>에스터는 ⁻OR이 나갈 수 있지만, 케톤은 R⁻가 나가야 해서 불가능합니다."}]});



// 2026-12-04 2025-7 환원·산화 상세
ORGANIC_DATA.steps.q2025_7x = [["img/x_2025_7_1.svg", "LiAlH₄ ① H⁻가 먼저 COOH의 H를 뗍니다 → 카복실레이트 + H₂ (H⁻ 1당량이 여기서 쓰임)"], ["img/x_2025_7_2.svg", "LiAlH₄ ② (카복실레이트에 Al이 붙은 뒤) H⁻가 C=O 탄소를 공격 → 사면체 중간체"], ["img/x_2025_7_3.svg", "LiAlH₄ ③ O⁻의 전자가 C=O를 다시 만들며 O–Al이 떨어짐 → 알데하이드 (여기서 멈추지 않음)"], ["img/x_2025_7_4.svg", "LiAlH₄ ④ 알데하이드는 산보다 반응성이 커서 H⁻가 바로 한 번 더 공격 → 알콕사이드"], ["img/x_2025_7_5.svg", "LiAlH₄ ⑤ 마지막에 H₃O⁺를 넣어 O⁻에 H⁺ → 1차 알코올 (cyclohexylmethanol)"], ["img/x_2025_7_6.svg", "PCC ① 알코올 O가 Cr을 공격하고 Cl⁻가 나감 → 크로뮴산 에스터 (H⁺ 이동은 묶어서 표시)"], ["img/x_2025_7_7.svg", "PCC ② 염기가 C–H를 떼면서 C=O가 생기고 Cr이 떨어짐(E2형) → 알데하이드. 물이 없어 COOH까지 안 감"]];

// 2026-12-05 그림으로 이해
ORGANIC_DATA.visual = {"ch22_1": [{"name": "먼저", "steps": [["img/v_halo_k1.svg", "먼저 이름 3개", "그림 셋은 <b>같은 재료의 세 가지 모습</b>입니다. ① 케톤: C=O가 있는 원래 모습 ② 엔올: H 하나가 O로 옮겨가 OH가 된 모습 ③ 에놀레이트: 엔올에서 그 H⁺까지 떨어져 O⁻가 된 모습.", "우리의 목표는 C=O <b>바로 옆 탄소(α-탄소)</b>에 Br를 붙이는 것입니다. 붙이려면 그 탄소가 Br에게 <b>전자를 내밀어야</b> 합니다. 케톤 모습에서는 내밀 전자가 없습니다.", "그래서 <b>산에서는 엔올</b>, <b>염기에서는 에놀레이트</b>로 먼저 모양을 바꾼 다음 Br가 붙습니다."], ["img/v_halo_k2.svg", "“Br가 전자를 끈다”는 말", "C와 Br를 잇는 선 하나는 <b>전자 2개를 둘이 같이 쓰는 것</b>입니다.", "Br는 C보다 전자를 세게 당깁니다. 그래서 전자 2개가 가운데가 아니라 <b>Br 가까이</b>에 있습니다.", "Br가 붙은 분자는 <b>Br 주변의 다른 원자들도 전자를 조금 빼앗긴 상태</b>가 됩니다. 이 성질이 다음 장의 두 가지 결과를 만듭니다."], ["img/v_halo_k3.svg", "이 성질이 방해·도움이 되는 대상", "알고 싶은 것은 <b>“Br가 하나 붙은 뒤, Br를 또 붙이기가 쉬워지나 어려워지나”</b>입니다.", "산에서 다음 Br를 붙이려면 먼저 <b>O가 (+)가 되어야</b> 합니다. Br가 전자를 빼앗으니 이 일이 <b>어려워집니다(방해)</b>. 염기에서 다음 Br를 붙이려면 먼저 <b>H가 떨어지고 (−)가 남아야</b> 합니다. Br가 남는 전자를 당겨 주니 이 일이 <b>쉬워집니다(도움)</b>.", "<b>산: Br 1개에서 멈출 수 있음. 염기: Br가 계속 붙음.</b>"]]}, {"name": "산 조건", "steps": [["img/v_halo_a1.svg", "산이 케톤의 O에 H⁺를 줌", "산 용액에 있는 H⁺가 케톤의 O에 붙어, <b>O가 (+)</b>가 됩니다.", "(+)가 된 O는 전자를 더 세게 당깁니다. 그러면 옆 탄소(α-탄소)의 H가 <b>떨어지기 쉬워집니다</b>.", "다음 장에서 그 H를 뗄 준비가 됐습니다."], ["img/v_halo_a2.svg", "α-탄소의 H가 떨어져 엔올이 됨", "주변의 A⁻(산이 H⁺를 주고 남은 부분)가 α-탄소의 H를 떼어갑니다. H가 두고 간 전자 2개는 <b>C=C 이중결합</b>이 됩니다.", "C=C가 생기면서 O 쪽 이중결합은 풀리고, O의 (+)가 없어져 OH가 됩니다.", "<b>엔올</b> 완성. 이제 α-탄소가 내밀 전자(C=C)가 생겼습니다. 이 단계가 전체에서 <b>가장 오래 걸립니다</b>."], ["img/v_halo_a3.svg", "엔올이 Br₂에서 Br 하나를 가져옴", "C=C의 전자 2개가 Br₂의 한쪽 Br에 가서 <b>새 결합(C–Br)</b>을 만듭니다. 다른 Br는 Br⁻로 떨어집니다.", "Br₂는 Br 두 개가 붙은 것이라, 하나를 주면 남은 하나는 전자를 갖고 나갑니다.", "α-탄소에 Br가 붙었습니다. 다만 O는 아직 (+)입니다."], ["img/v_halo_a4.svg", "O의 H⁺를 떼고 완성", "A⁻가 O에 붙어 있던 H⁺를 도로 가져갑니다.", "처음에 빌린 H⁺를 돌려주는 것입니다. 산은 없어지지 않아 <b>촉매</b>(돕기만 하고 남는 것)라고 부릅니다.", "최종 생성물: <b>Br가 1개 붙은 케톤</b>."]]}, {"name": "염기 조건", "steps": [["img/v_halo_b1.svg", "염기가 α-탄소의 H를 바로 뗌", "OH⁻가 α-탄소의 H를 H⁺로 떼어 물이 됩니다. 남은 전자 2개 때문에 <b>(−)</b>가 생깁니다.", "산 조건과 달리 먼저 O에 H⁺를 줄 필요가 없습니다. 염기는 H를 <b>직접</b> 가져갑니다.", "<b>에놀레이트</b>(O⁻ 모습) 완성."], ["img/v_halo_b2.svg", "에놀레이트가 Br를 가져옴", "에놀레이트의 전자가 Br₂의 Br 하나와 새 결합을 만들고, 다른 Br는 Br⁻로 나갑니다.", "(−)가 있어 전자가 넉넉하므로 엔올보다 <b>훨씬 빨리</b> Br를 잡습니다.", "α-탄소에 Br 1개. 하지만 같은 탄소에 <b>H가 아직 2개</b> 남아 있습니다."], ["img/v_halo_b3.svg", "남은 H도 떨어지고 Br가 또 붙음", "염기가 남은 H를 또 떼고, Br가 또 붙습니다. 이것이 두 번 반복됩니다.", "이미 붙은 Br가 남는 전자를 당겨 주어, (−)가 생겨도 덜 부담스럽습니다. 그래서 다음 H는 <b>첫 번째 H보다 더 쉽게</b> 떨어집니다.", "CH₃였던 자리가 <b>CBr₃</b>(Br 3개)가 됩니다."], ["img/v_halo_b4.svg", "OH⁻가 이번엔 C=O 탄소에 붙음", "CBr₃ 쪽에는 뗄 H가 없습니다. OH⁻는 <b>C=O의 탄소</b>에 붙고, O는 O⁻가 됩니다.", "C=O의 탄소는 O에게 전자를 빼앗겨 조금 (+)이고, 옆의 Br 3개도 전자를 당겨 OH⁻가 오기 좋습니다.", "한 탄소에 OH, O⁻, CH₃, CBr₃가 모두 붙은 <b>잠깐 있는 모양</b>이 됩니다."], ["img/v_halo_b5.svg", "CBr₃⁻가 떨어져 나감", "O⁻의 전자가 다시 C=O를 만들면서, CBr₃⁻를 밀어냅니다. 곧바로 H⁺가 자리를 옮겨 마무리됩니다.", "탄소 음이온은 보통 못 나갑니다. 여기서는 <b>Br 3개가 (−)를 나눠 가져</b> 나갈 수 있습니다.", "최종: <b>아세트산 이온 + CHBr₃(브로모폼)</b>. 이 반응 이름이 <b>할로폼 반응</b>이고, CH₃–C=O가 있는 케톤(메틸 케톤)에서 일어납니다. 산을 넣으면 카복실산이 됩니다."]]}, {"name": "왜 다를까", "steps": [["img/v_halo_c1.svg", "산: (+)는 어디에 생기나", "Br를 붙이기 전에 <b>케톤의 O</b>가 H⁺를 받아 (+)가 됩니다.", "이 단계를 거쳐야 α-H가 떨어지고 엔올이 만들어집니다.", "즉 <b>O가 (+)가 되기 어려우면 반응 전체가 느려집니다.</b>"], ["img/v_halo_c2.svg", "산: Br를 또 붙이기가 왜 어렵나", "지금 케톤에는 <b>이미 Br가 1개</b> 붙어 있습니다. 여기에 두 번째 Br를 붙이려면 다시 O가 H⁺를 받아야 합니다.", "붙어 있는 Br가 전자를 당겨, O도 전자가 아쉽습니다. 전자가 아쉬운 O는 (+)인 H⁺를 받기 싫어합니다.", "두 번째 반응은 첫 번째보다 느립니다. 그래서 <b>Br 1개짜리를 얻고 멈출 수 있습니다.</b>"], ["img/v_halo_c3.svg", "염기: (−)는 어디에 생기나", "염기가 α-탄소의 H를 H⁺로 떼면, 전자가 남아 <b>(−)</b>가 생깁니다.", "(−)는 C=O 쪽으로 퍼져 O⁻ 모습(에놀레이트)이 됩니다.", "즉 <b>(−)가 편하게 있을수록 H가 잘 떨어지고 반응이 빨라집니다.</b>"], ["img/v_halo_c4.svg", "염기: Br를 또 붙이기가 왜 쉬운가", "이미 Br가 1개 붙은 탄소에서 H를 떼면, 생긴 (−) <b>바로 옆에 Br</b>가 있습니다.", "Br가 남는 전자를 당겨 가 주니 (−)가 한곳에 몰리지 않아 편해집니다.", "두 번째 H는 더 잘 떨어지고, Br도 더 빨리 붙습니다. 그래서 <b>1개에서 멈추지 못하고 3개까지</b> 갑니다."]]}]};

// 2026-12-05 기출 쉬운 설명
Object.entries({"ch22_0": {"K": ["문제는 “H가 H⁺로 떨어지기 쉬운 순서”를 묻습니다. H가 떨어진 뒤 남는 (−)전하를 잘 받아 주는 분자일수록 H가 잘 떨어집니다."], "W": ["H⁺가 떨어지면 그 H가 붙어 있던 탄소에 전자가 남아 (−)가 생깁니다. 바로 옆에 C=O(탄소와 산소의 이중결합)가 있으면 이 (−)를 산소 쪽으로 옮겨 받아 줍니다.", "그래서 [a:α-H](C=O 바로 옆 탄소의 H) 중에서도 C=O 두 개 사이에 낀 H가 가장 잘 떨어집니다. (−)를 받아 줄 곳이 두 군데이기 때문입니다.", "에스터(C=O 옆에 –OR이 붙은 것)는 –OR의 산소가 이미 C=O에 전자를 주고 있어, 새로 생긴 (−)를 덜 받아 줍니다. 그래서 에스터 옆 H는 케톤 옆 H보다 덜 떨어집니다.", "탄소에 CH₃가 붙으면 CH₃가 전자를 밀어 줍니다. 이미 전자가 남는 (−)자리에 전자를 더 주므로 불편해지고, H가 덜 떨어집니다."], "X": ["문제가 “산도가 증가하는 순서”라면 H가 잘 안 떨어지는 것(약한 산)부터 씁니다."], "E": ["질문은 “H⁺를 가장 잘 내놓는 분자”를 묻습니다. pKa는 숫자가 작을수록 강한 산입니다.<br>1,3-다이케톤은 H 양옆이 모두 케톤 C=O라서, H가 떨어진 뒤의 (−)를 두 케톤이 모두 잘 받아 줍니다(pKa 약 9).<br>β-케토 에스터(약 11)는 한쪽이 에스터라 덜 받아 주고, 말론산 다이에스터(약 13)는 양쪽이 에스터라 더 덜 받아 줍니다. CH₃까지 붙으면 더 약해집니다.", "에스터의 –OR 산소에는 남는 전자쌍이 있고, 이 전자쌍을 옆의 C=O에 밀어 줍니다.<br>C=O는 이미 전자를 받고 있으므로, α-탄소에서 넘어오는 (−)까지 받을 여유가 적습니다.<br>(−)를 못 받아 주면 H가 잘 안 떨어집니다. 그래서 에스터의 α-H(pKa 약 25)가 케톤(약 19~20)보다 덜 산성입니다.", "H가 떨어지면 그 탄소에 (−)가 생깁니다.<br>CH₃는 전자를 밀어 주는 기라서, 전자가 이미 남는 곳에 전자를 더 얹습니다. (−)가 더 불안정해집니다.<br>H가 떨어진 뒤가 불안정하면 H는 잘 안 떨어집니다. 즉 산도가 약해집니다."], "C": ["에스터의 –OR 산소가 이미 C=O에 전자를 주고 있습니다. 그래서 C=O가 α-탄소의 (−)를 받아 줄 여유가 적고, H가 덜 떨어집니다.", "아닙니다. pKa 숫자가 작을수록 H⁺를 잘 내놓는 강한 산입니다. pKa 9인 다이케톤이 pKa 13인 말론산 에스터보다 강한 산입니다.", "“증가”는 산의 세기가 커지는 방향입니다. 약한 산(pKa 큰 것)을 먼저 쓰고 강한 산(pKa 작은 것)을 나중에 씁니다.", "EDG는 옆에 전자를 주는 기(예: CH₃)입니다. (−)자리에 전자를 더 주어 산도를 낮춥니다. EWG는 전자를 당기는 기(예: C=O, CN)입니다. (−)를 덜어 주어 산도를 높입니다."]}, "ch22_1": {"K": ["C=O 옆 탄소에 Br를 붙일 때, 산 용액에서는 Br 1개에서 멈출 수 있고, 염기 용액에서는 Br가 3개까지 계속 붙습니다."], "W": ["산 용액: 케톤이 먼저 [n:엔올](C=C에 OH가 붙은 모양)로 바뀌고, 엔올의 C=C가 [e:Br₂]에서 Br 하나를 가져옵니다.", "산 용액에서 Br를 하나 더 붙이려면 케톤의 O가 다시 H⁺를 받아야 합니다. 이미 붙은 Br가 전자를 당겨 O가 H⁺를 받기 어려워지므로 두 번째는 느립니다.", "염기 용액에서는 Br를 하나 더 붙이려면 [a:α-H]가 떨어져야 합니다. 이미 붙은 Br가 남는 (−)를 덜어 주어 다음 H가 더 잘 떨어지고, Br가 계속 붙습니다."], "X": ["CH₃–C=O가 있는 케톤은 염기에서 마지막에 CHBr₃가 떨어집니다. 카복실산을 얻으려면 마지막 H₃O⁺(산 처리)를 꼭 쓰세요."], "E": ["① AcOH(아세트산) 속에서 케톤이 엔올로 바뀌고, 엔올이 Br₂에서 Br 하나를 가져와 C=O 옆 탄소에 Br가 1개 붙습니다.<br>② pyridine(약한 염기)을 넣고 가열하면, Br가 붙은 탄소의 옆 탄소에서 H가 떨어지고 Br도 함께 떨어집니다(HBr 제거).<br>③ 두 탄소 사이에 C=C가 생겨 2-cyclohexenone이 됩니다.", "① 염기가 CH₃의 H를 떼고 Br가 붙는 일이 세 번 반복되어 CH₃가 CBr₃가 됩니다.<br>② OH⁻가 C=O의 탄소에 붙었다가, CBr₃⁻가 떨어져 나갑니다. 남은 쪽은 카복실산(염기 속이라 음이온 상태)입니다.<br>③ H₃O⁺를 넣으면 RCOOH가 되고, 떨어진 조각은 CHBr₃(브로모폼)입니다. 이 반응이 할로폼 반응입니다.", "Br는 전자를 자기 쪽으로 당기는 원자입니다.<br>Br가 하나 붙으면, 같은 탄소의 남은 H가 떨어진 뒤 생기는 (−)를 Br가 덜어 줍니다.<br>그래서 남은 H는 처음보다 더 빨리 떨어지고 Br가 또 붙습니다. 하나에서 멈추지 못합니다."], "C": ["붙은 Br가 전자를 당기기 때문입니다. 산에서는 O가 H⁺를 받아야 하는데 전자를 빼앗겨 어려워지고(느려짐), 염기에서는 H가 떨어진 뒤의 (−)를 덜어 주어 쉬워집니다(빨라짐).", "아닙니다. CH₃–C=O 모양(메틸 케톤)이어야 합니다. CH₃의 H 3개가 모두 Br로 바뀌어야 CBr₃⁻로 떨어질 수 있습니다.", "pyridine은 약한 염기이고, Br가 붙은 탄소에 달라붙기보다 옆 탄소의 H를 떼어 갑니다. 그러면 C=O와 이어지는 안정한 C=C가 생깁니다.", "엔올은 C=C–OH이고 전하가 없습니다(산 조건에서 생김). 에놀레이트는 C=C–O⁻이고 (−)가 있습니다(염기 조건에서 생김). (−)가 있는 에놀레이트가 Br를 훨씬 빨리 가져옵니다."]}, "ch22_2": {"K": ["C=O 옆 탄소에 알킬기(R)를 붙이는 방법입니다. 먼저 LDA로 H를 떼어 (−)를 만들고, 그다음에 R–X를 넣습니다."], "W": ["LDA(아주 강하고 덩치가 큰 염기)는 C=O 탄소에는 몸집 때문에 못 붙고, 옆 탄소의 H만 떼어 갑니다.", "H가 떨어진 [n:α-탄소](에놀레이트의 (−)자리)가 [e:R–X의 탄소]를 공격하고, X⁻가 반대쪽으로 밀려 나갑니다(SN2 반응)."], "X": ["SN2라서 R–X는 CH₃–X나 1차 할라이드(X가 붙은 탄소에 탄소가 1개 붙은 것)를 씁니다. 락톤(고리 모양 에스터)에 NaOEt를 쓰면 고리가 열릴 수 있습니다."], "E": ["LDA는 아주 강한 염기라서 C=O 옆 H를 거의 전부 한 번에 떼어 에놀레이트로 만듭니다.<br>LDA는 덩치가 커서 C=O 탄소에는 달라붙지 못합니다.<br>NaOEt처럼 작은 염기는 C=O 탄소에도 붙을 수 있어, 에스터나 락톤이 다른 것으로 바뀔 수 있습니다.", "에놀레이트가 R–X의 탄소를 공격할 때, X의 반대쪽(뒤쪽)에서 들어가야 합니다(SN2).<br>CH₃I는 뒤쪽이 비어 있어 잘 들어갑니다.<br>(CH₃)₃C–Br는 CH₃ 3개가 뒤를 막아 대신 H가 떨어지는 제거 반응이 나고, bromobenzene은 벤젠 고리 뒤쪽으로 들어갈 수 없습니다.", "2-methylcyclohexanone은 C=O 양옆 탄소가 C2(CH₃가 이미 있음)와 C6(비어 있음) 두 곳입니다.<br>LDA는 덩치가 커서 덜 붐비는 C6의 H를 뗍니다(−78 °C의 낮은 온도).<br>C6에 새 CH₃가 붙으므로 2,6-dimethylcyclohexanone입니다."], "C": ["C=O가 하나뿐인 분자는 H가 잘 안 떨어지므로 아주 강한 LDA를 씁니다. C=O 두 개 사이의 H(pKa 9~13)는 잘 떨어지므로 약한 NaOEt로 충분합니다.", "LDA를 −78 °C에서 쓰면 덜 붐비는 쪽(알킬기가 적은 쪽)의 H를 뗍니다. 그래서 2-methylcyclohexanone은 C6에 새 기가 붙습니다.", "R–X의 탄소 뒤쪽이 3개의 알킬기로 막혀 에놀레이트가 접근하지 못합니다. 대신 H를 떼어 C=C를 만드는 제거 반응(E2)이 납니다."]}, "ch22_3": {"K": ["가운데 탄소에 R을 붙이고(알킬화), 에스터를 산으로 바꾼 뒤(가수분해), 가열해서 CO₂ 하나를 떼어 내는 합성법입니다."], "W": ["출발물에는 C=O 두 개 사이에 CH₂가 있습니다. 이 [a:α-H]는 잘 떨어지므로 약한 염기(NaOEt)로 (−)를 만들고 R–X의 R을 붙입니다.", "H₃O⁺에서 가열하면 에스터(–COOEt)가 카복실산(–COOH)으로 바뀝니다.", "COOH가 붙은 탄소 바로 옆 탄소에 또 C=O가 있으면(β 위치의 C=O), 가열할 때 COOH가 CO₂로 빠져나갑니다."], "X": ["Br(CH₂)₅Br는 양 끝에 Br가 있어, 같은 탄소에 두 번 붙으면 탄소 6개짜리 고리가 됩니다. 염기도 2당량(2번 분량)이 필요합니다."], "E": ["말론산 에스터 CH₂(COOEt)₂의 가운데 탄소에 R을 붙입니다(NaOEt, R–X).<br>산 속에서 가열하면 에스터 두 개가 COOH 두 개가 되고, 그중 하나가 CO₂로 빠집니다.<br>남는 것은 R–CH₂–COOH입니다.", "아세토아세트산 에스터로 만든 결과물은 CH₃CO–CH₂–R 모양입니다.<br>목표 2-pentanone은 CH₃CO–CH₂–CH₂CH₃입니다. CH₃CO–CH₂ 부분을 지우면 R = CH₂CH₃(에틸)가 남습니다.<br>에틸을 붙여야 하므로 bromoethane입니다.", "COOH의 H, 그리고 한 칸 건너(β 위치) C=O의 O가 가까이 만나 원자 6개짜리 고리 모양을 잠깐 만들어야 CO₂가 빠집니다.<br>β 위치에 C=O가 없으면 이 모양을 만들 수 없습니다.<br>CO₂가 빠진 직후에는 엔올이 생기고, 곧 케톤이나 산으로 돌아옵니다."], "C": ["만들 것이 –COOH로 끝나면 말론산 에스터를, CH₃–C=O(메틸 케톤)로 끝나면 아세토아세트산 에스터를 고릅니다.", "아닙니다. COOH에서 한 칸 건너(β 위치)에 C=O가 있어야 CO₂가 빠집니다. 6원자 고리 모양을 만들 수 있어야 하기 때문입니다.", "염기의 –OR이 에스터의 –OR과 다르면 서로 바뀌어(에스터 교환) 섞인 물질이 됩니다. 에틸 에스터에는 NaOEt를 씁니다."]}, "ch23_0": {"K": ["한 분자에 C=O가 두 개 있으면, 한쪽 C=O 옆 탄소가 다른 쪽 C=O를 공격해 스스로 고리를 만듭니다. 5각·6각 고리가 잘 생깁니다."], "W": ["염기가 H를 떼어 (−)가 된 [n:α-탄소](C=O 옆 탄소)가 같은 분자의 [e:다른 C=O 탄소]에 붙습니다.", "3각·4각 고리는 결합 각도가 심하게 꺾여 불안정하므로 만들어지지 않습니다. 어느 H를 뗄지는 고리 크기를 세어 정합니다."], "X": ["가열하면 물이 빠집니다. 순서는 α-H가 먼저 떨어지고 그다음 OH⁻가 나갑니다(이 방식의 이름이 E1cB)."], "E": ["2,5-hexanedione에서 끝의 CH₃(C1)가 H를 잃고 (−)가 되어 C5의 C=O를 공격합니다.<br>고리에 들어가는 원자는 C1, C2, C3, C4, C5 → 5개이므로 5각 고리입니다.<br>가운데 C3를 쓰면 3각 고리가 되어 불가능합니다. 물이 빠지면 3-methyl-2-cyclopentenone입니다.", "2,6-heptanedione은 사슬이 탄소 하나 더 깁니다.<br>C1이 C6의 C=O를 공격하면 C1~C6, 원자 6개의 고리가 됩니다.<br>물이 빠지면 3-methyl-2-cyclohexenone입니다.", "염기 용액이므로 먼저 C=O 옆의 α-H가 떨어져 (−)가 생깁니다.<br>그다음 그 (−)가 C=C를 만들면서 옆 탄소(β)의 OH⁻를 밀어냅니다.<br>(−)를 거쳐 가는 제거라서 E1cB라고 부릅니다. SN1·E1은 (+)를 거치는 다른 방식입니다."], "C": ["고리를 닫았을 때 5각이나 6각이 되는 쪽의 H를 뗍니다. 2,5-hexanedione에서 가운데 탄소의 H를 쓰면 3각 고리가 되어 안 됩니다.", "공격하는 α-탄소부터 공격받는 C=O 탄소까지, 사슬을 따라 원자 수를 셉니다. 양 끝 원자도 포함합니다.", "α-H가 먼저 떨어져 (−)가 생기고, 그 뒤에 옆 탄소의 OH⁻가 나가면서 C=C가 생기는 두 단계 제거입니다."]}, "ch23_1": {"K": ["에스터 두 개가 이어지는 반응입니다. 붙은 뒤 –OEt 하나가 떨어져 나가 C=O가 다시 생깁니다. 한 분자 안에서 일어나면 Dieckmann(고리화)이라고 부릅니다."], "W": ["염기가 H를 떼어 (−)가 된 [n:에스터의 α-탄소]가 [e:다른 에스터의 C=O 탄소]에 붙고, 곧 –OEt가 떨어집니다.", "생긴 물질(β-케토 에스터)의 두 C=O 사이 [a:α-H]는 아주 잘 떨어집니다. 염기가 이 H를 가져가면 거꾸로 돌아가지 못해 반응이 끝까지 갑니다."], "X": ["그래서 염기는 1당량(분자 수만큼) 이상 필요합니다. 1,6-다이에스터는 5각, 1,7-다이에스터는 6각 고리가 됩니다."], "E": ["한 에스터의 α-탄소가 H를 잃고 (−)가 되어 다른 에스터의 C=O 탄소에 붙습니다.<br>붙은 직후의 모양에서 –OR이 떨어지며 C=O가 다시 생깁니다.<br>결과는 C=O 두 개 사이에 탄소 하나가 낀 β-케토 에스터입니다.", "heptanedioate는 C1(C=O)부터 C7(C=O)까지 탄소 7개 사슬입니다.<br>C2(α-탄소)가 반대쪽 C7의 C=O를 공격합니다. 고리 원자는 C2~C7 → 6개입니다.<br>C1의 에스터는 고리 밖에 가지로 남습니다. 쉽게 세면 “사슬 탄소 수 − 1”이 고리 크기입니다.", "Claisen의 앞 단계들은 앞뒤로 왔다 갔다 하는 반응이라 그대로 두면 생성물이 적습니다.<br>생긴 β-케토 에스터의 가운데 H를 EtO⁻가 가져가면 (−)가 된 생성물은 되돌아가지 않습니다.<br>이때 염기가 써 없어지므로 1당량 이상 필요하고, 마지막에 H₃O⁺로 H를 돌려줍니다."], "C": ["알돌은 공격받는 C=O에 떨어질 기가 없어 O⁻가 OH가 됩니다. Claisen은 에스터라 –OR이 떨어지고 C=O가 다시 생깁니다.", "다른 반응입니다. 23장의 Claisen 축합은 에스터 두 개가 이어지는 것이고, 30장의 Claisen 자리옮김은 allyl 에터를 가열해 원자 위치가 바뀌는 것입니다.", "염기 속에서는 생성물이 H를 잃은 (−) 상태로 있습니다. 산(H₃O⁺)을 넣어야 H를 돌려받아 원하는 중성 분자가 됩니다."]}, "ch23_2": {"K": ["Michael 첨가는 “C=C–C=O”의 맨 끝 쪽 탄소(β-탄소)에 붙는 반응입니다. Robinson은 Michael을 한 뒤 이어서 고리를 닫는 것까지입니다."], "W": ["(−) 성격의 탄소를 가진 [n:에놀레이트나 엔아민]이 [e:MVK의 β-탄소]에 붙습니다. MVK는 CH₂=CH–CO–CH₃이고, β-탄소는 맨 끝 CH₂입니다.", "엔아민은 케톤에 2차 아민을 붙여 만든 C=C–N 모양입니다. N의 전자 때문에 옆 탄소가 공격을 할 수 있습니다."], "X": ["안정한 에놀레이트·엔아민은 C=O 탄소가 아니라 β-탄소에 붙습니다."], "E": ["C=C–C=O에서는 C=O의 전자 끌기가 C=C를 타고 전해져, C=O 탄소와 β-탄소 두 곳이 모두 (+) 성격입니다.<br>안정한 에놀레이트나 엔아민은 β-탄소를 골라 붙습니다.<br>붙은 뒤 엔올이 케톤으로 돌아와, C=O 두 개가 1,5 위치인 분자가 됩니다.", "Robinson 고리화는 두 반응을 이어 붙인 것입니다.<br>① Michael 첨가로 C=O 두 개가 1,5 위치인 분자를 만듭니다.<br>② 염기가 같은 분자 안에서 알돌 반응(고리 닫기)을 일으키고 물이 빠져, 고리 안에 C=C–C=O가 생깁니다.", "케톤에 2차 아민(N에 H가 1개인 아민, 예: pyrrolidine)을 산 촉매로 넣으면 물이 빠지고 C=C–N(엔아민)이 생깁니다.<br>N의 전자쌍이 C=C로 밀려 α-탄소가 공격할 수 있게 됩니다.<br>Michael 첨가가 끝나면 H₃O⁺로 다시 케톤으로 되돌립니다."], "C": ["에놀레이트와 엔아민처럼 반응성이 순한 공격자는, 더 안정한 결과를 주는 β-탄소에 붙습니다. 이것을 1,4-첨가라고 합니다.", "Michael은 β-탄소에 붙는 반응 자체, Stork는 공격자로 엔아민을 쓰는 방법, Robinson은 Michael 뒤에 고리 닫기(분자 내 알돌)까지 하는 것입니다.", "케톤 + 2차 아민(pyrrolidine)을 산 촉매로 반응시킵니다. 반응이 끝난 뒤 H₃O⁺를 넣으면 케톤이 돌아옵니다."]}, "ch23_3": {"K": ["C=O를 가진 분자 두 종류를 섞을 때는, 어느 쪽이 H를 잃고 공격하는 쪽이 되는지부터 정합니다."], "W": ["[n:C=O 옆에 H(α-H)가 있고 그 H가 더 잘 떨어지는 쪽]이 에놀레이트가 되어 공격합니다.", "[e:α-H가 없거나 H가 덜 떨어지는 쪽의 C=O]가 공격을 받습니다."], "X": ["2025-13번은 문제 복원이 불완전해서 답이 추정입니다."], "E": ["공격하는 쪽(에놀레이트)이 되려면 C=O 옆 탄소에 H가 있어야 합니다.<br>benzaldehyde의 C=O 옆은 벤젠 고리 탄소라 뗄 수 있는 α-H가 없습니다.<br>그래서 benzaldehyde는 공격받기만 하고, 생성물 종류가 줄어 깔끔해집니다.", "acetone은 C=O 양옆에 CH₃가 있어 두 방향 모두 H를 뗄 수 있습니다.<br>benzaldehyde가 2당량이면 acetone 양쪽에서 알돌 반응과 물 빠지기가 한 번씩 일어납니다.<br>생성물은 PhCH=CH–CO–CH=CHPh(dibenzalacetone)입니다.", "C=O 두 개 사이의 H는 pKa 약 11로, 보통 케톤의 H(약 19)보다 훨씬 잘 떨어집니다.<br>그래서 약한 염기에서도 이쪽이 먼저 에놀레이트가 됩니다.<br>이 에놀레이트가 다른 분자의 C=O에 붙고 물이 빠집니다."], "C": ["한쪽에 α-H가 아예 없거나, 한쪽 H가 훨씬 잘 떨어져야 합니다. 둘 다 비슷하면 네 가지 생성물이 섞입니다.", "α-H가 있고 그 H가 더 잘 떨어지는 쪽이 에놀레이트가 됩니다. 둘 중 알데하이드의 C=O가 케톤보다 공격받기 쉽습니다."]}, "ch21_24_0": {"K": ["카복실산에서 아마이드(C=O에 N이 붙은 것)를 만들려면, 먼저 산 염화물(–COCl)로 바꿉니다. 아마이드를 LiAlH₄로 환원하면 아민이 됩니다."], "W": ["[n:아민의 N](남는 전자쌍이 있음)이 산 염화물의 [e:C=O 탄소]에 붙고, Cl⁻가 떨어져 나갑니다.", "카복실산에 아민을 그냥 넣으면 H⁺가 먼저 옮겨가 염(RCOO⁻와 R′NH₃⁺)이 됩니다. 아민의 전자쌍이 H에 쓰여 공격을 못 합니다."], "X": ["반응에서 HCl이 나오므로 아민을 2당량 쓰거나 pyridine(HCl을 잡는 염기)을 함께 넣습니다."], "E": ["카복실산은 산, 아민은 염기라서 만나면 가장 먼저 H⁺가 카복실산에서 아민으로 옮겨갑니다.<br>R′NH₃⁺가 된 아민은 남는 전자쌍이 없어 C=O를 공격하지 못합니다.<br>그래서 SOCl₂로 산 염화물(RCOCl)을 먼저 만든 뒤 아민을 넣습니다.", "LiAlH₄가 아마이드의 C=O 탄소에 H⁻(수소 음이온)를 줍니다.<br>그러면 N의 전자쌍이 O를 밀어내 C=N⁺(이미늄)가 생기고, H⁻가 한 번 더 붙습니다.<br>결과적으로 C=O가 CH₂로 바뀐 아민입니다. 에스터를 환원하면 알코올이 되는 것과 구분하세요.", "산 염화물과 아민이 반응하면 아마이드와 함께 HCl이 나옵니다.<br>HCl은 남아 있는 아민에 H⁺를 주어 반응하지 못하게 만듭니다.<br>그래서 아민 하나는 반응용, 하나는 HCl 잡기용입니다."], "C": ["아닙니다. 아민이 됩니다. C=O의 O는 없어지고 CH₂가 되며, N은 그대로 남습니다. 에스터를 환원하면 알코올이 됩니다.", "아민 한 분자는 아마이드를 만들고, 다른 한 분자는 나오는 HCl을 붙잡습니다."]}, "ch21_24_1": {"K": ["NH₃ 없이 NH₂가 1개 붙은 아민(1차 아민)을 만드는 문제입니다. 출발물과 생성물의 탄소 수를 먼저 세면 방법이 정해집니다."], "W": ["Gabriel 합성과 azide 합성은 N을 가진 음이온이 R–X의 뒤쪽을 공격하는 방식(SN2)입니다. 벤젠 고리 탄소에는 뒤쪽으로 들어갈 수 없어 못 씁니다.", "Curtius 자리옮김은 R이 C=O의 탄소에서 N으로 옮겨가고, 그 탄소는 CO₂로 빠집니다. 그래서 탄소가 1개 줄어듭니다."], "X": ["벤조산(탄소 7개) → 아닐린(탄소 6개)은 Curtius입니다."], "E": ["벤젠 고리에 N이 직접 붙어야 하고, 탄소는 7개에서 6개로 줄어야 합니다.<br>Curtius는 acyl azide(–CON₃)에서 N₂가 빠지며 벤젠 고리가 N으로 옮겨갑니다. 이어서 물을 만나 CO₂가 빠지고 aniline이 됩니다.<br>Gabriel이나 NH₃ 알킬화는 SN2라서 벤젠 탄소에는 안 됩니다.", "출발물과 생성물 모두 탄소 8개이므로 Br 자리를 N으로 바꾸기만 하면 됩니다.<br>N₃⁻가 SN2로 Br를 밀어내고, LiAlH₄가 N₃를 NH₂로 바꿉니다.<br>Curtius·Hofmann 자리옮김은 탄소가 하나 줄어 맞지 않습니다.", "benzyl bromide는 탄소 7개, 목표는 8개라서 탄소를 하나 더해야 합니다.<br>CN⁻가 SN2로 붙으면 탄소가 하나 늘고, LiAlH₄가 C≡N을 CH₂NH₂로 바꿉니다.<br>azide나 Gabriel은 N만 붙여서 탄소 수가 늘지 않습니다."], "C": ["시작 물질과 떨어지는 조각이 다릅니다. Curtius는 acyl azide를 가열(N₂가 나감), Hofmann은 아마이드에 Br₂와 염기(Br⁻가 나감)입니다. 둘 다 탄소가 1개 줄어든 아민이 됩니다.", "SN2는 X의 반대쪽으로 들어가야 하는데, 벤젠 고리는 그 자리가 고리 안쪽이라 접근할 수 없습니다.", "처음 생긴 아민도 전자쌍이 있어 R–X와 또 반응합니다. 그래서 R이 1개, 2개, 3개, 4개 붙은 것이 섞입니다."]}, "ch21_24_2": {"K": ["이름이 비슷하지 않게 구분하세요. 환원성 아민화는 C–N 결합을 새로 만들고, Hofmann 제거는 C–N 결합을 끊어 C=C를 만듭니다."], "W": ["환원성 아민화: 먼저 C=O와 아민이 만나 C=N⁺(이미늄)가 되고, 환원제가 [e:이미늄의 탄소]에 [n:H⁻]를 줍니다.", "Hofmann 제거: N에 CH₃를 많이 붙여 –N⁺(CH₃)₃로 만들면 잘 떨어져 나가는 기(이탈기)가 됩니다."], "X": ["Hofmann 제거는 C=C에 붙은 알킬기가 적은 알켄(덜 치환된 알켄)이 주로 생깁니다."], "E": ["C=O와 아민이 만나 물이 빠지면 C=N(이민, 2차 아민이면 이미늄)이 생깁니다.<br>NaBH₃CN·NaBH(OAc)₃는 약한 환원제라, 알데하이드는 거의 두고 이미늄만 골라 환원합니다.<br>결과는 새 C–N 단일결합입니다.", "CH₃I를 넉넉히 써서 –N⁺(CH₃)₃를 만들고, Ag₂O와 가열로 H와 이 기를 함께 떼어 냅니다.<br>–N⁺(CH₃)₃가 덩치가 커서, 염기는 덜 붐비는 쪽 탄소의 H를 뗍니다.<br>그래서 덜 치환된 알켄이 주생성물입니다. 보통 E2의 규칙(더 치환된 알켄)과 반대입니다.", "pyridine의 N 전자쌍은 고리 바깥을 향해 놀고 있어 H⁺를 받을 수 있습니다.<br>pyrrole의 N 전자쌍은 고리를 안정하게 만드는 데(방향족 6개 전자) 쓰이고 있습니다.<br>pyrrole이 H⁺를 받으면 그 안정성이 깨지므로 거의 받지 않습니다."], "C": ["제거는 아민에 CH₃I, Ag₂O, 가열을 써서 알켄을 만듭니다. 자리옮김은 아마이드에 Br₂, NaOH를 써서 아민을 만듭니다.", "떨어지는 –N⁺(CH₃)₃가 덩치가 커서, 염기가 덜 붐비는 쪽의 H를 떼기 때문입니다.", "약한 환원제라서 원래의 알데하이드는 건드리지 않고, 새로 생긴 이미늄만 환원합니다.", "N의 전자쌍이 방향족 고리를 유지하는 데 쓰이고 있기 때문입니다. pyridine의 전자쌍은 남아 있어 염기로 작용합니다."]}, "ch30_0": {"K": ["원자 6개가 둥글게 서서, 결합 세 쌍이 동시에 자리를 바꾸는 반응입니다. 탄소만 있으면 Cope, 산소가 끼면 Claisen입니다."], "W": ["원자에 1~6 번호를 붙이면, 3번과 4번 사이 결합이 끊어지고 1번과 6번 사이에 새 결합이 생깁니다. 이중결합 두 개는 한 칸씩 옮겨갑니다.", "모든 변화가 한 번에 일어나, 중간에 (+)나 (−)를 가진 물질이 생기지 않습니다."], "X": ["Claisen 자리옮김은 마지막에 H가 O로 돌아가 페놀(벤젠 고리에 OH)이 되는 것까지 그려야 합니다."], "E": ["6개 원자가 고리 모양으로 서서 반응합니다.<br>번호 3–4 사이의 단일결합(σ결합)이 끊어지고, 양 끝 1–6 사이에 새 결합이 생깁니다.<br>동시에 이중결합 두 개가 한 칸씩 이동합니다.", "가열하면 O–CH₂ 결합이 끊어지고, allyl 끝 탄소가 벤젠 고리의 O 바로 옆 자리(ortho)에 붙습니다.<br>잠깐 벤젠 고리의 안정성이 깨진 모양(dienone)이 생깁니다.<br>ortho 탄소의 H가 O로 옮겨가 벤젠 고리가 되살아나 o-allylphenol이 됩니다.", "Cope는 페리고리 반응(전자가 고리를 따라 한꺼번에 도는 반응)입니다.<br>결합이 끊기는 일과 생기는 일이 동시에 일어납니다.<br>그래서 중간에 (+), (−), 라디칼 물질이 생기지 않습니다."], "C": ["6개 원자 중에 산소가 있으면 Claisen, 모두 탄소면 Cope입니다.", "중간의 dienone에서 멈추지 말고 페놀까지 그립니다. ortho 자리가 모두 막혀 있으면 한 번 더 자리를 옮겨 반대편(para)으로 갑니다.", "안정성만 보면 1,5-heptadiene 쪽이 유리한 것이 맞습니다. 다만 문제가 “1,5-heptadiene이 자리옮김한 결과”를 물었으므로 3-methyl-1,5-hexadiene을 그립니다."]}, "ch25_26_0": {"K": ["당 두 개를 잇는 결합이 α인지 β인지가 우리 몸에서 소화되는지를 정합니다."], "W": ["환원당은 아노머 탄소(고리를 만들 때 새로 생긴, O 두 개와 붙은 탄소)에 OH가 남아 있는 당입니다. 이 모양을 헤미아세탈이라고 하며, 고리가 열려 알데하이드가 될 수 있습니다.", "sucrose(설탕)는 두 당의 아노머 탄소끼리 묶여 있어 열릴 곳이 없습니다. 그래서 환원당이 아닙니다."], "X": ["maltose와 cellobiose는 결합 방향(α/β)만 다르고 둘 다 환원당입니다."], "E": ["환원당이 되려면 아노머 탄소에 OH가 남아 고리가 열릴 수 있어야 합니다.<br>sucrose는 glucose의 C1과 fructose의 C2, 두 아노머 탄소끼리 결합해 둘 다 잠겼습니다.<br>maltose와 lactose는 한쪽 아노머 탄소가 비어 있어 환원당입니다.", "cellobiose는 glucose 두 개가 β-1,4′(앞 당의 1번과 뒤 당의 4번, β 방향)로 이어진 것입니다.<br>사람의 효소는 α 결합용이라 β 결합을 끊지 못합니다.<br>α-1,4′는 maltose, α-1,6′는 amylopectin의 가지 결합입니다.", "lactose(젖당)는 galactose의 1번 탄소가 glucose의 4번 탄소에 β로 연결된 것입니다.<br>glucose + fructose는 sucrose, glucose 두 개는 maltose·cellobiose입니다.<br>lactose는 glucose 쪽 아노머가 비어 있어 환원당입니다."], "C": ["아노머 탄소에 OH가 남은 곳(헤미아세탈)이 하나라도 있으면 환원당입니다.", "maltose는 glucose 두 개의 α-1,4 결합, lactose는 galactose와 glucose의 β-1,4 결합입니다."]}, "ch25_26_1": {"K": ["D/L은 그림(Fischer 투영식)에서 특정 기가 오른쪽인지 왼쪽인지로 정합니다. 등전점(pI)은 분자의 전체 전하가 0이 되는 pH이고, 두 pKa의 평균으로 구합니다."], "W": ["용액의 pH가 pI보다 낮으면 H⁺가 많아 분자가 H⁺를 더 받으므로 전체 전하가 (+)입니다. 높으면 (−)입니다."], "X": ["D/L은 R/S 표시나 빛이 도는 방향(+/−)과는 별개의 약속입니다."], "E": ["Fischer 투영식은 가장 산화된 탄소(CHO)를 위에 그립니다.<br>CHO에서 가장 먼 키랄 탄소(네 가지 다른 것이 붙은 탄소 중 맨 아래)의 OH가 오른쪽이면 D, 왼쪽이면 L입니다.<br>선광 (+)/(−)는 실험으로 재는 값이라 D/L과 따로입니다.", "pI는 전체 전하가 0인 모양(+와 −가 함께 있는 쯔비터이온)의 앞뒤 pKa를 평균한 값입니다.<br>(2.34 + 9.69) ÷ 2 = 6.015 → 약 6.01.<br>2.34는 COOH의 pKa일 뿐이고, 12.03은 더하기만 하고 나누지 않은 값입니다.", "pH가 pI보다 낮으면 주변에 H⁺가 많습니다.<br>COO⁻도 H⁺를 받아 COOH가 되고, NH₃⁺는 그대로라 전체가 (+)가 됩니다.<br>전기를 걸면(전기영동) (+) 분자는 (−)극으로 움직입니다."], "C": ["D/L은 Fischer 그림에서 기준 탄소의 방향, R/S는 우선순위 규칙, (+)/(−)는 빛이 도는 방향(실험값), α/β는 당 고리에서 아노머 OH의 방향입니다.", "전하가 0인 모양의 바로 앞과 뒤, 두 개입니다. 산성 아미노산은 작은 두 값, 염기성 아미노산은 큰 두 값을 씁니다.", "pH < pI면 (+)전하라 (−)극으로, pH > pI면 (−)전하라 (+)극으로 갑니다."]}}).forEach(([key, d]) => {
  const cut = key.lastIndexOf("_"), c = ORGANIC_DATA.cards[key.slice(0, cut)][+key.slice(cut + 1)];
  c.k = d.K[0]; c.w = d.W; c.x = d.X[0];
  ORGANIC_DATA.check[key].forEach((q, i) => q.why = d.E[i]);
  (ORGANIC_DATA.confuse[key] || []).forEach((p, i) => p[1] = d.C[i]);
});

// 2026-12-06 27장 지질 개념 카드·확인문제 (교재 족보형 정리본 27-01~27-09 기준)
ORGANIC_DATA.units.push({
  id: "ch27",
  title: "27장 · 지질 (지방·비누·인지질·터펜·스테로이드)",
  subtitle: "비누화, 포화/불포화·수소화, 마이셀, 인지질·세포막, 프로스타글란딘, 터펜, 스테로이드",
  easyIntro: "지질은 <b>물에 잘 안 녹고 기름에 잘 녹는 생체분자</b>의 모임입니다. 이 단원은 새 반응을 외우는 곳이 아니라, 앞에서 배운 에스터 가수분해(21장)와 이중결합·의자 형태 지식이 <b>생체분자에서 어떻게 쓰이는지</b> 보는 곳입니다. 지금까지 기출에는 나오지 않았으므로 서술형 대비로 가볍게 훑어 두면 됩니다.",
  textbookPages: "27장 p.1010~1035",
  coreReactions: []
});
ORGANIC_DATA.cards.ch27 = [
 {n:"지방(트라이아실글리세롤)과 비누화", b:"교재 27-1·27-2", q:"", flows:[{h:"NaOH 가수분해(비누화)", f:"트라이아실글리세롤 (글리세롤에 지방산 3개가 에스터로 붙은 분자)", r:"NaOH, H₂O, 가열", t:"글리세롤 1분자 + 지방산 나트륨염 3분자 (= 비누)"}],
  k:"지방은 [a:글리세롤] 하나에 [a:지방산] 세 개가 에스터 결합으로 붙은 분자이고, NaOH로 끓이면 에스터 세 개가 모두 끊어져 글리세롤과 비누(지방산의 나트륨염)가 됩니다.",
  w:["에스터 가수분해는 21장에서 배운 것과 똑같습니다. [n:OH⁻]가 에스터의 C=O 탄소(전자가 부족한 곳)를 공격해 사면체 중간체를 만들고, 그다음 [e:알콕사이드 쪽(글리세롤 O)]이 떨어져 나갑니다.","떨어져 나가 카복실산이 된 분자는 곧바로 염기에 H⁺를 빼앗겨 카복실산 음이온(RCO₂⁻)이 됩니다. 이 마지막 산–염기 반응 때문에 역반응이 일어나지 않아 반응이 끝까지 갑니다.","에스터가 3개이므로 같은 반응이 3번 일어나 지방산 음이온 3개와 글리세롤 1개가 나옵니다."],
  x:"‘비누’는 지방산 자체(RCOOH)가 아니라 <b>지방산의 염(RCO₂⁻ Na⁺)</b>입니다. 산성 조건에서 가수분해하면 비누가 아니라 지방산이 나옵니다."},
 {n:"포화·불포화 지방산과 수소화", b:"교재 27-1", q:"", flows:[{h:"촉매 수소화", f:"oleic acid (시스 C=C 1개, C18)", r:"H₂, Ni(또는 Pd)", t:"stearic acid (포화, C18)"}],
  k:"[a:포화] 지방산은 사슬이 곧아 촘촘히 쌓여 녹는점이 높고, [a:시스 불포화] 지방산은 사슬이 꺾여 덜 촘촘해 녹는점이 낮습니다.",
  w:["포화 지방산은 C=C가 없어 사슬이 곧게 뻗습니다. 곧은 막대는 결정에서 빈틈없이 쌓이므로 떼어 내려면 열이 많이 필요합니다 → 녹는점↑ (동물성 지방, 상온에서 고체).","시스 C=C는 사슬을 꺾어 놓습니다. 꺾인 분자는 촘촘히 쌓이지 못해 서로 끌어당기는 힘이 약합니다 → 녹는점↓ (식물성 기름, 상온에서 액체).","같은 탄소 수에서는 C=C가 많을수록 녹는점이 낮습니다. stearic(포화) 69 °C > oleic(C=C 1개) 13 °C > linoleic(C=C 2개) −12 °C.","수소화는 C=C에 H₂를 붙여 포화시키는 반응입니다. 기름을 고체로 만들려고 부분 수소화를 하면, 남은 C=C 일부가 시스에서 <b>트랜스</b>로 바뀌는 부작용이 생깁니다."],
  x:"glyceryl tripalmitate(팔미트산, 포화)와 glyceryl trioleate(올레산, 시스 불포화)를 비교하면 <b>tripalmitate의 녹는점이 더 높습니다</b>. 트랜스 지방은 사슬이 곧아 포화지방처럼 행동하며 혈중 콜레스테롤을 높입니다."},
 {n:"비누의 마이셀과 경수", b:"교재 27-2", q:"", flows:[],
  k:"비누 분자는 [a:극성 머리](–CO₂⁻, 물을 좋아함) 하나와 [a:비극성 꼬리](탄화수소, 기름을 좋아함) 하나로 되어 있어, 기름때를 꼬리 쪽으로 감싸고 머리는 물 쪽을 향한 공 모양(마이셀)을 만듭니다.",
  w:["꼬리(탄화수소 사슬)는 물과 섞이지 않고 기름때와는 잘 섞입니다. 그래서 여러 비누 분자가 꼬리를 안쪽으로 모아 기름때를 가운데에 감쌉니다.","머리(–CO₂⁻)는 전하가 있어 물과 잘 어울리므로 공의 바깥 표면에서 물을 향합니다. 이렇게 기름때가 물에 뜬 공 안에 갇혀 물과 함께 씻겨 나갑니다.","경수(Mg²⁺·Ca²⁺·Fe³⁺가 많이 든 물)에서는 이 금속 이온이 비누의 카복실레이트와 결합해 물에 안 녹는 염(비누 찌꺼기)을 만듭니다. 비누가 마이셀을 만들기 전에 침전해 버리므로 세척력이 떨어집니다.","합성 세제(알킬벤젠설폰산염)는 설폰산염이 Ca²⁺ 등과 침전하지 않아 경수에서도 쓸 수 있습니다."],
  x:"세척력이 떨어지는 이유는 ‘비누가 분해돼서’가 아니라 <b>금속 이온과 불용성 염을 만들어 침전하기 때문</b>입니다."},
 {n:"인지질과 세포막", b:"교재 27-3", q:"", flows:[],
  k:"[a:글리세로인지질]은 글리세롤 뼈대에 지방산 2개와 인산기가 붙은 분자이고, 극성 머리는 바깥(물), 비극성 꼬리는 안쪽으로 모여 세포막의 이중층을 만듭니다.",
  w:["글리세로인지질(phosphatidylcholine, phosphatidylethanolamine 등): 글리세롤의 C1, C2에는 지방산이 에스터로, C3에는 인산 다이에스터(–OPO₃⁻–OCH₂CH₂N⁺…)가 붙습니다. 지방산 2개는 비극성 꼬리, 인산 쪽은 극성 머리입니다.","스핑고미엘린은 글리세롤 대신 <b>스핑고신</b>이라는 아미노알코올을 뼈대로 하고, 지방산은 에스터가 아니라 <b>아마이드 결합</b> 1개로 붙습니다.","세포막: 극성 머리는 안쪽 물과 바깥 물을 향하고, 비극성 꼬리 둘은 서로 마주보며 안쪽에 모입니다. 그래서 머리–꼬리·꼬리–머리 두 겹(지질 이중층)이 됩니다."],
  x:"글리세로인지질 = 글리세롤 + 지방산 <b>2개</b> + 인산, 트라이아실글리세롤(지방) = 글리세롤 + 지방산 <b>3개</b>. 스핑고미엘린의 지방산은 <b>아마이드</b>로 붙습니다."},
 {n:"프로스타글란딘과 아스피린", b:"교재 27-4", q:"", flows:[{h:"1단계 (PGH₂ 합성)", f:"arachidonic acid (C20 지방산)", r:"COX (PGH₂ 합성효소, O₂ 2분자)", t:"PGG₂ → PGH₂"},{h:"2단계 (개별 전환)", f:"PGH₂", r:"별도 효소 (예: PGE 합성효소 등)", t:"PGE₂·PGF₂α 등"}],
  k:"프로스타글란딘은 [a:arachidonic acid](탄소 20개 지방산)에서 [a:COX(PGH₂ 합성효소)]가 PGG₂를 거쳐 PGH₂를 만들고, 이어서 별도 효소가 PGH₂를 PGE₂ 등으로 바꿉니다. 아스피린·NSAID는 COX를 막아 염증·열·통증을 줄입니다.",
  w:["COX(cyclooxygenase, PGH₂ 합성효소)는 arachidonic acid에 O₂ 두 분자를 넣어 고리를 만들어 PGG₂를 만들고 이를 PGH₂로 바꿉니다. 그다음 PGH₂를 PGE₂ 등 개별 프로스타글란딘으로 바꾸는 단계는 PGE 합성효소 같은 별도의 효소가 맡습니다.","아스피린·NSAID(비스테로이드 소염제)는 COX의 작용 부위를 막습니다. 효소가 막히면 PGH₂와 그 뒤의 프로스타글란딘이 줄어들어 항염·해열·진통 효과가 납니다.","COX-1은 위 점막 보호 같은 정상 기능에, COX-2는 염증 때 새로 만들어지는 효소입니다. 그래서 염증만 줄이려고 COX-2만 막는 약을 만들었습니다."],
  x:"출발물질은 <b>arachidonic acid</b>, PGH₂까지 만드는 효소는 <b>COX(PGH₂ 합성효소)</b>, PGH₂→PGE₂ 전환은 <b>별도 효소(PGE 합성효소 등)</b>입니다. 아스피린은 프로스타글란딘을 ‘없애는’ 것이 아니라 <b>COX를 막아</b> 생성을 줄입니다."},
 {n:"터펜과 아이소프렌 규칙", b:"교재 27-5", q:"", flows:[],
  k:"터펜은 [a:아이소프렌 단위(탄소 5개)]를 머리–꼬리로 이어 붙여 만든 분자이고, 단위가 몇 개인지로 모노·세스퀴·다이 등으로 부릅니다.",
  w:["아이소프렌 단위 수에 따라: C10 모노터펜(2개), C15 세스퀴터펜(3개), C20 다이터펜(4개), C30 트라이터펜(6개, squalene·lanosterol), C40 테트라터펜(8개, β-carotene).","재료는 isopentenyl diphosphate(IPP)와 dimethylallyl diphosphate(DMAPP)입니다. 둘 다 아세테이트 3분자에서 mevalonate 경로로 몸 안에서 만들어집니다.","연결 반응: DMAPP는 이탈기(diphosphate)가 떨어져 [e:알릴 양이온(전자 부족)]이 되고, IPP의 [n:C=C(전자 풍부)]가 이를 공격해 붙습니다 → geranyl diphosphate(C10). 같은 방식으로 한 단위씩 늘려 farnesyl(C15) 등이 됩니다.","limonene 같은 분자는 탄소 10개 안에서 5개씩 두 덩어리(머리–꼬리)를 찾아 표시하면 모노터펜임을 알 수 있습니다."],
  x:"탄소 수를 <b>단위 수가 아니라 5의 배수</b>로 외우면 틀리기 쉽습니다. C10=2단위, C15=3단위, C20=4단위, C30=6단위, C40=8단위입니다. 친핵체는 IPP, 친전자체는 DMAPP입니다."},
 {n:"스테로이드의 고리 구조", b:"교재 27-6", q:"", flows:[],
  k:"스테로이드는 [a:네 고리(A·B·C는 6원환, D는 5원환)]가 붙은 뼈대이고, 고리 사이 접합은 대부분 트랜스라 평평하고 단단합니다.",
  w:["네 고리는 모두 의자 형태입니다(D는 5원환). B–C, C–D 접합은 항상 트랜스입니다.","A–B 접합은 흔히 트랜스(C19의 CH₃가 위 β, C5의 H가 아래 α)이고, 시스인 경우(C19 CH₃와 C5–H 둘 다 β)도 있습니다.","트랜스로 이어진 고리들은 한 고리가 뒤집히면 이웃 고리도 따라야 해서 사실상 <b>고리 뒤집기가 불가능</b>하고, 그 결과 평평하고 단단한 구조가 됩니다.","β는 고리 면 위쪽(굵은 쐐기선), α는 아래쪽(점선)입니다. 콜레스테롤의 C3–OH는 <b>수평방향(equatorial)</b>으로 놓여 가장 안정합니다."],
  x:"‘A–B 접합이 항상 트랜스’는 틀립니다. <b>B–C, C–D만 항상 트랜스</b>이고 A–B는 트랜스·시스 둘 다 있습니다. α와 β를 위·아래와 바꿔 쓰지 않도록 주의하세요."},
 {n:"라노스테롤 → 콜레스테롤", b:"교재 27-7", q:"", flows:[{h:"3가지 변화", f:"lanosterol (C30)", r:"몸 안 효소 여러 단계", t:"cholesterol (C27)"}],
  k:"콜레스테롤은 squalene → 2,3-oxidosqualene → lanosterol을 거쳐 만들어지며, lanosterol에서 콜레스테롤로 갈 때는 [a:메틸기 3개 제거], [a:이중결합 이동], [a:곁사슬 이중결합 환원] 세 가지가 일어납니다.",
  w:["① 메틸기(–CH₃) 3개 제거: C4에서 2개, C14에서 1개가 떨어져 탄소 30개가 27개가 됩니다.","② 고리 안의 이중결합이 C8=C9에서 C5=C6으로 옮겨 갑니다.","③ 곁사슬 끝의 C24=C25 이중결합이 환원되어 단일결합이 됩니다.","큰 줄기: 트라이터펜 squalene(C30)이 산화되어 2,3-oxidosqualene이 되고, 양이온으로 연쇄 고리화하면서 H⁻와 CH₃가 이웃 자리로 옮겨 가 lanosterol이 만들어집니다."],
  x:"lanosterol은 탄소 30개(트라이터펜), cholesterol은 탄소 27개입니다. 세 가지 변화를 각각 <b>어디서(C4·C14 / C8→C5 / C24=C25)</b> 일어나는지까지 같이 외우세요."}
];
Object.assign(ORGANIC_DATA.check, {
 ch27_0: [
  {q:"glyceryl tristearate를 NaOH 수용액으로 가열해 가수분해하면 생기는 것은?", a:"glycerol과 stearate 나트륨염(비누) 3분자", x:["glycerol과 stearic acid 3분자", "stearyl alcohol 3분자와 인산"], why:"에스터 3개가 모두 염기에서 가수분해됩니다.<br>떨어진 카복실산은 곧바로 염기에 H⁺를 주어 카복실산 음이온(비누)이 됩니다."},
  {q:"트라이아실글리세롤 1분자가 완전히 비누화되면 비누 분자는 몇 개 생기는가?", a:"3개", x:["1개", "2개"], why:"글리세롤에는 지방산이 에스터로 3개 붙어 있습니다.<br>에스터가 끊어질 때마다 비누 1분자가 나오므로 모두 3분자입니다."}],
 ch27_1: [
  {q:"glyceryl tripalmitate(포화)와 glyceryl trioleate(시스 C=C) 중 녹는점이 더 높은 것은?", a:"tripalmitate", x:["trioleate", "둘이 같다"], why:"포화 사슬은 곧아서 촘촘히 쌓이므로 떼어 내는 데 열이 더 필요합니다.<br>시스 C=C는 사슬을 꺾어 촘촘히 쌓이지 못해 녹는점이 낮아집니다."},
  {q:"oleic acid(시스 C18:1)를 H₂, Ni로 완전 수소화한 생성물은?", a:"stearic acid (포화 C18)", x:["linoleic acid", "elaidic acid(트랜스)"], why:"수소화는 C=C 자리에 H₂를 붙여 단일결합으로 만듭니다.<br>탄소 수는 그대로 18개이고 포화된 stearic acid가 됩니다."},
  {q:"부분 수소화에서 트랜스 지방이 생기는 까닭은?", a:"남은 시스 C=C가 트랜스로 이성질화되기 때문", x:["새 C=C가 만들어지기 때문", "에스터 결합이 끊어지기 때문"], why:"부분 수소화 도중 C=C가 일부는 H₂를 받지 못하고 남습니다.<br>그중 일부가 시스에서 더 안정한 트랜스로 바뀌며, 트랜스 지방은 혈중 콜레스테롤을 높입니다."}],
 ch27_2: [
  {q:"비누가 마이셀을 만들 때 기름때는 어디에 들어가는가?", a:"비극성 꼬리가 모인 마이셀 안쪽", x:["극성 머리가 모인 바깥 표면", "물 속에 그대로 떠 있다"], why:"기름때는 비극성이라 비극성 꼬리와 잘 섞입니다.<br>극성 머리(–CO₂⁻)는 바깥에서 물을 향해 마이셀이 물에 퍼지게 합니다."},
  {q:"경수에서 비누의 세척력이 떨어지는 이유는?", a:"Ca²⁺·Mg²⁺ 등과 물에 안 녹는 염(비누 찌꺼기)을 만들어 침전하기 때문", x:["비누의 에스터가 가수분해되기 때문", "물의 pH가 너무 낮아 마이셀이 커지기 때문"], why:"경수의 금속 이온이 비누의 카복실레이트와 결합해 불용성 염이 됩니다.<br>비누가 마이셀을 만들기 전에 침전해 버립니다."}],
 ch27_3: [
  {q:"글리세로인지질과 트라이아실글리세롤(지방)의 구조 차이는?", a:"인지질은 지방산 2개 + 인산, 지방은 지방산 3개", x:["인지질은 지방산이 없다", "지방은 인산을 가진다"], why:"글리세롤의 C1, C2에 지방산이 붙는 것은 같습니다.<br>C3에 인산 다이에스터가 붙으면 인지질, 지방산이 붙으면 지방입니다."},
  {q:"스핑고미엘린의 뼈대와 지방산 결합 종류는?", a:"스핑고신 뼈대, 지방산은 아마이드 결합", x:["글리세롤 뼈대, 지방산은 에스터 결합", "스핑고신 뼈대, 지방산은 에스터 결합"], why:"스핑고미엘린은 글리세롤 대신 스핑고신(아미노알코올)을 뼈대로 씁니다.<br>스핑고신의 NH₂에 지방산이 붙으므로 아마이드 결합입니다."},
  {q:"세포막 지질 이중층에서 비극성 꼬리는 어디에 모이는가?", a:"막 안쪽(두 층 사이)", x:["막 바깥 물 쪽", "막 한쪽 면에만"], why:"꼬리는 물을 싫어해 물에서 먼 안쪽으로 모입니다.<br>극성 머리는 양쪽 바깥 물을 향합니다."}],
 ch27_4: [
  {q:"프로스타글란딘 생합성의 출발물질과 PGH₂를 만드는 핵심 효소는?", a:"arachidonic acid, COX (PGH₂ 합성효소)", x:["cholesterol, HMG-CoA 환원효소", "squalene, 라노스테롤 합성효소"], why:"COX(cyclooxygenase, PGH₂ 합성효소)가 arachidonic acid에 O₂ 2분자를 넣어 PGG₂를 거쳐 PGH₂를 만듭니다.<br>이후 PGH₂가 PGE₂ 등 개별 프로스타글란딘으로 바뀌는 단계는 PGE 합성효소 같은 별도의 효소가 담당합니다."},
  {q:"아스피린·NSAID의 작용 부위와 효과는?", a:"COX를 억제 → 프로스타글란딘↓ → 항염·해열·진통", x:["프로스타글란딘 수용체를 활성화 → 염증↑", "arachidonic acid를 분해 → 염증↓"], why:"약이 효소 COX를 막아 프로스타글란딘이 만들어지지 못하게 합니다.<br>COX-2만 선택적으로 막는 약도 있습니다."}],
 ch27_5: [
  {q:"geraniol(C10)은 어떤 터펜인가?", a:"모노터펜 (아이소프렌 단위 2개)", x:["세스퀴터펜 (3개)", "다이터펜 (4개)"], why:"아이소프렌 단위 하나가 탄소 5개입니다.<br>C10은 단위 2개이므로 모노터펜입니다."},
  {q:"squalene(C30)은 몇 개의 아이소프렌 단위로 이뤄진 터펜인가?", a:"6개 (트라이터펜)", x:["3개", "8개"], why:"30 ÷ 5 = 6단위입니다.<br>C30 터펜을 트라이터펜이라 하며 lanosterol의 전구체입니다."},
  {q:"터펜의 두 기본 재료 IPP와 DMAPP 중 친핵체로 작용하는 것은?", a:"IPP (C=C가 전자를 내어 공격)", x:["DMAPP (알릴 양이온)", "둘 다 친핵체"], why:"DMAPP는 이탈기가 빠져 전자가 부족한 알릴 양이온이 됩니다.<br>IPP의 C=C가 전자를 내어 이를 공격해 C–C 결합을 만듭니다."}],
 ch27_6: [
  {q:"스테로이드의 항상 트랜스인 접합은?", a:"B–C와 C–D 접합", x:["A–B 접합만", "모든 접합이 시스 또는 트랜스 둘 다 가능"], why:"B–C와 C–D는 항상 트랜스이고, A–B는 트랜스가 흔하지만 시스도 있습니다."},
  {q:"cholesterol의 C3–OH는 의자 형태에서 어디에 놓이는가?", a:"수평방향(equatorial)", x:["축방향(axial)", "고리 밖으로 휘어진 자리"], why:"수평방향이 이웃 H와의 입체 반발이 적어 더 안정합니다."}],
 ch27_7: [
  {q:"lanosterol → cholesterol에서 일어나는 변화가 아닌 것은?", a:"고리 A가 6원환에서 5원환으로 바뀐다", x:["메틸기 3개가 제거된다", "곁사슬의 C24=C25가 환원된다"], why:"고리 크기는 변하지 않습니다.<br>변하는 것: 메틸 3개 제거(C4의 2개, C14의 1개), C8=C9 → C5=C6 이동, 곁사슬 C24=C25 환원."},
  {q:"lanosterol에서 cholesterol로 갈 때 탄소 수는 어떻게 바뀌는가?", a:"30개 → 27개 (메틸 3개 제거)", x:["30개 → 30개", "27개 → 30개"], why:"C4의 메틸 2개와 C14의 메틸 1개가 떨어져 3개가 줄어듭니다."}]
});
Object.assign(ORGANIC_DATA.confuse, {
 ch27_0: [["지방을 산으로 가수분해하면?", "비누가 아니라 지방산(RCOOH)과 글리세롤이 나옵니다. 비누는 염기(NaOH)로 가수분해할 때만 나옵니다."]],
 ch27_1: [["녹는점이 높은 쪽은 포화와 불포화 중 어느 쪽인가요?", "포화입니다. 곧은 사슬이 촘촘히 쌓이기 때문이고, 시스 C=C가 많을수록 사슬이 꺾여 녹는점이 낮아집니다."]],
 ch27_2: [["비누와 합성 세제는 무엇이 다른가요?", "둘 다 비극성 꼬리와 극성 머리를 갖고 마이셀을 만듭니다. 다만 비누의 카복실레이트는 Ca²⁺ 등과 침전하고, 합성 세제의 설폰산염은 침전하지 않아 경수에서도 씁니다."]],
 ch27_3: [["지방과 인지질의 가장 큰 차이는?", "글리세롤 C3에 지방산이 붙으면 지방, 인산이 붙으면 인지질입니다. 그래서 인지질은 한쪽 끝이 극성 머리가 됩니다."]],
 ch27_4: [["COX-1과 COX-2의 차이는?", "COX-1은 평소 정상 기능(위 점막 보호 등), COX-2는 염증 때 새로 만들어지는 효소입니다."]],
 ch27_5: [["C10·C15·C20·C30·C40 터펜 이름은?", "모노(2단위) · 세스퀴(3단위) · 다이(4단위) · 트라이(6단위) · 테트라(8단위)입니다."]],
 ch27_6: [["β와 α는 어느 쪽인가요?", "β는 고리 면 위(굵은 선), α는 아래(점선)입니다."]],
 ch27_7: [["lanosterol과 cholesterol 중 탄소가 더 많은 것은?", "lanosterol(30개)입니다. 메틸 3개가 떨어져 cholesterol(27개)이 됩니다."]]
});
Object.assign(ORGANIC_DATA.cardPractice, {"ch27_0": ["27-01"], "ch27_1": ["27-02", "27-03"], "ch27_2": ["27-04"], "ch27_3": ["27-05"], "ch27_4": ["27-06"], "ch27_5": ["27-07"], "ch27_6": ["27-08"], "ch27_7": ["27-09"]});
Object.assign(ORGANIC_DATA.examTag, {"ch27_0": ["n", "교재 27-1·27-2"], "ch27_1": ["n", "교재 27-1"], "ch27_2": ["n", "교재 27-2"], "ch27_3": ["n", "교재 27-3"], "ch27_4": ["n", "교재 27-4"], "ch27_5": ["n", "교재 27-5"], "ch27_6": ["n", "교재 27-6"], "ch27_7": ["n", "교재 27-7"]});
// === 구조식 그림 색인 (만들기_구조식그림.py로 생성) ===
ORGANIC_DATA.mols = {"1,3-다이케톤": "img/mol/m001.svg", "β-케토 에스터": "img/mol/m002.svg", "6원환 β-케토 에스터": "img/mol/m003.svg", "말론산 다이에스터": "img/mol/m004.svg", "α-메틸 말론산 에스터": "img/mol/m005.svg", "β-하이드록시 알데하이드": "img/mol/m006.svg", "1,5-다이케톤": "img/mol/m007.svg", "cyclohexanone": "img/mol/m008.svg", "2-cyclohexenone": "img/mol/m009.svg", "2,2,6,6-tetrabromocyclohexanone": "img/mol/m010.svg", "cyclohexanol": "img/mol/m011.svg", "CH₃I": "img/mol/m012.svg", "(CH₃)₃C–Br": "img/mol/m013.svg", "bromobenzene": "img/mol/m014.svg", "2-methylcyclohexanone": "img/mol/m015.svg", "2,6-dimethylcyclohexanone": "img/mol/m016.svg", "2,2-dimethylcyclohexanone": "img/mol/m017.svg", "1,2-dimethylcyclohexanol": "img/mol/m018.svg", "2-pentanone": "img/mol/m019.svg", "bromoethane": "img/mol/m020.svg", "1-bromopropane": "img/mol/m021.svg", "bromomethane": "img/mol/m022.svg", "2,5-hexanedione": "img/mol/m023.svg", "2,6-heptanedione": "img/mol/m007.svg", "3-methyl-2-cyclopentenone": "img/mol/m025.svg", "3-methyl-2-cyclohexenone": "img/mol/m026.svg", "cycloheptanone": "img/mol/m027.svg", "diethyl heptanedioate": "img/mol/m028.svg", "benzaldehyde": "img/mol/m029.svg", "acetone": "img/mol/m030.svg", "dibenzalacetone": "img/mol/m031.svg", "benzoin": "img/mol/m032.svg", "benzyl alcohol": "img/mol/m033.svg", "벤조산": "img/mol/m034.svg", "aniline": "img/mol/m035.svg", "1-bromo-2-phenylethane": "img/mol/m036.svg", "2-phenylethylamine": "img/mol/m037.svg", "benzyl bromide": "img/mol/m038.svg", "pyridine": "img/mol/m039.svg", "pyrrole": "img/mol/m040.svg", "Ar–CN": "img/mol/m041.svg", "Ar–NH–CN": "img/mol/m042.svg", "Ar–OH": "img/mol/m043.svg", "allyl phenyl ether": "img/mol/m044.svg", "o-allylphenol": "img/mol/m045.svg", "m-allylphenol": "img/mol/m046.svg", "phenol": "img/mol/m043.svg", "propene": "img/mol/m048.svg", "(2E,4Z,6E)-2,4,6-octatriene": "img/mol/m049.svg", "diethyl maleate": "img/mol/m050.svg", "5-methylcyclopentadiene": "img/mol/m051.svg", "cysteine": "img/mol/m052.svg", "serine": "img/mol/m053.svg", "lysine": "img/mol/m054.svg", "glycine": "img/mol/m055.svg", "alanine": "img/mol/m056.svg", "tyrosine": "img/mol/m057.svg", "pyruvic acid": "img/mol/m058.svg", "lactic acid": "img/mol/m059.svg", "DCC": "img/mol/m060.svg", "butanoic acid": "img/mol/m061.svg", "2-bromobutanoic acid": "img/mol/m062.svg", "4-bromobutanoic acid": "img/mol/m063.svg", "butanoyl bromide": "img/mol/m064.svg", "C=C에 CH₃가 붙은 쪽 (치환이 더 많음)": "img/mol/m065.svg", "CH₃에서 먼 쪽 C=C": "img/mol/m066.svg", "2,4-pentanedione": "img/mol/m001.svg", "butanal": "img/mol/m068.svg", "2-ethyl-3-hydroxyhexanal": "img/mol/m069.svg", "4-hydroxyoctanal": "img/mol/m070.svg", "acetaldehyde": "img/mol/m071.svg", "ethyl formate": "img/mol/m072.svg", "ethyl acetate": "img/mol/m073.svg", "ethyl propanoate": "img/mol/m074.svg", "2-formylcyclohexanone": "img/mol/m075.svg", "ethyl cyclohexanecarboxylate": "img/mol/m076.svg", "cyclohexylmethanol": "img/mol/m077.svg", "cyclohexylamine": "img/mol/m078.svg", "p-nitroaniline": "img/mol/m079.svg", "p-methylaniline": "img/mol/m080.svg", "phenyl isothiocyanate": "img/mol/m081.svg", "ninhydrin": "img/mol/m082.svg", "BrCH₂CO₂Et": "img/mol/m083.svg", "PhCH₂Br": "img/mol/m038.svg", "acetamidomalonate": "img/mol/m085.svg", "aspartic acid": "img/mol/m086.svg", "geraniol": "img/mol/m087.svg", "propanal": "img/mol/m088.svg", "CH₃CH₂CHO": "img/mol/m088.svg", "CH₃COCH₃": "img/mol/m030.svg", "CH₃COOCH₂CH₃": "img/mol/m073.svg", "(CH₃)₂NH": "img/mol/m092.svg", "CH₃CHO": "img/mol/m071.svg"};
