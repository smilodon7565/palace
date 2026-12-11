// 바이오데이터사이언스 기말 학습앱 — 파이프라인 지도(12노드+스토리), 슬라이드 40장, 특화 드릴 4종, 비교표 8종
window.BD_MAP_NODES = [
  // ① 표적 · 오믹스 (8주차)
  {
    id: "w08-1", w: "8", area: "omics", name: "서열 데이터 · AlphaFold · PDB", yrs: 1, lec: 1, wr: 0, x: 120, y: 155,
    big: "생명은 DNA(4문자)·단백질(20문자) 1D 서열이지만 기능은 3D 구조가 결정 → PDB 저장 · AlphaFold 예측",
    keys: ["중심원리 DNA→RNA→단백질", "1D 서열 한계=3D/4D 손실", "단백질 3D DB=PDB", "AlphaFold(3D 예측·동적 포켓 한계)"],
    lecQuote: "10-20: 1D 문자열 변환 시 3D/4D 입체구조 정보 손실, AlphaFold의 한계(리간드 결합 동적 변화) 이해",
    warn: "24-7·16·19 기출: 단백질 기능의 핵심=3D 구조, 구조 공공 DB=PDB(PBD 오타 주의!), 예측 도구=AlphaFold",
    story: [
      "생물정보학은 유전자(DNA 4문자 A·T·G·C)와 단백질(아미노산 20문자)을 컴퓨터가 읽을 수 있는 1차원 문자열 데이터로 다루는 학문입니다. 생명 정보는 중심원리(Central Dogma)에 따라 DNA(5'→3') → 전사(RNA) → 번역(단백질) → 대사체 → 표현형으로 흐르며, 현재 의약품의 대다수는 질병 관련 '단백질'을 표적으로 삼습니다(최근 mRNA 백신·CRISPR 등 유전자 표적도 확대).",
      "하지만 3차원 분자를 1줄짜리 1D 문자열로 납작하게 적으면 실제 약물이 결합하는 입체구조(3D)와 시간에 따른 움직임(4D) 정보가 사라집니다. 단백질의 실제 기능은 1D 서열 자체가 아니라 접혀서 만든 '3차원 구조'가 결정하기 때문입니다.",
      "실험으로 밝힌 단백질 3차원 구조는 공공 데이터베이스인 RCSB PDB에 모여 있으며, 실험 구조가 없는 단백질은 AI 모델 AlphaFold가 아미노산 서열만으로 3D 구조를 예측합니다. 다만 AlphaFold도 정적 구조 위주라 리간드가 결합할 때 포켓이 움직이는 동적 변화까지는 완벽히 반영하지 못하는 한계가 있습니다."
    ],
    summary: [
      "중심원리 & 표적: DNA(5'→3', AT/GC) → RNA → 단백질 → 대사체 → 표현형 / 주요 약물 표적 = 단백질(유전자 표적 확대)",
      "1D 서열 한계: 문자 데이터화 시 3D 입체구조·4D 동적 변화 정보 손실 → 단백질 기능 결정 핵심은 3D 구조",
      "공공 구조 DB & AI: RCSB PDB(단백질 3D 실험 구조 저장소) / AlphaFold(서열→3D 구조 예측, 결합 포켓 동적 변화 한계)"
    ]
  },
  {
    id: "w08-2", w: "8", area: "omics", name: "오믹스 · Microarray · NCBI GEO", yrs: 1, lec: 1, wr: 0, x: 120, y: 345,
    big: "오믹스=전체 대상·대용량·High-throughput(고처리량), Microarray=대용량 발현 측정, NCBI GEO=공개 발현 DB",
    keys: ["High-throughput(고처리량)", "오믹스 7종·멀티/단일세포", "Microarray=대용량 측정 가능!", "NCBI GEO(GSE·GPL·GSM)"],
    lecQuote: "10-20: \"고처리량(High-throughput)이 매우 중요해요\", 당사슬(Glycomics) 항원항체 반응 포인트",
    warn: "24-6 족보 오답 주의! Microarray는 대용량 유전체 정보를 '쉽게 측정할 수 있는' 고효율 기법입니다('없다'는 복원 오류!)",
    story: [
      "과거에는 유전자나 단백질 하나씩만 실험했지만, 시스템 생물학 기반의 오믹스(Omics)는 세포나 개체 안의 분자 전체를 한꺼번에 대량으로 측정하는 접근법입니다. 핵심 특징은 '전체 대상 · 대용량 · High-throughput(고처리량)'이며, 연구 대상에 따라 유전체학(Genomics), 후성유전체학(Epigenomics), 전사체학(Transcriptomics), 단백체학(Proteomics · 질병 바이오마커 규명), 대사체학(Metabolomics), 지질체학(Lipidomics), 당체학(Glycomics · 항원항체 반응)으로 나뉩니다.",
      "이처럼 대용량 유전자 발현 정보를 한 번에 손쉽게 측정하는 대표적인 고효율 실험 기법이 Microarray이며, 최근에는 여러 층위를 합치는 멀티오믹스(Multi-omics)와 세포 하나하나를 보는 단일세포 오믹스(Single-cell omics)로 발전하고 있습니다.",
      "전 세계 연구자가 측정한 유전자 발현 데이터는 미국 NCBI가 운영하는 공개 라이브러리 GEO(Gene Expression Omnibus)에 축적되며, 연구 단위(GSE), 측정 플랫폼(GPL), 개별 시료(GSM)와 발현 행렬(Series Matrix)을 내려받아 정상 vs 암 조직의 차등 발현(예: 폐암 EGFR)을 통계 검정합니다."
    ],
    summary: [
      "오믹스(Omics) 핵심: 전체 분자 대상 · 대용량 · High-throughput(고처리량) / 최소한의 실험으로 추론하는 것이 아님(24-2)",
      "오믹스 분류: Genomics · Epigenomics · Transcriptomics · Proteomics(바이오마커) · Metabolomics · Lipidomics · Glycomics(항원항체)",
      "Microarray & GEO: Microarray = 대용량 유전체 발현을 손쉽게 측정하는 고효율 기법 / NCBI GEO = GSE(연구)·GPL(플랫폼)·GSM(시료)"
    ]
  },

  // ② 분자 표현 · 물성 · 화학 DB (9~10주차)
  {
    id: "w09-1", w: "9", area: "chem", name: "SMILES · Morgan · InChIKey", yrs: 1, lec: 1, wr: 1, x: 365, y: 140,
    big: "SMILES=1D 문자열(고리=숫자·방향족=소문자 c), Morgan=원자 순위 부여(수업 예시는 탄소 시작), InChIKey=27자 검색용 해시",
    keys: ["SMILES: 수소생략·가지()·고리숫자·방향족 소문자", "Canonical SMILES=유일 표현(Morgan 12점!)", "InChI(입체O·길고 콤마) vs InChIKey(27자 검색)", "방향족 소문자 c에 '=' 혼용 금지!"],
    lecQuote: "10-27: 방향족 소문자 생략 규칙 암기, Morgan 알고리즘은 \"기본적으로 탄소를 시작점으로 약속\"",
    warn: "24-42 서술(12점) 주의: 방향족 소문자(c1ccccc1)에는 이중결합 '='를 쓰지 않음! '='를 쓰려면 대문자(C1=CC=CC=C1)!",
    story: [
      "화학정보학(Cheminformatics)은 화합물 구조·물성·생물활성을 수집·분석·저장하는 분야로, 먼저 분자 그림을 컴퓨터가 읽는 1D 문자열로 바꿉니다. 대표 표기법인 SMILES는 수소를 생략하고, 단일결합 생략·이중결합(=)·삼중결합(#), 가지는 괄호 `()`, 고리는 한 결합을 끊어 양쪽 원자에 같은 숫자를 붙여 표현합니다. 특히 방향족 고리는 소문자 `c`로 적으면 이중결합 `=`를 생략할 수 있습니다(단, 일반 SMILES는 입체구조를 온전히 담지 못하는 한계가 있습니다).",
      "일반 SMILES는 같은 분자도 시작 원자에 따라 여러 문자열로 적을 수 있습니다. 이 혼란을 막기 위해 화합물 1개에 같은 표기 규칙 안에서 대표 문자열을 정하는 것이 Canonical SMILES입니다. 강의에서는 Morgan 방식으로 원자 순위를 정하는 예를 다룹니다. 9주차 p.17(아스피린 예시)처럼 비수소 원자마다 먼저 모두 1을 부여하고(n=1), 이웃 연결 수 합산(n=2가 연결 수)을 반복해 고유값 개수(#values)가 더 이상 늘지 않으면 중단한 뒤, 수업 약속대로 탄소를 시작점으로 유일한 순서를 정합니다(살리실산 탄소 시작: `c1ccc(c(c1)C(=O)O)O`, 같은 구조 산소 시작: `OC(=O)c1ccccc1O`).",
      "한편 InChI는 입체구조까지 담을 수 있지만 문자열이 길고 콤마(,)가 들어가 CSV 파일이나 DB 검색에서 불편합니다. 그래서 InChI를 27자 고정 길이 해시로 압축한 것이 InChIKey로, 사람은 읽을 수 없지만 데이터베이스 검색·저장·중복 대조에 최적화되어 있습니다."
    ],
    summary: [
      "SMILES 문법: 1D 문자열, 수소 생략, 단일 생략·이중(=)·삼중(#), 가지 `()`, 고리 절단 후 양쪽에 같은 숫자, 방향족 소문자 `c` (`=` 혼용 X)",
      "Canonical SMILES & Morgan: 1화합물 1유일 문자열 / n=1(모든 비수소 원자 1) → n=2(이웃 연결 수) → 이웃 합산 반복 → 고유값 개수 정체 시 중단 → 탄소 시작 약속",
      "InChI vs InChIKey: InChI(입체정보 포함, 길고 콤마로 CSV 오류) vs InChIKey(27자 고정 해시, 검색·저장 최적, 사람 판독 불가)"
    ]
  },
  {
    id: "w09-2", w: "9", area: "chem", name: "분자 기술자 · Lipinski RO5 · QED", yrs: 0, lec: 1, wr: 1, x: 365, y: 295,
    big: "logP(중성) vs logD(pH 7.4 이온화), ADME의 E=Excretion, RO5 통과(MW≤500·logP≤5·HBD≤5·HBA≤10)·QED(0~1)",
    keys: ["logP(중성) vs logD(pH 7.4)", "ADME: E=Excretion(배설!)", "RO5: MW≤500·logP≤5·HBD≤5·HBA≤10", "통과 ≠ 약물 보장 · QED(0~1)"],
    lecQuote: "10-27: \"ADME의 E는 Excretion(배설)으로 꼭 정정\", \"RO5 통과한다고 다 약 되는 건 아니다\" 2회 강조",
    warn: "RO5 경계값 주의(9주차 28p·10주차 12p): 위반 기준은 '>' (MW>500, logP>5, HBD>5, HBA>10)이므로 경계값과 같으면 통과입니다!",
    story: [
      "분자를 숫자로 요약한 값이 분자 기술자(Molecular Descriptor)입니다. 대표적으로 평균 원자 질량의 합인 분자량(MW, 단일동위원소 정확 질량과 구분), 중성 분자의 지용성 지표인 logP와 생리적 pH(7.4)에서 이온화까지 반영한 logD, 그리고 수소결합 주개(HBD: OH·NH)와 받개(HBA: O·N) 개수가 있습니다. 약물이 몸속 표적에 도달하려면 ADME(흡수·분포·대사·배설 — 교수님이 Secretion이 아니라 반드시 Excretion으로 정정!)를 통과해야 합니다.",
      "경구 약물의 흡수 가능성(약물성, Drug-likeness)을 빠르게 거르는 고전 필터가 Lipinski's Rule of 5입니다. 네 가지 통과 기준은 MW ≤ 500, logP ≤ 5, HBD ≤ 5, HBA ≤ 10이며(위반은 초과 `>`, 경계값과 같으면 통과!), 2가지 이상을 위반하면 경구 흡수가 나쁠 가능성이 큽니다. 다만 최근 PROTAC 등 분자량이 큰 예외 약물이 늘고 있으며, 무엇보다 '규칙 통과 ≠ 실제 약물 보장'임을 꼭 기억해야 합니다.",
      "RO5는 통과/탈락의 이분법이라 경계선 값을 유연하게 못 다루므로, 이를 보완해 승인 경구약 데이터를 통계화하여 0~1 사이 단일 점수로 정량화한 지표가 QED(Quantitative Estimate of Drug-likeness)입니다(MW·logP·HBD·HBA 외에 TPSA, 회전가능결합 수, 방향족 고리 수 등 반영)."
    ],
    summary: [
      "핵심 분자 기술자: MW(평균 분자량) / logP(중성 옥탄올/물) vs logD(pH 7.4 이온화 반영) / HBD(수소 제공) · HBA(수소 수용) / ADME의 E=Excretion",
      "Lipinski's Rule of 5: 통과 기준 MW ≤ 500, logP ≤ 5, HBD ≤ 5, HBA ≤ 10 (위반은 초과 `>`, 2개 이상 위반 시 경구 흡수 불량 우려 / 통과 ≠ 약물 보장)",
      "QED (0~1 정량 지표): RO5의 이분법 한계 극복, TPSA·회전가능결합·방향족고리 수까지 통합한 연속 약물성 점수"
    ]
  },
  {
    id: "w09-3", w: "9", area: "chem", name: "PubChem · ChEMBL · 도킹실습", yrs: 0, lec: 1, wr: 0, x: 365, y: 450,
    big: "PubChem(미국·방대·SID/CID/AID·단위 주의) vs ChEMBL(유럽·큐레이션·Assay 조건), AURKA–Alisertib 실습",
    keys: ["PubChem: SID·CID·AID · μM/nM 단위!", "ChEMBL: 큐레이션(Curation)·Assay 조건", "같은 약물 다른 IC50=시험계 차이", "AURKA–Alisertib · 대조군 MLN8054"],
    lecQuote: "10-27: \"ChEMBL의 큐레이션은 되게 중요한 단어\", \"BioAssay 단위(μM/nM) 실수 절대 금지, Assay 정보 필수\"",
    warn: "10-27 강의 34분 할애 + 10주차 실습 연계! 같은 분자라도 재조합 단백질 시험 vs 세포 시험에 따라 IC50가 달라짐!",
    story: [
      "신약개발용 화합물·활성 데이터를 얻는 양대 공공 DB는 PubChem과 ChEMBL입니다. 미국 NCBI가 운영하는 PubChem은 방대한 화학정보를 모으며, 제출된 원시 기록(SID), 표준화된 고유 화합물(CID), 생물활성 시험 기록(AID)으로 구분합니다. BioAssay 표를 읽을 때는 숫자만 보지 말고 단위(μM vs nM)를 절대 실수하지 않아야 합니다.",
      "유럽 EMBL이 운영하는 ChEMBL은 논문·특허의 생물활성 자료를 전문가가 정교하게 검수·정리한 '큐레이션(Curation)'이 가장 큰 강점으로, AI 학습용 표적-화합물 활성 데이터를 뽑을 때 필수적입니다. 이때 같은 약물(예: AURKA 저해제 Alisertib)이라도 재조합 단백질 효소 시험이냐 세포 기반 시험이냐에 따라 IC₅₀ 값이 크게 달라지므로, 반드시 Assay 조건을 확인하고 도메인 지식으로 필터링해야 합니다.",
      "10주차 실습에서는 GEO 폐암 환자별 T/N 대응 발현 데이터(BH 다중검정 보정·효과 크기)로 표적(AURKA, KIF11)을 찾고, PubChem에서 활성 화합물 Alisertib(효소 IC₅₀ 1.2 nM vs 세포 6.7 nM, MW 518.9 / logP 5.0 / HBD 2 / HBA 9) 정보를 확보한 뒤, RCSB PDB 결정구조에 원래 리간드(MLN8054)를 재도킹(Redocking)해 검증하고 Alisertib을 교차도킹(Cross-docking)하여 결합 포즈와 주변 잔기를 비교했습니다."
    ],
    summary: [
      "PubChem (미국 NCBI): 최대 규모 화학 DB, SID(제출 물질) · CID(표준 화합물) · AID(생물활성 시험) 구분, 활성값 단위(μM/nM) 확인 필수",
      "ChEMBL (유럽 EMBL): 전문가 큐레이션(Curation) 강점, 표적-생물활성 연계로 AI 학습 데이터 추출에 최적, Assay 조건(효소 vs 세포) 구분 필수",
      "10주차 근거 통합 실습: GEO(환자별 T/N·BH 보정·효과크기) → PubChem(Alisertib: 효소 1.2 nM vs 세포 6.7 nM) → PDB → MLN8054 재도킹 & Alisertib 교차도킹"
    ]
  },

  // ③ 가상 스크리닝 · 도킹 · MD (11주차)
  {
    id: "w11-1", w: "11", area: "vs", name: "가상 스크리닝 · Hit/Lead · HTS", yrs: 1, lec: 1, wr: 0, x: 610, y: 140,
    big: "화학공간 10⁶⁰ → VS로 실험 순서 결정, Hit(초기 활성)→Lead(최적화·특허), Target vs Phenotype, 계산 비용순",
    keys: ["화학공간 10⁶⁰ · 라이브러리 클수록 확률↑", "Hit(유효) → Lead(선도·특허/최적화)", "Target-based(글리벡) vs Phenotype(페니실린)", "비용: RO5→유사도→도킹→MD"],
    lecQuote: "11-10: 가상 스크리닝은 실험을 대체하는 게 아니라 '무엇을 먼저 실험할지 순서를 정하는 것', 과적합 주의",
    warn: "24-18·21·35 기출: Hit→Lead 전환(최적화·유효화), Phenotype-based(표현형 관찰 기반), 라이브러리 크기↑→발굴 확률↑",
    story: [
      "약물이 될 수 있는 화학 공간(chemical space)은 약 10⁶⁰개에 달해 모든 물질을 실험실(Wet-lab)이나 로봇 자동화 대량 스크리닝(HTS)으로 시험하는 것은 불가능합니다. 그래서 컴퓨터 계산으로 유망 후보를 먼저 추려 '무엇을 먼저 실험할지 순서'를 정하는 기술이 in silico 가상 스크리닝(VS)입니다. 일반적으로 라이브러리 크기가 클수록 유효 후보를 찾을 확률이 높아지며, 계산 비용은 Lipinski 필터 → 유사도 검색 → 분자 도킹 → MD 시뮬레이션 순으로 급격히 커집니다.",
      "스크리닝으로 초기 활성이 확인된 물질을 Hit(유효물질)이라 하고, Hit의 효능·선택성·물성·특허성을 최적화해 신약 후보로 끌어올린 물질을 Lead(선도물질)라고 합니다.",
      "신약 발굴 전략은 크게 두 갈래입니다. 질병 표적 단백질을 먼저 정해놓고 맞는 분자를 설계하는 표적 기반(Target-based, 예: 최초 구조기반 설계 약물 글리벡 Imatinib—c-ABL 키나아제)과, 표적을 미리 모르더라도 세포·개체의 표현형 변화를 관찰해 유효 물질을 찾는 표현형 기반(Phenotype-based, 예: 페니실린, 최근 AI 이미지 분석)입니다."
    ],
    summary: [
      "VS 역할 & 비용 순: 화학공간 10⁶⁰ 탐색, 라이브러리 크기↑ → 후보 발굴 확률↑ / 비용: Lipinski → 유사도 → 도킹 → MD",
      "Hit vs Lead: Hit(초기 결합·활성 확인 유효물질) → Lead(효능·물성·특허성 최적화 선도물질)",
      "Target-based vs Phenotype-based: 표적 구조·기능 출발(글리벡) vs 세포·질병 표현형 변화 관찰 출발(페니실린) / HTS(로봇 실험) vs VS(계산)"
    ]
  },
  {
    id: "w11-2", w: "11", area: "vs", name: "LBVS · Fingerprint · Tanimoto · QSAR", yrs: 1, lec: 1, wr: 1, x: 610, y: 295,
    big: "LBVS=표적 3D 불필요·2D 주류, Tanimoto=C/(A+B−C) 골드스탠다드, QSAR=구조-활성 정량모델(y=f(x))",
    keys: ["LBVS=표적 구조 불필요 · 2D 주류", "Tanimoto = C/(A+B−C) · Dice = 2C/(A+B)", "QSAR: 기술자 선정 매우 중요", "Target fishing=활성분자→표적 예측"],
    lecQuote: "11-10: \"실제 많이 쓰이는 건 3D가 아니라 2D\", \"Tanimoto가 골드 스탠다드\", \"QSAR 기술자 선정이 매우 중요\"",
    warn: "24-40·41 서술형 단골! Tanimoto = C/(A+B−C), Dice = 2C/(A+B) 공식과 Target fishing 정의 완벽 암기!",
    story: [
      "가상 스크리닝은 표적 단백질의 3D 구조 유무에 따라 나뉩니다. 표적 3D 구조를 모르거나 쓰지 않고, 이미 활성이 알려진 리간드 분자들의 공통점만으로 새 후보를 찾는 방식이 리간드 기반 가상 스크리닝(LBVS)입니다. 실무에서는 계산 복잡도 때문에 3D보다 2D 분자 표현이 주류로 쓰입니다.",
      "LBVS의 핵심 도구 첫 번째는 분자 지문(Morgan fingerprint, 1024/2048비트 이진 벡터)을 이용한 유사도 검색입니다. 두 분자의 비트 중 공통으로 켜진 비트 수(C)를 이용해 계산하는 Tanimoto 계수 C/(A+B−C)가 사실상 골드 스탠다드이며, 2024년 서술형에서는 Dice 계수 2C/(A+B)와 함께 직접 계산 문제가 출제되었습니다.",
      "두 번째 도구는 QSAR(정량적 구조-활성 관계, y=f(x))로, 분자 기술자(x)와 생리활성(y) 사이의 수학적 관계를 학습해 새 화합물의 활성을 예측합니다. 어떤 분자 기술자를 고르느냐가 핵심이며, 학습한 화학 공간(적용 범위) 밖의 구조에서는 예측 신뢰도가 떨어집니다. 반대로 생리활성 화합물이 주어졌을 때 결합할 가능성이 있는 표적 단백질을 거꾸로 예측하는 기법이 Target fishing(24-40 서술형)입니다."
    ],
    summary: [
      "LBVS 특징: 표적 단백질 3D 구조 불필요, 2D 분자 기술자·Morgan fingerprint(이진 벡터)가 주류, 비활성 데이터 부족 한계",
      "유사도 공식 (24-41 서술): Tanimoto = C / (A + B − C) [골드 스탠다드] / Dice = 2C / (A + B)",
      "QSAR & Target fishing: QSAR = 분자 구조(기술자)와 활성의 정량 관계 학습(적용 범위 주의) / Target fishing = 활성 물질의 결합 표적 역예측(24-40 서술)"
    ]
  },
  {
    id: "w11-3", w: "11", area: "vs", name: "SBVS · 분자 도킹 · MD · 실험검증", yrs: 1, lec: 1, wr: 1, x: 610, y: 450,
    big: "도킹=정적 사진(수소결합 최우선·RMSD ≤ 2 Å) vs MD=동적 동영상(물·고비용), 계산 후 반드시 실험 검증!",
    keys: ["도킹(사진·고정 한계) vs MD(동영상·물)", "결합 최우선=수소결합(+이온/염다리)", "RMSD ≤ 2 Å · 해상도 < 2 Å", "Redocking vs Cross-docking · 실험검증 필수"],
    lecQuote: "11-10: \"도킹에서 가장 많이 작용하는 건 수소결합\", \"2 Å이 하이퀄리티 기준\", \"절대 계산으로 끝내면 안 되고 반드시 실험 검증\"",
    warn: "24-36 Docking 결합에너지: 수소결합·소수성·반데르발스·정전기 모두 평가 항! 도킹 점수 ≠ 실제 결합력(Kendall's τ 확인)",
    story: [
      "표적 단백질의 3D 구조(PDB)가 있을 때 리간드가 결합 포켓에 어떻게 끼워지는지 계산하는 방식이 구조 기반 가상 스크리닝(SBVS)입니다. 대표 기법인 분자 도킹(Molecular Docking, 예: AutoDock Vina)은 리간드의 결합 포즈와 결합력을 빠르게 계산하지만, 수용체를 고정해 두는 '정적 사진'에 가까워 단백질의 움직임을 놓치는 한계가 있습니다. 도킹에서 가장 중요하게 작용하는 결합은 '수소결합'이며, 이온결합(염다리)·소수성·반데르발스·π-상호작용 등이 결합에너지 평가에 함께 반영됩니다.",
      "도킹은 결합 부위를 알고 좁게 탐색하는 Local docking과 전체 표면을 훑는 Blind docking으로 나뉘며, 원래 결정구조의 리간드를 다시 끼워 검증하는 Redocking과 다른 리간드를 끼우는 Cross-docking이 있습니다. 도킹 포즈가 정확한지, 또 PDB 구조가 믿을 만한지 가르는 핵심 기준은 '2 Å'입니다(RMSD ≤ 2 Å, 구조 해상도 < 2 Å).",
      "도킹의 정적 한계를 보완하는 것이 분자동역학(MD Simulation)으로, 물 분자와 힘장(force field) 속에서 단백질-리간드 움직임을 시간에 따라 추적하는 '동영상'이지만 계산 비용이 매우 큽니다. 따라서 실무에서는 도킹으로 후보를 좁힌 뒤 MD로 정밀 검증하는 순차 파이프라인을 쓰며, 도킹/MD 예측 순위와 실험 순위의 일치도(Kendall's τ)가 완벽하지 않으므로 반드시 Wet-lab 실험 검증으로 확정해야 합니다."
    ],
    summary: [
      "도킹(정적 사진) vs MD(동적 동영상): 도킹=빠름·수용체 고정 한계·수소결합 최우선 / MD=물·force field·시간 동역학·고비용 → 도킹 후 MD 순차 적용",
      "도킹 실무 지표: Local vs Blind / 수용체 유연성 4단계(고정→제한적→앙상블→MD) / Redocking vs Cross-docking / 기준 = RMSD ≤ 2 Å · 해상도 < 2 Å",
      "핵심 원칙: 도킹/MD 점수 vs 실제 실험 순위 일치도(Kendall's τ)에 불일치 존재 → 계산으로 후보를 좁히고 반드시 실험으로 검증"
    ]
  },

  // ④ 신약개발 머신러닝 · 딥러닝 (12~13주차)
  {
    id: "w12-1", w: "12", area: "ai", name: "AI 4대 학습 · 손실함수 · 경사하강법", yrs: 0, lec: 1, wr: 1, x: 855, y: 120,
    big: "AI⊃ML(RF·SVM)⊃DL(CNN·RNN·GNN), 4대 학습(지도·비지도·자기지도·강화/보상), 경사하강법으로 Loss 최소화",
    keys: ["AI ⊃ ML ⊃ DL 계층", "지도(라벨) · 비지도(K-means)", "자기지도(빈칸복원·LLM) · 강화(보상!)", "경사하강법=Loss 최소화(학습률)"],
    lecQuote: "11-24: \"접근 방식 선택은 데이터 형태가 매우 중요\", \"강화학습에서 보상(Reward)이 매우 중요\", \"AI는 만능이 아님\"",
    warn: "2026-2 12주차 신규 핵심! 4대 학습 방식의 '라벨 유무·핵심 원리·신약개발 예시' 1:1 매칭 출제 유력!",
    story: [
      "인공지능(AI) 안에 전통 머신러닝(선형회귀, Random Forest, SVM)이 있고, 그 안에 신경망 기반 딥러닝(CNN, RNN, GNN)이 포함됩니다. 어떤 학습 방식을 쓸지는 우리가 가진 '데이터의 형태'가 결정합니다.",
      "4대 학습 방식을 정확히 구분하세요: ① 지도학습(Supervised)은 정답 라벨(y, 예: 활성값)이 있어 입력→정답 예측 규칙을 배웁니다. ② 비지도학습(Unsupervised)은 라벨 없이 데이터 자체의 유사성으로 군집·패턴을 찾습니다(예: K-means 군집화). ③ 자기지도학습(Self-supervised)은 라벨 없는 방대한 서열·SMILES 데이터의 일부를 가리고 스스로 빈칸을 복원하며 표현을 배웁니다(LLM, 단백질 언어모델). ④ 강화학습(Reinforcement)은 에이전트가 환경과 상호작용하며 누적 '보상(Reward)'을 최대화하는 행동 정책을 배워 신규 분자 생성에 쓰입니다.",
      "학습(Training) 단계에서는 모델 예측과 실제 정답의 오차인 손실 함수(Loss)를 계산한 뒤, 경사 하강법(Gradient Descent)으로 손실이 줄어드는 방향을 따라 가중치(Weight)와 편향(Bias)을 학습률(Learning rate)만큼 미세 조정해 오차를 최소화합니다. 이렇게 완성된 모델로 새 분자를 평가하는 단계가 예측(Inference)입니다."
    ],
    summary: [
      "계층 & 목표: AI ⊃ 머신러닝(LR·RF·SVM) ⊃ 딥러닝(CNN·RNN·GNN) / AI는 만능이 아니며 수백 개 유망 후보 추천 + 실험 검증이 목표",
      "4대 학습 방식: 지도(정답 라벨 예측) · 비지도(라벨 X, K-means 군집) · 자기지도(일부 가리고 복원, LLM/SMILES) · 강화(행동·누적 보상 Reward)",
      "최적화 원리: 손실 함수(Loss)를 줄이는 방향으로 경사 하강법(Gradient Descent) + 학습률(Learning rate)로 파라미터(Weight·Bias) 업데이트"
    ]
  },
  {
    id: "w12-2", w: "12", area: "ai", name: "라벨 전처리(pIC50) · 중복제거 · 분할", yrs: 0, lec: 1, wr: 1, x: 855, y: 265,
    big: "IC50(기질[S] 의존) vs Ki/Kd → pIC50 로그변환, 다중 DB 중복제거 필수, Random vs Scaffold vs Time Split",
    keys: ["IC50(기질[S] 의존) vs Ki/Kd", "pIC50 = −log10(IC50[M])", "다중 DB(ChEMBL·PubChem) 중복제거 필수!", "Random · Scaffold(모핵) · Stratified · Time Split"],
    lecQuote: "11-24: \"다른 DB에서 왔으면 다 OK? 절대 아님! 중복 반드시 제거\", \"체리피킹 금지 · 랜덤/모핵/시간 분할 비교\"",
    warn: "11-24 자막에서 교수님이 '반드시 점검·절대 금지' 표현을 가장 많이 쓴 초고빈도 예상 구간!",
    story: [
      "신약개발 AI에서 모델보다 중요한 것이 데이터 품질입니다. 지도학습의 활성 라벨(y)을 모을 때 IC₅₀는 효소 기질 농도([S])와 시험 조건에 따라 값이 변하는 반면, Kᵢ·Kd는 결합 친화도 상수이므로 지표를 함부로 섞으면 안 됩니다. 또 활성값은 nM~mM까지 자릿수 차이가 극심하므로, 음의 상용로그를 취한 pIC₅₀(−log₁₀[IC₅₀(M)], 예: 1 μM → 6, 10 nM → 8)로 변환해 분포를 정규화하며, 음수 로그이므로 부등호 방향이 뒤집힙니다(예: IC₅₀ > 10⁻⁵ M → pIC₅₀ < 5).",
      "여러 데이터베이스(ChEMBL, PubChem, BindingDB)에서 자료를 합칠 때는 출처가 다르더라도 같은 분자·같은 시험이 중복된 경우가 매우 많습니다. 중복이 학습(Train)과 시험(Test)에 동시에 들어가면 성능이 가짜로 부풀려지므로, 반드시 구조(InChIKey 등) 기준으로 중복을 제거해 독립성을 확보해야 합니다.",
      "데이터는 역할에 따라 학습(Training)·검증(Validation)·시험(Test, 예: 8:1:1)으로 나누며, 유리한 결과만 골라내는 체리피킹은 절대 금지입니다. 분할 방법에는 단순 무작위(Random split), 클래스 비율을 유지하는 층화(Stratified), 완전히 새로운 화학 골격에 대한 일반화를 평가하는 모핵 분할(Scaffold split — 더 엄격함!), 과거 자료로 미래 약물을 예측하는 시간 분할(Time split)이 있습니다."
    ],
    summary: [
      "라벨 전처리: IC₅₀(기질 농도 [S]·Assay 의존) vs Kᵢ/Kd 구분 / pIC₅₀ = −log₁₀(IC₅₀[M]) 변환으로 스케일 표준화 (1 μM=6, 100 nM=7, 10 nM=8)",
      "데이터 독립성: 다중 DB(ChEMBL·PubChem 등) 통합 시 반드시 중복 제거! (미제거 시 데이터 누수·성능 과대평가)",
      "분할 4종 (Train/Val/Test): Random(무작위) · Stratified(비율 유지) · Scaffold(새 모핵 일반화 검증) · Time(과거→미래 검증) / 체리피킹 금지"
    ]
  },
  {
    id: "w12-3", w: "12", area: "ai", name: "Random Forest · SVM(C/γ) · 과적합", yrs: 0, lec: 1, wr: 1, x: 855, y: 410,
    big: "RF=다수 Decision Tree 보팅, SVM=서포트벡터·마진 최대화(RBF 커널, C=벌점, γ↑→과적합·위음성 위험)",
    keys: ["RF: 복원추출·특징 무작위·다수결 보팅", "SVM: 서포트 벡터 · 마진 W 최대화", "C(오분류 벌점) · γ(국소성↑→과적합·위음성)", "과적합 vs 과소적합 · ROC-AUC / RMSE"],
    lecQuote: "11-24: \"경계점들을 정확히 나누는 마진 최대화가 핵심\", \"γ가 너무 크면 과적합·위음성(false negative) 위험\"",
    warn: "SVM 파라미터 C와 γ의 직관적 변화(γ↑ → 경계가 데이터에 과도하게 구부러져 과적합·위음성↑) 반드시 이해!",
    story: [
      "분자 지문이나 기술자를 입력받아 활성을 예측하는 대표적인 전통 머신러닝 모델이 Random Forest(RF)와 SVM입니다. Random Forest는 표본을 복원추출(부트스트랩)하고 각 분기에서 특징 일부를 무작위로 골라 서로 다른 의사결정나무(Decision Tree)를 수백 개 만든 뒤, 다수결 보팅(분류)이나 평균(회귀)으로 예측을 합쳐 단일 트리보다 과적합을 줄입니다.",
      "SVM(Support Vector Machine)은 두 클래스를 나누는 경계선 중 가장 가까운 데이터 점들(서포트 벡터)과의 거리인 '마진(W)'을 최대화하는 경계를 찾습니다. 직선으로 나눌 수 없는 비선형 데이터에는 RBF 커널 등을 적용하며, 두 하이퍼파라미터가 경계 모양을 결정합니다: C는 마진 위반(오분류)에 주는 벌점 크기이고, γ(감마)는 개별 데이터가 경계에 미치는 영향의 국소성(복잡도)입니다.",
      "특히 γ를 너무 크게 잡으면 경계가 학습 데이터 점 주변에만 좁게 감겨 새로운 활성 분자를 놓치는 '과적합(Overfitting)과 위음성(False Negative)'이 급증합니다. 반대로 모델이 너무 단순해 학습 데이터조차 못 맞추면 과소적합(Underfitting)입니다. 모델의 최종 목표는 학습 점수가 아니라 처음 보는 Test 데이터에서의 '일반화' 성능(분류: ROC-AUC, 회귀: RMSE)입니다."
    ],
    summary: [
      "Random Forest: 복원추출 + 분기별 무작위 특징 선택으로 여러 Decision Tree 생성 → 다수결 보팅/평균으로 분산·과적합 감소",
      "SVM: 서포트 벡터 기반 마진(W) 최대화 / 비선형 = RBF 커널 / C = 마진 위반 벌점 / γ↑ = 국소적·복잡 경계 → 과적합 및 위음성(FN) 위험↑",
      "일반화 & 평가: 과적합(학습↑·시험↓) vs 과소적합(둘 다↓) / 교차검증으로 하이퍼파라미터 선택 / 분류=ROC-AUC, 회귀=RMSE"
    ]
  },
  {
    id: "w13-1", w: "13", area: "ai", name: "딥러닝(CNN·RNN·GNN) · PR Curve · 검증", yrs: 0, lec: 1, wr: 1, x: 855, y: 555,
    big: "딥러닝=특징 자동 학습! CNN(SMILES 필터)·RNN(순서 은닉상태)·GNN(이웃 메시지 패싱), 극심 불균형=PR Curve",
    keys: ["CNN(국소 필터·풀링) · RNN(은닉상태 ht)", "GNN(메시지 패싱): GCN·GAT·MPNN·AttentiveFP", "불균형 데이터(1.3%): ROC + PR Curve", "건선 RORγt 천연물→세포·동물·도킹 교차검증"],
    lecQuote: "13주차 마지막 이론: RF/SVM(사람이 지문 설계) vs 딥러닝(분자 표현을 신경망이 직접 학습) + Wet-lab 교차검증",
    warn: "13주차는 자막 없이 공식 PDF만 있는 마지막 이론! CNN·RNN·GNN 차이, 6대 GNN 이름, ROC vs PR curve 필독!",
    story: [
      "전통 머신러닝(RF·SVM)은 사람이 미리 설계한 분자 지문(ECFP)이나 기술자를 입력으로 쓰지만, 딥러닝(Deep Learning)은 신경망이 분자 자체에서 예측에 유리한 특징(표현)을 직접 학습합니다. 아스피린을 읽는 방식이 신경망마다 다릅니다: CNN은 SMILES 토큰(예: c 1 c는 3토큰·2원자) 위를 필터(수용영역)로 훑어 국소 패턴을 뽑고 풀링으로 요약합니다. RNN은 SMILES 토큰을 한 단계씩 순차 입력하며 이전 기억을 은닉 상태(hₜ)로 넘겨 고리 표지 맥락을 따라갑니다.",
      "분자는 원자(노드)와 결합(엣지)의 그래프이므로 GNN이 가장 자연스럽습니다. 대표 GNN 6종의 차이를 구분하세요: GCN(이웃 연결 수 정규화 평균), GAT(중요 이웃에 어텐션 가중치), MPNN(결합 특징까지 포함한 메시지 전달), Weave(원자·원자쌍 특징 동시 갱신), NF(반경별 학습 분자 지문), AttentiveFP(원자·분자 수준 이중 어텐션).",
      "항균 사례(39,312개 중 활성 512개=1.3%)처럼 희귀 활성에서는 정밀도 TP/(TP+FP)가 위양성에 민감하므로 ROC와 함께 PR curve(AUPRC: GNN 단독 0.274 < RF 0.314 < 분자 특징 추가 GNN 0.364)를 반드시 봐야 합니다. 13주차 건선(Th17/RORγt) 사례에서는 RORγt 표적 시험과 VP16 대조 시험으로 비특이 억제를 거른 뒤, 세포 효능(Cop IC₅₀ 2.65 μM, Ber 2.57 μM)·Cop 동물 효능을 확인하고, 직접 결합은 SPR(Kd ≈ 60/108 μM)로, 결합 포즈와 안정성 해석은 도킹·MD로 교차 검증했습니다."
    ],
    summary: [
      "RF/SVM vs 딥러닝: 고정 지문·기술자 입력 vs 신경망이 분자 구조에서 특징(표현) 자체를 자동 학습",
      "3대 신경망 분자 읽기: CNN(SMILES 토큰 국소 필터·풀링, c 1 c=3토큰·2원자) · RNN(토큰 순차·은닉상태 hₜ) · GNN(그래프 메시지 패싱)",
      "6대 GNN 구별: GCN(연결 수 정규화) · GAT(이웃 어텐션) · MPNN(결합 특징) · Weave(원자·원자쌍) · NF(반경별 지문) · AttentiveFP(원자·분자 어텐션)",
      "불균형 PR & 건선 검증: 정밀도 TP/(TP+FP), 항균 AUPRC(분자특징+GNN 0.364 > RF 0.314 > GNN 0.274) / 건선 RORγt(+VP16 대조): 세포(Cop 2.65 μM)·동물(Cop)·직접결합=SPR(Kd 60/108 μM)·포즈/안정성=도킹·MD"
    ]
  }
];

