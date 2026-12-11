// 약품물리화학2 학습앱 설정 (가이드 v1.1 표준)
window.STUDY_CONFIG = {
  subject: "약품물리화학2",
  slug: "phys-pharm",
  app: "약품물리화학2 기말 학습앱 (16·17·20·21·22·23장)",
  storageKey: "phys_pharm2_v1_state",
  examDate: "2026-12-16T10:30:00+09:00",
  finalNightAt: "2026-12-15T18:00:00+09:00",
  syncUrl: "http://127.0.0.1:8765/api/study-sync/v2",
  versionUrl: "./version.json",
  // 해생형 초단기 누적 SRS (2026-12-11 보스 확정): 초 단위
  // 1분 → 5분 → 20분 → 1시간 → 4시간 → 12시간 → 1일 → 3일
  srsIntervalsSec: [60, 300, 1200, 3600, 14400, 43200, 86400, 259200],
  wrongRetrySec: 30,
  chapters: [
    { ch: 16, title: "바이오의약품", short: "16장 바이오", color: "#6366f1" },
    { ch: 17, title: "고분자 과학", short: "17장 고분자", color: "#8b5cf6" },
    { ch: 20, title: "조분산계 (현탁제·유제·반고체)", short: "20장 조분산계", color: "#0ea5e9" },
    { ch: 21, title: "콜로이드 분산계와 나노분체학", short: "21장 콜로이드", color: "#10b981" },
    { ch: 22, title: "의약품 첨가제", short: "22장 첨가제", color: "#f59e0b" },
    { ch: 23, title: "경구용 고형제", short: "23장 고형제", color: "#ef4444" }
  ]
};
