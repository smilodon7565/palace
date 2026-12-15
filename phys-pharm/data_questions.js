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
      "1": "✕ α-helix, β-sheet는 2차 구조이다.",
      "2": "✕ 활성을 가지려면 folding(접힌 고유 구조) 상태를 유지해야 한다. unfolding은 변성 상태.",
      "3": "○ 2~4차 구조는 디설피드 결합을 제외하면 약한 수소결합 위주 → 물리화학적 충격에 약함. (S4, S18)",
      "4": "✕ 변성 = 고유 입체구조가 풀리는 것이므로 유지되지 않는다."
    },
    "exp": [],
    "conceptNote": [
      "단백질 구조의 위계 (PPT S4)",
      "• 1차 구조 : 20가지 필수아미노산이 펩타이드 결합으로 연결된 순서(서열). N-말단 → C-말단 순으로 번호를 붙인다.",
      "• 2차 구조 : 골격의 수소결합으로 생기는 국소 구조 — α-helix, β-sheet, turn, random coil",
      "• 3차 구조 : 한 사슬 전체의 입체 접힘. 곁사슬 상호작용 + 디설피드(S–S) 결합으로 고정",
      "• 4차 구조 : 여러 사슬(subunit)의 회합 — homo-oligomer(같은 사슬) / hetero-oligomer(다른 사슬)",
      "• 2~4차 구조는 주로 약한 수소결합(2~7 kcal/mol)으로 유지 → 공유결합(50~150 kcal/mol)보다 훨씬 약해서 열, pH, 이온강도, 산화환원 전위에 민감하다. (PPT S4, S24)",
      "• Protein folding : 수소결합 등으로 2차·3차 구조를 이루는 것. 활성을 가지려면 고유한 folding 상태를 유지해야 한다.",
      "• 단백질 변성(denaturation) : 고유한 입체 구조가 풀리는 것 → 활성 소실. 그래서 바이오 의약품은 생산·취급·유통이 저분자 의약품보다 까다롭다."
    ],
    "easy": [
      "2~4차 구조가 약한 수소결합으로 유지된다 → 그래서 열·pH·이온강도·산화환원 전위에 쉽게 무너진다(변성). 이 한 줄이 이 단원 전체(분석·분해·제제 설계)의 출발점이다.",
      "헷갈림 주의: α-helix·β-sheet는 2차 구조, 디설피드 결합은 3차 구조의 대표적 공유결합.",
      "프리포뮬레이션 = 제형을 만들기 전에 원료의 성질을 미리 파악하는 단계. 바이오는 입체구조가 약해 스케일업 후에도 같은 구조인지 계속 확인해야 한다.",
      "생기는 이질체: 말단 절단, 탈아미드화·산화, 이황화 결합 꼬임, 응집체.",
      "수소결합(2~7 kcal/mol)은 공유결합(50~150)보다 훨씬 약하다 → 그래서 \"온도 올려서 빨리 분해시켜 보는\" 가속 안정성 시험을 그대로 쓰기 어렵다.",
      "응집의 위험 = 활성 소실 + 주사 시 혈관 막힘 + 세포독성·면역원성."
    ],
    "prof": [
      "저분자는 온도가 오르면 반응 속도도 오른다는 가속안정성 시험을 쓰지만, 바이오의약품은 온도·pH·이온강도에 너무 민감해 그대로 적용하기 어렵다."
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
      "0": "✕ 반대로 서술. miRNA가 표적 mRNA가 많고, siRNA는 정확히 상보적인 mRNA만 공략한다.",
      "1": "○ 표적 mRNA에 상보적으로 결합해 발현을 억제하는 단일가닥 RNA = 안티센스 RNA",
      "2": "✕ 친수성(강한 음전하) DNA는 세포막(지질)을 통과하기 어렵다 → 세포 내 전달이 가장 큰 난제",
      "3": "○ Pegaptanib(Macugen®) : VEGF aptamer + PEG",
      "4": "✕ DNA가 음전하이므로 양이온 고분자(PEI 등)와 복합체를 만들어야 전달이 좋아진다."
    },
    "exp": [],
    "conceptNote": [
      "핵산 의약품 4가지 (PPT S12)",
      "• Antisense RNA : 표적 mRNA에 상보적인 단일가닥 RNA → 결합해 단백질 발현을 억제. 허가 예 : fomivirsen(Vitravene®, CMV 망막염), mipomersen(Kynamro®), nusinersen(Spinraza®, SMA). 한계 : 친수성 거대분자라 세포 내 전달이 어렵고 뉴클레이즈에 분해됨.",
      "• Small RNA (RNAi) : 21~23 nt 이중가닥 RNA가 세포에 들어가 단일가닥으로 풀린 뒤 표적 mRNA와 결합. – miRNA : 부분적으로만 상보적 → 표적 mRNA가 많다 – siRNA : 정확히 상보적인 mRNA만 공략 → 표적이 적고 특이적",
      "• DNA(유전자 치료) : 치료 단백질 유전자를 세포에 도입. 바이러스 벡터(레트로바이러스는 독성 문제 → adenovirus, AAV가 후보) 또는 플라스미드(원형 이중나선, 대량 생산 용이, 독성 적음). 플라스미드는 음전하이므로 양이온성 지질·고분자(예: polyethylenimine)와 복합체를 만들어 세포 전달 효율을 높인다.",
      "• Aptamer : 15~60 nt의 DNA/RNA가 표적 단백질·당 등에 선택적 결합. Pegaptanib(Macugen®) = VEGF 앱타머 + PEG 결합, 노인성 황반변성 치료제로 허가."
    ],
    "easy": [
      "안티센스 = 단일가닥 RNA가 mRNA에 붙어 단백질 생성을 막음.",
      "miRNA vs siRNA: miRNA는 대충 맞는 mRNA 여러 개를 공략(표적 多), siRNA는 정확히 상보적인 하나만 공략.",
      "DNA는 친수성·음전하라 세포막을 못 지나감 → 바이러스 벡터(AAV 등)나 양이온성 지질·고분자와 복합체로 전달.",
      "Pegaptanib(Macugen) = VEGF 앱타머 + PEG → 노인성 황반변성. 족보에 그대로 나온 문장."
    ],
    "prof": [],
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
    "stem": "단백질의 분자량 및 특성을 유추하는 분석법에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "모세관 전기영동(CE)은 입자의 전하와 질량(크기) 비율에 의존해 단백질을 분리·분석한다.",
      "크기배제크로마토그래피(SEC)는 단백질의 대략적인 분자량과 다량체 형성 여부를 알 수 있다.",
      "질량분석법(MS)은 단백질의 아미노산 서열과 당질화 위치 등 구조 정보를 파악할 수 있다.",
      "초원심분리법은 침강평형이나 침강계수를 이용해 단백질의 분자량과 다량체 형성 여부를 파악할 수 있다.",
      "SDS-PAGE는 단백질 용액에 레이저 빛을 조사해 산란광 강도의 각도 의존성으로 절대 분자량을 측정한다."
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "answerText": "1), 2), 3), 4)",
    "choiceNotes": {
      "0": "○ 모세관 전기영동(CE)은 전하/질량 비에 따라 이동 속도가 달라짐",
      "1": "○ 크기배제크로마토그래피(SEC)로 대략적 분자량·다량체 형성 여부 확인",
      "2": "○ 질량분석법(MS)으로 아미노산 서열·당질화 위치 등 정밀 분석 가능",
      "3": "○ 초원심분리법(AUC)은 침강평형·침강계수로 분자량 및 다량체 형성 여부를 분석 (S38)",
      "4": "✕ 빛의 산란으로 절대 분자량을 구하는 방법은 광산란법(SLS/MALLS). SDS-PAGE는 SDS로 음전하를 균일 부여해 전기영동으로 크기 분리"
    },
    "exp": [
      "📌 [원문 보완 참고] 실제 2021년 복원본 보기 2)가 'SDS-PAGE : 정확히 기억은 안 나는데 빛(?) 얘기가 있었음'으로 불완전하게 남아 있어, 광산란법과 혼동시키는 실전 함정 선지로 재구성했습니다."
    ],
    "conceptNote": [
      "• SDS-PAGE : 음이온 계면활성제 SDS가 단백질에 균등하게 결합(변성 + 음전하 부여) → 크기(분자량)에 따라 겔에서분리, 표준 분자량 마커와 비교. 다량체 형성 여부도 확인. (S19, S26)",
      "• 모세관 전기영동(CE) : 겔 대신 내경 수십 μm 실리카 모세관, 시료 10 nL 정도. 전하 대 크기(질량) 비에 따라 이동 속도가 달라져 분리. 분석시간이 짧고 시료량이 적다.",
      "• 크기배제 크로마토그래피(SEC) : 큰 분자가 먼저, 작은 분자가 늦게 용출 → 대략적 분자량, 응집체·다량체 분석에 가장 흔히 사용 (S27)",
      "• 분석용 초원심분리 : 침강속도(침강계수 s, M = RTs / [D(1 − v̄ρ)]) 또는 침강평형으로 분자량 및 다량체 형성 확인(S38)",
      "• 광산란 : 산란광 세기 → 분자량·크기 (빛을 이용하는 방법은 광산란!)",
      "• 질량분석(MS) : 가장 정확한 분자량. 아미노산 서열, 당질화 위치, 당 구조까지 파악 (S19–21)"
    ],
    "easy": [
      "품질관리 2대 인자 = 순도와 동일성. 동일성의 첫 근거 = 분자량.",
      "대략적 분자량: SDS-PAGE, 모세관 전기영동, SEC, 초원심분리, 광산란 / 정확한 분자량: 질량분석(MS).",
      "CHO 세포에서 만든 EPO의 당사슬이 달라 항체가 생긴 예 → 바이오는 면역원성 확인이 필수."
    ],
    "prof": [
      "품질관리에서 가장 중요한 인자는 순도와 동일성이고, 동일성의 첫 근거는 분자량 — 전기영동·모세관전기영동·SEC로 대략 본다."
    ],
    "source": "미복원 원문→심화 객관식",
    "verified": "원본 개념·답안 기반 심화 선지",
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
      "CD",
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
      "3": "✕ MS는 분자량·1차 구조(서열)·당질화 위치 분석법 (S19–21)",
      "4": "✕ 초원심분리는 분자량·다량체 형성 확인법 (S38)"
    },
    "exp": [],
    "conceptNote": [
      "• 직접 관찰법 : 개개 원자의 3차원 위치를 직접 관찰 – X-선 결정구조법 : 1~3 Å 해상도. 결정을 얻지 못하면 측정 불가, 유연한 루프는 결정화 어렵고 세포 내 모습이 아님 – NMR : 용액 상태 구조 분석. 50 kDa 이상이면 기술적으로 어려움",
      "• 대조·비교 분광법 : 고유의 고차구조가 유지되는지 기준 시료와 대조 – 원편광 이색성(CD) : 2차구조에 민감 / FT-IR : 수소결합 지문(아미드 I 밴드) / 형광, 라만, 광산란도 활용"
    ],
    "easy": [
      "X선 = 결정 필요 / NMR = 50 kDa 넘으면 어려움 → 둘 다 시간이 많이 들어 일상 분석엔 부적합.",
      "그래서 실제로는 기준 시료와 비교하는 CD(2차 구조)·FT-IR·형광 같은 분광법을 많이 쓴다."
    ],
    "prof": [
      "X선·NMR은 시간과 노력이 들어 일상적 분석이 어렵고, 2차 구조는 주로 CD로, 3차 구조는 CD·형광으로, FT-IR은수소결합 지문으로 본다."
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
      "0": "○ 나선형의 성질로 인하여 핵산 물질은 강한 CD 스펙트럼을 나타냄 (S34)",
      "1": "✕ 핵산의 CD는 200~300 nm에서 나타난다.",
      "2": "○ α-helix 208/222/192 nm, β-sheet 215~218/195 nm → 190~220 nm 영역",
      "3": "○ 근자외선(250~300 nm) → 3차 구조 정보 (S33)",
      "4": "○ 2차 구조 형태에 따라 다른 성질의 CD 스펙트럼이 나타나므로 2차 구조 측정에 사용"
    },
    "exp": [],
    "conceptNote": [
      "• 원리 : 좌·우 원편광의 흡수 차이 → 타원율(ellipticity, θ) 측정. 발색단이 비대칭(키랄) 환경에 있을 때 신호.",
      "• 원자외선(190~230 nm) → 2차 구조 – α-helix : 208, 222 nm 음(−) 피크 + 192 nm 양(+) 피크 – β-sheet : 215~218 nm (−), 195 nm (+) / random coil : 195~200 nm (−)",
      "• 근자외선(250~300 nm) → 3차 구조 : 방향족 곁사슬, 이황화결합이 발색단 → 3차구조 지문",
      "• 핵산 : 나선형 구조 때문에 강한 CD. 200~300 nm에서 염기 흡수로 나타나며 A·B·Z형 DNA를 구별. (A-DNA 270 nm 최대 / Z-DNA는 B의 거울상)",
      "• 열 용융곡선(온도에 따른 CD 변화) → Tm(열 안정성) 평가"
    ],
    "easy": [
      "CD 파장 정리: 2차 구조 = 원자외선 190~220 nm(α-helix 208·222 nm 음의 피크), 3차 구조 = 근자외선 250~300 nm(방향족·이황화), 핵산 = 200~300 nm."
    ],
    "prof": [
      "2차 구조는 CD가 편리하고, CD로 250~300 nm에서 3차 구조도 어느 정도 볼 수 있다."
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
      "0": "○ 경쟁 단백질(알부민)이 먼저 표면에 흡착해 약물 단백질의 흡착을 막음 (S52)",
      "1": "○ 세게 흔들면 거품(공기/물 계면) 발생 → 변성. 그래서 단백질 주사제는 바이알을 굴리듯 돌려 섞는다.",
      "2": "○ 과도한 교반 → 계면 변성 → 고차구조 변화 → 치료 활성 감소",
      "3": "○ 멸균여과 시 단백질 저결합성 막(예: PES, PVDF)의 0.2~0.22 μm 필터를 사용해 흡착 손실을 줄인다.",
      "4": "✕ 미량 금속을 결합(킬레이트)하는 것은 킬레이트제(EDTA 등)의 역할이다. 보존제는 미생물 증식을 막는 첨가제."
    },
    "exp": [
      "※ 2024 기말 원문에는 정답이 기재되어 있지 않아 강의자료와 일반 제제학 지식을 근거로 풀었습니다. 2), 4)의 구체적 조작(바이알돌리기, 필터 공경)은 강의자료에 직접 나오지 않는 내용입니다."
    ],
    "conceptNote": [
      "• 표면 흡착 : 저농도(<10 μg/mL)에서는 상당량이 플라스틱·유리 용기 표면에 흡착된다. (S43)",
      "• 계면 흡착 해결 3가지 (S52) : ① 표면 성질을 바꿈(다른 재질, 외피 추가) ② 경쟁 단백질(혈청 알부민, 카세인, 젤라틴) 첨가 ③ 계면활성제 첨가",
      "• 교반·동결 : 공기/물 계면에서 단백질이 펼쳐지며 변성 → 응집 (S43). 고차구조(2~4차)는 약한 결합이라 쉽게 깨지고활성이 소실된다.",
      "• 산화 : Met, His, Trp 산화는 활성 산소종에 의해 일어나며 금속이 촉매 (S48) → 금속 이온은 보존제가 아니라 킬레이트제(EDTA 등)로 결합시켜 제거한다."
    ],
    "easy": [
      "저농도 단백질은 용기 벽에 붙어 없어진다(흡착). 흔들거나 얼리면 공기/물 계면에서 변성된다.",
      "용해도는 pI에서 최저(순전하 0이라 서로 뭉침). 염이 아주 많으면 물을 뺏겨 침전(염석).",
      "산화되기 쉬운 아미노산: Met(→ sulfoxide), His, Trp, Tyr. 금속이 촉매 역할 → 환원제(글루타티온, DTT)로 막고, 첨가제에 남은 H₂O₂도 주의.",
      "계면 흡착 해결 3가지 = 표면 바꾸기 / 경쟁 단백질(알부민 등) / 계면활성제.",
      "동결건조 = 얼리기 → 1차 건조(얼음을 승화) → 2차 건조(남은 물 제거, 수분 1~4%). 가장 많이 쓰는 건조법."
    ],
    "prof": [],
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
    "type": "multi",
    "stem": "제약용 고분자(Polymers for Pharmaceutical Applications)의 약제학적 기능으로 옳은 것을 모두 고르시오.",
    "options": [
      "정제의 맛 차폐 및 필름 코팅 형성",
      "유효성분과 공유결합하여 새로운 약리 수용체 친화력을 직접 창출",
      "매트릭스·막 시스템을 이용한 약물 방출 제어",
      "액제·현탁제의 점도 및 유동성 조절",
      "빛·산소·위산 등으로부터 유효성분 보호 및 안정화"
    ],
    "answers": [
      0,
      2,
      3,
      4
    ],
    "answerText": "taste masking(맛 차폐), film forming/coating(필름 형성·코팅), controlled release(방출 제어), rheology modifier(점도·유동성 조절), drug protection/stabilization(약물 보호·안정화), tablet binder(결합제), targeted delivery(표적 수송), bioavailability 향상 중 5가지",
    "choiceNotes": {
      "0": "○ 고분자는 맛 차폐·필름 코팅에 핵심적으로 쓰임 (PPT S2, S27)",
      "1": "✕ 제약용 고분자는 불활성 첨가제이며, 약리 활성을 직접 생성하지 않음",
      "2": "○ 서방성·장용성 등 방출 제어의 핵심 소재 (S2, S35)",
      "3": "○ 현탁제·겔·점안제 등에서 점도·유동성 조절 (S23, S27)",
      "4": "○ 분해 환경으로부터 약물 보호·안정화 (S2, S27)"
    },
    "exp": [
      "PPT S2 \"제약에서의 기능\"과 S27 \"요구 특성\"에서 그대로 고르면 된다: 코팅(film forming), 결합(binder), 맛 차폐(taste masking), 보호·안정화(protection), 약물운반체, 방출제어(controlled release), 표적수송, 점도 조절(rheology modifier).",
      "영어로 묻는 문제라 21-11 보기 표현(taste masking, film forming, control release of drug, rheology modifier, drug protection) 5개를 그대로 외워 두면 가장 안전하다."
    ],
    "conceptNote": [],
    "easy": [
      "고분자를 배우는 이유 = 첨가제의 상당수가 고분자이기 때문. 제약용 고분자가 일반 고분자와 다른 핵심 조건은 생체적합성, 단백질 서방형에는 생분해성이 필요하다.",
      "운점(cloud point): MC·HPMC 용액을 데우면 소수성 부분끼리 뭉쳐 뿌옇게 되는 온도. 운점은 methyl 치환도, 점도는 분자량에 주로 좌우된다."
    ],
    "prof": [
      "고분자를 배우는 이유는 첨가제 때문 — 첨가제의 상당수가 고분자라서 각 고분자의 성질을 알아야 첨가제를 이해하고 최적의 완제의약품을 설계할 수 있다."
    ],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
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
      "film forming",
      "control release of drug",
      "rheology modifier",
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
      "1": "○ film forming — 정제 필름 코팅제의 기본 요구 특성 (S27)",
      "2": "○ control release of drug — 매트릭스·막 시스템으로 방출 속도 조절 (S2, S35)",
      "3": "○ rheology modifier — 액제의 점도·유동성 조절, 현탁제 안정화 (S23, S27)",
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
    "group": "부가중합 vs 축합중합 · Copolymer(random/교대/block/graft) · Polymer blend · IPN",
    "freq": 3,
    "ppt": "S4–10",
    "type": "multi",
    "stem": "고분자의 단량체 배열(공중합체) 및 고분자 블렌드에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "두 종류 단량체가 규칙 없이 배열된 구조는 랜덤 공중합체(random copolymer)이다.",
      "같은 단량체끼리 긴 덩어리로 연결된 블록 공중합체(block copolymer)는 물리적 혼합물인 블렌드(blend)와 동일하다.",
      "주사슬 A에 다른 단량체 B 사슬이 곁가지로 결합한 구조는 그라프트 공중합체(graft copolymer)이다.",
      "두 단량체가 규칙적으로 번갈아 배열된 구조는 교대 공중합체(alternate copolymer)이다.",
      "단일상 공중합체는 Tg를 1개 보이지만, 비혼화성(상분리된) 고분자 블렌드는 각 성분에 해당하는 Tg를 2개 보인다."
    ],
    "answers": [
      0,
      2,
      3,
      4
    ],
    "answerText": "위에서부터 Homopolymer – Random copolymer – Alternate copolymer – Block copolymer – Graft copolymer",
    "choiceNotes": {
      "0": "○ AABABB 형태 = 랜덤 공중합체(random copolymer) (S9)",
      "1": "✕ 블록 공중합체는 공유결합으로 이어진 단일 분자이며, 물리적 혼합인 blend와 다름",
      "2": "○ 주사슬에 다른 사슬이 가지로 붙으면 graft copolymer (S9)",
      "3": "○ ABABAB 형태 = 교대 공중합체(alternate copolymer) (S9)",
      "4": "○ 단일상 공중합체 Tg 1개 vs 비혼화성 polymer blend Tg 2개 (S10)"
    },
    "exp": [
      "그림 순서대로: 한 종류 단량체만 = Homopolymer / 두 단량체가 무작위 = Random / 번갈아 = Alternate(교대) / 같은 것끼리 덩어리 = Block / 주사슬에 다른 사슬이 가지로 = Graft (S9).",
      "함께 나온 문구: copolymer = Tg 1개, polymer blend = Tg 2개(물리적 혼합) (S10).",
      "※ 2017 원문에 질문 문장이 남아 있지 않아 첨부 그림 기준으로 정리했습니다. PPT S4–10"
    ],
    "conceptNote": [],
    "easy": [
      "부가중합 = 라디칼이 이중결합을 열면서 줄줄이 붙는 연쇄반응: 개시(라디칼 생성) → 성장(사슬이 계속 자람) → 종결. 아크릴산·아크릴아마이드처럼 이중결합이 있는 단량체가 필요.",
      "축합중합 = 서로 다른 관능기끼리 반응하며 물 같은 부산물을 내놓는 단계반응(예: 아민 + 카르복실산 → 아마이드). 라디칼이 관여하지 않는다 → \"축합중합: 개시·성장\"은 틀린 보기.",
      "한 줄 비교: 부가 = 연쇄·빠름·처음부터 큰 사슬·부산물 X / 축합 = 단계·느림·작은 것부터 커짐·부산물 O.",
      "분산중합에서 계면활성제는 연속상(바깥 상)에 녹아야 한다 → 물이 연속상이면 친수성, 기름이 연속상이면 친유성계면활성제.",
      "block = 같은 단량체끼리 덩어리로(Pluronic = EO–PO–EO 트리블록), graft = 뼈대에 다른 사슬이 가지처럼 붙음, 단량체 3종이면 terpolymer.",
      "구별법: DSC에서 Tg가 2개 → 블렌드(그냥 섞음), 1개 → 공중합체(화학적으로 연결)."
    ],
    "prof": [
      "세 단량체면 copolymer가 아니라 terpolymer; Pluronic은 EO·PO 블록 3개짜리 트리블록 공중합체.",
      "블렌드는 물리적 혼합이라 Tg 2개, 공중합체는 Tg 1개 — 비교 포인트."
    ],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch17_21_13",
    "ch": 17,
    "code": "21-13",
    "group": "부가중합 vs 축합중합 · Copolymer(random/교대/block/graft) · Polymer blend · IPN",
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
      "4": "✕ 개시(initiation)–성장(propagation)은 부가중합(라디칼 연쇄중합) 단계. 축합중합은 단계 반응이고 라디칼이관여하지 않음 (S4–6)"
    },
    "exp": [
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
    "group": "부가중합 vs 축합중합 · Copolymer(random/교대/block/graft) · Polymer blend · IPN",
    "freq": 3,
    "ppt": "S4–10",
    "type": "multi",
    "stem": "공중합체(copolymer)와 고분자 블렌드(polymer blend)에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "용융 상태나 용액 상태에서 두 종류의 서로 다른 고분자를 물리적으로 혼합한 것은 공중합체가 아니라 고분자 블렌드(polymer blend)이다.",
      "공중합체는 항상 두 개의 뚜렷한 Tg를 가지며, 두 고분자의 물리적 혼합으로만 제조된다.",
      "공중합체는 두 종류 이상의 단량체가 하나의 고분자 사슬 안에 공유결합으로 연결된 물질이다.",
      "단일상 공중합체는 일반적으로 하나의 Tg를 보이는 반면, 비혼화성 고분자 블렌드는 두 개의 Tg를 보인다.",
      "블록 공중합체(block copolymer)와 그라프트 공중합체(graft copolymer)는 모두 공중합체의 하위 유형이다."
    ],
    "answers": [
      0,
      2,
      3,
      4
    ],
    "answerText": "2), 3), 4) (복원본 기준)",
    "choiceNotes": {
      "0": "○ 용융·용액 상태에서 두 고분자를 물리적으로 섞는 것 = polymer blend (S10)",
      "1": "✕ 두 개의 Tg와 물리적 혼합은 비혼화성 polymer blend의 특징",
      "2": "○ Copolymer = 두 종류 이상 단량체가 공유결합으로 중합된 단일 사슬 (S9)",
      "3": "○ 단일상 공중합체 → 1개 Tg, 비혼화성 polymer blend → 2개 Tg (S10)",
      "4": "○ Random, alternate, block, graft 모두 공중합체의 배열 유형 (S9)"
    },
    "exp": [
      "※ 원본 보기 복원이 불완전합니다. 실제 문항이 \"polymer blend에 대한 설명\"이었다면 정답은 1), 5)입니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch17_19_25",
    "ch": 17,
    "code": "19-25 = 21-15",
    "group": "Poloxamer (Pluronic®)",
    "freq": 2,
    "ppt": "S9",
    "type": "single",
    "stem": "비이온성 삼원블록 공중합체(PEO–PPO–PEO)로, 저온에서는 액체였다가 체온 부근에서 가역적 열감응성 겔을 형성하는 고분자는?",
    "options": [
      "Poloxamer (Pluronic®)",
      "Poly(lactic-co-glycolic acid) (PLGA)",
      "Carbomer (Carbopol®)",
      "Povidone (PVP)",
      "Hypromellose (HPMC)"
    ],
    "answers": [
      0
    ],
    "answerText": "Poloxamer (Pluronic®)",
    "choiceNotes": {
      "0": "○ Poloxamer(Pluronic®) = 친수성 PEO–소수성 PPO–친수성 PEO 비이온성 삼원블록 공중합체",
      "1": "✕ PLGA는 생분해성 폴리에스터 공중합체",
      "2": "✕ Carbomer는 가교 폴리아크릴산(음이온성) 점증제",
      "3": "✕ PVP는 비이온성 수용성 단일중합체(결합제)",
      "4": "✕ HPMC는 셀룰로스 에터 유도체로 삼원블록 공중합체가 아님"
    },
    "exp": [
      "제시문 키워드: nonionic triblock copolymer, 가운데 소수성 polyoxypropylene(PPO) 1개 + 양옆 친수성 polyoxyethylene(PEO) 2개 = PEO–PPO–PEO → Poloxamer(상품명 Pluronic®) (S9).",
      "양친매성이라 계면활성제로 난용성 약물 용해도↑, 찬물에 녹고 온도가 오르면 겔이 되는 온도감응성 물리적 겔(S25) 로도 출제된다."
    ],
    "conceptNote": [],
    "easy": [
      "block = 같은 단량체끼리 덩어리로(Pluronic = EO–PO–EO 트리블록), graft = 뼈대에 다른 사슬이 가지처럼 붙음, 단량체 3종이면 terpolymer."
    ],
    "prof": [
      "세 단량체면 copolymer가 아니라 terpolymer; Pluronic은 EO·PO 블록 3개짜리 트리블록 공중합체."
    ],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch17_18_21",
    "ch": 17,
    "code": "18-21",
    "group": "결정성 vs 무정형 고분자 · Tm(1차 전이) · Tg(2차 전이)",
    "freq": 1,
    "ppt": "S14–15",
    "type": "multi",
    "stem": "결정형 고분자와 무정형 고분자의 온도 증가 시 열전이 거동을 비교한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "일반적으로 동일 고분자에서 Tg는 항상 Tm보다 높다.",
      "결정형 고분자는 녹는점(Tm)에서 결정이 용융되며 비부피(V)가 급격히 불연속적으로 증가한다(1차 열전이).",
      "무정형 고분자는 Tg보다 낮은 온도에서는 고무상(rubbery), 높은 온도에서는 유리상(glassy)으로 존재한다.",
      "반결정형(semicrystalline) 고분자는 결정 영역의 Tm과 무정형 영역의 Tg를 모두 나타낼 수 있다.",
      "무정형 고분자는 뚜렷한 Tm이 없고 유리전이온도(Tg)에서 비부피-온도 곡선의 기울기만 변한다(2차 열전이)."
    ],
    "answers": [
      1,
      3,
      4
    ],
    "answerText": "결정형 : 녹는점(Tm)에서 결정이 용융되며 부피가 급격히 증가(1차 열전이) / 무정형 : 뚜렷한 융점 없이 유리 전이온도(Tg) 부근의 넓은 온도 범위에서 부피가 점진적으로 변하며 유리상 → 고무상으로 연화(2차 열전이)",
    "choiceNotes": {
      "0": "✕ 항상 Tg < Tm (보통 Tg ≈ 0.5~0.8 Tm [K])",
      "1": "○ 결정 용융(Tm)은 부피·엔탈피가 불연속 변하는 1차 열전이",
      "2": "✕ 반대: Tg 이하 = 단단한 유리상(glassy), Tg 이상 = 유연한 고무상(rubbery)",
      "3": "○ 반결정형 고분자는 Tg와 Tm을 모두 가짐",
      "4": "○ 유리전이(Tg)는 기울기(열팽창계수·열용량)만 변하는 2차 열전이"
    },
    "exp": [
      "결정형: 사슬이 규칙적으로 배열되어 있다가 녹는점(Tm)에서 한꺼번에 녹음 → 부피가 급격히 증가 = 1차 열전이, DSC에서 흡열 피크 (S14–15).",
      "무정형: 불규칙한 유리 구조라 날카로운 녹는점이 없고, Tg 부근 넓은 온도 범위에서 유리상 → 고무상으로 서서히 연화 = 2차 열전이, DSC에서 기준선 이동 (S14–15).",
      "서술 답안 키워드: Tm / Tg, 1차 / 2차 열전이, sharp melting point vs 넓은 범위, 부피 급증 vs 점진적 변화."
    ],
    "conceptNote": [],
    "easy": [
      "결정성↑ → 단단하고 불투명, 물질이 잘 안 통과(차단성↑, 포장재) / 약물을 내보내야 하는 제형엔 무정형이 유리.",
      "이방성 = 방향에 따라 성질이 다름(화장지가 한 방향으로만 잘 찢어지는 것).",
      "Tm(1차 전이) = 결정이 녹는 날카로운 온도 → DSC에서 흡열 피크. Tg(2차 전이) = 무정형이 유리 → 고무로 서서히 말랑해지는 온도 → DSC에서 기준선이 계단처럼 이동.",
      "씹는 제형(금연 껌)은 입안 37 °C에서 말랑해야 하니 Tg ≈ 37 °C 고분자를 쓴다."
    ],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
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
      "0": "✕ 짧은 사슬 → 말단 자유부피가 커서 잘 움직임 → Tg↓ (S16)",
      "1": "○ bulky·polar 측쇄 → 입체 방해·극성으로 움직임 제한 → Tg↑ (S16)",
      "2": "○ 선형(linear) 사슬 → Tg↑ (영문 슬라이드 기준) (S17)",
      "3": "✕ 가교되지 않은 사슬 → 가교된 것보다 Tg↓ (S17)",
      "4": "○ 가공 속도가 빠르면 사슬이 따라가지 못해 Tg가 높게 측정 (S17)"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [
      "원리는 하나: 사슬이 움직이기 어려울수록 Tg↑. 짧은 사슬은 말단의 빈 공간(자유부피)이 많아 잘 움직여 Tg↓ /크고 극성인 곁가지는 걸림돌이라 Tg↑ / 페닐 같은 딱딱한 골격도 Tg↑.",
      "분지는 Tg에 뚜렷한 영향 없음(빈 공간이 줄어드는 효과와 움직임이 늘어나는 효과가 상쇄). 가교는 Tg↑. 가열 속도가 빠르면 사슬이 못 따라가 Tg가 높게 측정된다. 가소제는 사슬 사이를 벌려 Tg↓."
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
      "flexible polymer chain",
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
      "3": "✕ 유연한 사슬 → 잘 움직임 → Tg↓ (S16)",
      "4": "✕ 가소제 → 사슬 사이를 벌려 운동성↑ → Tg↓ (S17)"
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
    "type": "multi",
    "stem": "고분자의 유리전이온도(Tg)를 높이는 요인으로 옳은 것을 모두 고르시오.",
    "options": [
      "주사슬에 유연한 에터 결합(–O–)이나 긴 지방족 곁가지 도입",
      "부피가 크고 단단한(bulky) 측쇄기 또는 극성·이온성 작용기 도입",
      "고분자 사슬의 분자량(사슬 길이) 증가",
      "저분자 가소제(plasticizer) 첨가",
      "사슬 간 가교결합(cross-linking) 밀도 증가"
    ],
    "answers": [
      1,
      2,
      4
    ],
    "answerText": "Tg가 높아지는 조건 : 사슬 길이↑, 측쇄기 부피↑·극성(이온형), 유연성↓, 선형(곁가지↓), 교차결합↑, 가 공 속도↑, 가소제 X",
    "choiceNotes": {
      "0": "✕ 유연한 결합·긴 지방족 곁가지는 내부 가소화 효과로 Tg를 낮춤",
      "1": "○ bulky/극성 측쇄기 → 사슬 회전 장벽·분자간 인력↑ → Tg↑",
      "2": "○ 사슬 길이↑ → 말단 자유부피↓ → Tg↑",
      "3": "✕ 가소제는 사슬 사이 자유부피를 늘려 Tg를 낮춤",
      "4": "○ 가교결합↑ → 사슬 운동 제한 → Tg↑"
    },
    "exp": [
      "보기 복원은 안 됐지만 판단 원리는 하나: 사슬이 움직이기 어려울수록 Tg↑ (S16–17).",
      "Tg↑: 사슬 길이↑, 측쇄 부피↑·극성/이온형, 유연성↓(경직 골격), 가교↑, 가공 속도↑ / Tg↓: 짧은 사슬, 유연한사슬, 가소제."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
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
    "stem": "유리전이 온도에 대한 설명 중 옳은 것 모두 고르시오.",
    "options": [
      "Tg vs polymer chain length : short polymer chain length → lower Tg value",
      "Tg vs polymer chain side group : bulky or polar side group → higher Tg value",
      "Tg vs polymer chain flexibility : flexible polymer chain → lower Tg value",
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
      "0": "모두 슬라이드(S16–17)의 문장 그대로라 옳은 서술: 짧은 사슬 Tg↓ / bulky·polar 측쇄 Tg↑ / 유연 Tg↓ /선형 Tg↑ / 비가교 Tg↓ / 빠른 가공 Tg↑ / 가소제 Tg↓.",
      "1": "모두 슬라이드(S16–17)의 문장 그대로라 옳은 서술: 짧은 사슬 Tg↓ / bulky·polar 측쇄 Tg↑ / 유연 Tg↓ /선형 Tg↑ / 비가교 Tg↓ / 빠른 가공 Tg↑ / 가소제 Tg↓.",
      "2": "모두 슬라이드(S16–17)의 문장 그대로라 옳은 서술: 짧은 사슬 Tg↓ / bulky·polar 측쇄 Tg↑ / 유연 Tg↓ /선형 Tg↑ / 비가교 Tg↓ / 빠른 가공 Tg↑ / 가소제 Tg↓.",
      "3": "모두 슬라이드(S16–17)의 문장 그대로라 옳은 서술: 짧은 사슬 Tg↓ / bulky·polar 측쇄 Tg↑ / 유연 Tg↓ /선형 Tg↑ / 비가교 Tg↓ / 빠른 가공 Tg↑ / 가소제 Tg↓.",
      "4": "모두 슬라이드(S16–17)의 문장 그대로라 옳은 서술: 짧은 사슬 Tg↓ / bulky·polar 측쇄 Tg↑ / 유연 Tg↓ /선형 Tg↑ / 비가교 Tg↓ / 빠른 가공 Tg↑ / 가소제 Tg↓.",
      "5": "모두 슬라이드(S16–17)의 문장 그대로라 옳은 서술: 짧은 사슬 Tg↓ / bulky·polar 측쇄 Tg↑ / 유연 Tg↓ /선형 Tg↑ / 비가교 Tg↓ / 빠른 가공 Tg↑ / 가소제 Tg↓.",
      "6": "모두 슬라이드(S16–17)의 문장 그대로라 옳은 서술: 짧은 사슬 Tg↓ / bulky·polar 측쇄 Tg↑ / 유연 Tg↓ /선형 Tg↑ / 비가교 Tg↓ / 빠른 가공 Tg↑ / 가소제 Tg↓."
    },
    "exp": [
      "시험에서는 이 중 lower ↔ higher를 바꿔 틀린 보기로 만들 가능성이 크므로, 각 인자의 방향을 \"움직이기 쉬우면 Tg↓\"로 판단.",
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
      "flexible polymer chain",
      "high process rate",
      "plasticized polymer"
    ],
    "answers": [
      2,
      4
    ],
    "answerText": "3), 5)",
    "choiceNotes": {
      "0": "✕ bulky 측쇄 → 움직임 제한 → Tg↑ (S16)",
      "1": "✕ 영문 슬라이드 기준 linear가 branch보다 Tg↑ (한글 PPT S17은 \"분지는 명확한 영향 없음\")",
      "2": "○ 유연한 사슬 → 엔트로피↑·운동성↑ → Tg↓ (S16)",
      "3": "✕ 빠른 가공 속도 → Tg↑로 측정 (S17)",
      "4": "○ 가소제 → Tg↓ (S17)"
    },
    "exp": [
      "📌 [판본 비교 참고] 영문 슬라이드(S16–17) 기준 linear > branched(Tg↑)가 기출 정답 기준이며, 한글 요약 슬라이드에는 '분지는 명확한 영향 없음'으로 기재되어 있습니다. 구조별 Tg 순서는 분지형 < 선형 < 가교형으로 정리하면 정확합니다."
    ],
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
    "type": "single",
    "stem": "다분산(polydisperse) 고분자의 평균 분자량을 표현하는 대표적인 두 기준(Mn, Mw)과 다분산지수(PDI)에 대한 설명으로 옳은 것은?",
    "options": [
      "수평균 분자량(Mn)과 중량평균 분자량(Mw)이 있으며, 사슬 크기가 서로 다르면 항상 Mn > Mw (PDI < 1)이다.",
      "수평균 분자량(Mn)과 중량평균 분자량(Mw)이 있으며, 사슬 크기가 서로 다르면 항상 Mw > Mn (PDI = Mw/Mn > 1)이다.",
      "수평균 분자량은 무거운 사슬에 더 큰 가중치를 부여하므로 항상 점도평균 분자량(Mv)보다 크다.",
      "Mn은 광산란법으로, Mw는 삼투압법으로만 측정할 수 있다.",
      "단분산(monodisperse) 고분자에서는 Mw가 Mn의 정확히 2배가 된다."
    ],
    "answers": [
      1
    ],
    "answerText": "number(수평균 분자량 Mn), weight(중량평균 분자량 Mw)",
    "choiceNotes": {
      "0": "✕ 부등호 반대: 항상 Mw ≥ Mn",
      "1": "○ 다분산 고분자에서는 Mw > Mn이며 PDI = Mw/Mn > 1 (단분산일 때만 Mn = Mw, PDI = 1)",
      "2": "✕ 무거운 사슬 가중치가 큰 것은 Mw이며, 보통 Mn < Mv ≤ Mw",
      "3": "✕ 반대: 삼투압(총괄성) → Mn, 광산란 → Mw",
      "4": "✕ 단분산(모든 사슬 크기 동일)에서는 Mn = Mw, PDI = 1"
    },
    "exp": [
      "분자량 분포가 있어 평균으로 표현: 수평균 Mn(사슬 개수 기준, number) / 중량평균 Mw(무거운 사슬에 가중, weight) (S18).",
      "Mw ≥ Mn이고, 둘의 비 PD = Mw/Mn이 1에 가까울수록 크기가 고르다."
    ],
    "conceptNote": [],
    "easy": [
      "Mn = 사슬 개수로 나눈 평균, Mw = 무거운 사슬에 가중치를 둔 평균이라 항상 Mw ≥ Mn. PD = Mw/Mn, 1에 가까울수록 크기가 고르다(단분산).",
      "두 배치의 Mn이 똑같이 25,000이어도 PD가 1.2 vs 2.8로 다르면 성질이 다르다 → Mn만 보고 바꿔 쓰면 안 되고 Mw·PD도 확인."
    ],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch17_19_21",
    "ch": 17,
    "code": "19-21",
    "group": "수평균 Mn · 중량평균 Mw · 다분산도 PD",
    "freq": 3,
    "ppt": "S18–19",
    "type": "multi",
    "stem": "고분자의 몰질량(분자량) 표현 방식과 크기 분포에 따른 관계로 옳은 것을 모두 고르시오.",
    "options": [
      "사슬 크기가 서로 다른 다분산 고분자에서는 일반적으로 Mn < Mv ≤ Mw가 성립한다.",
      "모든 고분자 사슬의 크기가 완전히 동일하면 Mn = Mw = Mv이다.",
      "Mw는 각 사슬의 질량 분율을 가중치로 쓰므로 저분자량 사슬의 영향을 가장 크게 받는다.",
      "삼투압법 같은 총괄성 측정은 분자 수에 비례하므로 Mw를 직접 제공한다.",
      "대표적인 평균 분자량 표현에는 수평균(Mn), 중량평균(Mw), 점도평균(Mv)이 있다."
    ],
    "answers": [
      0,
      1,
      4
    ],
    "answerText": "(1) Mn(number), Mw(weight), viscosity (점도평균) (2) 크기가 같으면 Mn ≈ Mw, 크기가 다르면 Mn ≠ Mw (Mw > Mn, 다분산도가 1에서 멀어짐)",
    "choiceNotes": {
      "0": "○ 다분산계에서는 Mn < Mv ≤ Mw 관계가 성립",
      "1": "○ 단분산계(사슬 크기 동일)에서는 모든 평균값이 같음",
      "2": "✕ Mw는 고분자량(무거운) 사슬의 영향을 더 크게 받음",
      "3": "✕ 삼투압은 입자 수(몰수)에 비례하므로 Mn을 제공",
      "4": "○ Mn(수평균), Mw(중량평균), Mv(점도평균)가 대표 3가지"
    },
    "exp": [
      "(1) number(Mn), weight(Mw), viscosity(Mv) 세 가지 (S18; 점도평균은 Mark-Houwink 식과 연결, 21장 S24).",
      "(2) 사슬 크기가 모두 같으면 Mn = Mw(PD = 1, 단분산). 크기가 다르면 무거운 사슬이 Mw를 끌어올려 Mw > Mn, PD가 1에서 멀어진다 (S18–19 Batch 1 PD 1.2 vs Batch 2 PD 2.8)."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch17_21_12",
    "ch": 17,
    "code": "21-12",
    "group": "수평균 Mn · 중량평균 Mw · 다분산도 PD",
    "freq": 3,
    "ppt": "S18–19",
    "type": "single",
    "stem": "고분자 분자량 측정 기준 3가지(Mn, Mw, Mv)와 각각의 대표 측정법이 바르게 짝지어진 것은?",
    "options": [
      "Mn — 삼투압법 / Mw — 광산란법 / Mv — 고유점도법",
      "Mn — 고유점도법 / Mw — 삼투압법 / Mv — 광산란법",
      "Mn — 광산란법 / Mw — 고유점도법 / Mv — 삼투압법",
      "Mn — 광산란법 / Mw — 삼투압법 / Mv — 고유점도법",
      "Mn — 삼투압법 / Mw — 고유점도법 / Mv — 광산란법"
    ],
    "answers": [
      0
    ],
    "answerText": "수평균 분자량(Mn), 중량평균 분자량(Mw), 점도평균 분자량(Mv)",
    "choiceNotes": {
      "0": "○ 삼투압(총괄성) → Mn, 광산란 → Mw, 고유점도([η]=KM^a) → Mv",
      "1": "✕ Mn·Mw·Mv 측정법 모두 오류",
      "2": "✕ 측정법 연결 오류",
      "3": "✕ Mn과 Mw의 측정법이 바뀜",
      "4": "✕ Mw와 Mv의 측정법이 바뀜"
    },
    "exp": [
      "수평균(Mn), 중량평균(Mw), 점도평균(Mv) (S18). PPT에는 Mn·Mw와 PD 계산이 나오고, 3가지를 요구하면 점도평균까지 쓴다.",
      "※ 강의자료에는 Mn, Mw와 다분산도(PD)가 나옵니다. \"3가지\"를 요구하면 2019 족보 답안처럼 viscosity(점도평균)를 추가하세요."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch17_18_23",
    "ch": 17,
    "code": "18-23 = 19-22",
    "group": "하이드로겔 · 화학적 겔 · 물리적 겔 형성 방법",
    "freq": 2,
    "ppt": "S24–25",
    "type": "multi",
    "stem": "물리적 겔(Physical gel)의 형성 기전과 특성에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "수소결합(hydrogen bonding)에 의한 가교망 형성",
      "이온성 복합화(ionic complexation, 예: 음이온 알긴산 + Ca²⁺)",
      "소수성 상호작용(hydrophobic interaction)에 의한 회합(예: Poloxamer 열감응 겔)",
      "비가역적 공유결합 가교(covalent cross-linking)로 형성되어 온도·pH 변화에도 절대 풀리지 않는다.",
      "결정 영역의 물리적 연결(crystallization) 또는 입체복합체(stereocomplex) 형성"
    ],
    "answers": [
      0,
      1,
      2,
      4
    ],
    "answerText": "hydrogen bonding(수소결합), hydrophobic interaction(소수성 상호작용), complexation(복합체 형성)",
    "choiceNotes": {
      "0": "○ 수소결합은 대표적 물리적 겔 기전",
      "1": "○ 알긴산–Ca²⁺ 이온 가교는 대표적 물리적 겔 기전",
      "2": "○ 소수성 상호작용(Poloxamer 등)은 대표적 물리적 겔 기전",
      "3": "✕ 공유결합 가교는 화학적 겔(chemical gel)이며, 물리적 겔은 가역적임",
      "4": "○ 결정 영역 연결·입체복합체도 물리적 겔 기전"
    },
    "exp": [
      "물리적 겔 = 비공유결합으로 생긴 겔: 수소결합(hydrogen bonding), 소수성 상호작용(hydrophobic interaction), 복합체 형성(complexation) (S25).",
      "예: PVA(수소결합), MC·HPMC·Pluronic(온도↑ 시 소수성 상호작용으로 겔화), 알긴산 + Ca²⁺ 또는 키토산(복합체). 공유결합 가교 = 화학적 겔과 구별."
    ],
    "conceptNote": [],
    "easy": [
      "하이드로겔이 부푸는 힘 = 용매와 친하려는 힘 + 삼투압 + 같은 전하끼리 밀어냄(+) ↔ 그물이 원래대로 돌아가려는탄성(−). 이온이 많을수록 더 부푼다.",
      "화학적 겔 = 공유결합(끊어지지 않아 안 녹음), 물리적 겔 = 수소결합·소수성 상호작용·복합체 형성(가역적) — 족보 \"물리적 겔 형성 3가지\" 정답이 바로 이 세 가지.",
      "온도감응성: MC, HPMC, Pluronic은 찬물에 녹고 데우면 겔이 된다. 알긴산(−) + Ca²⁺ 또는 키토산(+) = 복합체겔."
    ],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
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
      "0": "✕ 키토산은 아미노기(–NH₂ → –NH₃⁺)를 가진 유일한 양이온성 다당류 (S34)",
      "1": "○ 히알루론산 — glucuronic acid의 카르복실기 → 음이온성 (S34)",
      "2": "○ 펙틴 — galacturonic acid → 음이온성 (S34)",
      "3": "○ 잔탄검 — 우론산·피루브산 잔기 → 음이온성 (S34)",
      "4": "○ 알긴산 — mannuronic·guluronic acid → 음이온성, Ca²⁺로 겔화 (S33)"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [
      "알긴산 = 음이온성, Ca²⁺로 겔화(G block이 많을수록 단단한 겔). 카라기난 = 황산기가 있는 음이온성, kappa(단 단)·iota(탄성)·lambda(겔 X).",
      "천연 검의 단점: 배치마다 품질이 다르고 세균이 잘 자라 보존제가 필요.",
      "전하로 외우기: 키토산만 양이온성(+), 알긴산·카라기난·펙틴·잔탄·히알루론산은 음이온성(−).",
      "키토산 = 갑각류 키틴 유래, 점막 부착 + 흡수 촉진. 히알루론산 = 원래 몸속에 있는 물질 → 생체적합성·비면역원성."
    ],
    "prof": [
      "알긴산은 음전하라 양전하 키토산이나 Ca²⁺와 만나 가교된다.",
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
      "fluid supplement in arthritis",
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
      "1": "✕ \"galactose·anhydrogalactose의 황산다당류\"는 카라기난 (S33)",
      "2": "○ 관절염 치료(관절액 보충), 안과·창상치유 보조 (S34)",
      "3": "✕ 카르복실기가 이온화되어 음이온성 (S34)",
      "4": "○ 체내 존재 물질로 생분해성·생체적합성·비면역원성 (S34)"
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
    "id": "ch17_19_23",
    "ch": 17,
    "code": "19-23",
    "group": "알긴산 · 카라기난 · 키토산 · 펙틴 · 잔탄검 · 히알루론산",
    "freq": 4,
    "ppt": "S33–34",
    "type": "single",
    "stem": "새우·게 등 갑각류 껍질의 키틴(chitin)을 탈아세틸화하여 얻으며, 산성 조건에서 양전하를 띠어 점막부착성과 투과촉진 효과를 보이는 천연 고분자는?",
    "options": [
      "Xanthan gum (잔탄검)",
      "Chitosan (키토산)",
      "Alginic acid (알긴산)",
      "Pectin (펙틴)",
      "Hyaluronic acid (히알루론산)"
    ],
    "answers": [
      1
    ],
    "answerText": "Chitosan (키토산)",
    "choiceNotes": {
      "0": "✕ 잔탄검은 미생물 발효 유래 음이온성 점증제",
      "1": "○ Chitosan은 키틴의 탈아세틸화 유도체로 산성에서 –NH₃⁺ 양전하를 띠어 음전하 점막에 부착",
      "2": "✕ 알긴산은 해조류 유래 음이온성 다당류(Ca²⁺로 겔화)",
      "3": "✕ 펙틴은 식물 유래 음이온성 갈락투론산 다당류",
      "4": "✕ 히알루론산은 음이온성 글리코사미노글리칸(CD44 표적)"
    },
    "exp": [
      "키워드: chitin에서 얻음(새우·게·랍스터 껍질), cationic polymer, gelling·점막 점착성 → Chitosan (S34).",
      "셀룰로오스 다음으로 풍부한 천연 고분자, 흡수 촉진(paracellular 투과↑), 마이크로스피어·붕해제·결합제로 쓰인다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch17_21_14",
    "ch": 17,
    "code": "21-14",
    "group": "알긴산 · 카라기난 · 키토산 · 펙틴 · 잔탄검 · 히알루론산",
    "freq": 4,
    "ppt": "S33–34",
    "type": "single",
    "stem": "N-아세틸글루코사민과 글루쿠론산의 반복 단위로 이루어진 음이온성 생체 고분자로, 관절액·안구 유리체에 풍부하며 CD44 수용체 표적 전달에 활용되는 것은?",
    "options": [
      "Hyaluronic acid (히알루론산)",
      "Ethylcellulose (에틸셀룰로스)",
      "Chitosan (키토산)",
      "Carrageenan (카라기난)",
      "Guar gum (구아검)"
    ],
    "answers": [
      0
    ],
    "answerText": "Hyaluronic acid (히알루론산)",
    "choiceNotes": {
      "0": "○ 히알루론산(HA)은 관절액·세포외기질의 음이온성 생체 고분자이자 CD44 리간드",
      "1": "✕ 에틸셀룰로스는 수불용성 반합성 셀룰로스 유도체",
      "2": "✕ 키토산은 갑각류 유래 양이온성 고분자",
      "3": "✕ 카라기난은 해조류 유래 황산화 갈락탄",
      "4": "✕ 구아검은 씨앗 유래 비이온성 갈락토만난"
    },
    "exp": [
      "키워드: N-acetyl-D-glucosamine + β-glucuronic acid, 체내 존재, 관절염·안과·창상치유, 생체적합성·비면역원성 → Hyaluronic acid (S34).",
      "예: Solaraze 겔(2.5% HA + 3% diclofenac), Seprafilm(수술 후 유착 방지)."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch17_17_7",
    "ch": 17,
    "code": "17-7",
    "group": "PLGA · PEG · PEGylation",
    "freq": 4,
    "ppt": "S27 · S35",
    "type": "multi",
    "stem": "단백질 의약품을 PEGylation 하여 혈관 투여할 때 얻을 수 있는 효과로 옳은 것을 모두 고르시오.",
    "options": [
      "용해도 및 물리화학적 안정성 향상",
      "혈중 순환시간(반감기) 증가 및 투여 간격 연장",
      "단백질 분해효소(protease)에 의한 분해 억제",
      "면역원성·항원성 감소 및 대식세포(RES) 포식 회피",
      "신장 사구체 여과에 의한 신속한 배설 촉진"
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "answerText": "① 혈중 순환시간(반감기) 증가 ② 면역원성 감소·단백질 분해효소로부터 보호 (그 밖에 용해도·안정성 향상)",
    "choiceNotes": {
      "0": "○ 친수성 PEG 사슬이 용해도와 안정성을 높임",
      "1": "○ 유체역학적 크기 증가·RES 회피로 반감기 대폭 증가",
      "2": "○ 입체 장애(steric hindrance)로 분해효소 접근 차단",
      "3": "○ 친수성 껍질이 항원 결정기를 가려 면역원성 감소",
      "4": "✕ 반대: 겉보기 분자량 증가로 신장 사구체 여과(배설)가 '억제'됨"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [
      "운점(cloud point): MC·HPMC 용액을 데우면 소수성 부분끼리 뭉쳐 뿌옇게 되는 온도. 운점은 methyl 치환도, 점도는 분자량에 주로 좌우된다.",
      "Eudragit pH별 정리: E100(양이온성) = pH 5 이하(위)에서 녹음 → 맛 차폐 / L100-55 = pH 5.5, S100 = pH 7 이상에서 녹음 → 장용 코팅 / RS·RL = 안 녹고 부풀기만 → 서방.",
      "생분해성 고분자는 침식(erosion)으로 약을 내보낸다. 대표: PLGA(FDA 주사용 허가)."
    ],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch17_18_26",
    "ch": 17,
    "code": "18-26",
    "group": "PLGA · PEG · PEGylation",
    "freq": 4,
    "ppt": "S27 · S35",
    "type": "single",
    "stem": "단백질 약물이나 나노입자를 PEGylation 했을 때 혈관 내 순환시간이 증가하는 핵심 기전으로 가장 옳은 것은?",
    "options": [
      "PEG가 혈관 내피세포의 음전하와 강하게 결합해 약물을 혈관 벽에 고정시킨다.",
      "PEG가 대식세포의 옵소닌 수용체를 직접 길항하여 체내 면역계 전체를 마비시킨다.",
      "PEG가 표면을 강한 소수성으로 바꿔 알부민과 비가역적으로 결합함으로써 간 대사를 차단한다.",
      "PEG가 표면에 친수성 수화 껍질을 형성해 옵소닌 흡착과 대식세포 제거를 막고 신배설을 줄인다.",
      "PEG가 단백질의 분자량을 절반 이하로 줄여 세포 내 수동 확산을 촉진한다."
    ],
    "answers": [
      3
    ],
    "answerText": "PEG가 표면에 친수성 껍질(hydrophilic shell)을 만들어 혈장 단백질(옵소닌) 흡착과 대식세포에 의한 포획 을 막고, 유체역학적 크기를 키워 신장 여과를 줄이기 때문",
    "choiceNotes": {
      "0": "✕ PEG는 비이온성 중성 고분자로 정전기 결합하지 않음",
      "1": "✕ 대식세포 수용체를 마비시키는 것이 아니라 옵소닌 흡착 자체를 입체적으로 차단",
      "2": "✕ PEG는 강한 친수성(비소수성) 고분자",
      "3": "○ 친수성 수화 껍질(stealth 효과) → 옵소닌 흡착·RES 포식 회피 + 사구체 여과 감소",
      "4": "✕ 오히려 겉보기 분자량(유체역학적 크기)이 커짐"
    },
    "exp": [
      "PEG는 친수성 사슬이 물을 끌어안아 단백질 표면에 친수성 껍질(hydrophilic shell)을 만든다 → 혈장 단백질(옵소닌)이 잘 붙지 않아 대식세포(RES)가 인식·포획하지 못함.",
      "동시에 유체역학적 크기가 커져 사구체에서 신장 여과가 줄어든다 → 두 효과로 혈중에 오래 머문다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch17_20중_21",
    "ch": 17,
    "code": "20중-21",
    "group": "PLGA · PEG · PEGylation",
    "freq": 4,
    "ppt": "S27 · S35",
    "type": "multi",
    "stem": "단백질 의약품을 PEGylation 했을 때 나타나는 약물동태학적(PK) 변화로 옳은 것을 모두 고르시오.",
    "options": [
      "투여 빈도(투여 간격) 단축 필요",
      "전신 청소율(Clearance, CL) 감소",
      "혈중농도-시간 곡선하 면적(AUC) 증가",
      "혈중 반감기(t₁/₂) 연장",
      "신장 사구체 여과에 의한 소실 속도 감소"
    ],
    "answers": [
      1,
      2,
      3,
      4
    ],
    "answerText": "혈중 반감기·순환시간 증가(AUC 증가), 청소율 감소, 투여 간격 연장 가능",
    "choiceNotes": {
      "0": "✕ 반감기가 길어지므로 투여 간격을 '연장'(투여 빈도 감소)할 수 있음",
      "1": "○ RES 제거·신배설 억제 → 청소율(CL) 감소",
      "2": "○ CL 감소 → 동일 용량에서 AUC(=Dose/CL) 증가",
      "3": "○ 순환시간 증가 → 반감기 연장",
      "4": "○ 유체역학적 반지름 증가로 사구체 여과 통과 감소"
    },
    "exp": [
      "분포 : 유체역학적 크기가 커지고 친수성 껍질이 생겨 혈관 밖·조직으로의 분포가 줄고 혈중에 오래 머무름. 종양처럼혈관이 새는 조직에는 EPR 효과로 축적될 수 있음",
      "대사·제거 : 단백질 분해효소의 접근을 막아 분해 감소, 옵소닌 흡착과 대식세포(RES) 포획 감소, 신장 여과 감소(크기증가) → 청소율↓",
      "면역 : 항원 부위를 가려 면역원성·항체 생성 감소 → 반복 투여 시에도 효과 유지",
      "결과 : t1/2↑, AUC↑ → 투여 횟수를 줄일 수 있음 (예: PEG-interferon, pegfilgrastim, Macugen®(pegaptanib))",
      "※ 2020 중간고사(약물동태 단원) 문항이지만, 17장 PEGylation 문항들과 답이 같아 참고로 함께 넣었습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch17_19_24",
    "ch": 17,
    "code": "19-24",
    "group": "PLGA · PEG · PEGylation",
    "freq": 4,
    "ppt": "S27 · S35",
    "type": "multi",
    "stem": "Polyethylene glycol(PEG) 및 PEGylation에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "반복 단위가 –(CH₂–CH₂–O)–인 수용성·비이온성·생체적합성 고분자이다.",
      "분자량에 따라 액체(저분자량)부터 왁스상 고체(고분자량)까지 다양한 성상을 갖는다.",
      "단백질·리포좀 표면에 결합시키면 친수성 껍질(hydrophilic shell)을 만들어 옵소닌 흡착을 줄인다.",
      "강한 양이온 전하를 띠어 음전하 DNA와 정전기 복합체를 형성하는 것이 주용도이다.",
      "단백질의 면역원성 감소와 효소 분해 보호에 활용된다."
    ],
    "answers": [
      0,
      1,
      2,
      4
    ],
    "answerText": "Polyethylene glycol (PEG) / PEGylation → hydrophilic shells(친수성 껍질), prolonged blood circulation(혈중 순환 연장)",
    "choiceNotes": {
      "0": "○ PEG = 친수성·비이온성 폴리에터 고분자",
      "1": "○ PEG 400은 액체, PEG 4000/6000은 고체(좌제·연고 기제 등)",
      "2": "○ 친수성 껍질 형성(stealth 효과) → 순환시간 연장",
      "3": "✕ PEG는 중성(비이온성); DNA 복합체용 양이온 고분자는 PEI 등",
      "4": "○ 면역원성 저감 및 프로테아제 보호 효과"
    },
    "exp": [
      "제시문 키워드: 대표 수용성 합성 고분자, 분자량에 따라 액체(< 약 1,000)~고체, FDA 주사용 승인 → Polyethylene glycol(PEG) (S28 표 17-3).",
      "효과: 단백질·리포솜에 붙이면(PEGylation) hydrophilic shell → prolonged blood circulation(혈중 순환 연장), 면역원성↓."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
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
      "1": "✕ 유기용매에 잘 녹는다 — 그래서 유기용매에 녹여 주사 후 고화시키는 제형이 가능 (S35)",
      "2": "✕ 전하가 없는 비이온성 폴리에스터",
      "3": "△ PLA 계열(PLLA) 필러가 주름 개선에 쓰이지만 PPT에는 없는 내용이라 판단 보류",
      "4": "✕ 소수성 — 그래서 물에 녹지 않는 수불용성 생분해성 고분자로 분류"
    },
    "exp": [
      "※ ④ : PLA 계열(PLLA) 필러가 주름 개선제로 쓰이므로 원 슬라이드에 용도로 실렸을 수 있으나, 강의자료로 확인되지 않아 정답에서 뺐습니다. 2018 원문에 정답 미기재."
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
    "type": "multi",
    "stem": "이상적인 약제학적 현탁제(suspension)가 갖추어야 할 성질로 옳은 것을 모두 고르시오.",
    "options": [
      "침강층이 단단한 케이크(cake)를 형성하지 않아야 한다.",
      "입자 크기 분포가 좁고 일정해 방치 중 결정 성장(오스트발트 숙성)이 최소화되어야 한다.",
      "외용 로션으로 쓸 때는 피부에 바른 뒤 잘 흘러내리고 건조가 매우 느려야 한다.",
      "입자가 천천히 침강하고, 침강하더라도 가볍게 흔들면 쉽게 재분산되어야 한다.",
      "정지 시에는 점도가 높아 침강을 막고, 흔들거나 따를 때는 점도가 낮아지는 유사소성·틱소트로피 흐름이 유리하다."
    ],
    "answers": [
      0,
      1,
      3,
      4
    ],
    "answerText": "위 ①~③ + 외용 로션 조건",
    "choiceNotes": {
      "0": "○ caking 방지가 최우선 과제",
      "1": "○ 입도 균일성이 오스트발트 숙성을 줄임",
      "2": "✕ 외용 로션은 바르기 쉽되 흘러내리지 않고 적당히 빨리 건조되어 보호막을 형성해야 함",
      "3": "○ 느린 침강 + 쉬운 재분산은 현탁제 기본 조건",
      "4": "○ 유사소성·틱소트로피 유동성이 저장 안정성과 사용성을 동시에 만족"
    },
    "exp": [
      "현탁제는 입자가 응집하지 않고 균일하게 분포되어 있거나, 침전하더라도 약간의 흔들림으로 쉽게 재분산되면 물리적으로 안정한 것으로 간주한다. (S4 주요개념)",
      "서술 답안 뼈대 (S4): ① 현탁된 물질이 빨리 가라앉지 않아야 함 ② 가라앉은 입자는 딱딱한 cake를 만들지 않고 흔들면 균일하게 재분산 ③ 병에서 잘 따라지고 주사바늘을 통과하도록 점도가 너무 높지 않아야 함.",
      "외용 로션이면 추가: 쉽게 퍼지되 흘러내리지 않는 유동성, 빨리 말라 잘 안 떨어지는 탄성 보호피막, 좋은 색·향. 그 밖에 입자크기분포·결정다형 변화가 보관 중 크게 변하지 않아야 함."
    ],
    "conceptNote": [],
    "easy": [
      "우수한 현탁제 3조건 = ① 천천히 가라앉고 ② 가라앉아도 cake 없이 흔들면 다시 섞이고 ③ 너무 끈적이지 않아잘 따라지고 주사기를 통과. 점도를 무작정 올리면 ①은 좋아지지만 ③이 나빠진다."
    ],
    "prof": [
      "현탁제는 약물 입자가 균일하게 분포되어야 투여량에 따라 정확한 용량이 들어간다 — 균일성이 중요."
    ],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch20_18_1",
    "ch": 20,
    "code": "18-1",
    "group": "우수한 현탁제의 성질 · 외용 로션의 조건",
    "freq": 4,
    "ppt": "S4",
    "type": "single",
    "stem": "우수한 현탁제의 조건에 대한 빈칸 (A)~(D)의 조합으로 옳은 것은?\n· 정지 시 점도가 ( A ) 현탁된 물질이 ( B ) 가라앉아야 한다.\n· 밑바닥에 침강된 입자는 흔들 때 ( C ) 재분산되어야 한다.\n· 흐름 특성은 ( D ) 흐름이 바람직하다.",
    "options": [
      "(A) 높아 — (B) 늦게 — (C) 쉽게 — (D) 팽창성(dilatant)",
      "(A) 높아 — (B) 늦게 — (C) 쉽게 — (D) 유사소성(pseudoplastic)",
      "(A) 높아 — (B) 빨리 — (C) 어렵게 — (D) 뉴턴(Newtonian)",
      "(A) 낮아 — (B) 늦게 — (C) 쉽게 — (D) 팽창성(dilatant)",
      "(A) 낮아 — (B) 빨리 — (C) 쉽게 — (D) 유사소성(pseudoplastic)"
    ],
    "answers": [
      1
    ],
    "answerText": "높아, 늦게 / 쉽게 / 유사소성",
    "choiceNotes": {
      "0": "✕ 팽창성(dilatant)은 전단속도 증가 시 점도가 증가해 따르기 어려움",
      "1": "○ 정지 시 점도 높음 → 늦게 침강 → 쉽게 재분산 + 흔들면 점도가 낮아지는 유사소성 흐름",
      "2": "✕ 빨리 침강·재분산 곤란은 불량 현탁제",
      "3": "✕ 점도가 낮으면 빨리 침강하며, 팽창성은 흔들수록 점도가 커져 부적합",
      "4": "✕ 정지 시 점도가 낮으면 침강이 빨라짐"
    },
    "exp": [
      "방치 상태(전단이 거의 없을 때)는 점도가 높아 침강이 느리고, 흔들 때(높은 전단)는 점도가 낮아져 잘 따라지는 유사소성 흐름이 이상적이다. (S20)"
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch20_23_11",
    "ch": 20,
    "code": "23-11",
    "group": "우수한 현탁제의 성질 · 외용 로션의 조건",
    "freq": 4,
    "ppt": "S4",
    "type": "multi",
    "stem": "우수한 현탁제를 제제화하기 위한 설계 원칙으로 옳은 것을 모두 고르시오.",
    "options": [
      "단단한 케이크(cake)를 형성하지 않도록 조절된 응집(controlled flocculation)을 활용한다.",
      "입자가 빨리 가라앉지 않도록 입자 크기를 줄이거나 분산매 점도를 적절히 높인다.",
      "용기에서 쉽게 따를 수 있고 흔들면 균일하게 재분산되도록 구조화된 비히클(structured vehicle)을 사용한다.",
      "입자와 분산매의 밀도차를 줄이면 Stokes 침강속도를 낮출 수 있다.",
      "해교계(deflocculated)로만 설계하여 침강 용적비(F)를 가능한 한 0에 가깝게 만든다."
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "answerText": "빨리 가라앉지 않는다, cake를 형성하지 않는다",
    "choiceNotes": {
      "0": "○ 조절된 응집은 느슨한 침강층을 만들어 caking 방지",
      "1": "○ v ∝ d²/η → d↓, η↑로 침강 속도 저감",
      "2": "○ 구조화된 비히클(벤토나이트·잔탄검 등)로 재분산성·안정성 확보",
      "3": "○ v ∝ (ρs − ρ0) → 밀도차 감소 시 침강속도 감소",
      "4": "✕ 해교계에서 F가 너무 작으면 조밀한 caking이 발생"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch20_24_7",
    "ch": 20,
    "code": "24-7",
    "group": "우수한 현탁제의 성질 · 외용 로션의 조건",
    "freq": 4,
    "ppt": "S4",
    "type": "multi",
    "stem": "현탁제에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "조절된 응집계는 입자가 느슨한 침강층을 형성하여 가볍게 흔들면 쉽게 재분산된다.",
      "해교된 입자는 신속하게 가라앉아 비가역적인 케이크를 형성한다.",
      "우수한 현탁제는 바닥에 단단한 덩어리(cake)를 형성해 입자가 움직이지 않도록 해야 한다.",
      "우수한 현탁제는 입자가 너무 빨리 가라앉아 용량 불균일이 생기면 안 된다.",
      "우수한 현탁제는 주사기를 잘 통과하거나 쉽게 따를 수 있도록 점도가 지나치게 높아서는 안 된다."
    ],
    "answers": [
      0,
      3,
      4
    ],
    "answerText": "1), 4), 5)",
    "choiceNotes": {
      "0": "○ 조절된 응집계는 푹신한 침강층을 만들어 흔들면 쉽게 재분산됨 (S8–9)",
      "1": "✕ 해교된 입자는 천천히 가라앉아 비가역적 케이크를 형성함. 신속히 가라앉는 것은 응집계 (S6, S9)",
      "2": "✕ 우수한 현탁제는 단단한 케이크를 형성하지 않아야 함",
      "3": "○ 빨리 가라앉으면 위·아래 약물 농도가 달라져 용량이 불균일해짐 (S4 조건 ①)",
      "4": "○ 점도가 너무 높으면 따르거나 주사기 통과가 어려움 (S4 조건 ③)"
    },
    "exp": [
      "📌 [원문 보완 참고] 실제 2024년 복원본에서 보기 4)가 '(복원 X)'로 누락되어 있어, 현탁제 핵심 개념(조절된 응집계)으로 5지선다를 완성했습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "미복원 원문→심화 객관식",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch20_14_9",
    "ch": 20,
    "code": "14-9",
    "group": "응집계 vs 해교계 비교",
    "freq": 5,
    "ppt": "S5–6 · S9",
    "type": "multi",
    "stem": "현탁제와 관련하여 옳은 것을 모두 고르시오.",
    "options": [
      "해교된 입자들은 서서히 가라앉아 결과적으로 재분산시키기 어려운 케이크(cake)를 형성한다.",
      "계면활성제는 습윤제뿐 아니라 해교제로도 작용할 수 있어 과량 첨가 시 오히려 현탁제가 불안정해질 수 있다.",
      "응집 시 응집괴들이 가라앉아 침강물과 상층액 사이에 명확한 경계가 생긴다.",
      "입자의 초기 전하와 응집제·현탁화제가 가진 전하에 따라 배합금기가 생길 수 있다.",
      "이상적인 현탁화제는 방치 시 낮은 점도를 갖고 교반 시 높은 점도를 갖는다."
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "answerText": "1), 2), 3), 4)",
    "choiceNotes": {
      "0": "○ 해교계는 서서히 조밀하게 침강해 비가역적 케이크를 형성함 (S6)",
      "1": "○ 계면활성제는 습윤제·해교제로 작용하므로 농도 조절이 필수이며 과량 시 케이킹·불안정 유발 가능 (S17)",
      "2": "○ 응집계는 침강물과 상층액 사이의 경계가 명확하고 상층액이 맑음 (S9)",
      "3": "○ 입자와 첨가제의 전하가 충돌하면 배합금기가 생기며, 반대 전하를 적절히 조절해 피할 수 있음 (S19)",
      "4": "✕ 반대: 이상적인 현탁화제는 방치 시(저전단) 높은 점도, 교반 시(고전단) 낮은 점도를 가짐 (S20)"
    },
    "exp": [
      "📌 [원문 보완 참고] 실제 2014년 복원본 보기 4)가 '(∆, 복원 불확실)'로 남아 있어 S17 계면활성제 농도 조절 원리에 맞춰 명확한 문장으로 정비했습니다.",
      "📌 [최신판 용어 개정 참고] 2014년 기출 원문은 구판 번역('응결 시, 응결괴들이...')으로 출제되었으나, 2026년 현행 강의·면허시험 국문 기준은 '응집(flocculation) = 가역적(느슨한 뭉침) / 응결·응고(aggregation·caking) = 비가역적(단단한 cake)'으로 구분합니다. 혼동을 막기 위해 문제·선지를 최신 기준인 '응집'으로 개정했습니다."
    ],
    "conceptNote": [],
    "easy": [
      "잘게 부술수록 표면적↑ → 표면 에너지↑ → 불안정 → 입자들이 모여서 표면적을 줄이려 한다(ΔG = γΔA).",
      "응집(flocculation) = 반데르발스 힘으로 느슨하게 뭉침, 흔들면 풀림(가역). 응결(aggregation)·응고 = 바닥에꽉 눌려 cake, 안 풀림(비가역). 계면활성제로 γ를 낮출 수는 있어도 0으로 만들 수는 없어 입자는 늘 모이려 한다.",
      "응집계: 빨리 가라앉지만 cake 없음, 쉽게 재분산 / 해교계: 천천히 가라앉지만 결국 단단한 cake. 제제학적으로 응집계가 더 낫다.",
      "약 2~5 μm보다 작으면 Brown 운동이 침강을 어느 정도 막지만, 현탁화제가 든 실제 약용 현탁제에서는 기대하기어렵다.",
      "응집계는 경계 뚜렷 + 위가 맑음, 해교계는 경계 불분명 + 위가 흐림 — 겉모습으로 구별."
    ],
    "prof": [
      "\"응집은 가역적, 응결(응고)은 비가역적\" — 면허시험은 국문으로 출제되니 국문 기준으로 두 현상의 차이를 잘 기억.",
      "응집계는 경계가 뚜렷하고 상층액이 투명, 해교계는 상층액이 혼탁하고 경계가 불분명 — \"이건 특징이니까 다 기억해 두시고요\"."
    ],
    "source": "미복원 원문→심화 객관식",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch20_16_6",
    "ch": 20,
    "code": "16-6 = 19-2",
    "group": "응집계 vs 해교계 비교",
    "freq": 5,
    "ppt": "S5–6 · S9",
    "type": "multi",
    "stem": "현탁제의 응집계(flocculated)와 해교계(deflocculated)의 비교로 옳은 것을 모두 고르시오.",
    "options": [
      "응집계는 침강물과 상층액 사이의 경계면이 뚜렷하며, 위쪽 상층액이 맑다.",
      "응집계는 입자가 느슨한 덩어리(응집괴)로 뭉쳐 침강속도가 빠르지만, 침강층이 푹신해 단단한 cake를 형성하지 않는다.",
      "해교계는 바닥에 입자가 조밀하게 쌓여 단단한 cake를 형성하기 쉬우므로 재현탁(재분산)이 어렵다.",
      "해교계는 입자가 낱개로 천천히 가라앉아 침강 초기~중기에 상층액이 뿌옇고 경계면이 불분명하다.",
      "응집계는 해교계보다 최종 침강 용적비(F)가 훨씬 작고, 한 번 가라앉으면 흔들어도 재현탁되지 않는다."
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "answerText": "1), 2), 3), 4)",
    "choiceNotes": {
      "0": "○ 응집계 = 큰 덩어리가 한꺼번에 가라앉아 맑은 상층액 + 명확한 경계면 (S9)",
      "1": "○ 응집계 = 침강 빠름 · 느슨한 침강층 · cake 형성 X (S5–6, S9)",
      "2": "○ 해교계 = 조밀 침강 → cake 형성 O → 재현탁 어려움 (S5–6)",
      "3": "○ 해교계 = 작은 입자가 오래 떠 있어 상층액 혼탁 + 흐릿한 경계면 (S9)",
      "4": "✕ 정반대: 응집계는 F가 크고(푹신함) 가볍게 흔들면 쉽게 재현탁됨"
    },
    "exp": [
      "위 비교표 그대로 출제됨. 원본 보기가 남아 있지 않아 비교표로 정리했습니다.",
      "비교표로 판단 (S5–6, S9): 응집(floc)계 = 침강 빠름 · cake 형성 X · 재현탁 쉬움 · 상층액과 경계면 뚜렷 · 상층액맑음 / 해교계 = 침강 느림 · cake 형성 O · 재현탁 어려움 · 경계 불분명 · 상층액 혼탁.",
      "족보 문장의 \"응결\"은 옛 번역으로 floc(응집)을 뜻한다 — 비교표의 \"응집\"과 같은 쪽으로 판단.",
      "📌 [원문 복원·변형 참고] 실제 2016·2019년 기출은 선지 문장이 복원되지 않고 '침강속도 빠름 / cake 형성 유무 / 재현탁 유무 / 경계면 유무 / 상층액 맑음·흐림' 5개 비교 항목만 남아 있었으며 구판 표현('응결')을 사용했습니다. 최신 2026 강의 기준(응집 vs 해교)에 맞춰 심화 5지선다로 재구성했습니다.",
      "📌 [최신판 용어 개정 참고] 2016·2019년 기출 원문은 구판 번역('응결과 해교 비교...')으로 출제되었으나, 2026년 현행 강의·면허시험 국문 기준은 '응집(flocculation) = 가역적(느슨한 뭉침) / 응결·응고(aggregation·caking) = 비가역적(단단한 cake)'으로 구분합니다. 혼동을 막기 위해 문제·선지를 최신 기준인 '응집'으로 개정했습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "미복원 원문→심화 객관식",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch20_18_2",
    "ch": 20,
    "code": "18-2",
    "group": "응집계 vs 해교계 비교",
    "freq": 5,
    "ppt": "S5–6 · S9",
    "type": "single",
    "stem": "현탁제의 응집계와 해교계에 대한 설명으로 옳은 것은?",
    "options": [
      "응집계는 침강 속도가 매우 느리고 침강용적비(F)가 0에 가깝다.",
      "해교계는 입자들이 개별적으로 서서히 가라앉아 조밀한 침강층을 형성한다.",
      "해교계에서 형성된 조밀한 침강층은 가볍게 흔들면 항상 원래 상태로 쉽게 재분산된다.",
      "응집계는 입자들이 강하게 결합하여 바닥에 단단한 케이크(cake)를 형성한다.",
      "해교계는 침강물과 상층액 사이의 경계면이 뚜렷하고 상층액이 맑다."
    ],
    "answers": [
      1
    ],
    "answerText": "2)",
    "choiceNotes": {
      "0": "✕ 응집계는 침강 속도가 빠르고 침강 부피가 커서 F가 1에 가까움",
      "1": "○ 해교계는 입자가 개별적으로 천천히 침강해 조밀한 침강층(cake)을 형성 (S5–6)",
      "2": "✕ 해교계의 조밀한 침강층은 단단한 cake가 되어 재분산이 어려움",
      "3": "✕ 응집계는 느슨하게 결합해 푹신한 침강층을 만들며 cake를 형성하지 않음",
      "4": "✕ 경계면 뚜렷 + 맑은 상층액은 응집계의 특징. 해교계는 경계가 흐릿하고 상층액이 혼탁함 (S9)"
    },
    "exp": [
      "📌 [원문 보완 참고] 실제 2018년 복원본에는 보기 1)·2) 두 개만 남아 있어, 응집계·해교계 핵심 비교 선지 3개를 보강해 5지선다로 완성했습니다.",
      "📌 [최신판 용어 개정 참고] 2018년 기출 원문은 구판 번역('응결과 해교의 설명...', '응결 시 강하게 결합')으로 출제되었으나, 2026년 현행 강의·면허시험 국문 기준은 '응집(flocculation) = 가역적(느슨한 뭉침) / 응결·응고(aggregation·caking) = 비가역적(단단한 cake)'으로 구분합니다. 혼동을 막기 위해 문제·선지를 최신 기준인 '응집'으로 개정했습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "미복원 원문→심화 객관식",
    "verified": "원본 개념·답안 기반 심화 선지",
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
      "0": "○ 응집(floc)은 약한 반데르발스 인력으로 느슨하게 뭉친 것 → 흔들면 쉽게 풀림 (S5)",
      "1": "○ 해교계는 입자가 따로 떨어져 천천히 가라앉음 (S6)",
      "2": "✕ cake를 형성하는 것은 해교계",
      "3": "✕ 해교계의 상층액은 혼탁 (작은 입자가 계속 떠 있음)",
      "4": "○ 응집계는 floc이 함께 가라앉아 침강층과 상층액 사이에 뚜렷한 경계가 생김 (S9)"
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
    "type": "single",
    "stem": "Stokes 지름(d_st)의 정의와 Stokes 침강속도 식으로 바르게 짝지어진 것은?",
    "options": [
      "d_st: 같은 속도로 침강하는 구형 입자의 직경 / v = d(ρs − ρ0)g / (18η)",
      "d_st: 같은 속도로 침강하는 구형 입자의 직경 / v = d²(ρs − ρ0)g / (18η)",
      "d_st: 같은 표면적을 갖는 구형 입자의 직경 / v = 18η / [d²(ρs − ρ0)g]",
      "d_st: 같은 부피를 갖는 구형 입자의 직경 / v = d²(ρs − ρ0)g / (18η)",
      "d_st: 같은 속도로 침강하는 구형 입자의 반지름 / v = 2d²(ρs − ρ0)g / (9η)"
    ],
    "answers": [
      1
    ],
    "answerText": "1) Stokes 지름(dst ) : 같은 속도로 침강하는 구형 입자의 직경 2) v = d 2 (ρs − ρo )g / 18ηo 개념 정리 v = d 2 (ρs − ρo )g / 18ηo (식 20-2) v : 침강 속도(cm/s), d : 입자 직경(cm), ρs , ρo : 분산상과 분산매의 밀도, g : 중력 가속도, ηo : 분산매의 점도(poise)",
    "choiceNotes": {
      "0": "✕ 직경 d가 제곱(d²)되어야 함",
      "1": "○ Stokes 지름 = 동일 침강속도를 갖는 등가 구의 직경, v = d²(ρs−ρ0)g / (18η)",
      "2": "✕ 식의 분자·분모가 뒤집혔고 표면적 등가 직경(d_s)과 혼동",
      "3": "✕ 같은 부피의 구 직경은 부피 등가 직경(d_v)",
      "4": "✕ d는 반지름이 아니라 직경(반지름 r이면 v = 2r²Δρg/(9η))"
    },
    "exp": [
      "침강 속도를 줄이려면 : 입자 지름↓(d 2에 비례하므로 가장 효과적), 밀도차(ρs − ρo)↓, 분산매 점도 ηo↑",
      "100 mL당 고체 2 g 이하(또는 0.5 g)인 묽은 현탁제 → 입자가 서로 간섭하지 않는 자유 침강(free settling)",
      "고농도 → 간섭 침강(hindered settling) → Stokes 법칙 적용 불가. 비균일 입자는 v′ = vε n (식 20-3)으로 보정",
      "2~5 μm 이하 입자는 Brown 운동이 침강을 어느 정도 억제 (S9)"
    ],
    "conceptNote": [],
    "easy": [
      "Stokes 식에서 침강을 늦추는 법: 입자 지름↓(제곱으로 효과 큼), 밀도 차↓, 분산매 점도↑. 진한 현탁제는 입자 끼리 방해해서(간섭 침강) Stokes 식이 그대로 맞지 않아 공극률 ε로 보정한다."
    ],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch20_14_11",
    "ch": 20,
    "code": "14-11 = 16-8",
    "group": "침강용적 F · F∞ · 응집도 β · 예제 20-3",
    "freq": 6,
    "ppt": "S10–11",
    "type": "single",
    "stem": "물에 분산된 10% (v/v) 마그네슘 카보네이트 현탁제의 초기 용적 V₀ = 100 mL, 응집계 최종 침강 용적 Vu = 30 mL이고 응집도 β = 1.3일 때, 침강용적비 F와 해교계 침강용적비 F∞는?",
    "options": [
      "F = 3.00, F∞ = 2.31",
      "F = 0.30, F∞ = 0.13",
      "F = 0.30, F∞ = 0.39",
      "F = 0.30, F∞ ≈ 0.23",
      "F = 0.23, F∞ = 0.30"
    ],
    "answers": [
      3
    ],
    "answerText": "F = 0.30, F∞ = 0.23 개념 정리 F = 30 / 100 = 0.30 F∞ = F / β = 0.30 / 1.3 = 0.23",
    "choiceNotes": {
      "0": "✕ 비율을 100으로 나누지 않은 자릿수 오류",
      "1": "✕ 공식 오적용",
      "2": "✕ β를 나누지 않고 곱한 함정 (0.30×1.3 = 0.39)",
      "3": "○ F = Vu/V0 = 30/100 = 0.30, β = F/F∞ → F∞ = 0.30/1.3 ≈ 0.23",
      "4": "✕ F와 F∞가 바뀜 (항상 F ≥ F∞)"
    },
    "exp": [
      "F = Vu/V₀ = 30/100 = 0.30 → F∞ = F/β = 0.30/1.3 = 0.23 (S10–11, 예제 20-3 그대로)",
      "함정: 문제에 \"10% (v/v)\"·\"5% w/v\" 같은 농도가 나와도 계산에 쓰지 않는다. 쓰는 값은 V₀, Vu, β 세 개뿐."
    ],
    "conceptNote": [],
    "easy": [
      "F = Vu/V₀: 가라앉은 부피 ÷ 처음 부피. F = 1이 가장 이상적(오래 둬도 위에 맑은 층이 안 보임). F > 1은 floc 그 물이 부풀어 처음보다 커 보이는 경우.",
      "β = F/F∞ = \"응집됐을 때 침강 부피가 완전히 해교됐을 때보다 몇 배인가\". 계산 순서는 항상 F = Vu/V₀ → F∞ = F/β."
    ],
    "prof": [
      "F = 1일 때 제일 이상적 — 소비자가 한 달 보관해도 가라앉은 게 안 보이기 때문."
    ],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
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
    "type": "single",
    "stem": "초기 용적 100 mL인 현탁제에서 응집계의 최종 침강 용적이 60 mL이고 응집도 β = 1.6일 때, 해교계의 침강용적비 F∞는?",
    "options": [
      "0.375",
      "0.960",
      "0.400",
      "0.600",
      "2.667"
    ],
    "answers": [
      0
    ],
    "answerText": "0.375",
    "choiceNotes": {
      "0": "○ F = 60/100 = 0.60, F∞ = F / β = 0.60 / 1.6 = 0.375",
      "1": "✕ F×β = 0.60×1.6 = 0.960 (곱셈 함정)",
      "2": "✕ 1 − F = 0.400 (상등액 비율)",
      "3": "✕ 0.600은 응집계의 침강용적비 F 자체",
      "4": "✕ β/F = 1.6/0.60 (분자·분모 역전)"
    },
    "exp": [
      "F=60/100=0.60, F∞=F/β=0.60/1.6=0.375입니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false,
    "calcExpected": 0.375,
    "calcTol": 0.01
  },
  {
    "id": "ch20_19_1",
    "ch": 20,
    "code": "19-1",
    "group": "침강용적 F · F∞ · 응집도 β · 예제 20-3",
    "freq": 6,
    "ppt": "S10–11",
    "type": "single",
    "stem": "물에 분산된 5% (w/v) 현탁제 A의 초기 용적은 100 mL, 최종 침강 용적은 72 mL, 응집도 β = 1.2이다. 해교계 침강용적비 F∞는?",
    "options": [
      "0.50",
      "0.864",
      "1.67",
      "0.72",
      "0.60"
    ],
    "answers": [
      4
    ],
    "answerText": "0.6 개념 정리 F = 72 / 100 = 0.72 F∞ = 0.72 / 1.2 = 0.6",
    "choiceNotes": {
      "0": "✕ 계산 오류",
      "1": "✕ 0.72×1.2 = 0.864 (곱셈 함정)",
      "2": "✕ β/F = 1.2/0.72 (분자·분모 역전)",
      "3": "✕ 0.72는 응집계 침강용적비 F",
      "4": "○ F = 72/100 = 0.72, F∞ = 0.72 / 1.2 = 0.60"
    },
    "exp": [
      "F = 72/100 = 0.72 → F∞ = 0.72/1.2 = 0.6 (S10–11)",
      "📌 [최신판 용어 개정 참고] 2019년 기출 원문은 구판 번역('응결도 β')으로 출제되었으나, 2026년 현행 강의·면허시험 국문 기준은 '응집(flocculation) = 가역적(느슨한 뭉침) / 응결·응고(aggregation·caking) = 비가역적(단단한 cake)'으로 구분합니다. 혼동을 막기 위해 문제·선지를 최신 기준인 '응집'으로 개정했습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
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
    "type": "single",
    "stem": "현탁제 A의 초기 용적은 100 mL, 응집계 최종 침강 용적은 48 mL, 응집도 β = 1.2일 때 해교계 침강용적비 F∞는?",
    "options": [
      "0.40",
      "0.576",
      "0.48",
      "2.50",
      "0.25"
    ],
    "answers": [
      0
    ],
    "answerText": "0.4 개념 정리 F = 48 / 100 = 0.48 F∞ = 0.48 / 1.2 = 0.4",
    "choiceNotes": {
      "0": "○ F = 48/100 = 0.48, F∞ = 0.48 / 1.2 = 0.40",
      "1": "✕ 0.48×1.2 = 0.576 (곱셈 함정)",
      "2": "✕ 0.48은 응집계 F",
      "3": "✕ 1/F∞ = 2.50 (역수 함정)",
      "4": "✕ 계산 오류"
    },
    "exp": [
      "F = 48/100 = 0.48 → F∞ = 0.48/1.2 = 0.4 (S10–11). \"해교된 현탁제 용적\"을 물으면 F∞를 답한다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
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
    "stem": "현탁제의 물리적 안정성에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "온도가 상승하면 흡착된 비이온성 계면활성제의 친수성 사슬이 탈수되어 입체적 안정화가 약화되고 응집이 일어날 수 있다.",
      "온도가 상승할 때 약물 결정이 일부 용해해 과포화 용액이 된 뒤 냉각되면 결정 성장이 촉진되며, 계면활성제 첨가로 이를 억제할 수 있다.",
      "PVP는 아세트아미노펜 결정 표면에 흡착해 약물 분자의 접근을 방해하는 장벽을 형성함으로써 결정 성장을 억제한다.",
      "친수성 고분자는 입자 표면에 흡착해 보호콜로이드로 작용함으로써 케이크(cake) 형성을 방지한다.",
      "양이온성 보존제의 양전하 말단은 음전하를 띤 산화아연(ZnO) 입자 표면에 흡착해 표면 전하와 물리적 안정성을 변화시킬 수 있다."
    ],
    "answers": [
      0,
      1,
      2,
      3,
      4
    ],
    "answerText": "1), 2), 3), 4), 5)",
    "choiceNotes": {
      "0": "○ 온도 상승 → 비이온성 계면활성제(polyoxyethylene기) 탈수 → 입체 반발 감소 → 응집 유발 (S12)",
      "1": "○ 온도 변화에 따른 Ostwald ripening(용해→과포화→재결정 성장)은 계면활성제 첨가로 억제 가능 (S12)",
      "2": "○ 흡착된 PVP가 결정 표면 접근 장벽을 형성해 성장 저해, 고분자량 PVP일수록 효과적 (S13)",
      "3": "○ 친수성 고분자 = 보호콜로이드 → 입자를 피복해 caking 경향 감소 (S17)",
      "4": "○ 양전하 보존제(cetylpyridinium)가 음전하 ZnO에 흡착 → 전하 역전 및 물리적 안정성 변화 (S14)"
    },
    "exp": [
      "※ 1)의 \"비이온성 계면활성제 추가 시 안정화\"는 교재 서술(입체 안정화 현탁제)을 기준으로 ○ 처리된 문항입니다.",
      "📌 [원문 보완 참고] 실제 2024년 복원본 보기 5)가 '물리적 안정성 ~'으로 잘려 있어 강의자료(S14) 원문에 맞게 문장을 완성했습니다."
    ],
    "conceptNote": [
      "• 온도 상승 → 입체적으로 안정화된 현탁제의 응집 : 흡착된 비이온성 계면활성제의 polyoxyethylene기가 탈수(dehydration)되어 입자 간 입체 반발 에너지가 감소하기 때문. (S12)",
      "• 결정 성장 : 온도 상승 → 약물 결정 용해 → 과포화 → 냉각 시 큰 결정으로 성장 (Ostwald ripening). 계면활성제 첨가로 막을 수 있음. Kelvin식 ln(c/co) = 2γM / NkTρR (식 20-8) — 작은 입자일수록 용해도가 큼.",
      "• PVP : sulfathiazole 결정에 망상의 막을 형성(구멍이 작을수록 큰 과포화 필요). Acetaminophen에서는 흡착된 PVP 조각이 약물 분자의 결정 표면 접근을 막는 장벽 → 결정 성장 저해. 고분자량 PVP가 더 효과적. (S12–13)",
      "• 친수성 고분자 : 보호콜로이드로 작용, 피복된 입자는 caking 경향이 적음 + 유사소성 흐름 (S17)",
      "• 보존제 흡착 : cetylpyridinium(+)이 zinc oxide(−) 표면에 흡착 → 전하 역전 → 물리적 안정성 변화 (S14)"
    ],
    "easy": [
      "온도가 오르면 계면활성제 사슬이 물을 잃어(탈수화) 입체 반발이 약해져 응집될 수 있다. 보관 중 작은 결정이 녹아큰 결정에 붙는 Ostwald 숙성으로 입자가 커진다.",
      "PVP는 결정 표면에 그물막을 쳐서 결정이 그물 구멍으로만 자라게 → 구멍이 작을수록 더 큰 과포화가 필요하므로결정 성장 억제(Kelvin 식으로 설명).",
      "PVP는 분자량이 클수록 결정 표면에 잘 흡착해 성장 억제 효과가 크다.",
      "첨가제끼리 반응해 안정성이 깨질 수 있다: 예) 양전하 보존제(cetylpyridinium)가 음전하 ZnO 입자에 붙어 전하가 뒤집힘 → 물리적 안정성 변화."
    ],
    "prof": [],
    "source": "미복원 원문→심화 객관식",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch20_14_12",
    "ch": 20,
    "code": "14-12",
    "group": "물리적으로 안정한 현탁제 제조법 · 응집제(전해질/계면활성제/친수성 고분자)",
    "freq": 5,
    "ppt": "S15–19",
    "type": "single",
    "stem": "현탁제에서 조절된 응집(controlled flocculation)을 유도하기 위해 사용하는 응집제(flocculating agent) 3가지 분류로 옳은 것은?",
    "options": [
      "전해질, 가소제, 소수성 활택제",
      "가소제, 차광제, 감미제",
      "항산화제, 킬레이트제, 보존제",
      "전해질, 계면활성제, 친수성 고분자",
      "유동화제, 활택제, 붕해제"
    ],
    "answers": [
      3
    ],
    "answerText": "전해질, 계면활성제, 친수성 고분자",
    "choiceNotes": {
      "0": "✕ 가소제·소수성 활택제는 응집제 분류가 아님",
      "1": "✕ 코팅·관능 개선 첨가제",
      "2": "✕ 화학적·미생물학적 안정화 첨가제",
      "3": "○ 응집제 3대 분류 = 전해질(제타전위 감소) · 계면활성제 · 친수성 고분자(가교 형성)",
      "4": "✕ 고형 정제 첨가제"
    },
    "exp": [
      "전해질 : 입자 간 전기적 장벽(zeta potential) 감소 → 가교 형성 → 느슨한 floc",
      "계면활성제 : 농도에 따라 해교(습윤) 또는 응집 — CMC의 약 15배 이상이면 응집",
      "친수성 고분자 : 입자를 둘러싸 보호콜로이드로 작용, caking 방지 (S17)"
    ],
    "conceptNote": [],
    "easy": [
      "두 가지 전략: ① 구조성 매질 — 입자는 흩어진(해교) 상태로 두고, 가만히 있으면 걸쭉하고 흔들면 묽어지는 매질(틱소트로피·전단박화)에 가둠 / ② 조절된 응집 — 일부러 floc을 만들어 cake를 막음.",
      "접촉각이 클수록 잘 안 젖음(소수성: 유황, 목탄, 스테아르산마그네슘). 계면활성제가 접촉각을 줄여 젖게 하지만, CMC의 15배 이상으로 넣으면 오히려 응집된다. 글리세린은 입자 틈에 들어가 물이 스며들게 돕는다.",
      "응집제 3가지 = 전해질, 계면활성제, 친수성 고분자. 전해질은 제타전위(절댓값)를 낮춰 입자 간 반발을 줄여 느슨하게 뭉치게 한다. 친수성 고분자는 보호콜로이드로 입자를 감싸 cake를 막는다.",
      "양전하 입자(차질산비스무스)에 음이온 KH₂PO₄를 넣으면: 처음엔 반발 커서 해교(cake) → 제타전위가 0 근처일때 최대 응집, F 최대 → 너무 넣어 음전하가 커지면 다시 해교·cake. 즉 전해질은 적당량이어야 한다.",
      "응집만으론 F가 1이 안 되어 보기 안 좋으니, CMC·카보폴·비검·트라가칸트·벤토나이트 같은 현탁화제를 함께 써서 floc이 천천히 가라앉게 한다. 전하가 반대면 배합금기가 생길 수 있다."
    ],
    "prof": [
      "응집제 세 가지 — 전해질, 계면활성제, 친수성 고분자. 전해질은 입자 간 반발력을 줄여 상대적으로 인력이 커지게해 뭉치게 한다.",
      "침강용적비가 1이 아니면 외관상 가치가 떨어지므로 CMC·카보폴·비검·트라가칸트·벤토나이트를 쓴다."
    ],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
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
      "계면활성제는 분산을 일으키는 습윤제로 작용하므로 현탁제를 응집시키는 물질로 사용할 수 없다.",
      "전해질 사용 시에 제타 전위를 증가시켜 결합력이 강한 구조가 형성되어 현탁제가 응집된다.",
      "친수성 고분자는 보호콜로이드로 작용해 분자들은 caking을 일으키는 경향이 적어진다."
    ],
    "answers": [
      0,
      4
    ],
    "answerText": "①, ⑤",
    "choiceNotes": {
      "0": "○ 유사소성·소성 + 틱소트로피를 가진 구조성 매질은 해교 입자를 가두고, 흔들면 묽어져 균일하게 재분산 (S15)",
      "1": "✕ 응집(flocculation) 원리를 적용 (S15)",
      "2": "✕ 습윤제·해교제로 작용하므로 농도 조절에 주의해서 응집제로 사용할 수 있다 (S17)",
      "3": "✕ 제타 전위를 감소시켜 느슨하게 배열된(약한) 구조 형성 (S17)",
      "4": "○ 친수성 고분자는 보호콜로이드로 입자를 피복 → caking 감소 (S17)"
    },
    "exp": [
      "📌 [최신판 용어 개정 참고] 2018년 기출 원문은 구판 번역('현탁제를 응결시키는...', '현탁제가 응결된다')으로 출제되었으나, 2026년 현행 강의·면허시험 국문 기준은 '응집(flocculation) = 가역적(느슨한 뭉침) / 응결·응고(aggregation·caking) = 비가역적(단단한 cake)'으로 구분합니다. 혼동을 막기 위해 문제·선지를 최신 기준인 '응집'으로 개정했습니다."
    ],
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
    "type": "multi",
    "stem": "현탁제 제조에 쓰이는 응집제 3종(전해질·계면활성제·친수성 고분자)에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "계면활성제는 농도가 CMC를 초과할 때만 습윤제로 작용하며, CMC 이하에서는 접촉각을 낮추지 못한다.",
      "친수성 고분자는 보호콜로이드로 작용하며 피복된 입자들은 케이킹(caking)을 일으키는 경향이 적어진다.",
      "이온성 계면활성제는 입자 표면에 흡착해 제타 전위를 조절함으로써 조절된 응집에 활용될 수 있다.",
      "친수성 고분자는 소성 흐름을 나타내고 현탁제 내부에서 물리적 안정성을 증가시킨다.",
      "전해질은 입자의 제타 전위(zeta potential)를 증가시켜 입자 간 반발력을 키움으로써 응집을 유도한다."
    ],
    "answers": [
      1,
      2,
      3
    ],
    "answerText": "2), 3), 4)",
    "choiceNotes": {
      "0": "✕ 계면활성제는 CMC 이하의 낮은 농도에서도 고체–액체 계면장력을 낮춰 습윤제로 작용함 (S16–17)",
      "1": "○ 친수성 고분자는 보호콜로이드로 입자를 감싸 caking 경향을 줄임 (S17)",
      "2": "○ 이온성 계면활성제는 표면 전하를 중화·조절해 조절된 응집에 쓰일 수 있음 (S17)",
      "3": "○ 친수성 고분자는 유사소성·소성 흐름으로 점도를 조절해 물리적 안정성을 높임 (S17)",
      "4": "✕ 전해질은 제타 전위를 감소시켜 반발 장벽을 낮춤으로써 느슨한 응집을 유도함 (S16)"
    },
    "exp": [
      "📌 [원문 보완 참고] 실제 2019년 복원본은 중복 선지 통합과 '(∆)' 표시로 4지선다 형태였던 것을 5지선다로 정비했습니다.",
      "📌 [최신판 용어 개정 참고] 2019년 기출 원문은 구판 번역('응결제 3가지', '계면활성제는 응결한다')으로 출제되었으나, 2026년 현행 강의·면허시험 국문 기준은 '응집(flocculation) = 가역적(느슨한 뭉침) / 응결·응고(aggregation·caking) = 비가역적(단단한 cake)'으로 구분합니다. 혼동을 막기 위해 문제·선지를 최신 기준인 '응집'으로 개정했습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "미복원 원문→심화 객관식",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch20_21_25",
    "ch": 20,
    "code": "21-25",
    "group": "물리적으로 안정한 현탁제 제조법 · 응집제(전해질/계면활성제/친수성 고분자)",
    "freq": 5,
    "ppt": "S15–19",
    "type": "multi",
    "stem": "현탁제의 제제설계에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "침강용적비(F)가 0에 가까울수록 침강층이 푹신하고 재분산이 쉬운 이상적인 응집계 현탁제이다.",
      "계면활성제는 고체–액체 접촉각을 낮춰 분산을 돕는 습윤제로 작용한다.",
      "전해질을 첨가하면 제타 전위가 증가해 결합력이 강한 구조가 형성되면서 현탁제가 해교된다.",
      "요변성(틱소트로피)을 나타내는 구조성 매질은 물리적으로 안정한 현탁제 제조에 사용할 수 있다.",
      "친수성 고분자는 입자 표면에 흡착해 보호콜로이드로 작용함으로써 케이킹 경향을 줄인다."
    ],
    "answers": [
      1,
      3,
      4
    ],
    "answerText": "2), 4), 5)",
    "choiceNotes": {
      "0": "✕ F = Vu/Vo는 1에 가까울수록(이상적으로 F=1) 푹신한 응집계이며, 0에 가까울수록 조밀한 해교계 (S7)",
      "1": "○ 계면활성제는 접촉각을 낮춰 입자를 적시는 습윤제이자 분산제로 작용 (S16–17)",
      "2": "✕ 전해질 첨가 → 제타 전위 감소 → 느슨한 구조 형성 → 현탁제가 응집됨 (S16)",
      "3": "○ 요변성 구조성 매질은 방치 시 높은 점도·흔들 시 낮은 점도를 보여 안정한 현탁제 설계의 핵심 방법 (S15)",
      "4": "○ 친수성 고분자는 보호콜로이드로 입자를 피복해 caking 경향을 감소시킴 (S17)"
    },
    "exp": [
      "📌 [원문 보완 참고] 실제 2021년 복원본에서 보기 4)·5)가 '(복원 X)'로 누락되어 있어, 현탁제 제제설계 핵심 개념(보호콜로이드·침강용적비 F)으로 5지선다를 완성했습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "미복원 원문→심화 객관식",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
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
      "0": "✕ 흔들면 쉽게 재현탁되는 것은 응집괴(floc). 해교된 입자는 단단한 케이크를 만든다 (S15)",
      "1": "○ 이상적 현탁화제 : 방치 시(낮은 전단) 고점도, 교반·따라낼 때(높은 전단) 저점도 → 유사소성 (S20)",
      "3": "○ 응집계는 큰 응집괴들이 함께 가라앉기 때문에 침강층과 위쪽 맑은 상층액 사이에 경계면이 뚜렷하게 형성됨 (S9)",
      "4": "✕ 응집계의 상층액은 맑다 (S9)",
      "2": "○ 이상적 현탁화제 : 방치 시(낮은 전단) 고점도, 교반·따라낼 때(높은 전단) 저점도 → 유사소성 (S20)"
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
      "1": "✕ 계면활성제는 분산(해교)을 일으키는 습윤제 → 그래서 응집제로 쓸 때 농도 조절이 필요",
      "2": "○ 전해질은 입자 간 전기적 장벽을 감소시켜 응집제로 사용 (S17)",
      "3": "✕ 제타포텐셜 감소 (S17)",
      "4": "✕ 그림 20-4 : (+)→(−)로 가는 동안 응집이 지속되어 F가 일정하게 유지, 충분히 (−)가 되어 다시 해교될 때 F가 감소 (S18)"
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
    "id": "ch20_19_4",
    "ch": 20,
    "code": "19-4",
    "group": "유동학적 고찰 · 이상적인 현탁화제",
    "freq": 1,
    "ppt": "S20",
    "type": "single",
    "stem": "현탁제의 구조화된 비히클(structured vehicle)로 널리 쓰이는 벤토나이트(bentonite)와 비검(Veegum)의 대표적인 유동학적 특성 2가지는?",
    "options": [
      "팽창성(dilatant)과 뉴턴(Newtonian)",
      "틱소트로피(thixotropy)와 유사소성(pseudoplastic)",
      "항복값이 0인 순수 뉴턴 흐름과 이장(syneresis)",
      "네거티브 틱소트로피와 팽창성(dilatant)",
      "뉴턴(Newtonian)과 소성(plastic) 없는 이상 유체"
    ],
    "answers": [
      1
    ],
    "answerText": "틱소트로피(thixotropy)와 유사소성(pseudoplastic) — 방치 시 겔 상태, 교반 시 흐름을 보임",
    "choiceNotes": {
      "0": "✕ 팽창성은 전단 시 점도 증가, 뉴턴은 점도 일정",
      "1": "○ 벤토나이트·비검은 방치 시 겔(고점도), 교반 시 졸(저점도)로 변하고 시간 의존적 회복을 보이는 틱소트로피·유사소성 특성",
      "2": "✕ 뉴턴 유체가 아님",
      "3": "✕ 반대 특성",
      "4": "✕ 비뉴턴 유체임"
    },
    "exp": [
      "벤토나이트·비검(Veegum)은 틱소트로피이면서 유사소성인 현탁화제 → 가만히 두면 겔처럼 굳어 입자를 붙잡고, 흔들면(전단↑) 점도가 떨어져 흐른다 (S20).",
      "비교: 트라가칸트·알긴산나트륨·CMC-Na는 유사소성(전단박화)만, 글리세린은 뉴턴성이라 부적합."
    ],
    "conceptNote": [],
    "easy": [
      "이상적인 현탁화제 = 가만히 두면 걸쭉(높은 점도), 흔들거나 따를 때 묽음(낮은 점도) = 전단박화. 유사소성(트라가칸트, 알긴산나트륨, CMC-Na) + 틱소트로피(벤토나이트, 비검)이면 방치 시 겔, 흔들면 흐름."
    ],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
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
      "1": "✕ 열역학적으로 불안정",
      "2": "✕ 유상이 소구로 물에 분산된 것은 o/w",
      "3": "○ 물로 희석해서 잘 섞이면 바깥이 물 → o/w (희석 시험, S23)",
      "4": "✕ 경구 투여로 흡수율을 높이는 것은 o/w 유제"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [
      "o/w = 물 속에 기름 방울(내상 = 기름, 외상 = 물) → 내복용 대부분(위장관액이 물이라서). w/o = 기름 속에 물 방울 → 외용(피부 보습감이 좋음). 어느 쪽이 될지는 부피가 아니라 유화제가 결정한다.",
      "판별법은 모두 \"바깥 상(연속상)이 무엇인가\"를 보는 것: 수용성 염료가 퍼지면, 물로 희석되면, 전류가 흐르면 → 바깥이 물 → o/w."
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
    "type": "multi",
    "stem": "유제(emulsion)의 대표적인 두 형태(o/w형과 w/o형)에 대한 비교 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "정맥주사용 지방유제는 혈액과 혼화되어야 하므로 w/o형으로 제조한다.",
      "o/w형 유제는 기름이 분산상, 물이 연속상이어서 물로 쉽게 희석할 수 있다.",
      "Bancroft 법칙에 따라 고HLB 친수성 유화제는 o/w형을, 저HLB 친유성 유화제는 w/o형을 형성하기 쉽다.",
      "w/o형 유제는 물이 분산상, 기름이 연속상이어서 전기전도도가 매우 낮다.",
      "w/o형 유제는 외상이 기름이므로 수용성 색소를 떨어뜨리면 전체에 빠르게 확산된다."
    ],
    "answers": [
      1,
      2,
      3
    ],
    "answerText": "o/w형(수중유형) : 유상이 소구(분산상)로 연속상인 물에 분산 — 내복·외용, 고HLB 유화제 / w/o형(유중수 형) : 수상이 소구로 연속상인 기름에 분산 — 외용, 저HLB 유화제",
    "choiceNotes": {
      "0": "✕ 정맥주사용 유제(프로포폴 등)는 반드시 외상이 물인 o/w형",
      "1": "○ o/w형은 외상이 물이므로 물로 희석 가능",
      "2": "○ Bancroft 법칙: 유화제가 더 잘 녹는 상이 연속상(외상)이 됨",
      "3": "○ w/o형은 외상이 기름(부도체)이므로 전기전도도가 매우 낮음",
      "4": "✕ 수용성 색소는 외상이 물인 o/w형에서 전체로 확산됨"
    },
    "exp": [
      "o/w(수중유형): 유상이 소구(분산상), 물이 연속상 → 내복용 대부분 + 외용, HLB 9~12 유화제 (S22, S27)",
      "w/o(유중수형): 수상이 소구(분산상), 기름이 연속상 → 외용, HLB 3~6 유화제.",
      "판별: 수용성 염료가 퍼지거나, 물로 희석되거나, 전류가 흐르면 o/w (S23)."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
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
      "0": "✕ 유제는 열역학적으로 불안정 — 유화제가 있어야 안정화 (S22)",
      "1": "✕ 물은 연속상",
      "2": "✕ 정맥투여 가능",
      "3": "○ 친수성 콜로이드도 계면장력을 낮추긴 하지만 크게 저하시키지는 않는다(S28). 족보에서는 \"감소 효과가 있긴함\"으로 ○ 처리."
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
    "id": "ch20_19_5",
    "ch": 20,
    "code": "19-5",
    "group": "유제의 정의 · o/w vs w/o · 유화제 · 판별법",
    "freq": 7,
    "ppt": "S22–23",
    "type": "multi",
    "stem": "유제(emulsion)의 특성과 판별법에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "수용성 염료를 가했을 때 연속상 전체가 균일하게 염색되면 유중수(w/o)형 유제이다.",
      "수상이 분산상인 w/o형 유제는 기름 맛을 차폐하므로 주로 내복용으로 사용된다.",
      "유제에 물을 가했을 때 쉽게 희석되면 수중유(o/w)형 유제이다.",
      "유제를 구성하는 두 액상 중 한 액상은 극성이고, 다른 액상은 비교적 비극성이다.",
      "유제는 두 액상이 균일하게 섞여 있어 열역학적으로 안정하다."
    ],
    "answers": [
      2,
      3
    ],
    "answerText": "3), 4)",
    "choiceNotes": {
      "0": "✕ 수용성 염료가 연속상 전체로 퍼지는 것은 외상이 물인 o/w형 유제",
      "1": "✕ 내복용으로 주로 쓰이는 것은 외상이 물인 o/w형 유제(기름 맛 차폐). w/o형은 주로 외용제",
      "2": "○ 연속상이 물인 o/w형 유제는 물로 쉽게 희석됨",
      "3": "○ 유제는 서로 섞이지 않는 극성 액상(수상)과 비극성 액상(유상)으로 구성됨",
      "4": "✕ 유제는 계면장력·계면자유에너지 때문에 열역학적으로 불안정함 (S22)"
    },
    "exp": [
      "📌 [원문 보완 참고] 실제 2019년 복원본은 4지선다와 복원 메모 문구가 포함되어 있어, 유제 판별(염료법) 선지를 보강해 5지선다로 정리했습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "미복원 원문→심화 객관식",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch20_21_26",
    "ch": 20,
    "code": "21-26",
    "group": "유제의 정의 · o/w vs w/o · 유화제 · 판별법",
    "freq": 7,
    "ppt": "S22–23",
    "type": "multi",
    "stem": "유제(emulsion)에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "HLB 값이 3~6인 친유성 유화제를 사용하면 주로 수중유(o/w)형 유제가 형성된다.",
      "난용성 약물을 유제로 경구투여하면 생체 내 흡수를 높일 수 있다.",
      "적절히 설계된 유제는 정맥주사(정맥투여)로 사용할 수 있다.",
      "유제는 계면자유에너지가 낮아 열역학적으로 안정한 분산계이다.",
      "수중유(o/w)형 유제는 유상이 연속상이고 수상이 분산상으로 존재한다."
    ],
    "answers": [
      1,
      2
    ],
    "answerText": "2), 3)",
    "choiceNotes": {
      "0": "✕ HLB 3~6은 유중수(w/o)형 유화제, HLB 9~12가 수중유(o/w)형 유화제 (S27)",
      "1": "○ 난용성 약물을 기름에 녹여 o/w 유제로 경구투여하면 용해·흡수율이 증가함",
      "2": "○ 프로포폴(디프리반)·지방유제처럼 정맥 주사용 유제가 존재함 (S2–3)",
      "3": "✕ 일반 유제는 계면적이 커서 열역학적으로 불안정함 (S22)",
      "4": "✕ 반대: o/w형 유제는 기름(유상)이 분산상, 물(수상)이 연속상"
    },
    "exp": [
      "📌 [원문 보완 참고] 실제 2021년 복원본에서 보기 1) 누락 및 보기 2) 'o/w … (복원 미흡)'이었던 부분을 실전 5지선다로 완성했습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "미복원 원문→심화 객관식",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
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
      "3": "✕ 친수성 콜로이드는 계면장력을 크게 저하시키지 않음 (S28)",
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
      "1": "○ 유중수형(w/o) = 분산상 수상, 연속상 유상 (S22)",
      "2": "✕ o/w 제조에는 o/w(고HLB) 유화제 — Bancroft 법칙",
      "3": "✕ 정맥주사 가능"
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
    "id": "ch20_14_14",
    "ch": 20,
    "code": "14-14",
    "group": "응집력 > 부착력 · 유화제 3종(단분자막/다분자막/고체입자막) · HLB · Bancroft",
    "freq": 6,
    "ppt": "S24–28",
    "type": "multi",
    "stem": "유화와 관련된 설명 중 옳은 것을 모두 고르시오.\n(가) 서로 섞이지 않는 두 액체는 각 액체의 분자간 응집력이 두 액체 간 부착력보다 작기 때문이다.\n(나) HLB가 9~12이면 o/w형, 3~6이면 w/o형 emulsion이 형성된다.\n(다) 계면활성제는 기름/물의 계면에 흡착되어 1분자막을 형성하여 계면장력을 감소시킨다.\n(라) 수화된 친액성 콜로이드와 미세하게 분배된 고체 미립자들은 유화제와 같은 역할을 한다.",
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
      "(가) ✕ 응집력이 부착력보다 크기 때문",
      "(나) ○ HLB 9~12 → o/w, 3~6 → w/o (S27)",
      "(다) ○ 계면활성제는 기름/물 계면에 흡착해 단분자막 → 계면장력 감소 (S24, S26)",
      "(라) ○ 친수성 콜로이드(다분자막)와 미세 고체 입자(입자막)도 유화제 역할 (S24, S28)",
      "→ 나·다·라가 옳으므로 ④."
    ],
    "conceptNote": [],
    "easy": [
      "물과 기름이 갈라지는 이유 = 같은 분자끼리 당기는 힘(응집력) > 서로 다른 분자끼리 당기는 힘(부착력). 방울로 쪼개면 계면적이 폭증해 다시 합쳐지려 하므로 방울을 막으로 감싸는 유화제가 필요.",
      "유화제 3종 = 계면활성제(단분자막) / 친수성 콜로이드(다분자막) / 미세 고체 입자(입자막) — 공통점은 \"막을 만든다\".",
      "계면장력을 낮추는 것보다 방울을 단분자막으로 감싸 합일을 막는 것이 더 중요. 실제로는 친수성 유화제(수상) + 소수성 유화제(유상)를 섞어 촘촘한 복합막을 만든다.",
      "Tween(친수성) + Span(친유성), 둘 다 비이온성. 섞는 비율로 HLB를 맞춘다: HLB 9~12 → o/w, 3~6 → w/o.",
      "Bancroft 법칙: 유화제가 더 잘 녹는 쪽이 연속상(바깥)이 된다 → 물에 잘 녹는 높은 HLB = o/w.",
      "친수성 콜로이드(아카시아, 젤라틴)는 계면장력은 별로 못 낮추지만 두꺼운 다분자막 + 점도 증가로 안정화, o/w를만든다. 고체 입자는 물에 잘 젖으면 o/w, 기름에 잘 젖으면 w/o."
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
    "type": "single",
    "stem": "유화제(emulsifier)를 계면 막 형성 기전에 따라 3가지로 분류한 것으로 옳은 것은?",
    "options": [
      "전해질(이중층막), 소수성 고분자(결정막), 활택제(윤활막)",
      "용해제(단분자막), 침전제(다분자막), 흡착제(입자막)",
      "계면활성제(다분자막), 친수성 콜로이드(단분자막), 미세 고체 입자(공유결합막)",
      "음이온성(단분자막), 양이온성(이중막), 비이온성(삼중막)",
      "계면활성제(단분자막), 친수성 콜로이드(다분자막), 미세 고체 입자(입자막)"
    ],
    "answers": [
      4
    ],
    "answerText": "① 계면활성제 (단분자막) ② 친수성 콜로이드 (다분자막) ③ 미세한 고체 입자 (입자막)",
    "choiceNotes": {
      "0": "✕ 유화제 분류가 아님",
      "1": "✕ 유화제 3분류가 아님",
      "2": "✕ 단분자막과 다분자막이 서로 뒤바뀜",
      "3": "✕ 이온성 분류는 계면활성제 하위 분류이며 막 종류와 무관",
      "4": "○ 유화제 3분류: ① 계면활성제(단분자막) ② 친수성 콜로이드(다분자막, 아카시아·젤라틴) ③ 미세 고체 입자(입자막, 벤토나이트·수산화마그네슘)"
    },
    "exp": [
      "공통점 : 모두 분산된 입자 주위에 막을 형성해 합일을 방지 (S24)"
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch20_19_6",
    "ch": 20,
    "code": "19-6",
    "group": "응집력 > 부착력 · 유화제 3종(단분자막/다분자막/고체입자막) · HLB · Bancroft",
    "freq": 6,
    "ppt": "S24–28",
    "type": "multi",
    "stem": "유화제와 유화 이론에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "친수성 콜로이드는 수중유(o/w)형 유적 주위에 다분자막을 형성하여 합일을 방지한다.",
      "유층 및 수층 모두에 젖는 미세하게 분배된 고체 입자들은 유화제와 같은 역할을 한다.",
      "Bancroft의 법칙에 따르면 유화제가 덜 녹는 상이 유제의 연속상(외상)이 된다.",
      "계면활성제는 단일 성분만 사용할 때보다 친수성·소수성 유화제를 조합할 때 더 견고한 계면막을 형성한다.",
      "계면활성제는 계면에 흡착되어 다분자막을 형성함으로써 계면장력을 감소시킨다."
    ],
    "answers": [
      0,
      1,
      3
    ],
    "answerText": "1), 2), 4)",
    "choiceNotes": {
      "0": "○ 친수성 콜로이드는 o/w 유적 주위에 견고한 다분자막을 형성해 합일을 막음 (S24, S28)",
      "1": "○ 유층·수층 모두에 젖는 미세 고체 입자는 계면에 고체입자막을 만들어 유화제로 작용 (S28)",
      "2": "✕ 반대: Bancroft 법칙에 따르면 유화제가 더 잘 녹는 상이 연속상(외상)이 됨 (S27)",
      "3": "○ 수상 친수성 + 유상 소수성 유화제를 조합하면 계면에 복합체막이 형성되어 안정성 증가 (S26)",
      "4": "✕ 계면활성제는 단분자막(단분자층)을 형성함. 다분자막은 친수성 콜로이드 (S24, S28)"
    },
    "exp": [
      "📌 [원문 보완 참고] 실제 2019년 복원본에서 '~에 다분자막', 'Bancroft의 법칙 (복원 미흡)'으로 생략되어 있던 선지를 완전한 문장으로 복원·확장했습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "미복원 원문→심화 객관식",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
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
      "0": "✕ 계면활성제는 친수성 머리가 물쪽·소수성 꼬리가 기름쪽을 향하며 계면에 1층짜리 '단분자막'을 형성해 계면장력을 크게 낮춤 (S24, S28)",
      "1": "○ 미세 고체 입자는 두 액상 계면에 흡착해 입자 주위에 막 형성 (S24)",
      "3": "○ 친수성 콜로이드는 계면장력을 크게 저하시키지 않는다 (S28)",
      "2": "✕ 친수성 콜로이드(아카시아·젤라틴 등)는 유적 주위를 여러 겹 감싸는 '다분자막'을 형성해 물리적 장벽으로 합일을 막음 (S24, S28)",
      "4": "✕ 반대: Bancroft 법칙에 따르면 유화제가 더 잘 녹는 상이 분산상이 아니라 바깥쪽 '연속상(외상)'이 됨 (S27)"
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
      "1": "✕ 계면장력을 크게 저하시키지 않는다",
      "2": "○ 고체 입자 → 계면 흡착, 입자 주위 막 (S24)",
      "3": "✕ 응집력 > 부착력",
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
    "type": "multi",
    "stem": "유제와 유화제에 관한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "유화제의 HLB 값이 높으면 유중수(w/o)형, 낮으면 수중유(o/w)형 유제가 형성된다.",
      "계면활성제는 기름과 물의 계면에 흡착해 다분자막(다중막)을 형성한다.",
      "친수성 콜로이드는 계면활성제와 달리 계면장력을 크게 떨어뜨리지 않는다.",
      "유제 제조 시 한 가지 유화제보다 여러 종류의 유화제를 조합해 사용하는 것이 유리하다.",
      "유층과 수층 모두에 젖는 미세한 고체 입자는 계면에 흡착해 입자막을 형성함으로써 합일을 방지한다."
    ],
    "answers": [
      2,
      3,
      4
    ],
    "answerText": "3), 4), 5)",
    "choiceNotes": {
      "0": "✕ 반대: HLB 높음(9~12) → o/w형, HLB 낮음(3~6) → w/o형 (S27)",
      "1": "✕ 계면활성제는 단분자막을 형성함. 다분자막을 형성하는 것은 친수성 콜로이드 (S28)",
      "2": "○ 친수성 콜로이드는 계면장력 저하보다 다분자막 형성·점도 증가로 안정화함 (S28)",
      "3": "○ 친수성·소수성 유화제를 조합하면 계면에 견고한 복합체막을 형성할 수 있음 (S26)",
      "4": "○ 유층·수층 모두에 젖는 미세 고체 입자가 계면에 입자성 필름을 만들어 합일을 막음 (S28)"
    },
    "exp": [
      "📌 [원문 보완 참고] 실제 2025년 복원본에서 보기 1) '~ 다중막' 및 보기 5) '(복원 불확실)'로 불완전했던 문장을 강의자료(S28) 기준으로 정비했습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "미복원 원문→심화 객관식",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch20_25_8",
    "ch": 20,
    "code": "25-8",
    "group": "응집력 > 부착력 · 유화제 3종(단분자막/다분자막/고체입자막) · HLB · Bancroft",
    "freq": 6,
    "ppt": "S24–28",
    "type": "multi",
    "stem": "유화제의 작용 기전에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "HLB 값이 3~6 범위인 유화제는 주로 수중유(o/w)형 유제 형성에 사용된다.",
      "유층 및 수층 모두에 젖는 미세하게 분배된 고체 입자는 계면에 모여 합일을 방지한다.",
      "친수성 콜로이드는 계면장력을 크게 저하시키지 않고 다분자막으로 합일을 막는다.",
      "안정한 유제를 만들기 위해 한 가지보다 여러 종류의 유화제를 조합해 사용한다.",
      "계면활성제는 유적 주위에 다분자층을 형성해 유제를 안정화한다."
    ],
    "answers": [
      1,
      2,
      3
    ],
    "answerText": "2), 3), 4)",
    "choiceNotes": {
      "0": "✕ HLB 3~6은 w/o형 유화제이며, o/w형은 HLB 9~12 범위 (S27)",
      "1": "○ 미세 고체 입자가 계면에 농축되어 입자성 필름을 형성해 합일 방지 (S28)",
      "2": "○ 친수성 콜로이드는 계면장력을 크게 저하시키지 않음 (S28)",
      "3": "○ 여러 유화제를 조합해 계면에 복합체막을 형성함 (S26)",
      "4": "✕ 계면활성제는 단분자막(단분자층)을 형성함 (S28)"
    },
    "exp": [
      "📌 [원문 보완 참고] 실제 2025년 복원본에서 보기 5)가 '(복원 X)'로 누락되어 있어, HLB 핵심 함정 선지로 5지선다를 완성했습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "미복원 원문→심화 객관식",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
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
      "2": "✕(틀린 서술 → 정답) 마이크로에멀전 입자 크기는 1~100 nm 단위",
      "3": "○(옳은 서술) o/w형 또는 w/o형 모두 가능 (S30)",
      "4": "✕(틀린 서술 → 정답) 난용성 약물 봉입 시 가용화로 생체이용률이 증가함"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [
      "다중 에멀젼(w/o/w): 물방울을 품은 기름방울이 다시 물에 떠 있는 구조 → 안쪽 물방울에 약을 가둬 바깥으로 새는 것을 줄인다.",
      "마이크로에멀젼은 보조계면활성제(예: pentanol)를 함께 써야 투명하고 안정하게 만들어진다.",
      "3상 평형도(물·기름·계면활성제 삼각 그래프)에서 마이크로에멀젼이 생기는 영역(ME region)을 찾아 그 조성으로만든다.",
      "나노에멀젼은 작아서 크리밍·침강·합일은 잘 안 일어나지만, 작은 방울이 녹아 큰 방울로 옮겨가는 Ostwald 숙성이 주된 불안정 기전이다."
    ],
    "prof": [
      "마이크로에멀젼은 이름은 \"마이크로\"지만 액적 크기 단위는 나노미터 — \"시험 보게 해도 잘 모를 가능성이 높아요\".",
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
      "2": "✕ 이름과 달리 nm 단위(1~100 nm)",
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
      "0": "✕ 마이크로에멀전은 계면장력을 거의 0에 가깝게 낮춰야 하므로 계면활성제와 보조계면활성제(co-surfactant)가 필수 (S30)",
      "4": "○ 난용성 약물 봉입 시 생체이용률 증가 (S31)",
      "1": "✕ 마이크로에멀전은 일반 유제·나노에멀전과 달리 자발적으로 형성되며 '열역학적으로 안정'함 (S30, S32)",
      "2": "✕ 입자 크기가 가시광선 파장보다 훨씬 작아 빛을 거의 산란하지 않으므로 '투명'하게 보임 (S30)",
      "3": "✕ 마이크로에멀전의 입자 크기는 1~100 nm 수준(이름은 마이크로지만 실제 크기는 나노 스케일) (S30)"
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
    "choiceNotes": {
      "0": "○ 마이크로에멀전은 입자가 가시광선 파장보다 작아 빛을 거의 산란하지 않으므로 투명함 (S30)",
      "1": "○ 일반 유제·나노에멀전과 달리 계면장력이 극도로 낮아 열역학적으로 안정함 (S30, S32)",
      "2": "○ 이름은 마이크로지만 실제 입자 크기는 1~100 nm 단위 (S30)",
      "3": "○ 계면활성제 조성에 따라 수중유(o/w)형과 유중수(w/o)형 모두 제조 가능 (S30)",
      "4": "○ 난용성 약물을 가용화해 용해도와 생체이용률을 높이는 제제로 활용됨 (S31)"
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
      "나노에멀전은 자기조립과 같이 외부에서 에너지를 가해주지 않아도 자발적으로 형성된다.",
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
      "1": "✕ 에너지를 가하지 않아도 자발적으로 형성되는 것은 마이크로에멀젼. 나노에멀젼은 고압 균질화·초음파 등 에너지 투입 필요 (S33)",
      "2": "○ 난용성 약물 용해도·생체이용률↑ (S31)",
      "3": "✕ 교재에서 \"광학적으로 투명하며 등방성\"은 마이크로에멀젼의 정의로 서술 (S30). 나노에멀젼은 투명하지만 열역학적으로 불안정한 분산계.",
      "4": "○ 다중 에멀전(w/o/w, o/w/o)은 내상 약물을 외상으로 서서히 방출하거나 보호할 수 있어 방출 제어·지속·표적 전달에 활용됨 (S30)"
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
    "id": "ch20_14_10",
    "ch": 20,
    "code": "14-10",
    "group": "유제 불안정화 4가지 · 크리밍과 Stokes 법칙 · 안정화 인자",
    "freq": 10,
    "ppt": "S34–37",
    "type": "single",
    "stem": "비중 0.90인 광유(평균 지름 d = 5 μm)가 비중 1.05, 점도 η = 0.50 P인 수상에 분산된 o/w형 유제의 크리밍 속도(g = 981 cm/s², 아래 방향 양수)는?",
    "options": [
      "−8.18 × 10⁻⁶ cm/s",
      "−1.64 × 10⁻⁵ cm/s",
      "+4.09 × 10⁻⁶ cm/s (하향 침강)",
      "−4.09 × 10⁻⁶ cm/s (상향 크리밍)",
      "−4.09 × 10⁻⁴ cm/s"
    ],
    "answers": [
      3
    ],
    "answerText": "−4.08 × 10 −6 cm/s (음수 = 상향 크리밍)",
    "choiceNotes": {
      "0": "✕ 분모 18 대신 9를 쓴 계산 실수",
      "1": "✕ d = 10 μm일 때의 값(지름 2배 → 속도 4배)",
      "2": "✕ 부호 함정: 내상(0.90) < 외상(1.05)이므로 음수(상향 크리밍)",
      "3": "○ d = 5×10⁻⁴ cm → v = (5×10⁻⁴)²×(0.90−1.05)×981 / (18×0.50) ≈ −4.09×10⁻⁶ cm/s (음수 = 상향)",
      "4": "✕ μm → cm 단위 환산 오류(10⁻⁴ 대신 10⁻³)"
    },
    "exp": [
      "v = d 2 (ρs − ρo )g / 18ηo = (5 × 10 −4) 2 × (0.90 − 1.05) × 981 / (18 × 0.5) v = −4.08 × 10 −6 cm/s ≈ −0.35 cm/day d는 cm 단위로 환산(5 μm = 5 × 10 −4 cm), g = 981 cm/s 2 , ρs = 분산상(기름) 0.90, ρo = 연속상(물) 1.05",
      "속도가 음(−)인 것은 분산상 밀도 < 연속상 밀도 → 기름방울이 위로 떠오르는 상향 크리밍(o/w)을 뜻함 (S36)",
      "크리밍 속도 감소 : 점도증가제로 ηo↑, 균질화로 d↓, 밀도차 줄이기"
    ],
    "conceptNote": [],
    "easy": [
      "불안정화 4가지: 응집(뭉침, 막은 그대로) → 크리밍(위/아래로 분리, 흔들면 복원) → 합일(방울끼리 합쳐짐, 비가역) → 파괴(완전 분리). 따로 Ostwald 숙성(작은 방울 → 큰 방울).",
      "크리밍 방향 = Stokes 식의 밀도 차 부호: o/w(기름이 물보다 가벼움) → 위로 뜸(상향, 속도 음수), w/o → 아래로.",
      "크리밍 줄이기: 점도증가제(후화제), 방울 크기↓(균질화), 두 상의 밀도를 같게(온도 때문에 어려움).",
      "크리밍 = 가역(흔들면 복원), 파괴 = 비가역(막이 깨져 합쳐짐).",
      "안정화 인자 4가지 중 유화제 막이 가장 중요. 입자가 작다고·점도가 높다고 무조건 안정하지 않고 \"최적값\"이 있다. 상용적비는 50:50 근처가 가장 안정(2차적 영향)."
    ],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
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
      "0": "○ 안정화 인자 4가지 = 입자 크기, 점도, 상용적비, 유화제 (S37)",
      "1": "○ 유화제(계면활성제)는 그중 가장 중요한 인자 — 계면 막의 물리적 성질 (S37)",
      "4": "✕ 안정화 인자는 입자 크기, 점도, 상용적비, 유화제",
      "3": "○ 안정화 인자 4가지 = 입자 크기, 점도, 상용적비, 유화제 (S37)",
      "2": "○ 유화제(계면활성제)는 그중 가장 중요한 인자 — 계면 막의 물리적 성질 (S37)"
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
    "type": "multi",
    "stem": "유제의 전상(phase inversion) 현상과 제조적 의의에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "전상은 항상 열역학적으로 불가역적인 파괴(breaking)이므로 제조 공정에는 절대 활용할 수 없다.",
      "제조 과정에서 의도적으로 전상을 거치면 매우 미세하고 균일한 액적(나노에멀전 등)을 얻을 수 있다.",
      "조건 변화(온도, 상 부피비, 전해질 첨가 등)에 따라 o/w형이 w/o형으로 또는 그 반대로 바뀌는 현상이다.",
      "다가 양이온(Ca²⁺ 등)을 1가 비누(Na-oleate)로 안정화된 o/w 유제에 넣으면 w/o형으로 전상될 수 있다.",
      "비이온성 유화제를 쓴 o/w 유제를 상전이온도(PIT) 이상으로 가열하면 친수성이 줄어 w/o형으로 전상될 수 있다."
    ],
    "answers": [
      1,
      2,
      3,
      4
    ],
    "answerText": "전상(phase inversion) : 유제가 조건 변화에 따라 그 형이 변하는 현상 (o/w ↔ w/o)",
    "choiceNotes": {
      "0": "✕ 전상은 제조에 적극 활용되며, 단순 파괴(breaking/coalescence)와 구분됨",
      "1": "○ PIT 전상법은 저에너지로 미세 유적을 얻는 대표 제조법",
      "2": "○ 전상의 정확한 정의 (o/w ↔ w/o)",
      "3": "○ Na-oleate(o/w) + Ca²⁺ → Ca-oleate(친유성, w/o)로 전상",
      "4": "○ 온도 상승 → PEO 사슬 탈수 → 친유성 증가 → PIT 이상에서 w/o 전상"
    },
    "exp": [
      "제조적 의의 : 제조 중 전상을 조절하면 흔히 더 우수한(미세하고 균일한) 제품을 만들 수 있지만, 제조 중·후에 다른 인자(온도, 전해질, 상용적비 등)에 의해 의도치 않게 전상이 일어나는 것은 곤란하다.",
      "분산상 부피분율이 약 0.74를 넘으면 전상이 일어남 (S39)"
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch20_15__",
    "ch": 20,
    "code": "15-?",
    "group": "유제 불안정화 4가지 · 크리밍과 Stokes 법칙 · 안정화 인자",
    "freq": 10,
    "ppt": "S34–37",
    "type": "single",
    "stem": "유제에서 분산 액적이 밀도차로 인해 상부 또는 하부에 농축되는 가역적 현상 (A)와, Stokes 식에 따라 외상의 점도를 높여 이를 억제하기 위해 넣는 첨가제 (B)는?",
    "options": [
      "(A) 오스트발트 숙성 — (B) 활택제(lubricant)",
      "(A) 합일(coalescence) — (B) 유동화제(glidant)",
      "(A) 크리밍(creaming) — (B) 후화제/점도증가제(thickening agent)",
      "(A) 전상(phase inversion) — (B) 붕해제(disintegrant)",
      "(A) 크리밍(creaming) — (B) 가소제(plasticizer)"
    ],
    "answers": [
      2
    ],
    "answerText": "(a) 크리밍(creaming) (b) 후화제(점도증가제, thickening agent)",
    "choiceNotes": {
      "0": "✕ 오스트발트 숙성은 용해도 차이에 의한 입자 성장",
      "1": "✕ 합일은 비가역적 액적 융합, 유동화제는 분말용 첨가제",
      "2": "○ 밀도차에 의한 가역적 농축 = 크리밍, 외상 점도(η)를 높여 억제 = 후화제(점도증가제)",
      "3": "✕ 전상은 상 반전, 붕해제는 정제용 첨가제",
      "4": "✕ 가소제는 고분자 필름 Tg 저하용"
    },
    "exp": [
      "※ 2015 원본에서 문항 번호가 복구되지 않은 문제입니다.",
      "(a) 중력 때문에 분산된 입자·floc이 위나 아래로 분리되는 현상 = 크리밍(creaming), 흔들면 복원되는 가역 과정(S34, S36)",
      "(b) Stokes 식의 분모(점도)를 키우면 속도가 느려지므로 점도증가제(후화제, thickening agent) — methylcellulose, tragacanth, sodium alginate (S36)"
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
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
      "0": "✕ creaming은 가역적",
      "3": "○ Stokes 법칙 v ∝ d 2 → 균질화로 입자 크기 감소 (S36)",
      "4": "○ 마이크로에멀젼은 투명 (S30)",
      "1": "✕ ternary(3상) phase diagram",
      "2": "✕ 형이 바뀌는 것은 전상(phase inversion)"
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
      "1": "○ 전상은 제조 단계에서 일부러 이용하면 좋은 제품이 되지만, 제조 중·후에 다른 인자로 일어나면 불안정의 징후라 곤란",
      "2": "○ 파괴(breaking)는 막이 깨져 합쳐진 것이라 비가역 (S37)",
      "3": "○ 크리밍 속도↓ → 점도증가제(후화제) (S36)",
      "4": "✕ 다분자막, 계면장력을 크게 감소시키지 않음"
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
      "2": "✕ 후화제는 크리밍 속도를 감소",
      "4": "○ 안정화 인자 = 입자 크기, 점도, 상용적비, 유화제 (S37)",
      "3": "✕ breaking은 비가역"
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
      "0": "✕ 분산상 밀도 < 연속상 밀도 → 상향 크리밍",
      "2": "○ 크리밍 = 가역 (S34)",
      "3": "○ 전상은 제조 후 외부 요인으로 일어나면 곤란",
      "4": "○ 안정화 인자 4가지 (S37)",
      "1": "✕ 크리밍 속도 감소"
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
    "stem": "유제의 물리적 안정성에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "전상(phase inversion)은 제조 중 또는 보관 중에 외부 요인으로 예기치 않게 발생하면 곤란하다.",
      "파괴(breaking)는 액적들이 합일해 상이 분리된 상태이지만, 부드럽게 흔들면 원래 유제로 쉽게 재분산된다.",
      "크리밍 속도를 감소시키기 위해 연속상의 점도를 높이는 점도증가제를 사용할 수 있다.",
      "분산상 액적의 입자 크기가 증가할수록 크리밍이 느려져 유제의 안정성이 증가한다.",
      "상향 크리밍은 분산상의 밀도가 연속상의 밀도보다 작을 때(주로 o/w형 유제) 발생한다."
    ],
    "answers": [
      0,
      2,
      4
    ],
    "answerText": "1), 3), 5)",
    "choiceNotes": {
      "0": "○ 의도하지 않은 전상이 제조·보관 중 일어나면 제형이 변질되어 곤란함 (S34)",
      "1": "✕ 파괴(breaking)는 비가역적 상분리로, 단순 교반으로는 재분산되지 않음. 흔들어 복원되는 것은 크리밍·응집 (S34)",
      "2": "○ Stokes 법칙에 따라 연속상 점도(η)를 높이면 크리밍 속도가 감소함 (S36)",
      "3": "✕ Stokes 법칙상 속도는 r²에 비례하므로 입자 크기가 커질수록 크리밍 속도↑·안정성↓ (S35–36)",
      "4": "○ 분산상 밀도 < 연속상 밀도이면 액적이 위로 뜨는 상향 크리밍 발생 (주로 o/w형, S35)"
    },
    "exp": [
      "📌 [원문 보완 참고] 실제 2024년 복원본에서 보기 1)의 '(w/o)' 오기 및 보기 3) '응집괴를 재분산시키는 ~' 미완성 문장을 강의자료(S34–36) 기준으로 바로잡았습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "미복원 원문→심화 객관식",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch20_25_9",
    "ch": 20,
    "code": "25-9",
    "group": "유제 불안정화 4가지 · 크리밍과 Stokes 법칙 · 안정화 인자",
    "freq": 10,
    "ppt": "S34–37",
    "type": "multi",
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
      "1": "✕ 점도증가제는 연속상의 점도(η)를 높여 Stokes 법칙(v ∝ 1/η)에 따라 크리밍 속도를 '감소'시킴 (S36)",
      "3": "○ Ostwald 숙성 = 작은 입자가 녹아 사라지고 큰 입자가 성장 (S34)",
      "4": "✕ 응집이 합일의 전조 현상이다. 파괴(breaking)는 합일의 최종 결과(완전한 상분리). (S34)",
      "2": "✕ 파괴(breaking)는 액적 막이 터져 완전히 상분리된 상태이므로 흔들어도 원래대로 돌아가지 않는 '비가역적' 현상 (S34)"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "복원 추정",
    "verified": "미복원 선지 포함",
    "ungradable": false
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
      "4": "✕(틀린 서술 → 정답) 수분을 흡수해 유제가 되는 것은 유질성 기제가 아니라 흡수 기제",
      "0": "○(옳은 서술) 하이드로겔은 콜로이드 분산 또는 수용성 유기·무기 성분을 포함",
      "3": "○(옳은 서술) 유제형 기제는 유질성 기제보다 물에 대한 친화력이 높음"
    },
    "exp": [
      "※ ①~④는 7판 교재(유기겔·하이드로겔 분류) 기준 서술이라 현 강의자료와 표현이 다를 수 있습니다.",
      "📌 [8판 개정 참고] 2014년 기출은 구판(7판) 반고체 분류(오르가노겔·유화기제=흡수기제 포함) 기준으로 출제되었습니다. 최신 8판·현행 강의는 연고 기제를 유지성·흡수·수세성·수용성 4종으로 구분하므로, 원문 보기 맥락을 유지하되 8판 분류 차이를 함께 확인하세요."
    ],
    "conceptNote": [],
    "easy": [
      "크림: w/o = 콜드크림, o/w = 배니싱 크림. 바깥이 물인 o/w가 물로 더 잘 씻긴다. 겔은 물이 많아 세균이 잘 자라므로 방부제(약 0.1%)가 필요.",
      "흡수 기제 = 원래 물이 없지만 물을 흡수해 w/o 유제가 되는 기제(친수성 바셀린, 무수 라놀린은 물을 35%까지 흡수). 족보 단골 문장.",
      "연고 기제 4종을 물과 친한 순서로: 탄화수소(바셀린) < 흡수 기제 < 유제성(o/w, 수세성) < 수용성(PEG). 수용성은 탄화수소의 정반대(차단 효과 X, 기름기 X, 물로 씻김).",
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
    "type": "single",
    "stem": "원래는 수분을 함유하지 않으나, 상당량의 수분을 흡수하여 w/o형 또는 o/w형 유제가 될 수 있는 반고형 연고 기제는?",
    "options": [
      "수용성 기제 (Water-soluble base)",
      "건식 과립 기제 (Dry granule base)",
      "하이드로겔 기제 (Hydrogel base)",
      "흡수 기제 (Absorption base)",
      "유지성 기제 (Oleaginous base)"
    ],
    "answers": [
      3
    ],
    "answerText": "흡수 기제 (absorption base)",
    "choiceNotes": {
      "0": "✕ 수용성 기제(PEG 연고 등)는 물에 녹아 씻겨 나감",
      "1": "✕ 연고 기제 분류가 아님",
      "2": "✕ 하이드로겔은 이미 다량의 물을 함유",
      "3": "○ 흡수 기제(무수 라놀린, 친수 바셀린 등)는 무수 상태에서 물을 흡수해 w/o 유제를 형성(일부 유화형은 추가 흡수)",
      "4": "✕ 유지성 기제(바셀린 등)는 소수성으로 물을 거의 흡수하지 못함"
    },
    "exp": [
      "흡수 기제 = 탄화수소 기제에 계면활성제(콜레스테롤, 라놀린 등)를 넣어 원래 물은 없지만 물을 흡수해 w/o 유제가되는 기제 (S43). 예: 친수성 바셀린, 무수 라놀린(물 35%까지 흡수).",
      "비교: 탄화수소 기제는 물을 거의 못 품고, 유제성 기제는 이미 물을 포함한 o/w."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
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
      "0": "✕ 유화된 기제·유질성 제품은 각각 이미 유제이거나 물을 거의 못 품는 기제",
      "1": "✕ 유기겔·하이드로겔은 겔이지 흡수 기제가 아님",
      "2": "○ 흡수기제 — 원래 물이 없지만 물을 흡수해 유제가 됨 (S43)",
      "4": "✕ 유화된 기제·유질성 제품은 각각 이미 유제이거나 물을 거의 못 품는 기제",
      "3": "✕ 유기겔·하이드로겔은 겔이지 흡수 기제가 아님"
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
    "type": "single",
    "stem": "반고형(semisolid) 제제에 대한 물리약학적 정의와 특성으로 가장 옳은 것은?",
    "options": [
      "고체 입자만 존재하고 연속 액체상이 전혀 없는 무수 분체 계",
      "체온보다 항상 100 °C 이상 높은 융점을 가져 피부에서 전혀 연화되지 않는 계",
      "열역학적으로 항상 투명하고 단일상 용액으로만 존재하는 계",
      "항복값이 0이며 모든 전단속도에서 점도가 일정한 순수 뉴턴 유체 계",
      "고체와 액체 사이의 고유한 유동학적 특성을 가지며, 정지 시 형태를 유지하다가 일정 전단응력 이상에서 흐르는 계"
    ],
    "answers": [
      4
    ],
    "answerText": "고체와 액체 사이의 고유한 특성을 갖는 계",
    "choiceNotes": {
      "0": "✕ 연고·크림·겔 모두 액체/유상 매트릭스를 포함",
      "1": "✕ 피부 도포 시 쉽게 퍼지고 연화되어야 함",
      "2": "✕ 크림·페이스트는 불투명한 다상 분산계",
      "3": "✕ 반고체는 비뉴턴 유체(항복값 존재)",
      "4": "○ 반고체 = 고체와 액체 사이의 고유 특성(항복값·소성/유사소성 흐름으로 도포 가능)"
    },
    "exp": [
      "반고체(반고형제) = 고체와 액체 사이의 고유한 특성을 갖는 계 — 크림, 겔, 연고, 좌제 (S41–45)."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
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
      "1": "✕ 유질성(탄화수소) 기제는 물에 대한 친화력이 낮다",
      "2": "○ (구판 서술) 유화된 기제 = 제조 중 물이 혼입되는 w/o 기제",
      "3": "✕ 물이 잘 증발되지 않는 것은 외상이 기름인 w/o형"
    },
    "exp": [
      "📌 [8판 개정 참고] 2017년 기출은 구판(7판) 기준 '유화된 기제 = 제조 중 물이 혼입되는 w/o 기제' 서술을 포함합니다. 최신 8판에서는 흡수 기제(무수/함수 w/o)와 수세성 기제(o/w)로 더 명확히 구분합니다."
    ],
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
    "type": "multi",
    "stem": "연고제형 중 w/o 유제 기제에 해당하는 것을 모두 고르시오.",
    "options": [
      "바셀린",
      "수화라놀린",
      "콜드크림",
      "수화성연고",
      "PEG"
    ],
    "answers": [
      1,
      2
    ],
    "answerText": "2) 수화라놀린, 3) 콜드크림 (강의자료 S43 기준)",
    "choiceNotes": {
      "0": "✕ 바셀린 = 탄화수소(유지성) 기제",
      "2": "○ 콜드크림 = cetyl ester wax + 백색 wax + 미네랄오일 + 붕사 + 물 → w/o 유제 기제 (S42–43). 배니싱 크림은 o/w.",
      "3": "✕ 수화성연고(친수성 연고) = 수세성(o/w) 기제",
      "4": "✕ PEG = 수용성 기제",
      "1": "○ 수화라놀린(함수 라놀린) = w/o 유제 기제 (S43; 무수 라놀린은 흡수 기제)"
    },
    "exp": [
      "※ 강의자료(S43)에는 w/o 유제 기제로 Cold cream과 수화 라놀린이 함께 나옵니다. 보기 2)가 실제로 \"수화 라놀린\"이었다면 2)도 정답이 되므로, 원래 보기가 \"무수 라놀린(흡수 기제)\"이었을 가능성이 있습니다.",
      "📌 [정답 정정 참고] 2025년 복원본에는 3) 콜드크림만 정답으로 적혀 있었으나, 강의자료(S43)에서 w/o 유제 기제로 콜드크림과 수화 라놀린이 함께 제시되므로 2)·3) 모두 정답(복수 선택)으로 정정했습니다. (시험에 '무수 라놀린'이 나오면 흡수 기제!)"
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
    "type": "single",
    "stem": "겔의 두 가지 현상에 대한 빈칸 (A), (B)로 옳은 것은?\n· 겔을 방치하면 자연적으로 오그라들어 내부 액체 일부가 압출되어 나오는 현상: ( A )\n· 겔이 액체를 흡수하면서 부피가 뚜렷하게 증가하는 현상: ( B )",
    "options": [
      "(A) 이장(syneresis) — (B) 침윤(imbibition)",
      "(A) 크리밍(creaming) — (B) 합일(coalescence)",
      "(A) 침윤(imbibition) — (B) 팽윤(swelling)",
      "(A) 이장(syneresis) — (B) 팽윤(swelling)",
      "(A) 팽윤(swelling) — (B) 이장(syneresis)"
    ],
    "answers": [
      3
    ],
    "answerText": "(A) 이장 (syneresis) (B) 팽윤 (swelling)",
    "choiceNotes": {
      "0": "✕ B는 부피 증가가 동반되므로 침윤이 아니라 팽윤",
      "1": "✕ 크리밍·합일은 유제의 불안정성 현상",
      "2": "✕ 침윤은 부피 증가 없이 액체를 흡수하는 현상",
      "3": "○ 수축+액체 압출 = 이장(syneresis), 부피 증가 동반 액체 흡수 = 팽윤(swelling)",
      "4": "✕ A와 B가 뒤바뀜"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch20_15___1",
    "ch": 20,
    "code": "15-? = 17-11",
    "group": "제로겔 · 이장 · 팽윤 · 침윤 · 젤리 · 수가",
    "freq": 6,
    "ppt": "",
    "type": "single",
    "stem": "겔이 측정할 수 있을 정도의 '부피 증가를 수반하지 않으면서' 일정량의 액체를 흡수할 수 있는 성질은?",
    "options": [
      "틱소트로피 (Thixotropy)",
      "침윤 (Imbibition)",
      "이장 (Syneresis)",
      "팽윤 (Swelling)",
      "전상 (Phase inversion)"
    ],
    "answers": [
      1
    ],
    "answerText": "침윤 (imbibition)",
    "choiceNotes": {
      "0": "✕ 틱소트로피는 전단 후 시간 의존적 겔 회복 현상",
      "1": "○ 침윤(imbibition) = 뚜렷한 부피 증가 없이 액체를 흡수하는 성질",
      "2": "✕ 이장(syneresis)은 수축하며 액체를 내보내는 반대 현상",
      "3": "✕ 팽윤(swelling)은 부피 증가를 '동반'한 액체 흡수",
      "4": "✕ 전상은 유제의 o/w ↔ w/o 전환"
    },
    "exp": [
      "부피가 늘어나면 팽윤(swelling), 부피 증가 없이 흡수하면 침윤(imbibition)",
      "침윤(imbibition) = 겔이 눈에 띌 정도로 부피가 늘지 않으면서 일정량의 액체를 흡수하는 성질. 부피가 늘면 팽윤(swelling), 액체를 짜내면 이장(syneresis) (구판 반고체 단원)."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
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
      "이장 : 겔을 얼마동안 방치하면 자연적으로 오그라들어 액체 일부가 압출되어 나옴",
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
      "4": "✕ 젤리는 점착성 기질 속에 액체가 풍부한 것 — 주어와 목적어가 바뀐 함정"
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
    "stem": "반고체(겔·젤리)에 대한 설명으로 옳은 것은?",
    "options": [
      "하이드로겔 : 물을 거의 함유하지 않고 유기용매만으로 이루어진 비수용성 겔이다.",
      "젤리 : 액체 속에 점착성 기질이 풍부하게 분산되어 형태를 유지하는 반고형제이다.",
      "제로겔 : 겔에서 액체가 제거되어 고체 골격구조만 남은 형태이다.",
      "팽윤 : 겔이 측정할 만한 부피 증가 없이 일정량의 액체를 흡수하는 현상이다.",
      "이장 : 겔이 액체를 흡수하면서 부피가 뚜렷하게 증가하는 현상이다."
    ],
    "answers": [
      2
    ],
    "answerText": "3)",
    "choiceNotes": {
      "0": "✕ 하이드로겔은 친수성 고분자 망에 다량의 물을 함유하며, 비수용성이어서 국소 약물 전달에 쓰임",
      "1": "✕ 주어와 목적어가 바뀐 함정! 젤리는 '점착성 기질 속에 액체가 풍부한(수분 함량이 매우 높은)' 반고형제",
      "2": "○ 제로겔(xerogel)은 겔에서 액체가 제거되어 골격구조만 남은 형태",
      "3": "✕ 이는 침윤(imbibition)의 정의. 팽윤(swelling)은 액체를 흡수하면서 부피가 뚜렷하게 증가하는 현상",
      "4": "✕ 이는 팽윤(swelling)의 정의. 이장(syneresis)은 겔을 방치할 때 수축하면서 내부 액체 일부가 압출되어 배어 나오는 현상"
    },
    "exp": [
      "📌 [원문 보완 참고] 실제 2019년 복원본에서 이장('(팽윤 설명)')·팽윤('(침윤 설명?)') 선지가 생략되어 있고 젤리 해설이 다른 문항 참조로만 적혀 있던 부분을 완전한 문장으로 재구성했습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "미복원 원문→심화 객관식",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch20_18_8",
    "ch": 20,
    "code": "18-8",
    "group": "제로겔 · 이장 · 팽윤 · 침윤 · 젤리 · 수가",
    "freq": 6,
    "ppt": "",
    "type": "single",
    "stem": "20 °C에서 유지성(oleaginous) 또는 w/o형 기제 100 g이 흡수할 수 있는 물의 최대량(g)을 뜻하는 용어는?",
    "options": [
      "산가 (Acid value)",
      "HLB (Hydrophile-Lipophile Balance)",
      "수가 (Water number)",
      "금수 (Gold number)",
      "요오드가 (Iodine value)"
    ],
    "answers": [
      2
    ],
    "answerText": "수가 (water number)",
    "choiceNotes": {
      "0": "✕ 산가 = 유지 1 g 중 유리지방산 중화에 필요한 KOH mg 수",
      "1": "✕ HLB = 계면활성제의 친수/친유 균형 지표",
      "2": "○ 수가(water number) = 20 °C에서 기제 100 g이 흡수 가능한 최대 물의 양",
      "3": "✕ 금수(gold number) = 금졸 보호작용의 정량 지표(작을수록 보호력 큼)",
      "4": "✕ 요오드가 = 유지의 불포화도 지표"
    },
    "exp": [
      "수가(water number) = 유지성(탄화수소) 기제나 w/o 기제 100 g이 20 °C에서 품을 수 있는 물의 최대량(g). 흡수기제의 물 흡수 능력을 비교하는 지표 (구판 반고체 단원)."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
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
      "0": "✕ 천연고분자(젤라틴·알부민 등) 용액 = 콜로이드 / 버터 = w/o 유제(조분산) → 다른 분산계",
      "1": "○ 공기(기체 혼합물)와 포도당 용액은 모두 분자 분산계(< 1 nm, 진용액)",
      "2": "✕ 혈액은 세 분산계가 모두 섞인 복합 유체(포도당 = 분자 분산, 알부민 = 콜로이드, 적혈구 = 조분산), 포도당 = 분자 분산(진용액), 우유 = o/w 유제(조분산·콜로이드) → 같은 분산계로 짝지을 수 없음 (S2)",
      "3": "✕ 혈액은 세 분산계가 모두 섞인 복합 유체(포도당 = 분자 분산, 알부민 = 콜로이드, 적혈구 = 조분산), 포도당 = 분자 분산(진용액), 우유 = o/w 유제(조분산·콜로이드) → 같은 분산계로 짝지을 수 없음 (S2)",
      "4": "✕ 혈액은 세 분산계가 모두 섞인 복합 유체(포도당 = 분자 분산, 알부민 = 콜로이드, 적혈구 = 조분산), 포도당 = 분자 분산(진용액), 우유 = o/w 유제(조분산·콜로이드) → 같은 분산계로 짝지을 수 없음 (S2)"
    },
    "exp": [
      "혈액은 분자 분산(포도당·펩타이드), 콜로이드 분산(혈청 알부민), 조분산(적혈구)이 모두 섞인 복합 분산계 (S2) → 한 가지 분산계와 짝지을 수 없음",
      "우유·버터는 유제(조분산~콜로이드), 천연고분자(젤라틴·아카시아) 용액은 친용매성 콜로이드",
      "※ 2016 원문에 정답이 없고 보기 표현도 불완전해 강의자료의 분산계 분류로 판단했습니다."
    ],
    "conceptNote": [],
    "easy": [
      "혈액 하나에 세 가지 분산계가 다 있다: 녹아 있는 포도당·펩타이드(분자 분산), 알부민(콜로이드), 적혈구(조분산).",
      "콜로이드 = 1~1000 nm(광학현미경으로 안 보임). 크기가 작아 비표면적이 엄청 커서 흡착 같은 특이한 성질을 보인다(백금은 콜로이드일 때만 촉매로 잘 작동).",
      "분리법: 투석(반투막으로 작은 이온만 빠져나감) / 한외여과(투석막을 깔때기에 놓고 감압 여과) / 전기투석(전압을걸어 하전 물질을 빨리 빼냄)."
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
      "반투과성 막 통과하지 못함",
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
      "3": "✕ 우유·마요네즈는 분산상도 액체 → 유제(emulsion)",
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
    "stem": "콜로이드 분산계의 용매 친화성 관련 영문 용어와 의미의 연결로 옳은 것을 모두 고르시오.",
    "options": [
      "lyophobic — 분산매(용매)를 싫어하는 성질(solvent-hating)",
      "lipophobic — 분산매(용매) 전체를 싫어하는 성질(solvent-hating)",
      "hydrophilic — 물(water)을 좋아하는 성질(water-loving)",
      "lyophilic — 분산매(용매)를 좋아하는 성질(solvent-loving)",
      "hydrophobic — 기름(oil)을 싫어하는 성질(oil-hating)"
    ],
    "answers": [
      0,
      2,
      3
    ],
    "answerText": "1), 3), 4)",
    "choiceNotes": {
      "0": "○ lyo(용매) + phobic(혐오) = solvent-hating (S5)",
      "1": "✕ solvent-hating은 lyophobic. lipophobic은 기름을 싫어하는 성질(oil-hating) (S5)",
      "2": "○ hydro(물) + philic(친화) = water-loving (S5)",
      "3": "○ lyo(용매) + philic(친화) = solvent-loving (S5)",
      "4": "✕ hydrophobic은 물을 싫어하는 성질(water-hating). 기름을 싫어하는 것은 lipophobic"
    },
    "exp": [
      "lyo- = 용매 일반, hydro- = 물, lipo- = 기름. 친수성 콜로이드 = 분산매가 물인 친용매성 콜로이드 (S5)",
      "※ 복원된 보기의 정오는 접두어(lyo/hydro/lipo)가 정확히 무엇이었는지에 따라 달라집니다. 위 정의로 판단하세요.",
      "📌 [원문 보완 참고] 실제 2016년 복원본은 영문 선지 2개만 남아 있어, 핵심 친화성 용어 5종을 모두 대조하는 5지선다로 완성했습니다."
    ],
    "conceptNote": [],
    "easy": [
      "친용매성(lyophilic) = 용매를 좋아함 → 그냥 녹이면 졸이 됨, 용매가 둘러쌈(용매화). 예: 젤라틴, 아카시아, 알부민.",
      "소용매성(lyophobic) = 용매를 싫어함 → 주위에 용매층이 없음, 금·은·황 같은 무기 입자. 저절로 안 되므로 분산법(물리적으로 잘게 부숨)이나 응축법(작은 핵을 키움, 화학반응)으로 만든다."
    ],
    "prof": [
      "hydrophobic과 lipophilic은 엄밀히 같은 뜻은 아니지만 비슷하게 쓰이니 참고."
    ],
    "source": "미복원 원문→심화 객관식",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch21_15_5",
    "ch": 21,
    "code": "15-5",
    "group": "친용매성 vs 소용매성 vs 회합 콜로이드 (표 21-2)",
    "freq": 6,
    "ppt": "S5 · S9",
    "type": "single",
    "stem": "소용매성(lyophobic) 콜로이드를 제조하는 대표적인 두 가지 방법과 각 원리의 연결로 옳은 것은?",
    "options": [
      "자발적 용해법(단순 교반으로 형성)과 승화법(동결건조)",
      "분산법(큰 입자를 콜로이드 크기로 분쇄)과 응축법(과포화 용액에서 핵생성·성장)",
      "투석법(반투막 여과)과 한외여과법(압력 여과)",
      "염석법(전해질 다량 첨가)과 코아세르베이션법(반대 전하 혼합)",
      "분산법(분자를 화학반응으로 성장)과 응축법(큰 입자를 기계적으로 분쇄)"
    ],
    "answers": [
      1
    ],
    "answerText": "분산법(dispersion method), 응축법(condensation method)",
    "choiceNotes": {
      "0": "✕ 자발 형성은 친용매성(lyophilic) 콜로이드의 특성",
      "1": "○ 소용매성 콜로이드는 자발 형성되지 않아 분산법(top-down) 또는 응축법(bottom-up) 필요",
      "2": "✕ 투석·한외여과는 콜로이드 '정제' 방법",
      "3": "✕ 염석·코아세르베이션은 침전·상분리 현상",
      "4": "✕ 분산법과 응축법의 설명이 서로 뒤바뀜"
    },
    "exp": [
      "※ 원본에 문항 번호가 없어 임의 번호(15-5)로 표기했습니다.",
      "소용매성 콜로이드는 용매와 친하지 않아 그냥 녹이면 안 되므로 특별한 방법이 필요하다 (S5):"
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch21_17_22",
    "ch": 21,
    "code": "17-22",
    "group": "친용매성 vs 소용매성 vs 회합 콜로이드 (표 21-2)",
    "freq": 6,
    "ppt": "S5 · S9",
    "type": "multi",
    "stem": "소용매성(lyophobic) 콜로이드의 특성으로 옳은 것을 모두 고르시오.",
    "options": [
      "소량의 전해질을 첨가해도 전기이중층이 압축되어 쉽게 비가역적으로 응고·침전된다.",
      "분산상 농도가 증가해도 분산계의 점도가 분산매에 비해 크게 증가하지 않는다.",
      "대부분 무기 입자(금졸, 황화비소졸 등)로 이루어지며 단순 혼합으로는 자발적으로 형성되지 않는다.",
      "건조 후 분산매를 다시 넣으면 쉽게 원래의 콜로이드 상태로 가역적 재분산된다.",
      "분산상과 분산매 사이의 친화력이 거의 없어 입자 주위에 용매층(solvent sheath)을 형성하지 않는다."
    ],
    "answers": [
      0,
      1,
      2,
      4
    ],
    "answerText": "입자 주위 용매층(solvent sheath) 형성 X, 분산상–분산매 사이 친화력 거의 없음, 물에 분산된 무기 입자, 특별한 방법(분산법·응축법) 필요, 낮은 전해질 농도에서도 불안정",
    "choiceNotes": {
      "0": "○ 소량 전해질에도 매우 불안정(Schulze–Hardy 법칙)",
      "1": "○ 점도 변화가 매우 작음(친용매성은 점도 크게 증가)",
      "2": "○ 주로 무기 입자이며 분산법·응축법 등 특수 처리 필요",
      "3": "✕ 소용매성은 비가역적; 가역적 재분산은 친용매성 콜로이드 특성",
      "4": "○ 친화력 거의 없음 → 용매층(수화층) 없음"
    },
    "exp": [
      "키워드 정리 (S5, 표 21-2): 용매층(solvent sheath) 없음, 분산상–분산매 친화력 거의 없음, 보통 금·은·황 같은 무기 입자, 분산법·응축법이 필요, 점도가 거의 안 변함, 아주 낮은 농도의 전해질에도 불안정(입자 전하가 중화되어 응석)."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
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
    "choiceNotes": {
      "0": "✕ 자발적 형성은 친용매성. 소용매성은 비자발적 → 특별한 처리 필요",
      "1": "○(옳은 서술) 소용매성은 무기 분산상 (S5)",
      "2": "○(옳은 서술) 분산상–분산매 친화력 거의 없음 (S5)",
      "3": "✕ 점도가 크게 증가하는 것은 친용매성",
      "4": "○(옳은 서술) 낮은 전해질 농도에서도 매우 불안정 (표 21-2)"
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
      "0": "✕ 회합 콜로이드는 계면활성제 농도가 임계미셀농도(CMC) '이상'일 때 소수성 꼬리끼리 뭉쳐 자발적으로 미셀을 형성함 (S7–8)",
      "1": "○ 소용매성 콜로이드의 분산상은 보통 금·은 같은 무기 입자 (S5, 표 21-2)",
      "2": "○ 친용매성 콜로이드는 분산상을 녹이기만 하면 자발적으로 콜로이드 용액이 된다 (S5)",
      "3": "✕ 분산법(큰 입자를 쪼갬)·응축법(작은 분자를 뭉침)은 용매와 친화력이 없는 '소용매성' 콜로이드의 제조법. 친용매성은 섞기만 해도 자발적 형성 (표 21-2)",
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
    "stem": "콜로이드 졸에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "소용매성 졸은 분산매와의 친화력이 거의 없어 용매화가 일어나지 않는다.",
      "친용매성 졸은 분산매가 주로 무기물질로 구성된다.",
      "회합 콜로이드는 계면활성제 농도가 임계미셀농도(CMC) 이하일 때 미셀을 형성한다.",
      "두 가지 이상 계면활성제가 혼합된 회합 콜로이드의 CMC는 각 성분의 CMC를 곱한 값과 같다.",
      "소용매성 졸은 입자 주위에 용매화층이 없어 소량의 전해질 첨가만으로도 쉽게 응석(침전)된다."
    ],
    "answers": [
      0,
      4
    ],
    "answerText": "1), 5)",
    "choiceNotes": {
      "0": "○ 소용매성(lyophobic, 용매를 싫어함) 졸은 입자와 분산매(용매) 사이에 친화력이 거의 없어 용매 분자가 입자 표면을 감싸는 '용매화층(물 쿠션)'이 생기지 않습니다. 그래서 열역학적으로 불안정하고, 일단 침전되면 재분산이 어렵습니다. (표 21-2)",
      "1": "✕ 두 가지가 틀렸습니다. ① '분산매'는 배경 액체(물·유기용매)이고, 무기/유기로 구분하는 대상은 떠 있는 입자('분산상')입니다. ② 무기 입자(금·황·산화철 졸 등)가 분산상인 것은 소용매성 졸이며, 친용매성 졸의 분산상은 단백질·젤라틴·아카시아 같은 유기 거대분자입니다. (표 21-2)",
      "2": "✕ CMC(임계미셀농도, Critical Micelle Concentration) '이하'가 아니라 '이상'에서 미셀이 형성됩니다. 낮은 농도에서는 계면활성제가 낱개 분자로 흩어져 있다가, 농도가 CMC 이상이 되면 소수성 꼬리끼리 물을 피해 안쪽으로 뭉쳐 공 모양의 미셀(micelle)을 자발적으로 만듭니다. (S7–8)",
      "3": "✕ 혼합 계면활성제의 CMC는 단순 곱이 아니라, 각 성분의 몰분율(x₁, x₂)을 가중한 '역수의 합(조화평균 형태)' 공식을 따릅니다: 1/CMC = x₁/CMC₁ + x₂/CMC₂ (식 21-1). 예를 들어 CMC가 똑같이 2인 물질을 반반(x=0.5) 섞었을 때 단순 곱은 4가 되지만, 공식에 넣으면 1/CMC = 0.5/2 + 0.5/2 = 0.5 → CMC = 2로 상식과 일치합니다. (S8)",
      "4": "○ 친용매성 졸은 '용매화층(입체 쿠션) + 전기적 반발력'의 이중 보호막이 있어 소량의 전해질에도 잘 버팁니다. 반면 소용매성 졸은 용매화층 없이 오직 '전기적 반발력' 하나로만 버티므로, 소량의 전해질만 넣어도 반대 이온이 표면 전하를 가려(전기이중층 압축) 입자들이 바로 뭉쳐 가라앉습니다(응석). (표 21-2, S33)"
    },
    "exp": [
      "📌 [원문 보완 & 핵심 정리] 실제 2025년 복원본에서 소용매성 졸 선지가 '소용매성 ~~ (복구 실패)'로 남아 있어 표 21-2 핵심 특성으로 복원했습니다. 시험 비교 핵심: ① 친용매성 = 유기 거대분자 분산상 · 용매화층 O · 열역학적 안정 · 소량 전해질에 안정 / ② 소용매성 = 무기 입자 분산상 · 용매화층 X · 열역학적 불안정 · 소량 전해질에도 쉽게 응석 / ③ 회합 콜로이드 = 양친매성 계면활성제가 CMC 이상에서 자발적으로 미셀 형성."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "미복원 원문→심화 객관식",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch21_14_1",
    "ch": 21,
    "code": "14-1 = 16-2",
    "group": "회합 콜로이드 · 미셀 · CMC",
    "freq": 4,
    "ppt": "S6–8 · S10",
    "type": "single",
    "stem": "양친매성 단량체가 회합하여 미셀(micelle)을 형성하기 시작하는 최소 농도의 정확한 영문 명칭과 CMC 부근 물성 변화로 옳은 것은?",
    "options": [
      "Critical Micelle Concentration — CMC 이상에서 표면장력과 당량전도도가 모두 급격히 증가한다.",
      "Colloidal Micelle Coefficient — CMC 이하에서만 미셀이 자발적으로 형성된다.",
      "Critical Micelle Constant — CMC는 온도나 전해질 첨가와 무관한 절대 상수이다.",
      "Critical Membrane Concentration — CMC 이상에서 삼투압의 기울기가 급격히 커진다.",
      "Critical Micelle Concentration — CMC 이상에서 표면장력은 거의 일정해지고 탁도는 급격히 증가한다."
    ],
    "answers": [
      4
    ],
    "answerText": "Critical Micelle Concentration (CMC, 임계미셀농도)",
    "choiceNotes": {
      "0": "✕ 표면장력은 일정해지고 당량전도도는 감소",
      "1": "✕ 명칭 오류 및 CMC '이상'에서 미셀 형성",
      "2": "✕ CMC는 온도·전해질(이온성 계면활성제 CMC 감소)·사슬 길이에 따라 변함",
      "3": "✕ 삼투압은 입자 수에 비례하므로 미셀 회합 시 증가 기울기가 오히려 완만해짐",
      "4": "○ CMC(Critical Micelle Concentration) 이상에서 표면장력 일정·탁도(광산란)↑·삼투압 기울기↓·당량전도도↓"
    },
    "exp": [
      "계면활성제(양친매성 물질)는 저농도에선 따로 존재하다가 일정 농도 이상에서 50개 이상 모여 미셀을 만든다. 그 시작 농도 = Critical Micelle Concentration(CMC, 임계미셀농도) (S6).",
      "CMC 이상에서는 표면장력이 더 이상 변하지 않는다(그림 21-3)."
    ],
    "conceptNote": [],
    "easy": [
      "CMC = 계면활성제가 모여 미셀을 만들기 시작하는 농도. CMC 전엔 표면에 쌓이며 표면장력이 계속 떨어지다가, CMC 이후엔 남는 분자가 미셀로 들어가 표면장력이 더 이상 변하지 않는다.",
      "물(극성)에서는 꼬리가 안쪽, 머리가 바깥(속이 기름 같은 core) / 기름(비극성)에서는 반대로 역미셀.",
      "혼합 계면활성제의 CMC: 1/CMC = x₁/CMC₁ + x₂/CMC₂ (x = 몰분율)."
    ],
    "prof": [
      "혈액 투여 시 CMC 이하로 희석되면 미셀이 깨지므로 \"CMC 농도는 중요해요\"."
    ],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch21_19_25",
    "ch": 21,
    "code": "19-25",
    "group": "회합 콜로이드 · 미셀 · CMC",
    "freq": 4,
    "ppt": "S6–8 · S10",
    "type": "single",
    "stem": "회합 콜로이드(association colloid)를 구성하는 기본 성분 (1)과 회합체가 형성되기 시작하는 최소 농도 (2)의 정확한 영문 표기는?",
    "options": [
      "(1) Hydrophobe → Coacervate / (2) Critical Coagulation Concentration (CCC)",
      "(1) Amphiphile → Micelle / (2) Critical Micelle Concentration (CMC)",
      "(1) Polymer → Hydrogel / (2) Glass Transition Temperature (Tg)",
      "(1) Liposome → Vesicle / (2) Phase Inversion Temperature (PIT)",
      "(1) Electrolyte → Floccule / (2) Critical Flocculation Concentration (CFC)"
    ],
    "answers": [
      1
    ],
    "answerText": "1) Micelle (구성 성분 = amphiphile, 양친매성 물질/계면활성제) 2) Critical Micelle Concentration",
    "choiceNotes": {
      "0": "✕ CCC는 전해질에 의한 소용매성 콜로이드 응고 농도",
      "1": "○ 양친매성 물질(amphiphile, 계면활성제)이 Critical Micelle Concentration(CMC) 이상에서 회합해 micelle 형성",
      "2": "✕ Tg는 고분자 유리전이온도",
      "3": "✕ PIT는 비이온 유화제 전상 온도",
      "4": "✕ 현탁제 응집 관련 개념"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch21_17_23",
    "ch": 21,
    "code": "17-23",
    "group": "회합 콜로이드 · 미셀 · CMC",
    "freq": 4,
    "ppt": "S6–8 · S10",
    "type": "multi",
    "stem": "구형 미셀이 친수성(극성) 용매와 소수성(비극성) 용매에 각각 존재할 때의 구조와 가용화 위치에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "수용액 내 정상 미셀에서는 난용성 소수성 약물이 비극성 코어나 palisade 층에 가용화된다.",
      "친수성 용매에서도 소수성 꼬리가 물과 접하고 친수성 머리가 내부로 숨어야 엔트로피가 증가한다.",
      "소수성 비극성 용매에서는 역미셀을 이루어 탄화수소 꼬리가 바깥쪽, 친수성 머리기가 안쪽을 향한다.",
      "친수성 수성 용매에서는 친수성 머리기가 바깥쪽 물과 접하고, 소수성 탄화수소 꼬리가 안쪽 코어를 향한다.",
      "소수성 용매 내 역미셀에서는 극성 친수성 약물이 안쪽 친수성 코어에 가용화될 수 있다."
    ],
    "answers": [
      0,
      2,
      3,
      4
    ],
    "answerText": "친수성(극성) 용매 : 친수성 머리가 바깥(물 쪽), 탄화수소 꼬리가 안쪽 → 내부는 비극성 core / 소수성(비극 성) 용매 : 극성 머리가 안쪽으로 모이고 탄화수소 사슬이 바깥 연속상 쪽 → 역미셀",
    "choiceNotes": {
      "0": "○ 수용액 미셀의 비극성 core·palisade 층이 난용성 약물을 가용화",
      "1": "✕ 정반대: 소수성 꼬리가 물에서 격리되어야 소수성 효과로 안정",
      "2": "○ 역미셀(inverted micelle, 비극성 용매): 소수성 꼬리 밖, 친수성 머리 안",
      "3": "○ 정상 미셀(수용액): 친수성 머리 밖, 소수성 꼬리 안",
      "4": "○ 역미셀 내부 친수성 core에 극성 물질 가용화 가능"
    },
    "exp": [
      "그림 21-4 : 수용매에서 구형 미셀, 소수성 용매에서 역미셀, 고농도에서 층상 미셀",
      "친수성(극성) 용매(물): 친수성 머리가 바깥(물 쪽), 탄화수소 꼬리가 안쪽으로 모여 속이 비극성 core인 구형 미셀(S7)",
      "소수성(비극성) 용매: 극성 머리가 안쪽으로 모이고 탄화수소 사슬이 바깥 연속상 쪽 → 역미셀(reverse micelle) (S7)",
      "그림: 원 안쪽에 꼬리(물)/머리(기름)가 모이도록 각각 그리면 된다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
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
      "diffusion"
    ],
    "answers": [
      3
    ],
    "answerText": "④ turbidity",
    "choiceNotes": {
      "0": "✕ 브라운 운동(Brownian movement)은 분산매 분자의 열운동 충돌에 의한 동력학적(kinetic) 성질",
      "3": "○ 탁도(turbidity)는 산란에 의한 빛 세기 감소 분율로, Faraday–Tyndall 효과에 기반한 광학적 성질 (S12)",
      "1": "✕ 점도(viscosity)는 외압·전단에 대한 흐름 저항으로 유동학적·동력학적 성질",
      "2": "✕ 침강(sedimentation)은 중력·원심력에 의한 이동으로 동력학적(kinetic) 성질",
      "4": "✕ 확산(diffusion)은 열에너지에 의한 농도 구배 이동으로 동력학적(kinetic) 성질"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [
      "틴들 효과: 콜로이드 입자가 빛을 산란시켜 빛의 길이 보이는 현상(먼지 낀 방의 햇빛 줄기). 이 산란을 이용해 분자량·크기·모양을 잰다. 산란 정도 = 탁도(τ), 분자량에 비례.",
      "Hc/τ를 농도 c에 대해 그래프로 그리면 직선이 되고, y절편 = 1/M(분자량), 기울기 = 2B(상호작용).",
      "미셀은 단량체와 섞여 있으니 CMC만큼은 빼고 계산(c − c_CMC, τ − τ_CMC).",
      "기울기로 판단: 비이온성·양쪽이온성 미셀 → B = 0(수평선), 이온성 미셀 → 서로 밀어내서 B > 0, 다분산계 → B < 0."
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
    "type": "single",
    "stem": "콜로이드의 광학적 성질에 관한 빈칸 (A), (B)로 바르게 짝지어진 것은?\n· 콜로이드 분산계에 강한 빛을 비출 때 입자에 의해 빛이 사방으로 산란되어 빛의 경로가 뿌옇게 보이는 현상: ( A )\n· 입사광이 단위 길이를 통과할 때 산란에 의해 감소하는 빛의 세기 분율(탁한 정도): ( B )",
    "options": [
      "(A) 브라운 운동 — (B) 상대점도(η_rel)",
      "(A) Donnan 효과 — (B) 제타전위(ζ)",
      "(A) 전기삼투 — (B) 탁도(turbidity, τ)",
      "(A) Faraday–Tyndall 효과 — (B) 금수(gold number)",
      "(A) Faraday–Tyndall 효과 — (B) 탁도(turbidity, τ)"
    ],
    "answers": [
      4
    ],
    "answerText": "17-24 : (a) 광산란 (b) 탁도 / 19-26 : A = Faraday-Tyndall effect, B = 분자량, C = 입자의 모양·크기",
    "choiceNotes": {
      "0": "✕ 브라운 운동은 동력학적 성질, 상대점도는 유동학적 성질",
      "1": "✕ Donnan·제타전위는 전기적 성질",
      "2": "✕ 전기삼투는 전기동력학 현상",
      "3": "✕ 금수는 보호작용 지표",
      "4": "○ 콜로이드 광산란 경로 가시화 = Faraday–Tyndall 효과, 산란에 의한 투과광 감쇠 지표 = 탁도(τ)"
    },
    "exp": [
      "(a) 콜로이드 입자가 빛을 흩뜨리는 현상 = 광산란(light scattering), Faraday-Tyndall 효과에 의존 (S12)",
      "(b) 산란 정도를 나타내는 값 = 탁도(τ) — 입사광이 용액 1 cm를 지날 때 줄어든 세기의 분율, 분자량에 비례 (S12)",
      "19-26: A = Faraday-Tyndall effect, B = 분자량, C = 입자의 모양·크기 (S12–13)."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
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
      "0": "✕ 분자·분모가 뒤바뀜 → 모든 방향 산란광 세기 / 입사광 세기",
      "1": "✕ 탁도(turbidity)는 빛이 입자 표면에서 튕겨 나오는 '반사'가 아니라, 콜로이드 입자에 부딪혀 사방으로 퍼지는 '산란(scattering)'에 의한 감쇠 분율 (S12)",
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
    "stem": "광산란 그래프(Hc/τ 대 c)가 수평(B = 0)인 미셀에 해당하는 것을 모두 고르시오.",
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
      "0": "✕ 양/음이온성 미셀은 서로 밀어내 B > 0(기울기 양)",
      "1": "○ 비이온성(non-ionic) 미셀 → B = 0",
      "3": "○ 양쪽이온성(zwitterionic) 미셀 → B = 0 (예제 21-2도 zwitterion, 수평선)",
      "2": "✕ 양/음이온성 미셀은 서로 밀어내 B > 0(기울기 양)",
      "4": "✕ 광산란 식 Hc/τ = 1/M + 2Bc에서 비이온성·양쪽이온성 미셀은 상호작용이 적어 수평선(B = 0), 이온성 미셀은 반발로 기울기 양(B > 0), 다분산계(크기가 섞인 계)는 아래로 휘어 B < 0을 보임 (S13–14)"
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
      "0": "○ 광산란: Debye 식 Hc/τ = 1/M + 2Bc의 y절편(1/M)으로 중량평균 분자량(Mw) 측정 (S13)",
      "1": "○ 점도: 고유점도 [η] = KMᵃ (Mark–Houwink 식)으로 점도평균 분자량(Mv) 측정 (S24)",
      "2": "○ 침강: 초원심분리 침강계수 s와 확산계수 D를 이용해 M = RTs / [D(1 − v̄ρ₀)]로 분자량 측정 (S22)",
      "3": "○ 확산: Stokes–Einstein 식(D = kBT / 6πηr)으로 반지름 r을 구한 뒤 구형 입자 부피·밀도로 분자량 M 산출 (S18)",
      "4": "○ 삼투압: van't Hoff 식 π/c_g = RT(1/M + Bc_g)의 y절편(RT/M)으로 수평균 분자량(Mn) 측정 (S19–20)"
    },
    "exp": [
      "광산란 : Hc/τ = 1/M + 2Bc (식 21-2) / 점도 : Mark-Houwink [η] = KM a (대략적 MW) / 침강 : 침강계수 s와 D로 M = RTs/D(1 − v̄ρ0), 침강평형법 / 확산 : D로부터 구형 입자의 반지름·MW (식 21-10) / 삼투압 : π/cg = RT/M (y절편)",
      "→ 다섯 가지 모두 콜로이드 분자량 측정법이다."
    ],
    "conceptNote": [],
    "easy": [
      "동력학적 성질의 원인 3가지: 열(Brown 운동, 확산, 삼투) / 중력(침강) / 외부 힘(점도).",
      "Brown 운동: 입자가 작을수록 활발, 분산매가 끈적일수록 약해진다. 확산은 Brown 운동의 결과로 고농도 → 저농도.",
      "Stokes-Einstein: D = kT/6πηr → 입자가 작을수록, 온도가 높을수록 빨리 퍼지고, 점도가 높을수록 느리다(확산 3법칙). D를 재면 반지름 → 분자량을 구할 수 있다.",
      "삼투압은 녹아 있는 입자 수에 비례하는 총괄성. π/c_g를 c_g에 대해 그리면 y절편 = RT/M → 분자량. 선형 친용매성 분자는 용매를 붙잡아 이상에서 벗어나므로 기울기(B)가 생긴다.",
      "그래프 해석: 구형 콜로이드는 수평선(B = 0, 이상), 선형 콜로이드는 기울기가 크다. 용매가 달라도 y절편(분자량)은 같다.",
      "콜로이드는 너무 작아(0.5 μm 이하) 중력으로는 거의 안 가라앉아 Stokes 식이 안 맞는다 → 초원심분리기로 중력대신 원심력(ω²x)을 건다."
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
      "2": "✕ v ∝ (ρ − ρ0) → 밀도차가 작을수록 침강속도 감소",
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
    "type": "single",
    "stem": "Stokes–Einstein 식(r = kBT / 6πηD)을 이용해 구형 단백질의 유체역학적 반지름 r을 구하시오. (T = 25 °C = 298 K, η = 1.0 × 10⁻³ Pa·s, D = 4.4 × 10⁻¹¹ m²/s, kB = 1.38 × 10⁻²³ J/K)",
    "options": [
      "약 9.92 nm",
      "약 0.496 nm",
      "약 49.6 nm",
      "약 2.48 nm",
      "약 4.96 nm"
    ],
    "answers": [
      4
    ],
    "answerText": "5)",
    "choiceNotes": {
      "0": "✕ 지름(2r ≈ 9.92 nm)과 반지름(r)을 혼동한 함정",
      "1": "✕ m → nm 단위 환산에서 자릿수 1/10 오류",
      "2": "✕ m → nm 단위 환산(10⁹)에서 자릿수 10배 오류",
      "3": "✕ 계수 2배 오류",
      "4": "○ r = (1.38×10⁻²³ × 298) / (6π × 1.0×10⁻³ × 4.4×10⁻¹¹) ≈ 4.96×10⁻⁹ m = 4.96 nm"
    },
    "exp": [
      "r=kBT/(6πηD)입니다. SI에서는 T는 K, η는 Pa·s, D는 m²/s, kB는 J/K를 사용하면 r을 m로 얻습니다.",
      "단위를 맞춘 변형 문제는 21장 ‘브라운 운동 · 확산 · 삼투압 · 침강 · 점도’의 개념 확인에 있습니다.",
      "📌 [원문 복원·변형 참고] 실제 2023년 기출 복원본은 N = 6.02×10⁻²³, D = 5×10⁷, 점도 = 0.02처럼 지수·단위가 불일치하게 복원되어 채점이 보류되어 있었습니다. 동일한 Stokes–Einstein 식을 SI 단위가 일치하는 실전 수치로 변형해 객관식으로 구성했습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "미복원 원문→심화 객관식",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch21_18_20",
    "ch": 21,
    "code": "18-20",
    "group": "브라운 운동 · 확산 · 삼투압 · 침강 · 점도",
    "freq": 5,
    "ppt": "S17–24",
    "type": "single",
    "stem": "콜로이드 용액의 삼투압 그래프(π/c_g 대 c_g, 식 π/c_g = RT(1/M + Bc_g))에서 y절편의 수식 (1)과 이를 통해 구하는 콜로이드의 성질 (2)는?",
    "options": [
      "(1) RT / M — (2) 수평균 분자량(Mn)",
      "(1) RT / M — (2) 입자의 제타전위(ζ)",
      "(1) 1 / Mw — (2) 중량평균 분자량(Mw)",
      "(1) B·RT — (2) 제2 비리알 계수만 측정 가능(분자량 불가)",
      "(1) M / RT — (2) 수평균 분자량(Mn)"
    ],
    "answers": [
      0
    ],
    "answerText": "1) RT / M 2) 분자량(M) — 삼투압법 개념 정리 π / cg = RT (1/M + Bcg ) (식 21-14)",
    "choiceNotes": {
      "0": "○ c_g → 0일 때 y절편 = RT/M이며, 삼투압은 총괄성(입자 수 비례)이므로 수평균 분자량(Mn)을 구함",
      "1": "✕ 제타전위는 전기영동으로 측정",
      "2": "✕ 1/Mw가 y절편인 것은 광산란 그래프(Hc/τ 대 c)",
      "3": "✕ B·RT는 기울기이며, y절편으로 분자량 M을 구함",
      "4": "✕ 분자·분모가 역전됨(RT/M이 맞음)"
    },
    "exp": [
      "직선 I : 이상 용액(B = 0), 묽은 구형 콜로이드 / 직선 II : 분산 물질에 대해 친화력 낮은 용매 / 직선 III : 친화력 높은 용매 (선형 친용매성 콜로이드)",
      "II와 III의 y절편이 같다 → 용매 종류와 상관없이 분자량은 동일. 기울기 B는 입자의 비대칭성, 용매-용질 상호작용 정도를 반영"
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch21_22_6",
    "ch": 21,
    "code": "22-6",
    "group": "브라운 운동 · 확산 · 삼투압 · 침강 · 점도",
    "freq": 5,
    "ppt": "S17–24",
    "type": "single",
    "stem": "묽은 구형 콜로이드 분산계의 상대점도(η_rel = η/η₀)를 입자의 부피분율(φ)로 나타낸 Einstein 식과 고유점도([η]) 값은?",
    "options": [
      "η_rel = 2.5φ",
      "η_rel = 1 + 6πφ",
      "η_rel = 1 − 2.5φ",
      "η_rel = 1 + 0.5φ",
      "η_rel = 1 + 2.5φ"
    ],
    "answers": [
      4
    ],
    "answerText": "Einstein 식 개념 정리 ηrel = η / η0 = 1 + 2.5ϕ (Einstein 식, 식 21-21)",
    "choiceNotes": {
      "0": "✕ 2.5φ는 비점도(η_sp = η_rel − 1)이며 상대점도는 1 + 2.5φ",
      "1": "✕ 6π는 Stokes–Einstein 확산식의 계수",
      "2": "✕ 부호 오류(입자 첨가 시 점도 증가)",
      "3": "✕ 계수 오류(2.5가 맞음)",
      "4": "○ Einstein 식: η_rel = η/η₀ = 1 + 2.5φ (구형·비상호작용 묽은 콜로이드)"
    },
    "exp": [
      "Einstein 식: η = η₀(1 + 2.5φ) → 상대점도 η_rel = η/η₀ = 1 + 2.5φ (φ = 입자 부피분율) (S23). 묽은 구형 입자 콜로이드에 적용."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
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
      "Coacervate : 음하전 및 양하전 친수성 콜로이드를 섞으면 입자들은 서로 결합해 분산계에서 분리되어 콜로이드성 응집체가 풍부한 새로운 층을 형성한다."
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
      "제타전위는 입자 표면이 아니라 입자와 함께 움직이는 층의 경계, 전단면(shear plane)에서의 전위. 전기영동 속도(이동도 v/E)로 계산하며 콜로이드 안정성의 지표다.",
      "4가지 짝으로 외우기: 전기영동(전압 → 입자가 움직임) ↔ 침강전위(입자가 움직여서 → 전위 생김) / 전기삼투(전 압 → 액체가 움직임) ↔ 유동전위(액체가 흘러서 → 전위 생김)."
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
    "stem": "동전기 현상 중 전기삼투(electroosmosis)에 해당하는 설명으로 옳은 것은?",
    "options": [
      "하전된 입자가 분산된 액체에 전압을 걸었을 때 입자가 반대 전하의 전극으로 이동하는 현상",
      "입자와 함께 이동하는 용매층 경계(전단면)와 벌크 용액 사이의 전위차인 제타 전위",
      "하전된 입자가 중력에 의해 액체 속을 침강할 때 전위가 생성되는 현상",
      "하전된 고체 입자(다공성 막)가 고정된 상태에서 전압을 걸면 액체가 이동하는 현상",
      "압력 차로 다공성 마개나 입자층을 통해 액체가 흐를 때 전위가 생성되는 현상"
    ],
    "answers": [
      3
    ],
    "answerText": "4)",
    "choiceNotes": {
      "0": "✕ 전기영동(electrophoresis): 액체가 고정되어 있고 외부 전압에 의해 하전된 입자 자체가 반대 전극으로 이동하는 현상",
      "1": "✕ 제타 전위(zeta potential): 입자 표면에 붙어 함께 움직이는 용매층 경계(전단면)와 먼 용액(벌크) 사이의 전위차 값으로, 전기삼투 현상 자체가 아님",
      "2": "✕ 침강전위(sedimentation potential): 하전된 입자가 중력으로 떨어지면서 전하 분리가 일어나 전위차가 '발생'하는 현상",
      "3": "○ 전기삼투(electroosmosis): 고체(하전된 입자·막)가 고정되어 움직이지 못할 때 외부 전압을 걸면, 반대로 액체가 이동하는 현상 — 전기영동의 반대 원리 (S29)",
      "4": "✕ 유동전위(streaming potential): 압력을 가해 액체를 다공성 고체층으로 밀어 통과시킬 때 전위차가 '발생'하는 현상 (전기삼투의 정반대)"
    },
    "exp": [
      "📌 [원문 보완 참고] 실제 2024년 복원본에서 제타 전위 선지가 '(제타전위 정의 ~~~)한 제타전위'로 생략되어 있어 완전한 문장으로 정비했습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "미복원 원문→심화 객관식",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch21_19_28",
    "ch": 21,
    "code": "19-28",
    "group": "전기적·입체적 안정화 · Schulze-Hardy · DLVO · Hofmeister · Coacervation",
    "freq": 7,
    "ppt": "S33–34",
    "type": "single",
    "stem": "친용매성(lyophilic) 콜로이드가 안정하게 유지되는 핵심 안정화 기전 2가지로 옳은 것은?",
    "options": [
      "입자 크기 증대(오스트발트 숙성)와 밀도차 증가",
      "DLVO 인력 극대화와 반데르발스 결합 강화",
      "전기적 안정화(표면 전하 반발)와 입체적 안정화(보호 용매층 형성)",
      "표면 전하 완전 중화(등전점 유지)와 탈수(알코올 첨가)",
      "전해질 소량 첨가에 의한 감작작용과 고온 가열에 의한 변성"
    ],
    "answers": [
      2
    ],
    "answerText": "전기적 안정화(분산 입자에 전기적 하전 부여), 입체적 안정화(입자 주위를 보호 용매층으로 둘러쌈)",
    "choiceNotes": {
      "0": "✕ 침강·불안정화 요인",
      "1": "✕ 인력 극대화는 응집·침전 유발",
      "2": "○ 친용매성 콜로이드는 ① 전기적 하전 + ② 입자 주위 용매층(수화층·입체 장애)의 이중 안정화",
      "3": "✕ 등전점 중화 + 탈수(알코올)는 친용매성 콜로이드를 오히려 침전(염석/탈용매화)시킴",
      "4": "✕ 감작·변성은 불안정화 요인"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [
      "친용매성 졸 안정화 = 전기적(전하) + 입체적(용매층으로 감쌈). 소용매성 졸은 전하로만 안정화되므로 전해질을 조금 넣으면 안정, 많이 넣으면 제타전위가 떨어져 응석.",
      "Schulze-Hardy: 반대 전하 이온의 원자가가 클수록(Na⁺ < Ca²⁺ < Al³⁺) 응석력이 급격히 커진다. DLVO = 정전기 반발력 + 반데르발스 인력의 합으로 안정성 설명.",
      "친수성 졸은 염을 아주 많이 넣어야 물을 뺏겨 침전(염석). 응고시키는 힘 순서 = Hofmeister 계열(citrate > tartrate > sulfate > acetate > chloride > nitrate > bromide > iodide).",
      "코아세르베이션: 양전하 콜로이드 + 음전하 콜로이드가 만나 뭉쳐 새 층으로 분리. 예) 젤라틴(pH 4.7 이하에서 +) + 아카시아(−)를 산성에서 섞을 때 → 물리적 배합금기."
    ],
    "prof": [
      "소량 전해질은 하전을 부여해 안정화, 너무 많으면 오히려 응집 — Schulze-Hardy 규칙: 반대 전하 이온의 원자가가 클수록 응석력이 빠르게 증가."
    ],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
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
    "stem": "콜로이드 분산계의 안정성과 응석에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "코아세르베이트(coacervate)는 하전되지 않은 두 소수성 콜로이드가 결합하여 형성되는 침전물이다.",
      "Hofmeister 계열에 따르면 음이온의 친수성 졸 염석 능력은 citrate > tartrate > sulfate > acetate > chloride > nitrate > bromide > iodide 순이다.",
      "소용매성 졸은 입자 주위에 두꺼운 용매화층이 형성되어 있어 전해질 첨가에 매우 안정하다.",
      "Schulze–Hardy 규칙에 따르면 콜로이드를 응석시키는 전해질의 능력은 입자와 반대 전하를 띤 이온의 원자가가 커질수록 급격히 증가한다.",
      "소용매성 졸은 분산매와의 친화력이 높아 열역학적으로 안정하다."
    ],
    "answers": [
      1,
      3
    ],
    "answerText": "2), 4)",
    "choiceNotes": {
      "0": "✕ coacervate는 서로 반대 전하를 띤(양하전·음하전) 친수성 콜로이드가 결합해 형성되는 고분자 농축층 (S34)",
      "1": "○ Hofmeister 계열(염석 효과 순서)의 정확한 서술 (S34)",
      "2": "✕ 소용매성 졸은 용매화층이 거의 없고 전기적 하전만으로 안정화되므로 소량의 전해질에도 쉽게 불안정해짐",
      "3": "○ Schulze–Hardy 규칙의 정확한 서술 — 반대 전하 이온 원자가↑ → 응석력 급증 (S33)",
      "4": "✕ 소용매성 졸은 열역학적으로 불안정. 열역학적으로 안정한 것은 친용매성·회합 콜로이드"
    },
    "exp": [
      "📌 [원문 보완 참고] 실제 2023년 복원본에서 보기 3) '호프마이스터 맞는 설명', 보기 4) '코아세르베이트는 하전되지 않은 ~ 틀린 설명'으로 요약되어 있던 선지를 실전 문장으로 재구성했습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "미복원 원문→심화 객관식",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch21_24_4",
    "ch": 21,
    "code": "24-4",
    "group": "전기적·입체적 안정화 · Schulze-Hardy · DLVO · Hofmeister · Coacervation",
    "freq": 7,
    "ppt": "S33–34",
    "type": "multi",
    "stem": "콜로이드 안정성과 Hofmeister(이액) 계열 및 Schulze–Hardy 법칙에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "친용매성 콜로이드의 염석(salting out)에서는 이온의 수화능력이 큰 Hofmeister 계열 순으로 침전력이 크다(예: citrate > acetate > iodide).",
      "친용매성 콜로이드는 소량의 전해질에는 안정하지만, 다량의 전해질을 넣으면 탈수되어 염석될 수 있다.",
      "DLVO 이론에서 총 상호작용 에너지는 반데르발스 인력과 전기이중층 정전기적 반발력의 합으로 설명된다.",
      "Schulze–Hardy 법칙에 따라 소용매성 콜로이드의 응고력은 반대 전하 이온의 원자가(가수)가 클수록 급격히 증가한다.",
      "Hofmeister 계열에서 수화능력이 가장 작은 iodide(I⁻)가 citrate보다 항상 더 강한 염석 효과를 보인다."
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "answerText": "복원 불가 (보기 3은 Hofmeister series 순서 : citrate > acetate > iodide로 옳은 순서)",
    "choiceNotes": {
      "0": "○ Hofmeister series: citrate > tartrate > sulfate > acetate > chloride > nitrate > bromide > iodide",
      "1": "○ 친용매성 콜로이드는 수화층이 있어 소량 전해질엔 안정하나, 다량 전해질·알코올로 탈수 시 침전",
      "2": "○ DLVO = V_A(반데르발스 인력) + V_R(전기이중층 반발력)",
      "3": "○ Schulze–Hardy 법칙: 응고력 ∝ z⁶ (3가 ≫ 2가 ≫ 1가)",
      "4": "✕ 반대: 수화능력이 큰 citrate가 물을 더 강하게 빼앗아 염석력이 훨씬 큼"
    },
    "exp": [
      "보기 1~2(lyophobic/lyophilic)는 안정화 방식 비교로 S33 내용(친용매성 = 전기적 + 입체적, 소용매성 = 전하로만), 보기 3 Hofmeister 순서 citrate > acetate > iodide는 옳은 순서 (S34), 보기 4 \"볼츠만\"은 DLVO 이론(정전기반발 + 반데르발스 인력) 관련으로 추정."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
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
      "2": "○ Hofmeister 계열(음이온 염석 능력 순): citrate > tartrate > sulfate > acetate > chloride > nitrate > bromide > iodide 순과 일치 (S34)",
      "4": "✕ 반대: Schulze–Hardy 규칙에 따르면 반대 전하 이온의 원자가(1가 → 2가 → 3가)가 커질수록 콜로이드를 응석·침전시키는 힘은 빠르게 '증가'함 (약 1 : 60 : 700 수준) (S33)",
      "0": "✕ 문제 표현이 '친용매성 겔'로 되어 있으나, 친용매성 콜로이드는 전기적 하전뿐 아니라 '용매화층(입체 안정화)'이 핵심이며, 전기적 하전만으로 안정화되는 것은 소용매성 졸",
      "1": "✕ '소용매성 겔'이 아니라 '소용매성 졸'에 대한 서술(표 21-2). 소용매성 졸은 용매화층이 없어 오직 전기적 반발력으로만 안정화됨",
      "3": "○ 코아세르베이션(coacervation)의 정확한 정의 — 서로 반대 전하를 띤 친수성 콜로이드가 정전기적으로 결합해 고분자가 농축된 액적층(coacervate)으로 분리됨 (S34)"
    },
    "exp": [
      "※ 1), 2)는 강의자료(S33)의 \"졸(sol)\" 서술과 내용은 같으나 \"겔\"로 복원되어 있습니다. 족보 정답이 3), 4)인 것으로 보아 실제 보기에 틀린 표현이 있었을 가능성이 큽니다. 강의자료 기준 : 친용매성 졸 = 전기적 + 입체적 안정화, 소용매성 졸 = 전하에 의해서만안정화."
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
    "type": "single",
    "stem": "음하전 친수성 콜로이드와 양하전 친수성 콜로이드를 혼합했을 때 입자들이 서로 결합해 분산계에서 분리되며 콜로이드 응집체가 풍부한 새로운 액체층을 형성하는 현상은?",
    "options": [
      "염석 (Salting out)",
      "이장 (Syneresis)",
      "코아세르베이션 (Coacervation)",
      "투석 (Dialysis)",
      "감작작용 (Sensitization)"
    ],
    "answers": [
      2
    ],
    "answerText": "Coacervate (coacervation)",
    "choiceNotes": {
      "0": "✕ 염석은 다량 전해질에 의한 탈수 침전",
      "1": "✕ 이장은 겔 수축에 의한 액체 압출",
      "2": "○ 반대 전하 친수성 콜로이드 혼합 → 콜로이드 풍부층(coacervate) 분리 = 코아세르베이션(마이크로캡슐 제조에 응용)",
      "3": "✕ 투석은 반투막을 이용한 저분자 전해질 제거",
      "4": "✕ 감작작용은 소용매성 졸에 반대 전하 콜로이드 소량 첨가 시 응고 촉진"
    },
    "exp": [
      "키워드: 음하전 + 양하전 친수성 콜로이드를 섞음 → 결합해 분리 → 콜로이드 응집체가 풍부한 새 층 = Coacervate(코아세르베이트) (S34).",
      "거대분자 용액이 두 액체층으로 나뉘는 현상은 코아세르베이션(coacervation)."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch21_22_1",
    "ch": 21,
    "code": "22-1",
    "group": "전기적·입체적 안정화 · Schulze-Hardy · DLVO · Hofmeister · Coacervation",
    "freq": 7,
    "ppt": "S33–34",
    "type": "single",
    "stem": "pH 4.7 이하의 산성 용액에서 양전하를 띠는 젤라틴(pI ≈ 4.7)과 음전하를 띠는 아라비아고무(acacia) 용액을 혼합할 때 나타나는 대표 현상과 응용은?",
    "options": [
      "보호작용(protective action) — 금수(gold number) 측정에 활용",
      "케이킹(caking) — 해교 현탁제의 비가역 고결",
      "염석(salting out) — 무기 전해질 침전",
      "전상(phase inversion) — w/o 유제를 o/w 유제로 전환",
      "복합 코아세르베이션(complex coacervation) — 마이크로캡슐 피막 형성에 활용"
    ],
    "answers": [
      4
    ],
    "answerText": "Coacervation (코아세르베이션)",
    "choiceNotes": {
      "0": "✕ 보호작용은 소용매성 졸 + 다량 친수성 콜로이드",
      "1": "✕ 케이킹은 현탁제 침강 고결",
      "2": "✕ 염석은 고농도 염 첨가 현상",
      "3": "✕ 전상은 유제 상 반전",
      "4": "○ 산성에서 양전하 젤라틴 + 음전하 아카시아 → 정전기적 복합 코아세르베이션(마이크로캡슐화 대표 예)"
    },
    "exp": [
      "젤라틴의 pI = 4.7 → 그 이하 pH에서 (+), 아카시아는 (−) → 정전기적 결합 → 2개 액체층 분리. 물리적 배합금기에해당 (S34)",
      "젤라틴은 등전점(pI 4.7) 아래(산성)에서 양전하, 아라비아고무(아카시아)는 음전하 → 반대 전하끼리 결합해 두 상으로 분리 = 코아세르베이션 (S34).",
      "제제학적으로는 물리적 배합금기에 해당. 마이크로캡슐 제조에 이용하기도 한다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch21_19_29",
    "ch": 21,
    "code": "19-29 = 22-2",
    "group": "Sensitization · Protective action · Gold number · 차질산비스무스 예",
    "freq": 3,
    "ppt": "S35",
    "type": "single",
    "stem": "소용매성(소수성) 콜로이드 입자에 다량의 친수성 콜로이드를 첨가하면 입자 표면에 흡착·피복되어 전해질에 의한 응고로부터 안정화되는 현상은?",
    "options": [
      "전기삼투 (Electroosmosis)",
      "코아세르베이션 (Coacervation)",
      "감작작용 (Sensitization)",
      "보호작용 (Protective action)",
      "도난 평형 (Donnan equilibrium)"
    ],
    "answers": [
      3
    ],
    "answerText": "보호작용 (protective action)",
    "choiceNotes": {
      "0": "✕ 전기삼투는 전기장 하 액체 이동",
      "1": "✕ 코아세르베이션은 반대 전하 친수성 콜로이드 간 상분리",
      "2": "✕ 감작작용은 '소량' 첨가 시 응고가 촉진되는 반대 현상",
      "3": "○ 다량의 친수성 콜로이드가 소수성 입자를 피복해 안정화 = 보호작용 (소량 첨가 시 감작작용과 구분)",
      "4": "✕ 도난 평형은 반투막 양측 확산성 이온 분포"
    },
    "exp": [
      "정의: 다량의 친수성 콜로이드를 소수성 입자에 가하면 표면에 흡착되어 계가 안정화 = 보호작용(protective action) (S35).",
      "반대 개념: 반대 전하 콜로이드를 소량 가하면 오히려 응고 = 감작작용(sensitization)."
    ],
    "conceptNote": [],
    "easy": [
      "감작작용 = 반대 전하 콜로이드를 \"조금\" → 오히려 응고 / 보호작용 = 친수성 콜로이드를 \"많이\" → 표면을 덮어안정화. 보호작용의 지표 = 금수(gold number)(작을수록 보호력 강함).",
      "차질산비스무스 + 트라가칸트: Bi³⁺가 검을 감작시켜 cake → 인산염·구연산염을 넣으면 부분 응집으로 cake 감소."
    ],
    "prof": [
      "sensitization, protective action, 차질산비스무트–트라가칸트 예 — \"이런 거 반드시 기억해야 돼요\"."
    ],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch21_19_30",
    "ch": 21,
    "code": "19-30",
    "group": "Sensitization · Protective action · Gold number · 차질산비스무스 예",
    "freq": 3,
    "ppt": "S35",
    "type": "single",
    "stem": "다량의 친수성 콜로이드를 소수성 입자에 가해 안정화시키는 현상 (A)와, 이 능력을 정량화하는 지표 (B)의 해석으로 옳은 것은?",
    "options": [
      "(A) 감작작용 — (B) 금수(gold number): 금수가 작을수록 보호력이 크다.",
      "(A) 보호작용 — (B) 수가(water number): 수가가 작을수록 보호력이 크다.",
      "(A) 보호작용 — (B) 금수(gold number): 금수가 클수록 보호력이 크다.",
      "(A) 보호작용 — (B) 금수(gold number): 금수가 작을수록 적은 양으로 보호하므로 보호력이 크다.",
      "(A) 염석작용 — (B) HLB 값: HLB가 클수록 보호력이 크다."
    ],
    "answers": [
      3
    ],
    "answerText": "A : 보호작용, B : gold number(금수)",
    "choiceNotes": {
      "0": "✕ 감작작용이 아니라 보호작용",
      "1": "✕ 수가는 반고형 기제의 수분 흡수량",
      "2": "✕ 금수는 '최소 필요량'이므로 작을수록 보호력이 큼(젤라틴 0.005~0.01이 가장 강력)",
      "3": "○ 보호작용의 정량 지표 = 금수(gold number, 적색 금졸 10 mL의 색변화 방지에 필요한 최소 보호콜로이드 mg 수) → 작을수록 보호력 강함",
      "4": "✕ HLB는 유화제 지표"
    },
    "exp": [
      "A = 보호작용, B = gold number(금수) — 금 졸 10 mL에 10% NaCl 1 mL를 넣을 때 붉은색 → 자주색 변화를 막는 데 필요한 보호콜로이드의 최소 무게(mg). 작을수록 보호력이 강하다 (S35)."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch21_24_5",
    "ch": 21,
    "code": "24-5",
    "group": "Sensitization · Protective action · Gold number · 차질산비스무스 예",
    "freq": 3,
    "ppt": "S35",
    "type": "multi",
    "stem": "콜로이드의 보호작용(protective action)에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "소수성 콜로이드 입자에 다량의 친수성 콜로이드를 가하면, 친수성 콜로이드가 입자 표면에 흡착·피복되어 계가 안정화된다.",
      "보호작용의 세기를 나타내는 금수(gold number)는 금 졸 10 mL에 10% NaCl 수용액 1 mL를 가할 때 붉은색에서 자주색으로 변하는 것을 막는 데 필요한 보호 콜로이드의 최소 무게(mg)이다.",
      "차질산비스무스(Bi³⁺, 양전하) 현탁액에 음전하 친수성 검(tragacanth 등)을 다량 첨가하면, 검이 입자 표면을 감싸 보호작용으로 안정화할 수 있다.",
      "비이온성 계면활성제 미셀에서 중심 밖으로 나온 꼬리가 접히며 palisade 층이 파괴되어 가용화가 줄어드는 현상이 보호작용이다.",
      "반대 전하를 띤 소수성 콜로이드에 친수성 또는 소수성 콜로이드를 소량 가했을 때 전하 중화로 침전이 촉진되는 현상을 보호작용이라 한다."
    ],
    "answers": [
      0,
      1,
      2
    ],
    "answerText": "1), 2), 3)",
    "choiceNotes": {
      "0": "○ 보호작용(protective action)의 정확한 정의 — 다량의 친수성 콜로이드가 소수성 입자를 감싸 전해질에 의한 응석을 막아줌 (S35)",
      "1": "○ 금수(gold number)의 정확한 정의 — 금수가 작을수록 적은 양으로도 색 변화(응석)를 막으므로 보호력이 뛰어남 (S35)",
      "2": "○ 차질산비스무스(Bi³⁺)–트라가칸트 검은 감작·보호작용의 대표 예시 — 소량이면 감작으로 뭉치지만, 다량을 가하면 입자를 피복해 보호작용으로 안정화됨 (S35)",
      "3": "✕ 이는 비이온성 계면활성제 미셀의 palisade 층 붕괴에 따른 가용화 감소 기전(S37)으로, 콜로이드 보호작용과 무관",
      "4": "✕ 소량의 콜로이드를 가했을 때 전하가 중화되거나 입자끼리 다리가 놓여 오히려 침전이 촉진되는 현상은 보호작용이 아니라 '감작작용(sensitization)' (S35)"
    },
    "exp": [
      "📌 [원문 구체화 참고] 실제 2024년 복원본에서 'Bi 3+와 gum 반응'으로만 축약되어 있던 선지와 주어가 생략된 선지들을 강의자료(S35) 기준의 완전한 문장으로 구체화했습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "미복원 원문→심화 객관식",
    "verified": "원본 개념·답안 기반 심화 선지",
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
      "친수성 용매에서 소수성 입자는 미셀 내부와 palisade층에 분포할 수 있다.",
      "극성부위를 접어 palisade층 안으로 침입하면 구조가 파괴되고 운반능력이 증가한다."
    ],
    "answers": [
      1,
      2,
      3
    ],
    "answerText": "2), 3), 4)",
    "choiceNotes": {
      "0": "✕ 소수성(비극성) 분자는 core에. 표면에 흡착되는 것은 극성 가용화물",
      "1": "○ 미셀은 core(비극성)에서 표면으로 갈수록 극성이 증가하는 구배를 가짐 (S36)",
      "2": "○ 탄화수소 core 반지름이 커질수록 소수성 약물을 더 많이 담음(이온성 계면활성제 미셀) (S37)",
      "3": "○ 소수성 약물은 core와 palisade 층 모두에서 가용화될 수 있음 (S36)",
      "4": "✕ palisade 층이 파괴되면 가용화(운반) 능력 감소"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [
      "가용화 = 미셀이 안 녹는 약을 품어서 녹은 것처럼 만드는 것. 비극성 약 → 미셀 core(탄화수소 내부), 극성 약 → 미셀 표면, 그 사이 palisade 층에서도 가용화된다.",
      "소수성 약을 core에 넣을 땐 계면활성제 알킬 사슬이 길수록 가용화↑. 비이온성 계면활성제는 극성기가 접혀 core로 들어가 palisade 층을 망가뜨리면 가용화 능력이 떨어질 수 있다."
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
    "group": "하이드로겔 · 미립자 · 마이크로에멀젼 · 리포좀 · 미셀 · 나노입자 · 나노결정 (표 21-5)",
    "freq": 8,
    "ppt": "S38–46",
    "type": "multi",
    "stem": "콜로이드 약물송달시스템(DDS) 제형과 그 특성의 연결로 옳은 것을 모두 고르시오.",
    "options": [
      "마이크로에멀전(Microemulsion) — 열역학적으로 안정하고 광학적으로 투명한 액체 분산계",
      "나노결정(Nanocrystal) — 약물 결정을 나노화해 비표면적을 극대화함으로써 용출 속도 개선",
      "리포좀(Liposome) — 인지질 이중층 소포체로 내부 수상에 친수성, 지질막에 소수성 약물을 각각 봉입 가능",
      "미셀(Micelle) — 양친매성 분자가 CMC 이상에서 회합해 난용성 약물을 가용화",
      "하이드로겔(Hydrogel) — 물을 전혀 흡수하지 않는 소수성 결정 분말로 즉방성 정제에만 사용"
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "answerText": "하이드로겔, 미립구/미립자, (마이크로)에멀젼, 리포좀, 미셀, 나노입자, 나노결정 중 4가지 + 위 표 21-5의 특 성",
    "choiceNotes": {
      "0": "○ 마이크로에멀전은 일반 에멀전과 달리 열역학적 안정 + 투명",
      "1": "○ 나노결정은 표면적 증가로 BCS II군 난용성 약물 용출 개선",
      "2": "○ 리포좀의 대표 특성(양쪽성 약물 탑재 가능)",
      "3": "○ 미셀의 대표 특성(난용성 약물 가용화)",
      "4": "✕ 하이드로겔은 다량의 물을 품는 3차원 친수성 가교망"
    },
    "exp": [
      "예) 리포좀 : 인지질 이중층, 친수성 약물은 core·소수성 약물은 이중층, 표적화 / 미셀 : 소수성 core에 난용성 약물 봉입 / 하이드로겔 : 서방형·조직공학 / 마이크로에멀젼 : 가용화 우수, 저장 기간 김",
      "※ 14-3 표 21-5는 강의에서 \"참고용으로 보라\"고 하신 부분입니다. 46"
    ],
    "conceptNote": [],
    "easy": [
      "콜로이드의 약학적 응용 1순위 = 용해도 증가. 콜로이드형 DDS = 하이드로겔, 미립구, 마이크로에멀젼, 리포솜, 미셀, 나노입자, 나노결정.",
      "하이드로겔 = 분산매가 물인 겔. 서방형 DDS + 조직공학(상처 치료, 연골 지지체). 빛·압력·pH·온도·전기에 반응하게 만들 수 있다.",
      "미립자(0.2~5 μm)는 나노입자보다 표면적이 작아 천천히 방출 → 피하 주사용 서방형에 많이 쓴다.",
      "리포솜 = 인지질 이중층(단층·다층 모두 가능) + 안쪽 물 core. 표면에 고분자·항체를 붙여 표적화.",
      "\"시험에 자주 내는 부분\": 소수성 약물은 미셀의 내부(소수성 core)에 탑재된다 — 표면에 흡착되는 게 아니다."
    ],
    "prof": [
      "\"제가 시험 때 자주 내는 부분\" — 소수성 약물은 미셀의 내부 공간(core)에 탑재된다. 바깥 표면에 흡착되지 않는다.",
      "리포솜은 단층·다층 모두 만들 수 있다 — \"멀티라멜라가 불가능한 게 아니다\"; 친수성 약물은 안쪽 수상 공간에 탑재.",
      "나노입자는 표면적이 커 용출이 빠르므로, 서방형에는 마이크로 입자를 많이 만든다."
    ],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch21_15_26",
    "ch": 21,
    "code": "15-26",
    "group": "하이드로겔 · 미립자 · 마이크로에멀젼 · 리포좀 · 미셀 · 나노입자 · 나노결정 (표 21-5)",
    "freq": 8,
    "ppt": "S38–46",
    "type": "multi",
    "stem": "미셀(micelle)의 형성 원리, 구조 및 약학적 응용에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "수용액에서 탄화수소 꼬리가 내부 비극성 core를 이루고 친수성 머리기가 물 쪽을 향한다.",
      "미셀은 항상 비가역적 공유결합으로 고정되어 있어 CMC 이하로 희석해도 절대 해리되지 않는다.",
      "고분자 미셀은 저분자 계면활성제 미셀보다 CMC가 훨씬 낮아 혈중 희석에 대한 안정성이 높다.",
      "양친매성 분자(계면활성제)가 임계미셀농도(CMC) 이상에서 보통 50개 이상 자발적으로 회합해 형성된다.",
      "난용성 약물을 미셀 내부 또는 palisade 층에 봉입해 가용화(solubilization)할 수 있다."
    ],
    "answers": [
      0,
      2,
      3,
      4
    ],
    "answerText": "형성원리 : 양친매성 물질(계면활성제)이 CMC 이상에서 50개 이상 회합 / 구조 : 수용액에서 탄화수소 꼬리는 내부(소수성 core), 친수성 머리는 바깥 / 응용 : 소수성 core에 난용성 약물 봉입 → 가용화·전달, 표면 리간드 수 식",
    "choiceNotes": {
      "0": "○ 수용액 정상 미셀의 구조",
      "1": "✕ 미셀은 비공유 평형 회합체이므로 CMC 이하로 희석되면 단량체로 해리됨",
      "2": "○ 고분자 미셀의 낮은 CMC는 생체 내 희석 안정성의 핵심 장점",
      "3": "○ CMC 이상에서 50개 이상 단량체가 자발 회합",
      "4": "○ 난용성 약물 가용화·주사제/경구제 흡수 개선에 응용"
    },
    "exp": [
      "형성원리: 양친매성 물질(계면활성제)이 CMC 이상에서 50개 이상 회합 (S6)",
      "구조: 수용액에서 탄화수소 꼬리는 안쪽(소수성 core), 친수성 머리는 바깥 / 비극성 용매에서는 역미셀 (S7)",
      "약학적 응용: 난용성 약물을 core에 넣는 가용화(S36–37), 미셀 약물전달시스템(표면 리간드 수식, S44), 예) 고분자 미셀 항암제. 혈관 투여 시 CMC가 낮을수록 희석돼도 안 깨져 유리."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch21_17_28",
    "ch": 21,
    "code": "17-28",
    "group": "하이드로겔 · 미립자 · 마이크로에멀젼 · 리포좀 · 미셀 · 나노입자 · 나노결정 (표 21-5)",
    "freq": 8,
    "ppt": "S38–46",
    "type": "single",
    "stem": "세포막 구성성분과 유사한 인지질 이중층으로 이루어져, 안쪽 수상 공간에는 수용성 약물을, 인지질 막 사이에는 지용성 약물을 탑재할 수 있는 콜로이드 제형은?",
    "options": [
      "나노결정 (Nanocrystal)",
      "고분자 미셀 (Polymeric micelle)",
      "리포좀 (Liposome)",
      "고체지질나노입자 (SLN)",
      "마이크로에멀전 (Microemulsion)"
    ],
    "answers": [
      2
    ],
    "answerText": "Liposome (리포좀)",
    "choiceNotes": {
      "0": "✕ 나노결정은 순수 약물 결정 입자",
      "1": "✕ 미셀은 단일층(monolayer) 회합체로 내부 수상 공간이 없음",
      "2": "○ 리포좀 = 인지질 이중층 소포체(수상 core + 지질 이중층 막)",
      "3": "✕ SLN은 고체 지질 매트릭스 코어(이중층 수상 코어 아님)",
      "4": "✕ 마이크로에멀전은 단일 계면활성제 막으로 둘러싸인 액적"
    },
    "exp": [
      "키워드: 세포막과 비슷한 인지질, 이중층 안쪽 물 core엔 수용성 약물, 막 사이엔 지용성 약물, 단층·다층 모두 가능",
      "→ Liposome(리포솜) (S43)."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch21_19_31",
    "ch": 21,
    "code": "19-31 = 21-22",
    "group": "하이드로겔 · 미립자 · 마이크로에멀젼 · 리포좀 · 미셀 · 나노입자 · 나노결정 (표 21-5)",
    "freq": 8,
    "ppt": "S38–46",
    "type": "single",
    "stem": "친수성(수성) 용매에 분산된 리포좀(liposome)에서 친수성 약물과 소수성(수난용성) 약물이 각각 주로 봉입되는 위치로 옳은 것은?",
    "options": [
      "친수성·소수성 약물 모두 리포좀 바깥 표면에만 공유결합으로 탑재",
      "친수성 약물만 내부 수성 코어에 봉입 가능하며 소수성 약물은 탑재 불가",
      "친수성 약물: 내부 수성 코어 / 소수성 약물: 인지질 이중층 비극성 꼬리 영역",
      "소수성 약물만 내부 수성 코어에 봉입 가능하며 친수성 약물은 탑재 불가",
      "친수성 약물: 인지질 이중층 비극성 꼬리 영역 / 소수성 약물: 내부 수성 코어"
    ],
    "answers": [
      2
    ],
    "answerText": "친수성 약물 → 안쪽 수성 core / 수난용성(소수성) 약물 → 인지질 이중층 사이의 비극성(탄화수소 꼬리) 부분",
    "choiceNotes": {
      "0": "✕ 물리적 봉입이 기본이며 표면 공유결합이 필수 아님",
      "1": "✕ 친수성·소수성 모두 탑재 가능한 것이 리포좀의 장점",
      "2": "○ 친수성 약물 → 내부 수상 공간, 소수성 약물 → 인지질 이중층 막 사이의 비극성 영역",
      "3": "✕ 소수성 약물은 수성 코어가 아니라 이중층 막 내부에 위치",
      "4": "✕ 위치가 정반대로 바뀜"
    },
    "exp": [
      "원리 : 리포좀은 인지질이 물속에서 친수성 머리를 내·외부 수상 쪽으로, 소수성 꼬리를 서로 마주보게 배열한 이중층구조이므로, \"like dissolves like\"에 따라 소수성 약물은 이중층의 소수성 영역에, 친수성 약물은 내부 수상에 분배된다.",
      "※ 족보 정리본(21-22)의 모범답안은 \"친수성 약물은 리포좀 내부에 봉입\"으로 되어 있으나, 문제는 \"수난용성\" 약물을 묻고 있으므로 이중층 사이가 정답입니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch21_22_3",
    "ch": 21,
    "code": "22-3",
    "group": "하이드로겔 · 미립자 · 마이크로에멀젼 · 리포좀 · 미셀 · 나노입자 · 나노결정 (표 21-5)",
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
      "2": "✕ 수난용성 물질은 core가 아닌 지질 이중층",
      "3": "○ 천연·합성 인지질로 구성 (S43)",
      "4": "✕ 인지질 자체가 양친매성 물질"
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
    "group": "하이드로겔 · 미립자 · 마이크로에멀젼 · 리포좀 · 미셀 · 나노입자 · 나노결정 (표 21-5)",
    "freq": 8,
    "ppt": "S38–46",
    "type": "multi",
    "stem": "리포좀(liposome)에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "리포좀은 바깥쪽 인지질 이중층과 안쪽 수상(액상) 코어로 구성되어 친수성·소수성 약물을 모두 봉입할 수 있다.",
      "리포좀은 인지질 단일층(monolayer)만으로 이루어져 있어 친수성 약물은 내부에 봉입할 수 없다.",
      "리포좀 표면에 표적 리간드(ligand)나 PEG를 수식하여 표적 지향성과 혈중 체류시간을 높일 수 있다.",
      "리포좀은 계면활성제 미셀과 달리 항상 자발적으로 형성되며 열역학적으로 완전히 안정하다.",
      "리포좀의 인지질 이중층은 단층(unilamellar) 또는 다층(multilamellar) 구조를 모두 형성할 수 있다."
    ],
    "answers": [
      0,
      2,
      4
    ],
    "answerText": "1), 3), 5)",
    "choiceNotes": {
      "0": "○ 내부 수상 코어에 친수성 약물, 지질 이중층 내부에 소수성 약물을 봉입 가능 (S43)",
      "1": "✕ 리포좀은 인지질 이중층(bilayer) 구조이며, 내부 수상 공간에 친수성 약물을 봉입할 수 있음",
      "2": "○ 리포좀 표면은 리간드·PEG 등으로 수식해 능동 표적화·스텔스 리포좀 설계 가능 (S43)",
      "3": "✕ 리포좀은 열역학적으로 준안정/불안정해 보관 중 응집·융합 등이 일어날 수 있음",
      "4": "○ 리포좀은 SUV·LUV 같은 단층(unilamellar)과 MLV 같은 다층(multilamellar) 구조 모두 가능 (S43)"
    },
    "exp": [
      "강의자료(S43) 기준으로는 리포좀도 \"표적화를 위해 표면을 polymer chain, targeting moiety, antibody 등으로수식 가능\"하므로 1)의 내용 자체는 옳습니다. 원문 복원이 불확실한 문항.",
      "📌 [원문 보완 참고] 실제 2024년 복원본은 3개 선지에 '..?' 메모가 달려 있어, 리포좀 핵심 개념(이중층·단층/다층·표면 수식·열역학적 안정성) 5지선다로 정비했습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "미복원 원문→심화 객관식",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch21_25_15",
    "ch": 21,
    "code": "25-15",
    "group": "하이드로겔 · 미립자 · 마이크로에멀젼 · 리포좀 · 미셀 · 나노입자 · 나노결정 (표 21-5)",
    "freq": 8,
    "ppt": "S38–46",
    "type": "single",
    "stem": "미셀에 대한 설명으로 옳은 것은?",
    "options": [
      "수용성 환경에서 수난용성 물질이 미셀 표면에 흡착됨",
      "표면에 각종 리간드를 부착할 수 있음",
      "지질 이중층으로 이루어짐",
      "유상과 수상으로 구성되어 있음",
      "분산매가 물일 때의 gel임"
    ],
    "answers": [
      1
    ],
    "answerText": "2)",
    "choiceNotes": {
      "0": "✕ 수난용성 물질은 소수성 core에 봉입 (표면 흡착은 극성 가용화물)",
      "1": "○ 미셀 표면에도 리간드(표적 부위)를 붙여 표적화할 수 있다 (S44)",
      "2": "✕ 지질 이중층 = 리포좀. 미셀은 단일층",
      "3": "✕ 유상/수상으로 구성 = 에멀젼",
      "4": "✕ 분산매가 물인 gel = 하이드로겔"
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
    "id": "ch22_25_18",
    "ch": 22,
    "code": "25-18",
    "group": "혼합가공된 첨가제 · Cellactose",
    "freq": 1,
    "ppt": "S15",
    "type": "single",
    "stem": "α-유당 일수화물(75%)과 분말 셀룰로스(25%)를 혼합가공(co-processing)하여 단순 물리 혼합보다 뛰어난 유동성과 성형성을 갖도록 만든 대표 첨가제는?",
    "options": [
      "Sodium lauryl sulfate (SLS)",
      "Colloidal silicon dioxide",
      "Cellactose (셀락토스)",
      "Magnesium stearate",
      "Hypromellose (HPMC)"
    ],
    "answers": [
      2
    ],
    "answerText": "Cellactose (혼합가공 첨가제, co-processed excipient)",
    "choiceNotes": {
      "0": "✕ SLS는 음이온성 계면활성제(습윤제·친수성 활택제)",
      "1": "✕ 콜로이드성 이산화규소는 유동화제(glidant)",
      "2": "○ Cellactose = α-lactose monohydrate 75% + powdered cellulose 25% 혼합가공 첨가제(co-processed excipient)",
      "3": "✕ 스테아르산 마그네슘은 소수성 활택제",
      "4": "✕ HPMC는 단일 셀룰로스 에터 고분자"
    },
    "exp": [
      "α-lactose monohydrate와 powdered cellulose를 75 : 25(3 : 1)로, 화학적 변화 없이 물리적으로 결합한 혼합가공첨가제 = Cellactose (S15).",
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
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch22_15_____16_22",
    "ch": 22,
    "code": "15-? = 16-22",
    "group": "균일성 · 유동성(안식각) · 압축성 · 압축성 지수",
    "freq": 9,
    "ppt": "S17–S19",
    "type": "single",
    "stem": "분말을 평면에 떨어뜨려 만든 원뿔 더미의 높이 h, 밑면 반지름 r, 수평면과 이루는 각 θ에 대한 설명으로 옳은 것은?",
    "options": [
      "θ는 안식각이며 tan θ = r/h이고, θ가 클수록 분말 유동성이 좋다.",
      "θ는 안식각이며 tan θ = h/(2r)이고, θ가 작을수록 응집성이 크다.",
      "θ는 접촉각(contact angle)이며 tan θ = h/r이고, 습윤성을 측정하는 지표이다.",
      "θ는 안식각이며 tan θ = h/r이고, θ가 45° 이상이면 유동성이 매우 우수하다.",
      "θ는 안식각(angle of repose)이며 tan θ = h/r이고, θ가 작을수록 입자 간 마찰이 작아 분말 유동성이 좋다."
    ],
    "answers": [
      4
    ],
    "answerText": "θ = 안식각(angle of repose) / tan θ = h/r / 의의 : 분말 입자 간 마찰(응집성)의 척도 — 안식각이 작을수록 유 동성이 좋다 tan θ = h / r",
    "choiceNotes": {
      "0": "✕ 식(r/h)과 유동성 방향 모두 반대",
      "1": "✕ 분모는 지름(2r)이 아니라 반지름(r), θ↓ → 응집성↓",
      "2": "✕ 접촉각은 고체-액체 습윤성 지표(90° 기준)",
      "3": "✕ θ가 클수록(>45~50°) 유동성이 불량",
      "4": "○ θ = 안식각, tan θ = h/r (마찰계수에 해당), θ↓ → 마찰↓ → 유동성 우수 (보통 <30° 우수)"
    },
    "exp": [
      "h : 깔때기로 쌓은 분말 원뿔의 높이, r : 원뿔 밑면의 반지름.",
      "안식각이 클수록 중력이 입자 간 인력에 대항하기 어려워 응집성↑·유동성↓ (23장 표 23-3 : 25~30° Excellent, 56~65° Very poor, 66° 초과 Very very poor)."
    ],
    "conceptNote": [],
    "easy": [
      "실린더 구멍으로 분말을 떨어뜨렸을 때 높고 뾰족하게 쌓이면 잘 안 구르는 것(큰 안식각), 낮고 넓게 퍼지면 잘 구르는 것(작은 안 식각).",
      "습윤성 지표는 접촉각, 유동성 지표는 안식각 — 둘 다 작을수록 좋다."
    ],
    "prof": [
      "유동성이 중요한 이유 : 시간당 수만~수십만 정을 생산하는데 분말이 벽에 달라붙으면 뒤에 생산되는 제품은 불량일 확률이 높다. 압축성도 정제의 경도·강도를 위해 중요."
    ],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch22_17_16",
    "ch": 22,
    "code": "17-16",
    "group": "균일성 · 유동성(안식각) · 압축성 · 압축성 지수",
    "freq": 9,
    "ppt": "S17–S19",
    "type": "single",
    "stem": "분말의 유동성 평가에 관한 설명에서 (A), (B)에 알맞은 용어는?\n· 비압축 분말의 마찰력은 ( A )로 측정 가능하며, ( A )의 tan 값은 마찰계수와 같다.\n· ( A ) 값이 작을수록 분말의 ( B )이/가 우수하다.",
    "options": [
      "(A) Carr 지수 — (B) 마손도(friability)",
      "(A) 접촉각(contact angle) — (B) 유동성(flowability)",
      "(A) 안식각(angle of repose) — (B) 유동성(flowability)",
      "(A) 안식각(angle of repose) — (B) 응집성(cohesiveness)",
      "(A) Hausner 비 — (B) 압축성(compressibility)"
    ],
    "answers": [
      2
    ],
    "answerText": "A : 안식각(angle of repose), B : 유동성",
    "choiceNotes": {
      "0": "✕ Carr 지수와 마손도는 무관",
      "1": "✕ 접촉각은 습윤성 지표",
      "2": "○ A = 안식각(tan θ = 마찰계수), 안식각이 작을수록 B = 유동성 우수",
      "3": "✕ 안식각이 작을수록 응집성은 '작아짐'",
      "4": "✕ Hausner 비는 tan 값이 마찰계수가 아님"
    },
    "exp": [
      "안식각의 tan 값 = 마찰계수(μ) → 안식각은 분말 입자 간 마찰(응집성)의 척도.",
      "안식각이 작을수록 유동성이 좋다 (S19)."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch22_18_12",
    "ch": 22,
    "code": "18-12",
    "group": "균일성 · 유동성(안식각) · 압축성 · 압축성 지수",
    "freq": 4,
    "ppt": "S17–S19",
    "type": "multi",
    "stem": "분말의 유동성에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "분말의 안식각(angle of repose)이 작을수록 입자 간 마찰이 적어 유동성이 우수하다.",
      "입자 표면이 거칠수록 입자 간 마찰과 응집성이 증가하여 유동성이 감소한다.",
      "입자가 구형에 가까울수록 안식각이 감소하여 유동성이 좋아진다.",
      "분말에 습기가 있으면 입자 간 액체 가교가 형성되어 유동성이 감소한다.",
      "활석(talc)을 고농도로 과량 첨가할수록 분말의 유동성은 계속 비례하여 증가한다."
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "answerText": "1), 2), 3), 4)",
    "choiceNotes": {
      "0": "○ tan θ = μ이므로 안식각이 작을수록 마찰이 적고 유동성이 좋음 (S19)",
      "1": "○ 거친 표면 → 입자 간 마찰·응집성↑ → 유동성↓ (S18–19)",
      "2": "○ 구형에 가까울수록 잘 굴러 안식각↓, 유동성↑ (S19)",
      "3": "○ 습기 → 입자 사이 액체 다리 형성 → 응집성↑ → 유동성↓",
      "4": "✕ talc는 적정 소량(약 1% 내외)에서 유동성을 높이지만, 고농도에서는 오히려 유동성이 감소함 (S24)"
    },
    "exp": [
      "📌 [원문 보완 참고] 실제 2018년 복원본에서 보기 3) '(복원 X)', 보기 4) '(안식각과 유동성 영향 문장)', 보기 5) '(증가?)'로 남아 있던 선지를 완전한 5지선다로 재구성했습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "미복원 원문→심화 객관식",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch22_19_11",
    "ch": 22,
    "code": "19-11",
    "group": "균일성 · 유동성(안식각) · 압축성 · 압축성 지수",
    "freq": 9,
    "ppt": "S17–S19",
    "type": "multi",
    "stem": "분말의 유동성에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "입자 모양이 구형에 가까울수록 안식각이 증가하고 유동성이 감소한다.",
      "분말에 습기가 있으면 입자 간 응집성이 커져 유동성이 낮아진다.",
      "미세 입자를 제거하거나 큰 분말 표면에 흡착시키면 마찰이 줄어 유동성이 증가한다.",
      "안식각(θ)의 탄젠트 값(tan θ)은 분말 입자 간 마찰계수(μ)와 같다.",
      "가느다랗고 납작한 입자는 충전 시 서로 엇갈려 쌓여 높은 공극률을 나타낸다."
    ],
    "answers": [
      1,
      2,
      3,
      4
    ],
    "answerText": "2), 3), 4), 5)",
    "choiceNotes": {
      "0": "✕ 반대: 구형에 가까울수록 잘 굴러 안식각이 감소하고 유동성이 증가함 (S19)",
      "1": "○ 습기 → 응집성↑ → 유동성↓",
      "2": "○ 미세입자 제거 또는 큰 입자 표면 흡착(유동화제 원리) → 마찰 감소 → 유동성↑ (S18–19)",
      "3": "○ tan θ = h/r = μ (마찰계수) (S19)",
      "4": "○ 가늘고 납작한 비구형 입자는 충전 시 공극률이 높음"
    },
    "exp": [
      "📌 [원문 보완 참고] 실제 2019년 복원본에서 보기 4) 공백·보기 5) '(복원 X)'였던 부분을 유동성 핵심 개념으로 보완해 5지선다로 완성했습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "미복원 원문→심화 객관식",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch22_21_5",
    "ch": 22,
    "code": "21-5",
    "group": "균일성 · 유동성(안식각) · 압축성 · 압축성 지수",
    "freq": 4,
    "ppt": "S17–S19",
    "type": "multi",
    "stem": "분말의 유동성에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "미세 입자들을 제거하거나 큰 분말 표면에 흡착시킴으로써 분말의 유동성을 증가시킬 수 있다.",
      "입자 표면이 거칠면 마찰과 응집성 때문에 유동성이 저하된다.",
      "가느다랗거나 납작한 입자들은 충전 시 높은 공극률을 나타낸다.",
      "습기가 있으면 유동성이 낮아질 수 있으며, 분말을 건조하면 응집성이 감소한다.",
      "안식각이 클수록 입자 간 마찰이 작아져 분말의 유동성이 향상된다."
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "answerText": "1), 2), 3), 4)",
    "choiceNotes": {
      "0": "○ 미세입자 제거·흡착 → 마찰 감소 → 유동성↑ (S18–19)",
      "1": "○ 거친 표면 → 마찰·응집성↑ → 유동성↓",
      "2": "○ 가늘고 납작한 입자 → 엇갈림 충전으로 공극률↑",
      "3": "○ 습기 → 유동성↓, 건조 시 액체 가교 제거로 응집성 감소",
      "4": "✕ 반대: 안식각이 작을수록(보통 <30°) 마찰이 적고 유동성이 좋음 (S19)"
    },
    "exp": [
      "📌 [원문 보완 참고] 실제 2021년 복원본에서 보기 5)가 '(복원 X)'로 누락되어 있어, 안식각 함정 선지를 보강해 5지선다로 완성했습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "미복원 원문→심화 객관식",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch22_22_14",
    "ch": 22,
    "code": "22-14",
    "group": "균일성 · 유동성(안식각) · 압축성 · 압축성 지수",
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
      "0": "○ 안식각(θ)이 작을수록(tan θ = μ) 입자 간 마찰이 적어 유동성이 큼 (S19)",
      "4": "✕ 석송자(lycopodium)는 구형에 가까운 매끄러운 입자로 부착성이 매우 작아 잘 흐르는 분말의 대표 예",
      "1": "○ 입자 표면이 거칠면 마찰과 응집성이 커져 유동성이 감소함 (S18–19)",
      "2": "○ 가늘고 납작한 비구형 입자는 서로 엇갈려 쌓이므로 충전 시 공극률이 높음",
      "3": "○ 습기가 있으면 액체 가교로 응집성이 커져 유동성이 낮아지고, 건조하면 응집성이 감소함"
    },
    "exp": [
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
    "group": "균일성 · 유동성(안식각) · 압축성 · 압축성 지수",
    "freq": 4,
    "ppt": "S17–S19",
    "type": "multi",
    "stem": "분말의 유동성에 관한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "미세 입자 함량이 과도하게 많아지면 입자 간 응집력이 감소해 유동성이 항상 증가한다.",
      "안식각(θ)의 탄젠트 값(tan θ)은 분말 입자 간 마찰계수(μ)와 같다.",
      "입자가 구형이고 표면이 매끈할수록 안식각이 작아져 유동성이 좋아진다.",
      "활석(talc)을 약 1% 수준으로 소량 첨가하면 유동화제로 작용해 유동성이 증가한다.",
      "분말에 수분이 흡수되어 습도가 높아지면 입자 간 액체 가교가 형성되어 유동성이 저하된다."
    ],
    "answers": [
      1,
      2,
      3,
      4
    ],
    "answerText": "2), 3), 4), 5)",
    "choiceNotes": {
      "0": "✕ 미세 입자가 과도하면 비표면적·반데르발스 인력이 커져 응집성↑ → 유동성 저하 (S19)",
      "1": "○ tan θ = μ (마찰계수) (S19)",
      "2": "○ 구형·매끈한 입자일수록 마찰 감소 → 안식각↓ → 유동성↑ (S19)",
      "3": "○ talc는 대표 유동화제(glidant)로, 소량이 큰 입자 표면에 흡착해 마찰을 줄여 흐름 개선 (S24)",
      "4": "○ 수분 흡습 → 액체 가교 → 응집성↑ → 유동성↓ (S19)"
    },
    "exp": [
      "안식각이 클수록 → 응집성↑ → 유동성↓ / 작을수록 → 유동성↑",
      "※ 2024 원문에 정답이 없어 강의자료 기준으로 판단했습니다.",
      "📌 [원문 보완 참고] 실제 2024년 복원본에서 보기 3)~5)가 '점도–안식각–유동성의 관계를 묻는 선지'로만 요약되어 있어 5개 독립 선지로 완전 재구성했습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [
      "유동화제로 가장 많이 등장하는 것이 탈크(talc) — \"꼭 하나를 기억해야 한다면 탈크\". 콜로이드성 이산화규소도 많이 쓴다."
    ],
    "source": "미복원 원문→심화 객관식",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch22_25_19",
    "ch": 22,
    "code": "25-19",
    "group": "균일성 · 유동성(안식각) · 압축성 · 압축성 지수",
    "freq": 9,
    "ppt": "S17–S19 (+ 23장 S14)",
    "type": "multi",
    "stem": "분말의 용적 특성(압축성·압축성형성·압축성 지수·안식각)에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "압축성 지수(CI)는 100 × (ρ_tap − ρ_bulk) / ρ_bulk로 계산하며, 값이 클수록 유동성이 우수하다.",
      "안식각(angle of repose, θ)이 작을수록(보통 <30°) 입자 간 마찰이 작아 분말의 유동성이 좋다.",
      "Carr 압축성 지수(CI)는 100 × (ρ_tap − ρ_bulk) / ρ_tap으로 계산하며, 값이 작을수록(≤15%) 분말 유동성이 우수하다.",
      "분말의 응집성(cohesiveness)이 클수록 탭 전후 밀도 차이가 커져 압축성 지수(CI)와 Hausner 비가 증가한다.",
      "압축성(compressibility)은 압력을 가했을 때 분말의 부피가 감소하는 능력이고, 압축성형성(compactibility)은 압축 후 일정한 기계적 강도를 가진 정제를 형성하는 능력이다."
    ],
    "answers": [
      1,
      2,
      3,
      4
    ],
    "answerText": "2), 3), 4), 5)",
    "choiceNotes": {
      "0": "✕ 분모는 ρ_bulk가 아니라 ρ_tap이며, CI가 작을수록 유동성이 우수함",
      "1": "○ tan θ = h/r = 마찰계수 → 안식각이 작을수록 유동성 우수",
      "2": "○ CI = 100(ρ_tap − ρ_bulk)/ρ_tap (분모는 ρ_tap), ≤15%면 유동성 우수",
      "3": "○ 응집성↑ → 부은 밀도 낮고 탭 시 크게 줄어듦 → CI↑·HR↑ (유동성 불량)",
      "4": "○ 압축성(부피 감소 능력) vs 압축성형성(정제 강도 형성 능력) 구분 필수"
    },
    "exp": [
      "일반적으로 탭밀도 ≥ 용적밀도이고, 두 값의 차이가 작을수록(CI·Hausner 작을수록) 유동성이 좋다.",
      "📌 [원문 복원·변형 참고] 실제 2025년 기출 복원본은 '압축성 정의 / 압축성형성 정의 / 압축성 지수 식 / 압축성 지수와 응집성 간 관계 / 안식각과 유동성 간 관계' 5개 키워드만 남아 있어 채점이 보류되어 있었습니다. 5개 핵심 개념을 모두 검증하는 실전 5지선다로 재구성했습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "미복원 원문→심화 객관식",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch22_14_5",
    "ch": 22,
    "code": "14-5",
    "group": "부형제 정의 · 표 22-5",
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
      "0": "✕ 결합제 = 분말을 과립으로 응집",
      "1": "○ 부형제(ﬁller) = 제형의 부피나 중량을 증가시키는 성분 (S20)",
      "2": "✕ 붕해제 = 정제를 쪼갬",
      "3": "✕ 습윤제 = 계면장력↓",
      "4": "✕ 코팅제 = 표면 보호·맛 차폐"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [
      "부형제 = 약효 없이 부피·무게만 채우는 성분. 2 mg짜리 약을 정제로 만들려면 나머지를 부형제로 채운다. 부형제는 첨가제의 한종류이지 같은 말이 아니다."
    ],
    "prof": [
      "mannitol, sorbitol, starch, sucrose 등이 정제·캡슐에서 단순히 양을 증가시키는 부형제로 쓰인다 — \"이거 기억해 주시면 돼요\"."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch22_16_17",
    "ch": 22,
    "code": "16-17",
    "group": "부형제 정의 · 표 22-5",
    "freq": 7,
    "ppt": "S20",
    "type": "single",
    "stem": "저용량 유효성분의 제형에 첨가되어 부피나 중량을 증가시켜 타정·충전이 가능하도록 만들어 주는 첨가제 분류와 대표 예시는?",
    "options": [
      "유동화제(glidant) — 알긴산, 크로스카르멜로오스 나트륨",
      "붕해제(disintegrant) — 제2인산칼슘, 만니톨",
      "결합제(binder) — 스테아르산 마그네슘, 콜로이드성 이산화규소",
      "부형제(diluent) — 유당, 미결정셀룰로스, 제2인산칼슘",
      "활택제(lubricant) — 유당, 포비돈(PVP)"
    ],
    "answers": [
      3
    ],
    "answerText": "부형제 / 예 : 제2인산칼슘(dicalcium phosphate)",
    "choiceNotes": {
      "0": "✕ 알긴산·크로스카르멜로오스는 붕해제",
      "1": "✕ 제2인산칼슘·만니톨은 부형제",
      "2": "✕ 스테아르산 Mg은 활택제, 콜로이드성 SiO₂는 유동화제",
      "3": "○ 부형제(diluent/filler) 대표 예: lactose, MCC, dicalcium phosphate, mannitol 등",
      "4": "✕ 유당은 부형제, PVP는 결합제"
    },
    "exp": [
      "부형제 : 제형에 추가되어 부피·중량을 늘리는 충진제, 제형의 상당 부분을 차지 (S20).",
      "예 : 유당(lactose), 제2인산칼슘, MCC, 만니톨, 소르비톨, 전분, 수크로오스."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch22_19_27",
    "ch": 22,
    "code": "19-27",
    "group": "부형제 정의 · 표 22-5",
    "freq": 4,
    "ppt": "S20",
    "type": "multi",
    "stem": "정제의 부피나 중량을 증가시켜 타정과 취급을 쉽게 만드는 부형제(diluent)에 해당하는 물질을 모두 고르시오.",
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
      "0": "○ 유당(lactose) = 대표 부형제(diluent) (S20, 표 22-5)",
      "3": "✕ 스테아린산 = 활택제",
      "4": "✕ 라우릴황산나트륨 = 습윤제·가용화제(친수성 활택제이기도 함)",
      "1": "○ 전분(starch) = 대표 부형제(diluent)이자 붕해제 (S20, 표 22-5)",
      "2": "○ 제2인산칼슘(dicalcium phosphate) = 대표 무기 부형제(diluent) (S20, 표 22-5)"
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
    "group": "부형제 정의 · 표 22-5",
    "freq": 7,
    "ppt": "S20",
    "type": "multi",
    "stem": "정제·캡슐제에서 부형제(충전제, diluent/filler)의 역할과 대표 예시에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "유당은 환원당이므로 아민기를 가진 약물과 반응해 Maillard 갈변을 일으킬 수 있어 배합 적합성을 확인해야 한다.",
      "스테아르산 마그네슘과 콜로이드성 이산화규소는 정제의 부피·중량을 채우는 대표적인 수용성 부형제이다.",
      "유당(lactose), 미결정셀룰로스(MCC), 전분(starch), 만니톨, 제2인산칼슘(dicalcium phosphate) 등이 대표적이다.",
      "저용량 유효성분에 첨가해 제형의 부피와 중량을 타정·충전 가능한 크기로 늘려 준다.",
      "만니톨은 흡열 용해와 단맛이 있어 씹어 먹는 정제(저작정)의 부형제로 자주 쓰인다."
    ],
    "answers": [
      0,
      2,
      3,
      4
    ],
    "answerText": "1), 2), 3) + 표 22-5에 있는 예시",
    "choiceNotes": {
      "0": "○ 환원당인 유당과 1차/2차 아민 약물의 Maillard 반응 주의",
      "1": "✕ 스테아르산 Mg은 활택제, 콜로이드성 SiO₂는 유동화제이며 수불용성",
      "2": "○ 표 22-5의 대표적 부형제(충전제) 목록",
      "3": "○ 부형제(충전제)의 핵심 기능 = 부피·중량 증가",
      "4": "○ 만니톨은 청량감·감미가 있어 저작정 부형제로 널리 활용"
    },
    "exp": [
      "예시가 lactose, dicalcium phosphate, MCC, mannitol, sorbitol, starch, sucrose 등이면 ○"
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch22_22_17",
    "ch": 22,
    "code": "22-17",
    "group": "부형제 정의 · 표 22-5",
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
      "0": "○ dicalcium phosphate(제2인산칼슘) = 대표 부형제 (표 22-5, S20)",
      "3": "✕ stearic acid(스테아르산) = 대표 활택제(lubricant)",
      "4": "✕ lecithin(레시틴) = 습윤제·가용화제",
      "1": "○ mannitol(만니톨) = 츄어블정 등에 쓰이는 대표 부형제 (표 22-5, S20)",
      "2": "○ starch(전분) = 대표 부형제 (표 22-5, S20)"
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
    "group": "부형제 정의 · 표 22-5",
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
      "0": "○ starch(전분) = 대표 부형제 (표 22-5)",
      "3": "✕ stearic acid = 활택제(lubricant)",
      "4": "✕ sodium lauryl sulfate(SLS) = 습윤제·친수성 활택제",
      "1": "○ sucrose(백당) = 당류 대표 부형제 (표 22-5)",
      "2": "○ sorbitol(소르비톨) = 당알코올 대표 부형제 (표 22-5)"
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
    "group": "부형제 정의 · 표 22-5",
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
      "0": "○ starch(전분) = 부피·중량을 늘리는 대표 부형제 (표 22-5)",
      "3": "✕ lecithin = 습윤제·가용화제 (표 22-10)",
      "4": "○ microcrystalline cellulose(MCC) = 부형제(표 22-5)이자 붕해제(표 22-7)",
      "1": "○ sorbitol(소르비톨) = 당알코올 부형제 (표 22-5)",
      "2": "○ sucrose(백당) = 당류 부형제 (표 22-5)"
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
    "group": "결합제 정의 · 표 22-6",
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
      "0": "○(결합제) povidone(PVP) — 표 22-6 결합제",
      "2": "✕ SLS는 음이온성 계면활성제 → 습윤제·가용화제(표 22-10)이자 친수성 활택제(표 22-8)이지 결합제가 아님 → 정답",
      "1": "○(결합제) CMC-Na — 표 22-6 결합제",
      "3": "○(결합제) hypromellose(HPMC) — 표 22-6 결합제",
      "4": "○(결합제) starch — 표 22-6 결합제"
    },
    "exp": [
      "※ 족보에는 ④ hypromellose에도 \"코팅제\" 표시가 있으나, 표 22-6에 HPMC가 결합제로 수록되어 있어 결합제가 \"아닌 것\"은 ③ 입니다. (HPMC는 결합제·코팅제·방출조절제로 모두 쓰임)"
    ],
    "conceptNote": [],
    "easy": [
      "과립화 : 건식(액체 없이 압축 → 분쇄)과 습식(결합 용매로 반죽 → 건조 → 분쇄). 결합제는 건조될 때 입자 사이에 고체 다리를만들어 과립을 단단하게 한다."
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
    "group": "결합제 정의 · 표 22-6",
    "freq": 3,
    "ppt": "S21",
    "type": "multi",
    "stem": "정제·과립제 제조 시 분말 입자들을 결합시켜 과립을 형성하는 결합제(binder)로 쓰이는 것을 모두 고르시오.",
    "options": [
      "Sodium lauryl sulfate (SLS)",
      "Hypromellose (HPMC, 하이프로멜로오스)",
      "Povidone (PVP, 포비돈)",
      "Pregelatinized starch (호화전분) 및 전분(starch)",
      "Sodium carboxymethylcellulose (CMC-Na)"
    ],
    "answers": [
      1,
      2,
      3,
      4
    ],
    "answerText": "HPMC(하이프로멜로오스), 포비돈(PVP), 호화전분(pregelatinized starch), CMC-Na, 전분",
    "choiceNotes": {
      "0": "✕ SLS는 음이온성 계면활성제(습윤제·친수성 활택제)이지 결합제가 아님",
      "1": "○ HPMC는 대표 결합제(코팅제·방출조절제로도 쓰임)",
      "2": "○ PVP(포비돈)는 대표 수용성 결합제",
      "3": "○ 전분·호화전분은 대표 결합제",
      "4": "○ CMC-Na는 대표 결합제"
    },
    "exp": [
      "표 22-6 결합제 : HPMC, 포비돈, 호화전분, CMC-Na, 전분, 젤라틴, 당류 (S21).",
      "면허시험에는 HPMC 대신 하이프로멜로오스라는 약전명으로 나온다(수업 강조)."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch22_16_15___18_29___19_28",
    "ch": 22,
    "code": "16-15 = 18-29",
    "group": "붕해제 · 슈퍼붕해제 · 표 22-7",
    "freq": 5,
    "ppt": "S22",
    "type": "single",
    "stem": "정제로의 물 흡수를 촉진하거나 물과 접촉 시 급격히 팽창하여 정제를 붙잡고 있는 결합을 깨뜨리는 첨가제 분류와 대표 예시는?",
    "options": [
      "습윤제(wetting agent) — 폴리소르베이트 80, SLS",
      "붕해제(disintegrant) — 알긴산, 크로스카르멜로오스 나트륨",
      "결합제(binder) — 포비돈(PVP), 젤라틴",
      "활택제(lubricant) — 스테아르산 마그네슘, 스테아르산",
      "유동화제(glidant) — 콜로이드성 이산화규소, 활석(talc)"
    ],
    "answers": [
      1
    ],
    "answerText": "붕해제 (예 : alginic acid)",
    "choiceNotes": {
      "0": "✕ 습윤제는 난용성 약물 표면 젖음 개선",
      "1": "○ 물 흡수 촉진·팽창으로 정제 붕괴 = 붕해제 (예: alginic acid 및 초붕해제 3종)",
      "2": "✕ 결합제는 정제를 뭉치게 하는 반대 역할",
      "3": "✕ 활택제는 타정기 금속면 마찰 감소(오히려 소수성 활택제는 붕해를 지연시킬 수 있음)",
      "4": "✕ 유동화제는 분말 유동성 개선"
    },
    "exp": [
      "정의 그대로 = 붕해제(disintegrant) — ① 물 흡수 촉진 ② 물과 만나 부풀어 결합을 깸 (S22). 두 작용을 다 하면 슈퍼붕해제.",
      "예 : 알긴산, 전분, MCC / 슈퍼붕해제 : croscarmellose sodium, crospovidone, sodium starch glycolate."
    ],
    "conceptNote": [],
    "easy": [
      "붕해제는 정제가 깨져 원래 과립이나 분말 상태로 돌아가게 풀어 주는 역할이다."
    ],
    "prof": [
      "슈퍼붕해제가 PPT에 빨간 글씨인 이유 : 요즘엔 덜 나오지만 예전 약사 면허시험에 많이 나왔기 때문."
    ],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch22_21_20",
    "ch": 22,
    "code": "21-20",
    "group": "붕해제 · 슈퍼붕해제 · 표 22-7",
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
      "0": "○ 모두 표 22-7 붕해제 (S22). 전분은 결합제이자 붕해제인 대표적 \"여러 기능\" 첨가제.",
      "4": "✕ colloidal silicon dioxide = 유동화제·경화 방지제 (S24·표 22-9)",
      "1": "○ 모두 표 22-7 붕해제 (S22). 전분은 결합제이자 붕해제인 대표적 \"여러 기능\" 첨가제.",
      "2": "○ 모두 표 22-7 붕해제 (S22). 전분은 결합제이자 붕해제인 대표적 \"여러 기능\" 첨가제.",
      "3": "○ 모두 표 22-7 붕해제 (S22). 전분은 결합제이자 붕해제인 대표적 \"여러 기능\" 첨가제."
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
    "group": "붕해제 · 슈퍼붕해제 · 표 22-7",
    "freq": 5,
    "ppt": "S22",
    "type": "multi",
    "stem": "정제가 위장관 내에서 수분을 흡수·팽윤하여 작은 입자로 빠르게 부서지도록 돕는 붕해제(disintegrant)의 예시로 옳은 것을 모두 고르시오.",
    "options": [
      "프리젤라티나이즈드 스타치 (Pregelatinized starch)",
      "스테아르산 마그네슘 (Magnesium stearate)",
      "미결정셀룰로오스 (Microcrystalline cellulose, MCC)",
      "레시틴 (Lecithin)",
      "탈크 (Talc)"
    ],
    "answers": [
      0,
      2
    ],
    "answerText": "1), 3)",
    "choiceNotes": {
      "0": "○ 프리젤라티나이즈드 스타치는 결합제뿐 아니라 붕해제(표 22-7)로도 쓰이는 대표 첨가제",
      "1": "✕ 스테아르산 마그네슘 = 대표 활택제(lubricant)",
      "2": "○ 미결정셀룰로오스(MCC)는 부형제이자 대표적인 붕해제(표 22-7)",
      "3": "✕ 레시틴 = 습윤제·유화제·가용화제",
      "4": "✕ 탈크 = 유동화제(glidant)·활택 보조제"
    },
    "exp": [
      "※ 족보에는 4) pregelatinized starch를 \"결합제\"로 표시했지만, 표 22-7에 붕해제로도 수록되어 있습니다(표 22-6 결합제에도 있음). 단일 정답이라면 5) MCC가 무난하지만 4)도 붕해제로 쓰인다는 점을 기억하세요.",
      "📌 [원문 보완·정답 정정 참고] 실제 2023년 복원본 지문이 '(붕해제에 대한 설명)'으로 생략되어 있었고 MCC만 정답으로 표시되어 있었으나, 표 22-7에 프리젤라티나이즈드 스타치도 붕해제로 수록되어 있어 두 첨가제 모두 정답(복수 선택)으로 정비했습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "미복원 원문→심화 객관식",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch22_14_7",
    "ch": 22,
    "code": "14-7",
    "group": "활택제 · 1% 이하 사용 이유 · 표 22-8",
    "freq": 3,
    "ppt": "S23 · 표 22-8",
    "type": "single",
    "stem": "타정용 펀치나 다이 같은 제조 설비의 금속 접촉면과 제제 성분 사이의 마찰력을 줄여 정제 배출을 원활하게 하는 첨가제 분류와 가장 흔히 쓰이는 대표 물질은?",
    "options": [
      "붕해제(disintegrant) — 탈크(talc)",
      "활택제(lubricant) — 콜로이드성 이산화규소(colloidal silicon dioxide)",
      "결합제(binder) — 스테아르산 마그네슘(magnesium stearate)",
      "유동화제(glidant) — 스테아르산 마그네슘(magnesium stearate)",
      "활택제(lubricant) — 스테아르산 마그네슘(magnesium stearate)"
    ],
    "answers": [
      4
    ],
    "answerText": "활택제 / 스테아르산 마그네슘(magnesium stearate)",
    "choiceNotes": {
      "0": "✕ 탈크는 유동화제/활택제이며 붕해제 아님",
      "1": "✕ 콜로이드성 이산화규소는 유동화제(glidant)",
      "2": "✕ 결합제 아님",
      "3": "✕ 유동화제(glidant)는 '입자 간' 마찰 감소(대표: colloidal SiO₂)",
      "4": "○ 금속 접촉면 마찰 감소 = 활택제(lubricant), 대표 물질 = magnesium stearate"
    },
    "exp": [
      "펀치·다이 금속면과 제제 성분 사이 마찰을 줄이는 물질 = 활택제(lubricant), 가장 많이 쓰는 예 = magnesium stearate (S23).",
      "보통 1% 이하로 쓴다 — 많으면 소수성 막이 생겨 붕해·용출 지연."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [
      "\"스테아레이트·스테아린산 붙은 건 활택제라고 생각하면 되고, 하나만 기억해야 한다면 스테아린산 마그네슘.\""
    ],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch22_22_18",
    "ch": 22,
    "code": "22-18",
    "group": "활택제 · 1% 이하 사용 이유 · 표 22-8",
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
      "0": "✕ 습윤제·가용화제",
      "1": "○ 스테아르산과 그 금속염은 대표 활택제 (표 22-2·22-8)",
      "2": "✕ 부형제·코팅제",
      "4": "✕ 결합제·붕해제",
      "3": "○ 스테아르산과 그 금속염은 대표 활택제 (표 22-2·22-8)"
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
    "group": "활택제 · 1% 이하 사용 이유 · 표 22-8",
    "freq": 3,
    "ppt": "S23 · 표 22-8",
    "type": "single",
    "stem": "정제 타정 시 분말이나 정제가 펀치·다이 등 타정기 금속 표면에 달라붙는 것(sticking)을 막기 위해 가장 대표적으로 첨가하며, 과량·장시간 혼합 시 소수성 막으로 붕해·용출을 지연시킬 수 있는 물질은?",
    "options": [
      "Sodium starch glycolate (전분글리콜산나트륨)",
      "Crospovidone (크로스포비돈)",
      "Magnesium stearate (스테아르산 마그네슘)",
      "Povidone (포비돈)",
      "Lactose monohydrate (유당 일수화물)"
    ],
    "answers": [
      2
    ],
    "answerText": "Magnesium stearate (활택제)",
    "choiceNotes": {
      "0": "✕ 전분글리콜산나트륨은 초붕해제",
      "1": "✕ 크로스포비돈은 초붕해제",
      "2": "○ Magnesium stearate = 대표 소수성 활택제(부착·마찰 방지, 과혼합 시 용출 지연 주의)",
      "3": "✕ 포비돈은 결합제",
      "4": "✕ 유당은 부형제"
    },
    "exp": [
      "기계(펀치·다이)에 덜 달라붙게 = 입자–설비 마찰 감소 = 활택제 → Magnesium stearate (표 22-2·22-8)."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch22_16_16___18_30",
    "ch": 22,
    "code": "16-16 = 18-30",
    "group": "유동화제(glidant)와 경화 방지제(anticaking agent) · 표 22-9",
    "freq": 3,
    "ppt": "S24 · 표 22-9",
    "type": "single",
    "stem": "큰 입자 표면에 흡착하여 입자–입자 간 부착·응집력과 마찰력을 줄여 분말의 유동성을 높이는 첨가제 분류와 대표 예시는?",
    "options": [
      "습윤제(wetting agent) — SLS, 폴록사머",
      "활택제(lubricant) — 스테아르산 마그네슘, 수소화 식물유",
      "부형제(diluent) — 미결정셀룰로스, 만니톨",
      "유동화제(glidant) — 콜로이드성 이산화규소, 탈크",
      "붕해제(disintegrant) — 크로스카르멜로오스 나트륨, 알긴산"
    ],
    "answers": [
      3
    ],
    "answerText": "유동화제 (glidant) / 예 : colloidal silicon dioxide, talc",
    "choiceNotes": {
      "0": "✕ 습윤제는 계면장력 저하로 젖음 개선",
      "1": "✕ 활택제(lubricant)는 입자-금속면 마찰 감소",
      "2": "✕ 부형제는 부피·중량 증가",
      "3": "○ 입자–입자 간 마찰 감소 = 유동화제(glidant), 대표 예 = colloidal SiO₂, talc",
      "4": "✕ 붕해제는 정제 붕괴 촉진"
    },
    "exp": [
      "예 : 콜로이드성 이산화규소, 탈크. 활택제(입자–기계 마찰)와 구별.",
      "※ 족보 정리본은 예시로 \"스테아르마그네슘\"을 적었으나, 마그네슘 스테아르산은 활택제(표 22-8)입니다. 유동화제 예시는 표 22-9에서 고르세요."
    ],
    "conceptNote": [],
    "easy": [
      "케이킹 방지제는 입자를 서로 붙이는 범인인 물(자유 수분)을 미리 먹어 치우는 것 — 밀가루에 물을 부으면 반죽이 되는 것과 같은 이치."
    ],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch22_23_22",
    "ch": 22,
    "code": "23-22",
    "group": "유동화제(glidant)와 경화 방지제(anticaking agent) · 표 22-9",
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
      "0": "✕ 결합제(binder) = 분말을 서로 붙여 과립·정제의 응집력을 높이는 첨가제",
      "2": "○ 유동화제(glidant) = 큰 입자 표면에 흡착해 입자–입자 점착·응집·마찰을 줄여 흐름 개선 (S24)",
      "4": "✕ 활택제(lubricant) = 타정기 펀치·다이 금속면과 정제 사이의 마찰을 줄이는 첨가제",
      "1": "✕ 붕해제(disintegrant) = 수분을 흡수·팽윤해 정제를 작은 입자로 부수는 첨가제",
      "3": "✕ 부형제(diluent) = 정제의 부피·중량을 늘리는 첨가제"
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
    "group": "습윤제와 가용화제 · 표 22-10",
    "freq": 1,
    "ppt": "S25 · 표 22-10",
    "type": "single",
    "stem": "고체 약물 입자와 물 사이의 계면장력(접촉각)을 낮추어 난용성 약물이 물에 잘 젖고 용출되도록 돕는 첨가제 분류와 대표 물질은?",
    "options": [
      "습윤제(wetting agent) — 라우릴황산나트륨, 폴리소르베이트",
      "부형제(diluent) — 제2인산칼슘",
      "유동화제(glidant) — 콜로이드성 이산화규소",
      "활택제(lubricant) — 스테아르산 마그네슘",
      "결합제(binder) — 에틸셀룰로스"
    ],
    "answers": [
      0
    ],
    "answerText": "습윤제 (가용화제) — 계면활성제 / 표면 활성 물질",
    "choiceNotes": {
      "0": "○ 계면장력 저하·젖음 개선 = 습윤제(계면활성제, 예: SLS, polysorbate)",
      "1": "✕ 제2인산칼슘은 수불용성 부형제",
      "2": "✕ 유동화제는 분말 흐름 개선",
      "3": "✕ 스테아르산 Mg은 소수성이라 오히려 젖음을 방해",
      "4": "✕ 에틸셀룰로스는 수불용성 방출조절/코팅 고분자"
    },
    "exp": [
      "극성·비극성 부분을 모두 가진 양친매성 물질이 계면에 흡착해 계면장력을 낮춰 습윤을 돕고, 미셀로 가용화 = 습윤제·가용화제 (S25).",
      "예 : Tween 80(폴리소르베이트 80), SLS, 폴록사머."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch22_17_24",
    "ch": 22,
    "code": "17-24",
    "group": "첨가제 종합 — 정의 ↔ 예시 연결",
    "freq": 1,
    "ppt": "S20–S25",
    "type": "single",
    "stem": "정제 첨가제의 기능 정의(1~3)와 첨가제 분류·대표 예시를 바르게 연결한 것은?\n1. 분말 혼합 시 과립으로의 응집을 돕는 물질\n2. 물 흡수·팽창으로 정제의 결합을 깨는 물질\n3. 타정기 펀치·다이 금속면과의 마찰을 줄이는 물질",
    "options": [
      "1: 결합제(PVP·HPMC) / 2: 붕해제(크로스카르멜로오스·알긴산) / 3: 활택제(스테아르산 마그네슘)",
      "1: 부형제(유당) / 2: 결합제(HPMC) / 3: 활택제(탈크)",
      "1: 결합제(PVP) / 2: 활택제(스테아르산 마그네슘) / 3: 유동화제(SiO₂)",
      "1: 결합제(PVP) / 2: 습윤제(SLS) / 3: 붕해제(크로스포비돈)",
      "1: 유동화제(SiO₂) / 2: 붕해제(알긴산) / 3: 활택제(스테아르산 마그네슘)"
    ],
    "answers": [
      0
    ],
    "answerText": "1 → ①, A  2 → ③, B  3 → ⑤, C(·F)",
    "choiceNotes": {
      "0": "○ 1=결합제(binder), 2=붕해제(disintegrant), 3=활택제(lubricant)",
      "1": "✕ 1·2 모두 오류",
      "2": "✕ 2와 3이 모두 틀림",
      "3": "✕ 2·3 모두 오류",
      "4": "✕ 1은 유동화제가 아니라 결합제"
    },
    "exp": [
      "1 → 분말을 과립으로 응집시키는 물질 = 결합제 (S21), 예 A 히프로멜로오스",
      "2 → 물 흡수 촉진·팽윤으로 결합을 깨는 물질 = 붕해제 (S22), 예 B 알긴산",
      "3 → 펀치·다이 금속면과의 마찰 감소 = 활택제 (S23), 예 C 스테아린산마그네슘 (F 라우릴황산나트륨은 친수성 활택제이자 습윤제)",
      "남는 보기 : D 탄산칼슘 = 부형제(④), E 규산마그네슘 = 유동화제(②)",
      "※ 보기 기호(①③⑤, A~F)는 원문 예시 목록 기준입니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch22_24_21",
    "ch": 22,
    "code": "24-21",
    "group": "코팅제 · 장용성 코팅 · 약물 방출 조절제",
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
      "3": "✕ 활택제",
      "4": "✕ 활택제"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [
      "HPMC·CMC-Na가 방출조절제로 많이 쓰이는 이유는 물에 잘 녹기 때문(메틸·에틸셀룰로오스는 수용해도에 한계). PVA는 80°C 이상에서 녹여야 한다. 표면에 지방산·왁스류를 코팅하면 그것이 녹는 동안 방출이 늦춰진다."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch22_21_21",
    "ch": 22,
    "code": "21-21",
    "group": "기타 첨가제 · IV 용액과 IM 경로",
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
      "IV는 바늘이 혈관 안에 정확히 들어가므로 loss가 없다고 가정해 흡수율 100%로 본다. 대신 무균이어야 하고 의료진이 투여해야한다. SC는 환자 자가 투여가 가능(인슐린, 최근 항체의약품)하고 흡수율도 IV에 근접하지만 투여 부피가 2~3 mL로 제한되어 약 물 농도가 200~300 mg/mL로 높아야 한다. IM·SC는 흡수가 느린 것이 오히려 장점이 되어 장기 지속형 주사제(LAI)에 쓰인다."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch22_24_25",
    "ch": 22,
    "code": "24-25",
    "group": "염 ↔ 유리염기 환산 계산 (예제 22-2)",
    "freq": 1,
    "ppt": "",
    "type": "single",
    "stem": "유리염기 상당량(free base equivalent) 기준으로 100 μg / 0.1 mL 농도인 국소용 겔 10 mL를 조제한다. 1:1 염을 사용할 때 필요한 염의 질량은? (유리염기 MW = 336.5, 염 MW = 528.6)",
    "options": [
      "15.71 mg",
      "6.37 mg",
      "1.57 mg",
      "157.1 mg",
      "10.00 mg"
    ],
    "answers": [
      0
    ],
    "answerText": "약 15.71 mg",
    "choiceNotes": {
      "0": "○ 총 유리염기량 = (100 μg / 0.1 mL) × 10 mL = 10,000 μg = 10 mg → 염 질량 = 10 × (528.6 / 336.5) ≈ 15.71 mg",
      "1": "✕ 분자량 비를 거꾸로 곱한 함정 (10 × 336.5 / 528.6 ≈ 6.37 mg)",
      "2": "✕ 0.1 mL 분모 환산에서 자릿수 10배 오류",
      "3": "✕ μg → mg 단위 환산에서 자릿수 10배 오류",
      "4": "✕ 유리염기 질량(10.00 mg) 그대로 칭량한 함정(염 분자량 환산 누락)"
    },
    "exp": [
      "표시량이 유리염기 상당량이라는 조건에서 10 mg × 528.6/336.5 ≈ 15.71 mg입니다. 염 질량 자체를 표시한 것으로 해석하면 10 mg입니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false,
    "calcExpected": 15.71,
    "calcTol": 0.02
  },
  {
    "id": "ch23_15_____16_18___18_31",
    "ch": 23,
    "code": "15-? = 16-18",
    "group": "Quality by Design · CQA · CMA · CPP",
    "freq": 3,
    "ppt": "S4",
    "type": "single",
    "stem": "사전에 정의된 품질 목표(QTPP)를 바탕으로 제품과 공정을 과학적으로 이해하고 품질위험관리를 통해 공정을 제어하는 체계(QbD)의 정확한 영문 풀네임은?",
    "options": [
      "Quality by Dissolution",
      "Quality by Design",
      "Quality-based Distribution",
      "Quality by Documentation",
      "Quantitative Bioavailability Design"
    ],
    "answers": [
      1
    ],
    "answerText": "Quality by Design (설계기반 품질고도화)",
    "choiceNotes": {
      "0": "✕ Dissolution 아님",
      "1": "○ QbD = Quality by Design(설계기반 품질고도화)",
      "2": "✕ Distribution 아님",
      "3": "✕ Documentation 아님",
      "4": "✕ Bioavailability Design 아님"
    },
    "exp": [
      "QbD = Quality by Design — ICH Q8 정의 : 사전 정의된 목표에서 출발해 과학과 품질 위험 관리를 바탕으로 제품·공정의 이해와 공정 제어를 강조하는 체계적 개발 접근법 (S4).",
      "구성 키워드 : CQA → CMA → CPP → 품질 관리 전략. 영문 full name을 묻는 문항이므로 철자까지 외워 두세요."
    ],
    "conceptNote": [],
    "easy": [
      "라면을 끓일 때 \"맛있는 라면\"이 목표(CQA)라면, 면·스프의 품질이 CMA, 물의 양과 끓이는 시간이 CPP다. 다 끓인 뒤 맛보고 버리는 게 아니라 처음부터 레시피를 설계해 맞추는 것이 QbD."
    ],
    "prof": [
      "의약품 개발에서 환자에게 진정한 의미를 가지는 것은 완제의약품 — API만 있어도 환자가 먹을 수 없으므로 제형·공정 설계가 중 요하다."
    ],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch23_19_26",
    "ch": 23,
    "code": "19-26",
    "group": "프리포뮬레이션 특성 종류",
    "freq": 1,
    "ppt": "S5",
    "type": "multi",
    "stem": "경구용 고형제 개발 시 프리포뮬레이션(preformulation) 단계에서 평가하는 약물의 핵심 '물리화학적 특성'에 해당하는 것을 모두 고르시오.",
    "options": [
      "고유 용출속도(intrinsic dissolution rate) 및 흡습성(hygroscopicity)",
      "수용해도, pKa(해리상수), pH–용해도 프로필 및 log P(분배계수)",
      "입자 크기·분포, 비표면적, 진밀도 및 분말 유동성",
      "시판 후 약물감시(pharmacovigilance) 및 보험 약가 산정",
      "다형성(polymorphism), 무정형, 결정 습성 및 융점"
    ],
    "answers": [
      0,
      1,
      2,
      4
    ],
    "answerText": "위 평가 항목에서 고르기 — 다형, 융점, 수용성, 해리·pK, log P, 용출속도, 흡습성, 입자 크기·형태, 분말 특성, 첨 가제 호환성, 안정성, 압축성",
    "choiceNotes": {
      "0": "○ 용출속도·흡습성은 제형·포장 설계에 필수",
      "1": "○ 용해도·pKa·log P는 흡수 예측의 기본",
      "2": "○ 입도·밀도·유동성은 제조 공정(타정·과립)에 직결",
      "3": "✕ 시판 후 감시·약가는 프리포뮬레이션 평가 항목이 아님",
      "4": "○ 고체 상태 물리적 특성(다형·융점)은 핵심 평가 항목"
    },
    "exp": [
      "프리포뮬레이션 평가 항목 13가지가 그대로 보기로 나옵니다 (S5).",
      "이 중 PPT가 \"물리적 특성\"으로 따로 묶은 것은 : 녹는점·Tg, 수용해도, 이온화상수, 흡습성, 습윤성, 겔 형성·팽윤, 입자 크기, 분말 용적 특성 (S6–S16)."
    ],
    "conceptNote": [],
    "easy": [
      "프리포뮬레이션 = 본격적으로 제형을 설계하기 전에 약물의 성질을 다 재 보는 단계. 이 단계에서 \"이 약은 정제로 못 만든다\"가결정될 수도 있다."
    ],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch23_22_20",
    "ch": 23,
    "code": "22-20",
    "group": "물리적 · 화학적 · 기계적 · 생물학적 특성 분류",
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
      "3": "✕ 메짐성 = 기계적 특성 (S17–18)",
      "4": "✕ 광분해 안정성 = 화학적 특성 (S19)"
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
    "group": "물리적 · 화학적 · 기계적 · 생물학적 특성 분류",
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
      "0": "○ 녹는점 — 물리적 특성으로 프리포뮬레이션에서 열안정성·다형 평가에 고려 (S6)",
      "1": "○ 막투과도 — 생물학적 특성으로 위장관 흡수(BCS 분류) 예측에 고려 (S20)",
      "2": "○ 흡습성 — 물리적 특성으로 제형 안정성·포장 설계에 고려 (S9)",
      "3": "○ 수용해도 — 물리적 특성으로 약물 용해·생체이용률(BCS 분류)에 직결 (S7)",
      "4": "○ 용출속도 — 물리적 특성 및 프리포뮬레이션 핵심 평가 항목 (S5)"
    },
    "exp": [
      "문항이 \"설계 시 고려해야 하는 것\"이므로 특성의 종류를 가리지 않고 전부 정답 — 분류를 묻는 22-20·18-28과 구분해야하는 함정 문항."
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
    "group": "물리적 · 화학적 · 기계적 · 생물학적 특성 분류",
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
    "group": "물리적 · 화학적 · 기계적 · 생물학적 특성 분류",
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
      "0": "○ 일반 용해도식 — 분배계수와 녹는점(MP)으로 수용해도를 추정. PPT S7의 수용해도 평가법 중 \"실험·예측 물리화학적 성질(분배계수, 녹는점)에 기반한 방법\"",
      "1": "○ Noyes–Whitney 식 — 용출 속도 (용해도 단원)",
      "2": "✕ 탄성계수 = 기계적 성질",
      "4": "○ 이온화상수 식 — Ka = [H ₃ O ⁺ ][A ⁻ ]/[HA], S_T = S_a(1 + 10^(pH−pKa)) (식 23-1 ~ 23-7, S8)",
      "3": "✕ 분배계수(log P, log D) = 생물학적 성질 → 물리적 성질 식이 아님"
    },
    "exp": [
      "※ 원본에 문항 번호가 없어 \"15-식\"으로 표기했습니다. ①·②는 PPT에 식이 직접 나오지 않고 앞 단원(용해도·용출)에서 배운 식입니다."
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
    "group": "이온화상수 · 염의 용해도",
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
      "0": "○ 유기염은 이온형이라 유리 염기(산)형보다 수용해도가 높다 (예제 23-1 : 염산염 60 mg/mL vs 자유염기 2.87 mg/mL)",
      "1": "○ 이온형/비이온형 비율은 pKa와 pH로 결정 (식 23-6, 23-7)",
      "2": "✕ 염 형성은 오히려 안정성·결정성 개선 목적으로도 쓰임",
      "3": "✕ R–C–O–R′ 은 에테르/에스터 골격. 유기염은 산·염기의 이온 결합(예 : R–COO ⁻ Na ⁺ , R–NH ₃⁺ Cl ⁻ )",
      "4": "○ 매질 pH에 따라 부분적으로 이온화"
    },
    "exp": [
      "※ 2021 원문에 정답이 없고 PPT에 \"유기염\" 항목이 따로 없어 이온화·용해도 식(S8) 기준으로 판단했습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [
      "난용성 약물을 녹이려고 염을 만들지만, 친수성을 너무 올리면 막 투과가 떨어진다 — 녹기도 해야 하고 지질막도 통과해야 하는 친수/친유 밸런스의 역설."
    ],
    "source": "원본 확인",
    "verified": "원문 대조 완료",
    "ungradable": false
  },
  {
    "id": "ch23_17_17",
    "ch": 23,
    "code": "17-17",
    "group": "압축성 · 압축성형성 · 탄성 · 가소성 · 메짐성",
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
      "0": "✕ 밀도(진밀도·겉보기밀도) = 분말 용적 특성(물리적 특성, S13)",
      "3": "○ 메짐성(취성, brittleness) = 압축 시 부서지는 성질로 기계적 특성 (S17–18, 표 23-5)",
      "1": "✕ 흡습성 = 물리적 특성 (S9)",
      "2": "✕ 녹는점 = 물리적 특성 (S6)",
      "4": "○ 탄성(elasticity) = 압력 제거 시 원상 복원하려는 성질로 기계적 특성 (S17–18, 표 23-5)"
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
    "group": "압축성 · 압축성형성 · 탄성 · 가소성 · 메짐성",
    "freq": 3,
    "ppt": "S17–S18 · 표 23-5",
    "type": "multi",
    "stem": "경구용 고형제 타정 시 고려하는 약물 분말의 '기계적 성질(mechanical properties)'에 대한 설명으로 옳은 것을 모두 고르시오.",
    "options": [
      "메짐성(brittleness)은 소성 변형이 거의 없이 압축 시 입자가 부서져(취성 파괴) 새로운 결합면을 만드는 성질이다.",
      "점탄성(viscoelasticity)을 가진 재료는 압축 속도(dwell time)에 따라 변형 거동이 달라진다.",
      "탄성(elasticity)은 외력을 제거하면 원래 모양으로 되돌아가는 성질로, 선형 구간에서 Hooke의 법칙(응력 ∝ 변형률)을 따른다.",
      "가소성(plasticity)은 항복점 이상의 외력을 가했을 때 외력을 제거해도 영구 변형이 남는 성질로, 압축 성형(타정)에 유리하다.",
      "다형성(polymorphism)과 흡습성(hygroscopicity)은 Hooke 법칙으로 측정하는 대표적인 기계적 성질이다."
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "answerText": "2), 3), 4)",
    "choiceNotes": {
      "0": "○ 메짐성(brittleness) = 취성 파괴로 새 표면 생성(유당·제2인산칼슘 등)",
      "1": "○ 점탄성 재료는 타정 속도·체류시간(dwell time)에 민감",
      "2": "○ 탄성(elasticity) = 가역적 변형, Hooke 법칙 적용 (탄성이 너무 크면 타정 후 캡핑 유발)",
      "3": "○ 가소성(plasticity) = 비가역적 소성 변형, 정제 결합 형성에 중요",
      "4": "✕ 다형성·흡습성은 기계적 성질이 아니라 물리적 특성"
    },
    "exp": [],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch23_23_24",
    "ch": 23,
    "code": "23-24",
    "group": "압축성 · 압축성형성 · 탄성 · 가소성 · 메짐성",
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
      "0": "○ 탄성(elasticity) = 기계적 특성 (S17–18, 표 23-5)",
      "1": "✕ 결정성(crystallinity) = 물리적 특성 (S6)",
      "3": "✕ 습윤성(wettability) = 물리적 특성 (S10)",
      "4": "✕ 광분해 안정성 = 화학적 특성 (S19)",
      "2": "○ 메짐성(취성, brittleness) = 기계적 특성 (S17–18, 표 23-5)"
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
    "group": "속방출 · 변형방출 · 지연형 방출 · 서방출 · 박동성 방출",
    "freq": 2,
    "ppt": "S21",
    "type": "single",
    "stem": "경구용 고형 제제에서 복용 직후 즉시 방출되지 않고, 일정 시간이 지나거나 특정 부위(예: 소장)에 도달한 뒤 약물이 방출되도록 설계한 방출 양상은?",
    "options": [
      "반복형 방출 (Repeat action)이 아닌 단순 붕해",
      "즉방형 방출 (Immediate release)",
      "지연형 방출 (Delayed release, 예: 장용성 제제)",
      "속붕해 방출 (Orally disintegrating)",
      "지속형 방출 (Extended/Sustained release)"
    ],
    "answers": [
      2
    ],
    "answerText": "지연형 방출 (delayed release)",
    "choiceNotes": {
      "0": "✕ 단순 붕해 아님",
      "1": "✕ 즉방형은 복용 즉시 빠르게 방출",
      "2": "○ 복용 즉시가 아닌 다른 시각·부위에서 방출 = 지연형 방출(delayed release, 대표: 장용성 코팅)",
      "3": "✕ 구강붕해정은 구강 내 빠른 붕해",
      "4": "✕ 지속형(서방형)은 방출 속도를 늦춰 장시간 유지(시작 시점 지연과 구분)"
    },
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
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch23_14_4___23_23",
    "ch": 23,
    "code": "14-4 = 23-23",
    "group": "BCS · Class II / III 극복 전략",
    "freq": 6,
    "ppt": "S31–S34",
    "type": "multi",
    "stem": "BCS Class II(저용해·고투과) 약물의 흡수 병목(용해·용출)을 극복하기 위한 제제화 전략으로 옳은 것을 모두 고르시오.",
    "options": [
      "계면활성제·사이클로덱스트린을 이용한 가용화 및 지질 기반 제형(SEDDS/SMEDDS)",
      "염 형성(salt formation) 또는 공결정(cocrystal)·준안정 다형 활용",
      "입자 크기 감소(미세화·나노결정)로 비표면적 증가",
      "고체분산체(무정형화) 및 침전 저해제(precipitation inhibitor) 병용",
      "투과증진제(permeation enhancer)를 넣어 장 상피세포 간 치밀결합만 여는 전략"
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "answerText": "입자 크기 감소, 염 형성, 침전 저해제, 준안정형·용매화물, 고체분산체(무정형화), 가용화, 지질 기반 제형, 공결정",
    "choiceNotes": {
      "0": "○ 가용화·지질 제형 → 난용성 약물 용해 개선",
      "1": "○ 염·공결정·준안정형 → 겉보기 용해도 증가",
      "2": "○ 미세화·나노화 → Noyes–Whitney 식의 표면적(A) 증가 → 용출 개선",
      "3": "○ 무정형 고체분산체 + 침전 저해제 → 과포화 용해 유지",
      "4": "✕ 투과증진제는 투과도가 낮은 BCS Class III(고용해·저투과)의 전략"
    },
    "exp": [
      "Class II = 용해도↓, 투과도↑ → 녹기만 하면 흡수되므로 용해도·용출 속도를 높이는 전략을 쓴다.",
      "답안 예시 : ① 입자 크기 감소(미분화·나노결정) ② 염 형성 ③ 준안정형·용매화물 이용 ④ 고체분산체(무정형화) ⑤ 계면활성제 가용화 ⑥ 지질 기반 제형(SEDDS) ⑦ 공결정 ⑧ 침전 저해제",
      "PPT S31–S34의 난용성 API 해결법(무정형화, 공결정화, 분무건조, 열용융압출, 함침)을 그대로 써도 정답."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [
      "무정형은 결정보다 에너지가 높아 잘 녹지만 다시 결정으로 돌아가려는(재결정) 성질이 있어 안정화가 과제다."
    ],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch23_15_____16_7___18_27",
    "ch": 23,
    "code": "15-? = 16-7",
    "group": "BCS · Class II / III 극복 전략",
    "freq": 6,
    "ppt": "S31–S34 (+ 부록)",
    "type": "multi",
    "stem": "BCS Class III(고용해·저투과) 약물의 투과 장벽을 극복하기 위한 제제화·개발 전략으로 옳은 것을 모두 고르시오.",
    "options": [
      "이온쌍(ion pair) 형성 또는 점막부착성(mucoadhesive) 제형으로 체류시간 연장",
      "지용성 또는 수송체 친화성을 높이는 전구약물(prodrug) 설계",
      "장 점막 투과를 돕는 투과증진제(permeation enhancer) 첨가",
      "경구 흡수 장벽 자체를 우회하는 대체 투여 경로(주사·경피·비강 등) 개발",
      "단순 미세화(입자 분쇄)로 용출 속도만 높여 투과도 한계를 해결"
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "answerText": "프로드러그, 투과 증진제, 이온쌍 형성, 생체부착성(점막 점착) 제형, 지질 기반 제형, 대체 투여 경로",
    "choiceNotes": {
      "0": "○ 이온쌍·점막부착 제형은 III군 개선 전략",
      "1": "○ 프로드러그는 대표적 BCS III 투과 개선 전략",
      "2": "○ 투과증진제는 세포막/세포간 투과도 증가",
      "3": "○ 대체 투여 경로는 기출에서 인정된 III군 우회 전략",
      "4": "✕ BCS III군은 이미 용해도가 높으므로 미세화(용출 개선)는 주된 해결책이 아님(BCS II군 전략)"
    },
    "exp": [
      "Class III = 용해도↑, 투과도↓ → 녹는 건 문제없고 막을 통과시키는 전략을 쓴다.",
      "답안 예시 : ① 프로드러그(지용성 부여) ② 투과 증진제(tight junction 개방) ③ 이온쌍 형성 ④ 생체부착성 제형으로 접촉 시간↑ ⑤ 지질 기반 제형 ⑥ 대체 투여 경로 개발"
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [
      "세마글루타이드는 경구 생체이용률이 약 1%에 불과해 흡수 촉진제를 함께 쓴다 — Class III형 문제의 실제 사례."
    ],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch23_22_19",
    "ch": 23,
    "code": "22-19",
    "group": "BCS · Class II / III 극복 전략",
    "freq": 6,
    "ppt": "S31–S34 (+ 부록)",
    "type": "multi",
    "stem": "BCS Class III 약물의 낮은 장관 투과도를 개선하거나 우회하기 위한 개발 방안으로 옳은 것을 모두 고르시오.",
    "options": [
      "염 형성을 통한 수용해도 극대화",
      "프로드러그(prodrug) 합성",
      "투과 증진제(permeation enhancer) 배합",
      "대체 투여 경로(비경구 등) 개발",
      "점막부착성 제형으로 흡수 부위 체류시간 연장"
    ],
    "answers": [
      1,
      2,
      3,
      4
    ],
    "answerText": "1, 2, 3",
    "choiceNotes": {
      "0": "✕ 염 형성으로 수용해도를 높이는 것은 BCS Class II(저용해) 전략",
      "1": "○ 프로드러그 → 막 투과성 개선",
      "2": "○ 투과 증진제 → 장 상피 투과 촉진",
      "3": "○ 대체 투여 경로 → 경구 투과 장벽 우회",
      "4": "○ 점막부착성 제형 → 흡수 부위 체류·국소 농도 구배 유지"
    },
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
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch23_14_8",
    "ch": 23,
    "code": "14-8",
    "group": "제제 균일성 · 정제 경도 · 마손도 · 붕해 · 용출",
    "freq": 4,
    "ppt": "S35–S39",
    "type": "multi",
    "stem": "고형 정제(tablet)의 약전 기준 핵심 품질(제형) 시험법에 해당하는 것을 모두 고르시오.",
    "options": [
      "제제 균일성 시험 (함량균일성 또는 질량편차)",
      "HLB(친수·친유 균형) 측정 시험",
      "정제 경도(파쇄강도) 및 마손도(friability) 시험",
      "용출(dissolution) 시험",
      "붕해(disintegration) 시험"
    ],
    "answers": [
      0,
      2,
      3,
      4
    ],
    "answerText": "① 제제 균일성(함량·질량) ② 정제 경도 ③ 마손도 ④ 붕해 ⑤ 용출 ⑥ 안정성",
    "choiceNotes": {
      "0": "○ 제제 균일성은 개별 정제 간 약물 함량 일관성 확인",
      "1": "✕ HLB는 유화제(계면활성제) 지표이지 정제 품질 시험법이 아님",
      "2": "○ 경도·마손도는 기계적 강도 평가",
      "3": "○ 용출은 시간에 따른 유효성분 용해 속도 평가",
      "4": "○ 붕해는 정제가 규정 시간 내 풀어지는지 확인"
    },
    "exp": [
      "PPT S35–S39 순서대로 쓰면 가장 안전합니다."
    ],
    "conceptNote": [],
    "easy": [
      "경도는 \"얼마나 단단한가\", 마손도는 \"굴려도 안 부서지나\", 붕해는 \"얼마나 빨리 깨지나\", 용출은 \"얼마나 빨리 녹아 나오나\" — 네 시험이 한 줄로 이어진다."
    ],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch23_15_강도",
    "ch": 23,
    "code": "15-강도",
    "group": "제제 균일성 · 정제 경도 · 마손도 · 붕해 · 용출",
    "freq": 4,
    "ppt": "S35–S39",
    "type": "single",
    "stem": "정제의 대표 품질 시험 4가지(경도·마손도·붕해·용출)에 대한 설명 중 옳지 않은 것은?",
    "options": [
      "용출 시험은 시간에 따라 용출액 속으로 실제 녹아 나온 유효성분의 양을 정량한다.",
      "붕해 시험에 합격하면 약물이 반드시 충분히 용해·흡수되므로 용출 시험은 생략할 수 있다.",
      "정제 경도(hardness) 시험은 정제를 파쇄하는 데 필요한 힘(압축 파쇄강도)을 측정한다.",
      "마손도(friability) 시험은 회전 드럼에서 정제를 굴린 뒤 질량 손실률(%)로 표면 마모·파손 저항성을 본다.",
      "붕해 시험은 정제가 규정 액체에서 일정 시간 내에 작은 입자로 부서져 체를 통과하는지 확인한다."
    ],
    "answers": [
      1
    ],
    "answerText": "정제 경도(파쇄강도) 시험, 마손도 시험, 붕해 시험, 용출 시험 (제제 균일성 시험과 함께 PPT \"제형 시험\" 항목)",
    "choiceNotes": {
      "0": "○ 용출 시험의 정확한 정의",
      "1": "✕ 붕해는 입자로 부서지는 단계일 뿐 용해를 보장하지 않음(난용성 약물은 붕해돼도 용출 미달 가능 → 용출 시험 필수)",
      "2": "○ 경도 시험의 정확한 정의",
      "3": "○ 마손도 시험의 정확한 정의(일반 기준 1% 이하)",
      "4": "○ 붕해 시험의 정확한 정의"
    },
    "exp": [
      "엄밀히 \"강도\"를 보는 시험은 경도·마손도이고, 정제가 너무 단단하지 않은지는 붕해·용출로 확인 → 넷을 묶어 서술하면됩니다.",
      "서술 포인트 : 경도 = 평판 사이 압축 파쇄력 / 마손도 = 12인치 드럼 100회전 후 무게 감소 1% 이내 / 붕해 = 물에서 입자로 깨지는 시간 / 용출 = 매질로 녹아 나오는 속도(USP I·II, 37°C).",
      "※ 원본에 번호·정답이 없어 PPT의 제형 시험 항목으로 답안을 구성했습니다."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch23_21_25",
    "ch": 23,
    "code": "21-25",
    "group": "제제 균일성 · 정제 경도 · 마손도 · 붕해 · 용출",
    "freq": 4,
    "ppt": "S35–S39",
    "type": "single",
    "stem": "정제가 부서지거나 캡슐이 내용물을 주변 액체로 분산시켜 규정된 체망을 통과하는 데 걸리는 시간을 측정하는 품질 시험법은?",
    "options": [
      "붕해 시험 (Disintegration test)",
      "제제 균일성 시험 (Uniformity of dosage units)",
      "용출 시험 (Dissolution test)",
      "경도 시험 (Hardness test)",
      "마손도 시험 (Friability test)"
    ],
    "answers": [
      0
    ],
    "answerText": "붕해시험",
    "choiceNotes": {
      "0": "○ 고형제가 부서져 분산되는 시간 측정 = 붕해 시험(disintegration test)",
      "1": "✕ 제제 균일성은 단위 제제 간 함량·질량 편차",
      "2": "✕ 용출 시험은 실제 '녹아 나온 약물량'을 시간에 따라 정량",
      "3": "✕ 경도는 파쇄에 필요한 힘",
      "4": "✕ 마손도는 회전 드럼 후 질량 손실률(%)"
    },
    "exp": [
      "정제가 깨져 입자가 되거나 캡슐이 내용물을 분산시키는 데 걸리는 시간만 재는 시험 = 붕해시험 (S38).",
      "녹는 것(용해)까지 보는 것은 용출시험 — 단답형에서 이 둘을 바꿔 쓰면 오답."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  },
  {
    "id": "ch23_25_21",
    "ch": 23,
    "code": "25-21",
    "group": "제제 균일성 · 정제 경도 · 마손도 · 붕해 · 용출",
    "freq": 4,
    "ppt": "S35–S39",
    "type": "single",
    "stem": "정제를 회전 드럼(friabilator)에 넣고 일정 횟수 회전·낙하시킨 뒤 깨지거나 마모되어 손실된 질량 백분율(%)을 측정하여 포장·운송 중 파손 저항성을 평가하는 시험은?",
    "options": [
      "경도 시험 (Hardness test)",
      "마손도 시험 (Friability test)",
      "용출 시험 (Dissolution test)",
      "붕해 시험 (Disintegration test)",
      "안식각 시험 (Angle of repose test)"
    ],
    "answers": [
      1
    ],
    "answerText": "마손도 (friability)",
    "choiceNotes": {
      "0": "✕ 경도는 정제를 눌러 부수는 힘(파쇄강도)",
      "1": "○ 회전 드럼 전후 질량 손실률 = 마손도(friability), 보통 1% 이하 적합",
      "2": "✕ 용출은 녹아 나온 약물량 정량",
      "3": "✕ 붕해는 액체 중 풀리는 시간",
      "4": "✕ 안식각은 타정 전 분말의 유동성 평가"
    },
    "exp": [
      "핵심 키워드 : 12인치 드럼, 100회전, 무게 변화 %, 약 1%",
      "정제를 12인치 드럼에 넣고 보통 100회전 → 팔 모양 부속이 들어 올렸다 떨어뜨림 → 먼지 제거 후 무게 감소율 측정, 1% 이하면 충분한 강도 = 마손도 (S37).",
      "\"드럼\"·\"회전\"·\"견딘다\"가 나오면 마손도, \"평판 사이 압축\"이 나오면 경도."
    ],
    "conceptNote": [],
    "easy": [],
    "prof": [],
    "source": "원본 주관식→객관식 변형",
    "verified": "원본 개념·답안 기반 심화 선지",
    "ungradable": false
  }
];