// 🖼️ 공식 8~13주차 PDF에서 추출한 슬라이드 40장 (오프바이원 검증 완료)
window.BD_NODE_FIGS = {
  "w08-1": [
    { file: "img/w08_p07.webp", cap: "8주차 7p · 생명의 정보와 중심원리 (DNA→RNA→단백질)" },
    { file: "img/w08_p14.webp", cap: "8주차 14p · 3차원 분자구조 → 1D 문자 서열 데이터" }
  ],
  "w08-2": [
    { file: "img/w08_p17.webp", cap: "8주차 17p · 시스템 생물학과 오믹스(Omics) 7종" },
    { file: "img/w08_p20.webp", cap: "8주차 20p · NCBI GEO 공개 유전자 발현 라이브러리" }
  ],
  "w09-1": [
    { file: "img/w09_p05.webp", cap: "9주차 5p · 생물정보학 vs 화학정보학 비교" },
    { file: "img/w09_p09.webp", cap: "9주차 9p · 1D(SMILES)·2D·3D 분자 표현 비교" },
    { file: "img/w09_p15.webp", cap: "9주차 15p · SMILES 고리(Rings) 숫자 절단 표기 ★" },
    { file: "img/w09_p17.webp", cap: "9주차 17p · Morgan 알고리즘으로 표기 정하기 (강의 아스피린 예시)" },
    { file: "img/w09_p19.webp", cap: "9주차 19p · InChI vs InChIKey (27자 검색용)" }
  ],
  "w09-2": [
    { file: "img/w09_p25.webp", cap: "9주차 25p · 대표 기술자 logP vs logD (pH 7.4)" },
    { file: "img/w09_p28.webp", cap: "9주차 28p · Lipinski's Rule of 5 (RO5) ★" },
    { file: "img/w09_p30.webp", cap: "9주차 30p · QED (0~1 정량 약물성 지표)" }
  ],
  "w09-3": [
    { file: "img/w09_p32.webp", cap: "9주차 32p · PubChem vs ChEMBL 역할 비교 ★" },
    { file: "img/w10_p21.webp", cap: "10주차 21p · RCSB PDB (단백질 3D 구조 DB)" },
    { file: "img/w10_p26.webp", cap: "10주차 26p · Virtual Docking 검증 (AURKA · MLN8054)" }
  ],
  "w11-1": [
    { file: "img/w11_p09.webp", cap: "11주차 9p · 실험 스크리닝(HTS) vs 가상 스크리닝(VS)" }
  ],
  "w11-2": [
    { file: "img/w11_p10.webp", cap: "11주차 10p · 리간드 기반(LBVS) vs 구조 기반(SBVS) ★" },
    { file: "img/w11_p13.webp", cap: "11주차 13p · Fingerprint · Tanimoto와 Dice 유사도" },
    { file: "img/w11_p14.webp", cap: "11주차 14p · QSAR 개념과 리간드 기반 스크리닝" }
  ],
  "w11-3": [
    { file: "img/w11_p19.webp", cap: "11주차 19p · 도킹(정적 사진) vs MD(동적 동영상) ★" },
    { file: "img/w11_p25.webp", cap: "11주차 25p · 재도킹(Redocking) vs 교차도킹(Cross-docking)" },
    { file: "img/w11_p28.webp", cap: "11주차 28p · 도킹 점수와 실제 실험 결과의 불일치" },
    { file: "img/w11_p31.webp", cap: "11주차 31p · 계산으로 후보를 좁히고 실험으로 검증" }
  ],
  "w12-1": [
    { file: "img/w12_p04.webp", cap: "12주차 4p · AI ⊃ 머신러닝 ⊃ 딥러닝 범위와 계층" },
    { file: "img/w12_p06.webp", cap: "12주차 6p · 4대 학습 방식(지도·비지도·자기지도·강화) ★" },
    { file: "img/w12_p12.webp", cap: "12주차 12p · 경사하강법(Gradient Descent)과 학습률" }
  ],
  "w12-2": [
    { file: "img/w12_p13.webp", cap: "12주차 13p · 분자 입력(x)과 활성 라벨(y · pIC50) ★" },
    { file: "img/w12_p14.webp", cap: "12주차 14p · 다중 DB 데이터 품질과 중복 제거·독립성 ★" },
    { file: "img/w12_p16.webp", cap: "12주차 16p · 무작위·모핵(Scaffold)·시간 분할 비교 ★" }
  ],
  "w12-3": [
    { file: "img/w12_p18.webp", cap: "12주차 18p · 의사결정나무 & 랜덤포레스트(RF)" },
    { file: "img/w12_p21.webp", cap: "12주차 21p · SVM 커널 · C(벌점) · γ(국소성) ★" },
    { file: "img/w12_p26.webp", cap: "12주차 26p · 과소적합 · 과적합과 일반화" }
  ],
  "w13-1": [
    { file: "img/w13_p03.webp", cap: "13주차 3p · 아스피린 한 분자의 다양한 표현 비교" },
    { file: "img/w13_p05.webp", cap: "13주차 5p · RF·SVM vs 딥러닝 특징 학습 차이 ★" },
    { file: "img/w13_p07.webp", cap: "13주차 7p · CNN · SMILES를 훑는 국소 필터와 풀링" },
    { file: "img/w13_p09.webp", cap: "13주차 9p · RNN · 한 단계의 기억(은닉상태 ht)" },
    { file: "img/w13_p11.webp", cap: "13주차 11p · GNN · 이웃 메시지 패싱에서 분자 전체로 ★" },
    { file: "img/w13_p13.webp", cap: "13주차 13p · 대표 GNN 모델: GCN vs GAT" },
    { file: "img/w13_p14.webp", cap: "13주차 14p · 대표 GNN 모델: MPNN vs Weave" },
    { file: "img/w13_p22.webp", cap: "13주차 22p · 불균형 데이터 ROC vs PR Curve (건선 RORγt)" }
  ]
};

