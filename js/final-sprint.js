// 最后冲刺模块交互引擎（与第 1~6 章及补充模块完全独立）
window.FinalSprint = (function () {
  const MISTAKE_KEY = "cn_final_sprint_mistakes_v1";
  const STATS_KEY = "cn_final_sprint_stats_v1";

  let initialized = false;
  let allQuestions = [];
  let currentList = [];
  let currentIndex = 0;
  let chapterFilter = "ALL"; // ALL | 1..6 | DOUBT
  let mode = "order"; // order | random | mistakes
  let answeredMap = {}; // { [qid]: { selected, correct } }
  let mistakesSet = new Set();

  // 计时器
  let timerEnabled = false;
  let timerSeconds = 0;
  let timerId = null;

  function loadStorage() {
    try {
      const rawM = localStorage.getItem(MISTAKE_KEY);
      if (rawM) {
        const arr = JSON.parse(rawM);
        if (Array.isArray(arr)) mistakesSet = new Set(arr);
      }
      const rawS = localStorage.getItem(STATS_KEY);
      if (rawS) {
        const obj = JSON.parse(rawS);
        if (obj && typeof obj === "object") answeredMap = obj;
      }
    } catch (e) {
      // ignore storage errors
    }
  }

  function saveMistakes() {
    try {
      localStorage.setItem(MISTAKE_KEY, JSON.stringify(Array.from(mistakesSet)));
    } catch (e) {}
  }

  function saveStats() {
    try {
      localStorage.setItem(STATS_KEY, JSON.stringify(answeredMap));
    } catch (e) {}
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function buildList() {
    let base = allQuestions.slice();
    if (chapterFilter === "DOUBT") {
      base = base.filter(q => q.doubt);
    } else if (chapterFilter !== "ALL") {
      const ch = Number(chapterFilter);
      base = base.filter(q => q.chapter === ch);
    }

    if (mode === "mistakes") {
      base = base.filter(q => mistakesSet.has(q.id));
    } else if (mode === "random") {
      base = shuffle(base);
    }

    currentList = base;
    currentIndex = 0;
  }

  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function updateTimerDisplay() {
    const el = document.getElementById("sprintTimerText");
    if (el) el.textContent = formatTime(timerSeconds);
  }

  function startTimer() {
    stopTimer();
    timerId = setInterval(() => {
      timerSeconds += 1;
      updateTimerDisplay();
    }, 1000);
  }

  function stopTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function toggleTimer(enabled) {
    timerEnabled = enabled;
    const box = document.getElementById("sprintTimerBox");
    if (box) box.style.display = enabled ? "inline-flex" : "none";
    if (enabled) {
      startTimer();
    } else {
      stopTimer();
    }
  }

  function resetTimer() {
    timerSeconds = 0;
    updateTimerDisplay();
    if (timerEnabled) startTimer();
  }

  function renderHeaderStats() {
    const total = allQuestions.length;
    const answeredCount = Object.keys(answeredMap).length;
    const correctCount = Object.values(answeredMap).filter(x => x.correct).length;
    const acc = answeredCount ? Math.round((correctCount / answeredCount) * 100) : 0;

    const elTotal = document.getElementById("sprintStatTotal");
    const elDone = document.getElementById("sprintStatDone");
    const elAcc = document.getElementById("sprintStatAcc");
    const elMis = document.getElementById("sprintStatMistakes");

    if (elTotal) elTotal.textContent = `${total} 题`;
    if (elDone) elDone.textContent = `${answeredCount} / ${total}`;
    if (elAcc) elAcc.textContent = `${acc}%`;
    if (elMis) elMis.textContent = `${mistakesSet.size} 题`;
  }

  function renderQuestion() {
    const container = document.getElementById("sprintQuestionBox");
    const navGrid = document.getElementById("sprintNavGrid");
    if (!container) return;

    renderHeaderStats();

    if (!currentList.length) {
      container.innerHTML = `
        <div class="sprint-empty">
          <p>${mode === "mistakes" ? "当前筛选范围内没有错题，继续保持！" : "当前筛选条件下暂无题目。"}</p>
        </div>
      `;
      if (navGrid) navGrid.innerHTML = "";
      return;
    }

    const q = currentList[currentIndex];
    const record = answeredMap[q.id];
    const isMistake = mistakesSet.has(q.id);

    const optsHtml = ["A", "B", "C", "D"].map(key => {
      let cls = "sprint-opt";
      if (record) {
        if (key === q.answer || (q.altAnswer && key === q.altAnswer)) {
          cls += " is-correct";
        } else if (record.selected === key && !record.correct) {
          cls += " is-wrong";
        }
      }
      return `
        <button class="${cls}" onclick="FinalSprint.selectOption('${key}')" ${record ? "disabled" : ""}>
          <span class="opt-key">${key}.</span>
          <span class="opt-text">${escapeHtml(q.options[key] || "")}</span>
        </button>
      `;
    }).join("");

    let feedbackHtml = "";
    if (record) {
      const statusText = record.correct ? "✅ 回答正确" : `❌ 回答错误（你选了 ${record.selected}）`;
      const ansText = q.altAnswer ? `${q.answer} 或 ${q.altAnswer}` : q.answer;
      feedbackHtml = `
        <div class="sprint-feedback ${record.correct ? "fb-ok" : "fb-err"}">
          <div class="fb-head">
            <strong>${statusText}</strong>
            <span>正确答案：<strong>${ansText}</strong></span>
          </div>
          <p class="fb-expl">${escapeHtml(q.explanation)}</p>
          ${q.doubt ? `<div class="fb-doubt">⚠️ <strong>存疑题提示：</strong>本题教材口径与题库意图可能存在分歧，解析中已写明两种口径，请结合题干字面理解。</div>` : ""}
        </div>
      `;
    }

    container.innerHTML = `
      <div class="sprint-q-meta">
        <span class="badge b-focus">${escapeHtml(q.chapterName)}</span>
        <span class="badge b-src">原题号 ${q.id}</span>
        ${q.doubt ? `<span class="badge b-pending">存疑 · 双口径</span>` : ""}
        <span class="muted-text" style="margin-left:auto;">第 ${currentIndex + 1} / ${currentList.length} 题</span>
      </div>
      <div class="sprint-q-text">${escapeHtml(q.question)}</div>
      <div class="sprint-opts">${optsHtml}</div>
      ${feedbackHtml}
      <div class="sprint-q-actions">
        <button class="btn btn-ghost" onclick="FinalSprint.prev()" ${currentIndex === 0 ? "disabled" : ""}>上一题</button>
        ${record ? `<button class="btn btn-ghost" onclick="FinalSprint.redoCurrent()">重做本题</button>` : ""}
        ${isMistake ? `<button class="btn btn-ghost" onclick="FinalSprint.removeMistake(${q.id})">移出错题本</button>` : ""}
        <button class="btn btn-primary" style="margin-left:auto;" onclick="FinalSprint.next()" ${currentIndex >= currentList.length - 1 ? "disabled" : ""}>下一题</button>
      </div>
    `;

    if (navGrid) {
      navGrid.innerHTML = currentList.map((item, idx) => {
        const rec = answeredMap[item.id];
        let cls = "sprint-dot";
        if (idx === currentIndex) cls += " is-current";
        if (rec) cls += rec.correct ? " is-ok" : " is-err";
        return `<button class="${cls}" onclick="FinalSprint.jump(${idx})" title="原题号 ${item.id}">${item.id}</button>`;
      }).join("");
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function selectOption(key) {
    const q = currentList[currentIndex];
    if (!q || answeredMap[q.id]) return;
    const isCorrect = key === q.answer || (q.altAnswer && key === q.altAnswer);
    answeredMap[q.id] = { selected: key, correct: isCorrect };
    if (!isCorrect) {
      mistakesSet.add(q.id);
      saveMistakes();
    }
    saveStats();
    renderQuestion();
  }

  function redoCurrent() {
    const q = currentList[currentIndex];
    if (!q) return;
    delete answeredMap[q.id];
    saveStats();
    renderQuestion();
  }

  function removeMistake(qid) {
    mistakesSet.delete(qid);
    saveMistakes();
    if (mode === "mistakes") {
      buildList();
    }
    renderQuestion();
  }

  function clearMistakes() {
    if (!confirm("确定清空「最后冲刺」错题本吗？（不影响第 1~6 章与补充模块的错题本）")) return;
    mistakesSet.clear();
    saveMistakes();
    if (mode === "mistakes") buildList();
    renderQuestion();
  }

  function resetStats() {
    if (!confirm("确定清空「最后冲刺」刷题记录吗？（不影响旧模块进度）")) return;
    answeredMap = {};
    saveStats();
    renderQuestion();
  }

  function setChapter(val) {
    chapterFilter = val;
    buildList();
    renderQuestion();
  }

  function setMode(val) {
    mode = val;
    buildList();
    renderQuestion();
  }

  function prev() {
    if (currentIndex > 0) {
      currentIndex -= 1;
      renderQuestion();
    }
  }

  function next() {
    if (currentIndex < currentList.length - 1) {
      currentIndex += 1;
      renderQuestion();
    }
  }

  function jump(idx) {
    if (idx >= 0 && idx < currentList.length) {
      currentIndex = idx;
      renderQuestion();
    }
  }

  function onEnter() {
    if (!initialized) {
      allQuestions = Array.isArray(window.FINAL_SPRINT_DATA) ? window.FINAL_SPRINT_DATA : [];
      loadStorage();
      buildList();
      initialized = true;
    }
    renderQuestion();
  }

  return {
    onEnter,
    selectOption,
    redoCurrent,
    removeMistake,
    clearMistakes,
    resetStats,
    setChapter,
    setMode,
    prev,
    next,
    jump,
    toggleTimer,
    resetTimer,
  };
})();
