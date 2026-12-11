// 약품물리화학2 공식 계산 드릴 & 단원별 즉각 확인문제 (data_deep.js)
// 출처: 6개 장 족보해설 PDF + 10/28~12/09 강의 자막 강조 포인트 (8판 기준)
window.PHYS_CALC_DRILLS = [
  {
    id: "calc_20_1", ch: 20, title: "예제 20-1: 현탁제 표면 자유에너지 (ΔG = γ·ΔA)",
    formula: "ΔG = γ_SL × ΔA",
    prompt: "계면장력 γ_SL = 100 erg/cm²인 현탁제에서 분쇄로 표면적이 ΔA = 5×10⁴ cm²만큼 증가했다. 표면 자유에너지 변화 ΔG (erg)는?",
    expected: 5e6, unit: "erg", tol: 0.02,
    steps: [
      "① 공식: ΔG = γ_SL × ΔA (식 20-1, 교수님 강조)",
      "② 대입: 100 erg/cm² × 5×10⁴ cm² = 5×10⁶ erg (5,000,000 erg)",
      "③ 의미: ΔG > 0이므로 열역학적으로 불안정 → 입자가 뭉쳐 표면적(ΔA)을 줄이려는 경향(응집/응결)이 생김."
    ]
  },
  {
    id: "calc_20_2", ch: 20, title: "예제 20-3 기본: 침강용적비 F와 해교 침강용적비 F∞",
    formula: "F = Vu / V0,  F∞ = F / β",
    prompt: "초기 용적 V0 = 100 mL, 최종 침강 용적 Vu = 30 mL, 응집도 β = 1.3일 때 해교 침강용적비 F∞는? (소수 둘째 자리)",
    expected: 0.23, unit: "", tol: 0.03,
    steps: [
      "① F = Vu / V0 = 30 / 100 = 0.30",
      "② β = F / F∞ → F∞ = F / β = 0.30 / 1.3 ≈ 0.2308 → 0.23"
    ]
  },
  {
    id: "calc_20_3", ch: 20, title: "교수님 변형 예고(11-11 자막): V∞ 역산하기",
    formula: "β = Vu / V∞  ⇒  V∞ = Vu / β",
    prompt: "초기 용적 V0 = 100 mL, 최종 침강 용적 Vu = 72 mL, 응집도 β = 1.2일 때 해교 상태의 침강 용적 V∞ (mL)는?",
    expected: 60, unit: "mL", tol: 0.02,
    steps: [
      "① F = 72 / 100 = 0.72, F∞ = 0.72 / 1.2 = 0.60",
      "② V∞ = F∞ × V0 = 0.60 × 100 = 60 mL (또는 바로 V∞ = Vu / β = 72 / 1.2 = 60 mL)",
      "③ 11-11 자막 강조: 교수님이 'F∞뿐 아니라 V∞도 계산하라고 낼 수 있다'고 직접 언급."
    ]
  },
  {
    id: "calc_20_4", ch: 20, title: "예제 20-3 기출(21-24): F∞ 계산",
    formula: "F∞ = (Vu / V0) / β",
    prompt: "현탁제 A의 초기 용적 V0 = 100 mL, 최종 침강 용적 Vu = 48 mL, 응집도 β = 1.2일 때 해교 침강용적비 F∞는?",
    expected: 0.4, unit: "", tol: 0.02,
    steps: [
      "① F = 48 / 100 = 0.48",
      "② F∞ = 0.48 / 1.2 = 0.4"
    ]
  },
  {
    id: "calc_21_1", ch: 21, title: "Einstein 점도식 (22-6 기출 연계)",
    formula: "η_rel = 1 + 2.5Φ",
    prompt: "구형 콜로이드 분산계의 입자 부피 분율 Φ = 0.04일 때, Einstein 식에 의한 상대 점도 η_rel은?",
    expected: 1.1, unit: "", tol: 0.02,
    steps: [
      "① 공식: η_rel = η / η₀ = 1 + 2.5Φ (식 21-21)",
      "② 대입: 1 + 2.5 × 0.04 = 1 + 0.10 = 1.1"
    ]
  },
  {
    id: "calc_22_1", ch: 22, title: "Carr 압축지수(CI) 계산",
    formula: "CI = 100 × (ρ_tap − ρ_bulk) / ρ_tap",
    prompt: "분말의 겉보기 밀도 ρ_bulk = 0.40 g/mL, 탭 밀도 ρ_tap = 0.50 g/mL일 때 Carr 압축지수 CI (%)는?",
    expected: 20, unit: "%", tol: 0.02,
    steps: [
      "① CI = 100 × (0.50 − 0.40) / 0.50 = 100 × 0.20 = 20%",
      "② 판정: CI ≤ 15%면 유동성 우수, 20%는 보통(Fair), > 25%면 유동성 불량."
    ]
  },
  {
    id: "calc_22_2", ch: 22, title: "Hausner 비(HR) 계산",
    formula: "HR = ρ_tap / ρ_bulk",
    prompt: "분말의 겉보기 밀도 ρ_bulk = 0.40 g/mL, 탭 밀도 ρ_tap = 0.50 g/mL일 때 Hausner 비(HR)는?",
    expected: 1.25, unit: "", tol: 0.02,
    steps: [
      "① HR = ρ_tap / ρ_bulk = 0.50 / 0.40 = 1.25",
      "② 판정: HR ≤ 1.18이면 유동성 우수, HR > 1.25이면 유동성 불량."
    ]
  },
  {
    id: "calc_22_3", ch: 22, title: "염 환산 필요량 계산 (24-25 기출)",
    formula: "필요 염 질량 = (유리염기 필요량) × (염 MW / 유리염기 MW)",
    prompt: "Fentanyl 유리염기(MW 336.5) 100 μg/0.1 mL 농도의 주사제 10 mL를 Fentanyl citrate(MW 528.6)로 제조할 때 필요한 Fentanyl citrate 질량(mg)은? (소수 둘째 자리)",
    expected: 15.71, unit: "mg", tol: 0.02,
    steps: [
      "① 유리염기 필요량 = (100 μg / 0.1 mL) × 10 mL = 10,000 μg = 10 mg",
      "② 염 환산: 10 mg × (528.6 / 336.5) = 15.708... ≈ 15.71 mg"
    ]
  }
];