// 단원에서 먼저 볼 공식 슬라이드와 그림을 읽을 포인트.
window.BD_KEY_SLIDES = {
  "w08-1": [
    ["w08_p17", "왼쪽 도식에서 DNA·RNA·단백질이 어느 오믹스와 연결되는지 확인하세요."],
    ["w10_p21", "오른쪽의 보유 데이터와 조회 예시에서 PDB가 제공하는 3차원 구조 자료를 확인하세요."]
  ],
  "w08-2": [
    ["w08_p17", "오른쪽 정의에서 전사체·단백체·대사체가 각각 무엇을 측정하는지 비교하세요."],
    ["w08_p20", "왼쪽 표의 GSE(연구 묶음)·GSM(샘플)·GPL(플랫폼)을 구분하세요."]
  ],
  "w09-1": [
    ["w09_p17", "아스피린 도식에서 모든 원자의 초기값과 이웃 합산, 고유값 개수가 멈추는 지점을 따라가세요. 24-42의 시험 예시는 살리실산입니다."],
    ["w09_p15", "고리의 끊은 결합 양쪽에 같은 번호가 붙는지, 벤젠의 두 표기에서 대소문자가 어떻게 달라지는지 보세요."]
  ],
  "w09-2": [
    ["w09_p28", "표 가운데의 네 위반 기준에서 모두 초과(>) 기호를 쓰는지 확인하세요. 경계값은 통과입니다."],
    ["w09_p25", "오른쪽 logD 설명에서 pH가 붙는 이유를 왼쪽 중성형 logP 값과 비교하세요."]
  ],
  "w09-3": [
    ["w09_p32", "표의 데이터 유형과 목적을 비교하세요. PubChem에서는 화합물·시험을, ChEMBL에서는 큐레이션된 표적·활성을 찾습니다."],
    ["w10_p26", "오른쪽에서 공결정 리간드를 같은 포켓에 다시 배치하는 재도킹과 그 검증 범위를 확인하세요."]
  ],
  "w11-1": [
    ["w11_p09", "비교표의 입력·결과물·검증 단계 행을 보세요. 실험으로 얻은 활성과 계산으로 매긴 후보 순위를 구분합니다."]
  ],
  "w11-2": [
    ["w11_p13", "왼쪽 비트열에서 공통 1을 세고, 오른쪽의 Tanimoto와 Dice 식에서 분모 차이를 확인하세요."],
    ["w11_p10", "왼쪽·오른쪽 표의 출발 정보를 비교하세요. LBVS는 알려진 리간드, SBVS는 표적의 구조를 이용합니다."]
  ],
  "w11-3": [
    ["w11_p25", "아래 재도킹·교차도킹 표와 그래프 아래 TopN 조건을 확인하세요. RMSD는 포즈를 비교하는 값입니다."],
    ["w11_p19", "두 줄의 입력·계산·결과를 비교하세요. 도킹의 결합 포즈와 MD의 시간에 따른 움직임을 구분합니다."]
  ],
  "w12-1": [
    ["w12_p06", "네 열의 데이터 형태를 비교해서 정답 라벨, 데이터 자체의 신호, 보상을 구분하세요."],
    ["w12_p12", "곡면의 화살표가 손실이 줄어드는 방향을 가리키는지, 학습률이 이동량에 어떤 영향을 주는지 보세요."]
  ],
  "w12-2": [
    ["w12_p13", "오른쪽 활성값 표 아래에서 IC₅₀를 몰 농도로 바꾼 뒤 pIC₅₀를 계산하는 식을 확인하세요."],
    ["w12_p16", "왼쪽 세 분할 그림에서 무엇이 학습·시험 사이에 겹치거나 갈리는지 보세요."]
  ],
  "w12-3": [
    ["w12_p21", "직선 경계와 RBF 곡선 경계를 비교한 뒤, 아래 설명에서 C와 γ의 역할을 구분하세요."],
    ["w12_p18", "나무 하나의 분기와 여러 나무의 결과를 모으는 랜덤포레스트의 차이를 보세요."]
  ],
  "w13-1": [
    ["w13_p11", "아래 세 단계에서 이웃 원자 정보를 모으는 단계와 분자 전체 표현을 만드는 단계를 구분하세요."],
    ["w13_p22", "두 그래프의 가로·세로 축을 먼저 비교하세요. 건선 사례의 ROC와 PR 그래프입니다."]
  ]
};

