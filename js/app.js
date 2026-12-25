(function () {
  const STORAGE_KEY = "cn_exam_review_state_v1";

  function defaultState() {
    return {
      examDate: "",
      cards: {},
      calcs: {},
      calcAttempts: 0,
      quizHistory: [],
      mockHistory: [],
      mistakes: [],
      streakDates: []
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return Object.assign(defaultState(), JSON.parse(raw));
    } catch (e) {
      return defaultState();
    }
  }

  let state = loadState();
  let currentChapterId = 1;
  let sourceFilter = "ALL";
  let cardIdx = 0;
  let demoStep = 0;
  let demoTimer = null;

  let chQuizTimer = null;
  let chQuizRemainSec = 480;
  let chQuizSubmitted = false;

  let mockQuestions = [];
  let mockTimer = null;
  let mockRemainSec = 0;
  let mockSubmitted = false;

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getChaptersMap() {
    return (window.NET_REVIEW && window.NET_REVIEW.chapters) || {};
  }

  function chapterLabel(id) {
    return Number(id) === 7 ? "补充模块" : `第 ${id} 章`;
  }

  function getLoadedChapterIds() {
    return Object.keys(getChaptersMap())
      .map(n => parseInt(n, 10))
      .sort((a, b) => a - b);
  }

  function todayStr() {
    const d = new Date();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${d.getFullYear()}-${m}-${day}`;
  }

  function formatMMSS(sec) {
    const safe = Math.max(0, sec);
    const m = String(Math.floor(safe / 60)).padStart(2, "0");
    const s = String(safe % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function calcStreakDays() {
    if (!state.streakDates.length) return 0;
    const set = new Set(state.streakDates);
    let streak = 0;
    const cursor = new Date();
    if (!set.has(todayStr())) {
      cursor.setDate(cursor.getDate() - 1);
    }
    while (true) {
      const m = String(cursor.getMonth() + 1).padStart(2, "0");
      const day = String(cursor.getDate()).padStart(2, "0");
      const key = `${cursor.getFullYear()}-${m}-${day}`;
      if (set.has(key)) {
        streak++;
        cursor.setDate(cursor.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  }

  function getChapterStats(chId) {
    const ch = getChaptersMap()[chId];
    if (!ch) {
      return { pct: 0, masteredCards: 0, totalCards: 0, doneCalcs: 0, totalCalcs: 0 };
    }
    const totalCards = ch.cards.length;
    const masteredCards = ch.cards.filter(c => state.cards[c.id] === "mastered").length;
    const totalCalcs = ch.calcExercise ? ch.calcExercise.steps.length : 0;
    const doneCalcs = ch.calcExercise
      ? ch.calcExercise.steps.filter(s => state.calcs[s.id]).length
      : 0;
    const total = totalCards + totalCalcs;
    const done = masteredCards + doneCalcs;
    return {
      pct: total ? Math.round((done / total) * 100) : 0,
      masteredCards,
      totalCards,
      doneCalcs,
      totalCalcs
    };
  }

  function getGlobalStats() {
    const ids = getLoadedChapterIds();
    let masteredCards = 0;
    let totalCards = 0;
    let doneCalcs = 0;
    let totalCalcs = 0;
    ids.forEach(id => {
      const st = getChapterStats(id);
      masteredCards += st.masteredCards;
      totalCards += st.totalCards;
      doneCalcs += st.doneCalcs;
      totalCalcs += st.totalCalcs;
    });
    const total = totalCards + totalCalcs;
    const done = masteredCards + doneCalcs;
    return {
      pct: total ? Math.round((done / total) * 100) : 0,
      masteredCards,
      totalCards,
      doneCalcs,
      totalCalcs
    };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // 浏览器禁用或无痕模式配额不足时静默降级
    }
    updateHeaderStats();
    if (document.getElementById("view-dashboard").classList.contains("active")) {
      renderDashboard();
    }
    if (document.getElementById("view-chapter").classList.contains("active")) {
      updateChapterProgress();
    }
  }

  function updateHeaderStats() {
    const g = getGlobalStats();
    document.getElementById("topProgress").textContent = `全站进度 ${g.pct}%`;
    document.getElementById("topStreak").textContent = `连续打卡 ${calcStreakDays()} 天`;
    document.getElementById("topMistakes").textContent = `错题本 ${state.mistakes.length}`;
  }

  function addMistake(item) {
    const idx = state.mistakes.findIndex(m => m.id === item.id);
    if (idx === -1) {
      state.mistakes.unshift(item);
      saveState();
      if (document.getElementById("view-mistakes").classList.contains("active")) {
        renderMistakes();
      }
    }
  }

  function removeMistake(id) {
    state.mistakes = state.mistakes.filter(m => m.id !== id);
    saveState();
    renderMistakes();
  }

  function setNavActive(navKey) {
    document.querySelectorAll(".nav-btn").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-nav") === navKey);
    });
  }

  function goView(viewName) {
    stopDemoAuto();
    stopChQuizTimer();
    if (viewName !== "mock") stopMockTimer();

    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    const target = document.getElementById("view-" + viewName);
    if (target) target.classList.add("active");

    if (viewName === "dashboard") {
      setNavActive("dashboard");
      renderDashboard();
    } else if (viewName === "mock") {
      setNavActive("mock");
      renderMockHistory();
    } else if (viewName === "mistakes") {
      setNavActive("mistakes");
      renderMistakes();
    } else if (viewName === "sprint") {
      setNavActive("sprint");
      if (window.FinalSprint) window.FinalSprint.onEnter();
    }
  }

  function renderDashboard() {
    const g = getGlobalStats();
    document.getElementById("dashProgressFill").style.width = `${g.pct}%`;

    const allExams = [...state.mockHistory, ...state.quizHistory];
    const latestExam = allExams.length
      ? `${allExams[0].score}/${allExams[0].total}（${allExams[0].label || "小测"}）`
      : "暂无记录";

    document.getElementById("dashProgressText").textContent =
      `全站已背重点卡 ${g.masteredCards}/${g.totalCards} 张 · 计算分步通关 ${g.doneCalcs}/${g.totalCalcs} 步 · 计算校验 ${state.calcAttempts} 次 · 最近成绩 ${latestExam}`;

    const dateInput = document.getElementById("examDateInput");
    dateInput.value = state.examDate || "";
    const cdEl = document.getElementById("examCountdown");
    if (state.examDate) {
      const diff = Math.ceil(
        (new Date(state.examDate + "T00:00:00") - new Date(todayStr() + "T00:00:00")) / 86400000
      );
      cdEl.textContent =
        diff > 0 ? `距考试还有 ${diff} 天` : diff === 0 ? "今天考试，稳住！" : `已过 ${Math.abs(diff)} 天`;
    } else {
      cdEl.textContent = "未设置日期";
    }

    document.getElementById("todayDateTag").textContent = todayStr();
    const tasks = [];
    if (!state.streakDates.includes(todayStr())) {
      tasks.push("点击左侧「今日学习打卡」，记录今天的复习连续天数。");
    }

    const lowestCh = getLoadedChapterIds()
      .map(id => ({ id, st: getChapterStats(id), title: getChaptersMap()[id].title }))
      .sort((a, b) => a.st.pct - b.st.pct)[0];
    if (lowestCh && lowestCh.st.pct < 100) {
      tasks.push(
        `优先推进掌握度最低的章节：${lowestCh.title}（当前 ${lowestCh.st.pct}%，卡片 ${lowestCh.st.masteredCards}/${lowestCh.st.totalCards}，计算 ${lowestCh.st.doneCalcs}/${lowestCh.st.totalCalcs}）。`
      );
    }

    if (state.mistakes.length > 0) {
      tasks.push(`清理错题本中待攻克的 ${state.mistakes.length} 条记录，重做后标记已掌握。`);
    }
    if (!state.mockHistory.length) {
      tasks.push("完成 1 次全站综合模拟考（10 或 20 题），检验跨章知识联动。");
    }
    if (!tasks.length) {
      tasks.push("全站 6 章重点卡与分步计算已全部通关！建议随机刷 20~30 题全站模拟考保持手感。");
    }
    document.getElementById("todayTaskList").innerHTML = tasks
      .map(t => `<li>${escapeHtml(t)}</li>`)
      .join("");

    const meta = window.NET_REVIEW.meta;
    document.getElementById("chapterCardsGrid").innerHTML = meta.chapters
      .map(ch => {
        const st = getChapterStats(ch.id);
        return `
          <div class="ch-card">
            <div>
              <span class="badge b-hw">已上线</span>
              <span class="badge b-src">掌握度 ${st.pct}%</span>
              <h3>${escapeHtml(ch.title)}</h3>
              <p class="muted-text">${escapeHtml(ch.summary)}</p>
            </div>
            <div>
              <div class="muted-text" style="font-size:12px;">${escapeHtml(ch.counts)}</div>
              <div class="ch-card-bar"><div style="width:${st.pct}%"></div></div>
              <button class="btn btn-primary" style="margin-top:10px;width:100%;" onclick="App.openChapter(${ch.id})">进入本章复习</button>
            </div>
          </div>
        `;
      })
      .join("");

    document.getElementById("sourceLegendList").innerHTML = (meta.sourceLegend || [])
      .map(item => `<li>${escapeHtml(item)}</li>`)
      .join("");

    document.getElementById("missingList").innerHTML = (meta.missingItems || [])
      .map(item => `<li>${escapeHtml(item)}</li>`)
      .join("");
  }

  function openChapter(chId, subTab, targetCardIndex) {
    const ch = getChaptersMap()[chId];
    if (!ch) return;

    stopDemoAuto();
    stopChQuizTimer();
    stopMockTimer();

    currentChapterId = chId;
    sourceFilter = "ALL";
    cardIdx = typeof targetCardIndex === "number" ? targetCardIndex : 0;
    demoStep = 0;

    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    document.getElementById("view-chapter").classList.add("active");
    setNavActive("ch-" + chId);

    document.getElementById("chBannerTag").textContent = chapterLabel(ch.id);
    document.getElementById("chBannerTitle").textContent = ch.title;
    document.getElementById("chBannerDesc").textContent = ch.desc;

    document.querySelectorAll("#ch-tab-map .chip").forEach(c => {
      c.classList.toggle("active", c.getAttribute("data-src") === "ALL");
    });

    updateChapterProgress();
    renderChMap();
    renderCard();
    renderDemo();
    renderCalc();
    renderHomeworks();
    renderChQuiz();
    switchChTab(subTab || "map");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateChapterProgress() {
    const st = getChapterStats(currentChapterId);
    document.getElementById("chProgressNum").textContent = `${st.pct}%`;
  }

  function switchChTab(tabName) {
    if (tabName !== "demo") stopDemoAuto();
    if (tabName !== "quiz") stopChQuizTimer();

    document.querySelectorAll(".ch-panel").forEach(p => p.classList.remove("active"));
    const panel = document.getElementById("ch-tab-" + tabName);
    if (panel) panel.classList.add("active");

    document.querySelectorAll(".sub-tab").forEach(b => {
      b.classList.toggle("active", b.getAttribute("data-tab") === tabName);
    });

    if (tabName === "quiz" && !chQuizSubmitted && !chQuizTimer) {
      startChQuizTimer();
    }
  }

  function setSourceFilter(srcKey) {
    sourceFilter = srcKey;
    document.querySelectorAll("#ch-tab-map .chip").forEach(c => {
      c.classList.toggle("active", c.getAttribute("data-src") === srcKey);
    });
    renderChMap();
  }

  function renderChMap() {
    const ch = getChaptersMap()[currentChapterId];
    const tagInfo = {
      focus: ["重点", "b-focus"],
      prin: ["原理", "b-prin"],
      calc: ["计算", "b-calc"],
      hw: ["作业/实例", "b-hw"]
    };
    const srcLabel = {
      dadca60f: "dadca60f",
      b69388ec: "b69388ec",
      student: "同学资料",
      supplement: "本次补传"
    };

    const list = ch.mapItems.filter(
      it => sourceFilter === "ALL" || (it.sourceTags && it.sourceTags.includes(sourceFilter))
    );

    if (!list.length) {
      document.getElementById("chMapGrid").innerHTML =
        `<div class="card muted-text">当前来源筛选条件下本章暂无对应条目，请切换为“全部（并集）”。</div>`;
      return;
    }

    document.getElementById("chMapGrid").innerHTML = list
      .map(it => {
        const typeBadges = (it.tags || [])
          .map(t => `<span class="badge ${tagInfo[t][1]}">${tagInfo[t][0]}</span>`)
          .join("");
        const srcBadges = (it.sourceTags || [])
          .map(s => `<span class="badge b-src">${srcLabel[s] || s}</span>`)
          .join("");
        const pastBadge = it.pastRef ? `<span class="badge b-past">含往届参考</span>` : "";
        return `
          <div class="map-node">
            <div>${typeBadges}${srcBadges}${pastBadge}</div>
            <h4>${escapeHtml(it.title)}</h4>
            <div class="muted-text" style="color:#334155;">${escapeHtml(it.desc)}</div>
            ${
              it.pastRef
                ? `<div class="past-ref-box"><strong>【往届参考 · 非本学期老师划定重点】</strong>${escapeHtml(it.pastRef)}</div>`
                : ""
            }
            <div class="source-line">来源：${escapeHtml(it.source)}</div>
          </div>
        `;
      })
      .join("");
  }

  function renderCard() {
    const ch = getChaptersMap()[currentChapterId];
    if (!ch.cards.length) return;
    if (cardIdx < 0 || cardIdx >= ch.cards.length) cardIdx = 0;

    const c = ch.cards[cardIdx];
    const st = state.cards[c.id] || "none";
    const stMap = { mastered: "已背", vague: "模糊", unknown: "不会", none: "未自评" };

    document.getElementById("cardProgressInfo").textContent =
      `${chapterLabel(ch.id)}卡片 ${cardIdx + 1} / ${ch.cards.length} · 当前状态：${stMap[st]}`;

    const tagMap = {
      focus: ["重点", "b-focus"],
      prin: ["原理", "b-prin"],
      calc: ["计算", "b-calc"]
    };
    const badgesHtml =
      (c.tags || [])
        .map(t => `<span class="badge ${tagMap[t][1]}">${tagMap[t][0]}</span>`)
        .join("") + (c.pastRef ? `<span class="badge b-past">含往届参考</span>` : "");

    document.getElementById("cardBadges").innerHTML = badgesHtml;
    document.getElementById("cardFrontText").textContent = c.front;
    document.getElementById("cardBackText").textContent = c.back;

    const pastBox = document.getElementById("cardPastRefBox");
    if (c.pastRef) {
      pastBox.hidden = false;
      pastBox.innerHTML = `<strong>【往届参考 · 同学资料备注，非本学期老师划定重点】</strong>${escapeHtml(c.pastRef)}`;
    } else {
      pastBox.hidden = true;
    }

    const corrBox = document.getElementById("cardCorrectionBox");
    if (c.correction) {
      corrBox.hidden = false;
      corrBox.textContent = c.correction;
    } else {
      corrBox.hidden = true;
    }

    const helperBox = document.getElementById("cardHelperBox");
    if (c.helper) {
      helperBox.hidden = false;
      helperBox.innerHTML = `<strong>【辅助理解 · 非材料原文】</strong>${escapeHtml(c.helper)}`;
    } else {
      helperBox.hidden = true;
    }

    document.getElementById("cardSourceText").textContent = `来源：${c.source}`;
    document.getElementById("cardBackArea").hidden = true;
    document.getElementById("cardFlipPrompt").hidden = false;

    document.getElementById("cardDotNav").innerHTML = ch.cards
      .map((item, idx) => {
        const s = state.cards[item.id];
        const cls = ["dot-btn", idx === cardIdx ? "current" : "", s ? "st-" + s : ""].join(" ");
        return `<button class="${cls}" onclick="App.jumpCard(${idx})">${idx + 1}</button>`;
      })
      .join("");
  }

  function flipCard() {
    const back = document.getElementById("cardBackArea");
    const prompt = document.getElementById("cardFlipPrompt");
    const show = back.hidden;
    back.hidden = !show;
    prompt.hidden = show;
  }

  function moveCard(delta) {
    const len = getChaptersMap()[currentChapterId].cards.length;
    cardIdx = (cardIdx + delta + len) % len;
    renderCard();
  }

  function jumpCard(idx) {
    cardIdx = idx;
    renderCard();
  }

  function rateCard(level) {
    const ch = getChaptersMap()[currentChapterId];
    const c = ch.cards[cardIdx];
    state.cards[c.id] = level;
    if (level === "unknown") {
      addMistake({
        id: "m-card-" + c.id,
        chapter: currentChapterId,
        type: "card",
        title: `${chapterLabel(currentChapterId)}重点卡片：${c.front}`,
        detail: c.back,
        source: c.source,
        jump: { chapter: currentChapterId, tab: "cards", cardIndex: cardIdx }
      });
    } else if (level === "mastered") {
      removeMistake("m-card-" + c.id);
    }
    saveState();
    renderCard();
  }

  function renderDemo() {
    const demo = getChaptersMap()[currentChapterId].demo;
    if (!demo) return;
    if (demoStep < 0 || demoStep >= demo.steps.length) demoStep = 0;

    const step = demo.steps[demoStep];
    document.getElementById("demoTitle").textContent = demo.title;
    document.getElementById("demoStepExplain").textContent = step.explain;
    document.getElementById("demoSource").textContent = `来源：${demo.source}`;

    const stage = document.getElementById("demoStage");

    if (demo.mode === "lanes") {
      const lanesMeta = [
        { key: "circuit", name: "① 电路交换（建立连接 → 持续独占通信资源 → 释放连接）" },
        { key: "message", name: "② 报文交换（整份报文逐跳存储转发，转发时延大、缓存要求高）" },
        { key: "packet", name: "③ 分组交换（拆分为 P1/P2/P3 流水线存储转发，因特网采用）" }
      ];
      stage.innerHTML = lanesMeta
        .map(l => {
          const segs = step.lanes[l.key];
          return `
            <div class="lane-card">
              <div class="lane-title">${escapeHtml(l.name)}</div>
              <div class="lane-track">
                <div class="node-box">主机 H1</div>
                <div class="seg ${segs[0].c}">${escapeHtml(segs[0].t)}</div>
                <div class="node-box">节点 R1</div>
                <div class="seg ${segs[1].c}">${escapeHtml(segs[1].t)}</div>
                <div class="node-box">节点 R2</div>
                <div class="seg ${segs[2].c}">${escapeHtml(segs[2].t)}</div>
                <div class="node-box">主机 H2</div>
              </div>
            </div>
          `;
        })
        .join("");
      return;
    }

    if (demo.mode === "board") {
      const tilesHtml = (step.tiles || [])
        .map(
          t => `
            <div class="board-tile ${t.hi ? "highlight" : ""}">
              <div class="board-label">${escapeHtml(t.label)}</div>
              <div class="board-val">${escapeHtml(t.val)}</div>
            </div>
          `
        )
        .join("");

      let tableHtml = "";
      if (step.table) {
        tableHtml = `
          <div class="table-wrap">
            <table class="demo-table">
              <thead>
                <tr>${step.table.headers.map(h => `<th>${escapeHtml(h)}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${step.table.rows
                  .map(
                    r => `
                      <tr class="${r.cls || ""}">
                        ${r.cells.map(cell => `<td>${escapeHtml(cell)}</td>`).join("")}
                      </tr>
                    `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        `;
      }
      stage.innerHTML = `<div class="board-grid">${tilesHtml}</div>${tableHtml}`;
      return;
    }

    if (demo.mode === "sequence") {
      const actors = demo.actors || ["发送端", "报文交互", "接收端"];
      const activeIdx = typeof step.activeRow === "number" ? step.activeRow : 0;
      const headerHtml = `
        <div class="seq-header">
          <div class="seq-actor">${escapeHtml(actors[0])}</div>
          <div class="seq-actor">${escapeHtml(actors[1])}</div>
          <div class="seq-actor">${escapeHtml(actors[2])}</div>
        </div>
      `;
      const rowsHtml = (demo.events || [])
        .map((ev, idx) => {
          const isCur = idx === activeIdx;
          const isFuture = idx > activeIdx;
          const cls = ["seq-row", isCur ? "current" : "", ev.lost && !isFuture ? "lost" : ""].join(" ");
          const style = isFuture ? "opacity:0.4;" : "";
          return `
            <div class="${cls}" style="${style}">
              <div class="seq-side">${escapeHtml(ev.left)}</div>
              <div class="seq-arrow">${escapeHtml(ev.arrow)}</div>
              <div class="seq-side">${escapeHtml(ev.right)}</div>
            </div>
          `;
        })
        .join("");
      stage.innerHTML = headerHtml + rowsHtml;
    }
  }

  function stepDemo(delta) {
    const demo = getChaptersMap()[currentChapterId].demo;
    if (!demo) return;
    demoStep = Math.max(0, Math.min(demo.steps.length - 1, demoStep + delta));
    renderDemo();
  }

  function resetDemo() {
    stopDemoAuto();
    demoStep = 0;
    renderDemo();
  }

  function stopDemoAuto() {
    if (demoTimer) {
      clearInterval(demoTimer);
      demoTimer = null;
      const btn = document.getElementById("demoAutoBtn");
      if (btn) btn.textContent = "自动播放";
    }
  }

  function toggleDemoAuto() {
    const btn = document.getElementById("demoAutoBtn");
    if (demoTimer) {
      stopDemoAuto();
      return;
    }
    const demo = getChaptersMap()[currentChapterId].demo;
    if (!demo) return;
    btn.textContent = "暂停播放";
    const max = demo.steps.length - 1;
    if (demoStep >= max) demoStep = 0;
    renderDemo();
    demoTimer = setInterval(() => {
      if (demoStep >= max) {
        stopDemoAuto();
      } else {
        demoStep++;
        renderDemo();
      }
    }, 2000);
  }

  function renderCalc() {
    const ex = getChaptersMap()[currentChapterId].calcExercise;
    if (!ex) return;

    document.getElementById("calcContainer").innerHTML = `
      <div class="card">
        <span class="badge b-calc">分步计算实训</span>
        <strong style="font-size:15px;">${escapeHtml(ex.title)}</strong>
        <p style="font-size:14px;margin:10px 0;">${escapeHtml(ex.prompt)}</p>
        ${ex.steps
          .map(st => {
            let inputHtml = "";
            if (st.inputType === "select") {
              inputHtml = `
                <select id="inp-${st.id}">
                  <option value="">-- 请选择判断结果 --</option>
                  ${(st.options || [])
                    .map(opt => `<option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>`)
                    .join("")}
                </select>
              `;
            } else if (st.inputType === "text") {
              inputHtml = `<input id="inp-${st.id}" type="text" placeholder="输入二进制/结果串" />`;
            } else {
              inputHtml = `<input id="inp-${st.id}" type="number" step="any" placeholder="输入数值" />`;
            }
            return `
              <div class="step-item">
                <div>
                  <strong>${escapeHtml(st.label)}</strong>
                  <span id="badge-${st.id}">${state.calcs[st.id] ? '<span class="badge b-hw">已通关</span>' : ""}</span>
                </div>
                <div style="font-size:14px;margin-top:4px;">${escapeHtml(st.question)}</div>
                <div class="calc-input-row">
                  ${inputHtml}
                  ${st.unit ? `<span>${escapeHtml(st.unit)}</span>` : ""}
                  <button class="btn btn-primary" onclick="App.checkCalcStep('${st.id}')">校验步骤</button>
                  <button class="btn btn-ghost" onclick="App.revealCalcStep('${st.id}')">展开解析</button>
                </div>
                <div id="msg-${st.id}" style="margin-top:6px;"></div>
              </div>
            `;
          })
          .join("")}
        <div class="source-line">来源：${escapeHtml(ex.source)}</div>
      </div>
    `;
  }

  function checkCalcStep(stepId) {
    const ex = getChaptersMap()[currentChapterId].calcExercise;
    const st = ex.steps.find(x => x.id === stepId);
    if (!st) return;

    const rawVal = document.getElementById("inp-" + stepId).value;
    const msg = document.getElementById("msg-" + stepId);
    const badgeEl = document.getElementById("badge-" + stepId);
    state.calcAttempts++;

    let isCorrect = false;
    if (st.inputType === "select") {
      isCorrect = rawVal === st.expected;
    } else if (st.inputType === "text") {
      const cleanIn = String(rawVal).replace(/\s+/g, "").toLowerCase();
      const cleanExp = String(st.expected).replace(/\s+/g, "").toLowerCase();
      isCorrect = cleanIn.length > 0 && cleanIn === cleanExp;
    } else {
      const num = parseFloat(rawVal);
      const tol = typeof st.tolerance === "number" ? st.tolerance : 0.01;
      isCorrect = !isNaN(num) && Math.abs(num - st.expected) <= tol;
    }

    if (isCorrect) {
      state.calcs[stepId] = true;
      removeMistake("m-calc-" + stepId);
      if (badgeEl) badgeEl.innerHTML = '<span class="badge b-hw">已通关</span>';
      msg.innerHTML = `<span class="msg-ok">✓ 正确！${escapeHtml(st.explanation)}</span>`;
    } else {
      msg.innerHTML = `<span class="msg-bad">✗ 未通过，请核对步骤与单位：${escapeHtml(st.explanation)}</span>`;
      addMistake({
        id: "m-calc-" + stepId,
        chapter: currentChapterId,
        type: "calc",
        title: `${chapterLabel(currentChapterId)}计算（${st.label}）：${st.question}`,
        detail: `参考结果：${st.expected}${st.unit ? " " + st.unit : ""}。${st.explanation}`,
        source: ex.source,
        jump: { chapter: currentChapterId, tab: "calc" }
      });
    }
    saveState();
  }

  function revealCalcStep(stepId) {
    const ex = getChaptersMap()[currentChapterId].calcExercise;
    const st = ex.steps.find(x => x.id === stepId);
    if (!st) return;
    document.getElementById("msg-" + stepId).innerHTML = `<span class="muted-text" style="color:#0f172a;">参考答案：<strong>${escapeHtml(st.expected)}${st.unit ? " " + escapeHtml(st.unit) : ""}</strong>。${escapeHtml(st.explanation)}</span>`;
  }

  function renderHomeworks() {
    const list = getChaptersMap()[currentChapterId].homeworks || [];
    document.getElementById("hwContainer").innerHTML = list
      .map(hw => {
        const isPending = String(hw.textbookAnswerStatus || "").includes("待补");
        return `
          <div class="card">
            <div>
              <span class="badge b-hw">作业 / 实例补过程</span>
              ${isPending ? '<span class="badge b-pending">课后答案待补</span>' : ""}
              ${hw.pastRef ? '<span class="badge b-past">含往届参考</span>' : ""}
            </div>
            <strong style="font-size:15px;">${escapeHtml(hw.title)}</strong>
            <p style="font-size:14px;margin:10px 0;"><strong>题目原文：</strong>${escapeHtml(hw.question)}</p>

            <div class="pending-box">
              <strong>课后答案 / 原始答案核对状态：</strong>${escapeHtml(hw.textbookAnswerStatus)}
            </div>

            ${
              hw.originalMaterialAnswer
                ? `<div class="official-box" style="margin-bottom:10px;">
                     <div class="box-label">附件已有参考结论（与下方推导补全分开标注）</div>
                     <div style="white-space:pre-line;">${escapeHtml(hw.originalMaterialAnswer)}</div>
                   </div>`
                : ""
            }

            ${
              hw.pastRef
                ? `<div class="past-ref-box" style="margin-bottom:10px;">
                     <strong>【往届参考 · 非本学期老师划定重点】</strong>${escapeHtml(hw.pastRef)}
                   </div>`
                : ""
            }

            <button class="btn btn-primary" onclick="App.toggleHw('${hw.id}')">展开 / 收起「基于题目与材料推导补全的完整过程」</button>
            <div id="hw-body-${hw.id}" hidden style="margin-top:12px;">
              ${(hw.derivedSteps || [])
                .map(
                  s =>
                    `<div class="step-item" style="white-space:pre-line;font-size:14px;">${escapeHtml(s)}</div>`
                )
                .join("")}
              ${
                hw.helperNote
                  ? `<div class="helper-box"><strong>【辅助理解】</strong>${escapeHtml(hw.helperNote)}</div>`
                  : ""
              }
            </div>
            <div class="source-line">来源：${escapeHtml(hw.source)}</div>
          </div>
        `;
      })
      .join("");
  }

  function toggleHw(id) {
    const el = document.getElementById("hw-body-" + id);
    if (el) el.hidden = !el.hidden;
  }

  function renderChQuiz() {
    const ch = getChaptersMap()[currentChapterId];
    const list = ch.quiz || [];
    chQuizSubmitted = false;
    chQuizRemainSec = 480;
    updateChQuizTimerUI();
    document.getElementById("quizHeaderTitle").textContent = `${chapterLabel(ch.id)}限时小测（${list.length} 题 · 建议 8 分钟）`;
    document.getElementById("quizSubmitBtn").disabled = false;
    document.getElementById("quizSummaryBox").hidden = true;

    document.getElementById("quizQuestionList").innerHTML = list
      .map(
        (q, idx) => `
          <div class="quiz-item">
            <div class="quiz-q">${escapeHtml(q.question)}</div>
            ${q.options
              .map(
                (opt, j) => `
                  <label class="quiz-opt">
                    <input type="radio" name="chquiz-q-${idx}" value="${j}" />
                    ${String.fromCharCode(65 + j)}. ${escapeHtml(opt)}
                  </label>
                `
              )
              .join("")}
            <div style="font-size:11.5px;color:#64748b;margin-top:4px;">出处：${escapeHtml(q.source)}</div>
            <div id="chquiz-exp-${idx}" style="margin-top:6px;font-size:13px;"></div>
          </div>
        `
      )
      .join("");
  }

  function updateChQuizTimerUI() {
    const el = document.getElementById("quizTimerDisplay");
    if (el) el.textContent = formatMMSS(chQuizRemainSec);
  }

  function startChQuizTimer() {
    stopChQuizTimer();
    chQuizTimer = setInterval(() => {
      chQuizRemainSec--;
      updateChQuizTimerUI();
      if (chQuizRemainSec <= 0) {
        stopChQuizTimer();
        submitChQuiz();
      }
    }, 1000);
  }

  function stopChQuizTimer() {
    if (chQuizTimer) {
      clearInterval(chQuizTimer);
      chQuizTimer = null;
    }
  }

  function restartChQuiz() {
    stopChQuizTimer();
    renderChQuiz();
    startChQuizTimer();
  }

  function submitChQuiz() {
    if (chQuizSubmitted) return;
    chQuizSubmitted = true;
    stopChQuizTimer();
    document.getElementById("quizSubmitBtn").disabled = true;

    const ch = getChaptersMap()[currentChapterId];
    const list = ch.quiz || [];
    let score = 0;

    list.forEach((q, idx) => {
      const checked = document.querySelector(`input[name="chquiz-q-${idx}"]:checked`);
      const expEl = document.getElementById("chquiz-exp-" + idx);
      const j = q.jump || { chapter: currentChapterId, tab: "map" };
      const cIdxArg = typeof j.cardIndex === "number" ? j.cardIndex : "null";
      const jumpBtn = `<button class="btn btn-ghost" style="padding:3px 8px;font-size:12px;margin-left:8px;" onclick="App.jumpTo(${j.chapter}, '${j.tab}', ${cIdxArg})">回链知识点</button>`;

      if (checked && parseInt(checked.value, 10) === q.answer) {
        score++;
        expEl.innerHTML = `<span class="msg-ok">✓ 正确。${escapeHtml(q.explanation)}</span>${jumpBtn}`;
      } else {
        expEl.innerHTML = `<span class="msg-bad">✗ 错误。正确答案：${String.fromCharCode(65 + q.answer)}. ${escapeHtml(q.options[q.answer])}。${escapeHtml(q.explanation)}</span>${jumpBtn}`;
        addMistake({
          id: "m-quiz-" + q.id,
          chapter: currentChapterId,
          type: "quiz",
          title: `${chapterLabel(currentChapterId)}小测：${q.question}`,
          detail: `正确答案：${q.options[q.answer]}。${q.explanation}`,
          source: q.source,
          jump: j
        });
      }
    });

    state.quizHistory.unshift({
      date: todayStr(),
      label: `${chapterLabel(currentChapterId)}小测`,
      chapter: currentChapterId,
      score,
      total: list.length
    });
    saveState();

    const box = document.getElementById("quizSummaryBox");
    box.hidden = false;
    box.textContent = `${chapterLabel(currentChapterId)}小测得分：${score} / ${list.length} 分（错题已自动收进错题本，成绩已保存）。`;
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function startMockExam() {
    stopMockTimer();
    const scope = document.getElementById("mockScopeSelect").value;
    const reqCount = parseInt(document.getElementById("mockCountSelect").value, 10) || 20;

    let pool = [];
    const chIds = scope === "ALL" ? getLoadedChapterIds() : [parseInt(scope, 10)];
    chIds.forEach(id => {
      const ch = getChaptersMap()[id];
      if (!ch || !ch.quiz) return;
      ch.quiz.forEach(q => {
        pool.push(Object.assign({}, q, { chapter: id }));
      });
    });

    mockQuestions = shuffleArray(pool).slice(0, Math.min(reqCount, pool.length));
    mockSubmitted = false;
    mockRemainSec = mockQuestions.length * 90;
    updateMockTimerUI();

    const submitBtn = document.getElementById("mockSubmitBtn");
    submitBtn.hidden = false;
    submitBtn.disabled = false;
    document.getElementById("mockSummaryBox").hidden = true;

    document.getElementById("mockQuestionList").innerHTML = mockQuestions
      .map(
        (q, idx) => `
          <div class="quiz-item">
            <div class="quiz-q">
              <span class="badge b-src">${chapterLabel(q.chapter)}</span>
              第 ${idx + 1} 题：${escapeHtml(q.question.replace(/^\d+\.\s*/, ""))}
            </div>
            ${q.options
              .map(
                (opt, j) => `
                  <label class="quiz-opt">
                    <input type="radio" name="mock-q-${idx}" value="${j}" />
                    ${String.fromCharCode(65 + j)}. ${escapeHtml(opt)}
                  </label>
                `
              )
              .join("")}
            <div style="font-size:11.5px;color:#64748b;margin-top:4px;">来源：${escapeHtml(q.source)}</div>
            <div id="mock-exp-${idx}" style="margin-top:6px;font-size:13px;"></div>
          </div>
        `
      )
      .join("");

    mockTimer = setInterval(() => {
      mockRemainSec--;
      updateMockTimerUI();
      if (mockRemainSec <= 0) {
        stopMockTimer();
        submitMockExam();
      }
    }, 1000);
  }

  function updateMockTimerUI() {
    const el = document.getElementById("mockTimerDisplay");
    if (el) el.textContent = `剩余 ${formatMMSS(mockRemainSec)}`;
  }

  function stopMockTimer() {
    if (mockTimer) {
      clearInterval(mockTimer);
      mockTimer = null;
    }
  }

  function submitMockExam() {
    if (mockSubmitted || !mockQuestions.length) return;
    mockSubmitted = true;
    stopMockTimer();
    document.getElementById("mockSubmitBtn").disabled = true;

    const scope = document.getElementById("mockScopeSelect").value;
    const scopeLabel = scope === "ALL" ? "全站 1~6 章 + 补充模块模拟考" : `${chapterLabel(scope)}专项模拟考`;
    let score = 0;

    mockQuestions.forEach((q, idx) => {
      const checked = document.querySelector(`input[name="mock-q-${idx}"]:checked`);
      const expEl = document.getElementById("mock-exp-" + idx);
      const j = q.jump || { chapter: q.chapter, tab: "map" };
      const cIdxArg = typeof j.cardIndex === "number" ? j.cardIndex : "null";
      const jumpBtn = `<button class="btn btn-ghost" style="padding:3px 8px;font-size:12px;margin-left:8px;" onclick="App.jumpTo(${j.chapter}, '${j.tab}', ${cIdxArg})">回链${chapterLabel(j.chapter)}</button>`;

      if (checked && parseInt(checked.value, 10) === q.answer) {
        score++;
        expEl.innerHTML = `<span class="msg-ok">✓ 正确。${escapeHtml(q.explanation)}</span>${jumpBtn}`;
      } else {
        expEl.innerHTML = `<span class="msg-bad">✗ 错误。正确答案：${String.fromCharCode(65 + q.answer)}. ${escapeHtml(q.options[q.answer])}。${escapeHtml(q.explanation)}</span>${jumpBtn}`;
        addMistake({
          id: "m-quiz-" + q.id,
          chapter: q.chapter,
          type: "quiz",
          title: `模拟考（${chapterLabel(q.chapter)}）：${q.question.replace(/^\d+\.\s*/, "")}`,
          detail: `正确答案：${q.options[q.answer]}。${q.explanation}`,
          source: q.source,
          jump: j
        });
      }
    });

    const pct = Math.round((score / mockQuestions.length) * 100);
    state.mockHistory.unshift({
      date: todayStr(),
      label: scopeLabel,
      score,
      total: mockQuestions.length,
      pct
    });
    saveState();
    renderMockHistory();

    const box = document.getElementById("mockSummaryBox");
    box.hidden = false;
    box.textContent = `${scopeLabel}交卷完成：答对 ${score} / ${mockQuestions.length} 题（正确率 ${pct}%）。错题已自动收进错题本！`;
  }

  function renderMockHistory() {
    const box = document.getElementById("mockHistoryList");
    const all = [...state.mockHistory, ...state.quizHistory].slice(0, 15);
    if (!all.length) {
      box.innerHTML = `<p class="muted-text">暂无历史成绩记录。</p>`;
      return;
    }
    box.innerHTML = `
      <div class="table-wrap">
        <table class="demo-table">
          <thead>
            <tr><th>日期</th><th>测验类型</th><th>得分</th><th>正确率</th></tr>
          </thead>
          <tbody>
            ${all
              .map(r => {
                const pct = typeof r.pct === "number" ? r.pct : Math.round((r.score / r.total) * 100);
                return `
                  <tr>
                    <td>${escapeHtml(r.date)}</td>
                    <td>${escapeHtml(r.label || "章节小测")}</td>
                    <td>${r.score} / ${r.total}</td>
                    <td>${pct}%</td>
                  </tr>
                `;
              })
              .join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function jumpTo(chapterId, tabName, cardIndex) {
    clearSearch();
    openChapter(
      chapterId,
      tabName || "map",
      typeof cardIndex === "number" ? cardIndex : undefined
    );
  }

  function renderMistakes() {
    const chFilter = document.getElementById("mistakeChapterFilter").value;
    const typeFilter = document.getElementById("mistakeTypeFilter").value;
    const box = document.getElementById("mistakeListContainer");
    const typeName = { card: "重点卡片", calc: "计算分步", quiz: "小测/模拟考" };

    const list = state.mistakes.filter(m => {
      const chOk = chFilter === "ALL" || String(m.chapter) === chFilter;
      const typeOk = typeFilter === "ALL" || m.type === typeFilter;
      return chOk && typeOk;
    });

    if (!list.length) {
      box.innerHTML = `<p class="muted-text">当前筛选条件下暂无错题，继续保持！</p>`;
      return;
    }

    box.innerHTML = list
      .map(m => {
        const j = m.jump || { chapter: m.chapter || 1, tab: "map" };
        const cIdxArg = typeof j.cardIndex === "number" ? j.cardIndex : "null";
        return `
          <div class="step-item">
            <div>
              <span class="badge b-src">${chapterLabel(m.chapter || 1)}</span>
              <span class="badge b-focus">${typeName[m.type] || "错题"}</span>
              <strong>${escapeHtml(m.title)}</strong>
            </div>
            <div style="font-size:13.5px;margin:6px 0;white-space:pre-line;">${escapeHtml(m.detail)}</div>
            <div class="source-line">来源：${escapeHtml(m.source)}</div>
            <div class="btn-row">
              <button class="btn btn-primary" onclick="App.jumpTo(${j.chapter}, '${j.tab}', ${cIdxArg})">跳回重练</button>
              <button class="btn btn-ok" onclick="App.markMistakeDone('${escapeHtml(m.id)}')">标记已掌握并移出</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function handleSearch() {
    const kw = document.getElementById("globalSearch").value.trim().toLowerCase();
    const box = document.getElementById("searchResultsBox");
    if (!kw) {
      box.hidden = true;
      return;
    }

    const pool = [];
    getLoadedChapterIds().forEach(chId => {
      const ch = getChaptersMap()[chId];
      (ch.mapItems || []).forEach(x => {
        pool.push({
          chapter: chId,
          kind: "章节地图",
          title: x.title,
          text: x.desc,
          src: x.source,
          tab: "map",
          cardIndex: null
        });
      });
      (ch.cards || []).forEach((x, idx) => {
        pool.push({
          chapter: chId,
          kind: "重点卡片",
          title: x.front,
          text: x.back,
          src: x.source,
          tab: "cards",
          cardIndex: idx
        });
      });
      if (ch.calcExercise) {
        ch.calcExercise.steps.forEach(x => {
          pool.push({
            chapter: chId,
            kind: "分步计算",
            title: x.label,
            text: `${x.question} ${x.explanation}`,
            src: ch.calcExercise.source,
            tab: "calc",
            cardIndex: null
          });
        });
      }
      (ch.homeworks || []).forEach(x => {
        pool.push({
          chapter: chId,
          kind: "作业/实例",
          title: x.title,
          text: `${x.question} ${x.originalMaterialAnswer || ""}`,
          src: x.source,
          tab: "hw",
          cardIndex: null
        });
      });
      (ch.quiz || []).forEach(x => {
        pool.push({
          chapter: chId,
          kind: "题库",
          title: x.question,
          text: x.explanation,
          src: x.source,
          tab: "quiz",
          cardIndex: null
        });
      });
    });

    const hits = pool.filter(it =>
      (it.title + " " + it.text + " " + it.src).toLowerCase().includes(kw)
    );
    box.hidden = false;

    if (!hits.length) {
      box.innerHTML = `
        <div class="card-head">
          <strong>全站搜索结果：未在 1~6 章 + 补充模块材料中匹配到 “${escapeHtml(kw)}”</strong>
          <button class="btn btn-ghost" onclick="App.clearSearch()">关闭</button>
        </div>
      `;
      return;
    }

    const shown = hits.slice(0, 25);
    box.innerHTML = `
      <div class="card-head">
        <strong>全站检索到 ${hits.length} 条结果${hits.length > 25 ? "（展示前 25 条）" : ""}（点击直达）</strong>
        <button class="btn btn-ghost" onclick="App.clearSearch()">关闭</button>
      </div>
      ${shown
        .map(h => {
          const cIdxArg = typeof h.cardIndex === "number" ? h.cardIndex : "null";
          return `
            <div class="search-hit" onclick="App.jumpTo(${h.chapter}, '${h.tab}', ${cIdxArg})">
              <span class="badge b-src">${chapterLabel(h.chapter)}</span>
              <span class="badge b-prin">${h.kind}</span>
              <strong>${escapeHtml(h.title)}</strong>
              <div class="muted-text">${escapeHtml(h.text.slice(0, 120))}${h.text.length > 120 ? "..." : ""}</div>
              <div style="font-size:11.5px;color:#64748b;">来源：${escapeHtml(h.src)}</div>
            </div>
          `;
        })
        .join("")}
    `;
  }

  function clearSearch() {
    const input = document.getElementById("globalSearch");
    if (input) input.value = "";
    const box = document.getElementById("searchResultsBox");
    if (box) box.hidden = true;
  }

  function checkInToday() {
    const t = todayStr();
    if (!state.streakDates.includes(t)) {
      state.streakDates.push(t);
      saveState();
      alert(`今日打卡成功！当前已连续学习 ${calcStreakDays()} 天。`);
    } else {
      alert("今天已经打过卡了，继续保持！");
    }
  }

  function saveExamDate(val) {
    state.examDate = val;
    saveState();
  }

  function exportProgress() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `cn-exam-review-progress-${todayStr()}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  function importProgress(ev) {
    const file = ev.target.files && ev.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        state = Object.assign(defaultState(), parsed);
        saveState();
        renderMistakes();
        renderMockHistory();
        alert("进度导入成功！");
      } catch (e) {
        alert("导入失败：JSON 文件格式无效。");
      }
    };
    reader.readAsText(file);
    ev.target.value = "";
  }

  function resetAllProgress() {
    if (!confirm("确定清空当前浏览器的全部复习进度、卡片自评、历史成绩和错题本记录吗？")) return;
    state = defaultState();
    saveState();
    renderMistakes();
    renderMockHistory();
    alert("已清空全部本地进度。");
  }

  window.App = {
    goView,
    openChapter,
    switchChTab,
    setSourceFilter,
    flipCard,
    moveCard,
    jumpCard,
    rateCard,
    stepDemo,
    resetDemo,
    toggleDemoAuto,
    checkCalcStep,
    revealCalcStep,
    toggleHw,
    restartChQuiz,
    submitChQuiz,
    startMockExam,
    submitMockExam,
    jumpTo,
    markMistakeDone: removeMistake,
    renderMistakes,
    clearSearch,
    checkInToday,
    saveExamDate,
    exportProgress,
    importProgress,
    resetAllProgress
  };

  document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("globalSearch");
    if (searchInput) searchInput.addEventListener("input", handleSearch);
    updateHeaderStats();
    renderDashboard();
  });
})();
