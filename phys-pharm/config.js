// 약품물리화학2 학습앱 설정 (가이드 v1.1 + 학습툴-개발가이드 2026-12-13)
window.STUDY_CONFIG = {
  subject: "약품물리화학2",
  slug: "phys-pharm",
  app: "약품물리화학2 기말 학습앱 (16·17·20·21·22·23장)",
  storageKey: "phys_pharm2_v1_state",
  examDate: "2026-12-16T10:30:00+09:00",
  finalNightAt: "2026-12-15T18:00:00+09:00",
  syncUrl: "http://127.0.0.1:8765/api/study-sync/v2",
  versionUrl: "./version.json",
  // 진도를 막지 않는 복습 간격 (초 단위, 시험일 남은 시간에 맞춰 자동 캡핑)
  // 10분 → 1시간 → 4시간 → 12시간 → 1일 → 2일 → 3일
  srsIntervalsSec: [600, 3600, 14400, 43200, 86400, 172800, 259200],
  // 오답 시 같은 세션 내에서는 4문제 뒤 1회 재출제, 시간 기준 다음 복습은 10분 뒤
  wrongRetrySec: 600,
  // 한 번 복습 세션 권장 상한 (예산제: 밀린 총 개수로 압박하지 않음)
  reviewSessionCap: 10,
  // 큰 틀 파이프라인 (소재 → 분산·입자 크기 → 완제 처방·제조)
  mapStages: [
    {
      id: "stage1",
      num: "①",
      title: "원료·소재",
      sub: "무엇을 담고, 어떤 사슬로 감쌀까?",
      color: "#6366f1",
      chapters: [16, 17]
    },
    {
      id: "stage2",
      num: "②",
      title: "분산·입자 크기",
      sub: "큰 입자(>1μm)와 작은 입자(nm)를 어떻게 안정하게 띄울까?",
      color: "#0ea5e9",
      chapters: [20, 21]
    },
    {
      id: "stage3",
      num: "③",
      title: "처방·완제 제조",
      sub: "실제 먹는 약·주사제로 성형하고 품질을 어떻게 검증할까?",
      color: "#f59e0b",
      chapters: [22, 23]
    }
  ],
  chapters: [
    {
      ch: 16,
      stageId: "stage1",
      stageLabel: "① 원료·소재",
      title: "바이오의약품",
      short: "16장 바이오",
      role: "단백질·핵산 구조와 분석·안정화",
      oneLine: "① 원료·소재 단계: 단백질·핵산 의약품의 고차구조를 분석(CD·NMR·SDS-PAGE)하고 변성·흡착을 막는 원리를 다룹니다.",
      color: "#6366f1"
    },
    {
      ch: 17,
      stageId: "stage1",
      stageLabel: "① 원료·소재",
      title: "고분자 과학",
      short: "17장 고분자",
      role: "사슬·열전이(Tg/Tm)·하이드로겔",
      oneLine: "① 원료·소재 단계: 제형(20·21장)과 첨가제·방출조절(22·23장)의 뼈대가 되는 고분자 사슬, Tg/Tm, 겔·PLGA/PEG를 다룹니다.",
      color: "#8b5cf6"
    },
    {
      ch: 20,
      stageId: "stage2",
      stageLabel: "② 분산·입자 크기",
      title: "조분산계 (현탁제·유제·반고체)",
      short: "20장 조분산계",
      role: ">1 μm 현탁·유제·연고 안정화",
      oneLine: "② 분산·입자 크기 단계: 1 μm보다 큰 입자·액적의 침강(Stokes)·응집/해교·유화(HLB)·반고체 안정화를 다룹니다.",
      color: "#0ea5e9"
    },
    {
      ch: 21,
      stageId: "stage2",
      stageLabel: "② 분산·입자 크기",
      title: "콜로이드 분산계와 나노분체학",
      short: "21장 콜로이드",
      role: "1 nm~1 μm 미셀·DLVO·나노 측정",
      oneLine: "② 분산·입자 크기 단계: 20장보다 작은 콜로이드·나노(1 nm~1 μm)의 광산란·브라운운동·DLVO/제타전위·미셀·입도 측정을 다룹니다.",
      color: "#10b981"
    },
    {
      ch: 22,
      stageId: "stage3",
      stageLabel: "③ 처방·완제 제조",
      title: "의약품 첨가제",
      short: "22장 첨가제",
      role: "부형·결합·붕해·활택·코팅·규제",
      oneLine: "③ 처방·완제 제조 단계: 17장 고분자와 여러 첨가제를 조합해 유동성·압축성·붕해·방출 조절·주사제 처방을 설계합니다.",
      color: "#f59e0b"
    },
    {
      ch: 23,
      stageId: "stage3",
      stageLabel: "③ 처방·완제 제조",
      title: "경구용 고형제",
      short: "23장 고형제",
      role: "프리포뮬레이션·타정·BCS·품질시험",
      oneLine: "③ 처방·완제 제조 단계: QbD와 프리포뮬레이션(용해도·다형·압축성)부터 방출 설계·BCS 극복·최종 품질시험(마손도·용출)까지 완성합니다.",
      color: "#ef4444"
    }
  ]
};