// 아래 연결은 문제의 해설에 해당 그림이 직접 뒷받침하는 내용을 담았을 때만 넣는다.
window.BD_QUESTION_SLIDES = {
  "24-1": ["w11_p09"], "24-2": ["w08_p17"], "24-4": ["w08_p17"],
  "24-11": ["w08_p17"], "24-15": ["w09_p05"], "24-16": ["w10_p21"],
  "24-17": ["w11_p10", "w11_p14"], "24-20": ["w11_p14"], "24-22": ["w11_p19"],
  "24-23": ["w09_p09"], "24-24": ["w09_p17"], "24-25": ["w09_p19"],
  "24-26": ["w09_p15"], "24-27": ["w11_p10", "w11_p19"], "24-28": ["w09_p17"],
  "24-33": ["w09_p15"], "24-38": ["w12_p21"],
  "24-41": ["w11_p13"], "24-42": ["w09_p17"],
  "신규-9-1": ["w09_p25"], "신규-9-2": ["w09_p28"], "신규-9-3": ["w09_p30"],
  "신규-9-4": ["w09_p32"], "신규-9-5": ["w09_p32"],
  "신규-10-1": ["w10_p26"], "신규-10-2": ["w10_p26", "w09_p28"],
  "신규-11-1": ["w11_p10", "w11_p13"], "신규-11-2": ["w11_p19"],
  "신규-11-3": ["w11_p25"], "신규-11-4": ["w11_p28", "w11_p31"], "신규-11-5": ["w11_p28"],
  "신규-12-1": ["w12_p06"], "신규-12-2": ["w12_p12"], "신규-12-3": ["w12_p13", "w12_p14"],
  "신규-12-4": ["w12_p16"], "신규-12-5": ["w12_p18"], "신규-12-6": ["w12_p21"],
  "신규-13-1": ["w13_p05"], "신규-13-2": ["w13_p07", "w13_p09", "w13_p11"],
  "신규-13-3": ["w13_p13", "w13_p14"], "신규-13-4": ["w13_p22"], "신규-13-5": ["w13_p13", "w13_p14"],
  "예상-서1": ["w09_p19", "w09_p17"], "예상-서2": ["w09_p28", "w09_p30"],
  "예상-서3": ["w09_p32", "w12_p14"], "예상-서4": ["w11_p19", "w11_p31"],
  "예상-서5": ["w12_p06"], "예상-서6": ["w12_p13", "w12_p14", "w12_p16"],
  "예상-서7": ["w12_p18", "w12_p21"], "예상-서8": ["w13_p05", "w13_p11"],
  "예상-서9": ["w13_p22"]
};

