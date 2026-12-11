// 8~13주 강의 및 기존 앱 설명의 압축. 코드가 있는 줄은 2024 복원 기출에 연결한다.
window.BD_COMPACT = [
  { week: 8, title: "생명·오믹스 데이터", lines: [
    ["오믹스는 전체를 큰 규모로 측정한다. Microarray는 여러 유전자의 발현을 동시에 측정한다.", "24-6"],
    ["AlphaFold는 아미노산 서열에서 단백질 구조를 예측한다. PDB는 구조 자료, GEO는 기능유전체 자료를 찾는 곳이다.", "24-19"]
  ] },
  { week: 9, title: "분자표기·물성", lines: [
    ["Morgan: 비수소 원자에 1 → 이웃 값 합산 → 고유값 개수가 늘지 않으면 직전 단계에서 순위 판정. 시작 원자는 문제 조건을 확인한다.", "24-42"],
    ["SMILES는 구조 문자열, canonical SMILES는 정해진 규칙의 대표 문자열, InChIKey는 검색용 27자 해시다.", "24-25"],
    ["RO5 경계와 같으면 통과(MW 500, logP 5, HBD 5, HBA 10). QED는 0~1 연속 점수다."]
  ] },
  { week: 10, title: "발현·표적·시험 근거", lines: [
    ["같은 환자의 T/N 대응 비교 → 효과 크기와 BH 보정 함께 확인 → 후보 표적 검토."],
    ["Alisertib의 효소 IC₅₀와 세포 IC₅₀는 시험 조건이 다르다. PubChem의 SID(물질)·CID(화합물)·AID(시험)를 구별한다."],
    ["공결정의 기존 리간드를 다시 맞추는 재도킹과 다른 리간드를 넣는 교차도킹은 검증 질문이 다르다."]
  ] },
  { week: 11, title: "가상 스크리닝·도킹", lines: [
    ["LBVS는 알려진 활성 분자를 출발점으로, SBVS는 표적 구조를 출발점으로 삼는다.", "24-27"],
    ["A·B는 각 지문의 1 개수, C는 공통 1. T=C/(A+B−C), D=2C/(A+B).", "24-41"],
    ["도킹은 포즈·점수로 우선순위를 세우고 MD는 움직임을 본다. TopN의 포즈 성공 기준 RMSD < 2 Å는 구조 해상도가 아니다.", "24-22"],
    ["Target fishing은 주어진 화합물에서 결합 가능성이 있는 표적을 거꾸로 찾는 접근이다.", "24-40"]
  ] },
  { week: 12, title: "모델·데이터 분할", lines: [
    ["지도=라벨, 비지도=구조 탐색, 자기지도=데이터에서 학습 신호 생성, 강화=보상."],
    ["pIC₅₀=−log₁₀(IC₅₀[M]). 조건이 다른 활성은 구분한다. 중복을 정리하고 모핵·시간 분할로 평가 질문에 맞춘다.", "24-38"],
    ["RF는 여러 나무의 표를 합치고 SVM은 마진을 쓴다. RBF의 γ는 개별 점의 영향 범위, C는 위반 벌점이다."]
  ] },
  { week: 13, title: "분자 표현·평가·검증", lines: [
    ["CNN은 주변 패턴, RNN은 순서 맥락, GNN은 원자·결합 그래프의 이웃 정보를 이용한다."],
    ["활성이 드물면 ROC와 PR을 함께 본다. 정밀도 TP/(TP+FP), 재현율 TP/(TP+FN)."],
    ["표적·대조 모델로 후보를 좁힌다. 세포·동물 효능, SPR 직접 결합, 도킹·MD 포즈의 근거를 구별한다."]
  ] }
];

// 영어 약어는 풀어 쓰고, 용어의 뜻은 개념 화면과 해설에서 함께 참조한다.
window.BD_TERMS = {
  8: [
    ["Omics", "‘전체 집합’을 연구하는 분야. 유전체·전사체·단백체·대사체 등을 규모 있게 측정한다."],
    ["PDB · GEO", "Protein Data Bank는 구조 자료, Gene Expression Omnibus는 기능유전체 자료를 모은다."],
    ["Microarray", "micro(작은) + array(배열). 칩 위 탐침 배열로 많은 유전자 발현을 함께 측정한다."]
  ],
  9: [
    ["SMILES · InChIKey", "SMILES는 구조를 읽는 문자열, InChIKey는 국제 화학 식별자를 줄인 검색용 키다."],
    ["Morgan", "사람 이름에서 온 명칭. 이웃 원자의 정보를 반복해 모아 원자 환경을 구별한다."],
    ["ADME · RO5 · QED", "흡수·분포·대사·배설 / Rule of Five의 경험적 경계 / Quantitative Estimate of Drug-likeness의 연속 점수."],
    ["HBD · HBA · TPSA", "수소결합 주개(donor)·받개(acceptor) 수와 위상적 극성 표면적."],
    ["SID · CID · AID", "PubChem의 Substance(제출 물질)·Compound(구조)·Assay(시험) 식별자."]
  ],
  10: [
    ["T/N · BH", "Tumor/Non-tumor 대응 표본. BH는 Benjamini–Hochberg의 다중검정 보정이다."],
    ["IC₅₀", "Half-maximal inhibitory concentration. 해당 시험에서 반응을 절반 억제하는 농도다."],
    ["Redocking · cross-docking", "원래 리간드를 같은 공결정에 다시 배치하는 경우와 다른 리간드를 그 구조에 배치하는 경우."]
  ],
  11: [
    ["LBVS · SBVS · QSAR", "Ligand-/Structure-Based Virtual Screening. QSAR는 Quantitative Structure–Activity Relationship이다."],
    ["Fingerprint · Tanimoto · Dice", "분자 특징의 지문형 표현과 두 표현의 겹침을 수치화하는 유사도 지표."],
    ["Docking · MD · RMSD", "결합 위치 맞추기, Molecular Dynamics(분자동역학), Root Mean Square Deviation(좌표 차이의 제곱평균제곱근)."],
    ["Kendall's τ", "예측과 실험의 순위가 같은 방향으로 정렬되는 정도를 나타내는 지표."]
  ],
  12: [
    ["pIC₅₀", "몰 농도로 쓴 IC₅₀에 음의 상용로그를 적용한 값."],
    ["Scaffold split", "scaffold는 뼈대. 서로 다른 모핵을 나눠 새 화학 계열에서 모델을 평가한다."],
    ["RF · SVM · RBF", "Random Forest / Support Vector Machine / Radial Basis Function. 나무 앙상블, 마진 분류, 거리 기반 커널."]
  ],
  13: [
    ["CNN · RNN · GNN", "Convolutional·Recurrent·Graph Neural Network. 국소 필터, 순차 상태, 그래프 이웃 정보를 각각 활용한다."],
    ["GCN · GAT · MPNN", "Graph Convolutional·Graph Attention·Message Passing Neural Network. 그래프 합성곱, 주의 가중치, 메시지 전달."],
    ["ROC · PR · AUPRC", "ROC는 위양성률과 재현율, PR은 재현율과 정밀도의 곡선. AUPRC는 PR 곡선 아래 면적."],
    ["SPR · Kd", "Surface Plasmon Resonance로 결합을 관찰한다. Kd는 해리 평형 상수다."]
  ]
};
