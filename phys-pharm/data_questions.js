// 약품물리화학2 기말 족보 180문항 전수 데이터 (data_questions.js)
window.PHYS_QUESTIONS = [
  {
    "id": "ch16_21_6",
    "ch": 16,
    "code": "21-6",
    "group": "단백질의 1~4차 구조 · 변성",
    "freq": 1,
    "ppt": "S4 · S18 · S24",
    "type": "multi",
    "stem": "단백질에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "1차 구조는 아미노산의 순차적 연결상태이다.",
      "1차 구조에는 알파헬릭스 구조와 베타 병풍구조가 있다.",
      "단백질이 활성을 가지기 위해서는 unfolding 상태로 있어야 한다.",
      "단백질의 2, 3, 4차 구조는 디설피드 결합 외에는 공유결합이 아닌 약한 수소결합이기 때문에 입체구조는 열이나 pH, 이온 강도, 산 화환원전위 등 물리화학적 충격에 약하다.",
      "단백질 변성이 되더라도 단백질의 입체적 구조는 유지된다."
    ],
    "answers": [
      0,
      3
    ],
    "answerText": "1), 4)",
    "choiceNotes": {
      "0": "○ 1차 구조 = 아미노산 서열(순차적 연결). (S4)",
      "1": "✕  α-helix, β-sheet는 2차 구조이다.",
      "2": "✕  활성을 가지려면 folding(접힌 고유 구조) 상태를 유지해야 한다. unfolding은 변성 상태.",
      "3": "○ 2~4차 구조는 디설피드 결합을 제외하면 약한 수소결합 위주 → 물리화학적 충격에 약함. (S4, S18)",
      "4": "✕  변성 = 고유 입체구조가 풀리는 것이므로 유지되지 않는다."
    },
    "exp": [],
    "conceptNote": [
      "단백질 구조의 위계 (PPT S4)",
      "• 1차 구조 : 20가지 필수아미노산이 펩타이드 결합으로 연결된 순서(서열). N-말단 → C-말단 순으로 번호를 붙인다.",
      "• 2차 구조 : 골격의 수소결합으로 생기는 국소 구조 — α-helix, β-sheet, turn, random coil",
      "• 3차 구조 : 한 사슬 전체의 입체 접힘. 곁사슬 상호작용 + 디설피드(S–S) 결합으로 고정",
      "• 4차 구조 : 여러 사슬(subunit)의 회합 — homo-oligomer(같은 사슬) / hetero-oligomer(다른 사슬)",
      "• 2~4차 구조는 주로 약한 수소결합(2~7 kcal/mol)으로 유지 → 공유결합(50~150 kcal/mol)보다 훨씬 약해서 열,",
      "pH, 이온강도, 산화환원 전위에 민감하다. (PPT S4, S24)",
      "• Protein folding : 수소결합 등으로 2차·3차 구조를 이루는 것. 활성을 가지려면 고유한 folding 상태를 유지해야 한",
      "다.",
      "• 단백질 변성(denaturation) : 고유한 입체 구조가 풀리는 것 → 활성 소실. 그래서 바이오 의약품은 생산·취급·유통",
      "이 저분자 의약품보다 까다롭다."
    ],
    "easy": [
      "2~4차 구조가 약한 수소결합으로 유지된다 → 그래서 열·pH·이온강도·산화환원 전위에 쉽게 무너진다(변성). 이",
      "한 줄이 이 단원 전체(분석·분해·제제 설계)의 출발점이다.",
      "헷갈림 주의: α-helix·β-sheet는 2차 구조, 디설피드 결합은 3차 구조의 대표적 공유결합.",
      "프리포뮬레이션 = 제형을 만들기 전에 원료의 성질을 미리 파악하는 단계. 바이오는 입체구조가 약해 스케일업 후에",
      "도 같은 구조인지 계속 확인해야 한다.",
      "생기는 이질체: 말단 절단, 탈아미드화·산화, 이황화 결합 꼬임, 응집체.",
      "수소결합(2~7 kcal/mol)은 공유결합(50~150)보다 훨씬 약하다 → 그래서 \"온도 올려서 빨리 분해시켜 보는\" 가속",
      "안정성 시험을 그대로 쓰기 어렵다.",
      "응집의 위험 = 활성 소실 + 주사 시 혈관 막힘 + 세포독성·면역원성."
    ],
    "prof": [
      "저분자는 온도가 오르면 반응 속도도 오른다는 가속안정성 시험을 쓰지만, 바이오의약품은 온도·pH·이온강도에 너",
      "무 민감해 그대로 적용하기 어렵다."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch16_21_7",
    "ch": 16,
    "code": "21-7 = 22-23",
    "group": "안티센스 · siRNA/miRNA · DNA(유전자 치료) · 앱타머",
    "freq": 2,
    "ppt": "S12",
    "type": "multi",
    "stem": "핵산의약품에 대해 옳은 것을 모두 고르시오.",
    "options": [
      "miRNA보다 siRNA는 mRNA와 많이 겹치므로 겹치는 mRNA수가 많다.",
      "목표 RNA를 억제하는 것의 이름이 안티센스 RNA이다.",
      "친수성 DNA는 세포에 흡수되기가 쉽다.",
      "VEGF에 대한 폴리에틸렌글리콜과 결합한 제품이 허용되었다.",
      "플라스미드에 결합한 DNA는 음이온 고분자와 넣으면 더 좋다."
    ],
    "answers": [
      1,
      3
    ],
    "answerText": "2), 4)",
    "choiceNotes": {
      "0": "✕  반대로 서술. miRNA가 표적 mRNA가 많고, siRNA는 정확히 상보적인 mRNA만 공략한다.",
      "1": "○ 표적 mRNA에 상보적으로 결합해 발현을 억제하는 단일가닥 RNA = 안티센스 RNA",
      "2": "✕  친수성(강한 음전하) DNA는 세포막(지질)을 통과하기 어렵다 → 세포 내 전달이 가장 큰 난제",
      "3": "○ Pegaptanib(Macugen®) : VEGF aptamer + PEG",
      "4": "✕  DNA가 음전하이므로 양이온 고분자(PEI 등)와 복합체를 만들어야 전달이 좋아진다."
    },
    "exp": [],
    "conceptNote": [
      "핵산 의약품 4가지 (PPT S12)",
      "• Antisense RNA : 표적 mRNA에 상보적인 단일가닥 RNA → 결합해 단백질 발현을 억제. 허가 예 :",
      "fomivirsen(Vitravene®, CMV 망막염), mipomersen(Kynamro®), nusinersen(Spinraza®, SMA). 한계 : 친수성",
      "거대분자라 세포 내 전달이 어렵고 뉴클레이즈에 분해됨.",
      "• Small RNA (RNAi) : 21~23 nt 이중가닥 RNA가 세포에 들어가 단일가닥으로 풀린 뒤 표적 mRNA와 결합.",
      "– miRNA : 부분적으로만 상보적 → 표적 mRNA가 많다",
      "– siRNA : 정확히 상보적인 mRNA만 공략 → 표적이 적고 특이적",
      "• DNA(유전자 치료) : 치료 단백질 유전자를 세포에 도입. 바이러스 벡터(레트로바이러스는 독성 문제 → adenovirus,",
      "AAV가 후보) 또는 플라스미드(원형 이중나선, 대량 생산 용이, 독성 적음). 플라스미드는 음전하이므로 양이온성 지질·",
      "고분자(예: polyethylenimine)와 복합체를 만들어 세포 전달 효율을 높인다.",
      "• Aptamer : 15~60 nt의 DNA/RNA가 표적 단백질·당 등에 선택적 결합. Pegaptanib(Macugen®) = VEGF 앱타머",
      "+ PEG 결합, 노인성 황반변성 치료제로 허가."
    ],
    "easy": [
      "안티센스 = 단일가닥 RNA가 mRNA에 붙어 단백질 생성을 막음.",
      "miRNA vs siRNA: miRNA는 대충 맞는 mRNA 여러 개를 공략(표적 多), siRNA는 정확히 상보적인 하나만 공략.",
      "DNA는 친수성·음전하라 세포막을 못 지나감 → 바이러스 벡터(AAV 등)나 양이온성 지질·고분자와 복합체로 전달.",
      "Pegaptanib(Macugen) = VEGF 앱타머 + PEG → 노인성 황반변성. 족보에 그대로 나온 문장."
    ],
    "prof": [
      "저분자는 온도가 오르면 반응 속도도 오른다는 가속안정성 시험을 쓰지만, 바이오의약품은 온도·pH·이온강도에 너",
      "무 민감해 그대로 적용하기 어렵다."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch16_21_8",
    "ch": 16,
    "code": "21-8",
    "group": "단백질 분자량 측정법 : SDS-PAGE · CE · SEC · 초원심분리 · 광산란 · MS",
    "freq": 1,
    "ppt": "S19",
    "type": "multi",
    "stem": "단백질 분자량 유추방법 설명으로 올바른 것을 모두 고르시오.",
    "options": [
      "초원심분리기 : 침강평형 or 침강계수 이용해 단백질 분자량 및 다량체 형성 여부 알 수 있음.",
      "SDS-PAGE : 정확히 기억은 안 나는데 빛(?) 얘기가 있었음.",
      "모세관 전기영동 : 하전과 입자의 질량 비율에 의존하여 질량 측정함.",
      "크기배제크로마토그래피 : 단백질 대략적인 분자량, 다량체 형성 여부 알 수 있음.",
      "질량분석법 : 아미노산 서열 및 당질화 위치 알 수 있음."
    ],
    "answers": [
      0,
      2,
      3,
      4
    ],
    "answerText": "1), 3), 4), 5) 분자량(크기) 분석법 정리 — 품질관리의 핵심 = 순도(purity)와 동일성(consistency), 동일성의 첫 근거가 분자량 (S19)",
    "choiceNotes": {
      "0": "○ 침강평형·침강계수 → 분자량, 다량체 형성 (S38)",
      "1": "✕  빛(산란)을 이용하는 것은 광산란법이다. SDS-PAGE는 전기영동으로 크기에 따라 분리.",
      "2": "○ CE는 전하와 질량(크기)의 비에 따라 분리",
      "3": "○ SEC → 대략적 분자량·다량체",
      "4": "○ MS → 서열, 당질화 위치"
    },
    "exp": [],
    "conceptNote": [
      "• SDS-PAGE : 음이온 계면활성제 SDS가 단백질에 균등하게 결합(변성 + 음전하 부여) → 크기(분자량)에 따라 겔에서",
      "분리, 표준 분자량 마커와 비교. 다량체 형성 여부도 확인. (S19, S26)",
      "• 모세관 전기영동(CE) : 겔 대신 내경 수십 μm 실리카 모세관, 시료 10 nL 정도. 전하 대 크기(질량) 비에 따라 이동 속",
      "도가 달라져 분리. 분석시간이 짧고 시료량이 적다.",
      "• 크기배제 크로마토그래피(SEC) : 큰 분자가 먼저, 작은 분자가 늦게 용출 → 대략적 분자량, 응집체·다량체 분석에 가",
      "장 흔히 사용 (S27)",
      "• 분석용 초원심분리 : 침강속도(침강계수 s, M = RTs / [D(1 − v̄ρ)]) 또는 침강평형으로 분자량 및 다량체 형성 확인",
      "(S38)",
      "• 광산란 : 산란광 세기 → 분자량·크기 (빛을 이용하는 방법은 광산란!)",
      "• 질량분석(MS) : 가장 정확한 분자량. 아미노산 서열, 당질화 위치, 당 구조까지 파악 (S19–21)"
    ],
    "easy": [
      "품질관리 2대 인자 = 순도와 동일성. 동일성의 첫 근거 = 분자량.",
      "대략적 분자량: SDS-PAGE, 모세관 전기영동, SEC, 초원심분리, 광산란 / 정확한 분자량: 질량분석(MS).",
      "CHO 세포에서 만든 EPO의 당사슬이 달라 항체가 생긴 예 → 바이오는 면역원성 확인이 필수."
    ],
    "prof": [
      "품질관리에서 가장 중요한 인자는 순도와 동일성이고, 동일성의 첫 근거는 분자량 — 전기영동·모세관전기영동",
      "·SEC로 대략 본다."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch16_22_22",
    "ch": 16,
    "code": "22-22",
    "group": "고차구조 분석 : X-선 결정법 · NMR · CD · FT-IR",
    "freq": 1,
    "ppt": "S22",
    "type": "multi",
    "stem": "단백질 고차(2차/3차/4차) 구조결정 방법으로 적절한 것을 모두 고르시오.",
    "options": [
      "CD PPT S19 PPT S22",
      "NMR",
      "X선 결정구조",
      "MS",
      "초원심분리기"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "answerText": "1), 2), 3) 고차구조 분석법 (S22)",
    "choiceNotes": {
      "0": "○ CD — 기준 시료와 비교해 2차 구조(일부 3차 구조) 확인 (S22, S33)",
      "1": "○ NMR — 용액 상태 3차원 구조, 단 50 kDa 이상은 어려움 (S22)",
      "2": "○ X선 결정구조법 — 원자의 3차원 위치를 직접 관찰, 결정 필요 (S22)",
      "3": "✕  MS는 분자량·1차 구조(서열)·당질화 위치 분석법 (S19–21)",
      "4": "✕  초원심분리는 분자량·다량체 형성 확인법 (S38)"
    },
    "exp": [],
    "conceptNote": [
      "• 직접 관찰법 : 개개 원자의 3차원 위치를 직접 관찰",
      "– X-선 결정구조법 : 1~3 Å 해상도. 결정을 얻지 못하면 측정 불가, 유연한 루프는 결정화 어렵고 세포 내 모습이 아님",
      "– NMR : 용액 상태 구조 분석. 50 kDa 이상이면 기술적으로 어려움",
      "• 대조·비교 분광법 : 고유의 고차구조가 유지되는지 기준 시료와 대조",
      "– 원편광 이색성(CD) : 2차구조에 민감 / FT-IR : 수소결합 지문(아미드 I 밴드) / 형광, 라만, 광산란도 활용"
    ],
    "easy": [
      "X선 = 결정 필요 / NMR = 50 kDa 넘으면 어려움 → 둘 다 시간이 많이 들어 일상 분석엔 부적합.",
      "그래서 실제로는 기준 시료와 비교하는 CD(2차 구조)·FT-IR·형광 같은 분광법을 많이 쓴다."
    ],
    "prof": [
      "X선·NMR은 시간과 노력이 들어 일상적 분석이 어렵고, 2차 구조는 주로 CD로, 3차 구조는 CD·형광으로, FT-IR은",
      "수소결합 지문으로 본다."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch16_21_9",
    "ch": 16,
    "code": "21-9",
    "group": "원편광 이색성 (Circular Dichroism, CD)",
    "freq": 1,
    "ppt": "S33–34",
    "type": "multi",
    "stem": "원편광 이색성에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "핵산과 나선형 구조에 의해 강한 CD 스펙트럼을 나타낸다.",
      "핵산 300–400 사이에서 스펙트럼을 나타낸다.",
      "단백질의 알파helix, 베타 sheet 파장은 190–220에서 나타난다.",
      "방향족 / 이황화결합이 흡수성 발색단이 되는 250–300 nm에서 사용될 때 3차구조 정보를 제공한다.",
      "단백질의 2차구조를 정확하게 측정할 수 있다."
    ],
    "answers": [
      0,
      2,
      3,
      4
    ],
    "answerText": "1), 3), 4), 5) CD 핵심 (S33–34)",
    "choiceNotes": {
      "0": "○ CD — 기준 시료와 비교해 2차 구조(일부 3차 구조) 확인 (S22, S33)",
      "1": "○ NMR — 용액 상태 3차원 구조, 단 50 kDa 이상은 어려움 (S22)",
      "2": "○ X선 결정구조법 — 원자의 3차원 위치를 직접 관찰, 결정 필요 (S22)",
      "3": "✕  MS는 분자량·1차 구조(서열)·당질화 위치 분석법 (S19–21)",
      "4": "✕  초원심분리는 분자량·다량체 형성 확인법 (S38)"
    },
    "exp": [],
    "conceptNote": [
      "• 원리 : 좌·우 원편광의 흡수 차이 → 타원율(ellipticity, θ) 측정. 발색단이 비대칭(키랄) 환경에 있을 때 신호.",
      "• 원자외선(190~230 nm) → 2차 구조",
      "– α-helix : 208, 222 nm 음(−) 피크 + 192 nm 양(+) 피크",
      "– β-sheet : 215~218 nm (−), 195 nm (+) / random coil : 195~200 nm (−)",
      "• 근자외선(250~300 nm) → 3차 구조 : 방향족 곁사슬, 이황화결합이 발색단 → 3차구조 지문",
      "✔  2) NMR",
      "✔  3) X선 결정구조",
      "4) MS",
      "5) 초원심분리기",
      "정답 1), 2), 3)",
      "고차구조 분석법 (S22)",
      "• 직접 관찰법 : 개개 원자의 3차원 위치를 직접 관찰",
      "– X-선 결정구조법 : 1~3 Å 해상도. 결정을 얻지 못하면 측정 불가, 유연한 루프는 결정화 어렵고 세포 내 모습이 아님",
      "– NMR : 용액 상태 구조 분석. 50 kDa 이상이면 기술적으로 어려움",
      "• 대조·비교 분광법 : 고유의 고차구조가 유지되는지 기준 시료와 대조",
      "– 원편광 이색성(CD) : 2차구조에 민감 / FT-IR : 수소결합 지문(아미드 I 밴드) / 형광, 라만, 광산란도 활용"
    ],
    "easy": [
      "X선 = 결정 필요 / NMR = 50 kDa 넘으면 어려움 → 둘 다 시간이 많이 들어 일상 분석엔 부적합.",
      "그래서 실제로는 기준 시료와 비교하는 CD(2차 구조)·FT-IR·형광 같은 분광법을 많이 쓴다."
    ],
    "prof": [
      "X선·NMR은 시간과 노력이 들어 일상적 분석이 어렵고, 2차 구조는 주로 CD로, 3차 구조는 CD·형광으로, FT-IR은",
      "수소결합 지문으로 본다."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch16_24_19",
    "ch": 16,
    "code": "24-19",
    "group": "용기 흡착 · 교반에 의한 변성 · 미량 금속",
    "freq": 1,
    "ppt": "S43 · S48 · S52",
    "type": "multi",
    "stem": "생체고분자 의약품 제조시 주의사항에 대한 설명으로 옳은 것을 모두 고르면?",
    "options": [
      "유리 또는 플라스틱 용기에 단백질 약물이 흡착되는 것을 막기 위해 제품에 0.1% 알부민을 추가할 수 있음.",
      "교반시 거품이 일어나지 않게 하기 위해 바이알을 손으로 돌리거나 가볍게 흔들면서 제품을 혼합해야 함.",
      "과도한 교반이 일어날 경우 단백질의 4차 구조가 변화되어 약물의 치료 활성이 감소할 수 있음.",
      "단백질 의약품이 필터 표면에 흡착되는 것을 방지하기 위해 단백질 결합성이 낮은 0.2–0.22 μm의 필터를 사용함.",
      "구리, 철, 칼슘 및 망간과 같은 미량 금속을 결합시키고 분해 속도를 최소화하기 위해 보존제를 추가함."
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "answerText": "1), 2), 3), 4) 강의자료 근거",
    "choiceNotes": {
      "0": "○ 나선형의 성질로 인하여 핵산 물질은 강한 CD 스펙트럼을 나타냄 (S34)",
      "1": "✕  핵산의 CD는 200~300 nm에서 나타난다.",
      "2": "○ α-helix 208/222/192 nm, β-sheet 215~218/195 nm → 190~220 nm 영역",
      "3": "○ 근자외선(250~300 nm) → 3차 구조 정보 (S33)",
      "4": "○ 2차 구조 형태에 따라 다른 성질의 CD 스펙트럼이 나타나므로 2차 구조 측정에 사용"
    },
    "exp": [
      "※ 2024 기말 원문에는 정답이 기재되어 있지 않아 강의자료와 일반 제제학 지식을 근거로 풀었습니다. 2), 4)의 구체적 조작(바이알",
      "돌리기, 필터 공경)은 강의자료에 직접 나오지 않는 내용입니다.",
      "• 핵산 : 나선형 구조 때문에 강한 CD. 200~300 nm에서 염기 흡수로 나타나며 A·B·Z형 DNA를 구별. (A-DNA 270 nm",
      "최대 / Z-DNA는 B의 거울상)",
      "• 열 용융곡선(온도에 따른 CD 변화) → Tm(열 안정성) 평가"
    ],
    "conceptNote": [
      "• 표면 흡착 : 저농도(<10 μg/mL)에서는 상당량이 플라스틱·유리 용기 표면에 흡착된다. (S43)",
      "• 계면 흡착 해결 3가지 (S52) : ① 표면 성질을 바꿈(다른 재질, 외피 추가) ② 경쟁 단백질(혈청 알부민, 카세인, 젤라틴)",
      "첨가 ③ 계면활성제 첨가",
      "• 교반·동결 : 공기/물 계면에서 단백질이 펼쳐지며 변성 → 응집 (S43). 고차구조(2~4차)는 약한 결합이라 쉽게 깨지고",
      "활성이 소실된다.",
      "• 산화 : Met, His, Trp 산화는 활성 산소종에 의해 일어나며 금속이 촉매 (S48) → 금속 이온은 보존제가 아니라 킬레이",
      "트제(EDTA 등)로 결합시켜 제거한다."
    ],
    "easy": [
      "CD 파장 정리: 2차 구조 = 원자외선 190~220 nm(α-helix 208·222 nm 음의 피크), 3차 구조 = 근자외선",
      "250~300 nm(방향족·이황화), 핵산 = 200~300 nm."
    ],
    "prof": [
      "2차 구조는 CD가 편리하고, CD로 250~300 nm에서 3차 구조도 어느 정도 볼 수 있다."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch17_17_5",
    "ch": 17,
    "code": "17-5",
    "group": "제약용 고분자의 기능 · 요구 특성",
    "freq": 2,
    "ppt": "S2 · S27",
    "type": "essay",
    "stem": "Polymers for Pharmaceutical Applications 5가지 이상 쓰시오.",
    "options": [],
    "answers": [],
    "answerText": "taste masking(맛 차폐), ﬁlm forming/coating(필름 형성·코팅), controlled release(방출 제어), rheology modiﬁer(점도·유동성 조절), drug protection/stabilization(약물 보호·안정화), tablet binder(결합제), targeted delivery(표적 수송), bioavailability 향상 중 5가지",
    "choiceNotes": {},
    "exp": [
      "PPT S2 \"제약에서의 기능\"과 S27 \"요구 특성\"에서 그대로 고르면 된다: 코팅(ﬁlm forming), 결합(binder), 맛 차폐",
      "(taste masking), 보호·안정화(protection), 약물운반체, 방출제어(controlled release), 표적수송, 점도 조절",
      "(rheology modiﬁer).",
      "영어로 묻는 문제라 21-11 보기 표현(taste masking, ﬁlm forming, control release of drug, rheology",
      "modiﬁer, drug protection) 5개를 그대로 외워 두면 가장 안전하다."
    ],
    "conceptNote": [],
    "easy": [
      "고분자를 배우는 이유 = 첨가제의 상당수가 고분자이기 때문. 제약용 고분자가 일반 고분자와 다른 핵심 조건은 생",
      "체적합성, 단백질 서방형에는 생분해성이 필요하다.",
      "운점(cloud point): MC·HPMC 용액을 데우면 소수성 부분끼리 뭉쳐 뿌옇게 되는 온도. 운점은 methyl 치환도,",
      "점도는 분자량에 주로 좌우된다."
    ],
    "prof": [
      "고분자를 배우는 이유는 첨가제 때문 — 첨가제의 상당수가 고분자라서 각 고분자의 성질을 알아야 첨가제를 이해",
      "하고 최적의 완제의약품을 설계할 수 있다."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch17_21_11",
    "ch": 17,
    "code": "21-11",
    "group": "제약용 고분자의 기능 · 요구 특성",
    "freq": 2,
    "ppt": "S2 · S27",
    "type": "multi",
    "stem": "고분자의 약제학적 용도에 대해 모두 고르시오.",
    "options": [
      "taste masking",
      "ﬁlm forming",
      "control release of drug",
      "rheology modiﬁer PPT S2 · S27",
      "drug protection"
    ],
    "answers": [
      0,
      1,
      2,
      3,
      4
    ],
    "answerText": "1), 2), 3), 4), 5) 모두",
    "choiceNotes": {
      "0": "○ taste masking — 쓴맛을 고분자 코팅으로 가림 (S2, S27 \"맛 차폐\")",
      "1": "○ ﬁlm forming — 정제 필름 코팅제의 기본 요구 특성 (S27)",
      "2": "○ control release of drug — 매트릭스·막 시스템으로 방출 속도 조절 (S2, S35)",
      "3": "○ rheology modiﬁer — 액제의 점도·유동성 조절, 현탁제 안정화 (S23, S27)",
      "4": "○ drug protection — 빛·산소·위산 등으로부터 약물 보호·안정화 (S2, S27)"
    },
    "exp": [
      "→ 다섯 개 모두 PPT에 나온 고분자의 약제학적 용도이므로 전부 정답."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch17_17_1",
    "ch": 17,
    "code": "17-1",
    "group": "부가중합 vs 축합중합 · Copolymer(random/교대/block/graft) · Polymer blend · IPN ◆ 3개년 족",
    "freq": 3,
    "ppt": "S4–10",
    "type": "essay",
    "stem": "다음(그림 20-6, 두 개 이상의 단량체로 이루어진 고분자)을 설명하는 것은? (그림 문제)",
    "options": [],
    "answers": [],
    "answerText": "위에서부터 Homopolymer – Random copolymer – Alternate copolymer – Block copolymer – Graft copolymer",
    "choiceNotes": {},
    "exp": [
      "그림 순서대로: 한 종류 단량체만 = Homopolymer / 두 단량체가 무작위 = Random / 번갈아 = Alternate(교대)",
      "/ 같은 것끼리 덩어리 = Block / 주사슬에 다른 사슬이 가지로 = Graft (S9).",
      "함께 나온 문구: copolymer = Tg 1개, polymer blend = Tg 2개(물리적 혼합) (S10).",
      "※ 2017 원문에 질문 문장이 남아 있지 않아 첨부 그림 기준으로 정리했습니다.",
      "PPT",
      "S4–10"
    ],
    "conceptNote": [],
    "easy": [
      "부가중합 = 라디칼이 이중결합을 열면서 줄줄이 붙는 연쇄반응: 개시(라디칼 생성) → 성장(사슬이 계속 자람) → 종",
      "결. 아크릴산·아크릴아마이드처럼 이중결합이 있는 단량체가 필요.",
      "축합중합 = 서로 다른 관능기끼리 반응하며 물 같은 부산물을 내놓는 단계반응(예: 아민 + 카르복실산 → 아마이",
      "드). 라디칼이 관여하지 않는다 → \"축합중합: 개시·성장\"은 틀린 보기.",
      "한 줄 비교: 부가 = 연쇄·빠름·처음부터 큰 사슬·부산물 X / 축합 = 단계·느림·작은 것부터 커짐·부산물 O.",
      "분산중합에서 계면활성제는 연속상(바깥 상)에 녹아야 한다 → 물이 연속상이면 친수성, 기름이 연속상이면 친유성",
      "계면활성제.",
      "block = 같은 단량체끼리 덩어리로(Pluronic = EO–PO–EO 트리블록), graft = 뼈대에 다른 사슬이 가지처럼 붙",
      "음, 단량체 3종이면 terpolymer.",
      "구별법: DSC에서 Tg가 2개 → 블렌드(그냥 섞음), 1개 → 공중합체(화학적으로 연결)."
    ],
    "prof": [
      "세 단량체면 copolymer가 아니라 terpolymer; Pluronic은 EO·PO 블록 3개짜리 트리블록 공중합체.",
      "블렌드는 물리적 혼합이라 Tg 2개, 공중합체는 Tg 1개 — 비교 포인트."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch17_21_13",
    "ch": 17,
    "code": "21-13",
    "group": "부가중합 vs 축합중합 · Copolymer(random/교대/block/graft) · Polymer blend · IPN ◆ 3개년 족",
    "freq": 3,
    "ppt": "S4–10",
    "type": "multi",
    "stem": "옳은 것을 모두 고르시오.",
    "options": [
      "polymer blends : 2 Tg values",
      "Copolymers : 1 Tg value",
      "Copolymers : more than one type of monomer is involved",
      "Interpenetrating Polymer Network : the monomer is polymerized and cross-linked in the presence of the dissolved polymer",
      "Condensation Polymerization : initiation, prolongation"
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "answerText": "1), 2), 3), 4)",
    "choiceNotes": {
      "0": "○ 블렌드는 두 고분자를 물리적으로 섞은 것이라 각 고분자의 Tg가 남아 Tg 2개 (S10)",
      "1": "○ 공중합체는 화학적으로 한 사슬이라 Tg 1개 (S10)",
      "2": "○ copolymer = 두 종류 이상의 단량체가 관여 (S9)",
      "3": "○ 녹아 있는 고분자 존재하에서 단량체를 중합·가교 = (semi-)IPN의 정의 (S10)",
      "4": "✕  개시(initiation)–성장(propagation)은 부가중합(라디칼 연쇄중합) 단계. 축합중합은 단계 반응이고 라디칼이"
    },
    "exp": [
      "관여하지 않음 (S4–6)",
      "※ 2021 원문에 정답이 없어 강의자료 기준으로 판단했습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch17_24_22",
    "ch": 17,
    "code": "24-22",
    "group": "부가중합 vs 축합중합 · Copolymer(random/교대/block/graft) · Polymer blend · IPN ◆ 3개년 족",
    "freq": 3,
    "ppt": "S4–10",
    "type": "multi",
    "stem": "copolymer의 설명으로 옳은 것을 모두 고르세요.",
    "options": [
      "Two Tg value",
      "Copolymer",
      "Block copolymer",
      "Graft copolymer"
    ],
    "answers": [
      1,
      2,
      3
    ],
    "answerText": "2), 3), 4)",
    "choiceNotes": {},
    "exp": [],
    "conceptNote": [],
    "easy": [
      "부가중합 = 라디칼이 이중결합을 열면서 줄줄이 붙는 연쇄반응: 개시(라디칼 생성) → 성장(사슬이 계속 자람) → 종",
      "결. 아크릴산·아크릴아마이드처럼 이중결합이 있는 단량체가 필요.",
      "축합중합 = 서로 다른 관능기끼리 반응하며 물 같은 부산물을 내놓는 단계반응(예: 아민 + 카르복실산 → 아마이",
      "드). 라디칼이 관여하지 않는다 → \"축합중합: 개시·성장\"은 틀린 보기.",
      "한 줄 비교: 부가 = 연쇄·빠름·처음부터 큰 사슬·부산물 X / 축합 = 단계·느림·작은 것부터 커짐·부산물 O.",
      "분산중합에서 계면활성제는 연속상(바깥 상)에 녹아야 한다 → 물이 연속상이면 친수성, 기름이 연속상이면 친유성",
      "계면활성제.",
      "block = 같은 단량체끼리 덩어리로(Pluronic = EO–PO–EO 트리블록), graft = 뼈대에 다른 사슬이 가지처럼 붙",
      "음, 단량체 3종이면 terpolymer.",
      "구별법: DSC에서 Tg가 2개 → 블렌드(그냥 섞음), 1개 → 공중합체(화학적으로 연결)."
    ],
    "prof": [
      "세 단량체면 copolymer가 아니라 terpolymer; Pluronic은 EO·PO 블록 3개짜리 트리블록 공중합체.",
      "블렌드는 물리적 혼합이라 Tg 2개, 공중합체는 Tg 1개 — 비교 포인트."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch17_19_25",
    "ch": 17,
    "code": "19-25 = 21-15",
    "group": "Poloxamer (Pluronic®)",
    "freq": 2,
    "ppt": "S9",
    "type": "short",
    "stem": "Pluronic 설명 나오고 뭔지 쓰는 문제 · nonionic triblock copolymers composed of polyoxypropylene (1 hydrophobic central chain) and polyoxyethylene (2 hydrophilic chains) · surfactant (due to amphiphilic property) : increasing aqueous solubility of poorly water-soluble drugs · inhibition of multidrug resistance in cancer cells",
    "options": [],
    "answers": [],
    "answerText": "Poloxamer (Pluronic®)",
    "choiceNotes": {
      "0": "✕  Tg가 두 개인 것은 polymer blend (S10)",
      "1": "○ copolymer 자체 — 두 종류 이상의 단량체 (S9)",
      "2": "○ block copolymer는 공중합체의 한 종류 (S9)",
      "3": "○ graft copolymer도 공중합체의 한 종류 (S9)",
      "4": "✕  용융·용액 상태에서 두 고분자를 물리적으로 섞는 것 = polymer blend의 정의 (S10)"
    },
    "exp": [
      "제시문 키워드: nonionic triblock copolymer, 가운데 소수성 polyoxypropylene(PPO) 1개 + 양옆 친수성",
      "polyoxyethylene(PEO) 2개 = PEO–PPO–PEO → Poloxamer(상품명 Pluronic®) (S9).",
      "양친매성이라 계면활성제로 난용성 약물 용해도↑, 찬물에 녹고 온도가 오르면 겔이 되는 온도감응성 물리적 겔(S25)",
      "로도 출제된다.",
      "※ 원본 보기 복원이 불완전합니다. 실제 문항이 \"polymer blend에 대한 설명\"이었다면 정답은 1), 5)입니다."
    ],
    "conceptNote": [],
    "easy": [
      "block = 같은 단량체끼리 덩어리로(Pluronic = EO–PO–EO 트리블록), graft = 뼈대에 다른 사슬이 가지처럼 붙",
      "음, 단량체 3종이면 terpolymer."
    ],
    "prof": [
      "세 단량체면 copolymer가 아니라 terpolymer; Pluronic은 EO·PO 블록 3개짜리 트리블록 공중합체.",
      "5) physical blending of two diﬀerent polymers in molten or in solution state",
      "정답 2), 3), 4) (복원본 기준)"
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false,
    "shortAliases": [
      "Poloxamer (Pluronic®)",
      "Pluronic®",
      "Poloxamer"
    ]
  },
  {
    "id": "ch17_18_21",
    "ch": 17,
    "code": "18-21",
    "group": "결정성 vs 무정형 고분자 · Tm(1차 전이) · Tg(2차 전이)",
    "freq": 1,
    "ppt": "S14–15",
    "type": "essay",
    "stem": "결정형 고분자와 무정형 고분자의 온도 증가 시 일어나는 변화를 비교 설명하시오.",
    "options": [],
    "answers": [],
    "answerText": "결정형 : 녹는점(Tm)에서 결정이 용융되며 부피가 급격히 증가(1차 열전이) / 무정형 : 뚜렷한 융점 없이 유리 전이온도(Tg) 부근의 넓은 온도 범위에서 부피가 점진적으로 변하며 유리상 → 고무상으로 연화(2차 열전이)",
    "choiceNotes": {},
    "exp": [
      "결정형: 사슬이 규칙적으로 배열되어 있다가 녹는점(Tm)에서 한꺼번에 녹음 → 부피가 급격히 증가 = 1차 열전이,",
      "DSC에서 흡열 피크 (S14–15).",
      "무정형: 불규칙한 유리 구조라 날카로운 녹는점이 없고, Tg 부근 넓은 온도 범위에서 유리상 → 고무상으로 서서히 연",
      "화 = 2차 열전이, DSC에서 기준선 이동 (S14–15).",
      "서술 답안 키워드: Tm / Tg, 1차 / 2차 열전이, sharp melting point vs 넓은 범위, 부피 급증 vs 점진적 변화."
    ],
    "conceptNote": [],
    "easy": [
      "결정성↑ → 단단하고 불투명, 물질이 잘 안 통과(차단성↑, 포장재) / 약물을 내보내야 하는 제형엔 무정형이 유리.",
      "이방성 = 방향에 따라 성질이 다름(화장지가 한 방향으로만 잘 찢어지는 것).",
      "Tm(1차 전이) = 결정이 녹는 날카로운 온도 → DSC에서 흡열 피크. Tg(2차 전이) = 무정형이 유리 → 고무로 서서",
      "히 말랑해지는 온도 → DSC에서 기준선이 계단처럼 이동.",
      "씹는 제형(금연 껌)은 입안 37 °C에서 말랑해야 하니 Tg ≈ 37 °C 고분자를 쓴다."
    ],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch17_17_3",
    "ch": 17,
    "code": "17-3",
    "group": "Tg ↑ / Tg ↓ 인자 · 가소제",
    "freq": 5,
    "ppt": "S16–17",
    "type": "multi",
    "stem": "Glass transition temperature이 높은 것은?",
    "options": [
      "short polymer chain length",
      "bulky or polar side group",
      "linear polymer chain",
      "non-cross-linked chain",
      "high process rate"
    ],
    "answers": [
      1,
      2,
      4
    ],
    "answerText": "②, ③, ⑤",
    "choiceNotes": {
      "0": "✕  짧은 사슬 → 말단 자유부피가 커서 잘 움직임 → Tg↓ (S16)",
      "1": "○ bulky·polar 측쇄 → 입체 방해·극성으로 움직임 제한 → Tg↑ (S16)",
      "2": "○ 선형(linear) 사슬 → Tg↑ (영문 슬라이드 기준) (S17)",
      "3": "✕  가교되지 않은 사슬 → 가교된 것보다 Tg↓ (S17)",
      "4": "○ 가공 속도가 빠르면 사슬이 따라가지 못해 Tg가 높게 측정 (S17)"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [
      "원리는 하나: 사슬이 움직이기 어려울수록 Tg↑. 짧은 사슬은 말단의 빈 공간(자유부피)이 많아 잘 움직여 Tg↓ /",
      "크고 극성인 곁가지는 걸림돌이라 Tg↑ / 페닐 같은 딱딱한 골격도 Tg↑.",
      "분지는 Tg에 뚜렷한 영향 없음(빈 공간이 줄어드는 효과와 움직임이 늘어나는 효과가 상쇄). 가교는 Tg↑. 가열 속",
      "도가 빠르면 사슬이 못 따라가 Tg가 높게 측정된다. 가소제는 사슬 사이를 벌려 Tg↓."
    ],
    "prof": [
      "가소제는 사슬의 엔트로피·운동성을 높여 Tg를 낮추고 고분자 제제의 유연성과 가공에 도움을 준다."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch17_18_22",
    "ch": 17,
    "code": "18-22",
    "group": "Tg ↑ / Tg ↓ 인자 · 가소제",
    "freq": 5,
    "ppt": "S16–17",
    "type": "multi",
    "stem": "다음 중 Tg 값이 높은 것은?",
    "options": [
      "long polymer chain length",
      "linear polymer chain",
      "bulky or polar side group",
      "ﬂexible polymer chain",
      "plasticized polymer"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "answerText": "①, ②, ③",
    "choiceNotes": {
      "0": "○ 긴 사슬 → 자유부피↓ → Tg↑ (S16)",
      "1": "○ 선형 사슬 → Tg↑ (S17)",
      "2": "○ bulky·polar 측쇄 → Tg↑ (S16)",
      "3": "✕  유연한 사슬 → 잘 움직임 → Tg↓ (S16)",
      "4": "✕  가소제 → 사슬 사이를 벌려 운동성↑ → Tg↓ (S17)"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch17_19_20",
    "ch": 17,
    "code": "19-20",
    "group": "Tg ↑ / Tg ↓ 인자 · 가소제",
    "freq": 5,
    "ppt": "S16–17",
    "type": "essay",
    "stem": "Tg 문제 객관식 (보기 복원 X)",
    "options": [],
    "answers": [],
    "answerText": "Tg가 높아지는 조건 : 사슬 길이↑, 측쇄기 부피↑·극성(이온형), 유연성↓, 선형(곁가지↓), 교차결합↑, 가 공 속도↑, 가소제 X",
    "choiceNotes": {},
    "exp": [
      "보기 복원은 안 됐지만 판단 원리는 하나: 사슬이 움직이기 어려울수록 Tg↑ (S16–17).",
      "Tg↑: 사슬 길이↑, 측쇄 부피↑·극성/이온형, 유연성↓(경직 골격), 가교↑, 가공 속도↑ / Tg↓: 짧은 사슬, 유연한",
      "사슬, 가소제."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch17_21_10",
    "ch": 17,
    "code": "21-10",
    "group": "Tg ↑ / Tg ↓ 인자 · 가소제",
    "freq": 5,
    "ppt": "S16–17",
    "type": "multi",
    "stem": "유리전이 온도에 대한 설명 중 옳은 것 모두 고르시오. (원본 : 슬라이드 사진)",
    "options": [
      "Tg vs polymer chain length : short polymer chain length → lower Tg value",
      "Tg vs polymer chain side group : bulky or polar side group → higher Tg value",
      "Tg vs polymer chain ﬂexibility : ﬂexible polymer chain → lower Tg value",
      "Tg vs polymer chain branching : linear polymer chain → higher Tg value",
      "Tg vs polymer chain cross-linking : non-cross-linked (linear) chain → lower Tg value",
      "Tg vs processing rate : high process rate → higher Tg value",
      "Tg vs plasticizer : plasticized polymer → lower Tg value"
    ],
    "answers": [
      0,
      1,
      2,
      3,
      4,
      5,
      6
    ],
    "answerText": "원본 사진 속 문장은 모두 옳은 서술",
    "choiceNotes": {
      "0": "~7) 모두 슬라이드(S16–17)의 문장 그대로라 옳은 서술: 짧은 사슬 Tg↓ / bulky·polar 측쇄 Tg↑ / 유연 Tg↓ /"
    },
    "exp": [
      "선형 Tg↑ / 비가교 Tg↓ / 빠른 가공 Tg↑ / 가소제 Tg↓.",
      "시험에서는 이 중 lower ↔ higher를 바꿔 틀린 보기로 만들 가능성이 크므로, 각 인자의 방향을 \"움직이기 쉬우면",
      "Tg↓\"로 판단.",
      "※ 실제 시험에서는 이 중 일부를 반대로 바꾼 보기가 나온 것으로 보입니다. \"lower ↔ higher\"가 바뀌었는지 확인하세요."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch17_24_23",
    "ch": 17,
    "code": "24-23",
    "group": "Tg ↑ / Tg ↓ 인자 · 가소제",
    "freq": 5,
    "ppt": "S16–17",
    "type": "multi",
    "stem": "다음 중 Tg 값이 낮아지는 경우는?",
    "options": [
      "more bulky or side group",
      "linear polymer than branch polymer",
      "ﬂexible polymer chain",
      "high process rate",
      "plasticized polymer"
    ],
    "answers": [
      2,
      4
    ],
    "answerText": "3), 5)",
    "choiceNotes": {
      "0": "✕  bulky 측쇄 → 움직임 제한 → Tg↑ (S16)",
      "1": "✕  영문 슬라이드 기준 linear가 branch보다 Tg↑ (한글 PPT S17은 \"분지는 명확한 영향 없음\")",
      "2": "○ 유연한 사슬 → 엔트로피↑·운동성↑ → Tg↓ (S16)",
      "3": "✕  빠른 가공 속도 → Tg↑로 측정 (S17)",
      "4": "○ 가소제 → Tg↓ (S17)"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch17_17_4",
    "ch": 17,
    "code": "17-4",
    "group": "수평균 Mn · 중량평균 Mw · 다분산도 PD",
    "freq": 3,
    "ppt": "S18–19",
    "type": "short",
    "stem": "고분자 분자량 측정 기준 2가지는?",
    "options": [],
    "answers": [],
    "answerText": "number(수평균 분자량 Mn), weight(중량평균 분자량 Mw)",
    "choiceNotes": {},
    "exp": [
      "분자량 분포가 있어 평균으로 표현: 수평균 Mn(사슬 개수 기준, number) / 중량평균 Mw(무거운 사슬에 가중,",
      "weight) (S18).",
      "Mw ≥ Mn이고, 둘의 비 PD = Mw/Mn이 1에 가까울수록 크기가 고르다."
    ],
    "conceptNote": [],
    "easy": [
      "Mn = 사슬 개수로 나눈 평균, Mw = 무거운 사슬에 가중치를 둔 평균이라 항상 Mw ≥ Mn. PD = Mw/Mn, 1에 가",
      "까울수록 크기가 고르다(단분산).",
      "두 배치의 Mn이 똑같이 25,000이어도 PD가 1.2 vs 2.8로 다르면 성질이 다르다 → Mn만 보고 바꿔 쓰면 안 되고",
      "Mw·PD도 확인."
    ],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false,
    "shortAliases": [
      "number(수평균 분자량 Mn), weight(중량평균 분자량 Mw)",
      "수평균 분자량 Mn",
      "중량평균 분자량 Mw",
      "number, weight"
    ]
  },
  {
    "id": "ch17_19_21",
    "ch": 17,
    "code": "19-21",
    "group": "수평균 Mn · 중량평균 Mw · 다분산도 PD",
    "freq": 3,
    "ppt": "S18–19",
    "type": "essay",
    "stem": "(1) polymer 몰질량을 표현하는 방식 (2) polymer chain 크기가 다르다면 이 두 개의 관계는?",
    "options": [],
    "answers": [],
    "answerText": "(1) Mn(number), Mw(weight), viscosity (점도평균) (2) 크기가 같으면 Mn ≈ Mw, 크기가 다르면 Mn ≠ Mw (Mw > Mn, 다분산도가 1에서 멀어짐)",
    "choiceNotes": {},
    "exp": [
      "(1) number(Mn), weight(Mw), viscosity(Mv) 세 가지 (S18; 점도평균은 Mark-Houwink 식과 연결, 21장 S24).",
      "(2) 사슬 크기가 모두 같으면 Mn = Mw(PD = 1, 단분산). 크기가 다르면 무거운 사슬이 Mw를 끌어올려 Mw > Mn,",
      "PD가 1에서 멀어진다 (S18–19 Batch 1 PD 1.2 vs Batch 2 PD 2.8)."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch17_21_12",
    "ch": 17,
    "code": "21-12",
    "group": "수평균 Mn · 중량평균 Mw · 다분산도 PD",
    "freq": 3,
    "ppt": "S18–19",
    "type": "essay",
    "stem": "고분자 분자량 측정 기준 3가지 쓰시오. (단답형)",
    "options": [],
    "answers": [],
    "answerText": "수평균 분자량(Mn), 중량평균 분자량(Mw), 점도평균 분자량(Mv)",
    "choiceNotes": {},
    "exp": [
      "수평균(Mn), 중량평균(Mw), 점도평균(Mv) (S18). PPT에는 Mn·Mw와 PD 계산이 나오고, 3가지를 요구하면 점도",
      "평균까지 쓴다.",
      "※ 강의자료에는 Mn, Mw와 다분산도(PD)가 나옵니다. \"3가지\"를 요구하면 2019 족보 답안처럼 viscosity(점도평균)를 추가하세",
      "요."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch17_18_23",
    "ch": 17,
    "code": "18-23 = 19-22",
    "group": "하이드로겔 · 화학적 겔 · 물리적 겔 형성 방법",
    "freq": 2,
    "ppt": "S24–25",
    "type": "essay",
    "stem": "Physical gel의 형성 3가지 이상 쓰시오.",
    "options": [],
    "answers": [],
    "answerText": "hydrogen bonding(수소결합), hydrophobic interaction(소수성 상호작용), complexation(복합체 형성)",
    "choiceNotes": {},
    "exp": [
      "물리적 겔 = 비공유결합으로 생긴 겔: 수소결합(hydrogen bonding), 소수성 상호작용(hydrophobic",
      "interaction), 복합체 형성(complexation) (S25).",
      "예: PVA(수소결합), MC·HPMC·Pluronic(온도↑ 시 소수성 상호작용으로 겔화), 알긴산 + Ca² ⁺  또는 키토산(복합체).",
      "공유결합 가교 = 화학적 겔과 구별."
    ],
    "conceptNote": [],
    "easy": [
      "하이드로겔이 부푸는 힘 = 용매와 친하려는 힘 + 삼투압 + 같은 전하끼리 밀어냄(+) ↔ 그물이 원래대로 돌아가려는",
      "탄성(−). 이온이 많을수록 더 부푼다.",
      "화학적 겔 = 공유결합(끊어지지 않아 안 녹음), 물리적 겔 = 수소결합·소수성 상호작용·복합체 형성(가역적) — 족",
      "보 \"물리적 겔 형성 3가지\" 정답이 바로 이 세 가지.",
      "온도감응성: MC, HPMC, Pluronic은 찬물에 녹고 데우면 겔이 된다. 알긴산(−) + Ca² ⁺  또는 키토산(+) = 복합체",
      "겔."
    ],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch17_17_6",
    "ch": 17,
    "code": "17-6",
    "group": "알긴산 · 카라기난 · 키토산 · 펙틴 · 잔탄검 · 히알루론산",
    "freq": 4,
    "ppt": "S33–34",
    "type": "multi",
    "stem": "다음 중 음이온성 고분자로 분류되는 것은?",
    "options": [
      "Chitosan",
      "Hyaluronic acid",
      "Pectin",
      "Xanthan gum",
      "Alginic acid"
    ],
    "answers": [
      1,
      2,
      3,
      4
    ],
    "answerText": "②, ③, ④, ⑤",
    "choiceNotes": {
      "0": "✕  키토산은 아미노기(–NH ₂  → –NH ₃⁺ )를 가진 유일한 양이온성 다당류 (S34)",
      "1": "○ 히알루론산 — glucuronic acid의 카르복실기 → 음이온성 (S34)",
      "2": "○ 펙틴 — galacturonic acid → 음이온성 (S34)",
      "3": "○ 잔탄검 — 우론산·피루브산 잔기 → 음이온성 (S34)",
      "4": "○ 알긴산 — mannuronic·guluronic acid → 음이온성, Ca² ⁺ 로 겔화 (S33)"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [
      "알긴산 = 음이온성, Ca² ⁺ 로 겔화(G block이 많을수록 단단한 겔). 카라기난 = 황산기가 있는 음이온성, kappa(단",
      "단)·iota(탄성)·lambda(겔 X).",
      "천연 검의 단점: 배치마다 품질이 다르고 세균이 잘 자라 보존제가 필요.",
      "전하로 외우기: 키토산만 양이온성(+), 알긴산·카라기난·펙틴·잔탄·히알루론산은 음이온성(−).",
      "키토산 = 갑각류 키틴 유래, 점막 부착 + 흡수 촉진. 히알루론산 = 원래 몸속에 있는 물질 → 생체적합성·비면역원",
      "성."
    ],
    "prof": [
      "알긴산은 음전하라 양전하 키토산이나 Ca² ⁺ 와 만나 가교된다.",
      "키토산은 대표적인 양전하성 고분자, 생체적합성이 높다는 정도로 기억."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch17_18_24",
    "ch": 17,
    "code": "18-24",
    "group": "알긴산 · 카라기난 · 키토산 · 펙틴 · 잔탄검 · 히알루론산",
    "freq": 4,
    "ppt": "S33–34",
    "type": "multi",
    "stem": "hyaluronic acid 옳은 것을 모두 고르시오.",
    "options": [
      "CD44 receptor targeting",
      "sulfated linear polysaccharide of galactose and anhydrogalactose",
      "ﬂuid supplement in arthritis",
      "cationic property after ionization",
      "biodegradability"
    ],
    "answers": [
      0,
      2,
      4
    ],
    "answerText": "①, ③, ⑤",
    "choiceNotes": {
      "0": "○ HA는 세포 표면 수용체 CD44에 결합 → 암세포 표적화에 활용 (PPT에 직접 문장은 없음)",
      "1": "✕  \"galactose·anhydrogalactose의 황산다당류\"는 카라기난 (S33)"
    },
    "exp": [
      "• 잔탄검 : 미생물 유래 음이온성 다당류, 전단박화 유동",
      "• 히알루론산(HA) : N-acetyl-D-glucosamine + β-glucuronic acid(음이온성). 관절염(관절액 보충), 안과, 창상치",
      "유, 생체적합·비면역원성·생분해성. 세포 표면 CD44 수용체에 결합 → 표적화"
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch17_19_23",
    "ch": 17,
    "code": "19-23",
    "group": "알긴산 · 카라기난 · 키토산 · 펙틴 · 잔탄검 · 히알루론산",
    "freq": 4,
    "ppt": "S33–34",
    "type": "short",
    "stem": "chitosan 설명 나오고 쓰는 문제 · is obtained from chitin (found in shrimp, crab, and lobster shells) · cationic polymer · gelling and adhesive properties · drug carrier, tablet excipient, disintegrant, tablet coating",
    "options": [],
    "answers": [],
    "answerText": "Chitosan (키토산)",
    "choiceNotes": {},
    "exp": [
      "키워드: chitin에서 얻음(새우·게·랍스터 껍질), cationic polymer, gelling·점막 점착성 → Chitosan (S34).",
      "셀룰로오스 다음으로 풍부한 천연 고분자, 흡수 촉진(paracellular 투과↑), 마이크로스피어·붕해제·결합제로 쓰인",
      "다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false,
    "shortAliases": [
      "Chitosan (키토산)",
      "키토산",
      "Chitosan"
    ]
  },
  {
    "id": "ch17_21_14",
    "ch": 17,
    "code": "21-14",
    "group": "알긴산 · 카라기난 · 키토산 · 펙틴 · 잔탄검 · 히알루론산",
    "freq": 4,
    "ppt": "S33–34",
    "type": "short",
    "stem": "히알루론산 특징 제시해주고 주관식으로 답 쓰는 문제",
    "options": [],
    "answers": [],
    "answerText": "Hyaluronic acid (히알루론산)",
    "choiceNotes": {},
    "exp": [
      "키워드: N-acetyl-D-glucosamine + β-glucuronic acid, 체내 존재, 관절염·안과·창상치유, 생체적합성·비면역원",
      "성 → Hyaluronic acid (S34).",
      "예: Solaraze 겔(2.5% HA + 3% diclofenac), Sepraﬁlm(수술 후 유착 방지)."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false,
    "shortAliases": [
      "Hyaluronic acid (히알루론산)",
      "히알루론산",
      "Hyaluronic acid"
    ]
  },
  {
    "id": "ch17_17_7",
    "ch": 17,
    "code": "17-7",
    "group": "PLGA · PEG · PEGylation",
    "freq": 4,
    "ppt": "S27 · S35",
    "type": "essay",
    "stem": "단백질을 PEGylation 하여 혈관 투여 시 얻을 수 있는 효과 2가지",
    "options": [],
    "answers": [],
    "answerText": "① 혈중 순환시간(반감기) 증가 ② 면역원성 감소·단백질 분해효소로부터 보호 (그 밖에 용해도·안정성 향상)",
    "choiceNotes": {
      "0": "혈중 순환시간(반감기) 증가 — 친수성 PEG 껍질이 옵소닌 흡착·대식세포 포획을 막고, 크기가 커져 신장 여과 감",
      "1": "면역원성 감소 + 단백질 분해효소로부터 보호 — PEG가 표면 항원 부위를 가림. 그 밖에 용해도·안정성 향상도 답"
    },
    "exp": [
      "소",
      "이 된다 (S27–28 PEG, 수업에서 \"PEGylation하면 혈중 순환 시간 증가\" 강조)."
    ],
    "conceptNote": [],
    "easy": [
      "운점(cloud point): MC·HPMC 용액을 데우면 소수성 부분끼리 뭉쳐 뿌옇게 되는 온도. 운점은 methyl 치환도,",
      "점도는 분자량에 주로 좌우된다.",
      "Eudragit pH별 정리: E100(양이온성) = pH 5 이하(위)에서 녹음 → 맛 차폐 / L100-55 = pH 5.5, S100 = pH 7",
      "이상에서 녹음 → 장용 코팅 / RS·RL = 안 녹고 부풀기만 → 서방.",
      "생분해성 고분자는 침식(erosion)으로 약을 내보낸다. 대표: PLGA(FDA 주사용 허가)."
    ],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch17_18_26",
    "ch": 17,
    "code": "18-26",
    "group": "PLGA · PEG · PEGylation",
    "freq": 4,
    "ppt": "S27 · S35",
    "type": "essay",
    "stem": "PEGylation 시 혈관 순환시간이 증가되는 이유는?",
    "options": [],
    "answers": [],
    "answerText": "PEG가 표면에 친수성 껍질(hydrophilic shell)을 만들어 혈장 단백질(옵소닌) 흡착과 대식세포에 의한 포획 을 막고, 유체역학적 크기를 키워 신장 여과를 줄이기 때문",
    "choiceNotes": {},
    "exp": [
      "PEG는 친수성 사슬이 물을 끌어안아 단백질 표면에 친수성 껍질(hydrophilic shell)을 만든다 → 혈장 단백질(옵소",
      "닌)이 잘 붙지 않아 대식세포(RES)가 인식·포획하지 못함.",
      "동시에 유체역학적 크기가 커져 사구체에서 신장 여과가 줄어든다 → 두 효과로 혈중에 오래 머문다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch17_20중_21",
    "ch": 17,
    "code": "20중-21",
    "group": "PLGA · PEG · PEGylation",
    "freq": 4,
    "ppt": "S27 · S35",
    "type": "essay",
    "stem": "단백질약물을 PEGylation 하게 될 경우의 약물동태학적 변화에 대해 서술하시오. (2020 중간고사, 참고 문항)",
    "options": [],
    "answers": [],
    "answerText": "혈중 반감기·순환시간 증가(AUC 증가), 청소율 감소, 투여 간격 연장 가능",
    "choiceNotes": {},
    "exp": [
      "분포 : 유체역학적 크기가 커지고 친수성 껍질이 생겨 혈관 밖·조직으로의 분포가 줄고 혈중에 오래 머무름. 종양처럼",
      "혈관이 새는 조직에는 EPR 효과로 축적될 수 있음",
      "대사·제거 : 단백질 분해효소의 접근을 막아 분해 감소, 옵소닌 흡착과 대식세포(RES) 포획 감소, 신장 여과 감소(크기",
      "증가) → 청소율↓",
      "면역 : 항원 부위를 가려 면역원성·항체 생성 감소 → 반복 투여 시에도 효과 유지",
      "결과 : t1/2↑, AUC↑ → 투여 횟수를 줄일 수 있음 (예: PEG-interferon, pegﬁlgrastim, Macugen®(pegaptanib))",
      "※ 2020 중간고사(약물동태 단원) 문항이지만, 17장 PEGylation 문항들과 답이 같아 참고로 함께 넣었습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch17_19_24",
    "ch": 17,
    "code": "19-24",
    "group": "PLGA · PEG · PEGylation",
    "freq": 4,
    "ppt": "S27 · S35",
    "type": "essay",
    "stem": "PEG 설명 나오고 쓰는 문제, PEG로 얻을 수 있는 효과",
    "options": [],
    "answers": [],
    "answerText": "Polyethylene glycol (PEG) / PEGylation → hydrophilic shells(친수성 껍질), prolonged blood circulation(혈중 순환 연장)",
    "choiceNotes": {},
    "exp": [
      "제시문 키워드: 대표 수용성 합성 고분자, 분자량에 따라 액체(< 약 1,000)~고체, FDA 주사용 승인 →",
      "Polyethylene glycol(PEG) (S28 표 17-3).",
      "효과: 단백질·리포솜에 붙이면(PEGylation) hydrophilic shell → prolonged blood circulation(혈중 순환 연",
      "장), 면역원성↓."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch17_18_25",
    "ch": 17,
    "code": "18-25",
    "group": "PLGA · PEG · PEGylation",
    "freq": 4,
    "ppt": "S27 · S35",
    "type": "multi",
    "stem": "PLGA에 대해 옳은 것을 모두 고르시오.",
    "options": [
      "degradation by hydrolysis",
      "insolubility in hydrophobic organic solvent",
      "cation polymer",
      "anti-wrinkle agent",
      "hydrophilic property"
    ],
    "answers": [
      0,
      3
    ],
    "answerText": "① (④는 판단 보류)",
    "choiceNotes": {
      "0": "○ PLGA는 에스터 결합이 가수분해되어 젖산·글리콜산으로 분해 (S29, S35)",
      "1": "✕  유기용매에 잘 녹는다 — 그래서 유기용매에 녹여 주사 후 고화시키는 제형이 가능 (S35)",
      "2": "✕  전하가 없는 비이온성 폴리에스터",
      "3": "△ PLA 계열(PLLA) 필러가 주름 개선에 쓰이지만 PPT에는 없는 내용이라 판단 보류",
      "4": "✕  소수성 — 그래서 물에 녹지 않는 수불용성 생분해성 고분자로 분류"
    },
    "exp": [
      "※ ④ : PLA 계열(PLLA) 필러가 주름 개선제로 쓰이므로 원 슬라이드에 용도로 실렸을 수 있으나, 강의자료로 확인되지 않아 정답에",
      "서 뺐습니다. 2018 원문에 정답 미기재."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_15_1",
    "ch": 20,
    "code": "15-1",
    "group": "우수한 현탁제의 성질 · 외용 로션의 조건",
    "freq": 4,
    "ppt": "S4",
    "type": "essay",
    "stem": "현탁제의 성질을 서술하시오.",
    "options": [],
    "answers": [],
    "answerText": "위 ①~③ + 외용 로션 조건",
    "choiceNotes": {},
    "exp": [
      "현탁제는 입자가 응집하지 않고 균일하게 분포되어 있거나, 침전하더라도 약간의 흔들림으로 쉽게 재분산되면 물리적",
      "으로 안정한 것으로 간주한다. (S4 주요개념)",
      "서술 답안 뼈대 (S4): ① 현탁된 물질이 빨리 가라앉지 않아야 함 ② 가라앉은 입자는 딱딱한 cake를 만들지 않고 흔",
      "들면 균일하게 재분산 ③ 병에서 잘 따라지고 주사바늘을 통과하도록 점도가 너무 높지 않아야 함.",
      "외용 로션이면 추가: 쉽게 퍼지되 흘러내리지 않는 유동성, 빨리 말라 잘 안 떨어지는 탄성 보호피막, 좋은 색·향. 그",
      "밖에 입자크기분포·결정다형 변화가 보관 중 크게 변하지 않아야 함."
    ],
    "conceptNote": [],
    "easy": [
      "우수한 현탁제 3조건 = ① 천천히 가라앉고 ② 가라앉아도 cake 없이 흔들면 다시 섞이고 ③ 너무 끈적이지 않아",
      "잘 따라지고 주사기를 통과. 점도를 무작정 올리면 ①은 좋아지지만 ③이 나빠진다."
    ],
    "prof": [
      "현탁제는 약물 입자가 균일하게 분포되어야 투여량에 따라 정확한 용량이 들어간다 — 균일성이 중요."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_18_1",
    "ch": 20,
    "code": "18-1",
    "group": "우수한 현탁제의 성질 · 외용 로션의 조건",
    "freq": 4,
    "ppt": "S4",
    "type": "short",
    "stem": "우수한 현탁제의 성질 — 알맞은 것을 고르시오. · 점도가 (높아 / 낮아) 현탁된 물질이 (빨리 / 늦게) 가라앉아야 한다. · 밑바닥으로 가라앉은 물질은 흔들었을 때 (어렵게 / 쉽게) 재분산된다. · (소성 / 유사소성 / 경화성) 물질은 이러한 성질을 만족한다.",
    "options": [],
    "answers": [],
    "answerText": "높아, 늦게 / 쉽게 / 유사소성",
    "choiceNotes": {},
    "exp": [
      "방치 상태(전단이 거의 없을 때)는 점도가 높아 침강이 느리고, 흔들 때(높은 전단)는 점도가 낮아져 잘 따라지는 유사",
      "소성 흐름이 이상적이다. (S20)"
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false,
    "shortAliases": [
      "높아, 늦게 / 쉽게 / 유사소성"
    ]
  },
  {
    "id": "ch20_23_11",
    "ch": 20,
    "code": "23-11",
    "group": "우수한 현탁제의 성질 · 외용 로션의 조건",
    "freq": 4,
    "ppt": "S4",
    "type": "short",
    "stem": "다음 중 우수한 현탁제를 제제하는 방법으로 옳은 것을 모두 고르시오. (보기 복원 X) ✔  · 빨리 가라앉지 않는다. ✔  · Cake 형성하지 않는다.",
    "options": [],
    "answers": [],
    "answerText": "빨리 가라앉지 않는다, cake를 형성하지 않는다",
    "choiceNotes": {},
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false,
    "shortAliases": [
      "빨리 가라앉지 않는다, cake를 형성하지 않는다"
    ]
  },
  {
    "id": "ch20_24_7",
    "ch": 20,
    "code": "24-7",
    "group": "우수한 현탁제의 성질 · 외용 로션의 조건",
    "freq": 4,
    "ppt": "S4",
    "type": "ox_partial",
    "stem": "현탁제에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "우수한 현탁제는 빨리 가라앉으면 안 된다.",
      "우수한 현탁제는 주사기를 잘 통과할 수 있도록 점도가 너무 높아서는 안 된다.",
      "우수한 현탁제는 딱딱한 덩어리를 형성한다.",
      "(복원 X)",
      "해교되면 신속하게 가라앉고 비가역적인 케이크를 형성한다."
    ],
    "answers": [
      0,
      1
    ],
    "answerText": "1), 2)",
    "choiceNotes": {
      "0": "○ 빨리 가라앉으면 위·아래 약물 농도가 달라져 용량이 불균일해진다 (S4 조건 ①)",
      "1": "○ 점도가 너무 높으면 따르거나 주사하기 어렵다 (S4 조건 ③)",
      "2": "✕  딱딱한 케이크를 형성하지 않아야 한다.",
      "4": "✕  해교된 입자는 천천히 가라앉고, 결국 비가역적인 케이크를 만든다. 신속히 가라앉는 것은 응집(ﬂocculated)"
    },
    "exp": [
      "계. (S6, S9)"
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "복원 추정",
    "verified": "미복원 선지 포함",
    "ungradable": false,
    "oxItems": [
      {
        "idx": 0,
        "text": "우수한 현탁제는 빨리 가라앉으면 안 된다.",
        "restored": true,
        "isTrue": true,
        "note": "○ 빨리 가라앉으면 위·아래 약물 농도가 달라져 용량이 불균일해진다 (S4 조건 ①)"
      },
      {
        "idx": 1,
        "text": "우수한 현탁제는 주사기를 잘 통과할 수 있도록 점도가 너무 높아서는 안 된다.",
        "restored": true,
        "isTrue": true,
        "note": "○ 점도가 너무 높으면 따르거나 주사하기 어렵다 (S4 조건 ③)"
      },
      {
        "idx": 2,
        "text": "우수한 현탁제는 딱딱한 덩어리를 형성한다.",
        "restored": true,
        "isTrue": false,
        "note": "✕  딱딱한 케이크를 형성하지 않아야 한다."
      },
      {
        "idx": 3,
        "text": "(복원 X)",
        "restored": false,
        "isTrue": null,
        "note": "원문 선지 미복원"
      },
      {
        "idx": 4,
        "text": "해교되면 신속하게 가라앉고 비가역적인 케이크를 형성한다.",
        "restored": true,
        "isTrue": false,
        "note": "✕  해교된 입자는 천천히 가라앉고, 결국 비가역적인 케이크를 만든다. 신속히 가라앉는 것은 응집(ﬂocculated)"
      }
    ]
  },
  {
    "id": "ch20_14_9",
    "ch": 20,
    "code": "14-9",
    "group": "응집계 vs 해교계 비교",
    "freq": 5,
    "ppt": "S5–6 · S9",
    "type": "ox_partial",
    "stem": "현탁제와 관련하여 옳은 것을 모두 고르시오.",
    "options": [
      "응결 시, 응결괴들이 가라앉아 침강물과 상층액 사이에 명확한 경계가 생긴다.",
      "이상적인 현탁화제는 방치 시 낮은 점도를 갖는다.",
      "해교된 입자들은 서서히 가라앉아 결과적으로 재분산시키기 어려운 cake가 형성된다.",
      "계면활성제에 의해 현탁제, 습윤제가 불안정해질 수 있다. (∆, 복원 불확실)",
      "입자 초기 전하와 현탁화제가 가진 전하에 따라 배합금기가 생길 수 있다."
    ],
    "answers": [
      0,
      2,
      4
    ],
    "answerText": "1), 3), 5)",
    "choiceNotes": {
      "0": "○ 응집계는 상층액과 명확한 경계, 맑은 상층액 (S9)",
      "1": "✕  이상적인 현탁화제는 방치 시(낮은 전단) 높은 점도, 교반 시 낮은 점도 (S20)",
      "2": "○ 해교계 → 서서히 침강 → 비가역적 케이크 (S6)",
      "3": "∆ 계면활성제는 습윤제·해교제로 작용하므로 농도 조절이 필요하다는 내용 (S17). 원문 복원이 불확실.",
      "4": "○ 입자의 초기 전하와 응집제·현탁화제의 전하에 따라 배합금기가 생길 수 있고, 반대 전하를 적절히 가해 피할 수"
    },
    "exp": [
      "있다. (S19)"
    ],
    "conceptNote": [],
    "easy": [
      "잘게 부술수록 표면적↑ → 표면 에너지↑ → 불안정 → 입자들이 모여서 표면적을 줄이려 한다(ΔG = γΔA).",
      "응집(ﬂocculation) = 반데르발스 힘으로 느슨하게 뭉침, 흔들면 풀림(가역). 응결(aggregation)·응고 = 바닥에",
      "꽉 눌려 cake, 안 풀림(비가역). 계면활성제로 γ를 낮출 수는 있어도 0으로 만들 수는 없어 입자는 늘 모이려 한다.",
      "응집계: 빨리 가라앉지만 cake 없음, 쉽게 재분산 / 해교계: 천천히 가라앉지만 결국 단단한 cake. 제제학적으로 응",
      "집계가 더 낫다.",
      "약 2~5 μm보다 작으면 Brown 운동이 침강을 어느 정도 막지만, 현탁화제가 든 실제 약용 현탁제에서는 기대하기",
      "어렵다.",
      "응집계는 경계 뚜렷 + 위가 맑음, 해교계는 경계 불분명 + 위가 흐림 — 겉모습으로 구별."
    ],
    "prof": [
      "\"응집은 가역적, 응결(응고)은 비가역적\" — 면허시험은 국문으로 출제되니 국문 기준으로 두 현상의 차이를 잘 기",
      "억.",
      "응집계는 경계가 뚜렷하고 상층액이 투명, 해교계는 상층액이 혼탁하고 경계가 불분명 — \"이건 특징이니까 다 기억",
      "해 두시고요\"."
    ],
    "source": "복원 추정",
    "verified": "미복원 선지 포함",
    "ungradable": false,
    "oxItems": [
      {
        "idx": 0,
        "text": "응결 시, 응결괴들이 가라앉아 침강물과 상층액 사이에 명확한 경계가 생긴다.",
        "restored": true,
        "isTrue": true,
        "note": "○ 응집계는 상층액과 명확한 경계, 맑은 상층액 (S9)"
      },
      {
        "idx": 1,
        "text": "이상적인 현탁화제는 방치 시 낮은 점도를 갖는다.",
        "restored": true,
        "isTrue": false,
        "note": "✕  이상적인 현탁화제는 방치 시(낮은 전단) 높은 점도, 교반 시 낮은 점도 (S20)"
      },
      {
        "idx": 2,
        "text": "해교된 입자들은 서서히 가라앉아 결과적으로 재분산시키기 어려운 cake가 형성된다.",
        "restored": true,
        "isTrue": true,
        "note": "○ 해교계 → 서서히 침강 → 비가역적 케이크 (S6)"
      },
      {
        "idx": 3,
        "text": "계면활성제에 의해 현탁제, 습윤제가 불안정해질 수 있다. (∆, 복원 불확실)",
        "restored": false,
        "isTrue": null,
        "note": "∆ 계면활성제는 습윤제·해교제로 작용하므로 농도 조절이 필요하다는 내용 (S17). 원문 복원이 불확실."
      },
      {
        "idx": 4,
        "text": "입자 초기 전하와 현탁화제가 가진 전하에 따라 배합금기가 생길 수 있다.",
        "restored": true,
        "isTrue": true,
        "note": "○ 입자의 초기 전하와 응집제·현탁화제의 전하에 따라 배합금기가 생길 수 있고, 반대 전하를 적절히 가해 피할 수"
      }
    ]
  },
  {
    "id": "ch20_16_6",
    "ch": 20,
    "code": "16-6 = 19-2",
    "group": "응집계 vs 해교계 비교",
    "freq": 5,
    "ppt": "S5–6 · S9",
    "type": "ungradable",
    "stem": "응결과 해교 비교로 바른 것을 모두 고르시오.",
    "options": [
      "침강속도 빠름",
      "cake 형성 유무",
      "재현탁 유무",
      "경계면 유무",
      "상층액 맑음/흐림"
    ],
    "answers": [],
    "answerText": "응집 : 침강 빠름 · cake 형성 X · 재현탁 O · 경계면 O · 상층액 맑음 / 해교 : 그 반대",
    "choiceNotes": {},
    "exp": [
      "위 비교표 그대로 출제됨. 원본 보기가 남아 있지 않아 비교표로 정리했습니다.",
      "비교표로 판단 (S5–6, S9): 응집(ﬂoc)계 = 침강 빠름 · cake 형성 X · 재현탁 쉬움 · 상층액과 경계면 뚜렷 · 상층액",
      "맑음 / 해교계 = 침강 느림 · cake 형성 O · 재현탁 어려움 · 경계 불분명 · 상층액 혼탁.",
      "족보 문장의 \"응결\"은 옛 번역으로 ﬂoc(응집)을 뜻한다 — 비교표의 \"응집\"과 같은 쪽으로 판단."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": true
  },
  {
    "id": "ch20_18_2",
    "ch": 20,
    "code": "18-2",
    "group": "응집계 vs 해교계 비교",
    "freq": 5,
    "ppt": "S5–6 · S9",
    "type": "single",
    "stem": "응결과 해교의 설명에 대해 옳은 것은?",
    "options": [
      "응결 시 강하게 결합",
      "해교 시 서서히 가라앉는다."
    ],
    "answers": [
      1
    ],
    "answerText": "②",
    "choiceNotes": {
      "0": "✕  응결(응집)은 약한 반데르발스 인력에 의한 약한 결합",
      "1": "○ 해교된 입자는 하나하나 따로 떨어져 있어 천천히 가라앉고, 결국 바닥에 다져져 단단한 cake가 된다 (S6, S9)"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_21_23",
    "ch": 20,
    "code": "21-23",
    "group": "응집계 vs 해교계 비교",
    "freq": 5,
    "ppt": "S5–6 · S9",
    "type": "multi",
    "stem": "다음 중 옳은 것을 고르시오.",
    "options": [
      "응집은 약하게 결합이 된다.",
      "해교는 서서히 가라앉는다.",
      "응집은 cake를 형성한다.",
      "해교는 상층액이 맑다.",
      "응집은 상층액과 경계가 나타난다."
    ],
    "answers": [
      0,
      1,
      4
    ],
    "answerText": "1), 2), 5)",
    "choiceNotes": {
      "0": "○ 응집(ﬂoc)은 약한 반데르발스 인력으로 느슨하게 뭉친 것 → 흔들면 쉽게 풀림 (S5)",
      "1": "○ 해교계는 입자가 따로 떨어져 천천히 가라앉음 (S6)",
      "2": "✕  cake를 형성하는 것은 해교계",
      "3": "✕  해교계의 상층액은 혼탁 (작은 입자가 계속 떠 있음)",
      "4": "○ 응집계는 ﬂoc이 함께 가라앉아 침강층과 상층액 사이에 뚜렷한 경계가 생김 (S9)"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_18_9",
    "ch": 20,
    "code": "18-9",
    "group": "Stokes 법칙 · 자유 침강 vs 간섭 침강",
    "freq": 1,
    "ppt": "S7",
    "type": "essay",
    "stem": "1) Stokes 지름(d_st)의 정의를 쓰시오.  2) Stokes 침강속도 식을 쓰시오.",
    "options": [],
    "answers": [],
    "answerText": "1) Stokes 지름(dst) : 같은 속도로 침강하는 구형 입자의 직경 2) v = d2(ρs − ρo)g / 18ηo 개념 정리 v = d2(ρs − ρo)g / 18ηo ( 식  20-2) v : 침강 속도(cm/s), d : 입자 직경(cm), ρs, ρo : 분산상과 분산매의 밀도, g : 중력 가속도, ηo : 분산매의 점도(poise)",
    "choiceNotes": {},
    "exp": [
      "침강 속도를 줄이려면 : 입자 지름↓(d2에 비례하므로 가장 효과적), 밀도차(ρs − ρo)↓, 분산매 점도 ηo↑",
      "100 mL당 고체 2 g 이하(또는 0.5 g)인 묽은 현탁제 → 입자가 서로 간섭하지 않는 자유 침강(free settling)",
      "고농도 → 간섭 침강(hindered settling) → Stokes 법칙 적용 불가. 비균일 입자는 v′ = vεn (식 20-3)으로 보정",
      "2~5 μm 이하 입자는 Brown 운동이 침강을 어느 정도 억제 (S9)"
    ],
    "conceptNote": [],
    "easy": [
      "Stokes 식에서 침강을 늦추는 법: 입자 지름↓(제곱으로 효과 큼), 밀도 차↓, 분산매 점도↑. 진한 현탁제는 입자",
      "끼리 방해해서(간섭 침강) Stokes 식이 그대로 맞지 않아 공극률 ε로 보정한다."
    ],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_14_11",
    "ch": 20,
    "code": "14-11 = 16-8",
    "group": "침강용적 F · F∞ · 응집도 β · 예제 20-3",
    "freq": 6,
    "ppt": "S10–11",
    "type": "calc",
    "stem": "물에 분산된 10% (v/v) 마그네슘 카보네이트 현탁제의 초기 용적은 Vo = 100 mL이고 최종 침강 용적은 Vu = 30 mL일 때, 해교된 현탁제 의 침강 용적 F∞의 값은? (단, 응결도 β = 1.3이다.)",
    "options": [],
    "answers": [],
    "answerText": "F = 0.30, F∞ = 0.23 개념 정리 F = 30 / 100 = 0.30 F∞ = F / β = 0.30 / 1.3 = 0.23",
    "choiceNotes": {},
    "exp": [
      "F = Vu/V ₀  = 30/100 = 0.30 → F∞ = F/β = 0.30/1.3 = 0.23 (S10–11, 예제 20-3 그대로)",
      "함정: 문제에 \"10% (v/v)\"·\"5% w/v\" 같은 농도가 나와도 계산에 쓰지 않는다. 쓰는 값은 V ₀ , Vu, β 세 개뿐."
    ],
    "conceptNote": [],
    "easy": [
      "F = Vu/V ₀: 가라앉은 부피 ÷ 처음 부피. F = 1이 가장 이상적(오래 둬도 위에 맑은 층이 안 보임). F > 1은 ﬂoc 그",
      "물이 부풀어 처음보다 커 보이는 경우.",
      "β = F/F∞ = \"응집됐을 때 침강 부피가 완전히 해교됐을 때보다 몇 배인가\". 계산 순서는 항상 F = Vu/V ₀  → F∞ =",
      "F/β."
    ],
    "prof": [
      "F = 1일 때 제일 이상적 — 소비자가 한 달 보관해도 가라앉은 게 안 보이기 때문."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false,
    "calcExpected": 0.23,
    "calcTol": 0.03
  },
  {
    "id": "ch20_15_2",
    "ch": 20,
    "code": "15-2",
    "group": "침강용적 F · F∞ · 응집도 β · 예제 20-3",
    "freq": 6,
    "ppt": "S10–11",
    "type": "calc",
    "stem": "물에 분산된 10% (v/v) 마그네슘 카보네이트 현탁제의 초기 용적 Vo = 100 mL이고 최종 침강용적은 Vu = 60 mL일 때 해교된 현탁제의 침강용적 F∞의 값은? (단, 응결도 β = 1.6이다) PPT S10–11 ✔  고농도 → 간섭 침강(hindered settling) → Stokes 법칙 적용 불가. 비균일 입자는 v′ = vεn (식 20-3)으로 보정 ✔  2~5 μm 이하 입자는 Brown 운동이 침강을 어느 정도 억제 (S9)",
    "options": [],
    "answers": [],
    "answerText": "F = 0.30, F∞ = 0.23 (F = 30/100 = 0.30, F∞ = 0.30/1.3 = 0.23)",
    "choiceNotes": {},
    "exp": [],
    "conceptNote": [],
    "easy": [
      "Stokes 식에서 침강을 늦추는 법: 입자 지름↓(제곱으로 효과 큼), 밀도 차↓, 분산매 점도↑. 진한 현탁제는 입자",
      "끼리 방해해서(간섭 침강) Stokes 식이 그대로 맞지 않아 공극률 ε로 보정한다."
    ],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false,
    "calcExpected": 0.23,
    "calcTol": 0.03
  },
  {
    "id": "ch20_19_1",
    "ch": 20,
    "code": "19-1",
    "group": "침강용적 F · F∞ · 응집도 β · 예제 20-3",
    "freq": 6,
    "ppt": "S10–11",
    "type": "calc",
    "stem": "물에 분산된 5% (w/v) A라는 현탁제의 침강용적 F(∞) 계산하면? (초기용적 100 mL, 최종침강용적 72 mL, 응결도 β 1.2)",
    "options": [],
    "answers": [],
    "answerText": "0.6 개념 정리 F = 72 / 100 = 0.72 F∞ = 0.72 / 1.2 = 0.6",
    "choiceNotes": {},
    "exp": [
      "F = 72/100 = 0.72 → F∞ = 0.72/1.2 = 0.6 (S10–11)"
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false,
    "calcExpected": 0.6,
    "calcTol": 0.02
  },
  {
    "id": "ch20_21_24",
    "ch": 20,
    "code": "21-24",
    "group": "침강용적 F · F∞ · 응집도 β · 예제 20-3",
    "freq": 6,
    "ppt": "S10–11",
    "type": "calc",
    "stem": "현탁제 A의 초기 용적은 100 mL, 최종 침강 용적은 48이다. 응집도 β = 1.2일 때 해교된 현탁제 용적을 구하라.",
    "options": [],
    "answers": [],
    "answerText": "0.4 개념 정리 F = 48 / 100 = 0.48 F∞ = 0.48 / 1.2 = 0.4",
    "choiceNotes": {},
    "exp": [
      "F = 48/100 = 0.48 → F∞ = 0.48/1.2 = 0.4 (S10–11). \"해교된 현탁제 용적\"을 물으면 F∞를 답한다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false,
    "calcExpected": 0.4,
    "calcTol": 0.02
  },
  {
    "id": "ch20_24_9",
    "ch": 20,
    "code": "24-9",
    "group": "입체적 안정화 · Ostwald ripening · PVP에 의한 결정성장 저해 · 보존제 흡착",
    "freq": 1,
    "ppt": "S12–14",
    "type": "multi",
    "stem": "현탁제의 물리적 안정성에 대한 내용으로 옳은 것을 모두 고르시오.",
    "options": [
      "온도 상승 시 입체적으로 안정해지기 위해 응집이 야기되며, 비이온성 계면활성제 추가 시 안정화됨.",
      "온도가 상승할 때 약물의 결정이 용해하여 과포화 용액을 형성하게 되고 결정의 성장을 촉진, 계면활성제를 첨가함으로써 방지",
      "PVP가 아세트아미노펜 결정표면으로의 접근을 방해하는 장벽을 형성해 결정 성장 막는다.",
      "친수성 고분자가 보호콜로이드로 작용해 cake 형성 방지",
      "보존제 분자의 양전하를 띠고 있는 끝부분은 zinc oxide의 음전하를 띠고 있는 표면에 흡착해 물리적 안정성 ~"
    ],
    "answers": [
      0,
      1,
      2,
      3,
      4
    ],
    "answerText": "1), 2), 3), 4), 5) 강의자료 근거 (S12–14, S17)",
    "choiceNotes": {
      "1": "○ 온도↑ → 결정이 녹아 과포화 → 식으면 큰 결정으로 성장. 계면활성제로 막을 수 있음 (S12)",
      "2": "○ 흡착된 PVP가 약물 분자가 결정 표면에 다가가는 것을 막는 장벽 → 결정 성장 저해, 고분자량 PVP가 더 효과적",
      "3": "○ 친수성 고분자 = 보호콜로이드 → 입자를 감싸 caking 경향 감소 (S17)",
      "4": "○ 양전하 보존제(cetylpyridinium)가 음전하 ZnO 표면에 흡착 → 전하가 바뀌어 물리적 안정성 변화 (S14)"
    },
    "exp": [
      "※ 1)의 \"비이온성 계면활성제 추가 시 안정화\"는 교재 서술(입체 안정화 현탁제)을 기준으로 ○ 처리된 문항입니다.",
      "(S13)"
    ],
    "conceptNote": [
      "• 온도 상승 → 입체적으로 안정화된 현탁제의 응집 : 흡착된 비이온성 계면활성제의 polyoxyethylene기가 탈수",
      "(dehydration)되어 입자 간 입체 반발 에너지가 감소하기 때문. (S12)",
      "• 결정 성장 : 온도 상승 → 약물 결정 용해 → 과포화 → 냉각 시 큰 결정으로 성장 (Ostwald ripening). 계면활성제 첨",
      "가로 막을 수 있음. Kelvin식 ln(c/co) = 2γM / NkTρR (식 20-8) — 작은 입자일수록 용해도가 큼.",
      "• PVP : sulfathiazole 결정에 망상의 막을 형성(구멍이 작을수록 큰 과포화 필요). Acetaminophen에서는 흡착된",
      "PVP 조각이 약물 분자의 결정 표면 접근을 막는 장벽 → 결정 성장 저해. 고분자량 PVP가 더 효과적. (S12–13)",
      "• 친수성 고분자 : 보호콜로이드로 작용, 피복된 입자는 caking 경향이 적음 + 유사소성 흐름 (S17)",
      "• 보존제 흡착 : cetylpyridinium(+)이 zinc oxide(−) 표면에 흡착 → 전하 역전 → 물리적 안정성 변화 (S14)"
    ],
    "easy": [
      "온도가 오르면 계면활성제 사슬이 물을 잃어(탈수화) 입체 반발이 약해져 응집될 수 있다. 보관 중 작은 결정이 녹아",
      "큰 결정에 붙는 Ostwald 숙성으로 입자가 커진다.",
      "PVP는 결정 표면에 그물막을 쳐서 결정이 그물 구멍으로만 자라게 → 구멍이 작을수록 더 큰 과포화가 필요하므로",
      "결정 성장 억제(Kelvin 식으로 설명).",
      "PVP는 분자량이 클수록 결정 표면에 잘 흡착해 성장 억제 효과가 크다.",
      "첨가제끼리 반응해 안정성이 깨질 수 있다: 예) 양전하 보존제(cetylpyridinium)가 음전하 ZnO 입자에 붙어 전하",
      "가 뒤집힘 → 물리적 안정성 변화."
    ],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_14_12",
    "ch": 20,
    "code": "14-12",
    "group": "물리적으로 안정한 현탁제 제조법 · 응집제(전해질/계면활성제/친수성 고분자)",
    "freq": 5,
    "ppt": "S15–19",
    "type": "short",
    "stem": "현탁제를 응결시키는 물질 3가지를 적으시오.",
    "options": [],
    "answers": [],
    "answerText": "전해질, 계면활성제, 친수성 고분자",
    "choiceNotes": {
      "1": "○ 온도↑ → 결정이 녹아 과포화 → 식으면 큰 결정으로 성장. 계면활성제로 막을 수 있음 (S12)",
      "2": "○ 흡착된 PVP가 약물 분자가 결정 표면에 다가가는 것을 막는 장벽 → 결정 성장 저해, 고분자량 PVP가 더 효과적",
      "3": "○ 친수성 고분자 = 보호콜로이드 → 입자를 감싸 caking 경향 감소 (S17)",
      "4": "○ 양전하 보존제(cetylpyridinium)가 음전하 ZnO 표면에 흡착 → 전하가 바뀌어 물리적 안정성 변화 (S14)"
    },
    "exp": [
      "※ 1)의 \"비이온성 계면활성제 추가 시 안정화\"는 교재 서술(입체 안정화 현탁제)을 기준으로 ○ 처리된 문항입니다.",
      "(S13)"
    ],
    "conceptNote": [
      "• 결정 성장 : 온도 상승 → 약물 결정 용해 → 과포화 → 냉각 시 큰 결정으로 성장 (Ostwald ripening). 계면활성제 첨",
      "가로 막을 수 있음. Kelvin식 ln(c/co) = 2γM / NkTρR (식 20-8) — 작은 입자일수록 용해도가 큼.",
      "• PVP : sulfathiazole 결정에 망상의 막을 형성(구멍이 작을수록 큰 과포화 필요). Acetaminophen에서는 흡착된",
      "PVP 조각이 약물 분자의 결정 표면 접근을 막는 장벽 → 결정 성장 저해. 고분자량 PVP가 더 효과적. (S12–13)",
      "• 친수성 고분자 : 보호콜로이드로 작용, 피복된 입자는 caking 경향이 적음 + 유사소성 흐름 (S17)",
      "• 보존제 흡착 : cetylpyridinium(+)이 zinc oxide(−) 표면에 흡착 → 전하 역전 → 물리적 안정성 변화 (S14)"
    ],
    "easy": [
      "온도가 오르면 계면활성제 사슬이 물을 잃어(탈수화) 입체 반발이 약해져 응집될 수 있다. 보관 중 작은 결정이 녹아",
      "큰 결정에 붙는 Ostwald 숙성으로 입자가 커진다.",
      "PVP는 결정 표면에 그물막을 쳐서 결정이 그물 구멍으로만 자라게 → 구멍이 작을수록 더 큰 과포화가 필요하므로",
      "결정 성장 억제(Kelvin 식으로 설명).",
      "PVP는 분자량이 클수록 결정 표면에 잘 흡착해 성장 억제 효과가 크다.",
      "첨가제끼리 반응해 안정성이 깨질 수 있다: 예) 양전하 보존제(cetylpyridinium)가 음전하 ZnO 입자에 붙어 전하",
      "가 뒤집힘 → 물리적 안정성 변화."
    ],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false,
    "shortAliases": [
      "전해질, 계면활성제, 친수성 고분자"
    ]
  },
  {
    "id": "ch20_18_3",
    "ch": 20,
    "code": "18-3",
    "group": "물리적으로 안정한 현탁제 제조법 · 응집제(전해질/계면활성제/친수성 고분자)",
    "freq": 5,
    "ppt": "S15–19",
    "type": "multi",
    "stem": "현탁제의 제제설계에 대한 설명으로 옳은 것은?",
    "options": [
      "틱소트로피를 나타내는 구조성 매질은 물리적으로 안정한 현탁제를 제조 시 사용할 수 있다.",
      "물리적으로 안정한 현탁제를 제조하기 위해 해교 원리를 적용할 수 있다.",
      "계면활성제는 분산을 일으키는 습윤제로 작용하므로 현탁제를 응결시키는 물질로 사용할 수 없다.",
      "전해질 사용 시에 제타 전위를 증가시켜 결합력이 강한 구조가 형성되어 현탁제가 응결된다.",
      "친수성 고분자는 보호콜로이드로 작용해 분자들은 caking을 일으키는 경향이 적어진다."
    ],
    "answers": [
      0,
      4
    ],
    "answerText": "①, ⑤",
    "choiceNotes": {
      "0": "○ 유사소성·소성 + 틱소트로피를 가진 구조성 매질은 해교 입자를 가두고, 흔들면 묽어져 균일하게 재분산 (S15)",
      "1": "✕  응집(ﬂocculation) 원리를 적용 (S15)",
      "2": "✕  습윤제·해교제로 작용하므로 농도 조절에 주의해서 응집제로 사용할 수 있다 (S17)",
      "3": "✕  제타 전위를 감소시켜 느슨하게 배열된(약한) 구조 형성 (S17)",
      "4": "○ 친수성 고분자는 보호콜로이드로 입자를 피복 → caking 감소 (S17)"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_19_3",
    "ch": 20,
    "code": "19-3",
    "group": "물리적으로 안정한 현탁제 제조법 · 응집제(전해질/계면활성제/친수성 고분자)",
    "freq": 5,
    "ppt": "S15–19",
    "type": "ungradable",
    "stem": "현탁액 만들 수 있는 응결제 3가지 전해질, 계면활성제, 친수성 고분자에 대한 보기 5개. (보기 2개가 동일하여 하나로 합침)",
    "options": [
      "전해질에 의해 zeta potential이 증가하고 인접 입자들 간의 가교가 형성된다.",
      "친수성 고분자는 소성 흐름을 나타내고 현탁제 내부에서 물리적 안정성을 증가시킨다."
    ],
    "answers": [],
    "answerText": "풀이 ✔  전해질 : 입자 간 전기적 장벽(zeta potential) 감소 → 가교 형성 → 느슨한 ﬂoc ✔  계면활성제 : 농도에 따라 해교(습윤) 또는 응집 — CMC의 약 15배 이상이면 응집 ✔  친수성 고분자 : 입자를 둘러싸 보호콜로이드로 작용, caking 방지 (S17)",
    "choiceNotes": {},
    "exp": [],
    "conceptNote": [],
    "easy": [
      "두 가지 전략: ① 구조성 매질 — 입자는 흩어진(해교) 상태로 두고, 가만히 있으면 걸쭉하고 흔들면 묽어지는 매질",
      "(틱소트로피·전단박화)에 가둠 / ② 조절된 응집 — 일부러 ﬂoc을 만들어 cake를 막음.",
      "접촉각이 클수록 잘 안 젖음(소수성: 유황, 목탄, 스테아르산마그네슘). 계면활성제가 접촉각을 줄여 젖게 하지만,",
      "CMC의 15배 이상으로 넣으면 오히려 응집된다. 글리세린은 입자 틈에 들어가 물이 스며들게 돕는다.",
      "응집제 3가지 = 전해질, 계면활성제, 친수성 고분자. 전해질은 제타전위(절댓값)를 낮춰 입자 간 반발을 줄여 느슨",
      "하게 뭉치게 한다. 친수성 고분자는 보호콜로이드로 입자를 감싸 cake를 막는다.",
      "양전하 입자(차질산비스무스)에 음이온 KH ₂ PO ₄ 를 넣으면: 처음엔 반발 커서 해교(cake) → 제타전위가 0 근처일",
      "때 최대 응집, F 최대 → 너무 넣어 음전하가 커지면 다시 해교·cake. 즉 전해질은 적당량이어야 한다.",
      "응집만으론 F가 1이 안 되어 보기 안 좋으니, CMC·카보폴·비검·트라가칸트·벤토나이트 같은 현탁화제를 함께 써",
      "서 ﬂoc이 천천히 가라앉게 한다. 전하가 반대면 배합금기가 생길 수 있다."
    ],
    "prof": [
      "응집제 세 가지 — 전해질, 계면활성제, 친수성 고분자. 전해질은 입자 간 반발력을 줄여 상대적으로 인력이 커지게",
      "해 뭉치게 한다.",
      "침강용적비가 1이 아니면 외관상 가치가 떨어지므로 CMC·카보폴·비검·트라가칸트·벤토나이트를 쓴다."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": true
  },
  {
    "id": "ch20_21_25",
    "ch": 20,
    "code": "21-25",
    "group": "물리적으로 안정한 현탁제 제조법 · 응집제(전해질/계면활성제/친수성 고분자)",
    "freq": 5,
    "ppt": "S15–19",
    "type": "ox_partial",
    "stem": "현탁제의 제제설계에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "틱소트로피를 나타내는 구조성 매질은 물리적으로 안정한 현탁제를 제조 시 사용할 수 있다.",
      "계면활성제는 분산을 일으키는 습윤제로 작용한다.",
      "전해질 사용 시에 제타 전위를 증가시켜 결합력이 강한 구조가 형성되어 현탁제가 해교된다.",
      "(복원 X)",
      "(복원 X)"
    ],
    "answers": [
      0,
      1
    ],
    "answerText": "1), 2)",
    "choiceNotes": {
      "0": "○ 틱소트로피 구조성 매질 = 물리적으로 안정한 현탁제를 만드는 첫 번째 방법 (S15)",
      "1": "○ 계면활성제는 접촉각을 줄여 입자를 적시는 습윤제이자 분산(해교)제로 작용 (S16–17)",
      "2": "✕  제타 전위 감소 → 느슨하게 배열된 구조 → 현탁제가 응집된다."
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "복원 추정",
    "verified": "미복원 선지 포함",
    "ungradable": false,
    "oxItems": [
      {
        "idx": 0,
        "text": "틱소트로피를 나타내는 구조성 매질은 물리적으로 안정한 현탁제를 제조 시 사용할 수 있다.",
        "restored": true,
        "isTrue": true,
        "note": "○ 틱소트로피 구조성 매질 = 물리적으로 안정한 현탁제를 만드는 첫 번째 방법 (S15)"
      },
      {
        "idx": 1,
        "text": "계면활성제는 분산을 일으키는 습윤제로 작용한다.",
        "restored": true,
        "isTrue": true,
        "note": "○ 계면활성제는 접촉각을 줄여 입자를 적시는 습윤제이자 분산(해교)제로 작용 (S16–17)"
      },
      {
        "idx": 2,
        "text": "전해질 사용 시에 제타 전위를 증가시켜 결합력이 강한 구조가 형성되어 현탁제가 해교된다.",
        "restored": true,
        "isTrue": false,
        "note": "✕  제타 전위 감소 → 느슨하게 배열된 구조 → 현탁제가 응집된다."
      },
      {
        "idx": 3,
        "text": "(복원 X)",
        "restored": false,
        "isTrue": null,
        "note": "원문 선지 미복원"
      },
      {
        "idx": 4,
        "text": "(복원 X)",
        "restored": false,
        "isTrue": null,
        "note": "원문 선지 미복원"
      }
    ]
  },
  {
    "id": "ch20_22_7",
    "ch": 20,
    "code": "22-7",
    "group": "물리적으로 안정한 현탁제 제조법 · 응집제(전해질/계면활성제/친수성 고분자)",
    "freq": 5,
    "ppt": "S15–19",
    "type": "multi",
    "stem": "현탁제 제제설계에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "신속히 침강하더라도 다시 흔들어주면 쉽게 재현탁이 일어나는 해교괴를 형성하여야 한다.",
      "이상적인 현탁제는 교반하거나 따라낼 때 낮은 점도를 보인다.",
      "이상적인 현탁제는 방치 시 높은 점도를 보인다.",
      "응집 현상이 일어났을 때, 침강물과 상층액 사이에 경계면이 생긴다.",
      "침강물 위 상층액은 혼탁하다."
    ],
    "answers": [
      1,
      2,
      3
    ],
    "answerText": "2), 3), 4)",
    "choiceNotes": {
      "0": "✕  흔들면 쉽게 재현탁되는 것은 응집괴(ﬂoc). 해교된 입자는 단단한 케이크를 만든다 (S15)",
      "1": ", 3) ○ 이상적 현탁화제 : 방치 시(낮은 전단) 고점도, 교반·따라낼 때(높은 전단) 저점도 → 유사소성 (S20)",
      "3": "○ / 5) ✕  응집계의 상층액은 맑다 (S9)"
    },
    "exp": [
      "※ 2022 원문에 정답이 없어 강의자료 기준으로 판단했습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_22_8",
    "ch": 20,
    "code": "22-8",
    "group": "물리적으로 안정한 현탁제 제조법 · 응집제(전해질/계면활성제/친수성 고분자)",
    "freq": 5,
    "ppt": "S15–19",
    "type": "multi",
    "stem": "응집을 조절하기 위한 것으로 맞는 것은?",
    "options": [
      "물리적으로 안정한 현탁제를 제조하기 위해 응집을 적용할 수 있다.",
      "계면활성제는 응집을 일으키는 습윤제로 작용하므로 응집시키는 물질로 사용 가능하다.",
      "입자 간의 전기적 장벽을 감소시킴으로 응집제 사용",
      "전해질에 의해 제타포텐셜이 증가하고 느슨하게 배열된 구조 생김",
      "+전하에서 −전하로 이동하는 내내 cake가 형성된다."
    ],
    "answers": [
      0,
      2
    ],
    "answerText": "1), 3)",
    "choiceNotes": {
      "0": "○ 물리적으로 안정한 현탁제를 만드는 두 방법 = 구조성 매질 + 응집 원리의 적용 (S15)",
      "1": "✕  계면활성제는 분산(해교)을 일으키는 습윤제 → 그래서 응집제로 쓸 때 농도 조절이 필요",
      "2": "○ 전해질은 입자 간 전기적 장벽을 감소시켜 응집제로 사용 (S17)",
      "3": "✕  제타포텐셜 감소 (S17)",
      "4": "✕  그림 20-4 : (+)→(−)로 가는 동안 응집이 지속되어 F가 일정하게 유지, 충분히 (−)가 되어 다시 해교될 때 F가 감"
    },
    "exp": [
      "소 (S18)"
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_19_4",
    "ch": 20,
    "code": "19-4",
    "group": "유동학적 고찰 · 이상적인 현탁화제",
    "freq": 1,
    "ppt": "S20",
    "type": "essay",
    "stem": "벤토나이트와 비검의 유동학적 특성 2가지 쓰기.",
    "options": [],
    "answers": [],
    "answerText": "틱소트로피(thixotropy)와 유사소성(pseudoplastic) — 방치 시 겔 상태, 교반 시 흐름을 보임",
    "choiceNotes": {
      "0": "○ 물리적으로 안정한 현탁제를 만드는 두 방법 = 구조성 매질 + 응집 원리의 적용 (S15)",
      "1": "✕  계면활성제는 분산(해교)을 일으키는 습윤제 → 그래서 응집제로 쓸 때 농도 조절이 필요",
      "2": "○ 전해질은 입자 간 전기적 장벽을 감소시켜 응집제로 사용 (S17)",
      "3": "✕  제타포텐셜 감소 (S17)",
      "4": "✕  그림 20-4 : (+)→(−)로 가는 동안 응집이 지속되어 F가 일정하게 유지, 충분히 (−)가 되어 다시 해교될 때 F가 감"
    },
    "exp": [
      "벤토나이트·비검(Veegum)은 틱소트로피이면서 유사소성인 현탁화제 → 가만히 두면 겔처럼 굳어 입자를 붙잡고, 흔",
      "들면(전단↑) 점도가 떨어져 흐른다 (S20).",
      "비교: 트라가칸트·알긴산나트륨·CMC-Na는 유사소성(전단박화)만, 글리세린은 뉴턴성이라 부적합.",
      "소 (S18)"
    ],
    "conceptNote": [],
    "easy": [
      "이상적인 현탁화제 = 가만히 두면 걸쭉(높은 점도), 흔들거나 따를 때 묽음(낮은 점도) = 전단박화. 유사소성(트라가",
      "칸트, 알긴산나트륨, CMC-Na) + 틱소트로피(벤토나이트, 비검)이면 방치 시 겔, 흔들면 흐름.",
      "1) 물리적으로 안정한 현탁제를 제조하기 위해 응집을 적용할 수 있다.",
      "2) 계면활성제는 응집을 일으키는 습윤제로 작용하므로 응집시키는 물질로 사용 가능하다.",
      "3) 입자 간의 전기적 장벽을 감소시킴으로 응집제 사용",
      "4) 전해질에 의해 제타포텐셜이 증가하고 느슨하게 배열된 구조 생김",
      "5) +전하에서 −전하로 이동하는 내내 cake가 형성된다.",
      "정답 1), 3)"
    ],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_14_13",
    "ch": 20,
    "code": "14-13",
    "group": "유제의 정의 · o/w vs w/o · 유화제 · 판별법",
    "freq": 7,
    "ppt": "S22–23",
    "type": "multi",
    "stem": "유탁액(=유제)의 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "한 가지 액상은 다른 액상 중에 소구 globules로서 분산되어 있다.",
      "열역학적으로 안정한 시스템이다.",
      "w/o형은 유상이 소구로서 연속상인 물에 분산된 형이다.",
      "유탁액을 물로 희석해서 잘 섞이면 o/w형이다.",
      "w/o 유제는 불용성 물질을 경구 투여할 경우 흡수율을 증가시킨다."
    ],
    "answers": [
      0,
      3
    ],
    "answerText": "①, ④",
    "choiceNotes": {
      "0": "○ 유제 = 한 액상이 다른 액상(연속상) 속에 소구(분산상)로 분산된 계 (S22)",
      "1": "✕  열역학적으로 불안정",
      "2": "✕  유상이 소구로 물에 분산된 것은 o/w",
      "3": "○ 물로 희석해서 잘 섞이면 바깥이 물 → o/w (희석 시험, S23)",
      "4": "✕  경구 투여로 흡수율을 높이는 것은 o/w 유제"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [
      "o/w = 물 속에 기름 방울(내상 = 기름, 외상 = 물) → 내복용 대부분(위장관액이 물이라서). w/o = 기름 속에 물 방",
      "울 → 외용(피부 보습감이 좋음). 어느 쪽이 될지는 부피가 아니라 유화제가 결정한다.",
      "판별법은 모두 \"바깥 상(연속상)이 무엇인가\"를 보는 것: 수용성 염료가 퍼지면, 물로 희석되면, 전류가 흐르면 →",
      "바깥이 물 → o/w."
    ],
    "prof": [
      "\"이거 물어봐요. 구분을 확실히 해야 돼요.\" — w/o는 내상이 수상·외상이 유상, o/w는 유상이 액적·외상이 물.",
      "판별법 세 번째 전도성 시험: 외상이 수상이면 전류가 잘 흐른다."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_15_3",
    "ch": 20,
    "code": "15-3",
    "group": "유제의 정의 · o/w vs w/o · 유화제 · 판별법",
    "freq": 7,
    "ppt": "S22–23",
    "type": "essay",
    "stem": "유제의 종류를 2가지로 간단하게 설명하시오. PPT S22–23",
    "options": [],
    "answers": [],
    "answerText": "o/w형(수중유형) : 유상이 소구(분산상)로 연속상인 물에 분산 — 내복·외용, 고HLB 유화제 / w/o형(유중수 형) : 수상이 소구로 연속상인 기름에 분산 — 외용, 저HLB 유화제",
    "choiceNotes": {},
    "exp": [
      "o/w(수중유형): 유상이 소구(분산상), 물이 연속상 → 내복용 대부분 + 외용, HLB 9~12 유화제 (S22, S27)",
      "w/o(유중수형): 수상이 소구(분산상), 기름이 연속상 → 외용, HLB 3~6 유화제.",
      "판별: 수용성 염료가 퍼지거나, 물로 희석되거나, 전류가 흐르면 o/w (S23)."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_18_4",
    "ch": 20,
    "code": "18-4",
    "group": "유제의 정의 · o/w vs w/o · 유화제 · 판별법",
    "freq": 7,
    "ppt": "S22–23",
    "type": "single",
    "stem": "유제에 대한 설명으로 옳은 것은?",
    "options": [
      "열역학적으로 안정하다.",
      "o/w는 유상이 소구이고 물이 분산상으로 구성되어 있다.",
      "정맥투여가 가능하지 않다.",
      "친수성 콜로이드가 유화제로써 계면장력 감소 효과가 있다."
    ],
    "answers": [
      3
    ],
    "answerText": "④",
    "choiceNotes": {
      "0": "✕  유제는 열역학적으로 불안정 — 유화제가 있어야 안정화 (S22)",
      "1": "✕  물은 연속상",
      "2": "✕  정맥투여 가능",
      "3": "○ 친수성 콜로이드도 계면장력을 낮추긴 하지만 크게 저하시키지는 않는다(S28). 족보에서는 \"감소 효과가 있긴"
    },
    "exp": [
      "함\"으로 ○ 처리."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_19_5",
    "ch": 20,
    "code": "19-5",
    "group": "유제의 정의 · o/w vs w/o · 유화제 · 판별법",
    "freq": 7,
    "ppt": "S22–23",
    "type": "multi",
    "stem": "유제에 대한 설명으로 옳은 것을 고르시오. (하는 말은 같은데 단어 표현이 다를 수 있음)",
    "options": [
      "열역학적으로 안정하다.",
      "한 액상은 반드시 극성이고, 다른 액상은 비교적 비극성이다.",
      "수상이 분산상인 유화제를 내복용으로 쓸 수 있다.",
      "유제를 물로 희석하면 o/w이다."
    ],
    "answers": [
      1,
      3
    ],
    "answerText": "②, ④",
    "choiceNotes": {
      "0": "✕  열역학적으로 불안정 (S22)",
      "1": "○ 한 액상은 반드시 극성(수상), 다른 액상은 비교적 비극성(유상) (S22)",
      "2": "✕  수상이 분산상 = w/o → 외용",
      "3": "○ 물로 희석해 섞이면 o/w (S23)"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_21_26",
    "ch": 20,
    "code": "21-26",
    "group": "유제의 정의 · o/w vs w/o · 유화제 · 판별법",
    "freq": 7,
    "ppt": "S22–23",
    "type": "ox_partial",
    "stem": "유제에 대한 설명 중 옳은 것을 모두 고르시오.",
    "options": [
      "열역학적으로 안정하다.",
      "o/w … (복원 미흡)",
      "유제는 정맥투여할 수 있다."
    ],
    "answers": [
      2
    ],
    "answerText": "o/w형(수중유형) : 유상이 소구(분산상)로 연속상인 물에 분산 — 내복·외용, 고HLB 유화제 / w/o형(유중수 형) : 수상이 소구로 연속상인 기름에 분산 — 외용, 저HLB 유화제",
    "choiceNotes": {},
    "exp": [
      "o/w(수중유형): 유상이 소구(분산상), 물이 연속상 → 내복용 대부분 + 외용, HLB 9~12 유화제 (S22, S27)",
      "w/o(유중수형): 수상이 소구(분산상), 기름이 연속상 → 외용, HLB 3~6 유화제.",
      "판별: 수용성 염료가 퍼지거나, 물로 희석되거나, 전류가 흐르면 o/w (S23)."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "복원 추정",
    "verified": "미복원 선지 포함",
    "ungradable": false,
    "oxItems": [
      {
        "idx": 0,
        "text": "열역학적으로 안정하다.",
        "restored": true,
        "isTrue": false,
        "note": ""
      },
      {
        "idx": 1,
        "text": "o/w … (복원 미흡)",
        "restored": false,
        "isTrue": null,
        "note": "원문 선지 미복원"
      },
      {
        "idx": 2,
        "text": "유제는 정맥투여할 수 있다.",
        "restored": true,
        "isTrue": true,
        "note": ""
      }
    ]
  },
  {
    "id": "ch20_23_13",
    "ch": 20,
    "code": "23-13",
    "group": "유제의 정의 · o/w vs w/o · 유화제 · 판별법",
    "freq": 7,
    "ppt": "S22–23",
    "type": "multi",
    "stem": "유제에 대한 설명으로 옳은 것은?",
    "options": [
      "연속상이 수성이고 분산상이 유제다.",
      "w/o는 수성이 분산상, 유제가 연속상",
      "계면활성제는 단층 생성",
      "친수성 콜로이드 계면활성도 크게 감소",
      "HLB 다르면 유제 불안정"
    ],
    "answers": [
      1,
      2,
      4
    ],
    "answerText": "2), 3), 5)",
    "choiceNotes": {
      "0": "△ \"연속상 수성, 분산상 유상\" = o/w의 정확한 정의이나 원문 표현이 확정되지 않아 정답에서 제외",
      "1": "○ w/o = 수상이 분산상, 유상이 연속상 (S22)",
      "2": "○ 계면활성제 → 단분자막 (S24)",
      "3": "✕  친수성 콜로이드는 계면장력을 크게 저하시키지 않음 (S28)",
      "4": "○ 유제형은 유화제의 HLB에 달려 있으므로 HLB가 맞지 않으면 불안정 (S27)"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_24_10",
    "ch": 20,
    "code": "24-10",
    "group": "유제의 정의 · o/w vs w/o · 유화제 · 판별법",
    "freq": 7,
    "ppt": "S22–23",
    "type": "multi",
    "stem": "유제 설계 및 응용에 대해서 옳은 것을 모두 고르시오.",
    "options": [
      "분산상이 연속상에 분산된 것",
      "유중수형 : 분산상이 수상, 연속상이 유상",
      "수중유형 제조 시 w/o 유화제 사용",
      "유제는 입자 크기 때문에 정맥주사 불가"
    ],
    "answers": [
      0,
      1
    ],
    "answerText": "1), 2)",
    "choiceNotes": {
      "0": "○ 유제 = 분산상이 연속상에 소구로 분산 (S22)",
      "1": "✕  열역학적으로 불안정 (S22)",
      "3": "○ 프로포폴(디프리반)처럼 정맥 주사용 유제가 있다 (S2–3 표 20-1)",
      "4": "○ 난용성 약물을 기름에 녹여 o/w 유제로 먹이면 흡수가 증가"
    },
    "exp": [
      "정답 4), 5)"
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_14_14",
    "ch": 20,
    "code": "14-14",
    "group": "응집력 > 부착력 · 유화제 3종(단분자막/다분자막/고체입자막) · HLB · Bancroft",
    "freq": 6,
    "ppt": "S24–28",
    "type": "multi",
    "stem": "유화와 관련된 설명 중 옳은 것을 모두 고르시오. (가) 서로 섞이지 않는 두 액체는 각 액체의 분자간 응집력이 두 액체 간 부착력보다 작기 때문이다. ✔  (나) HLB가 9~12이면 o/w형, 3~6이면 w/o형 emulsion이 형성된다. ✔  (다) 계면활성제는 기름/물의 계면에 흡착되어 1분자막을 형성하여 계면장력을 감소시킨다. ✔  (라) 수화된 친액성 콜로이드와 미세하게 분배된 고체 미립자들은 유화제와 같은 역할을 한다.",
    "options": [
      "가, 나",
      "나, 다",
      "나, 라",
      "나, 다, 라",
      "가, 나, 다, 라"
    ],
    "answers": [
      3
    ],
    "answerText": "④ 나, 다, 라",
    "choiceNotes": {},
    "exp": [
      "(가) ✕  응집력이 부착력보다 크기 때문",
      "(나) ○ HLB 9~12 → o/w, 3~6 → w/o (S27)",
      "(다) ○ 계면활성제는 기름/물 계면에 흡착해 단분자막 → 계면장력 감소 (S24, S26)",
      "(라) ○ 친수성 콜로이드(다분자막)와 미세 고체 입자(입자막)도 유화제 역할 (S24, S28)",
      "→ 나·다·라가 옳으므로 ④."
    ],
    "conceptNote": [],
    "easy": [
      "물과 기름이 갈라지는 이유 = 같은 분자끼리 당기는 힘(응집력) > 서로 다른 분자끼리 당기는 힘(부착력). 방울로 쪼",
      "개면 계면적이 폭증해 다시 합쳐지려 하므로 방울을 막으로 감싸는 유화제가 필요.",
      "유화제 3종 = 계면활성제(단분자막) / 친수성 콜로이드(다분자막) / 미세 고체 입자(입자막) — 공통점은 \"막을 만",
      "든다\".",
      "계면장력을 낮추는 것보다 방울을 단분자막으로 감싸 합일을 막는 것이 더 중요. 실제로는 친수성 유화제(수상) +",
      "소수성 유화제(유상)를 섞어 촘촘한 복합막을 만든다.",
      "Tween(친수성) + Span(친유성), 둘 다 비이온성. 섞는 비율로 HLB를 맞춘다: HLB 9~12 → o/w, 3~6 → w/o.",
      "Bancroft 법칙: 유화제가 더 잘 녹는 쪽이 연속상(바깥)이 된다 → 물에 잘 녹는 높은 HLB = o/w.",
      "친수성 콜로이드(아카시아, 젤라틴)는 계면장력은 별로 못 낮추지만 두꺼운 다분자막 + 점도 증가로 안정화, o/w를",
      "만든다. 고체 입자는 물에 잘 젖으면 o/w, 기름에 잘 젖으면 w/o."
    ],
    "prof": [
      "Span과 Tween은 비이온성 계면활성제라는 걸 \"잘 기억을 해주세요\".",
      "계면장력을 낮추는 것도 중요하지만 단분자막으로 액적을 둘러싸 막을 형성하는 것이 합일 방지에 더 중요.",
      "Tween을 주로 쓰면 o/w, Span을 주로 쓰면 w/o — 계면활성제가 잘 녹는 상이 연속상(Bancroft)."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_15_4",
    "ch": 20,
    "code": "15-4",
    "group": "응집력 > 부착력 · 유화제 3종(단분자막/다분자막/고체입자막) · HLB · Bancroft",
    "freq": 6,
    "ppt": "S24–28",
    "type": "essay",
    "stem": "emulsiﬁer를 3가지로 분류하라.",
    "options": [],
    "answers": [],
    "answerText": "① 계면활성제 (단분자막) ② 친수성 콜로이드 (다분자막) ③ 미세한 고체 입자 (입자막)",
    "choiceNotes": {
      "0": "계면활성제 — 계면에 흡착해 단분자막, 계면장력 감소 (S24, S26)",
      "1": "친수성 콜로이드(아카시아, 젤라틴) — 유적 주위에 다분자막, 계면장력은 크게 못 낮추지만 점도↑ (S28)",
      "2": "미세한 고체 입자(벤토나이트 등) — 계면에 흡착해 입자막 (S28)"
    },
    "exp": [
      "공통점 : 모두 분산된 입자 주위에 막을 형성해 합일을 방지 (S24)"
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_19_6",
    "ch": 20,
    "code": "19-6",
    "group": "응집력 > 부착력 · 유화제 3종(단분자막/다분자막/고체입자막) · HLB · Bancroft",
    "freq": 6,
    "ppt": "S24–28",
    "type": "ox_partial",
    "stem": "유화제에 대한 설명으로 옳은 것을 고르시오.",
    "options": [
      "계면활성제는 계면에 흡착되어 다분자막을 형성함으로써 계면장력을 감소시킨다.",
      "친수성 콜로이드는 ~에 다분자막을 형성한다.",
      "Bancroft의 법칙 (복원 미흡)",
      "유층 및 수층 모두에 젖은 미세하게 분배된 고체입자들은 유화제와 같은 역할을 한다."
    ],
    "answers": [
      1,
      3
    ],
    "answerText": "②, ④",
    "choiceNotes": {
      "0": "✕  계면활성제는 단분자막",
      "1": "○ 친수성 콜로이드는 o/w 유적 주위에 다분자막 형성 (S24, S28)",
      "2": "복원 미흡 — Bancroft 법칙 = 유화제가 더 잘 녹는 상이 연속상 (S27)",
      "3": "○ 유층·수층 모두에 젖는 미세 고체 입자는 유화제처럼 작용 (S28)"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "복원 추정",
    "verified": "미복원 선지 포함",
    "ungradable": false,
    "oxItems": [
      {
        "idx": 0,
        "text": "계면활성제는 계면에 흡착되어 다분자막을 형성함으로써 계면장력을 감소시킨다.",
        "restored": true,
        "isTrue": false,
        "note": "✕  계면활성제는 단분자막"
      },
      {
        "idx": 1,
        "text": "친수성 콜로이드는 ~에 다분자막을 형성한다.",
        "restored": true,
        "isTrue": true,
        "note": "○ 친수성 콜로이드는 o/w 유적 주위에 다분자막 형성 (S24, S28)"
      },
      {
        "idx": 2,
        "text": "Bancroft의 법칙 (복원 미흡)",
        "restored": false,
        "isTrue": null,
        "note": "복원 미흡 — Bancroft 법칙 = 유화제가 더 잘 녹는 상이 연속상 (S27)"
      },
      {
        "idx": 3,
        "text": "유층 및 수층 모두에 젖은 미세하게 분배된 고체입자들은 유화제와 같은 역할을 한다.",
        "restored": true,
        "isTrue": true,
        "note": "○ 유층·수층 모두에 젖는 미세 고체 입자는 유화제처럼 작용 (S28)"
      }
    ]
  },
  {
    "id": "ch20_22_9",
    "ch": 20,
    "code": "22-9",
    "group": "응집력 > 부착력 · 유화제 3종(단분자막/다분자막/고체입자막) · HLB · Bancroft",
    "freq": 6,
    "ppt": "S24–28",
    "type": "multi",
    "stem": "유제의 유화에 대한 설명 중 옳은 것을 모두 고르면?",
    "options": [
      "계면활성제는 계면에 흡착되어 다분자막을 형성한다.",
      "미세하게 분비된 고체 입자는 계면에 흡착해 주위 막을 형성한다.",
      "친수성 콜로이드는 단분자막을 형성한다.",
      "친수성 콜로이드는 계면장력을 크게 감소시키지는 않는다.",
      "Bancroft 법칙은 계면활성제가 더 잘 녹는 상이 분산상이다."
    ],
    "answers": [
      1,
      3
    ],
    "answerText": "2), 4)",
    "choiceNotes": {
      "0": "✕  단분자막 / 3) ✕  다분자막 / 5) ✕  연속상"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [
      "Span과 Tween은 비이온성 계면활성제라는 걸 \"잘 기억을 해주세요\".",
      "계면장력을 낮추는 것도 중요하지만 단분자막으로 액적을 둘러싸 막을 형성하는 것이 합일 방지에 더 중요.",
      "Tween을 주로 쓰면 o/w, Span을 주로 쓰면 w/o — 계면활성제가 잘 녹는 상이 연속상(Bancroft)."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_24_11",
    "ch": 20,
    "code": "24-11",
    "group": "응집력 > 부착력 · 유화제 3종(단분자막/다분자막/고체입자막) · HLB · Bancroft",
    "freq": 6,
    "ppt": "S24–28",
    "type": "multi",
    "stem": "유화에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "계면활성제는 기름/물 계면에 흡착되어 단분자막을 형성해 계면장력 감소시킨다.",
      "수화된 친액성 콜로이드는 다분자막을 형성하고, 계면장력을 크게 저하시킨다.",
      "미세한 고체입자는 섞이지 않는 두 액체 상들 사이의 계면에 흡착됨으로써 분산된 입자 주위에 막을 형성한다.",
      "서로 섞이지 않는 두 액체는 명확히 구분되는 두 층으로 분리되고, 이는 각 액체의 분자간 부착력이 응집력보다 크기 때문이다.",
      "Bancroft 법칙은 계면활성제가 더 잘 녹는 상이 연속상이 되는 것을 말한다."
    ],
    "answers": [
      0,
      2,
      4
    ],
    "answerText": "1), 3), 5)",
    "choiceNotes": {
      "0": "○ 계면활성제 → 단분자막, 계면장력 감소 (S24)",
      "1": "✕  계면장력을 크게 저하시키지 않는다",
      "2": "○ 고체 입자 → 계면 흡착, 입자 주위 막 (S24)",
      "3": "✕  응집력 > 부착력",
      "4": "○ Bancroft: 계면활성제가 더 잘 녹는 상 = 연속상 (S27)"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_25_7",
    "ch": 20,
    "code": "25-7",
    "group": "응집력 > 부착력 · 유화제 3종(단분자막/다분자막/고체입자막) · HLB · Bancroft",
    "freq": 6,
    "ppt": "S24–28",
    "type": "ox_partial",
    "stem": "유제에 관해 옳은 것을 모두 고르시오. (원본 번호 누락 — 6 또는 7번)",
    "options": [
      "계면활성제는 ~ 다중막을 형성한다.",
      "유제는 한 가지가 아니라 여러 가지를 조합하여 사용한다.",
      "HLB가 높으면 W/O 낮으면 O/W",
      "친수성 콜로이드는 계면 장력을 크게 떨어뜨리지 않는다.",
      "~에 있는 미세 분자(?)는 계면에 흡착되어 주변 유성분자(?)에 막을 형성한다. (복원 불확실)"
    ],
    "answers": [
      1,
      3
    ],
    "answerText": "2), 4)",
    "choiceNotes": {
      "0": "✕  계면활성제 → 단분자막 (다분자막은 친수성 콜로이드)",
      "1": "○ 유제 제조 시 한 가지보다 여러 종류의 유화제를 조합해 계면에 복합체막을 만든다. (S26)",
      "2": "✕  반대. HLB 높음(9~12) → o/w, 낮음(3~6) → w/o",
      "3": "○ 친수성 콜로이드는 계면장력을 크게 떨어뜨리지 않는다 (S28)",
      "4": "원문 복원 불확실. \"유층·수층 모두에 젖는 미세한 고체 입자가 계면에 흡착해 입자막 형성\"이 교재 서술."
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "복원 추정",
    "verified": "미복원 선지 포함",
    "ungradable": false,
    "oxItems": [
      {
        "idx": 0,
        "text": "계면활성제는 ~ 다중막을 형성한다.",
        "restored": true,
        "isTrue": false,
        "note": "✕  계면활성제 → 단분자막 (다분자막은 친수성 콜로이드)"
      },
      {
        "idx": 1,
        "text": "유제는 한 가지가 아니라 여러 가지를 조합하여 사용한다.",
        "restored": true,
        "isTrue": true,
        "note": "○ 유제 제조 시 한 가지보다 여러 종류의 유화제를 조합해 계면에 복합체막을 만든다. (S26)"
      },
      {
        "idx": 2,
        "text": "HLB가 높으면 W/O 낮으면 O/W",
        "restored": true,
        "isTrue": false,
        "note": "✕  반대. HLB 높음(9~12) → o/w, 낮음(3~6) → w/o"
      },
      {
        "idx": 3,
        "text": "친수성 콜로이드는 계면 장력을 크게 떨어뜨리지 않는다.",
        "restored": true,
        "isTrue": true,
        "note": "○ 친수성 콜로이드는 계면장력을 크게 떨어뜨리지 않는다 (S28)"
      },
      {
        "idx": 4,
        "text": "~에 있는 미세 분자(?)는 계면에 흡착되어 주변 유성분자(?)에 막을 형성한다. (복원 불확실)",
        "restored": false,
        "isTrue": null,
        "note": "원문 복원 불확실. \"유층·수층 모두에 젖는 미세한 고체 입자가 계면에 흡착해 입자막 형성\"이 교재 서술."
      }
    ]
  },
  {
    "id": "ch20_25_8",
    "ch": 20,
    "code": "25-8",
    "group": "응집력 > 부착력 · 유화제 3종(단분자막/다분자막/고체입자막) · HLB · Bancroft",
    "freq": 6,
    "ppt": "S24–28",
    "type": "ox_partial",
    "stem": "유화제 관련 설명 모두 고르시오.",
    "options": [
      "계면활성제는 다분자층으로 안정화",
      "친수성 콜로이드는 계면장력을 크게 저하시키지 않음",
      "유제 만드는 데 여러 종류 유화제 사용함",
      "유층 및 수층 모두에 젖은 미세하게 분배된 고체입자 합일 방지함",
      "(복원 X)"
    ],
    "answers": [
      1,
      2,
      3
    ],
    "answerText": "2), 3), 4)",
    "choiceNotes": {
      "0": "✕  단분자막(단분자층)",
      "1": "○ 친수성 콜로이드 — 계면장력 크게 저하 X (S28)",
      "2": "○ 한 가지보다 여러 유화제를 조합(수상엔 친수성, 유상엔 소수성)해 복합체막 형성 (S26)",
      "3": "○ 고체 입자가 계면에 농축되어 입자성 필름을 형성 → 합일 방지 (S28)"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "복원 추정",
    "verified": "미복원 선지 포함",
    "ungradable": false,
    "oxItems": [
      {
        "idx": 0,
        "text": "계면활성제는 다분자층으로 안정화",
        "restored": true,
        "isTrue": false,
        "note": "✕  단분자막(단분자층)"
      },
      {
        "idx": 1,
        "text": "친수성 콜로이드는 계면장력을 크게 저하시키지 않음",
        "restored": true,
        "isTrue": true,
        "note": "○ 친수성 콜로이드 — 계면장력 크게 저하 X (S28)"
      },
      {
        "idx": 2,
        "text": "유제 만드는 데 여러 종류 유화제 사용함",
        "restored": true,
        "isTrue": true,
        "note": "○ 한 가지보다 여러 유화제를 조합(수상엔 친수성, 유상엔 소수성)해 복합체막 형성 (S26)"
      },
      {
        "idx": 3,
        "text": "유층 및 수층 모두에 젖은 미세하게 분배된 고체입자 합일 방지함",
        "restored": true,
        "isTrue": true,
        "note": "○ 고체 입자가 계면에 농축되어 입자성 필름을 형성 → 합일 방지 (S28)"
      },
      {
        "idx": 4,
        "text": "(복원 X)",
        "restored": false,
        "isTrue": null,
        "note": "원문 선지 미복원"
      }
    ]
  },
  {
    "id": "ch20_14_17",
    "ch": 20,
    "code": "14-17",
    "group": "마이크로에멀젼 vs 나노에멀젼 · 다중 에멀젼",
    "freq": 5,
    "ppt": "S30–33",
    "type": "multi",
    "stem": "마이크로에멀전에 대한 설명으로 옳지 않은 것을 모두 고르시오.",
    "options": [
      "투명한 용액으로 보인다.",
      "열역학적으로 안정하다.",
      "입자의 크기는 10–200 μm이다.",
      "o/w 또는 w/o형이다.",
      "난용성 약물 봉입 시 생체이용률이 감소한다."
    ],
    "answers": [
      2,
      4
    ],
    "answerText": "③, ⑤ (옳지 않은 것)",
    "choiceNotes": {
      "0": "○(옳은 서술) 마이크로에멀젼은 광학적으로 투명 (S30)",
      "1": "○(옳은 서술) 열역학적으로 안정 (S30, S32)",
      "2": "✕  1~100 nm / ⑤ ✕  생체이용률 증가",
      "3": "○(옳은 서술) o/w형 또는 w/o형 모두 가능 (S30)"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [
      "다중 에멀젼(w/o/w): 물방울을 품은 기름방울이 다시 물에 떠 있는 구조 → 안쪽 물방울에 약을 가둬 바깥으로 새",
      "는 것을 줄인다.",
      "마이크로에멀젼은 보조계면활성제(예: pentanol)를 함께 써야 투명하고 안정하게 만들어진다.",
      "3상 평형도(물·기름·계면활성제 삼각 그래프)에서 마이크로에멀젼이 생기는 영역(ME region)을 찾아 그 조성으로",
      "만든다.",
      "나노에멀젼은 작아서 크리밍·침강·합일은 잘 안 일어나지만, 작은 방울이 녹아 큰 방울로 옮겨가는 Ostwald 숙성",
      "이 주된 불안정 기전이다."
    ],
    "prof": [
      "마이크로에멀젼은 이름은 \"마이크로\"지만 액적 크기 단위는 나노미터 — \"시험 보게 해도 잘 모를 가능성이 높아",
      "요\".",
      "의약품 쪽에서는 마이크로·나노에멀젼 연구를 많이 하고, 마이크로에멀젼은 이미 상용화 제품이 있다."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_16_10",
    "ch": 20,
    "code": "16-10",
    "group": "마이크로에멀젼 vs 나노에멀젼 · 다중 에멀젼",
    "freq": 5,
    "ppt": "S30–33",
    "type": "multi",
    "stem": "마이크로에멀전에 관한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "열역학적으로 안정",
      "투명하게 보인다.",
      "입자 크기가 마이크로미터 단위이다.",
      "난용성 물질의 가용화에 이용된다."
    ],
    "answers": [
      0,
      1,
      3
    ],
    "answerText": "①, ②, ④",
    "choiceNotes": {
      "0": "○ 열역학적으로 안정(자유에너지가 분리된 상태보다 낮음) (S32)",
      "1": "○ 광학적으로 투명·등방성 (S30)",
      "2": "✕  이름과 달리 nm 단위(1~100 nm)",
      "3": "○ 난용성 약물(항암제) 봉입 → 생체이용률↑ (S31)"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_17_9",
    "ch": 20,
    "code": "17-9",
    "group": "마이크로에멀젼 vs 나노에멀젼 · 다중 에멀젼",
    "freq": 5,
    "ppt": "S30–33",
    "type": "single",
    "stem": "마이크로에멀전의 특징으로 옳은 것은?",
    "options": [
      "물과 기름으로만 만들 수 있다.",
      "불안정할 수 있다.",
      "불투명한 용액으로 보인다.",
      "입자의 크기는 10–200 nm이다.",
      "난용성 약물 봉입 시 생체이용률이 증가한다."
    ],
    "answers": [
      4
    ],
    "answerText": "⑤",
    "choiceNotes": {
      "0": "✕  계면활성제(+보조계면활성제) 필요 / ② ✕  열역학적으로 안정 / ③ ✕  투명 / ④ ✕  1~100 nm",
      "4": "○ 난용성 약물 봉입 시 생체이용률 증가 (S31)"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_23_15",
    "ch": 20,
    "code": "23-15",
    "group": "마이크로에멀젼 vs 나노에멀젼 · 다중 에멀젼",
    "freq": 5,
    "ppt": "S30–33",
    "type": "multi",
    "stem": "마이크로에멀전에 대해 옳은 것을 고르시오.",
    "options": [
      "투명함",
      "열역학적으로 안정하다.",
      "입자크기가 nm 단위이다.",
      "o/w, w/o로 만들 수 있다.",
      "난용성 약물을 제조할 수 있다."
    ],
    "answers": [
      0,
      1,
      2,
      3,
      4
    ],
    "answerText": "1), 2), 3), 4), 5) 모두",
    "choiceNotes": {},
    "exp": [],
    "conceptNote": [
      "• 나노에멀젼은 작아서 크리밍·침강·합일은 잘 안 일어나지만, 작은 방울이 녹아 큰 방울로 옮겨가는 Ostwald 숙성",
      "이 주된 불안정 기전이다."
    ],
    "easy": [],
    "prof": [
      "마이크로에멀젼은 이름은 \"마이크로\"지만 액적 크기 단위는 나노미터 — \"시험 보게 해도 잘 모를 가능성이 높아",
      "요\".",
      "의약품 쪽에서는 마이크로·나노에멀젼 연구를 많이 하고, 마이크로에멀젼은 이미 상용화 제품이 있다."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_25_10",
    "ch": 20,
    "code": "25-10",
    "group": "마이크로에멀젼 vs 나노에멀젼 · 다중 에멀젼",
    "freq": 5,
    "ppt": "S30–33",
    "type": "multi",
    "stem": "유제에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "마이크로에멀전은 열역학적으로 안정하다.",
      "나노에멀전은 자기조립과 같이 ~ 에너지 가해주지 않아도 형성됨",
      "수난용성 약물의 용해도를 높이기 위해 마이크로에멀전을 사용할 수 있다.",
      "마이크로에멀전과 나노에멀전 모두 광학적 등방성을 가진다.",
      "다중 에멀전은 제어, 지속, 표적 전달을 위해 사용할 수 있다."
    ],
    "answers": [
      0,
      2,
      4
    ],
    "answerText": "1), 3), 5)",
    "choiceNotes": {
      "0": "○ 마이크로에멀젼은 열역학적으로 안정 (S32)",
      "1": "✕  에너지를 가하지 않아도 자발적으로 형성되는 것은 마이크로에멀젼. 나노에멀젼은 고압 균질화·초음파 등 에너",
      "2": "○ 난용성 약물 용해도·생체이용률↑ (S31)",
      "3": "✕  교재에서 \"광학적으로 투명하며 등방성\"은 마이크로에멀젼의 정의로 서술 (S30). 나노에멀젼은 투명하지만 열",
      "4": "○ (S30)"
    },
    "exp": [
      "지 투입 필요 (S33)",
      "역학적으로 불안정한 분산계."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_14_10",
    "ch": 20,
    "code": "14-10",
    "group": "유제 불안정화 4가지 · 크리밍과 Stokes 법칙 · 안정화 인자",
    "freq": 10,
    "ppt": "S34–37",
    "type": "essay",
    "stem": "비중이 0.90인 광유를 함유하는 어떤 o/w형 유탁액을 비중이 1.05인 수상에 분산시켰을 때, 기름 입자들이 5 μm의 평균 지름을 갖고 있 고, 외부상의 점도는 0.5 poise일 때, 속도는 얼마인가?",
    "options": [],
    "answers": [],
    "answerText": "−4.08 × 10−6 cm/s (음수 = 상향 크리밍)",
    "choiceNotes": {},
    "exp": [
      "v = d2(ρs − ρo)g / 18ηo = (5 × 10−4)2 × (0.90 − 1.05) × 981 / (18 × 0.5) v = −4.08 × 10−6 cm/s ≈ −0.35 cm/day d는 cm 단위로 환산(5 μm = 5 × 10−4 cm), g = 981 cm/s2, ρs = 분산상(기름) 0.90, ρo = 연속상(물) 1.05",
      "속도가 음(−)인 것은 분산상 밀도 < 연속상 밀도 → 기름방울이 위로 떠오르는 상향 크리밍(o/w)을 뜻함 (S36)",
      "크리밍 속도 감소 : 점도증가제로 ηo↑, 균질화로 d↓, 밀도차 줄이기"
    ],
    "conceptNote": [],
    "easy": [
      "불안정화 4가지: 응집(뭉침, 막은 그대로) → 크리밍(위/아래로 분리, 흔들면 복원) → 합일(방울끼리 합쳐짐, 비가",
      "역) → 파괴(완전 분리). 따로 Ostwald 숙성(작은 방울 → 큰 방울).",
      "크리밍 방향 = Stokes 식의 밀도 차 부호: o/w(기름이 물보다 가벼움) → 위로 뜸(상향, 속도 음수), w/o → 아래",
      "로.",
      "크리밍 줄이기: 점도증가제(후화제), 방울 크기↓(균질화), 두 상의 밀도를 같게(온도 때문에 어려움).",
      "크리밍 = 가역(흔들면 복원), 파괴 = 비가역(막이 깨져 합쳐짐).",
      "안정화 인자 4가지 중 유화제 막이 가장 중요. 입자가 작다고·점도가 높다고 무조건 안정하지 않고 \"최적값\"이 있",
      "다. 상용적비는 50:50 근처가 가장 안정(2차적 영향)."
    ],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_14_15",
    "ch": 20,
    "code": "14-15",
    "group": "유제 불안정화 4가지 · 크리밍과 Stokes 법칙 · 안정화 인자",
    "freq": 10,
    "ppt": "S34–37",
    "type": "multi",
    "stem": "유탁액(=유제)의 안정화와 관련된 인자를 모두 고르시오.",
    "options": [
      "입자 크기",
      "유화제",
      "계면활성제(= 유화제)",
      "점도",
      "공극률"
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "answerText": "①, ②, ③, ④",
    "choiceNotes": {
      "0": "·④ ○ 안정화 인자 4가지 = 입자 크기, 점도, 상용적비, 유화제 (S37)",
      "1": "·③ ○ 유화제(계면활성제)는 그중 가장 중요한 인자 — 계면 막의 물리적 성질 (S37)",
      "4": "✕  안정화 인자는 입자 크기, 점도, 상용적비, 유화제"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_14_16",
    "ch": 20,
    "code": "14-16 = 17-8",
    "group": "유제 불안정화 4가지 · 크리밍과 Stokes 법칙 · 안정화 인자",
    "freq": 10,
    "ppt": "S34–37",
    "type": "essay",
    "stem": "전상의 정의를 설명하고, 제조적인 측면의 의의를 설명하시오.",
    "options": [],
    "answers": [],
    "answerText": "전상(phase inversion) : 유제가 조건 변화에 따라 그 형이 변하는 현상 (o/w ↔ w/o)",
    "choiceNotes": {},
    "exp": [
      "제조적 의의 : 제조 중 전상을 조절하면 흔히 더 우수한(미세하고 균일한) 제품을 만들 수 있지만, 제조 중·후에 다른",
      "인자(온도, 전해질, 상용적비 등)에 의해 의도치 않게 전상이 일어나는 것은 곤란하다.",
      "분산상 부피분율이 약 0.74를 넘으면 전상이 일어남 (S39)"
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_15__",
    "ch": 20,
    "code": "15-?",
    "group": "유제 불안정화 4가지 · 크리밍과 Stokes 법칙 · 안정화 인자",
    "freq": 10,
    "ppt": "S34–37",
    "type": "essay",
    "stem": "(a) 크리밍에 대한 설명이 문제에 주어지고 이 설명은 어떤 개념에 대한 설명인가? (b) 이 현상이 나타나지 않게 하기 위하여 ( )을 첨가해준 다.",
    "options": [],
    "answers": [],
    "answerText": "(a) 크리밍(creaming) (b) 후화제(점도증가제, thickening agent)",
    "choiceNotes": {},
    "exp": [
      "※ 2015 원본에서 문항 번호가 복구되지 않은 문제입니다.",
      "(a) 중력 때문에 분산된 입자·ﬂoc이 위나 아래로 분리되는 현상 = 크리밍(creaming), 흔들면 복원되는 가역 과정",
      "(S34, S36)",
      "(b) Stokes 식의 분모(점도)를 키우면 속도가 느려지므로 점도증가제(후화제, thickening agent) —",
      "methylcellulose, tragacanth, sodium alginate (S36)"
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_18_5",
    "ch": 20,
    "code": "18-5 = 19-7",
    "group": "유제 불안정화 4가지 · 크리밍과 Stokes 법칙 · 안정화 인자",
    "freq": 10,
    "ppt": "S34–37",
    "type": "multi",
    "stem": "유제에 대한 설명으로 맞는 것은?",
    "options": [
      "creaming은 비가역적이다.",
      "마이크로에멀전은 binary phase diagram으로 특징지어질 수 있다.",
      "유제가 조건 변화에 따라 그 형이 변화하는 것을 breaking이라 한다.",
      "creaming 속도 감소를 위해서 입자크기 감소해야 한다.",
      "마이크로에멀전은 투명하다."
    ],
    "answers": [
      3,
      4
    ],
    "answerText": "④, ⑤",
    "choiceNotes": {
      "0": "✕  creaming은 가역적 / ② ✕  ternary(3상) phase diagram / ③ ✕  형이 바뀌는 것은 전상(phase",
      "3": "○ Stokes 법칙 v ∝ d2 → 균질화로 입자 크기 감소 (S36)",
      "4": "○ 마이크로에멀젼은 투명 (S30)"
    },
    "exp": [
      "inversion)"
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_21_27",
    "ch": 20,
    "code": "21-27",
    "group": "유제 불안정화 4가지 · 크리밍과 Stokes 법칙 · 안정화 인자",
    "freq": 10,
    "ppt": "S34–37",
    "type": "multi",
    "stem": "다음 중 옳은 보기를 모두 고르시오.",
    "options": [
      "Creaming은 가역적 과정이다.",
      "전상에 의해 흔히 보다 우수한 제품이 만들어질 수 있으나 제조 중 또는 제조 후 다른 인자들에 의해 전상이 일어나는 것은 곤란하다.",
      "Breaking은 비가역 과정이다.",
      "Creaming의 속도를 감소시키기 위해 점도증가제(후화제)를 사용한다.",
      "친수성 콜로이드는 o/w 유제에서 단분자막을 형성하고 표면장력을 크게 감소시킨다."
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "answerText": "1), 2), 3), 4)",
    "choiceNotes": {
      "0": "○ 크리밍은 흔들면 복원되는 가역 과정 (S34, S37)",
      "1": "○ 전상은 제조 단계에서 일부러 이용하면 좋은 제품이 되지만, 제조 중·후에 다른 인자로 일어나면 불안정의 징후",
      "2": "○ 파괴(breaking)는 막이 깨져 합쳐진 것이라 비가역 (S37)",
      "3": "○ 크리밍 속도↓ → 점도증가제(후화제) (S36)",
      "4": "✕  다분자막, 계면장력을 크게 감소시키지 않음"
    },
    "exp": [
      "라 곤란"
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_22_10",
    "ch": 20,
    "code": "22-10",
    "group": "유제 불안정화 4가지 · 크리밍과 Stokes 법칙 · 안정화 인자",
    "freq": 10,
    "ppt": "S34–37",
    "type": "multi",
    "stem": "유제의 물리적 안정성에 대해 맞는 것을 모두 고르시오.",
    "options": [
      "분산상밀도 < 연속상밀도일 때 상향크리밍이라고 한다.",
      "내부상이 합일되지 않아야 한다.",
      "creaming의 속도를 증가시키기 위해서는 후화제를 첨가하면 된다.",
      "breaking은 가역적이다.",
      "유제의 안정화에 관련된 인자로는 입자크기, 점도, 상용적비, 유화제"
    ],
    "answers": [
      0,
      1,
      4
    ],
    "answerText": "1), 2), 5)",
    "choiceNotes": {
      "0": "○ 분산상 밀도 < 연속상 밀도(o/w) → 위로 뜨는 상향 크리밍, Stokes 속도는 음수 (S36)",
      "1": "○ 좋은 유제의 조건: 내부상이 합일되지 않아야 함",
      "2": "✕  후화제는 크리밍 속도를 감소 / 4) ✕  breaking은 비가역",
      "4": "○ 안정화 인자 = 입자 크기, 점도, 상용적비, 유화제 (S37)"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_23_14",
    "ch": 20,
    "code": "23-14",
    "group": "유제 불안정화 4가지 · 크리밍과 Stokes 법칙 · 안정화 인자",
    "freq": 10,
    "ppt": "S34–37",
    "type": "multi",
    "stem": "옳은 것을 모두 고르시오.",
    "options": [
      "분산상 밀도가 연속상 밀도보다 작을 때 하향 크리밍이 일어난다.",
      "크리밍 속도 증가를 위해 후화제를 사용한다.",
      "크리밍은 가역과정이다.",
      "전상에 의해 흔히 보다 우수한 제품이 만들어질 수 있으나 제조 중 또는 제조 후 다른 인자들에 의해 전상이 일어나는 것은 곤란하다.",
      "유제의 안정화에 관련된 인자로는 입자크기, 점도, 상용적비, 유화제 등이 있다."
    ],
    "answers": [
      2,
      3,
      4
    ],
    "answerText": "3), 4), 5)",
    "choiceNotes": {
      "0": "✕  분산상 밀도 < 연속상 밀도 → 상향 크리밍 / 2) ✕  크리밍 속도 감소",
      "2": "○ 크리밍 = 가역 (S34)",
      "3": "○ 전상은 제조 후 외부 요인으로 일어나면 곤란",
      "4": "○ 안정화 인자 4가지 (S37)"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_24_12",
    "ch": 20,
    "code": "24-12",
    "group": "유제 불안정화 4가지 · 크리밍과 Stokes 법칙 · 안정화 인자",
    "freq": 10,
    "ppt": "S34–37",
    "type": "multi",
    "stem": "유제의 안정성에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "상향크리밍 : 분산상밀도 < 연속상밀도 (w/o)",
      "크리밍속도를 감소시키기 위해 점도증가제를 사용한다.",
      "breaking : 응집괴를 재분산시키는 ~",
      "전상 : 제조 중 또는 후에 외부요인에 의해 나타나면 곤란하다.",
      "입자크기가 증가하면 안정성이 증가한다."
    ],
    "answers": [
      0,
      1,
      3
    ],
    "answerText": "1), 2), 4)",
    "choiceNotes": {
      "0": "○ 처리. 단, 강의자료에서 상향 크리밍은 \"주로 o/w\"로 서술되어 있어 괄호의 (w/o)는 복원 오류일 가능성이 큼.",
      "1": "○ 크리밍 속도↓ → 점도증가제 (S36)",
      "2": "✕  breaking은 비가역 — 단순 혼합으로 재분산되지 않음",
      "3": "○ 전상이 제조 중·후 외부 요인으로 일어나면 곤란",
      "4": "✕  입자 크기 증가 → 크리밍 속도↑, 합일 위험 → 안정성 감소"
    },
    "exp": [
      "밀도 관계(분산상 < 연속상)가 핵심."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_25_9",
    "ch": 20,
    "code": "25-9",
    "group": "유제 불안정화 4가지 · 크리밍과 Stokes 법칙 · 안정화 인자",
    "freq": 10,
    "ppt": "S34–37",
    "type": "ox_partial",
    "stem": "유제의 물리적 안정성에 대해 옳은 것을 모두 고르시오.",
    "options": [
      "크리밍은 부드럽게 흔들면 원상태로 복원 가능하다.",
      "점도증가제는 크리밍의 속도를 증가시킨다.",
      "파괴는 가역적이다.",
      "오스트발트 숙성은 작은 입자 소멸하고 큰 입자가 성장하는 현상이다.",
      "파괴는 합일의 전조 증상이다."
    ],
    "answers": [
      0,
      3
    ],
    "answerText": "1), 4)",
    "choiceNotes": {
      "0": "○ 크리밍은 부드럽게 흔들면 원상태로 복원 (S34)",
      "1": "✕  감소 / 3) ✕  비가역적",
      "3": "○ Ostwald 숙성 = 작은 입자가 녹아 사라지고 큰 입자가 성장 (S34)",
      "4": "✕  응집이 합일의 전조 현상이다. 파괴(breaking)는 합일의 최종 결과(완전한 상분리). (S34)"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "복원 추정",
    "verified": "미복원 선지 포함",
    "ungradable": false,
    "oxItems": [
      {
        "idx": 0,
        "text": "크리밍은 부드럽게 흔들면 원상태로 복원 가능하다.",
        "restored": false,
        "isTrue": null,
        "note": "○ 크리밍은 부드럽게 흔들면 원상태로 복원 (S34)"
      },
      {
        "idx": 1,
        "text": "점도증가제는 크리밍의 속도를 증가시킨다.",
        "restored": true,
        "isTrue": false,
        "note": "✕  감소 / 3) ✕  비가역적"
      },
      {
        "idx": 2,
        "text": "파괴는 가역적이다.",
        "restored": true,
        "isTrue": false,
        "note": ""
      },
      {
        "idx": 3,
        "text": "오스트발트 숙성은 작은 입자 소멸하고 큰 입자가 성장하는 현상이다.",
        "restored": true,
        "isTrue": true,
        "note": "○ Ostwald 숙성 = 작은 입자가 녹아 사라지고 큰 입자가 성장 (S34)"
      },
      {
        "idx": 4,
        "text": "파괴는 합일의 전조 증상이다.",
        "restored": true,
        "isTrue": false,
        "note": "✕  응집이 합일의 전조 현상이다. 파괴(breaking)는 합일의 최종 결과(완전한 상분리). (S34)"
      }
    ]
  },
  {
    "id": "ch20_14_19",
    "ch": 20,
    "code": "14-19",
    "group": "연고 기제의 분류 : 탄화수소 · 흡수 · w/o 유제 · o/w 유제(수세성) · 수용성",
    "freq": 6,
    "ppt": "S42–44",
    "type": "single",
    "stem": "반고체 약제에 대한 설명 중 옳지 않은 것은?",
    "options": [
      "하이드로겔은 콜로이드 상태로 분산되거나 물에 가용성인 유기 또는 무기성분을 포함한다.",
      "오르가노겔에는 바셀린과 카르보왁스가 있다.",
      "유화된 기제는 보통 흡수기제라고도 부른다.",
      "유제형 기제는 유질성 제품보다 물에 대한 친화력이 높다.",
      "유질성 기제는 원래 수분을 함유하지 않으나 수분을 흡수해서 w/o 또는 o/w 유탁액이 될 수도 있다."
    ],
    "answers": [
      4
    ],
    "answerText": "⑤ (옳지 않은 것)",
    "choiceNotes": {
      "1": "(구판 내용) 오르가노겔(유기겔)의 예로 바셀린, 카르보왁스(PEG)가 교재에 실려 있음 → 옳은 서술로 처리",
      "2": "(구판 내용) 유화된 기제(emulsion base)를 흡수기제와 함께 분류하던 서술 → 옳은 서술로 처리. 정답은 ⑤.",
      "4": "✕  수분을 흡수해 유제가 되는 것은 흡수 기제"
    },
    "exp": [
      "※ ①~④는 7판 교재(유기겔·하이드로겔 분류) 기준 서술이라 현 강의자료와 표현이 다를 수 있습니다."
    ],
    "conceptNote": [],
    "easy": [
      "크림: w/o = 콜드크림, o/w = 배니싱 크림. 바깥이 물인 o/w가 물로 더 잘 씻긴다. 겔은 물이 많아 세균이 잘 자라",
      "므로 방부제(약 0.1%)가 필요.",
      "흡수 기제 = 원래 물이 없지만 물을 흡수해 w/o 유제가 되는 기제(친수성 바셀린, 무수 라놀린은 물을 35%까지 흡",
      "수). 족보 단골 문장.",
      "연고 기제 4종을 물과 친한 순서로: 탄화수소(바셀린) < 흡수 기제 < 유제성(o/w, 수세성) < 수용성(PEG). 수용성",
      "은 탄화수소의 정반대(차단 효과 X, 기름기 X, 물로 씻김).",
      "PEG는 분자량이 작으면(약 600 이하) 액체, 크면 고체 → 섞어서 원하는 굳기를 만든다."
    ],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_16_12",
    "ch": 20,
    "code": "16-12 = 22-11",
    "group": "연고 기제의 분류 : 탄화수소 · 흡수 · w/o 유제 · o/w 유제(수세성) · 수용성",
    "freq": 6,
    "ppt": "S42–44",
    "type": "short",
    "stem": "원래는 수분을 함유하지 않으나 수분을 흡수해서 w/o형 또는 o/w형 유제가 될 수 있는 것은?",
    "options": [],
    "answers": [],
    "answerText": "흡수 기제 (absorption base)",
    "choiceNotes": {},
    "exp": [
      "흡수 기제 = 탄화수소 기제에 계면활성제(콜레스테롤, 라놀린 등)를 넣어 원래 물은 없지만 물을 흡수해 w/o 유제가",
      "되는 기제 (S43). 예: 친수성 바셀린, 무수 라놀린(물 35%까지 흡수).",
      "비교: 탄화수소 기제는 물을 거의 못 품고, 유제성 기제는 이미 물을 포함한 o/w."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false,
    "shortAliases": [
      "흡수 기제 (absorption base)",
      "absorption base",
      "흡수 기제"
    ]
  },
  {
    "id": "ch20_24_13",
    "ch": 20,
    "code": "24-13",
    "group": "연고 기제의 분류 : 탄화수소 · 흡수 · w/o 유제 · o/w 유제(수세성) · 수용성",
    "freq": 6,
    "ppt": "S42–44",
    "type": "single",
    "stem": "반고형제 중 원래는 수분을 함유하지 않으나, 수분을 흡수해서 w/o형 또는 o/w형 유제가 되는 것은?",
    "options": [
      "유화된 기제",
      "유기겔",
      "흡수기제",
      "하이드로겔",
      "유질성 제품"
    ],
    "answers": [
      2
    ],
    "answerText": "3) 흡수기제",
    "choiceNotes": {
      "0": "·5) ✕  유화된 기제·유질성 제품은 각각 이미 유제이거나 물을 거의 못 품는 기제",
      "1": "·4) ✕  유기겔·하이드로겔은 겔이지 흡수 기제가 아님",
      "2": "○ 흡수기제 — 원래 물이 없지만 물을 흡수해 유제가 됨 (S43)"
    },
    "exp": [
      "※ 강의자료에는 흡수 기제가 \"소량의 수성 용액 포함 시 w/o 유제를 형성\"으로만 기재되어 있습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_17_10",
    "ch": 20,
    "code": "17-10",
    "group": "연고 기제의 분류 : 탄화수소 · 흡수 · w/o 유제 · o/w 유제(수세성) · 수용성",
    "freq": 6,
    "ppt": "S42–44",
    "type": "short",
    "stem": "반고체에 대한 설명.",
    "options": [],
    "answers": [],
    "answerText": "고체와 액체 사이의 고유한 특성을 갖는 계",
    "choiceNotes": {},
    "exp": [
      "반고체(반고형제) = 고체와 액체 사이의 고유한 특성을 갖는 계 — 크림, 겔, 연고, 좌제 (S41–45)."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false,
    "shortAliases": [
      "고체와 액체 사이의 고유한 특성을 갖는 계"
    ]
  },
  {
    "id": "ch20_17_12",
    "ch": 20,
    "code": "17-12",
    "group": "연고 기제의 분류 : 탄화수소 · 흡수 · w/o 유제 · o/w 유제(수세성) · 수용성",
    "freq": 6,
    "ppt": "S42–44",
    "type": "multi",
    "stem": "반고형제에 대한 설명 중 옳은 것을 모두 고르시오.",
    "options": [
      "카르보왁스는 극성이며 고분자 PEG를 포함한다.",
      "유질성 제품은 유제형 기제보다 물에 대한 친화력이 높다.",
      "유화된 기제는 제조 도중 물이 혼입되는 w/o 기제이다.",
      "o/w형은 물이 잘 증발되지 않는다."
    ],
    "answers": [
      0,
      2
    ],
    "answerText": "①, ③",
    "choiceNotes": {
      "0": "○ 카르보왁스(Carbowax) = PEG의 상품명 → 수용성 기제",
      "1": "✕  유질성(탄화수소) 기제는 물에 대한 친화력이 낮다",
      "2": "○ (구판 서술) 유화된 기제 = 제조 중 물이 혼입되는 w/o 기제",
      "3": "✕  물이 잘 증발되지 않는 것은 외상이 기름인 w/o형"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_25_11",
    "ch": 20,
    "code": "25-11",
    "group": "연고 기제의 분류 : 탄화수소 · 흡수 · w/o 유제 · o/w 유제(수세성) · 수용성",
    "freq": 6,
    "ppt": "S42–44",
    "type": "single",
    "stem": "연고제형 중 w/o 기제인 것은?",
    "options": [
      "바셀린",
      "수화라놀린",
      "콜드크림",
      "수화성연고",
      "PEG"
    ],
    "answers": [
      2
    ],
    "answerText": "3) 콜드크림 (족보 정답)",
    "choiceNotes": {
      "0": "탄화수소 기제 / 4) 수세성(o/w) 기제로 추정 / 5) 수용성 기제",
      "2": "○ 콜드크림 = cetyl ester wax + 백색 wax + 미네랄오일 + 붕사 + 물 → w/o 유제 기제 (S42–43). 배니싱 크림"
    },
    "exp": [
      "※ 강의자료(S43)에는 w/o 유제 기제로 Cold cream과 수화 라놀린이 함께 나옵니다. 보기 2)가 실제로 \"수화 라놀린\"이었다면 2)",
      "도 정답이 되므로, 원래 보기가 \"무수 라놀린(흡수 기제)\"이었을 가능성이 있습니다.",
      "은 o/w."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_14_18",
    "ch": 20,
    "code": "14-18 = 18-6",
    "group": "제로겔 · 이장 · 팽윤 · 침윤 · 젤리 · 수가",
    "freq": 6,
    "ppt": "",
    "type": "short",
    "stem": "다음 (A)와 (B)에 들어갈 용어로 알맞은 것을 적으시오. 겔을 얼마동안 방치하면 자연적으로 오그라들어 액체 일부가 압출되어 나오는 (A) 현상이 일어나기도 하지만, 겔에 의해 액체가 흡수되어 부피가 증가하는 (B) 현상이 나타나기도 한다.",
    "options": [],
    "answers": [],
    "answerText": "(A) 이장 (syneresis) (B) 팽윤 (swelling)",
    "choiceNotes": {},
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false,
    "shortAliases": [
      "(A) 이장 (syneresis) (B) 팽윤 (swelling)",
      "syneresis",
      "swelling",
      "이장   팽윤"
    ]
  },
  {
    "id": "ch20_15___1",
    "ch": 20,
    "code": "15-? = 17-11",
    "group": "제로겔 · 이장 · 팽윤 · 침윤 · 젤리 · 수가",
    "freq": 6,
    "ppt": "",
    "type": "short",
    "stem": "겔이 측정할 수 있을 정도의 부피 증가를 수반하지 않으면서 일정량의 액체를 흡수 가능한 성질은?",
    "options": [],
    "answers": [],
    "answerText": "침윤 (imbibition)",
    "choiceNotes": {},
    "exp": [
      "부피가 늘어나면 팽윤(swelling), 부피 증가 없이 흡수하면 침윤(imbibition)",
      "침윤(imbibition) = 겔이 눈에 띌 정도로 부피가 늘지 않으면서 일정량의 액체를 흡수하는 성질. 부피가 늘면 팽윤",
      "(swelling), 액체를 짜내면 이장(syneresis) (구판 반고체 단원)."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false,
    "shortAliases": [
      "침윤 (imbibition)",
      "imbibition",
      "침윤"
    ]
  },
  {
    "id": "ch20_16_11",
    "ch": 20,
    "code": "16-11",
    "group": "제로겔 · 이장 · 팽윤 · 침윤 · 젤리 · 수가",
    "freq": 6,
    "ppt": "",
    "type": "multi",
    "stem": "반고체에 대한 설명으로 옳은 것을 모두 골라라.",
    "options": [
      "제로겔 : 액체가 제거되어 골격구조만 남은 겔",
      "하이드로겔 : 상당히 많은 양의 물을 함유하고 있지만 비수용성이어서 국소 약물 설계에 이용",
      "이장 : 겔을 얼마동안 방치하면 자연적으로 오그라들어 액체 일부가 압출되어 나옴 7판 반고체 단원",
      "팽윤 : 겔에 의해 액체가 흡수되어 부피가 증가",
      "젤리 : 액체 속에 점착성 기질이 풍부한 경우"
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "answerText": "①, ②, ③, ④",
    "choiceNotes": {
      "0": "○ 제로겔 = 액체가 빠지고 골격만 남은 겔",
      "1": "○ 하이드로겔 = 물을 많이 품지만 녹지 않는 겔 → 국소 제형에 이용",
      "2": "○ 이장(syneresis) = 방치하면 겔이 수축하며 액체를 짜내는 현상",
      "3": "○ 팽윤 = 겔이 액체를 흡수해 부피 증가 (모두 구판 반고체 단원 용어)",
      "4": "✕  젤리는 점착성 기질 속에 액체가 풍부한 것 — 주어와 목적어가 바뀐 함정"
    },
    "exp": [
      "※ 2016 원문에 정답이 없어 교재 정의 기준으로 판단했습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_19_8",
    "ch": 20,
    "code": "19-8",
    "group": "제로겔 · 이장 · 팽윤 · 침윤 · 젤리 · 수가",
    "freq": 6,
    "ppt": "",
    "type": "single",
    "stem": "반고체에 대한 설명으로 옳은 것을 고르시오.",
    "options": [
      "제로겔 : 액체가 제거되어 골격구조만 남은 겔",
      "하이드로겔 : 물을 함유하지 않고 비수용성이다.",
      "이장 : (팽윤 설명)",
      "팽윤 : (침윤 설명?)",
      "젤리 : 액체 속에 점착성 기질이 풍부할 경우"
    ],
    "answers": [
      0
    ],
    "answerText": "①",
    "choiceNotes": {
      "0": "○ 제로겔 = 액체가 제거되어 골격구조만 남은 겔 (구판 용어)",
      "1": "✕  하이드로겔은 물을 많이 함유 / ③ ✕  팽윤의 정의 / ④ ✕  침윤의 정의 / ⑤ ✕  16-11 ⑤와 같은 함정"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch20_18_8",
    "ch": 20,
    "code": "18-8",
    "group": "제로겔 · 이장 · 팽윤 · 침윤 · 젤리 · 수가",
    "freq": 6,
    "ppt": "",
    "type": "short",
    "stem": "유지성(oleaginous) 및 w/o형 기제 100 g이 20 °C에서 흡수하는 물의 최대량?",
    "options": [],
    "answers": [],
    "answerText": "수가 (water number)",
    "choiceNotes": {
      "0": "○ 제로겔 = 액체가 빠지고 골격만 남은 겔",
      "1": "○ 하이드로겔 = 물을 많이 품지만 녹지 않는 겔 → 국소 제형에 이용",
      "2": "○ 이장(syneresis) = 방치하면 겔이 수축하며 액체를 짜내는 현상",
      "3": "○ 팽윤 = 겔이 액체를 흡수해 부피 증가 (모두 구판 반고체 단원 용어)",
      "4": "✕  젤리는 점착성 기질 속에 액체가 풍부한 것 — 주어와 목적어가 바뀐 함정"
    },
    "exp": [
      "수가(water number) = 유지성(탄화수소) 기제나 w/o 기제 100 g이 20 °C에서 품을 수 있는 물의 최대량(g). 흡수",
      "기제의 물 흡수 능력을 비교하는 지표 (구판 반고체 단원).",
      "정답 ①, ②, ③, ④",
      "※ 2016 원문에 정답이 없어 교재 정의 기준으로 판단했습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false,
    "shortAliases": [
      "수가 (water number)",
      "water number",
      "수가"
    ]
  },
  {
    "id": "ch21_16_1",
    "ch": 21,
    "code": "16-1",
    "group": "분산계의 분류 · 콜로이드 크기 · 투석/한외여과/전기투석",
    "freq": 2,
    "ppt": "S2–3",
    "type": "multi",
    "stem": "같은 분산계의 물질끼리 짝지은 것으로 바른 것을 모두 고르시오.",
    "options": [
      "천연고분자 – 버터",
      "공기 – 포도당",
      "혈액 – 우유",
      "혈액 – 포도당",
      "포도당 – 우유"
    ],
    "answers": [
      1
    ],
    "answerText": "② (해설 기준)",
    "choiceNotes": {
      "0": "✕  천연고분자(젤라틴·알부민 등) 용액 = 콜로이드 / 버터 = w/o 유제(조분산) → 다른 분산계",
      "1": "○ 공기(기체 혼합물)와 포도당 용액은 모두 분자 분산계(< 1 nm, 진용액)",
      "2": "~⑤ ✕  혈액은 세 분산계가 모두 섞인 복합 유체(포도당 = 분자 분산, 알부민 = 콜로이드, 적혈구 = 조분산), 포도당"
    },
    "exp": [
      "혈액은 분자 분산(포도당·펩타이드), 콜로이드 분산(혈청 알부민), 조분산(적혈구)이 모두 섞인 복합 분산계 (S2) →",
      "한 가지 분산계와 짝지을 수 없음",
      "우유·버터는 유제(조분산~콜로이드), 천연고분자(젤라틴·아카시아) 용액은 친용매성 콜로이드",
      "※ 2016 원문에 정답이 없고 보기 표현도 불완전해 강의자료의 분산계 분류로 판단했습니다.",
      "= 분자 분산(진용액), 우유 = o/w 유제(조분산·콜로이드) → 같은 분산계로 짝지을 수 없음 (S2)"
    ],
    "conceptNote": [],
    "easy": [
      "혈액 하나에 세 가지 분산계가 다 있다: 녹아 있는 포도당·펩타이드(분자 분산), 알부민(콜로이드), 적혈구(조분산).",
      "콜로이드 = 1~1000 nm(광학현미경으로 안 보임). 크기가 작아 비표면적이 엄청 커서 흡착 같은 특이한 성질을 보",
      "인다(백금은 콜로이드일 때만 촉매로 잘 작동).",
      "분리법: 투석(반투막으로 작은 이온만 빠져나감) / 한외여과(투석막을 깔때기에 놓고 감압 여과) / 전기투석(전압을",
      "걸어 하전 물질을 빨리 빼냄)."
    ],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch21_19_24",
    "ch": 21,
    "code": "19-24",
    "group": "분산계의 분류 · 콜로이드 크기 · 투석/한외여과/전기투석",
    "freq": 2,
    "ppt": "S2–3",
    "type": "multi",
    "stem": "콜로이드에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "전자현미경으로 관찰할 수 있다.",
      "반투과성 막 통과하지 못함 PPT S2–3",
      "한외여과법으로 분리할 수 있다.",
      "우유와 마요네즈는 분산매가 액체, 분산체가 고체이다.",
      "반대 환경에 있을 때 표면적을 감소시킨다."
    ],
    "answers": [
      0,
      1,
      2,
      4
    ],
    "answerText": "①, ②, ③, ⑤",
    "choiceNotes": {
      "0": "○ 콜로이드(1~1000 nm)는 광학현미경으론 안 보이지만 전자현미경으로는 보인다 (S3)",
      "1": "○ 입자가 커서 반투과성 막을 통과하지 못함 → 투석으로 작은 이온만 빼낼 수 있다 (S3)",
      "2": "○ 한외여과(투석막을 깔때기에 놓고 감압 여과)로 분리 가능 (S3)",
      "3": "✕  우유·마요네즈는 분산상도 액체 → 유제(emulsion)",
      "4": "○ 불리한 환경에서 표면적을 줄여 에너지를 최소화(안정화)"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch21_16_3",
    "ch": 21,
    "code": "16-3",
    "group": "친용매성 vs 소용매성 vs 회합 콜로이드 (표 21-2)",
    "freq": 6,
    "ppt": "S5 · S9",
    "type": "multi",
    "stem": "용매에 관한 설명으로 맞는 것을 모두 골라라. (보기가 영어로 출제, 일부만 복원)",
    "options": [
      "hydrophilic – solvent(water) loving",
      "lipophobic – solvent hating"
    ],
    "answers": [
      0
    ],
    "answerText": "lyophilic = solvent loving, lyophobic = solvent hating / hydrophilic = water loving(분산매가 물), lipophilic = oil loving(분산매가 유기용매)",
    "choiceNotes": {
      "0": "○ 콜로이드(1~1000 nm)는 광학현미경으론 안 보이지만 전자현미경으로는 보인다 (S3)",
      "1": "○ 입자가 커서 반투과성 막을 통과하지 못함 → 투석으로 작은 이온만 빼낼 수 있다 (S3)",
      "2": "○ 한외여과(투석막을 깔때기에 놓고 감압 여과)로 분리 가능 (S3)",
      "3": "✕  우유·마요네즈는 분산상도 액체 → 유제(emulsion)",
      "4": "○ 불리한 환경에서 표면적을 줄여 에너지를 최소화(안정화)"
    },
    "exp": [
      "lyo- = 용매 일반, hydro- = 물, lipo- = 기름. 친수성 콜로이드 = 분산매가 물인 친용매성 콜로이드 (S5)",
      "※ 복원된 보기의 정오는 접두어(lyo/hydro/lipo)가 정확히 무엇이었는지에 따라 달라집니다. 위 정의로 판단하세요.",
      "정답 ①, ②, ③, ⑤"
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch21_15_5",
    "ch": 21,
    "code": "15-5",
    "group": "친용매성 vs 소용매성 vs 회합 콜로이드 (표 21-2)",
    "freq": 6,
    "ppt": "S5 · S9",
    "type": "essay",
    "stem": "소용매성 콜로이드를 제작하는 방법 2가지를 쓰시오.",
    "options": [],
    "answers": [],
    "answerText": "분산법(dispersion method), 응축법(condensation method)",
    "choiceNotes": {
      "0": "분산법(dispersion method) — 초음파, 전기 아크, 분쇄 같은 물리적 힘으로 큰 입자를 잘게 부숨",
      "1": "응축법(condensation method) — 고도 과포화에서 작은 핵을 생성·성장시키거나 환원·산화·가수분해·복분"
    },
    "exp": [
      "※ 원본에 문항 번호가 없어 임의 번호(15-5)로 표기했습니다.",
      "소용매성 콜로이드는 용매와 친하지 않아 그냥 녹이면 안 되므로 특별한 방법이 필요하다 (S5):",
      "해 같은 화학반응 이용"
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch21_17_22",
    "ch": 21,
    "code": "17-22",
    "group": "친용매성 vs 소용매성 vs 회합 콜로이드 (표 21-2)",
    "freq": 6,
    "ppt": "S5 · S9",
    "type": "essay",
    "stem": "소용매성 콜로이드의 특성을 모두 고르시오. (보기 복원 X)",
    "options": [],
    "answers": [],
    "answerText": "입자 주위 용매층(solvent sheath) 형성 X, 분산상–분산매 사이 친화력 거의 없음, 물에 분산된 무기 입자, 특별한 방법(분산법·응축법) 필요, 낮은 전해질 농도에서도 불안정",
    "choiceNotes": {},
    "exp": [
      "키워드 정리 (S5, 표 21-2): 용매층(solvent sheath) 없음, 분산상–분산매 친화력 거의 없음, 보통 금·은·황 같은 무",
      "기 입자, 분산법·응축법이 필요, 점도가 거의 안 변함, 아주 낮은 농도의 전해질에도 불안정(입자 전하가 중화되어 응",
      "석)."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch21_22_5",
    "ch": 21,
    "code": "22-5",
    "group": "친용매성 vs 소용매성 vs 회합 콜로이드 (표 21-2)",
    "freq": 6,
    "ppt": "S5 · S9",
    "type": "multi",
    "stem": "소용매성 콜로이드 분산상에 대해 옳지 않은 것은?",
    "options": [
      "자발적으로 분산되어 형성된다.",
      "무기 분산상에 의해 형성된다.",
      "분산상–분산매 사이 친화력 거의 없다.",
      "분산상 존재 시 점도가 크게 증가한다.",
      "낮은 전해질에 의해서도 매우 불안정하다."
    ],
    "answers": [
      0,
      3
    ],
    "answerText": "1), 4) (옳지 않은 것)",
    "choiceNotes": {},
    "exp": [],
    "conceptNote": [],
    "easy": [
      "친용매성(lyophilic) = 용매를 좋아함 → 그냥 녹이면 졸이 됨, 용매가 둘러쌈(용매화). 예: 젤라틴, 아카시아, 알부",
      "민.",
      "소용매성(lyophobic) = 용매를 싫어함 → 주위에 용매층이 없음, 금·은·황 같은 무기 입자. 저절로 안 되므로 분",
      "산법(물리적으로 잘게 부숨)이나 응축법(작은 핵을 키움, 화학반응)으로 만든다."
    ],
    "prof": [
      "hydrophobic과 lipophilic은 엄밀히 같은 뜻은 아니지만 비슷하게 쓰이니 참고."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch21_23_5",
    "ch": 21,
    "code": "23-5",
    "group": "친용매성 vs 소용매성 vs 회합 콜로이드 (표 21-2)",
    "freq": 6,
    "ppt": "S5 · S9",
    "type": "multi",
    "stem": "콜로이드 특성으로 옳은 것을 모두 고르시오.",
    "options": [
      "회합 콜로이드는 양친매성 물질이 임계농도 이하일 때 생성된다.",
      "소용매성 콜로이드는 분산상이 보통 무기질이다.",
      "친용매성 콜로이드는 분산상의 분자가 자발적으로 생성한다.",
      "친용매성 콜로이드는 응축법을 따른다.",
      "친용매성 콜로이드는 제조 시 유기용매 분산매를 사용 가능하다."
    ],
    "answers": [
      1,
      2,
      4
    ],
    "answerText": "2), 3), 5)",
    "choiceNotes": {
      "0": "✕  CMC 이상에서 미셀 형성",
      "1": "○ 소용매성 콜로이드의 분산상은 보통 금·은 같은 무기 입자 (S5, 표 21-2)",
      "2": "○ 친용매성 콜로이드는 분산상을 녹이기만 하면 자발적으로 콜로이드 용액이 된다 (S5)",
      "3": "✕  분산법·응축법은 소용매성 제조법",
      "4": "○ 분산매가 유기용매이면 친유성(lipophilic) 콜로이드 (rubber, polystyrene)"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch21_25_12",
    "ch": 21,
    "code": "25-12",
    "group": "친용매성 vs 소용매성 vs 회합 콜로이드 (표 21-2)",
    "freq": 6,
    "ppt": "S5 · S9",
    "type": "multi",
    "stem": "콜로이드 졸에 대해 옳은 것 모두 고르시오.",
    "options": [
      "소용매성 졸은 용매화가 일어나지 않는다.",
      "친용매성은 분산매가 무기물질이다.",
      "회합 콜로이드 CMC 이하일 때 미셀을 형성한다.",
      "소용매성 ~~ (복구 실패)",
      "회합 콜로이드 두 가지 물질 이상일 때 CMC는 두 물질의 CMC의 곱이다."
    ],
    "answers": [
      0,
      3
    ],
    "answerText": "1) (+ 복구 실패한 4)가 정답이었던 것으로 추정)",
    "choiceNotes": {
      "0": "✕  자발적 형성은 친용매성. 소용매성은 비자발적 → 특별한 처리 필요",
      "1": "○(옳은 서술) 소용매성은 무기 분산상 (S5)",
      "2": "○(옳은 서술) 분산상–분산매 친화력 거의 없음 (S5)",
      "3": "✕  점도가 크게 증가하는 것은 친용매성",
      "4": "○(옳은 서술) 낮은 전해질 농도에서도 매우 불안정 (표 21-2)"
    },
    "exp": [
      "2 내용이면 ○로 판단."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch21_14_1",
    "ch": 21,
    "code": "14-1 = 16-2",
    "group": "회합 콜로이드 · 미셀 · CMC",
    "freq": 4,
    "ppt": "S6–8 · S10",
    "type": "essay",
    "stem": "Micelle을 형성하기 시작하는 단량체의 농도를 무엇이라고 지칭하는지 영어로 full name을 쓰시오.",
    "options": [],
    "answers": [],
    "answerText": "Critical Micelle Concentration (CMC, 임계미셀농도)",
    "choiceNotes": {},
    "exp": [
      "계면활성제(양친매성 물질)는 저농도에선 따로 존재하다가 일정 농도 이상에서 50개 이상 모여 미셀을 만든다. 그 시",
      "작 농도 = Critical Micelle Concentration(CMC, 임계미셀농도) (S6).",
      "CMC 이상에서는 표면장력이 더 이상 변하지 않는다(그림 21-3)."
    ],
    "conceptNote": [],
    "easy": [
      "CMC = 계면활성제가 모여 미셀을 만들기 시작하는 농도. CMC 전엔 표면에 쌓이며 표면장력이 계속 떨어지다가,",
      "CMC 이후엔 남는 분자가 미셀로 들어가 표면장력이 더 이상 변하지 않는다.",
      "물(극성)에서는 꼬리가 안쪽, 머리가 바깥(속이 기름 같은 core) / 기름(비극성)에서는 반대로 역미셀.",
      "혼합 계면활성제의 CMC: 1/CMC = x ₁ /CMC ₁  + x ₂ /CMC ₂  (x = 몰분율)."
    ],
    "prof": [
      "혈액 투여 시 CMC 이하로 희석되면 미셀이 깨지므로 \"CMC 농도는 중요해요\"."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch21_19_25",
    "ch": 21,
    "code": "19-25",
    "group": "회합 콜로이드 · 미셀 · CMC",
    "freq": 4,
    "ppt": "S6–8 · S10",
    "type": "essay",
    "stem": "회합콜로이드를 이루는 1) 성분과 2) 최소농도를 쓰시오. (full name in English)",
    "options": [],
    "answers": [],
    "answerText": "1) Micelle (구성 성분 = amphiphile, 양친매성 물질/계면활성제) 2) Critical Micelle Concentration",
    "choiceNotes": {
      "0": "회합 콜로이드를 이루는 구조 = micelle, 구성 성분은 amphiphile(양친매성 물질, 계면활성제) (S6)",
      "1": "미셀이 생기는 최소 농도 = Critical Micelle Concentration (S6). full name을 영어로 쓰라는 조건에 주의."
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch21_17_23",
    "ch": 21,
    "code": "17-23",
    "group": "회합 콜로이드 · 미셀 · CMC",
    "freq": 4,
    "ppt": "S6–8 · S10",
    "type": "essay",
    "stem": "구형 미셀이 친수성, 소수성 용매에 있을 때 각각의 모양을 그리고 설명하시오.",
    "options": [],
    "answers": [],
    "answerText": "친수성(극성) 용매 : 친수성 머리가 바깥(물 쪽), 탄화수소 꼬리가 안쪽 → 내부는 비극성 core / 소수성(비극 성) 용매 : 극성 머리가 안쪽으로 모이고 탄화수소 사슬이 바깥 연속상 쪽 → 역미셀",
    "choiceNotes": {},
    "exp": [
      "그림 21-4 : 수용매에서 구형 미셀, 소수성 용매에서 역미셀, 고농도에서 층상 미셀",
      "친수성(극성) 용매(물): 친수성 머리가 바깥(물 쪽), 탄화수소 꼬리가 안쪽으로 모여 속이 비극성 core인 구형 미셀",
      "(S7)",
      "소수성(비극성) 용매: 극성 머리가 안쪽으로 모이고 탄화수소 사슬이 바깥 연속상 쪽 → 역미셀(reverse micelle)",
      "(S7)",
      "그림: 원 안쪽에 꼬리(물)/머리(기름)가 모이도록 각각 그리면 된다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch21_14_2",
    "ch": 21,
    "code": "14-2 = 15-6",
    "group": "Faraday-Tyndall 효과 · 광산란 · 탁도 · 미셀의 분자량",
    "freq": 6,
    "ppt": "S12–14",
    "type": "single",
    "stem": "다음 중 콜로이드의 광학적 성질에 해당하는 것은?",
    "options": [
      "brownian movement",
      "viscosity",
      "sedimentation",
      "turbidity",
      "diﬀusion"
    ],
    "answers": [
      3
    ],
    "answerText": "④ turbidity",
    "choiceNotes": {
      "0": "②③⑤는 모두 동력학적(kinetic) 성질 — 브라운 운동·확산(열), 침강(중력), 점도(외압)",
      "3": "○ 탁도(turbidity) = 산란에 의한 빛 세기 감소 분율, Faraday-Tyndall 효과에 기반한 광학적 성질 (S12). 나머"
    },
    "exp": [
      "지(브라운 운동·확산·삼투압·점도 등)는 동력학적 성질.",
      "그림 21-4 : 수용매에서 구형 미셀, 소수성 용매에서 역미셀, 고농도에서 층상 미셀",
      "친수성(극성) 용매(물): 친수성 머리가 바깥(물 쪽), 탄화수소 꼬리가 안쪽으로 모여 속이 비극성 core인 구형 미셀",
      "(S7)",
      "소수성(비극성) 용매: 극성 머리가 안쪽으로 모이고 탄화수소 사슬이 바깥 연속상 쪽 → 역미셀(reverse micelle)",
      "(S7)",
      "그림: 원 안쪽에 꼬리(물)/머리(기름)가 모이도록 각각 그리면 된다."
    ],
    "conceptNote": [],
    "easy": [
      "틴들 효과: 콜로이드 입자가 빛을 산란시켜 빛의 길이 보이는 현상(먼지 낀 방의 햇빛 줄기). 이 산란을 이용해 분자",
      "량·크기·모양을 잰다. 산란 정도 = 탁도(τ), 분자량에 비례.",
      "Hc/τ를 농도 c에 대해 그래프로 그리면 직선이 되고, y절편 = 1/M(분자량), 기울기 = 2B(상호작용).",
      "미셀은 단량체와 섞여 있으니 CMC만큼은 빼고 계산(c − c_CMC, τ − τ_CMC).",
      "기울기로 판단: 비이온성·양쪽이온성 미셀 → B = 0(수평선), 이온성 미셀 → 서로 밀어내서 B > 0, 다분산계 → B",
      "< 0."
    ],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch21_17_24",
    "ch": 21,
    "code": "17-24 = 19-26",
    "group": "Faraday-Tyndall 효과 · 광산란 · 탁도 · 미셀의 분자량",
    "freq": 6,
    "ppt": "S12–14",
    "type": "essay",
    "stem": "광산란 정의 괄호 넣기 (a) 광산란 (b) 탁도",
    "options": [],
    "answers": [],
    "answerText": "17-24 : (a) 광산란 (b) 탁도 / 19-26 : A = Faraday-Tyndall eﬀect, B = 분자량, C = 입자의 모양·크기",
    "choiceNotes": {},
    "exp": [
      "(a) 콜로이드 입자가 빛을 흩뜨리는 현상 = 광산란(light scattering), Faraday-Tyndall 효과에 의존 (S12)",
      "(b) 산란 정도를 나타내는 값 = 탁도(τ) — 입사광이 용액 1 cm를 지날 때 줄어든 세기의 분율, 분자량에 비례 (S12)",
      "19-26: A = Faraday-Tyndall eﬀect, B = 분자량, C = 입자의 모양·크기 (S12–13)."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch21_22_4",
    "ch": 21,
    "code": "22-4",
    "group": "Faraday-Tyndall 효과 · 광산란 · 탁도 · 미셀의 분자량",
    "freq": 6,
    "ppt": "S12–14",
    "type": "multi",
    "stem": "콜로이드의 광학적 성질로 옳은 것을 모두 골라라.",
    "options": [
      "탁도는 입사광의 세기 / 모든 방향으로 산란된 빛의 세기로 나타낸다.",
      "탁도는 입사광이 용액 1 cm 통과할 때 반사에 의해 빛의 세기가 감소된 분율이다.",
      "Faraday-Tyndall 효과와 연관 있다.",
      "분자량을 측정할 수 있다.",
      "입자의 모양, 크기 확인에 이용한다."
    ],
    "answers": [
      2,
      3,
      4
    ],
    "answerText": "3), 4), 5)",
    "choiceNotes": {
      "0": "✕  분자·분모가 뒤바뀜 → 모든 방향 산란광 세기 / 입사광 세기",
      "1": "✕  반사가 아니라 산란",
      "2": "○ 광산란은 Faraday-Tyndall 효과에 의존 (S12)",
      "3": "○ Hc/τ = 1/M + 2Bc로 분자량 측정 (S13)",
      "4": "○ 비대칭 분자는 산란 세기가 각도에 따라 달라 크기·모양 추정 가능 (S13)"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch21_23_6",
    "ch": 21,
    "code": "23-6",
    "group": "Faraday-Tyndall 효과 · 광산란 · 탁도 · 미셀의 분자량",
    "freq": 6,
    "ppt": "S12–14",
    "type": "multi",
    "stem": "그림 17-6(459쪽)에 해당하는 미셀을 모두 고르시오. (식 21-6 그래프가 수평 = B = 0)",
    "options": [
      "positive",
      "non-ion",
      "negative",
      "zwitterion",
      "polydisperse"
    ],
    "answers": [
      1,
      3
    ],
    "answerText": "2), 4)",
    "choiceNotes": {
      "0": "·3) ✕  양/음이온성 미셀은 서로 밀어내 B > 0(기울기 양) / 5) ✕  다분산계는 B < 0",
      "1": "○ 비이온성(non-ionic) 미셀 → B = 0",
      "3": "○ 양쪽이온성(zwitterionic) 미셀 → B = 0 (예제 21-2도 zwitterion, 수평선)"
    },
    "exp": [
      "기울기(2B) = 0 → 미셀 간·매질과 상호작용 없음 → 비이온성, 양쪽성이온 미셀 (S14)",
      "식 21-6 그래프가 수평 = 기울기 2B = 0 = 미셀끼리, 매질과 상호작용이 없는 경우 (S14)"
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch21_16_4",
    "ch": 21,
    "code": "16-4",
    "group": "브라운 운동 · 확산 · 삼투압 · 침강 · 점도",
    "freq": 5,
    "ppt": "S17–24",
    "type": "multi",
    "stem": "콜로이드 입자 분자량을 알 수 있는 것은?",
    "options": [
      "광산란",
      "점도",
      "침강",
      "확산",
      "삼투압"
    ],
    "answers": [
      0,
      1,
      2,
      3,
      4
    ],
    "answerText": "①, ②, ③, ④, ⑤ 모두",
    "choiceNotes": {
      "0": "광산란 — Hc/τ의 절편 = 1/M (S13) ② 점도 — 고유점도 [η] = KM ᵃ , Mark-Houwink (S24) ③ 침강 — 초원심분"
    },
    "exp": [
      "광산란 : Hc/τ = 1/M + 2Bc (식 21-2) / 점도 : Mark-Houwink [η] = KMa (대략적 MW) / 침강 : 침강계수 s와 D로",
      "M = RTs/D(1 − v̄ρ0), 침강평형법 / 확산 : D로부터 구형 입자의 반지름·MW (식 21-10) / 삼투압 : π/cg = RT/M (y절",
      "편)",
      "리 s와 D로 M = RTs/D(1 − v̄ρ ₀ ) (S22) ④ 확산 — Stokes-Einstein으로 r → M (S18) ⑤ 삼투압 — π/c_g 절편 =",
      "RT/M (S19–20)",
      "→ 다섯 가지 모두 콜로이드 분자량 측정법이다."
    ],
    "conceptNote": [],
    "easy": [
      "동력학적 성질의 원인 3가지: 열(Brown 운동, 확산, 삼투) / 중력(침강) / 외부 힘(점도).",
      "Brown 운동: 입자가 작을수록 활발, 분산매가 끈적일수록 약해진다. 확산은 Brown 운동의 결과로 고농도 → 저농",
      "도.",
      "Stokes-Einstein: D = kT/6πηr → 입자가 작을수록, 온도가 높을수록 빨리 퍼지고, 점도가 높을수록 느리다(확산",
      "3법칙). D를 재면 반지름 → 분자량을 구할 수 있다.",
      "삼투압은 녹아 있는 입자 수에 비례하는 총괄성. π/c_g를 c_g에 대해 그리면 y절편 = RT/M → 분자량. 선형 친용",
      "매성 분자는 용매를 붙잡아 이상에서 벗어나므로 기울기(B)가 생긴다.",
      "그래프 해석: 구형 콜로이드는 수평선(B = 0, 이상), 선형 콜로이드는 기울기가 크다. 용매가 달라도 y절편(분자량)",
      "은 같다.",
      "콜로이드는 너무 작아(0.5 μm 이하) 중력으로는 거의 안 가라앉아 Stokes 식이 안 맞는다 → 초원심분리기로 중력",
      "대신 원심력(ω²x)을 건다."
    ],
    "prof": [
      "부피분율이 같아도 입자 모양이 다르면 점도가 다르게 나올 수 있다는 걸 알고 있어야 한다."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch21_19_27",
    "ch": 21,
    "code": "19-27",
    "group": "브라운 운동 · 확산 · 삼투압 · 침강 · 점도",
    "freq": 5,
    "ppt": "S17–24",
    "type": "multi",
    "stem": "콜로이드의 동력학적 성질로 옳은 것을 모두 고르시오.",
    "options": [
      "브라운 운동에서 입자의 크기가 작을수록 입자의 속도는 증가한다.",
      "확산에서 온도가 증가할수록 입자의 확산속도는 증가한다.",
      "구형 콜로이드에서 용매의 밀도와 입자의 밀도차이가 작을수록 침강속도는 증가한다.",
      "고분자 화합물의 점도로 고분자화합물의 대략적인 분자량을 알 수 있다.",
      "선형 콜로이드는 구형 콜로이드와 비교했을 때 높은 점성을 띤다."
    ],
    "answers": [
      0,
      1,
      3,
      4
    ],
    "answerText": "①, ②, ④, ⑤",
    "choiceNotes": {
      "0": "○ Brown 운동: 입자가 작을수록 빠르게 움직임 (S17)",
      "1": "○ 확산 3법칙: 온도↑ → 확산 속도↑ (S18)",
      "2": "✕  v ∝ (ρ − ρ0) → 밀도차가 작을수록 침강속도 감소",
      "3": "○ 고유점도로 고분자의 대략적 분자량 추정(Mark-Houwink) (S24)",
      "4": "○ 같은 농도에서 선형 입자가 구형보다 점도가 높다 (S24)"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch21_23_7",
    "ch": 21,
    "code": "23-7",
    "group": "브라운 운동 · 확산 · 삼투압 · 침강 · 점도",
    "freq": 5,
    "ppt": "S17–24",
    "type": "essay",
    "stem": "단백질 반지름 r 구하기 (Stokes–Einstein 식으로 푸는 문제) 온도 25 °C, R = 0.082 atm·L/mol·K, N(아보가드로 수) = 6.02 × 10−23(원문 표기), π = 3.14, 확산계수 D = 5 × 107(원문 표기), 점도 = 0.02",
    "options": [],
    "answers": [],
    "answerText": "r ≈ 2.15 × 1016 (족보 원문 수치 그대로 대입한 값) 개념 정리 D = RT / 6πηrN → r = RT / (6πηND) r = (0.082 × 298) / (6 × 3.14 × 0.02 × 6.02 × 10−23 × 5 × 107) = 24.4 / 1.13 × 10−15 ≈ 2.15 × 1016",
    "choiceNotes": {},
    "exp": [
      "추가 해설 — 단위를 맞춘 정상 풀이",
      "원문 수치는 복원 과정에서 지수 부호가 바뀐 것으로 보입니다(N = 6.02 × 1023, D = 5 × 10−7 cm2/s가 정상). CGS 단",
      "위로 R = 8.314 × 107 erg/mol·K, η = 0.02 poise를 쓰면 :",
      "r = (8.314 × 107 × 298) / (6 × 3.14 × 0.02 × 6.02 × 1023 × 5 × 10−7) ≈ 2.2 × 10−7 cm (≈ 2.2",
      "nm)",
      "※ 실제 시험에서는 주어진 수치를 그대로 대입하면 됩니다. R을 atm·L 단위로 주면 r의 단위가 맞지 않으므로, 단위가 함께 주어지",
      "면 erg(=dyne·cm) 단위인지 꼭 확인하세요."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [
      "부피분율이 같아도 입자 모양이 다르면 점도가 다르게 나올 수 있다는 걸 알고 있어야 한다."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch21_18_20",
    "ch": 21,
    "code": "18-20",
    "group": "브라운 운동 · 확산 · 삼투압 · 침강 · 점도",
    "freq": 5,
    "ppt": "S17–24",
    "type": "calc",
    "stem": "콜로이드와 삼투압 관련 그래프(그림 21-8) 주고 1) y절편을 수식으로 쓰시오. 2) 이로 인해 측정할 수 있는 콜로이드의 성질은?",
    "options": [],
    "answers": [],
    "answerText": "1) RT / M 2) 분자량(M) — 삼투압법 개념 정리 π / cg = RT (1/M + Bcg) ( 식  21-14)",
    "choiceNotes": {},
    "exp": [
      "직선 I : 이상 용액(B = 0), 묽은 구형 콜로이드 / 직선 II : 분산 물질에 대해 친화력 낮은 용매 / 직선 III : 친화력 높은",
      "용매 (선형 친용매성 콜로이드)",
      "II와 III의 y절편이 같다 → 용매 종류와 상관없이 분자량은 동일. 기울기 B는 입자의 비대칭성, 용매-용질 상호작용 정",
      "도를 반영"
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch21_22_6",
    "ch": 21,
    "code": "22-6",
    "group": "브라운 운동 · 확산 · 삼투압 · 침강 · 점도",
    "freq": 5,
    "ppt": "S17–24",
    "type": "calc",
    "stem": "콜로이드계의 상대 점도(relative viscosity)를 입자의 부피 분율로 나타낸 식은?",
    "options": [],
    "answers": [],
    "answerText": "Einstein 식 개념 정리 ηrel = η / η0 = 1 + 2.5ϕ (Einstein 식 , 식  21-21)",
    "choiceNotes": {},
    "exp": [
      "Einstein 식: η = η ₀ (1 + 2.5φ) → 상대점도 η_rel = η/η ₀  = 1 + 2.5φ (φ = 입자 부피분율) (S23). 묽은 구형 입자",
      "콜로이드에 적용."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch21_21_21",
    "ch": 21,
    "code": "21-21",
    "group": "전기영동 · 전기삼투 · 침강전위 · 유동전위",
    "freq": 2,
    "ppt": "S26 · S29",
    "type": "multi",
    "stem": "콜로이드의 전기 동력학적 성질에 대한 설명으로 옳은 것을 고르시오.",
    "options": [
      "전기영동 : 하전을 띤 물질을 갖고 있는 용액에 전압을 가하면 이 물질은 반대 하전 부호의 전극을 향해 이동한다.",
      "전기삼투 : 전위를 가했을 때 액체가 움직이고 이때 속도를 측정해 제타포텐셜을 측정한다.",
      "침강전위 : 입자들이 침강 시 일으키는 전위이다.",
      "유동전위 : 마개나 혹은 입자층을 통해 액체가 흐를 때 생성되는 전위이다.",
      "Coacervate : 음하전 및 양하전 친수성 콜로이드를 섞으면 입자들은 서로 결합해 분산계에서 분리되어 콜로이드성 응집체가 풍부한 새로운 층을 형성한다. PPT S26 · S29"
    ],
    "answers": [
      0,
      1,
      2,
      3,
      4
    ],
    "answerText": "1), 2), 3), 4), 5) 모두",
    "choiceNotes": {
      "0": "○ 전기영동 = 전압 → 하전 입자가 반대 극으로 이동 (S26)",
      "1": "○ 전기삼투 = 고체를 고정하고 전압 → 액체가 이동, 그 속도로 제타전위 측정 (S29)",
      "2": "○ 침강전위 = 입자가 가라앉을 때 생기는 전위 (S29)",
      "3": "○ 유동전위 = 마개·입자층을 통해 액체가 흐를 때 생기는 전위 (S29)",
      "4": "○ 코아세르베이트 정의 그대로 (S34) — 전기동력학 현상은 아니지만 문장 자체는 옳음"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [
      "제타전위는 입자 표면이 아니라 입자와 함께 움직이는 층의 경계, 전단면(shear plane)에서의 전위. 전기영동 속",
      "도(이동도 v/E)로 계산하며 콜로이드 안정성의 지표다.",
      "4가지 짝으로 외우기: 전기영동(전압 → 입자가 움직임) ↔ 침강전위(입자가 움직여서 → 전위 생김) / 전기삼투(전",
      "압 → 액체가 움직임) ↔ 유동전위(액체가 흘러서 → 전위 생김)."
    ],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch21_24_2",
    "ch": 21,
    "code": "24-2",
    "group": "전기영동 · 전기삼투 · 침강전위 · 유동전위",
    "freq": 2,
    "ppt": "S26 · S29",
    "type": "single",
    "stem": "전기삼투에 관련된 것 다 고르세요.",
    "options": [
      "입자가 침강 시 생성되는 전위",
      "마개, 입자층을 통해 액체가 흐르도록 했을 때 생성되는 전위",
      "하전된 입자가 고정되어 있을 때 액체 이동하는 현상",
      "하전된 액체에 전압을 가했을 때 액체가 반대 전하로 이동하는 현상",
      "(제타전위 정의 ~~~)한 제타전위"
    ],
    "answers": [
      2
    ],
    "answerText": "3)",
    "choiceNotes": {
      "0": "✕  침강전위 / 2) ✕  유동전위 / 4) ✕  (하전 물질이 반대 전극으로 이동) 전기영동",
      "2": "○ 전기삼투 = 입자(고체)는 고정, 액체가 이동 — 전기영동의 반대 원리 (S29)",
      "4": "✕  복원 미흡 — 제타전위 정의(전단면에서의 전위)는 전기영동 속도로 구하는 값으로 전기삼투 자체의 정의는 아님"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch21_19_28",
    "ch": 21,
    "code": "19-28",
    "group": "전기적·입체적 안정화 · Schulze-Hardy · DLVO · Hofmeister · Coacervation",
    "freq": 7,
    "ppt": "S33–34",
    "type": "essay",
    "stem": "친용매성 콜로이드의 안정화 방법 2가지",
    "options": [],
    "answers": [],
    "answerText": "전기적 안정화(분산 입자에 전기적 하전 부여), 입체적 안정화(입자 주위를 보호 용매층으로 둘러쌈)",
    "choiceNotes": {
      "0": "전기적 안정화 — 분산 입자에 전기적 하전을 주어 서로 밀어내게 함",
      "1": "입체적 안정화 — 입자 주위를 보호 용매층(protective solvent sheath)으로 둘러싸 충돌해도 달라붙지 않게 함"
    },
    "exp": [
      "(친용매성 졸에서만 가능) (S33)"
    ],
    "conceptNote": [],
    "easy": [
      "친용매성 졸 안정화 = 전기적(전하) + 입체적(용매층으로 감쌈). 소용매성 졸은 전하로만 안정화되므로 전해질을 조",
      "금 넣으면 안정, 많이 넣으면 제타전위가 떨어져 응석.",
      "Schulze-Hardy: 반대 전하 이온의 원자가가 클수록(Na ⁺  < Ca² ⁺  < Al³ ⁺ ) 응석력이 급격히 커진다. DLVO = 정전",
      "기 반발력 + 반데르발스 인력의 합으로 안정성 설명.",
      "친수성 졸은 염을 아주 많이 넣어야 물을 뺏겨 침전(염석). 응고시키는 힘 순서 = Hofmeister 계열(citrate >",
      "tartrate > sulfate > acetate > chloride > nitrate > bromide > iodide).",
      "코아세르베이션: 양전하 콜로이드 + 음전하 콜로이드가 만나 뭉쳐 새 층으로 분리. 예) 젤라틴(pH 4.7 이하에서 +)",
      "+ 아카시아(−)를 산성에서 섞을 때 → 물리적 배합금기."
    ],
    "prof": [
      "소량 전해질은 하전을 부여해 안정화, 너무 많으면 오히려 응집 — Schulze-Hardy 규칙: 반대 전하 이온의 원자가",
      "가 클수록 응석력이 빠르게 증가."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch21_23_8",
    "ch": 21,
    "code": "23-8",
    "group": "전기적·입체적 안정화 · Schulze-Hardy · DLVO · Hofmeister · Coacervation",
    "freq": 7,
    "ppt": "S33–34",
    "type": "multi",
    "stem": "콜로이드 안정성에 대한 설명 중 옳은 것을 모두 고르시오.",
    "options": [
      "친용매성 졸은 전기적 하전으로 안정화시킬 수 있다.",
      "소용매성 졸은 열역학적으로 안정하다.",
      "호프마이스터 맞는 설명",
      "코아세르베이트는 \"하전되지 않은\" ~ 틀린 설명",
      "슐츠하디 규칙 : 입자 하전에 반대되는 하전을 가진 이온의 원자가가 콜로이드를 응석시키는 전해질 효과를 결정하는데 침전시키는 힘은 이온 원자가 전하 증가에 따라 빠르게 증가한다."
    ],
    "answers": [
      2,
      4
    ],
    "answerText": "3), 5)",
    "choiceNotes": {
      "0": "족보 정리자가 \"친→소\"로 고쳐 ✕  처리. (강의자료상 친용매성 졸도 전기적 안정화가 가능하므로 원문 표현이 달랐",
      "1": "✕  소용매성 졸은 열역학적으로 불안정. 안정한 것은 친용매성·회합 콜로이드",
      "3": "✕  coacervate는 음하전·양하전 친수성 콜로이드의 결합"
    },
    "exp": [
      "을 것으로 추정)",
      "• Hofmeister(lyotropic) series : 친수성 졸 응고 능력 순 — citrate > tartrate > sulfate > acetate > chloride",
      "> nitrate > bromide > iodide",
      "• 알코올·아세톤도 친수성 콜로이드의 용해도를 낮춤 → 소량 전해질로도 응고",
      "• Coacervate : 음하전·양하전 친수성 콜로이드를 섞으면 결합 → 콜로이드성 응집체가 풍부한 새 층. 예 : 젤라틴(pI",
      "4.7 이하에서 +) + 아카시아(−) → 산성에서 coacervation, 2개 상 분리 (물리적 배합금기)"
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch21_24_4",
    "ch": 21,
    "code": "24-4",
    "group": "전기적·입체적 안정화 · Schulze-Hardy · DLVO · Hofmeister · Coacervation",
    "freq": 7,
    "ppt": "S33–34",
    "type": "essay",
    "stem": "콜로이드계 안정성? (족보 복원 미흡) 1. 라이오포빅 2. 라이오필릭 3. 시트레이트 아세테이트 아이오다이드 4. 볼츠만 뭐시기? 5. 근처에 있는 다른 내용",
    "options": [],
    "answers": [],
    "answerText": "복원 불가 (보기 3은 Hofmeister series 순서 : citrate > acetate > iodide로 옳은 순서)",
    "choiceNotes": {},
    "exp": [
      "보기 1~2(lyophobic/lyophilic)는 안정화 방식 비교로 S33 내용(친용매성 = 전기적 + 입체적, 소용매성 = 전하로",
      "만), 보기 3 Hofmeister 순서 citrate > acetate > iodide는 옳은 순서 (S34), 보기 4 \"볼츠만\"은 DLVO 이론(정전기",
      "반발 + 반데르발스 인력) 관련으로 추정."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch21_25_14",
    "ch": 21,
    "code": "25-14",
    "group": "전기적·입체적 안정화 · Schulze-Hardy · DLVO · Hofmeister · Coacervation",
    "freq": 7,
    "ppt": "S33–34",
    "type": "multi",
    "stem": "콜로이드의 안정성으로 옳은 설명을 모두 고르시오.",
    "options": [
      "친용매성 겔은 분산 입자에 전기적 하전을 주어 안정화시킬 수 있음.",
      "소용매성 겔은 열역학적으로 불안정하여 표면에 전기적 하전의 존재에 의해서만 안정화됨.",
      "Hofmeister series : tartarate > sulfate > chloride",
      "Coacervate : 음하전 및 양하전 친수성 콜로이드를 섞으면 입자들은 서로 결합해 분산계에서 분리되어 콜로이드성 응집체가 풍부한 새로운 층을 형성함.",
      "Schulze-Hardy 법칙 : 입자의 하전에 반대하전을 가진 이온의 원자가가 콜로이드를 응석시키는 전해질의 효과를 결정하는데, 침전하는 힘은 이온의 원자가나 전하의 증가에 따라 빠르게 감소함."
    ],
    "answers": [
      2,
      3
    ],
    "answerText": "3), 4)",
    "choiceNotes": {
      "2": "○ citrate > tartrate > sulfate > acetate > chloride … 순서와 일치",
      "4": "✕  빠르게 증가"
    },
    "exp": [
      "※ 1), 2)는 강의자료(S33)의 \"졸(sol)\" 서술과 내용은 같으나 \"겔\"로 복원되어 있습니다. 족보 정답이 3), 4)인 것으로 보아 실제 보",
      "기에 틀린 표현이 있었을 가능성이 큽니다. 강의자료 기준 : 친용매성 졸 = 전기적 + 입체적 안정화, 소용매성 졸 = 전하에 의해서만",
      "안정화."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch21_16_5",
    "ch": 21,
    "code": "16-5 = 17-26",
    "group": "전기적·입체적 안정화 · Schulze-Hardy · DLVO · Hofmeister · Coacervation",
    "freq": 7,
    "ppt": "S33–34",
    "type": "short",
    "stem": "음하전 및 양하전 친수성 콜로이드를 섞으면 입자들은 서로 결합해 분산계에서 분리되어 콜로이드성 응집체가 풍부한 새로운 층을 형성하 는데 이것은?",
    "options": [],
    "answers": [],
    "answerText": "Coacervate (coacervation)",
    "choiceNotes": {
      "2": "○ Hofmeister 계열: citrate > tartrate > sulfate > acetate > chloride > nitrate > bromide > iodide 순으로",
      "4": "○ Schulze-Hardy 규칙 문장 그대로 — 반대 전하 이온의 원자가가 클수록 응석력 급증 (S33)"
    },
    "exp": [
      "키워드: 음하전 + 양하전 친수성 콜로이드를 섞음 → 결합해 분리 → 콜로이드 응집체가 풍부한 새 층 =",
      "Coacervate(코아세르베이트) (S34).",
      "거대분자 용액이 두 액체층으로 나뉘는 현상은 코아세르베이션(coacervation).",
      "친수성 졸을 응고시키는 능력 (S34)"
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false,
    "shortAliases": [
      "Coacervate (coacervation)",
      "coacervation",
      "Coacervate"
    ]
  },
  {
    "id": "ch21_22_1",
    "ch": 21,
    "code": "22-1",
    "group": "전기적·입체적 안정화 · Schulze-Hardy · DLVO · Hofmeister · Coacervation",
    "freq": 7,
    "ppt": "S33–34",
    "type": "calc",
    "stem": "젤라틴은 pH 4.7에서 양전하, 아라비아고무는 음전하를 나타낸다. 산성 용액에서 두 콜로이드 용액을 섞으면 나타나는 현상은?",
    "options": [],
    "answers": [],
    "answerText": "Coacervation (코아세르베이션)",
    "choiceNotes": {},
    "exp": [
      "젤라틴의 pI = 4.7 → 그 이하 pH에서 (+), 아카시아는 (−) → 정전기적 결합 → 2개 액체층 분리. 물리적 배합금기에",
      "해당 (S34)",
      "젤라틴은 등전점(pI 4.7) 아래(산성)에서 양전하, 아라비아고무(아카시아)는 음전하 → 반대 전하끼리 결합해 두 상으",
      "로 분리 = 코아세르베이션 (S34).",
      "제제학적으로는 물리적 배합금기에 해당. 마이크로캡슐 제조에 이용하기도 한다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch21_19_29",
    "ch": 21,
    "code": "19-29 = 22-2",
    "group": "Sensitization · Protective action · Gold number · 차질산비스무스 예",
    "freq": 3,
    "ppt": "S35",
    "type": "short",
    "stem": "보호작용에 대한 정의 주어짐. 정답 : 보호작용",
    "options": [],
    "answers": [],
    "answerText": "보호작용 (protective action)",
    "choiceNotes": {},
    "exp": [
      "정의: 다량의 친수성 콜로이드를 소수성 입자에 가하면 표면에 흡착되어 계가 안정화 = 보호작용(protective",
      "action) (S35).",
      "반대 개념: 반대 전하 콜로이드를 소량 가하면 오히려 응고 = 감작작용(sensitization)."
    ],
    "conceptNote": [],
    "easy": [
      "감작작용 = 반대 전하 콜로이드를 \"조금\" → 오히려 응고 / 보호작용 = 친수성 콜로이드를 \"많이\" → 표면을 덮어",
      "안정화. 보호작용의 지표 = 금수(gold number)(작을수록 보호력 강함).",
      "차질산비스무스 + 트라가칸트: Bi³ ⁺ 가 검을 감작시켜 cake → 인산염·구연산염을 넣으면 부분 응집으로 cake 감",
      "소."
    ],
    "prof": [
      "sensitization, protective action, 차질산비스무트–트라가칸트 예 — \"이런 거 반드시 기억해야 돼요\"."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false,
    "shortAliases": [
      "보호작용 (protective action)",
      "protective action",
      "보호작용"
    ]
  },
  {
    "id": "ch21_19_30",
    "ch": 21,
    "code": "19-30",
    "group": "Sensitization · Protective action · Gold number · 차질산비스무스 예",
    "freq": 3,
    "ppt": "S35",
    "type": "short",
    "stem": "다량의 hydrophile을 hydrophobic particles에 가해주면 흡착되어 안정화된다. (A)은 (B)로 나타낸다.",
    "options": [],
    "answers": [],
    "answerText": "A : 보호작용, B : gold number(금수)",
    "choiceNotes": {},
    "exp": [
      "A = 보호작용, B = gold number(금수) — 금 졸 10 mL에 10% NaCl 1 mL를 넣을 때 붉은색 → 자주색 변화를 막",
      "는 데 필요한 보호콜로이드의 최소 무게(mg). 작을수록 보호력이 강하다 (S35)."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false,
    "shortAliases": [
      "A : 보호작용, B : gold number(금수)",
      "금수",
      "A : 보호작용, B : gold number"
    ]
  },
  {
    "id": "ch21_24_5",
    "ch": 21,
    "code": "24-5",
    "group": "Sensitization · Protective action · Gold number · 차질산비스무스 예",
    "freq": 3,
    "ppt": "S35",
    "type": "multi",
    "stem": "보호작용에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "다량의 hydrophile(or hydrophilic colloid)을 hydrophobic particle에 가해주면 흡착되어 계가 안정화",
      "Gold sol 10 mL에 10% NaCl 수용액 1 mL를 가할 때, 색이 붉은색에서 자주색으로 변하는 것을 막는 데 필요한 보호 콜로이드의 최소한의 무게를 mg으로 나타낸 수치",
      "반대 하전을 띤 hydrophobic colloid에 hydrophilic 또는 hydrophobic colloids를 소량 가하면 일어남",
      "Bi3+와 gum 반응",
      "중심 밖으로 나온 꼬리가 접히면서 palisade 층이 파괴되며 가용화에 영향을 준다."
    ],
    "answers": [
      0,
      1,
      3
    ],
    "answerText": "1), 2), 4)",
    "choiceNotes": {
      "0": "○ 보호작용 정의 그대로 (S35)",
      "1": "○ 금수(gold number) 정의 그대로 (S35)",
      "2": "✕  감작작용 설명",
      "3": "○ 감작·보호작용의 예시로 나오는 차질산비스무스–트라가칸트 (S35)",
      "4": "✕  가용화(S37, 비이온성 계면활성제의 palisade 층 붕괴) — 보호작용과 무관"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch21_23_9",
    "ch": 21,
    "code": "23-9",
    "group": "미셀에 의한 가용화 · palisade 층 · 가용화 영향 인자",
    "freq": 1,
    "ppt": "S36–37",
    "type": "multi",
    "stem": "미셀에 대한 설명으로 옳은 것 모두 고르시오.",
    "options": [
      "친수성 용매에서 소수성 입자는 미셀 표면에 붙어 분포한다.",
      "친수성 용매에서 미셀의 중심에서 표면으로 갈수록 극성이 증가한다.",
      "미셀 내부의 지름이 커질수록 운반능력이 증가한다.",
      "친수성 용매에서 소수성 입자는 미셀 내부와 palisade층에 분포할 수 있다. PPT S36–37",
      "극성부위를 접어 palisade층 안으로 침입하면 구조가 파괴되고 운반능력이 증가한다."
    ],
    "answers": [
      1,
      2,
      3
    ],
    "answerText": "2), 3), 4)",
    "choiceNotes": {
      "0": "✕  소수성(비극성) 분자는 core에. 표면에 흡착되는 것은 극성 가용화물",
      "1": "○ 미셀은 core(비극성)에서 표면으로 갈수록 극성이 증가하는 구배를 가짐 (S36)",
      "2": "○ 탄화수소 core 반지름이 커질수록 소수성 약물을 더 많이 담음(이온성 계면활성제 미셀) (S37)",
      "3": "○ 소수성 약물은 core와 palisade 층 모두에서 가용화될 수 있음 (S36)",
      "4": "✕  palisade 층이 파괴되면 가용화(운반) 능력 감소"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [
      "가용화 = 미셀이 안 녹는 약을 품어서 녹은 것처럼 만드는 것. 비극성 약 → 미셀 core(탄화수소 내부), 극성 약 →",
      "미셀 표면, 그 사이 palisade 층에서도 가용화된다.",
      "소수성 약을 core에 넣을 땐 계면활성제 알킬 사슬이 길수록 가용화↑. 비이온성 계면활성제는 극성기가 접혀 core",
      "로 들어가 palisade 층을 망가뜨리면 가용화 능력이 떨어질 수 있다."
    ],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch21_14_3",
    "ch": 21,
    "code": "14-3 = 15-29",
    "group": "하이드로겔 · 미립자 · 마이크로에멀젼 · 리포좀 · 미셀 · 나노입자 · 나노결정 (표 21-5) ★ 8개년 족",
    "freq": 8,
    "ppt": "S38–46",
    "type": "essay",
    "stem": "콜로이드의 약물송달시스템에 해당하는 예를 4가지 쓰고, 각 특성을 간단하게 설명하시오.",
    "options": [],
    "answers": [],
    "answerText": "하이드로겔, 미립구/미립자, (마이크로)에멀젼, 리포좀, 미셀, 나노입자, 나노결정 중 4가지 + 위 표 21-5의 특 성",
    "choiceNotes": {},
    "exp": [
      "예) 리포좀 : 인지질 이중층, 친수성 약물은 core·소수성 약물은 이중층, 표적화 / 미셀 : 소수성 core에 난용성 약물 봉",
      "입 / 하이드로겔 : 서방형·조직공학 / 마이크로에멀젼 : 가용화 우수, 저장 기간 김",
      "※ 14-3 표 21-5는 강의에서 \"참고용으로 보라\"고 하신 부분입니다.",
      "46"
    ],
    "conceptNote": [],
    "easy": [
      "콜로이드의 약학적 응용 1순위 = 용해도 증가. 콜로이드형 DDS = 하이드로겔, 미립구, 마이크로에멀젼, 리포솜, 미",
      "셀, 나노입자, 나노결정.",
      "하이드로겔 = 분산매가 물인 겔. 서방형 DDS + 조직공학(상처 치료, 연골 지지체). 빛·압력·pH·온도·전기에 반응",
      "하게 만들 수 있다.",
      "미립자(0.2~5 μm)는 나노입자보다 표면적이 작아 천천히 방출 → 피하 주사용 서방형에 많이 쓴다.",
      "리포솜 = 인지질 이중층(단층·다층 모두 가능) + 안쪽 물 core. 표면에 고분자·항체를 붙여 표적화.",
      "\"시험에 자주 내는 부분\": 소수성 약물은 미셀의 내부(소수성 core)에 탑재된다 — 표면에 흡착되는 게 아니다."
    ],
    "prof": [
      "\"제가 시험 때 자주 내는 부분\" — 소수성 약물은 미셀의 내부 공간(core)에 탑재된다. 바깥 표면에 흡착되지 않는",
      "다.",
      "리포솜은 단층·다층 모두 만들 수 있다 — \"멀티라멜라가 불가능한 게 아니다\"; 친수성 약물은 안쪽 수상 공간에 탑",
      "재.",
      "나노입자는 표면적이 커 용출이 빠르므로, 서방형에는 마이크로 입자를 많이 만든다."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch21_15_26",
    "ch": 21,
    "code": "15-26",
    "group": "하이드로겔 · 미립자 · 마이크로에멀젼 · 리포좀 · 미셀 · 나노입자 · 나노결정 (표 21-5) ★ 8개년 족",
    "freq": 8,
    "ppt": "S38–46",
    "type": "essay",
    "stem": "미셀의 형성원리, 구조, 약학적 응용을 설명하시오.",
    "options": [],
    "answers": [],
    "answerText": "형성원리 : 양친매성 물질(계면활성제)이 CMC 이상에서 50개 이상 회합 / 구조 : 수용액에서 탄화수소 꼬리는 내부(소수성 core), 친수성 머리는 바깥 / 응용 : 소수성 core에 난용성 약물 봉입 → 가용화·전달, 표면 리간드 수 식",
    "choiceNotes": {},
    "exp": [
      "형성원리: 양친매성 물질(계면활성제)이 CMC 이상에서 50개 이상 회합 (S6)",
      "구조: 수용액에서 탄화수소 꼬리는 안쪽(소수성 core), 친수성 머리는 바깥 / 비극성 용매에서는 역미셀 (S7)",
      "약학적 응용: 난용성 약물을 core에 넣는 가용화(S36–37), 미셀 약물전달시스템(표면 리간드 수식, S44), 예) 고분자",
      "미셀 항암제. 혈관 투여 시 CMC가 낮을수록 희석돼도 안 깨져 유리."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch21_17_28",
    "ch": 21,
    "code": "17-28",
    "group": "하이드로겔 · 미립자 · 마이크로에멀젼 · 리포좀 · 미셀 · 나노입자 · 나노결정 (표 21-5) ★ 8개년 족",
    "freq": 8,
    "ppt": "S38–46",
    "type": "short",
    "stem": "다음의 콜로이드 제형을 써라. (세포막 구성성분과 유사한 각종 인지질로 구성 / 이중층 안쪽엔 수용성 약물, 막 사이에 지용성 약물 탑재 / 단층 or 이중층 형성 가능)",
    "options": [],
    "answers": [],
    "answerText": "Liposome (리포좀)",
    "choiceNotes": {},
    "exp": [
      "키워드: 세포막과 비슷한 인지질, 이중층 안쪽 물 core엔 수용성 약물, 막 사이엔 지용성 약물, 단층·다층 모두 가능",
      "→ Liposome(리포솜) (S43)."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false,
    "shortAliases": [
      "Liposome (리포좀)",
      "리포좀",
      "Liposome"
    ]
  },
  {
    "id": "ch21_19_31",
    "ch": 21,
    "code": "19-31 = 21-22",
    "group": "하이드로겔 · 미립자 · 마이크로에멀젼 · 리포좀 · 미셀 · 나노입자 · 나노결정 (표 21-5) ★ 8개년 족",
    "freq": 8,
    "ppt": "S38–46",
    "type": "essay",
    "stem": "친수성 용매에서 리포좀의 형태를 간략하게 나타내고 친수성 약물과 소수성 약물이 들어가는 위치를 표시하시오.",
    "options": [],
    "answers": [],
    "answerText": "인지질 이중층 소포체: 내부 수상 공간에 친수성 약물, 지질 이중층 내부에 소수성(지용성) 약물 봉입",
    "choiceNotes": {},
    "exp": [],
    "conceptNote": [],
    "easy": [
      "콜로이드의 약학적 응용 1순위 = 용해도 증가. 콜로이드형 DDS = 하이드로겔, 미립구, 마이크로에멀젼, 리포솜, 미",
      "셀, 나노입자, 나노결정.",
      "하이드로겔 = 분산매가 물인 겔. 서방형 DDS + 조직공학(상처 치료, 연골 지지체). 빛·압력·pH·온도·전기에 반응",
      "하게 만들 수 있다.",
      "미립자(0.2~5 μm)는 나노입자보다 표면적이 작아 천천히 방출 → 피하 주사용 서방형에 많이 쓴다.",
      "리포솜 = 인지질 이중층(단층·다층 모두 가능) + 안쪽 물 core. 표면에 고분자·항체를 붙여 표적화.",
      "\"시험에 자주 내는 부분\": 소수성 약물은 미셀의 내부(소수성 core)에 탑재된다 — 표면에 흡착되는 게 아니다."
    ],
    "prof": [
      "\"제가 시험 때 자주 내는 부분\" — 소수성 약물은 미셀의 내부 공간(core)에 탑재된다. 바깥 표면에 흡착되지 않는",
      "다.",
      "리포솜은 단층·다층 모두 만들 수 있다 — \"멀티라멜라가 불가능한 게 아니다\"; 친수성 약물은 안쪽 수상 공간에 탑",
      "재.",
      "나노입자는 표면적이 커 용출이 빠르므로, 서방형에는 마이크로 입자를 많이 만든다."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch21_22_3",
    "ch": 21,
    "code": "22-3",
    "group": "하이드로겔 · 미립자 · 마이크로에멀젼 · 리포좀 · 미셀 · 나노입자 · 나노결정 (표 21-5) ★ 8개년 족",
    "freq": 8,
    "ppt": "S38–46",
    "type": "multi",
    "stem": "리포좀에 대한 설명으로 옳은 것은?",
    "options": [
      "소수성 물질은 지질층에 넣는다.",
      "수용성 물질은 core에 넣는다.",
      "수난용성 지질 core에 들어간다.",
      "각종 인지질로 만들어진다.",
      "양친매성 물질 사용 시 리포좀 형성할 수 없다."
    ],
    "answers": [
      0,
      1,
      3
    ],
    "answerText": "1), 2), 4)",
    "choiceNotes": {
      "0": "○ 소수성 물질 → 지질 이중층 사이 (S43)",
      "1": "○ 수용성 물질 → 안쪽 액상 core (S43)",
      "2": "✕  수난용성 물질은 core가 아닌 지질 이중층 / 5) ✕  인지질 자체가 양친매성 물질",
      "3": "○ 천연·합성 인지질로 구성 (S43)"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch21_24_6",
    "ch": 21,
    "code": "24-6",
    "group": "하이드로겔 · 미립자 · 마이크로에멀젼 · 리포좀 · 미셀 · 나노입자 · 나노결정 (표 21-5) ★ 8개년 족",
    "freq": 8,
    "ppt": "S38–46",
    "type": "multi",
    "stem": "리포좀에 관한 설명으로 옳은 것을 고르시오.",
    "options": [
      "리포좀은 표면에 ligand로 수식 가능하다. (족보 : 원래 보기의 주어가 \"미셀\"이었을 가능성 표시)",
      "리포좀은 안쪽 액상이 core~ ..?",
      "인지질 이중층은 단층이 될 수 있다..?"
    ],
    "answers": [
      1,
      2
    ],
    "answerText": "2), 3) (족보 기준)",
    "choiceNotes": {
      "1": "○ 리포솜은 바깥 단층·다층 지질막 + 안쪽 액상(수상) core로 구성 (S43)",
      "2": "리포좀 막은 단층(unilamellar) 또는 다층(multilamellar)일 수 있음"
    },
    "exp": [
      "강의자료(S43) 기준으로는 리포좀도 \"표적화를 위해 표면을 polymer chain, targeting moiety, antibody 등으로",
      "수식 가능\"하므로 1)의 내용 자체는 옳습니다. 원문 복원이 불확실한 문항."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch21_25_15",
    "ch": 21,
    "code": "25-15",
    "group": "하이드로겔 · 미립자 · 마이크로에멀젼 · 리포좀 · 미셀 · 나노입자 · 나노결정 (표 21-5) ★ 8개년 족",
    "freq": 8,
    "ppt": "S38–46",
    "type": "single",
    "stem": "미셀에 대한 설명으로 옳은 것은?",
    "options": [
      "수용성 환경에서 수난용성 물질이 미셀 표면에 흡착됨",
      "표면에 각종 리간드를 부착할 수 있음"
    ],
    "answers": [
      1
    ],
    "answerText": "친수성 약물 → 안쪽 수성 core / 수난용성(소수성) 약물 → 인지질 이중층 사이의 비극성(탄화수소 꼬리) 부분",
    "choiceNotes": {},
    "exp": [
      "원리 : 리포좀은 인지질이 물속에서 친수성 머리를 내·외부 수상 쪽으로, 소수성 꼬리를 서로 마주보게 배열한 이중층",
      "구조이므로, \"like dissolves like\"에 따라 소수성 약물은 이중층의 소수성 영역에, 친수성 약물은 내부 수상에 분배된",
      "다.",
      "※ 족보 정리본(21-22)의 모범답안은 \"친수성 약물은 리포좀 내부에 봉입\"으로 되어 있으나, 문제는 \"수난용성\" 약물을 묻고 있으므",
      "로 이중층 사이가 정답입니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch22_25_18",
    "ch": 22,
    "code": "25-18",
    "group": "혼합가공된 첨가제 · Cellactose PPT S15",
    "freq": 1,
    "ppt": "S15",
    "type": "short",
    "stem": "셀룰로스와 락토스를 혼합하여 기계적 특성을 증진시킨 첨가제는?",
    "options": [],
    "answers": [],
    "answerText": "Cellactose (혼합가공 첨가제, co-processed excipient)",
    "choiceNotes": {},
    "exp": [
      "α-lactose monohydrate와 powdered cellulose를 75 : 25(3 : 1)로, 화학적 변화 없이 물리적으로 결합한 혼합가공",
      "첨가제 = Cellactose (S15).",
      "단순 혼합보다 압축성·정제 강도·유동성이 좋아 \"기계적 특성을 증진\"시킨다."
    ],
    "conceptNote": [],
    "easy": [
      "혼합가공 첨가제 = 물리적으로만 결합, 화학적 변화 없음 → 그래서 안전성은 각 성분의 안전성으로 판단할 수 있다.",
      "Cellactose = α-lactose monohydrate : powdered cellulose = 75 : 25 (3:1)."
    ],
    "prof": [
      "α-lactose monohydrate와 powdered cellulose를 3:1로 섞으면 셀락토오스 — 이런 혼합 첨가제가 있다고 기억해 둘 것."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false,
    "shortAliases": [
      "Cellactose (혼합가공 첨가제, co-processed excipient)",
      "혼합가공 첨가제",
      "co-processed excipient",
      "Cellactose"
    ]
  },
  {
    "id": "ch22_15_____16_22",
    "ch": 22,
    "code": "15-? = 16-22",
    "group": "균일성 · 유동성(안식각) · 압축성 · 압축성 지수 PPT S17–S19",
    "freq": 9,
    "ppt": "S17–S19",
    "type": "essay",
    "stem": "안식각 문제 : 그림이 주어짐 (a) 여기서 θ는 무엇을 의미하는가? (b) 그림에 주어진 r, h, θ를 이용해 관계식을 서술하라. ↳  (1) θ는 무엇인가 (2) tanθ 값을 r, h를 이용하여 나타내시오 (3) 의의",
    "options": [],
    "answers": [],
    "answerText": "θ = 안식각(angle of repose) / tan θ = h/r / 의의 : 분말 입자 간 마찰(응집성)의 척도 — 안식각이 작을수록 유 동성이 좋다 tan θ = h / r",
    "choiceNotes": {},
    "exp": [
      "h : 깔때기로 쌓은 분말 원뿔의 높이, r : 원뿔 밑면의 반지름.",
      "안식각이 클수록 중력이 입자 간 인력에 대항하기 어려워 응집성↑·유동성↓ (23장 표 23-3 : 25~30° Excellent,",
      "56~65° Very poor, 66° 초과 Very very poor)."
    ],
    "conceptNote": [],
    "easy": [
      "실린더 구멍으로 분말을 떨어뜨렸을 때 높고 뾰족하게 쌓이면 잘 안 구르는 것(큰 안식각), 낮고 넓게 퍼지면 잘 구르는 것(작은 안",
      "식각).",
      "습윤성 지표는 접촉각, 유동성 지표는 안식각 — 둘 다 작을수록 좋다."
    ],
    "prof": [
      "유동성이 중요한 이유 : 시간당 수만~수십만 정을 생산하는데 분말이 벽에 달라붙으면 뒤에 생산되는 제품은 불량일 확률이 높다.",
      "압축성도 정제의 경도·강도를 위해 중요."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch22_17_16",
    "ch": 22,
    "code": "17-16",
    "group": "균일성 · 유동성(안식각) · 압축성 · 압축성 지수 PPT S17–S19",
    "freq": 9,
    "ppt": "S17–S19",
    "type": "short",
    "stem": "A, B는? (23장 족보 수록 문항) · 비압축분말의 마찰력은 A로 측정 가능함. A의 tan 값은 마찰계수와 같음. · A값이 작을수록 B가 증가한다.",
    "options": [],
    "answers": [],
    "answerText": "A : 안식각(angle of repose), B : 유동성",
    "choiceNotes": {},
    "exp": [
      "안식각의 tan 값 = 마찰계수(μ) → 안식각은 분말 입자 간 마찰(응집성)의 척도.",
      "안식각이 작을수록 유동성이 좋다 (S19)."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false,
    "shortAliases": [
      "A : 안식각(angle of repose), B : 유동성",
      "angle of repose",
      "A : 안식각, B : 유동성"
    ]
  },
  {
    "id": "ch22_18_12",
    "ch": 22,
    "code": "18-12",
    "group": "균일성 · 유동성(안식각) · 압축성 · 압축성 지수 PPT S17–S19",
    "freq": 4,
    "ppt": "S17–S19",
    "type": "ox_partial",
    "stem": "옳은 것을 고르시오. (유동성)",
    "options": [
      "습기 있을 때, 유동성이 감소한다.",
      "구형에 가까울수록 안식각이 감소한다.",
      "(복원 X)",
      "(안식각과 유동성 영향 문장)",
      "talc 고농도 첨가 시 유동성 (증가?)"
    ],
    "answers": [
      0,
      1
    ],
    "answerText": "①, ② (+ \"안식각이 작을수록 유동성↑\" 방향의 ④)",
    "choiceNotes": {
      "0": "○ 습기가 있으면 입자 사이 액체 다리로 응집성↑ → 유동성↓",
      "1": "○ 입자가 구형에 가까울수록 잘 굴러 안식각↓(유동성↑) (S19)",
      "3": "○ 안식각이 작을수록 유동성이 좋다 (S19)",
      "4": "✕ talc는 적정량에서 유동성을 높이지만 고농도에서는 오히려 유동성 감소 → \"고농도 첨가 시 증가\"라면 ✕"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "복원 추정",
    "verified": "미복원 선지 포함",
    "ungradable": false,
    "oxItems": [
      {
        "idx": 0,
        "text": "습기 있을 때, 유동성이 감소한다.",
        "restored": true,
        "isTrue": true,
        "note": "○ 습기가 있으면 입자 사이 액체 다리로 응집성↑ → 유동성↓"
      },
      {
        "idx": 1,
        "text": "구형에 가까울수록 안식각이 감소한다.",
        "restored": true,
        "isTrue": true,
        "note": "○ 입자가 구형에 가까울수록 잘 굴러 안식각↓(유동성↑) (S19)"
      },
      {
        "idx": 2,
        "text": "(복원 X)",
        "restored": false,
        "isTrue": null,
        "note": "원문 선지 미복원"
      },
      {
        "idx": 3,
        "text": "(안식각과 유동성 영향 문장)",
        "restored": true,
        "isTrue": false,
        "note": "○ 안식각이 작을수록 유동성이 좋다 (S19)"
      },
      {
        "idx": 4,
        "text": "talc 고농도 첨가 시 유동성 (증가?)",
        "restored": true,
        "isTrue": false,
        "note": "✕ talc는 적정량에서 유동성을 높이지만 고농도에서는 오히려 유동성 감소 → \"고농도 첨가 시 증가\"라면 ✕"
      }
    ]
  },
  {
    "id": "ch22_19_11",
    "ch": 22,
    "code": "19-11",
    "group": "균일성 · 유동성(안식각) · 압축성 · 압축성 지수 PPT S17–S19",
    "freq": 9,
    "ppt": "S17–S19",
    "type": "ox_partial",
    "stem": "유동성 관련하여 옳은 것을 모두 고르는 문제",
    "options": [
      "습기 있으면 유동성이 낮아진다.",
      "가느다랗고 납작한 입자는 충전 시 높은 공극률을 나타냄.",
      "미세입자들을 제거하거나 큰 분말에 흡착시킴으로써 분말의 유동성 증가한다.",
      "",
      "(복원 X)"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "answerText": "①, ②, ③",
    "choiceNotes": {
      "0": "○ 습기 → 응집성↑ → 유동성↓",
      "1": "○ 가늘고 납작한 입자는 서로 엇갈려 쌓여 공극률이 높다",
      "2": "○ 미세입자를 제거하거나 큰 입자 표면에 흡착시키면(정렬 혼합·유동화제 원리) 마찰이 줄어 유동성↑ (S18–19)"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "복원 추정",
    "verified": "미복원 선지 포함",
    "ungradable": false,
    "oxItems": [
      {
        "idx": 0,
        "text": "습기 있으면 유동성이 낮아진다.",
        "restored": true,
        "isTrue": true,
        "note": "○ 습기 → 응집성↑ → 유동성↓"
      },
      {
        "idx": 1,
        "text": "가느다랗고 납작한 입자는 충전 시 높은 공극률을 나타냄.",
        "restored": true,
        "isTrue": true,
        "note": "○ 가늘고 납작한 입자는 서로 엇갈려 쌓여 공극률이 높다"
      },
      {
        "idx": 2,
        "text": "미세입자들을 제거하거나 큰 분말에 흡착시킴으로써 분말의 유동성 증가한다.",
        "restored": true,
        "isTrue": true,
        "note": "○ 미세입자를 제거하거나 큰 입자 표면에 흡착시키면(정렬 혼합·유동화제 원리) 마찰이 줄어 유동성↑ (S18–19)"
      },
      {
        "idx": 3,
        "text": "",
        "restored": true,
        "isTrue": false,
        "note": ""
      },
      {
        "idx": 4,
        "text": "(복원 X)",
        "restored": false,
        "isTrue": null,
        "note": "원문 선지 미복원"
      }
    ]
  },
  {
    "id": "ch22_21_5",
    "ch": 22,
    "code": "21-5",
    "group": "균일성 · 유동성(안식각) · 압축성 · 압축성 지수 PPT S17–S19",
    "freq": 4,
    "ppt": "S17–S19",
    "type": "ox_partial",
    "stem": "유동성 관련 옳은 것 모두 고르기",
    "options": [
      "습기가 있으면 유동성이 낮아질 수 있고 이 경우 분말 건조 시 응집성이 감소함",
      "가느다랗거나 납작한 입자들은 충전 시 높은 공극률을 나타냄",
      "표면이 거칠면 마찰과 응집성으로 인해 유동성 저하됨",
      "미세입자들을 제거하거나 큰 분말에 흡착시킴으로써 분말의 유동성 증가함",
      "(복원 X)"
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "answerText": "1), 2), 3), 4)",
    "choiceNotes": {
      "0": "○ 습기 → 유동성↓, 건조하면 응집성 감소",
      "1": "○ 가늘고 납작한 입자 → 높은 공극률",
      "2": "○ 거친 표면 → 마찰·응집성↑ → 유동성↓",
      "3": "○ 미세입자 제거·흡착 → 유동성↑ (23장 분말 용적 특성과 연결)"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "복원 추정",
    "verified": "미복원 선지 포함",
    "ungradable": false,
    "oxItems": [
      {
        "idx": 0,
        "text": "습기가 있으면 유동성이 낮아질 수 있고 이 경우 분말 건조 시 응집성이 감소함",
        "restored": true,
        "isTrue": true,
        "note": "○ 습기 → 유동성↓, 건조하면 응집성 감소"
      },
      {
        "idx": 1,
        "text": "가느다랗거나 납작한 입자들은 충전 시 높은 공극률을 나타냄",
        "restored": true,
        "isTrue": true,
        "note": "○ 가늘고 납작한 입자 → 높은 공극률"
      },
      {
        "idx": 2,
        "text": "표면이 거칠면 마찰과 응집성으로 인해 유동성 저하됨",
        "restored": true,
        "isTrue": true,
        "note": "○ 거친 표면 → 마찰·응집성↑ → 유동성↓"
      },
      {
        "idx": 3,
        "text": "미세입자들을 제거하거나 큰 분말에 흡착시킴으로써 분말의 유동성 증가함",
        "restored": true,
        "isTrue": true,
        "note": "○ 미세입자 제거·흡착 → 유동성↑ (23장 분말 용적 특성과 연결)"
      },
      {
        "idx": 4,
        "text": "(복원 X)",
        "restored": false,
        "isTrue": null,
        "note": "원문 선지 미복원"
      }
    ]
  },
  {
    "id": "ch22_22_14",
    "ch": 22,
    "code": "22-14",
    "group": "균일성 · 유동성(안식각) · 압축성 · 압축성 지수 PPT S17–S19",
    "freq": 9,
    "ppt": "S17–S19",
    "type": "multi",
    "stem": "유동성에 관한 설명 중 옳은 것을 모두 고르시오.",
    "options": [
      "안식각이 작을수록 유동성이 크다.",
      "표면이 거칠면 마찰과 응집성으로 인해 유동성이 감소된다.",
      "가느다랗거나 납작한 입자들은 충전 시 높은 공극률을 나타낸다.",
      "습기가 있으면 유동성이 낮아질 수 있고 이 경우 분말 건조 시 응집성이 감소한다.",
      "석송자는 최대 부착성을 가진다."
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "answerText": "1), 2), 3), 4)",
    "choiceNotes": {
      "0": "○ 안식각이 작을수록 유동성이 크다 (S19) 2) ○ 거친 표면 → 유동성↓ 3) ○ 가늘고 납작 → 공극률↑ 4) ○ 습",
      "4": "✕ 석송자(lycopodium)는 구형에 가까운 매끄러운 입자로 부착성이 매우 작아 잘 흐르는 분말의 대표 예"
    },
    "exp": [
      "기 → 유동성↓",
      "※ 2019·2021·2022 원문에 정답이 없어 분체학 교재 서술 기준으로 판단했습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch22_24_18",
    "ch": 22,
    "code": "24-18",
    "group": "균일성 · 유동성(안식각) · 압축성 · 압축성 지수 PPT S17–S19",
    "freq": 4,
    "ppt": "S17–S19",
    "type": "multi",
    "stem": "유동성에 관한 설명으로 옳은 것을 모두 고르시오. (보기 일부만 복원)",
    "options": [
      "Talc 1% 첨가 시 유동성이 증가한다.",
      "안식각의 tan 값은 마찰계수와 같다.",
      "~5) 점도–안식각–유동성의 관계를 묻는 선지"
    ],
    "answers": [
      0,
      1
    ],
    "answerText": "1), 2) + \"안식각이 작을수록 유동성이 좋다\"는 방향의 선지",
    "choiceNotes": {
      "0": "○ talc는 유동화제(glidant) (S24·표 22-9). 소량의 미세 입자가 큰 입자 표면에 흡착해 입자 간 마찰을 줄여 흐름 개",
      "1": "○ tan θ = μ",
      "2": "~5) 복원 미흡 — 판단 기준 : 안식각 작음 = 유동성 좋음, 구형·매끈·건조할수록 유동성↑, 미세입자가 너무 많으면 응"
    },
    "exp": [
      "선",
      "안식각이 클수록 → 응집성↑ → 유동성↓ / 작을수록 → 유동성↑",
      "집성↑ (S19).",
      "※ 2024 원문에 정답이 없어 강의자료 기준으로 판단했습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [
      "유동화제로 가장 많이 등장하는 것이 탈크(talc) — \"꼭 하나를 기억해야 한다면 탈크\". 콜로이드성 이산화규소도 많이 쓴다."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch22_25_19",
    "ch": 22,
    "code": "25-19",
    "group": "균일성 · 유동성(안식각) · 압축성 · 압축성 지수 PPT S17–S19",
    "freq": 9,
    "ppt": "S17–S19 (+ 23장 S14)",
    "type": "ungradable",
    "stem": "분말용적 특성에 대해 옳은 것 모두 고르시오. (보기 정확한 복구 실패)",
    "options": [
      "압축성 정의",
      "압축성형성 정의",
      "압축성 지수 식",
      "압축성 지수와 응집성 간 관계",
      "안식각과 유동성 간 관계"
    ],
    "answers": [],
    "answerText": "정답 복원 불가 — 아래 기준으로 판단 Compressibility Index = 100 × (ρtap − ρbulk) / ρtap (식 23-8) · Hausner ratio = ρtap / ρbulk",
    "choiceNotes": {
      "0": "압축성 = 적용된 수직 응력에 따른 밀도(부피) 변화 (kPa 범위)",
      "1": "압축성형성 = 수직 응력 하에서 압축괴(compact)로 고밀화·고형화되는 성질, 고형분율에 대한 인장강도 변화 (수십~",
      "2": "CI = 100 × (ρtap − ρbulk) / ρtap — 분모가 탭밀도인지 확인",
      "3": "압축성 지수가 높을수록 응집성(cohesive) 분말 → 유동성 불량 (23장 표 23-2 : CI < 11% Excellent, > 37% Very",
      "4": "안식각이 클수록 유동성 불량, 작을수록 유동성 양호"
    },
    "exp": [
      "수백 MPa)",
      "very poor)",
      "일반적으로 탭밀도 ≥ 용적밀도이고, 두 값의 차이가 작을수록(CI·Hausner 작을수록) 유동성이 좋다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": true
  },
  {
    "id": "ch22_14_5",
    "ch": 22,
    "code": "14-5",
    "group": "부형제 정의 · 표 22-5 PPT S20",
    "freq": 7,
    "ppt": "S20",
    "type": "single",
    "stem": "제형에 첨가됨으로써 제형의 부피나 중량을 증가시켜 주는 성분은?",
    "options": [
      "결합제",
      "부형제",
      "붕해제",
      "습윤제",
      "코팅제"
    ],
    "answers": [
      1
    ],
    "answerText": "② 부형제",
    "choiceNotes": {
      "0": "✕ 결합제 = 분말을 과립으로 응집 / ③ ✕ 붕해제 = 정제를 쪼갬 / ④ ✕ 습윤제 = 계면장력↓ / ⑤ ✕ 코팅제 = 표면 보",
      "1": "○ 부형제(ﬁller) = 제형의 부피나 중량을 증가시키는 성분 (S20)"
    },
    "exp": [
      "호·맛 차폐"
    ],
    "conceptNote": [],
    "easy": [
      "부형제 = 약효 없이 부피·무게만 채우는 성분. 2 mg짜리 약을 정제로 만들려면 나머지를 부형제로 채운다. 부형제는 첨가제의 한",
      "종류이지 같은 말이 아니다."
    ],
    "prof": [
      "mannitol, sorbitol, starch, sucrose 등이 정제·캡슐에서 단순히 양을 증가시키는 부형제로 쓰인다 — \"이거 기억해 주시면 돼",
      "요\"."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch22_16_17",
    "ch": 22,
    "code": "16-17",
    "group": "부형제 정의 · 표 22-5 PPT S20",
    "freq": 7,
    "ppt": "S20",
    "type": "short",
    "stem": "제형에 첨가됨으로써 제형의 부피나 중량을 증가시켜 주는 성분",
    "options": [],
    "answers": [],
    "answerText": "부형제 / 예 : 제2인산칼슘(dicalcium phosphate)",
    "choiceNotes": {},
    "exp": [
      "부형제 : 제형에 추가되어 부피·중량을 늘리는 충진제, 제형의 상당 부분을 차지 (S20).",
      "예 : 유당(lactose), 제2인산칼슘, MCC, 만니톨, 소르비톨, 전분, 수크로오스."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false,
    "shortAliases": [
      "부형제 / 예 : 제2인산칼슘(dicalcium phosphate)",
      "dicalcium phosphate",
      "부형제 / 예 : 제2인산칼슘"
    ]
  },
  {
    "id": "ch22_19_27",
    "ch": 22,
    "code": "19-27",
    "group": "부형제 정의 · 표 22-5 PPT S20",
    "freq": 4,
    "ppt": "S20",
    "type": "multi",
    "stem": "(부형제 특징이 주어짐) 다음 특징에 부합하는 물질은?",
    "options": [
      "유당",
      "전분",
      "제2인산칼슘",
      "스테아린산",
      "라우릴황산나트륨"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "answerText": "1), 2), 3)",
    "choiceNotes": {
      "0": "○ 유당 2) ○ 전분 3) ○ 제2인산칼슘 — 모두 S20·표 22-5의 대표 부형제",
      "3": "✕ 스테아린산 = 활택제 / 5) ✕ 라우릴황산나트륨 = 습윤제·가용화제(친수성 활택제이기도 함)"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch22_21_18",
    "ch": 22,
    "code": "21-18",
    "group": "부형제 정의 · 표 22-5 PPT S20",
    "freq": 7,
    "ppt": "S20",
    "type": "ox_partial",
    "stem": "부형제에 대한 설명으로 옳은 것은?",
    "options": [
      "부피 증가",
      "충진제로 사용",
      "중량 증가",
      "예시",
      "예시 (복원 X)"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "answerText": "1), 2), 3) + 표 22-5에 있는 예시",
    "choiceNotes": {
      "0": "·3) ○ 부형제 = 부피·중량 증가 (S20)",
      "1": "○ \"충진제(ﬁller)\"로도 표현 (S20)"
    },
    "exp": [
      "예시가 lactose, dicalcium phosphate, MCC, mannitol, sorbitol, starch, sucrose 등이면 ○"
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "복원 추정",
    "verified": "미복원 선지 포함",
    "ungradable": false,
    "oxItems": [
      {
        "idx": 0,
        "text": "부피 증가",
        "restored": true,
        "isTrue": true,
        "note": "·3) ○ 부형제 = 부피·중량 증가 (S20)"
      },
      {
        "idx": 1,
        "text": "충진제로 사용",
        "restored": true,
        "isTrue": true,
        "note": "○ \"충진제(ﬁller)\"로도 표현 (S20)"
      },
      {
        "idx": 2,
        "text": "중량 증가",
        "restored": true,
        "isTrue": true,
        "note": ""
      },
      {
        "idx": 3,
        "text": "예시",
        "restored": true,
        "isTrue": false,
        "note": ""
      },
      {
        "idx": 4,
        "text": "예시 (복원 X)",
        "restored": false,
        "isTrue": null,
        "note": "원문 선지 미복원"
      }
    ]
  },
  {
    "id": "ch22_22_17",
    "ch": 22,
    "code": "22-17",
    "group": "부형제 정의 · 표 22-5 PPT S20",
    "freq": 7,
    "ppt": "S20",
    "type": "multi",
    "stem": "정제에 사용되는 일반적인 첨가제 중 부피나 중량을 증가시키는 것을 모두 고르시오.",
    "options": [
      "dicalcium phosphate",
      "mannitol",
      "starch",
      "stearic acid",
      "lecithin"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "answerText": "1), 2), 3)",
    "choiceNotes": {
      "0": "○ dicalcium phosphate 2) ○ mannitol 3) ○ starch — 모두 표 22-5 부형제 (S20)",
      "3": "✕ 활택제 / 5) ✕ 습윤제·가용화제"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch22_24_20",
    "ch": 22,
    "code": "24-20",
    "group": "부형제 정의 · 표 22-5 PPT S20",
    "freq": 4,
    "ppt": "S20",
    "type": "multi",
    "stem": "부피나 중량을 증가시키는 것 모두 고르시오.",
    "options": [
      "starch",
      "sucrose",
      "sorbitol",
      "stearic acid",
      "sodium lauryl sulfate"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "answerText": "1), 2), 3)",
    "choiceNotes": {
      "0": "○ starch 2) ○ sucrose 3) ○ sorbitol — 당류·당알코올·전분은 대표 부형제 (표 22-2·22-5)",
      "3": "✕ 활택제 / 5) ✕ 친수성 활택제·습윤제"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch22_25_16",
    "ch": 22,
    "code": "25-16",
    "group": "부형제 정의 · 표 22-5 PPT S20",
    "freq": 7,
    "ppt": "S20",
    "type": "multi",
    "stem": "제품에 첨가함으로써 제형의 무게나 중량을 증가시키는 성분을 모두 고르면?",
    "options": [
      "starch",
      "sorbitol",
      "sucrose",
      "lecithin",
      "microcrystalline cellulose"
    ],
    "answers": [
      0,
      1,
      2,
      4
    ],
    "answerText": "1), 2), 3), 5)",
    "choiceNotes": {
      "0": "○ starch 2) ○ sorbitol 3) ○ sucrose — 표 22-5 부형제",
      "3": "✕ lecithin = 습윤제·가용화제 (표 22-10)",
      "4": "○ MCC는 부형제(표 22-5)이면서 붕해제(표 22-7)로도 쓰임 — 첨가제 하나가 여러 기능 가능"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch22_14_6",
    "ch": 22,
    "code": "14-6",
    "group": "결합제 정의 · 표 22-6 PPT S21",
    "freq": 3,
    "ppt": "S21",
    "type": "single",
    "stem": "다음 중 정제와 캡슐제에 흔히 사용되는 결합제가 아닌 것은?",
    "options": [
      "povidone",
      "sodium carboxymethylcellulose",
      "sodium lauryl sulfate",
      "hypromellose",
      "starch"
    ],
    "answers": [
      2
    ],
    "answerText": "③ sodium lauryl sulfate",
    "choiceNotes": {
      "0": "○ povidone(PVP) / ② ○ CMC-Na / ④ ○ hypromellose / ⑤ ○ starch — 모두 표 22-6 결합제",
      "2": "✕ SLS는 음이온성 계면활성제 → 습윤제·가용화제(표 22-10)이자 친수성 활택제(표 22-8)이지 결합제가 아님 → 정"
    },
    "exp": [
      "답",
      "※ 족보에는 ④ hypromellose에도 \"코팅제\" 표시가 있으나, 표 22-6에 HPMC가 결합제로 수록되어 있어 결합제가 \"아닌 것\"은 ③",
      "입니다. (HPMC는 결합제·코팅제·방출조절제로 모두 쓰임)"
    ],
    "conceptNote": [],
    "easy": [
      "과립화 : 건식(액체 없이 압축 → 분쇄)과 습식(결합 용매로 반죽 → 건조 → 분쇄). 결합제는 건조될 때 입자 사이에 고체 다리를",
      "만들어 과립을 단단하게 한다."
    ],
    "prof": [
      "HPMC는 약전에 하이프로멜로오스로 나온다. 약사 면허시험에는 약전명이 나오므로 이 이름을 기억해야 한다."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch22_15_21___21_19",
    "ch": 22,
    "code": "15-21 = 21-19",
    "group": "결합제 정의 · 표 22-6 PPT S21",
    "freq": 3,
    "ppt": "S21",
    "type": "essay",
    "stem": "결합제로 쓰는 것을 모두 고르라. (객관식, 보기 복원 X)",
    "options": [],
    "answers": [],
    "answerText": "HPMC(하이프로멜로오스), 포비돈(PVP), 호화전분(pregelatinized starch), CMC-Na, 전분",
    "choiceNotes": {},
    "exp": [
      "표 22-6 결합제 : HPMC, 포비돈, 호화전분, CMC-Na, 전분, 젤라틴, 당류 (S21).",
      "면허시험에는 HPMC 대신 하이프로멜로오스라는 약전명으로 나온다(수업 강조)."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch22_16_15___18_29___19_28",
    "ch": 22,
    "code": "16-15 = 18-29",
    "group": "붕해제 · 슈퍼붕해제 · 표 22-7 PPT S22",
    "freq": 5,
    "ppt": "S22",
    "type": "short",
    "stem": "정제로의 물의 흡수를 촉진시켜 주거나, 물과 접촉 시 부풀어 정제가 팽창되도록 하여 정제를 붙잡고 있는 결합들을 깨줌",
    "options": [],
    "answers": [],
    "answerText": "붕해제 (예 : alginic acid)",
    "choiceNotes": {},
    "exp": [
      "정의 그대로 = 붕해제(disintegrant) — ① 물 흡수 촉진 ② 물과 만나 부풀어 결합을 깸 (S22). 두 작용을 다 하면 슈퍼붕",
      "해제.",
      "예 : 알긴산, 전분, MCC / 슈퍼붕해제 : croscarmellose sodium, crospovidone, sodium starch glycolate."
    ],
    "conceptNote": [],
    "easy": [
      "붕해제는 정제가 깨져 원래 과립이나 분말 상태로 돌아가게 풀어 주는 역할이다."
    ],
    "prof": [
      "슈퍼붕해제가 PPT에 빨간 글씨인 이유 : 요즘엔 덜 나오지만 예전 약사 면허시험에 많이 나왔기 때문."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false,
    "shortAliases": [
      "붕해제 (예 : alginic acid)",
      "예 : alginic acid",
      "붕해제"
    ]
  },
  {
    "id": "ch22_21_20",
    "ch": 22,
    "code": "21-20",
    "group": "붕해제 · 슈퍼붕해제 · 표 22-7 PPT S22",
    "freq": 5,
    "ppt": "S22",
    "type": "multi",
    "stem": "붕해제 설명하고 붕해제 고르기",
    "options": [
      "alginic acid",
      "Microcrystalline cellulose",
      "Pregelatinized starch",
      "starch",
      "colloidal silicon dioxide"
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "answerText": "1), 2), 3), 4)",
    "choiceNotes": {
      "0": "~4) ○ 모두 표 22-7 붕해제 (S22). 전분은 결합제이자 붕해제인 대표적 \"여러 기능\" 첨가제.",
      "4": "✕ colloidal silicon dioxide = 유동화제·경화 방지제 (S24·표 22-9)"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch22_23_21",
    "ch": 22,
    "code": "23-21",
    "group": "붕해제 · 슈퍼붕해제 · 표 22-7 PPT S22",
    "freq": 5,
    "ppt": "S22",
    "type": "single",
    "stem": "(붕해제에 대한 설명) 다음에 해당하는 예시로 옳은 것은?",
    "options": [
      "탈크",
      "레시틴",
      "마그네슘 스테아르산",
      "프리젤라티나이즈드 스타치",
      "마이크로셀룰로오스"
    ],
    "answers": [
      4
    ],
    "answerText": "5) (족보 정답)",
    "choiceNotes": {
      "0": "탈크 = 유동화제·경화 방지제 / 2) 레시틴 = 습윤제·가용화제 / 3) 마그네슘 스테아르산 = 활택제"
    },
    "exp": [
      "※ 족보에는 4) pregelatinized starch를 \"결합제\"로 표시했지만, 표 22-7에 붕해제로도 수록되어 있습니다(표 22-6 결합제에도 있",
      "음). 단일 정답이라면 5) MCC가 무난하지만 4)도 붕해제로 쓰인다는 점을 기억하세요."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch22_14_7",
    "ch": 22,
    "code": "14-7",
    "group": "활택제 · 1% 이하 사용 이유 · 표 22-8 PPT S23",
    "freq": 3,
    "ppt": "S23 · 표 22-8",
    "type": "essay",
    "stem": "타정용 펀치나 다이와 같은 제조 설비 중의 금속 접촉면과 제제 성분 간의 마찰력을 감소시켜 주기 위해 사용되는 물질과, 가 장 많이 사용하는 예를 1가지 쓰시오.",
    "options": [],
    "answers": [],
    "answerText": "활택제 / 스테아르산 마그네슘(magnesium stearate)",
    "choiceNotes": {},
    "exp": [
      "펀치·다이 금속면과 제제 성분 사이 마찰을 줄이는 물질 = 활택제(lubricant), 가장 많이 쓰는 예 = magnesium",
      "stearate (S23).",
      "보통 1% 이하로 쓴다 — 많으면 소수성 막이 생겨 붕해·용출 지연."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [
      "\"스테아레이트·스테아린산 붙은 건 활택제라고 생각하면 되고, 하나만 기억해야 한다면 스테아린산 마그네슘.\""
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch22_22_18",
    "ch": 22,
    "code": "22-18",
    "group": "활택제 · 1% 이하 사용 이유 · 표 22-8 PPT S23",
    "freq": 3,
    "ppt": "S23 · 표 22-8",
    "type": "multi",
    "stem": "타정용 펀치 같은 제조 설비 중의 금속 접촉면과 제제 성분 간의 마찰력을 감소시켜 주기 위해 사용하는 것을 모두 고른 것은?",
    "options": [
      "Docusate sodium",
      "Magnesium stearate",
      "Sucrose",
      "Calcium stearate",
      "Pregelatinized starch"
    ],
    "answers": [
      1,
      3
    ],
    "answerText": "2), 4)",
    "choiceNotes": {
      "0": "✕ 습윤제·가용화제 / 3) ✕ 부형제·코팅제 / 5) ✕ 결합제·붕해제",
      "1": "·4) ○ 스테아르산과 그 금속염은 대표 활택제 (표 22-2·22-8)"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch22_25_17",
    "ch": 22,
    "code": "25-17",
    "group": "활택제 · 1% 이하 사용 이유 · 표 22-8 PPT S23",
    "freq": 3,
    "ppt": "S23 · 표 22-8",
    "type": "short",
    "stem": "기계에 덜 달라붙게 하는 것",
    "options": [],
    "answers": [],
    "answerText": "Magnesium stearate (활택제)",
    "choiceNotes": {},
    "exp": [
      "기계(펀치·다이)에 덜 달라붙게 = 입자–설비 마찰 감소 = 활택제 → Magnesium stearate (표 22-2·22-8)."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false,
    "shortAliases": [
      "Magnesium stearate (활택제)",
      "활택제",
      "Magnesium stearate"
    ]
  },
  {
    "id": "ch22_16_16___18_30",
    "ch": 22,
    "code": "16-16 = 18-30",
    "group": "유동화제(glidant)와 경화 방지제(anticaking agent) · 표 22-9 PPT S24",
    "freq": 3,
    "ppt": "S24 · 표 22-9",
    "type": "essay",
    "stem": "큰 입자들의 표면에 흡착하여 입자–입자 간 부착 및 응집력을 감소시키거나, 더 큰 입자들 사이에 분산되어 입자들 간의 마찰 력을 감소시키는 물질",
    "options": [],
    "answers": [],
    "answerText": "유동화제 (glidant) / 예 : colloidal silicon dioxide, talc",
    "choiceNotes": {
      "0": "큰 입자 표면 흡착 → 부착·응집력↓ ② 큰 입자 사이 분산 → 마찰↓ — 두 기전 = 유동화제 (S24)."
    },
    "exp": [
      "예 : 콜로이드성 이산화규소, 탈크. 활택제(입자–기계 마찰)와 구별.",
      "※ 족보 정리본은 예시로 \"스테아르마그네슘\"을 적었으나, 마그네슘 스테아르산은 활택제(표 22-8)입니다. 유동화제 예시는 표 22-",
      "9에서 고르세요."
    ],
    "conceptNote": [],
    "easy": [
      "케이킹 방지제는 입자를 서로 붙이는 범인인 물(자유 수분)을 미리 먹어 치우는 것 — 밀가루에 물을 부으면 반죽이 되는 것과 같",
      "은 이치."
    ],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch22_23_22",
    "ch": 22,
    "code": "23-22",
    "group": "유동화제(glidant)와 경화 방지제(anticaking agent) · 표 22-9 PPT S24",
    "freq": 3,
    "ppt": "S24 · 표 22-9",
    "type": "single",
    "stem": "큰 입자의 표면에 흡착하여 입자와 입자 사이의 점착력과 응집력을 감소시키고, 큰 입자 사이에 분산되어 입자 사이의 마찰을 줄이는 작용을 하는 것은?",
    "options": [
      "결합제",
      "붕해제",
      "유동화제",
      "부형제",
      "활택제"
    ],
    "answers": [
      2
    ],
    "answerText": "3) 유동화제",
    "choiceNotes": {
      "0": "결합제·2) 붕해제·4) 부형제는 기능이 다름",
      "2": "○ 유동화제 — 입자–입자 점착·응집·마찰 감소 (S24)",
      "4": "✕ 활택제는 설비(펀치·다이) 금속면–제제 성분 간 마찰 감소가 핵심 정의"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch22_17_18",
    "ch": 22,
    "code": "17-18",
    "group": "습윤제와 가용화제 · 표 22-10 PPT S25",
    "freq": 1,
    "ppt": "S25 · 표 22-10",
    "type": "short",
    "stem": "습윤제의 정의를 주고 이것은?",
    "options": [],
    "answers": [],
    "answerText": "습윤제 (가용화제) — 계면활성제 / 표면 활성 물질",
    "choiceNotes": {},
    "exp": [
      "극성·비극성 부분을 모두 가진 양친매성 물질이 계면에 흡착해 계면장력을 낮춰 습윤을 돕고, 미셀로 가용화 = 습윤제·가",
      "용화제 (S25).",
      "예 : Tween 80(폴리소르베이트 80), SLS, 폴록사머."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false,
    "shortAliases": [
      "습윤제 (가용화제)",
      "가용화제",
      "습윤제"
    ]
  },
  {
    "id": "ch22_17_24",
    "ch": 22,
    "code": "17-24",
    "group": "첨가제 종합 — 정의 ↔ 예시 연결 PPT S20–S25",
    "freq": 1,
    "ppt": "S20–S25",
    "type": "essay",
    "stem": "예시와 종류를 연결하여 쓰시오. 1. 분말을 혼합하는 동안 분말들의 과립으로의 응집을 도와주도록 제형에 첨가시키는 물질 : ( ) 2. 정제로의 물의 흡수를 촉진시켜 주거나, 물과 접촉 시 부풀어 정제가 팽창되도록 하여 정제를 붙잡고 있는 결합들을 깨주 는 물질 : ( ) 3. 타정용 펀치나 다이와 같은 제조 설비 중의 금속 접촉면과 제제 성분 간의 마찰력을 감소시켜 주기 위해 사용하는 물질 : ( ) [예시] A: 히프로멜로오스 B: 알긴산 C: 스테아린산마그네슘 D: 탄산칼슘 E: 규산마그네슘 F: 라우릴황산나트륨 [종류] ① 결합제 ② 유동화제 ③ 붕해제 ④ 부형제 ⑤ 활택제 ⑥ 습윤제",
    "options": [],
    "answers": [],
    "answerText": "1 → ①, A  2 → ③, B  3 → ⑤, C(·F)",
    "choiceNotes": {},
    "exp": [
      "1 → 분말을 과립으로 응집시키는 물질 = 결합제 (S21), 예 A 히프로멜로오스",
      "2 → 물 흡수 촉진·팽윤으로 결합을 깨는 물질 = 붕해제 (S22), 예 B 알긴산",
      "3 → 펀치·다이 금속면과의 마찰 감소 = 활택제 (S23), 예 C 스테아린산마그네슘 (F 라우릴황산나트륨은 친수성 활택제이",
      "자 습윤제)",
      "남는 보기 : D 탄산칼슘 = 부형제(④), E 규산마그네슘 = 유동화제(②)",
      "※ 보기 기호(①③⑤, A~F)는 원문 예시 목록 기준입니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch22_24_21",
    "ch": 22,
    "code": "24-21",
    "group": "코팅제 · 장용성 코팅 · 약물 방출 조절제 PPT S26–S27",
    "freq": 1,
    "ppt": "S26–S27 · 표 22-11·22-12",
    "type": "multi",
    "stem": "약물 방출을 조절해 주는 코팅 물질을 모두 고르시오.",
    "options": [
      "Hypromellose",
      "Cellulose acetate",
      "Sucrose",
      "Calcium stearate",
      "Stearic acid"
    ],
    "answers": [
      0,
      1
    ],
    "answerText": "1), 2)",
    "choiceNotes": {
      "0": "○ 하이프로멜로오스(HPMC) — 정제 코팅·매트릭스 방출조절 (표 22-11·22-12)",
      "1": "○ cellulose acetate — 반투막 코팅(삼투압 정제 OROS 등)으로 방출 조절",
      "2": "✕ sucrose는 코팅제(당의)이지만 약물 방출 조절 기능은 없음 (표 22-12에 없음)",
      "3": ", 5) ✕ 활택제"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [
      "HPMC·CMC-Na가 방출조절제로 많이 쓰이는 이유는 물에 잘 녹기 때문(메틸·에틸셀룰로오스는 수용해도에 한계). PVA는 80°C",
      "이상에서 녹여야 한다. 표면에 지방산·왁스류를 코팅하면 그것이 녹는 동안 방출이 늦춰진다."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch22_21_21",
    "ch": 22,
    "code": "21-21",
    "group": "기타 첨가제 · IV 용액과 IM 경로 PPT S28–S30",
    "freq": 1,
    "ppt": "S29–S30",
    "type": "multi",
    "stem": "정맥 내 투여 주사제의 개발 시 고려해야 할 사항으로 옳은 것을 모두 고르시오.",
    "options": [
      "등장성을 위해 염화나트륨, 덱스트로스를 사용해야 한다.",
      "투여부위에 오래 머물고 서서히 방출되도록 개발해야 함",
      "가수분해 가능성 있다면 사용 전 재현탁 제제를 사용하여야 한다.",
      "계면활성제 사용 불가하다.",
      "방부제 사용 불가하다."
    ],
    "answers": [
      0,
      2
    ],
    "answerText": "1), 3)",
    "choiceNotes": {
      "0": "○ 정맥 주사액은 등장성이어야 함 → 염화나트륨·덱스트로스로 삼투압 조절 (S30)",
      "1": "✕ 투여 부위에 머물며 서서히 방출하는 것은 IM 제형의 특징",
      "2": "○ 가수분해에 민감한 API는 사용 전 재현탁하는 제제(만니톨) (S30)",
      "3": "✕ 난용성 약물은 Tween 80, Cremophor ELP 같은 계면활성제로 미셀을 만들어 IV 제형화",
      "4": "✕ 다회용 주사제는 방부제(클로로부탄올 0.5%) 사용"
    },
    "exp": [
      "※ 21장 족보에도 21-21(전기동력학적 성질) 문항이 있어 번호가 겹칩니다. 족보 원본 표기를 그대로 두었습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [
      "IV는 바늘이 혈관 안에 정확히 들어가므로 loss가 없다고 가정해 흡수율 100%로 본다. 대신 무균이어야 하고 의료진이 투여해야",
      "한다. SC는 환자 자가 투여가 가능(인슐린, 최근 항체의약품)하고 흡수율도 IV에 근접하지만 투여 부피가 2~3 mL로 제한되어 약",
      "물 농도가 200~300 mg/mL로 높아야 한다. IM·SC는 흡수가 느린 것이 오히려 장점이 되어 장기 지속형 주사제(LAI)에 쓰인다."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch22_24_25",
    "ch": 22,
    "code": "24-25",
    "group": "염 ↔ 유리염기 환산 계산 구판 예제 22-2 수치변형 (현 PPT에는 없음)",
    "freq": 1,
    "ppt": "",
    "type": "ox_partial",
    "stem": "Fentanyl 100 μg/0.1 mL (citrate로서) 10 mL을 함유한 국소용 겔의 처방이 나왔다. 얼마나 많은 fentanyl citrate가 필 요한가?",
    "options": [
      "10.00",
      "(복원 X)",
      "15.71",
      "(복원 X)",
      "19.xx"
    ],
    "answers": [
      2
    ],
    "answerText": "3) 15.71 mg 필요량 = (100 μg / 0.1 mL) × 10 mL = 10,000 μg = 10 mg (유리염기) → 10 mg × (528.6 / 336.5) = 15.71 mg",
    "choiceNotes": {
      "4": "✕ 19.xx는 환산 비를 거꾸로 쓰거나 계산을 잘못한 값. 환산은 항상 \"필요한 염의 양 = 염기 양 × MW(염)/MW(염"
    },
    "exp": [
      "fentanyl(유리염기) C ₂₂ H ₂₈ N ₂ O : MW 336.5 / fentanyl citrate : MW 528.6 (citrate MW 192.1을 더한 값)",
      "보기 1) 10.00은 환산을 하지 않은 함정 답",
      "기)\".",
      "※ 이 문항은 2024 기말 범위(구판 기준) 문제로, 현재 22장 강의 PPT에는 해당 예제가 없어 마지막에 모았습니다. 분자량은 문제에",
      "서 주어질 가능성이 높습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "복원 추정",
    "verified": "미복원 선지 포함",
    "ungradable": false,
    "oxItems": [
      {
        "idx": 0,
        "text": "10.00",
        "restored": true,
        "isTrue": false,
        "note": ""
      },
      {
        "idx": 1,
        "text": "(복원 X)",
        "restored": false,
        "isTrue": null,
        "note": "원문 선지 미복원"
      },
      {
        "idx": 2,
        "text": "15.71",
        "restored": true,
        "isTrue": true,
        "note": ""
      },
      {
        "idx": 3,
        "text": "(복원 X)",
        "restored": false,
        "isTrue": null,
        "note": "원문 선지 미복원"
      },
      {
        "idx": 4,
        "text": "19.xx",
        "restored": true,
        "isTrue": false,
        "note": "✕ 19.xx는 환산 비를 거꾸로 쓰거나 계산을 잘못한 값. 환산은 항상 \"필요한 염의 양 = 염기 양 × MW(염)/MW(염"
      }
    ],
    "calcExpected": 15.71,
    "calcTol": 0.02
  },
  {
    "id": "ch23_15_____16_18___18_31",
    "ch": 23,
    "code": "15-? = 16-18",
    "group": "Quality by Design · CQA · CMA · CPP PPT S4",
    "freq": 3,
    "ppt": "S4",
    "type": "short",
    "stem": "QbD에 대한 설명이 문제에 주어지고 여기서 설명하는 개념의 full name을 쓰라. ↳  Pharmaceutical Quality by Design에 관한 설명이 주어지고 full name 쓰기",
    "options": [],
    "answers": [],
    "answerText": "Quality by Design (설계기반 품질고도화)",
    "choiceNotes": {},
    "exp": [
      "QbD = Quality by Design — ICH Q8 정의 : 사전 정의된 목표에서 출발해 과학과 품질 위험 관리를 바탕으로 제품·공정",
      "의 이해와 공정 제어를 강조하는 체계적 개발 접근법 (S4).",
      "구성 키워드 : CQA → CMA → CPP → 품질 관리 전략. 영문 full name을 묻는 문항이므로 철자까지 외워 두세요."
    ],
    "conceptNote": [],
    "easy": [
      "라면을 끓일 때 \"맛있는 라면\"이 목표(CQA)라면, 면·스프의 품질이 CMA, 물의 양과 끓이는 시간이 CPP다. 다 끓인 뒤 맛보고 버",
      "리는 게 아니라 처음부터 레시피를 설계해 맞추는 것이 QbD."
    ],
    "prof": [
      "의약품 개발에서 환자에게 진정한 의미를 가지는 것은 완제의약품 — API만 있어도 환자가 먹을 수 없으므로 제형·공정 설계가 중",
      "요하다."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false,
    "shortAliases": [
      "Quality by Design (설계기반 품질고도화)",
      "설계기반 품질고도화",
      "Quality by Design"
    ]
  },
  {
    "id": "ch23_19_26",
    "ch": 23,
    "code": "19-26",
    "group": "프리포뮬레이션 특성 종류 PPT S5",
    "freq": 1,
    "ppt": "S5",
    "type": "essay",
    "stem": "프리포뮬레이션에 필요한 물리적 성질 (객관식, 보기 복원 X)",
    "options": [],
    "answers": [],
    "answerText": "위 평가 항목에서 고르기 — 다형, 융점, 수용성, 해리·pK, log P, 용출속도, 흡습성, 입자 크기·형태, 분말 특성, 첨 가제 호환성, 안정성, 압축성",
    "choiceNotes": {},
    "exp": [
      "프리포뮬레이션 평가 항목 13가지가 그대로 보기로 나옵니다 (S5).",
      "이 중 PPT가 \"물리적 특성\"으로 따로 묶은 것은 : 녹는점·Tg, 수용해도, 이온화상수, 흡습성, 습윤성, 겔 형성·팽윤, 입자",
      "크기, 분말 용적 특성 (S6–S16)."
    ],
    "conceptNote": [],
    "easy": [
      "프리포뮬레이션 = 본격적으로 제형을 설계하기 전에 약물의 성질을 다 재 보는 단계. 이 단계에서 \"이 약은 정제로 못 만든다\"가",
      "결정될 수도 있다."
    ],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch23_22_20",
    "ch": 23,
    "code": "22-20",
    "group": "물리적 · 화학적 · 기계적 · 생물학적 특성 분류 PPT S6–S20",
    "freq": 4,
    "ppt": "S6–S20",
    "type": "multi",
    "stem": "경구용 제재를 투여하기 위하여 고려할 물리적 특성으로 맞는 것을 모두 고르시오.",
    "options": [
      "이온화상수",
      "결정성",
      "흡습성",
      "메짐성",
      "광분해 안정성"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "answerText": "1), 2), 3)",
    "choiceNotes": {
      "0": "○ 이온화상수 — PPT S8이 물리적 특성의 3번 항목으로 명시 (식 23-1~23-7)",
      "1": "○ 결정성(녹는점·다형과 연결) — 물리적 특성 1번 (S6)",
      "2": "○ 흡습성 — 물리적 특성 4번 (S9)",
      "3": "✕ 메짐성 = 기계적 특성 (S17–18) / 5) ✕ 광분해 안정성 = 화학적 특성 (S19)"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch23_21_22",
    "ch": 23,
    "code": "21-22",
    "group": "물리적 · 화학적 · 기계적 · 생물학적 특성 분류 PPT S6–S20",
    "freq": 4,
    "ppt": "S6–S20",
    "type": "multi",
    "stem": "경구투여제제 설계 시 고려해야 하는 것 모두 고르시오.",
    "options": [
      "녹는점",
      "막투과도",
      "흡습성",
      "수용해도",
      "용출속도"
    ],
    "answers": [
      0,
      1,
      2,
      3,
      4
    ],
    "answerText": "1), 2), 3), 4), 5) 모두",
    "choiceNotes": {
      "0": "녹는점(물리, S6) 2) 막투과도(생물학, S20) 3) 흡습성(물리, S9) 4) 수용해도(물리, S7) 5) 용출속도(프리포뮬레"
    },
    "exp": [
      "문항이 \"설계 시 고려해야 하는 것\"이므로 특성의 종류를 가리지 않고 전부 정답 — 분류를 묻는 22-20·18-28과 구분해야",
      "하는 함정 문항.",
      "이션 평가 항목, S5)"
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch23_18_28",
    "ch": 23,
    "code": "18-28",
    "group": "물리적 · 화학적 · 기계적 · 생물학적 특성 분류 PPT S6–S20",
    "freq": 4,
    "ppt": "S6–S20",
    "type": "multi",
    "stem": "경구용 전달을 위한 약물의 물리, 화학, 기계공학, 생물학적 성질들로 올바른 것을 모두 고르시오.",
    "options": [
      "막투과도 – 생물학적",
      "다형 – 화학적",
      "흡습성 – 물리적",
      "메짐성 – 기계적",
      "탄성 – 물리적"
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "answerText": "①, ②, ③, ④",
    "choiceNotes": {
      "0": "○ 막투과도 → 생물학적 (Caco-2, MDCK — S20)",
      "1": "○ 다형 → 화학적 (S19)",
      "2": "○ 흡습성 → 물리적 (S9)",
      "3": "○ 메짐성(brittleness) → 기계적 (S17–18)",
      "4": "✕ 탄성은 기계적 특성 (S17–18, 표 23-5) → 물리적이라 했으므로 틀림"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch23_15_식",
    "ch": 23,
    "code": "15-식",
    "group": "물리적 · 화학적 · 기계적 · 생물학적 특성 분류 PPT S6–S20",
    "freq": 4,
    "ppt": "S6–S20",
    "type": "multi",
    "stem": "경구전달을 위한 약물의 물리적 성질과 관련된 식을 모두 골라라. (객관식)",
    "options": [
      "용해도식 log(S) = −log(P) − 0.01 × (MP) + 1.05",
      "용출속도식 DS/h × (Cs − C)",
      "탄성계수",
      "분배계수",
      "이온화상수 식"
    ],
    "answers": [
      0,
      1,
      4
    ],
    "answerText": "①, ②, ⑤ 일반 용해도식 : log S = −log P − 0.01(MP) + 1.05 | Noyes–Whitney : dM/dt = (D·S/h)(Cs − C) | 약산 : S_T = S_a(1 + 10^(pH−pKa))",
    "choiceNotes": {
      "0": "○ 일반 용해도식 — 분배계수와 녹는점(MP)으로 수용해도를 추정. PPT S7의 수용해도 평가법 중 \"실험·예측 물리화",
      "1": "○ Noyes–Whitney 식 — 용출 속도 (용해도 단원)",
      "2": "✕ 탄성계수 = 기계적 성질 / ④ ✕ 분배계수(log P, log D) = 생물학적 성질 → 물리적 성질 식이 아님",
      "4": "○ 이온화상수 식 — Ka = [H ₃ O ⁺ ][A ⁻ ]/[HA], S_T = S_a(1 + 10^(pH−pKa)) (식 23-1 ~ 23-7, S8)"
    },
    "exp": [
      "학적 성질(분배계수, 녹는점)에 기반한 방법\"",
      "※ 원본에 문항 번호가 없어 \"15-식\"으로 표기했습니다. ①·②는 PPT에 식이 직접 나오지 않고 앞 단원(용해도·용출)에서 배운 식",
      "입니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch23_21_16",
    "ch": 23,
    "code": "21-16",
    "group": "이온화상수 · 염의 용해도 PPT S8 · 식 23-1 ~ 23-7",
    "freq": 1,
    "ppt": "S8 · 식 23-1 ~ 23-7",
    "type": "multi",
    "stem": "유기염에 대한 설명으로 옳은 것은?",
    "options": [
      "염기형보다 수용해도가 좋다.",
      "약물의 pKa와 매질의 pH에 따라 이온화형과 비이온화형의 비율이 결정된다.",
      "일반적으로 유기염은 불안정하다.",
      "일반적인 구조는 R-C-O-R1이며 R과 R1은 방향족이거나 지방족일 수 있다.",
      "매질의 pH에 따라 부분적으로 이온화된다."
    ],
    "answers": [
      0,
      1,
      4
    ],
    "answerText": "1), 2), 5)",
    "choiceNotes": {
      "0": "○ 유기염은 이온형이라 유리 염기(산)형보다 수용해도가 높다 (예제 23-1 : 염산염 60 mg/mL vs 자유염기 2.87",
      "1": "○ 이온형/비이온형 비율은 pKa와 pH로 결정 (식 23-6, 23-7)",
      "2": "✕ 염 형성은 오히려 안정성·결정성 개선 목적으로도 쓰임",
      "3": "✕ R–C–O–R′ 은 에테르/에스터 골격. 유기염은 산·염기의 이온 결합(예 : R–COO ⁻ Na ⁺ , R–NH ₃⁺ Cl ⁻ )",
      "4": "○ 매질 pH에 따라 부분적으로 이온화"
    },
    "exp": [
      "mg/mL)",
      "※ 2021 원문에 정답이 없고 PPT에 \"유기염\" 항목이 따로 없어 이온화·용해도 식(S8) 기준으로 판단했습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [
      "난용성 약물을 녹이려고 염을 만들지만, 친수성을 너무 올리면 막 투과가 떨어진다 — 녹기도 해야 하고 지질막도 통과해야 하는",
      "친수/친유 밸런스의 역설."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch23_17_17",
    "ch": 23,
    "code": "17-17",
    "group": "압축성 · 압축성형성 · 탄성 · 가소성 · 메짐성 PPT S17–S18 · 표 23-5",
    "freq": 3,
    "ppt": "S17–S18 · 표 23-5",
    "type": "multi",
    "stem": "기계적 성질을 고르시오.",
    "options": [
      "밀도",
      "흡습성",
      "녹는점",
      "메짐성",
      "탄성"
    ],
    "answers": [
      3,
      4
    ],
    "answerText": "④, ⑤",
    "choiceNotes": {
      "0": "②③ 모두 물리적 특성 (밀도 = 분말 용적 특성 S13, 흡습성 S9, 녹는점 S6)",
      "3": "○ 메짐성 ⑤ ○ 탄성 — 탄성·가소성·점탄성·결합·메짐성이 기계적 특성 (S17–18, 표 23-5)"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [
      "기계적 특성은 모두 \"눌렀을 때 어떻게 되는가\" — 되돌아오면 탄성, 영구히 변하면 가소성, 바로 깨지면 메짐성."
    ],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch23_21_23",
    "ch": 23,
    "code": "21-23",
    "group": "압축성 · 압축성형성 · 탄성 · 가소성 · 메짐성 PPT S17–S18 · 표 23-5",
    "freq": 3,
    "ppt": "S17–S18 · 표 23-5",
    "type": "multi",
    "stem": "기계적 성질 맞는 것 모두 고르시오.",
    "options": [
      "연성성질",
      "메짐성특징",
      "탄성후크법칙",
      "가소성"
    ],
    "answers": [
      1,
      2,
      3
    ],
    "answerText": "2), 3), 4)",
    "choiceNotes": {
      "0": "✕ \"연성성질\"은 PPT의 기계적 특성 목록(압축성, 압축성형성, 탄성, 가소성, 점탄성, 결합, 메짐성)에 없는 표현",
      "1": "○ 메짐성 — 소성 변형 없이 바로 깨지는 성질",
      "2": "○ 탄성 — 하중을 빼면 복원되는 후크 법칙 영역",
      "3": "○ 가소성 — 항복응력 이상에서 영구 변형"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch23_23_24",
    "ch": 23,
    "code": "23-24",
    "group": "압축성 · 압축성형성 · 탄성 · 가소성 · 메짐성 PPT S17–S18 · 표 23-5",
    "freq": 3,
    "ppt": "S17–S18 · 표 23-5",
    "type": "multi",
    "stem": "경구용 제재를 투여하기 위하여 고려할 기계적 특성으로 맞는 것을 모두 고르시오.",
    "options": [
      "탄성",
      "결정성",
      "메짐성",
      "습윤성",
      "광분해 안정성"
    ],
    "answers": [
      0,
      2
    ],
    "answerText": "1), 3)",
    "choiceNotes": {
      "0": "○ 탄성 3) ○ 메짐성 — 기계적 특성 (S17–18)",
      "1": "결정성, 4) 습윤성 = 물리적 (S6, S10) / 5) 광분해 안정성 = 화학적 (S19)"
    },
    "exp": [
      "22-20과 정확히 같은 보기, 묻는 특성만 바꾼 쌍둥이 문항 → 둘을 묶어서 외우세요."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch23_22_21___19_29",
    "ch": 23,
    "code": "22-21 = 19-29",
    "group": "속방출 · 변형방출 · 지연형 방출 · 서방출 · 박동성 방출 PPT S21",
    "freq": 2,
    "ppt": "S21",
    "type": "short",
    "stem": "경구용 고형 제제에서 복용 즉시가 아닌 다른 시각에 약물이 방출되는 양상은? ↳  약이 바로 방출되지 않고 일정 시간이 지난 뒤에 방출되는 양상은? (delayed release 객관식)",
    "options": [],
    "answers": [],
    "answerText": "지연형 방출 (delayed release)",
    "choiceNotes": {},
    "exp": [
      "\"다른 시각에 방출\" = 지연형 / \"연장된 시간 동안\" = 서방출 — 이 한 줄 차이가 정답을 가름",
      "복용 즉시가 아니라 다른 시각에 방출 = 지연형 방출, 대표 예 장용성 코팅 (S21)",
      "비교 : 속방출(IR) = 즉시 / 서방출(SR) = 오래 지속 / 박동성 = 정해진 간격마다 일정량 / 변형방출 = 지연형 + 서방출"
    ],
    "conceptNote": [],
    "easy": [
      "장용정은 위에서 안 녹고 장까지 가서 녹는다 — 복용 시각과 방출 시각이 다르니 지연형."
    ],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false,
    "shortAliases": [
      "지연형 방출 (delayed release)",
      "delayed release",
      "지연형 방출"
    ]
  },
  {
    "id": "ch23_14_4___23_23",
    "ch": 23,
    "code": "14-4 = 23-23",
    "group": "BCS · Class II / III 극복 전략 PPT S31–S34 (+ 부록)",
    "freq": 6,
    "ppt": "S31–S34",
    "type": "essay",
    "stem": "경구용 약물 제형 Class Ⅱ의 문제점을 극복할 수 있는 방법을 4가지 이상 적으시오. ↳  BCS class 2에 해당하는 약물개발방안으로 옳은 것을 모두 고르시오.",
    "options": [],
    "answers": [],
    "answerText": "입자 크기 감소, 염 형성, 침전 저해제, 준안정형·용매화물, 고체분산체(무정형화), 가용화, 지질 기반 제형, 공결정",
    "choiceNotes": {},
    "exp": [
      "Class II = 용해도↓, 투과도↑ → 녹기만 하면 흡수되므로 용해도·용출 속도를 높이는 전략을 쓴다.",
      "답안 예시 : ① 입자 크기 감소(미분화·나노결정) ② 염 형성 ③ 준안정형·용매화물 이용 ④ 고체분산체(무정형화) ⑤ 계",
      "면활성제 가용화 ⑥ 지질 기반 제형(SEDDS) ⑦ 공결정 ⑧ 침전 저해제",
      "PPT S31–S34의 난용성 API 해결법(무정형화, 공결정화, 분무건조, 열용융압출, 함침)을 그대로 써도 정답."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [
      "무정형은 결정보다 에너지가 높아 잘 녹지만 다시 결정으로 돌아가려는(재결정) 성질이 있어 안정화가 과제다."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch23_15_____16_7___18_27",
    "ch": 23,
    "code": "15-? = 16-7",
    "group": "BCS · Class II / III 극복 전략 PPT S31–S34 (+ 부록)",
    "freq": 6,
    "ppt": "S31–S34 (+ 부록)",
    "type": "essay",
    "stem": "BCS Class Ⅲ 약제들의 문제점을 극복하기 위하여 할 수 있는 방법을 4가지 이상 적으시오. ↳  BCS class Ⅲ 약물의 투과도를 증가시키는 접근법 4가지 이상 쓰시오.",
    "options": [],
    "answers": [],
    "answerText": "프로드러그, 투과 증진제, 이온쌍 형성, 생체부착성(점막 점착) 제형, 지질 기반 제형, 대체 투여 경로",
    "choiceNotes": {},
    "exp": [
      "Class III = 용해도↑, 투과도↓ → 녹는 건 문제없고 막을 통과시키는 전략을 쓴다.",
      "답안 예시 : ① 프로드러그(지용성 부여) ② 투과 증진제(tight junction 개방) ③ 이온쌍 형성 ④ 생체부착성 제형으로 접",
      "촉 시간↑ ⑤ 지질 기반 제형 ⑥ 대체 투여 경로 개발"
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [
      "세마글루타이드는 경구 생체이용률이 약 1%에 불과해 흡수 촉진제를 함께 쓴다 — Class III형 문제의 실제 사례."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch23_22_19",
    "ch": 23,
    "code": "22-19",
    "group": "BCS · Class II / III 극복 전략 PPT S31–S34 (+ 부록)",
    "freq": 6,
    "ppt": "S31–S34 (+ 부록)",
    "type": "short",
    "stem": "BCS Class 3에 해당하는 약물개발 방안으로 옳은 것은? ✔ 1. 프로드러그 ✔ 2. 투과 증진제 ✔ 3. 대체 투여 경로 개발 4. 침전 저해 5. 공결정",
    "options": [],
    "answers": [],
    "answerText": "1, 2, 3",
    "choiceNotes": {},
    "exp": [
      "4, 5 ✕ 침전 저해(과포화 유지)와 공결정은 용해도를 높이는 Class II 전략",
      "1 ○ 프로드러그 — 지용성을 높여 막 투과↑",
      "2 ○ 투과 증진제 — tight junction을 열어 흡수↑",
      "3 ○ 대체 투여 경로 — 경구 흡수가 낮으면 다른 경로로 우회",
      "→ Class III는 투과도 문제 이므로 투과를 높이거나 우회하는 방안이 정답.",
      "※ 2022 원문에 정답이 없어 위 기준으로 판단했습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false,
    "shortAliases": [
      "1, 2, 3"
    ]
  },
  {
    "id": "ch23_14_8",
    "ch": 23,
    "code": "14-8",
    "group": "제제 균일성 · 정제 경도 · 마손도 · 붕해 · 용출 PPT S35–S39",
    "freq": 4,
    "ppt": "S35–S39",
    "type": "short",
    "stem": "고형 정제의 제형 시험법을 4가지 이상 적으시오.",
    "options": [],
    "answers": [],
    "answerText": "① 제제 균일성(함량·질량) ② 정제 경도 ③ 마손도 ④ 붕해 ⑤ 용출 ⑥ 안정성",
    "choiceNotes": {
      "0": "제제 균일성 — 함량 균일성·질량 균일성 (USP ⟨ 905 ⟩  85~115%)",
      "1": "정제 경도 — 평판 사이에서 부서지는 힘, 엄지손가락 법칙(\"툭\" 부러져 날카로운 면)",
      "2": "마손도 — 12인치 드럼, 100회전, 무게 감소 1% 이하",
      "3": "붕해 — 물에서 깨지는 시간 (정제 → 입자, 캡슐 → 내용물 분산)",
      "4": "용출 — USP 장치 I(바스켓)·II(패들), 37°C",
      "5": "안정성 — 가속·장기 안정성으로 유효기간 결정"
    },
    "exp": [
      "PPT S35–S39 순서대로 쓰면 가장 안전합니다."
    ],
    "conceptNote": [],
    "easy": [
      "경도는 \"얼마나 단단한가\", 마손도는 \"굴려도 안 부서지나\", 붕해는 \"얼마나 빨리 깨지나\", 용출은 \"얼마나 빨리 녹아 나오나\" —",
      "네 시험이 한 줄로 이어진다."
    ],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false,
    "shortAliases": [
      "① 제제 균일성(함량·질량) ② 정제 경도 ③ 마손도 ④ 붕해 ⑤ 용출 ⑥ 안정성",
      "함량",
      "질량",
      "① 제제 균일성 ② 정제 경도 ③ 마손도 ④ 붕해 ⑤ 용출 ⑥ 안정성"
    ]
  },
  {
    "id": "ch23_15_강도",
    "ch": 23,
    "code": "15-강도",
    "group": "제제 균일성 · 정제 경도 · 마손도 · 붕해 · 용출 PPT S35–S39",
    "freq": 4,
    "ppt": "S35–S39",
    "type": "essay",
    "stem": "정제의 강도 실험 4가지를 설명하시오.",
    "options": [],
    "answers": [],
    "answerText": "정제 경도(파쇄강도) 시험, 마손도 시험, 붕해 시험, 용출 시험 (제제 균일성 시험과 함께 PPT \"제형 시험\" 항목)",
    "choiceNotes": {},
    "exp": [
      "엄밀히 \"강도\"를 보는 시험은 경도·마손도이고, 정제가 너무 단단하지 않은지는 붕해·용출로 확인 → 넷을 묶어 서술하면",
      "됩니다.",
      "서술 포인트 : 경도 = 평판 사이 압축 파쇄력 / 마손도 = 12인치 드럼 100회전 후 무게 감소 1% 이내 / 붕해 = 물에서 입자",
      "로 깨지는 시간 / 용출 = 매질로 녹아 나오는 속도(USP I·II, 37°C).",
      "※ 원본에 번호·정답이 없어 PPT의 제형 시험 항목으로 답안을 구성했습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch23_21_25",
    "ch": 23,
    "code": "21-25",
    "group": "제제 균일성 · 정제 경도 · 마손도 · 붕해 · 용출 PPT S35–S39",
    "freq": 4,
    "ppt": "S35–S39",
    "type": "short",
    "stem": "정제가 깨지거나 캡슐이 내용물을 주변에 분산시키는 데 걸리는 시간을 측정하는 시험법 (단답형)",
    "options": [],
    "answers": [],
    "answerText": "붕해시험",
    "choiceNotes": {},
    "exp": [
      "정제가 깨져 입자가 되거나 캡슐이 내용물을 분산시키는 데 걸리는 시간만 재는 시험 = 붕해시험 (S38).",
      "녹는 것(용해)까지 보는 것은 용출시험 — 단답형에서 이 둘을 바꿔 쓰면 오답."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false,
    "shortAliases": [
      "붕해시험"
    ]
  },
  {
    "id": "ch23_25_21",
    "ch": 23,
    "code": "25-21",
    "group": "제제 균일성 · 정제 경도 · 마손도 · 붕해 · 용출 PPT S35–S39",
    "freq": 4,
    "ppt": "S35–S39",
    "type": "short",
    "stem": "드럼통 ~ 잘 견디는지? (마손도에 대한 설명 주고)",
    "options": [],
    "answers": [],
    "answerText": "마손도 (friability)",
    "choiceNotes": {},
    "exp": [
      "핵심 키워드 : 12인치 드럼, 100회전, 무게 변화 %, 약 1%",
      "정제를 12인치 드럼에 넣고 보통 100회전 → 팔 모양 부속이 들어 올렸다 떨어뜨림 → 먼지 제거 후 무게 감소율 측정,",
      "1% 이하면 충분한 강도 = 마손도 (S37).",
      "\"드럼\"·\"회전\"·\"견딘다\"가 나오면 마손도, \"평판 사이 압축\"이 나오면 경도."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false,
    "shortAliases": [
      "마손도 (friability)",
      "friability",
      "마손도"
    ]
  }
];