// ⚡ 드릴 1: 개념 · 모델 · DB 빠른 짝짓기 (20문항)
window.BD_MATCH_DRILL = [
  { id: "bm-1", w: "8", item: "단백질 3차원 실험 결정구조를 제공하는 대표 공공 데이터베이스", options: ["RCSB PDB", "NCBI GEO", "PubChem", "ChEMBL"], ans: 0, tip: "PDB = 단백질 3D 구조 / GEO = 유전자 발현(Microarray·RNA-seq) / PubChem·ChEMBL = 화합물·활성" },
  { id: "bm-2", w: "8", item: "아미노산 1D 서열로부터 단백질 3차원 구조를 예측하는 AI 모델", options: ["AlphaFold", "AutoDock Vina", "Morgan algorithm", "K-means"], ans: 0, tip: "AlphaFold = 3D 구조 예측(단, 리간드 결합 시 동적 포켓 변화 미반영 한계)" },
  { id: "bm-3", w: "9", item: "27자 고정 길이 해시로 DB 검색·저장에 최적화되었으나 사람이 읽을 수 없는 식별자", options: ["SMILES", "InChI", "InChIKey", "Morgan Fingerprint"], ans: 2, tip: "InChI는 길고 콤마가 있어 CSV 오류 발생 → 27자 해시 InChIKey가 검색·저장 최적(24-25 기출)" },
  { id: "bm-4", w: "9", item: "생리적 pH 7.4에서 이온화 상태까지 반영한 분배계수 지표", options: ["logP", "logD", "QED", "TPSA"], ans: 1, tip: "logP는 중성 분자 기준, logD는 특정 pH(7.4)에서 이온화까지 반영" },
  { id: "bm-5", w: "9", item: "전문가 큐레이션(Curation)이 강점이며 AI 학습용 표적-활성 데이터 추출에 최적인 유럽 DB", options: ["PubChem", "ChEMBL", "RCSB PDB", "NCBI GEO"], ans: 1, tip: "10-27 강의: \"ChEMBL의 큐레이션은 되게 중요한 단어\" (PubChem=미국 NCBI, SID/CID/AID)" },
  { id: "bm-6", w: "9", item: "Lipinski RO5의 이분법 한계를 보완해 0~1 단일 연속 점수로 약물성을 정량화한 지표", options: ["QED", "pIC50", "RMSD", "Tanimoto"], ans: 0, tip: "QED = Quantitative Estimate of Drug-likeness (TPSA·회전가능결합·방향족고리 추가 반영)" },
  { id: "bm-7", w: "11", item: "표적 단백질 3D 구조 없이, 알려진 활성 리간드의 2D 지문·QSAR로 후보를 찾는 방법", options: ["LBVS (리간드 기반)", "SBVS (구조 기반)"], ans: 0, tip: "LBVS = 표적 구조 불필요·2D 주류 / SBVS = 표적 3D 구조 필수(도킹·MD)" },
  { id: "bm-8", w: "11", item: "수용체를 고정해 결합 포즈를 빠르게 계산하는 '정적 사진' vs 물·힘장 속 '동적 동영상'", options: ["도킹 = 사진 / MD = 동영상", "도킹 = 동영상 / MD = 사진"], ans: 0, tip: "비용이 낮은 도킹으로 먼저 후보를 좁힌 뒤, 고비용 MD 시뮬레이션으로 정밀 검증" },
  { id: "bm-9", w: "11", item: "분자 도킹에서 결합에너지 계산에 가장 중요하게 작용하는 상호작용", options: ["수소결합 (Hydrogen bond)", "공유결합", "금속결합", "핵력"], ans: 0, tip: "11-10 강의: \"도킹에서 가장 계산에 많이 작용하는 건 수소결합\" (+ 이온결합/염다리, 소수성, 반데르발스)" },
  { id: "bm-10", w: "11", item: "도킹 포즈 정확도(RMSD) 및 단백질 결정구조 고해상도의 핵심 기준 수치", options: ["2 Å 이하", "10 Å 이하", "20 Å 이하", "0.01 Å 이하"], ans: 0, tip: "11-10 강의: \"2 Å이 하이퀄리티 정보를 얻는 중요한 포인트\" (RMSD ≤ 2 Å, 해상도 < 2 Å)" },
  { id: "bm-11", w: "11", item: "원래 결정구조에 붙어 있던 리간드를 다시 끼워 도킹 정확도를 검증하는 기법", options: ["Redocking (재도킹)", "Cross-docking (교차도킹)", "Blind docking", "Target fishing"], ans: 0, tip: "Redocking = 원래 리간드 재도킹 검증 / Cross-docking = 다른 결정구조에 타 리간드 도킹" },
  { id: "bm-12", w: "11", item: "생리활성 화합물이 주어졌을 때 결합할 가능성이 있는 표적 단백질을 역으로 예측하는 기법", options: ["Target fishing", "Molecular docking", "Phenotype screening", "Scaffold split"], ans: 0, tip: "2024 기말 서술형 1번 출제! 활성 분자 → 결합 표적 역예측 = Target fishing" },
  { id: "bm-13", w: "12", item: "정답 라벨 없이 데이터 자체의 유사성으로 군집(K-means)과 패턴을 찾는 학습 방식", options: ["지도학습", "비지도학습", "자기지도학습", "강화학습"], ans: 1, tip: "지도=라벨 예측 / 비지도=라벨 X·K-means / 자기지도=빈칸 복원(LLM) / 강화=행동·보상(Reward)" },
  { id: "bm-14", w: "12", item: "에이전트가 환경과 상호작용하며 누적 보상(Reward)을 최대화하는 정책을 배우는 학습", options: ["지도학습", "비지도학습", "자기지도학습", "강화학습"], ans: 3, tip: "11-24 강의: \"강화학습에서 보상을 받는다는 말이 매우 중요\" — 신규 분자 생성에 활용" },
  { id: "bm-15", w: "12", item: "효소 기질 농도([S])와 시험 조건에 따라 값이 달라질 수 있어 주의해야 하는 활성 지표", options: ["IC50", "Ki / Kd"], ans: 0, tip: "IC50는 기질 농도 [S]와 Assay 조건에 의존 → 서로 다른 조건의 IC50를 무작정 섞으면 안 됨" },
  { id: "bm-16", w: "12", item: "학습 데이터에 없던 완전히 새로운 화학 골격(모핵)에 대한 모델 일반화 능력을 검증하는 분할법", options: ["Random split", "Scaffold split (모핵 분할)", "Stratified split", "Time split"], ans: 1, tip: "Scaffold split은 화학 골격이 겹치지 않게 나누어 실전 신약개발 일반화 평가에 가장 엄격" },
  { id: "bm-17", w: "12", item: "RBF 커널 SVM에서 γ(감마) 값을 지나치게 크게 설정했을 때 발생하는 주된 위험", options: ["과적합 및 위음성(False Negative) 증가", "과소적합 및 마진 무한 확대"], ans: 0, tip: "11-24 강의: γ↑ → 경계가 학습 점에만 좁게 감겨 새로운 활성 물질을 놓치는 과적합·위음성 증가" },
  { id: "bm-18", w: "13", item: "SMILES 문자열 위를 국소 필터(수용영역)로 훑고 풀링으로 작용기 패턴을 추출하는 신경망", options: ["CNN", "RNN", "GNN", "Random Forest"], ans: 0, tip: "CNN = 국소 필터·풀링 / RNN = 순차 입력·은닉상태(ht) / GNN = 그래프·메시지 패싱" },
  { id: "bm-19", w: "13", item: "원자(노드)가 결합된 이웃으로부터 정보를 받아 상태를 갱신(메시지 패싱)하는 신경망", options: ["CNN", "RNN", "GNN", "SVM"], ans: 2, tip: "GNN 대표 모델 6종: GCN, GAT(어텐션), MPNN, Weave, NF, AttentiveFP" },
  { id: "bm-20", w: "13", item: "활성 비율이 1.3%처럼 극도로 불균형한 신약 데이터에서 ROC curve와 함께 반드시 봐야 할 평가지표", options: ["PR Curve (Precision-Recall)", "학습 오차(Training Loss)", "분자량(MW)", "R²"], ans: 0, tip: "13주차 22p: 불균형 데이터에서는 위양성에 민감한 PR curve가 실전 선별력을 더 잘 보여줌" }
];