window.PHYS_CHECK_QUESTIONS = [
  // 16장 바이오의약품
  { id: "chk_16_1", ch: 16, kind: "ox", stem: "단백질의 2~4차 구조는 디설피드 결합을 제외하면 주로 약한 수소결합으로 유지되므로 열·pH·교반 등 물리화학적 충격에 약하다.", answer: true, exp: "○ 수소결합(2~7 kcal/mol)은 공유결합보다 훨씬 약해 쉽게 변성(unfolding)된다." },
  { id: "chk_16_2", ch: 16, kind: "ox", stem: "siRNA는 mRNA와 부분적으로 겹치므로 miRNA보다 표적 mRNA의 수가 더 많다.", answer: false, exp: "✕ 반대다. miRNA가 표적 mRNA가 많고, siRNA는 정확히 상보적인 1종 mRNA만 공략한다." },
  { id: "chk_16_3", ch: 16, kind: "mcq", stem: "단백질 의약품의 동결건조 보호제(Cryoprotectant)로 10-28 강의에서 교수님이 특히 기억하라고 강조한 조합은?", options: ["수크로스 · 트레할로스", "유당 · 스테아린산마그네슘", "만니톨 · 활석", "소르비톨 · 폴록사머"], answer: 0, exp: "수크로스(sucrose)가 일반적이며 단백질 의약품에는 트레할로스(trehalose)를 많이 사용한다." },
  { id: "chk_16_4", ch: 16, kind: "mcq", stem: "원편광 이색성(CD)으로 단백질의 2차 구조(α-helix, β-sheet)를 분석하는 파장 범위는?", options: ["190–220 nm", "250–300 nm", "300–400 nm", "400–700 nm"], answer: 0, exp: "190–220 nm(원자외선)는 2차 구조, 250–300 nm(근자외선, 방향족/이황화)는 3차 구조 정보를 제공한다." },

  // 17장 고분자 과학
  { id: "chk_17_1", ch: 17, kind: "ox", stem: "서로 다른 3가지 단량체(monomer)가 중합된 고분자는 코폴리머가 아니라 삼원중합체(Terpolymer)라고 부른다.", answer: true, exp: "○ 11-4 강의 강조: 2종 단량체=Copolymer, 3종 단량체=Terpolymer." },
  { id: "chk_17_2", ch: 17, kind: "ox", stem: "고분자에 가소제(plasticizer)를 첨가하면 사슬 간 인력이 강해져 유리전이온도(Tg)가 높아진다.", answer: false, exp: "✕ 가소제는 사슬 사이에 끼어들어 자유부피를 늘리고 사슬 이동을 쉽게 하므로 Tg를 낮춘다." },
  { id: "chk_17_3", ch: 17, kind: "mcq", stem: "약사 국가시험 및 약전에서 HPMC를 표기하는 공식 명칭은? (11-4 · 12-09 강의 2회 강조)", options: ["하이프로멜로오스 (Hypromellose)", "폴록사머 (Poloxamer)", "크로스포비돈 (Crospovidone)", "카르보머 (Carbomer)"], answer: 0, exp: "HPMC(Hydroxypropyl methylcellulose) = 하이프로멜로오스(Hypromellose)." },
  { id: "chk_17_4", ch: 17, kind: "mcq", stem: "다음 중 천연 양이온성 고분자이자 점막부착성·흡수촉진성이 우수한 물질은?", options: ["Chitosan (키토산)", "Hyaluronic acid (히알루론산)", "Alginate (알긴산)", "Pectin (펙틴)"], answer: 0, exp: "키토산은 유일한 대표 천연 양이온성 다당류이며, 나머지는 음이온성 고분자다." },
  { id: "chk_17_5", ch: 17, kind: "ox", stem: "단백질 약물을 PEGylation하면 혈중 반감기(순환시간)는 증가하고 면역원성은 감소한다.", answer: true, exp: "○ 친수성 PEG 껍질이 단백분해효소 접근과 면역 인식을 차단하고 신배설을 지연시킨다." },

  // 20장 조분산계
  { id: "chk_20_1", ch: 20, kind: "ox", stem: "현탁제에서 응집(flocculation)은 가역적 현상이고, 응결·응고(aggregation/caking)는 비가역적 현상이다.", answer: true, exp: "○ 11-11 강의 강력 강조: 응집은 2차 극소(가역, cake X), 응결은 1차 극소(비가역, cake O)." },
  { id: "chk_20_2", ch: 20, kind: "ox", stem: "응집계(flocculated system)는 해교계에 비해 침강 속도가 느리고 상층액이 혼탁하다.", answer: false, exp: "✕ 반대다. 응집계는 뭉쳐서 빨리 가라앉고 상층액이 맑으며 경계면이 뚜렷하다." },
  { id: "chk_20_3", ch: 20, kind: "mcq", stem: "O/W 유제(수중유형)에서 분산상(내상)과 연속상(외상)의 짝이 올바른 것은?", options: ["분산상 = 유상(Oil), 연속상 = 수상(Water)", "분산상 = 수상(Water), 연속상 = 유상(Oil)", "분산상 = 기체, 연속상 = 수상", "분산상 = 고체, 연속상 = 유상"], answer: 0, exp: "O/W = Oil in Water → 물(외상/연속상) 속에 기름(내상/분산상) 액적이 분산." },
  { id: "chk_20_4", ch: 20, kind: "mcq", stem: "HLB 값과 계면활성제(Span · Tween)의 연결이 올바른 것은?", options: ["HLB 높음 → 친수성 → Tween → O/W 유화제", "HLB 높음 → 친유성 → Span → W/O 유화제", "HLB 낮음 → 친수성 → Tween → W/O 유화제", "HLB 낮음 → 친유성 → Tween → O/W 유화제"], answer: 0, exp: "HLB↑ = 친수성(Tween, 8~18, O/W), HLB↓ = 친유성(Span, 3~6, W/O). Bancroft 법칙과 일치." },
  { id: "chk_20_5", ch: 20, kind: "ox", stem: "마이크로에멀전(Microemulsion)은 이름에 '마이크로'가 들어가므로 액적 크기가 수~수십 μm 단위이다.", answer: false, exp: "✕ 11-18 강의 직접 시험 함정 언급: 이름은 마이크로지만 액적 크기는 나노미터(10~100 nm) 단위이고 열역학적으로 안정하다." },
  { id: "chk_20_6", ch: 20, kind: "ox", stem: "유제의 불안정 현상 중 크리밍(creaming)은 가역적이고, 합일(coalescence)과 파괴(breaking)는 비가역적이다.", answer: true, exp: "○ 크리밍·응집은 흔들면 재분산(가역), 합일·파괴는 계면막이 깨져 비가역." },

  // 21장 콜로이드와 나노분체학
  { id: "chk_21_1", ch: 21, kind: "mcq", stem: "8판 개정판 기준 콜로이드 분산계의 입자 크기 범위는? (11-18 강의 7판 vs 8판 차이 강조)", options: ["1 nm ~ 1 μm (1,000 nm)", "1 nm ~ 500 nm", "1 μm ~ 100 μm", "0.1 nm ~ 10 nm"], answer: 0, exp: "7판은 1~500 nm였으나 8판에서는 1 nm ~ 1 μm(1,000 nm)로 확대되었다." },
  { id: "chk_21_2", ch: 21, kind: "ox", stem: "소용매성 콜로이드(소수성 졸)의 응집력은 반대 전하 이온의 원자가가 클수록 급격히 증가한다(Schulze-Hardy 법칙).", answer: true, exp: "○ 1가 < 2가 < 3가 순으로 응집력이 급증한다. (친용매성 콜로이드의 염석은 Hofmeister 계열)" },
  { id: "chk_21_3", ch: 21, kind: "ox", stem: "산성 조건에서 양전하를 띤 젤라틴과 음전하를 띤 아라비아고무를 혼합해 콜로이드 농축 상이 분리되는 현상은 코아세르베이션(Coacervation)이다.", answer: true, exp: "○ 복합 코아세르베이션의 대표 사례이며 마이크로캡슐화에 이용된다." },
  { id: "chk_21_4", ch: 21, kind: "ox", stem: "리포좀(Liposome)은 지질 이중층 내부의 수상 공간에는 소수성 약물을, 인지질 이중층에는 친수성 약물을 봉입한다.", answer: false, exp: "✕ 반대다. 내부 수상 = 친수성 약물, 지질 이중층 = 소수성(지용성) 약물." },

  // 22장 의약품 첨가제
  { id: "chk_22_1", ch: 22, kind: "ox", stem: "분말의 안식각(angle of repose)이 작을수록 입자 간 마찰이 적어 유동성이 좋다.", answer: true, exp: "○ tanθ = 마찰계수. 안식각 ≤ 30°이면 유동성이 우수하다." },
  { id: "chk_22_2", ch: 22, kind: "mcq", stem: "Cellactose의 구성 성분과 비율이 올바른 것은? (25-18 기출 · 2026 수업 강조)", options: ["α-lactose monohydrate : powdered cellulose = 75 : 25", "MCC : CaCO₃ = 50 : 50", "Starch : mannitol = 75 : 25", "HPMC : lactose = 80 : 20"], answer: 0, exp: "Cellactose는 α-lactose monohydrate와 powdered cellulose를 75:25(3:1)로 물리적 결합한 혼합가공 첨가제다." },
  { id: "chk_22_3", ch: 22, kind: "mcq", stem: "타정 펀치·다이 같은 금속 접촉면과 정제 사이의 마찰을 줄이는 활택제(Lubricant)의 대표 예시는?", options: ["Magnesium stearate · Calcium stearate", "Dicalcium phosphate · Mannitol", "Crospovidone · Croscarmellose", "Colloidal silicon dioxide (Aerosil)"], answer: 0, exp: "Magnesium/Calcium stearate는 대표 활택제. 부형제(유당·만니톨·DCP), 붕해제(크로스포비돈), 유동화제(Aerosil)와 구분." },

  // 23장 경구용 고형제
  { id: "chk_23_1", ch: 23, kind: "mcq", stem: "경구용 고형제 설계 시 고려하는 특성 중 '기계적 성질(Mechanical property)'에 해당하는 묶음은?", options: ["탄성 · 가소성 · 메짐성(취성)", "녹는점 · 흡습성 · 용해도", "분배계수(log P) · 막투과도", "pKa · 화학적 안정성"], answer: 0, exp: "탄성·가소성·메짐성·압축성 = 기계적 성질 / 녹는점·흡습성·용해도 = 물리적 성질 / 막투과도·분배계수 = 생물학적 성질." },
  { id: "chk_23_2", ch: 23, kind: "ox", stem: "유기염(organic salt) 형태는 일반적으로 유리 염기형보다 수용해도가 좋다.", answer: true, exp: "○ 이온화 형태인 염은 극성 용매인 물과의 상호작용이 커져 수용해도와 용출속도가 증가한다." },
  { id: "chk_23_3", ch: 23, kind: "ox", stem: "복용 직후가 아니라 일정 시간 뒤 또는 특정 부위(예: 소장)에서 약물이 방출되는 양상은 지연형 방출(Delayed release)이다.", answer: true, exp: "○ 장용정 등이 대표적 지연형 방출이며, 오랜 시간 천천히 방출하는 것은 서방형 방출(Extended release)이다." }
];
