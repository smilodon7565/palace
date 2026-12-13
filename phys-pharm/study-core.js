// AI 공용 학습앱 핵심 엔진 (study-core.js v1.1)
// 적용 규격: .agents/rules/study-app-data.md + AI-공용-학습앱-제작가이드.md (v1.1)
(function (global) {
  "use strict";

  function createStudyCore(cfg) {
    var INTERVALS = cfg.srsIntervalsSec || [600, 3600, 14400, 43200, 86400, 172800, 259200];
    var WRONG_SEC = cfg.wrongRetrySec || 600;
    var STORAGE_KEY = cfg.storageKey;
    var SYNC_URL = cfg.syncUrl || "http://127.0.0.1:8765/api/study-sync/v2";

    var syncState = {
      inFlight: false,
      queued: false,
      queuedReplace: false,
      revision: null,
      logCount: 0,
      hasFullSynced: false,
      lastStatus: "idle", // idle | syncing | synced | offline | conflict
      lastError: ""
    };

    function createEmptyState() {
      return {
        completed: {},
        solvedExam: {},
        qSrs: {},
        logs: [],
        meta: {
          lastExportLogCount: 0,
          lastExportAt: null,
          finalNightOverride: false
        }
      };
    }

    function normalizeState(raw) {
      var base = createEmptyState();
      if (!raw || typeof raw !== "object") return base;
      if (raw.completed && typeof raw.completed === "object" && !Array.isArray(raw.completed)) {
        base.completed = Object.assign({}, raw.completed);
      }
      if (raw.solvedExam && typeof raw.solvedExam === "object" && !Array.isArray(raw.solvedExam)) {
        base.solvedExam = Object.assign({}, raw.solvedExam);
      }
      if (raw.qSrs && typeof raw.qSrs === "object" && !Array.isArray(raw.qSrs)) {
        base.qSrs = Object.assign({}, raw.qSrs);
      }
      if (Array.isArray(raw.logs)) {
        base.logs = raw.logs.slice();
      }
      if (raw.meta && typeof raw.meta === "object") {
        base.meta = Object.assign(base.meta, raw.meta);
      }
      return base;
    }

    function loadState() {
      try {
        var s = global.localStorage.getItem(STORAGE_KEY);
        if (!s) return createEmptyState();
        return normalizeState(JSON.parse(s));
      } catch (e) {
        return createEmptyState();
      }
    }

    // 보조 저장소(IndexedDB): 브라우저 기본 저장공간(localStorage)이 가득 차거나 막혀도 풀이 기록이 사라지지 않게 같은 내용을 한 번 더 둔다.
    var idbOk = false, lsOk = true;
    function idbOpen() {
      return new Promise(function (res, rej) {
        try {
          var r = global.indexedDB.open("pp_store", 1);
          r.onupgradeneeded = function () { r.result.createObjectStore("kv"); };
          r.onsuccess = function () { res(r.result); };
          r.onerror = function () { rej(r.error); };
        } catch (e) { rej(e); }
      });
    }
    function idbPut(json, lsFlag) {
      return idbOpen().then(function (db) {
        return new Promise(function (res, rej) {
          var tx = db.transaction("kv", "readwrite");
          tx.objectStore("kv").put({ json: json, lsOk: lsFlag, at: Date.now() }, STORAGE_KEY);
          tx.oncomplete = function () { db.close(); res(); };
          tx.onerror = function () { db.close(); rej(tx.error); };
        });
      }).then(function () { idbOk = true; }, function () { idbOk = false; }).then(updateBanner);
    }
    function idbGet() {
      return idbOpen().then(function (db) {
        return new Promise(function (res, rej) {
          var rq = db.transaction("kv", "readonly").objectStore("kv").get(STORAGE_KEY);
          rq.onsuccess = function () { db.close(); res(rq.result || null); };
          rq.onerror = function () { db.close(); rej(rq.error); };
        });
      }).catch(function () { return null; });
    }
    // 저장공간 부족일 때, 다시 만들 수 있는 캐시(다른 앱의 *cache* 키)만 지우고 한 번 더 시도한다.
    function freeCacheAndRetry(json) {
      try {
        var ls = global.localStorage, freed = false;
        for (var i = ls.length - 1; i >= 0; i--) {
          var k = ls.key(i);
          if (k && /cache/i.test(k) && k.indexOf(STORAGE_KEY) !== 0) { ls.removeItem(k); freed = true; }
        }
        if (!freed) return false;
        ls.setItem(STORAGE_KEY, json);
        return true;
      } catch (e) { return false; }
    }
    // 기본·보조 저장소가 모두 막혔을 때만 화면 아래에 빨간 안내를 띄운다.
    function updateBanner() {
      var d = global.document;
      if (!d || !d.body) return;
      var el = d.getElementById("save-fail-banner");
      if (lsOk || idbOk) { if (el && el.parentNode) el.parentNode.removeChild(el); return; }
      if (el) return;
      el = d.createElement("div");
      el.id = "save-fail-banner";
      el.style.cssText = "position:fixed;left:0;right:0;bottom:0;z-index:99999;background:#b91c1c;color:#fff;padding:8px 12px;font:600 13px/1.4 sans-serif;text-align:center";
      el.textContent = "⚠️ 이 기기에 기록을 저장하지 못하고 있습니다. 새로고침하면 사라지니 내보내기로 백업하세요.";
      d.body.appendChild(el);
    }

    function saveStateLocal(state) {
      var json = JSON.stringify(state), ok = true;
      try {
        global.localStorage.setItem(STORAGE_KEY, json);
      } catch (e) {
        ok = /quota/i.test((e && e.name) || "") ? freeCacheAndRetry(json) : false;
      }
      lsOk = ok;
      idbPut(json, ok);
      updateBanner();
      return ok;
    }

    // 시작할 때 호출: 기본 저장소와 보조 저장소(IndexedDB)를 비교해 더 최신 기록이 있으면 복원한다.
    function restoreFromIdb(cb) {
      idbGet().then(function (rec) {
        var lsRaw = null;
        try { lsRaw = global.localStorage.getItem(STORAGE_KEY); } catch (e) {}
        if (!rec || !rec.json) {
          if (lsRaw) idbPut(lsRaw, true);
          return;
        }
        try {
          var idbSt = normalizeState(JSON.parse(rec.json));
          var lsSt = lsRaw ? normalizeState(JSON.parse(lsRaw)) : null;
          var shouldRestore = rec.lsOk === false || !lsSt ||
            (idbSt.logs.length > lsSt.logs.length) ||
            (Object.keys(idbSt.qSrs).length > Object.keys(lsSt.qSrs).length && idbSt.logs.length >= lsSt.logs.length);
          if (shouldRestore) {
            try { global.localStorage.setItem(STORAGE_KEY, rec.json); } catch (e) {}
            cb(idbSt);
          } else if (lsRaw && lsSt.logs.length > idbSt.logs.length) {
            idbPut(lsRaw, true);
          }
        } catch (e) {}
      });
    }

    function formatIntervalLabel(sec) {
      var s = Math.max(0, Math.round(sec || 0));
      if (s < 60) return s + "초";
      if (s < 3600) return Math.round(s / 60) + "분";
      if (s < 86400) return Math.round(s / 3600) + "시간";
      return Math.round(s / 86400) + "일";
    }

    function buildSummary(state) {
      return {
        completedTopics: Object.keys(state.completed || {}).filter(function (k) { return !!state.completed[k]; }).length,
        solvedExamCount: Object.keys(state.solvedExam || {}).filter(function (k) { return !!state.solvedExam[k]; }).length,
        qSrsCount: Object.keys(state.qSrs || {}).length,
        totalLogs: Array.isArray(state.logs) ? state.logs.length : 0
      };
    }

    // 단일 SRS 업데이트 (시험일 남은 시간에 맞춰 간격 캡핑 + 오답 시 1단계 하향)
    function capIntervalForExam(sec, nowMs) {
      if (!cfg.examDate) return sec;
      var examMs = Date.parse(cfg.examDate);
      if (isNaN(examMs) || examMs <= nowMs) return sec;
      var remainSec = Math.floor((examMs - nowMs) / 1000);
      if (remainSec <= WRONG_SEC) return Math.min(sec, WRONG_SEC);
      var maxAllowed = Math.max(WRONG_SEC, Math.floor(remainSec * 0.6));
      return Math.min(sec, maxAllowed);
    }

    function updateSrs(state, qid, isCorrect, nowMs) {
      var now = typeof nowMs === "number" ? nowMs : Date.now();
      var prev = state.qSrs[qid] || { level: 0, nextReview: 0, wrongCount: 0, lastWrong: null };
      var next;
      if (isCorrect) {
        var newLv = prev.lastSeen ? Math.min((prev.level || 0) + 1, INTERVALS.length - 1) : 0;
        var intervalSec = capIntervalForExam(INTERVALS[newLv], now);
        next = {
          level: newLv,
          nextReview: now + intervalSec * 1000,
          wrongCount: prev.wrongCount || 0,
          lastWrong: prev.lastWrong || null,
          lastSeen: now,
          lastCorrect: true
        };
      } else {
        var downLv = Math.max(0, (prev.level || 0) - 1);
        var retrySec = capIntervalForExam(WRONG_SEC, now);
        next = {
          level: downLv,
          nextReview: now + retrySec * 1000,
          wrongCount: (prev.wrongCount || 0) + 1,
          lastWrong: now,
          lastSeen: now,
          lastCorrect: false
        };
      }
      state.qSrs[qid] = next;
      return next;
    }

    // 복습 우선순위 점수 (높을수록 먼저 출제: 현재 오답 > 누적 오답 많음 > 오래 지난 것 > 낮은 단계)
    function getReviewPriority(qid, state, nowMs) {
      var now = typeof nowMs === "number" ? nowMs : Date.now();
      var rec = state.qSrs && state.qSrs[qid];
      if (!rec) return 0;
      var score = 0;
      if (rec.lastCorrect === false) score += 100000;
      score += Math.min(50, rec.wrongCount || 0) * 1000;
      var overdueMin = Math.max(0, (now - (rec.nextReview || 0)) / 60000);
      score += Math.min(500, overdueMin);
      score += (INTERVALS.length - Math.min(INTERVALS.length, rec.level || 0)) * 20;
      return score;
    }

    // 단일 복습 판정 함수 (모든 탭·배지·큐가 이 함수 1개만 참조)
    function isFinalNight(state, nowMs) {
      if (state && state.meta && state.meta.finalNightOverride) return true;
      if (!cfg.finalNightAt) return false;
      var now = typeof nowMs === "number" ? nowMs : Date.now();
      var target = Date.parse(cfg.finalNightAt);
      return !isNaN(target) && now >= target;
    }

    function isDue(qid, state, nowMs) {
      var now = typeof nowMs === "number" ? nowMs : Date.now();
      if (isFinalNight(state, now)) return true;
      var rec = state.qSrs && state.qSrs[qid];
      if (!rec) return false;
      return (rec.nextReview || 0) <= now;
    }

    function isWrongActive(qid, state) {
      var rec = state.qSrs && state.qSrs[qid];
      return !!(rec && rec.lastCorrect === false);
    }

    // 표준 로그 기록 + SRS 반영
    var lastUndo = null;
    function recordAttempt(state, opts) {
      var now = typeof opts.nowMs === "number" ? opts.nowMs : Date.now();
      var undoInfo = {
        opts: opts,
        prevSrs: state.qSrs[opts.qid] ? JSON.parse(JSON.stringify(state.qSrs[opts.qid])) : null,
        hadSolved: !!state.solvedExam[opts.qid]
      };
      var entry = {
        ts: new Date(now).toISOString(),
        type: opts.type || "exam", // "basic" | "exam" | "term" | "calc" | "deep"
        topicId: opts.topicId || "",
        topicTitle: opts.topicTitle || "",
        quizIdx: typeof opts.quizIdx === "number" ? opts.quizIdx : 0,
        qid: opts.qid,
        selected: opts.selected !== undefined ? opts.selected : (opts.isIdk ? -1 : null),
        isCorrect: !!opts.isCorrect,
        isIdk: !!opts.isIdk
      };
      state.logs.push(entry);
      if (!opts.skipSrs) {
        updateSrs(state, opts.qid, !!opts.isCorrect, now);
      }
      if (opts.type === "exam" && !opts.skipSolvedExam) {
        state.solvedExam[opts.qid] = true;
      }
      undoInfo.entry = entry;
      lastUndo = undoInfo;
      showMarkButton(!opts.isCorrect && !opts.skipSrs);
      saveStateLocal(state);
      scheduleSync(state, false);
      return entry;
    }

    // 방금 푼 답을 완전히 되돌린다(실수 클릭 시 다시 풀기용). 되돌린 옵션을 반환.
    function undoLastAttempt(state) {
      var u = lastUndo;
      if (!u) return null;
      var i = state.logs.lastIndexOf(u.entry);
      if (i < 0) return null;
      state.logs.splice(i, 1);
      if (u.prevSrs) state.qSrs[u.opts.qid] = u.prevSrs; else delete state.qSrs[u.opts.qid];
      if (!u.hadSolved) delete state.solvedExam[u.opts.qid];
      lastUndo = null;
      showMarkButton(false);
      saveStateLocal(state);
      scheduleSync(state, true);
      return u.opts;
    }

    function canUndoLast(qid) {
      return !!(lastUndo && (!qid || lastUndo.opts.qid === qid));
    }

    // 방금 틀린 답(실수·오타 등)을 맞은 것으로 바꿔 기록한다. 로그에는 manualCorrect 표시를 남긴다. 바꾼 옵션을 돌려준다.
    function markLastCorrect(state) {
      var u = lastUndo;
      if (!u || u.opts.isCorrect || u.opts.skipSrs) return null;
      var i = state.logs.lastIndexOf(u.entry);
      if (i < 0) return null;
      state.logs.splice(i, 1);
      if (u.prevSrs) state.qSrs[u.opts.qid] = u.prevSrs; else delete state.qSrs[u.opts.qid];
      if (!u.hadSolved) delete state.solvedExam[u.opts.qid];
      var o = {};
      for (var k in u.opts) o[k] = u.opts[k];
      o.isCorrect = true; o.isIdk = false;
      var entry = recordAttempt(state, o);
      entry.manualCorrect = true;
      saveStateLocal(state);
      showMarkButton(false);
      return o;
    }

    // 화면 아래에 뜨는 "맞았다고 처리" 버튼 (틀린 직후에만, 90초 뒤 자동으로 사라짐)
    var markTimer = null;
    function showMarkButton(show) {
      var d = global.document;
      if (!d || !d.body) return;
      var el = d.getElementById("mark-correct-btn");
      if (markTimer) { clearTimeout(markTimer); markTimer = null; }
      if (!show) { if (el && el.parentNode) el.parentNode.removeChild(el); return; }
      if (!el) {
        el = d.createElement("button");
        el.id = "mark-correct-btn";
        el.type = "button";
        el.textContent = "✓ 방금 문제 맞았다고 처리";
        el.style.cssText = "position:fixed;right:12px;bottom:56px;z-index:99998;background:#0f766e;color:#fff;border:0;border-radius:999px;padding:10px 16px;font:600 13px/1.2 sans-serif;box-shadow:0 2px 8px rgba(0,0,0,.3);cursor:pointer";
        el.onclick = function () { if (typeof global.markLastCorrectUi === "function") global.markLastCorrectUi(); };
        d.body.appendChild(el);
      }
      markTimer = setTimeout(function () { showMarkButton(false); }, 90000);
    }

    // 풀이 리셋 (로그와 단락 완료는 보존)
    function resetStudyProgress(state) {
      state.solvedExam = {};
      state.qSrs = {};
      state.logs.push({
        ts: new Date().toISOString(),
        type: "reset",
        topicId: "system",
        topicTitle: "풀이 리셋",
        quizIdx: 0,
        qid: "system:reset",
        selected: null,
        isCorrect: true,
        isIdk: false
      });
      saveStateLocal(state);
      scheduleSync(state, true);
      return state;
    }

    // 공개판 백업 알림 배지 계산 (마지막 백업/로컬동기화 이후 추가 풀이 수)
    function isLocalEnv() {
      try {
        var proto = global.location && global.location.protocol;
        var host = global.location && global.location.hostname;
        return proto === "file:" || host === "127.0.0.1" || host === "localhost";
      } catch (e) {
        return false;
      }
    }

    function getUnsavedBackupCount(state) {
      var total = Array.isArray(state.logs) ? state.logs.length : 0;
      var last = (state.meta && typeof state.meta.lastExportLogCount === "number") ? state.meta.lastExportLogCount : 0;
      return Math.max(0, total - last);
    }

    // 안전한 백업 검증 (빈 {}, 무관 JSON, 타 앱 storageKey, 필드 타입 오류 거부)
    function parseImportedState(rawInput) {
      var parsed = rawInput;
      if (typeof rawInput === "string") {
        try {
          parsed = JSON.parse(rawInput);
        } catch (e) {
          return { ok: false, error: "JSON 형식이 올바르지 않습니다." };
        }
      }
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return { ok: false, error: "올바른 백업 객체가 아닙니다." };
      }
      // Wrapped format check
      var inner = parsed;
      if (parsed.state !== undefined) {
        if (parsed.storageKey && parsed.storageKey !== STORAGE_KEY) {
          return { ok: false, error: "다른 과목의 백업 파일입니다. (" + parsed.storageKey + ")" };
        }
        if (!parsed.state || typeof parsed.state !== "object" || Array.isArray(parsed.state)) {
          return { ok: false, error: "백업 파일의 state 필드가 손상되었습니다." };
        }
        inner = parsed.state;
      }
      // Reject empty {} or unrelated JSON without any recognized study fields
      var hasRecognized =
        (inner.completed && typeof inner.completed === "object" && !Array.isArray(inner.completed)) ||
        (inner.solvedExam && typeof inner.solvedExam === "object" && !Array.isArray(inner.solvedExam)) ||
        (inner.qSrs && typeof inner.qSrs === "object" && !Array.isArray(inner.qSrs)) ||
        Array.isArray(inner.logs);
      if (!hasRecognized) {
        return { ok: false, error: "학습 기록 필드가 없는 빈 파일 또는 무관한 JSON입니다." };
      }
      if (inner.logs !== undefined && !Array.isArray(inner.logs)) {
        return { ok: false, error: "logs 필드가 배열이 아닙니다." };
      }
      return { ok: true, state: normalizeState(inner) };
    }

    function exportStudyData(state) {
      var nowIso = new Date().toISOString();
      state.meta = state.meta || {};
      state.meta.lastExportLogCount = Array.isArray(state.logs) ? state.logs.length : 0;
      state.meta.lastExportAt = nowIso;
      saveStateLocal(state);

      var payload = {
        app: cfg.app,
        subject: cfg.subject,
        storageKey: STORAGE_KEY,
        exportedAt: nowIso,
        summary: buildSummary(state),
        state: state
      };
      var jsonStr = JSON.stringify(payload, null, 2);
      try {
        var blob = new Blob([jsonStr], { type: "application/json;charset=utf-8" });
        var url = URL.createObjectURL(blob);
        var a = global.document.createElement("a");
        a.href = url;
        a.download = cfg.subject + "_학습데이터_" + nowIso.slice(0, 10) + ".json";
        global.document.body.appendChild(a);
        a.click();
        global.document.body.removeChild(a);
        URL.revokeObjectURL(url);
      } catch (e) {
        // Non-browser test environment
      }
      return payload;
    }

    function importStudyData(rawInput) {
      var res = parseImportedState(rawInput);
      if (!res.ok) return res;
      res.state.meta.lastExportLogCount = res.state.logs.length;
      res.state.meta.lastExportAt = new Date().toISOString();
      saveStateLocal(res.state);
      scheduleSync(res.state, true);
      return res;
    }

    // /api/study-sync/v2 규격 동기화 (직렬화 + 첫 전체전송 + 증분 + 409 복구)
    function makeSyncPayload(state, forceFull, isReplace) {
      var base = {
        subject: cfg.subject,
        app: cfg.app,
        storageKey: STORAGE_KEY,
        summary: buildSummary(state)
      };
      if (forceFull || !syncState.hasFullSynced || isReplace) {
        base.state = state;
        if (isReplace) {
          base.replace = true;
          if (syncState.revision) base.revision = String(syncState.revision);
        }
        return base;
      }
      var stateNoLogs = {
        completed: state.completed,
        solvedExam: state.solvedExam,
        qSrs: state.qSrs,
        meta: state.meta
      };
      base.revision = String(syncState.revision || "");
      base.logOffset = syncState.logCount;
      base.logs = state.logs.slice(syncState.logCount);
      base.state = stateNoLogs;
      return base;
    }

    function sendSyncNow(state, isReplace, retryAfter409) {
      if (!isLocalEnv() || typeof global.fetch !== "function") {
        syncState.lastStatus = "offline";
        return Promise.resolve({ ok: false, skipped: true });
      }
      if (syncState.inFlight) {
        syncState.queued = true;
        if (isReplace) syncState.queuedReplace = true;
        return Promise.resolve({ ok: false, queued: true });
      }
      syncState.inFlight = true;
      syncState.lastStatus = "syncing";
      var forceFull = !syncState.hasFullSynced || !!retryAfter409 || !!isReplace;
      var payload = makeSyncPayload(state, forceFull, !!isReplace);

      return global.fetch(SYNC_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      })
        .then(function (resp) {
          return resp.json().catch(function () { return {}; }).then(function (body) {
            return { status: resp.status, ok: resp.ok, body: body };
          });
        })
        .then(function (res) {
          syncState.inFlight = false;
          if (res.ok) {
            syncState.hasFullSynced = true;
            if (res.body && res.body.revision !== undefined) syncState.revision = String(res.body.revision);
            if (res.body && typeof res.body.logCount === "number") {
              syncState.logCount = res.body.logCount;
            } else {
              syncState.logCount = state.logs.length;
            }
            state.meta = state.meta || {};
            state.meta.lastExportLogCount = state.logs.length;
            saveStateLocal(state);
            syncState.lastStatus = "synced";
            if (syncState.queued) {
              var nextRep = syncState.queuedReplace;
              syncState.queued = false;
              syncState.queuedReplace = false;
              return sendSyncNow(state, nextRep, false);
            }
            return { ok: true, status: res.status, body: res.body };
          }
          if (res.status === 409 && !retryAfter409 && !isReplace) {
            // 409 시 전체 상태 1회 대조 재시도 (이력 충돌이면 서버 기록 보존)
            if (res.body && res.body.revision !== undefined) {
              syncState.revision = String(res.body.revision);
            }
            return sendSyncNow(state, false, true);
          }
          syncState.lastStatus = res.status === 409 ? "conflict" : "offline";
          syncState.lastError = (res.body && res.body.error) || ("HTTP " + res.status);
          return { ok: false, status: res.status, body: res.body };
        })
        .catch(function (err) {
          syncState.inFlight = false;
          syncState.lastStatus = "offline";
          syncState.lastError = String(err && err.message || err);
          return { ok: false, error: syncState.lastError };
        });
    }

    function scheduleSync(state, isReplace) {
      return sendSyncNow(state, !!isReplace, false);
    }

    // 계산 동치 채점 (분수, 소수, %, 과학적 표기 지원, 빈 입력 거절)
    function parseNumericValue(str) {
      if (str === null || str === undefined) return null;
      var s = String(str).trim();
      if (!s) return null;
      // Normalize unicode minus, multiplication, spaces, commas
      s = s.replace(/[−–—]/g, "-").replace(/×/g, "*").replace(/,/g, "").replace(/\s+/g, "");
      var isPct = s.endsWith("%");
      if (isPct) s = s.slice(0, -1);
      // Support 1.5*10^4 or 1.5*10⁴
      var supMap = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁻": "-" };
      s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, function (m) {
        return "^" + m.split("").map(function (c) { return supMap[c] || c; }).join("");
      });
      var sciMatch = s.match(/^([+-]?\d*\.?\d+)\*10\^([+-]?\d+)$/);
      if (sciMatch) {
        var v = parseFloat(sciMatch[1]) * Math.pow(10, parseInt(sciMatch[2], 10));
        return isPct ? v / 100 : v;
      }
      var fracMatch = s.match(/^([+-]?\d*\.?\d+)\/([+-]?\d*\.?\d+)$/);
      if (fracMatch) {
        var denom = parseFloat(fracMatch[2]);
        if (denom === 0) return null;
        var fv = parseFloat(fracMatch[1]) / denom;
        return isPct ? fv / 100 : fv;
      }
      if (/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(s)) {
        var nv = parseFloat(s);
        if (isNaN(nv) || !isFinite(nv)) return null;
        return isPct ? nv / 100 : nv;
      }
      return null;
    }

    function gradeCalculation(userInput, expectedValue, relTol) {
      var tol = typeof relTol === "number" ? relTol : 0.02;
      var u = parseNumericValue(userInput);
      var e = typeof expectedValue === "number" ? expectedValue : parseNumericValue(expectedValue);
      if (u === null || e === null) return false;
      if (e === 0) return Math.abs(u) <= 1e-6;
      return Math.abs(u - e) <= Math.max(Math.abs(e) * tol, 1e-4);
    }

    // 단답 별칭 채점 (약자·한글·영어 별칭 인정, 이온 '/' 오분리 방지)
    function normShort(s) {
      return String(s || "")
        .toLowerCase()
        .replace(/[\s\-_·.,()[\]'"’‘]/g, "")
        .trim();
    }

    function gradeShortAnswer(userInput, acceptedList) {
      var uRaw = String(userInput || "").trim();
      if (!uRaw) return false;
      var uNorm = normShort(uRaw);
      if (!uNorm) return false;
      for (var i = 0; i < acceptedList.length; i++) {
        var acc = String(acceptedList[i] || "").trim();
        if (!acc) continue;
        if (normShort(acc) === uNorm) return true;
      }
      return false;
    }

    // 네트워크 복구 시 자동 재시도
    if (typeof global.addEventListener === "function") {
      global.addEventListener("online", function () {
        if (syncState.lastStatus === "offline") {
          scheduleSync(loadState(), false);
        }
      });
    }

    return {
      cfg: cfg,
      INTERVALS: INTERVALS,
      WRONG_SEC: WRONG_SEC,
      syncState: syncState,
      createEmptyState: createEmptyState,
      loadState: loadState,
      saveStateLocal: saveStateLocal,
      restoreFromIdb: restoreFromIdb,
      formatIntervalLabel: formatIntervalLabel,
      buildSummary: buildSummary,
      updateSrs: updateSrs,
      getReviewPriority: getReviewPriority,
      isFinalNight: isFinalNight,
      isDue: isDue,
      isWrongActive: isWrongActive,
      recordAttempt: recordAttempt,
      undoLastAttempt: undoLastAttempt,
      canUndoLast: canUndoLast,
      markLastCorrect: markLastCorrect,
      resetStudyProgress: resetStudyProgress,
      isLocalEnv: isLocalEnv,
      getUnsavedBackupCount: getUnsavedBackupCount,
      parseImportedState: parseImportedState,
      exportStudyData: exportStudyData,
      importStudyData: importStudyData,
      scheduleSync: scheduleSync,
      sendSyncNow: sendSyncNow,
      parseNumericValue: parseNumericValue,
      gradeCalculation: gradeCalculation,
      gradeShortAnswer: gradeShortAnswer
    };
  }

  global.createStudyCore = createStudyCore;
})(typeof window !== "undefined" ? window : globalThis);