// 🧮 드릴 2: Tanimoto/Dice · Lipinski RO5 · pIC50 계산기
window.BD_CALC_TANIMOTO = [
  { id: "tan-1", title: "2024 기말 서술형 41번 ★", aStr: "1010110", bStr: "1101011", a: 4, b: 5, c: 2, tan: "2/7", dice: "4/9", note: "A=4, B=5, 공통 C=2 → Tanimoto = 2/(4+5−2) = 2/7 (0.286), Dice = 4/(4+5) = 4/9 (0.444)" },
  { id: "tan-2", title: "연습 2 (유사도 높음)", aStr: "1110100", bStr: "1110110", a: 4, b: 5, c: 4, tan: "4/5", dice: "8/9", note: "A=4, B=5, 공통 C=4 → Tanimoto = 4/(4+5−4) = 4/5 (0.80), Dice = 8/9 (0.889)" },
  { id: "tan-3", title: "연습 3 (중간 유사도)", aStr: "11010010", bStr: "10011011", a: 4, b: 5, c: 3, tan: "1/2", dice: "2/3", note: "A=4, B=5, 공통 C=3 → Tanimoto = 3/(4+5−3) = 3/6 = 1/2, Dice = 6/9 = 2/3" }
];
window.BD_CALC_RO5 = [
  { id: "ro5-1", name: "아스피린 (Aspirin)", mw: 180, logp: 1.2, hbd: 1, hba: 4, viol: 0, note: "MW≤500, logP≤5, HBD≤5, HBA≤10 모두 충족 → 위반 0개 (경구 흡수 양호)" },
  { id: "ro5-2", name: "화합물 X", mw: 560, logp: 5.8, hbd: 2, hba: 7, viol: 2, note: "MW(560>500) + logP(5.8>5) 2개 위반 → 경구 흡수 불량 우려!" },
  { id: "ro5-3", name: "화합물 Y", mw: 490, logp: 2.1, hbd: 6, hba: 12, viol: 2, note: "HBD(6>5) + HBA(12>10) 2개 위반 → 막 투과성 저하 우려!" },
  { id: "ro5-4", name: "Alisertib (10주차 실습값)", mw: 518.9, logp: 5.0, hbd: 2, hba: 9, viol: 1, note: "logP=5.0은 경계값이라 통과(≤5)! MW(518.9>500) 1개만 위반 → 경구 가능 범위!" }
];
window.BD_CALC_PIC50 = [
  { id: "pic-1", label: "IC₅₀ = 1 μM (10⁻⁶ M)", ans: 6, note: "pIC₅₀ = −log₁₀(10⁻⁶) = 6 (값이 클수록 효능이 강함!)" },
  { id: "pic-2", label: "IC₅₀ = 100 nM (10⁻⁷ M)", ans: 7, note: "100 nM = 0.1 μM = 10⁻⁷ M → pIC₅₀ = 7" },
  { id: "pic-3", label: "IC₅₀ = 10 nM (10⁻⁸ M)", ans: 8, note: "10 nM = 10⁻⁸ M → pIC₅₀ = 8 (1 μM 대비 100배 강력)" },
  { id: "pic-4", label: "IC₅₀ > 10 μM (10⁻⁵ M) 경계값", ans: 5, note: "주의! IC₅₀ > 10⁻⁵ M → 음수 로그이므로 부등호가 뒤집혀 pIC₅₀ < 5 (12주차 13p)" }
];

// 🧬 드릴 3: SMILES 규칙 & Morgan/파이프라인 탭 순서 배열 (4종)
window.BD_ORDER_DRILLS = [
  {
    id: "ord-1", w: "9", title: "Morgan Algorithm으로 Canonical SMILES 도출 4단계 (24-42 서술 12점 ★)",
    hint: "모두 1 부여(n=1) → 이웃 수(n=2)부터 반복 합산 → 중단 조건 → 탄소 시작",
    items: [
      "n=1: 모든 비수소 원자에 초기값 1 부여",
      "n=2부터 각 원자 값을 인접 이웃 원자들의 이전 값 합으로 반복 갱신",
      "서로 다른 고유값 개수(#values)가 더 이상 늘지 않으면 중단",
      "수업 약속대로 탄소를 시작점으로 유일한 Canonical SMILES 작성"
    ]
  },
  {
    id: "ord-2", w: "11", title: "가상 스크리닝(VS) 계산 비용 낮은 순 → 높은 순 파이프라인",
    hint: "가장 빠른 규칙 필터에서 시작해 가장 비싼 동역학 시뮬레이션으로",
    items: [
      "Lipinski RO5 / QED 물성 필터링 (가장 빠름)",
      "2D Fingerprint 유사도 검색 (Tanimoto · LBVS)",
      "분자 도킹 (Molecular Docking · 정적 포즈)",
      "분자동역학 (MD Simulation · 물/힘장 · 최고 비용)"
    ]
  },
  {
    id: "ord-3", w: "12", title: "신약개발 지도학습 AI 모델링 5단계 워크플로우 (12주차)",
    hint: "데이터 정제(중복·단위) → 분할 → 학습 → 독립 평가 → 실험 검증",
    items: [
      "다중 DB 수집 · 단위(pIC50) 통일 · 중복 제거",
      "Train / Validation / Test 분할 (Scaffold·Time 등)",
      "모델 학습(경사하강법) 및 검증셋 하이퍼파라미터 튜닝",
      "미사용 Test셋 독립 평가 (ROC-AUC · PR Curve · RMSE)",
      "최종 선별 후보의 Wet-lab 실험 검증"
    ]
  },
  {
    id: "ord-4", w: "13", title: "건선(Th17/RORγt) 딥러닝 신약 후보 다중 검증 파이프라인 (13주차)",
    hint: "표적·VP16 대조 모델로 27만 개 선별 → 세포 → Cop 동물 효능 → SPR(직접결합)·도킹/MD(포즈)",
    items: [
      "RORγt 표적 모델 + VP16 대조 모델(비특이 배제)로 27만 개 천연물 점수 예측 → 상위 1,000개 → Protoberberine 6개 선별",
      "세포실험 (Th17 분화 억제 · Cop 2.65 μM · Ber 2.57 μM)",
      "동물모델(건선 마우스, Cop) 생체 내 효능 확인",
      "SPR(직접 결합 Kd 60/108 μM) 및 도킹·MD(포즈·안정성) 교차 확인"
    ]
  }
];

// 🧩 드릴 4: 묶음 비교 암기표 8종 (🙈 가리고 떠올리기)
window.BD_COMPARE_GROUPS = [
  {
    id: "cmp-1", w: "9", title: "생물정보학 vs 화학정보학",
    headers: ["구분", "생물정보학 (Bioinformatics)", "화학정보학 (Cheminformatics)"],
    rows: [
      ["주요 대상", "DNA·RNA·단백질 (고분자 서열)", "저분자 화합물 (구조·물성·활성)"],
      ["표현 방식", "FASTA 서열 (4문자/20문자)", "SMILES · InChIKey · 2D 그래프 · 지문"],
      ["유사도 비교", "서열 정렬 (BLAST 등)", "Fingerprint + Tanimoto 계수"],
      ["대표 DB", "NCBI GEO · RCSB PDB", "PubChem · ChEMBL"]
    ]
  },
  {
    id: "cmp-2", w: "9", title: "SMILES vs Canonical SMILES vs InChI vs InChIKey",
    headers: ["식별자", "특징 · 장점", "한계 · 주의점"],
    rows: [
      ["SMILES", "1D 문자열, 직관적·사람 판독 가능", "시작점에 따라 여러 표기, 입체구조 미표현"],
      ["Canonical SMILES", "Morgan algorithm으로 1화합물 1유일 표기", "방향족 소문자 `c`에 `=` 혼용 금지!"],
      ["InChI", "입체·동위원소까지 표준 표현", "길고 콤마(,)가 있어 CSV·검색 불편"],
      ["InChIKey", "27자 고정 해시, DB 검색·저장·중복제거 최적", "해시값이라 사람이 구조 해독 불가"]
    ]
  },
  {
    id: "cmp-3", w: "9", title: "PubChem vs ChEMBL (화학 양대 DB)",
    headers: ["구분", "PubChem (미국 NCBI)", "ChEMBL (유럽 EMBL)"],
    rows: [
      ["강점", "방대한 규모(3억+ 물질), 무료 접근", "전문가 큐레이션(Curation), 표적-활성 연계"],
      ["핵심 ID", "SID(제출) · CID(화합물) · AID(시험)", "CHEMBL ID (표적·화합물·Assay 연결)"],
      ["활용 주의", "BioAssay 단위(μM vs nM) 실수 금지", "Assay 조건(효소 vs 세포) 구분 필수"]
    ]
  },
  {
    id: "cmp-4", w: "11", title: "LBVS vs SBVS & 분자 도킹 vs MD 시뮬레이션",
    headers: ["구분", "LBVS · 도킹(SBVS)", "MD(SBVS)"],
    rows: [
      ["LBVS vs SBVS", "LBVS: 표적 3D 불필요, 2D 지문·Tanimoto·QSAR / SBVS: 표적 3D(PDB) 필수", "SBVS 안에서 도킹(빠름)·MD(정밀) 순차 적용"],
      ["도킹 vs MD", "도킹: 정적 사진, 빠름, 수용체 고정 한계", "MD: 동적 동영상, 물·힘장 반영, 고비용"],
      ["핵심 지표", "도킹: 수소결합 최우선, RMSD < 2 Å (TopN 기준)", "MD: 자유에너지·실험 순위 일치(Kendall's τ)"]
    ]
  },
  {
    id: "cmp-5", w: "12", title: "머신러닝 4대 학습 방식 비교",
    headers: ["학습 방식", "정답 라벨", "핵심 원리 & 신약개발 예시"],
    rows: [
      ["지도학습 (Supervised)", "있음 (y)", "입력→라벨 예측 규칙 학습 (pIC50 회귀, 독성 분류)"],
      ["비지도학습 (Unsupervised)", "없음", "유사성 기반 군집·패턴 탐색 (K-means 군집화)"],
      ["자기지도학습 (Self-sup)", "자체 생성", "일부 가리고 빈칸 복원 학습 (LLM, SMILES·단백질 언어모델)"],
      ["강화학습 (Reinforcement)", "보상(Reward)", "환경 상호작용·누적 보상 최대화 (목표 물성 신규 분자 생성)"]
    ]
  },
  {
    id: "cmp-6", w: "12", title: "데이터 분할 4종 비교 (Train / Val / Test)",
    headers: ["분할 방식", "분할 기준", "신약개발에서의 의미"],
    rows: [
      ["Random Split", "단순 무작위 분할", "유사 분자가 Train/Test에 섞여 성능 과대평가 가능"],
      ["Stratified Split", "클래스 비율 유지 분할", "불균형 데이터에서 활성/비활성 비율 보존"],
      ["Scaffold Split (모핵)", "화합물 핵심 골격 분리", "완전히 새 골격에 대한 실전 일반화 검증 (엄격)"],
      ["Time Split (시간)", "발표·등록 시점 분리", "과거 데이터로 미래 신규 약물 예측 현실 반영"]
    ]
  },
  {
    id: "cmp-7", w: "12", title: "Random Forest vs SVM (전통 머신러닝)",
    headers: ["구분", "Random Forest (RF)", "Support Vector Machine (SVM)"],
    rows: [
      ["핵심 원리", "복원추출 + 무작위 특징 → 다수 Decision Tree 보팅", "서포트 벡터 기반 분류 경계 마진(W) 최대화"],
      ["비선형·조절", "트리 개수·깊이로 과적합 제어", "RBF 커널 + C(오분류 벌점) · γ(국소성↑→과적합/위음성)"],
      ["특징 입력", "사람이 미리 계산한 지문(ECFP)·기술자", "사람이 미리 계산한 지문(ECFP)·기술자"]
    ]
  },
  {
    id: "cmp-8", w: "13", title: "딥러닝 3대 구조(CNN·RNN·GNN) & 6대 GNN 모델",
    headers: ["모델", "분자를 읽는 방식", "핵심 키워드"],
    rows: [
      ["CNN", "SMILES 문자열 위를 국소 필터로 훑음", "수용 영역 · 특징 지도 · 풀링(Pooling)"],
      ["RNN", "SMILES 기호를 한 글자씩 순차 입력", "은닉 상태(ht) · 고리 표지 맥락 기억"],
      ["GNN", "원자(노드)·결합(엣지) 그래프 직접 입력", "이웃 메시지 패싱 · 다층 이웃 확장"],
      ["6대 GNN 모델", "GCN · GAT · MPNN · Weave · NF · AttentiveFP", "GAT/AttentiveFP=어텐션, MPNN=메시지 패싱"]
    ]
  }
];
