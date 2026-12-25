// ==========================================================================
// KK Phonetics + Natural Phonics Interactive App
// ==========================================================================
(function () {
  const PHONEMES = window.PHONEMES || [];
  const MINIMAL_PAIRS = window.MINIMAL_PAIRS || [];
  const PHONEME_AUDIO = window.PHONEME_AUDIO || {};
  const ALPHABET_SOUNDS = window.ALPHABET_SOUNDS || [];
  const PHONICS_STAGES = window.PHONICS_STAGES || [];
  const BLENDER_WORDS = window.BLENDER_WORDS || [];

  const STORAGE_MASTERED = "kk_phonetics_mastered_v2";
  const STORAGE_STAGES = "kk_phonics_stages_v2";

  let masteredSet = new Set();
  let completedStages = new Set();
  try {
    const m = JSON.parse(localStorage.getItem(STORAGE_MASTERED) || "[]");
    if (Array.isArray(m)) masteredSet = new Set(m);
    const s = JSON.parse(localStorage.getItem(STORAGE_STAGES) || "[]");
    if (Array.isArray(s)) completedStages = new Set(s);
  } catch (_) {}

  let activeView = "roadmap";
  let activeStageId = "stage1";
  let activeFilter = "all";
  let selectedPhonemeId = "æ";
  let blenderIndex = 0;

  let speechRate = 1.0;
  let selectedVoiceURI = "";
  let availableVoices = [];
  let currentAudioEl = null;
  let sequenceTimers = [];

  // Recorder state (supports both Chrome webm & iOS Safari mp4)
  let mediaRecorder = null;
  let mediaStream = null;
  let recordedChunks = [];
  let recordedUrl = null;
  let isRecording = false;
  let recorderMessage = "点击「开始录音」跟读，松开或停止后立即回放对比原声。";

  // Quiz state
  let quizCurrent = null;
  let quizAnswered = false;
  let quizTotal = 0;
  let quizCorrect = 0;
  let quizStreak = 0;

  // ========================================================================
  // PWA Service Worker Registration (Offline Support for Subway / Airplane)
  // ========================================================================
  function initPWA() {
    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
      navigator.serviceWorker.register("./sw.js").then(() => {
        const badge = document.getElementById("offline-badge");
        if (badge) {
          badge.classList.remove("hidden");
          badge.classList.add("badge-success");
        }
      }).catch(() => {});
    }
  }

  // ========================================================================
  // Audio Playback (Pure Phoneme MP3 + US English TTS)
  // ========================================================================
  function stopAllAudio() {
    sequenceTimers.forEach(t => clearTimeout(t));
    sequenceTimers = [];
    if (currentAudioEl) {
      try {
        currentAudioEl.pause();
        currentAudioEl.currentTime = 0;
      } catch (_) {}
      currentAudioEl = null;
    }
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  function initVoices() {
    if (!("speechSynthesis" in window)) return;
    const load = () => {
      const voices = window.speechSynthesis.getVoices() || [];
      const novelty = /Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Good News|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Ralph|Kathy|Junior|Fred|Grandma|Grandpa/i;
      const usClean = voices.filter(v => /^en[-_]US/i.test(v.lang) && !novelty.test(v.name));
      const enClean = voices.filter(v => /^en/i.test(v.lang) && !novelty.test(v.name));
      const usAll = voices.filter(v => /^en[-_]US/i.test(v.lang));
      availableVoices = usClean.length ? usClean : (enClean.length ? enClean : usAll);

      const sel = document.getElementById("voice-select");
      if (!sel) return;
      sel.innerHTML = "";
      if (!availableVoices.length) {
        sel.innerHTML = '<option value="">默认美式发音 (en-US)</option>';
        return;
      }
      const preferred = ["Samantha", "Ava", "Zoe", "Nicky", "Aaron", "Google US English", "Aria", "Jenny", "Reed", "Shelley"];
      availableVoices.sort((a, b) => {
        const ia = preferred.findIndex(k => a.name.includes(k));
        const ib = preferred.findIndex(k => b.name.includes(k));
        return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
      });
      availableVoices.forEach(v => {
        const opt = document.createElement("option");
        opt.value = v.voiceURI;
        opt.textContent = v.name;
        sel.appendChild(opt);
      });
      if (!selectedVoiceURI && availableVoices[0]) {
        selectedVoiceURI = availableVoices[0].voiceURI;
        sel.value = selectedVoiceURI;
      }
    };
    load();
    window.speechSynthesis.onvoiceschanged = load;
  }

  window.onVoiceChange = function (uri) {
    selectedVoiceURI = uri;
  };

  window.setSpeed = function (rate) {
    speechRate = rate;
    document.getElementById("speed-normal").classList.toggle("active", rate >= 0.9);
    document.getElementById("speed-slow").classList.toggle("active", rate < 0.9);
  };

  window.playPhoneme = function (id, rateOverride = null, btnEl = null) {
    stopAllAudio();
    const src = PHONEME_AUDIO[id];
    if (!src) {
      const p = PHONEMES.find(x => x.id === id);
      if (p) window.speakText(p.anchor, rateOverride, btnEl);
      return;
    }
    const audio = new Audio(src);
    audio.playbackRate = rateOverride !== null ? rateOverride : (speechRate < 0.9 ? 0.72 : 1.0);
    currentAudioEl = audio;
    if (btnEl) {
      btnEl.classList.add("speaking-ring");
      const done = () => btnEl.classList.remove("speaking-ring");
      audio.addEventListener("ended", done, { once: true });
      audio.addEventListener("error", done, { once: true });
    }
    audio.play().catch(() => {
      if (btnEl) btnEl.classList.remove("speaking-ring");
    });
  };

  window.playPhonemePair = function (idA, idB) {
    stopAllAudio();
    const srcA = PHONEME_AUDIO[idA];
    const srcB = PHONEME_AUDIO[idB];
    if (!srcA || !srcB) return;
    const rate = speechRate < 0.9 ? 0.72 : 1.0;
    const a1 = new Audio(srcA);
    a1.playbackRate = rate;
    currentAudioEl = a1;
    a1.addEventListener("ended", () => {
      const t = setTimeout(() => {
        const a2 = new Audio(srcB);
        a2.playbackRate = rate;
        currentAudioEl = a2;
        a2.play().catch(() => {});
      }, 260);
      sequenceTimers.push(t);
    }, { once: true });
    a1.play().catch(() => {});
  };

  window.speakText = function (text, rateOverride = null, btnEl = null) {
    stopAllAudio();
    const clean = String(text).replace(/-/g, "");
    if (!("speechSynthesis" in window)) return;
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = "en-US";
    utter.rate = rateOverride !== null ? rateOverride : speechRate;
    const voice = availableVoices.find(v => v.voiceURI === selectedVoiceURI);
    if (voice) utter.voice = voice;
    if (btnEl) {
      btnEl.classList.add("speaking-ring");
      utter.onend = () => btnEl.classList.remove("speaking-ring");
      utter.onerror = () => btnEl.classList.remove("speaking-ring");
    }
    window.speechSynthesis.speak(utter);
  };

  window.speakSequence = function (words, rateOverride = null) {
    stopAllAudio();
    if (!("speechSynthesis" in window) || !words.length) return;
    const rate = rateOverride !== null ? rateOverride : speechRate;
    const voice = availableVoices.find(v => v.voiceURI === selectedVoiceURI);
    words.forEach(w => {
      const utter = new SpeechSynthesisUtterance(String(w).replace(/-/g, ""));
      utter.lang = "en-US";
      utter.rate = rate;
      if (voice) utter.voice = voice;
      window.speechSynthesis.speak(utter);
    });
  };

  // ========================================================================
  // Microphone Recorder (Local Playback Comparison, Chrome + iOS Safari)
  // ========================================================================
  function pickRecorderMimeType() {
    if (typeof MediaRecorder === "undefined") return "";
    const candidates = ["audio/mp4", "audio/webm;codecs=opus", "audio/webm", "audio/ogg;codecs=opus"];
    for (const c of candidates) {
      if (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(c)) return c;
    }
    return "";
  }

  function renderRecorderHTML(compareActionJs, compareLabel) {
    return `
      <div class="recorder-row">
        <span style="font-size:12px;font-weight:700;">🎙 麦克风跟读对比（纯本地）</span>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          ${isRecording
            ? `<button class="btn btn-danger btn-sm" onclick="toggleRecording()"><span class="rec-dot"></span> 停止录音</button>`
            : `<button class="btn btn-outline btn-sm" onclick="toggleRecording()">● 开始录音</button>`
          }
          ${recordedUrl ? `<button class="btn btn-primary btn-sm" onclick="playMyRecording()">▶ 听我的录音</button>` : ""}
          ${recordedUrl ? `<button class="btn btn-secondary btn-sm" onclick="${compareActionJs}">▶ ${compareLabel}</button>` : ""}
        </div>
      </div>
      <div class="recorder-status">${recorderMessage}</div>
    `;
  }

  function refreshRecorders() {
    const p = PHONEMES.find(x => x.id === selectedPhonemeId) || PHONEMES[0];
    const htmlDetail = renderRecorderHTML(`playPhoneme('${p.id}')`, "再听原声");
    document.querySelectorAll(".detail-recorder-slot").forEach(el => { el.innerHTML = htmlDetail; });

    const bw = BLENDER_WORDS[blenderIndex];
    const br = document.getElementById("blender-recorder");
    if (br && bw) {
      br.innerHTML = renderRecorderHTML(`speakText('${bw.word}')`, "再听原词");
    }
  }

  window.toggleRecording = async function () {
    if (isRecording && mediaRecorder) {
      mediaRecorder.stop();
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      recorderMessage = "当前地址不支持麦克风（Chrome/Safari 需要在 localhost 或 HTTPS 网页下才能启用录音）。请通过「启动学习.command」或 HTTPS 链接打开。";
      refreshRecorders();
      return;
    }
    try {
      stopAllAudio();
      mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mimeType = pickRecorderMimeType();
      mediaRecorder = mimeType ? new MediaRecorder(mediaStream, { mimeType }) : new MediaRecorder(mediaStream);
      recordedChunks = [];
      mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) recordedChunks.push(e.data);
      };
      mediaRecorder.onstop = () => {
        isRecording = false;
        if (mediaStream) {
          mediaStream.getTracks().forEach(t => t.stop());
          mediaStream = null;
        }
        if (recordedUrl) URL.revokeObjectURL(recordedUrl);
        const blob = new Blob(recordedChunks, { type: mediaRecorder.mimeType || "audio/webm" });
        recordedUrl = URL.createObjectURL(blob);
        recorderMessage = "录音完成！点击「听我的录音」并与原声对比发音差异。";
        refreshRecorders();
      };
      mediaRecorder.start();
      isRecording = true;
      recorderMessage = "正在录音中… 请大声跟读，读完点「停止录音」。";
      refreshRecorders();
    } catch (err) {
      isRecording = false;
      recorderMessage = "未获得麦克风权限，请在浏览器地址栏允许麦克风访问后重试。";
      refreshRecorders();
    }
  };

  window.playMyRecording = function () {
    if (!recordedUrl) return;
    stopAllAudio();
    const audio = new Audio(recordedUrl);
    currentAudioEl = audio;
    audio.play().catch(() => {});
  };

  // ========================================================================
  // Navigation & Progress
  // ========================================================================
  window.switchView = function (view) {
    activeView = view;
    ["roadmap", "chart", "blender", "pairs", "quiz"].forEach(v => {
      document.getElementById(`view-${v}`).classList.toggle("hidden", v !== view);
      document.getElementById(`tab-${v}`).classList.toggle("active", v === view);
    });
    if (view === "quiz" && !quizCurrent) nextQuizQuestion();
    if (view === "blender") renderBlender();
  };

  function updateProgress() {
    const pct = Math.round((masteredSet.size / PHONEMES.length) * 100);
    document.getElementById("progress-bar").style.width = `${pct}%`;
    document.getElementById("progress-text").textContent = `${masteredSet.size}/${PHONEMES.length}`;
    try {
      localStorage.setItem(STORAGE_MASTERED, JSON.stringify([...masteredSet]));
      localStorage.setItem(STORAGE_STAGES, JSON.stringify([...completedStages]));
    } catch (_) {}
  }

  window.toggleMastered = function (id) {
    if (masteredSet.has(id)) masteredSet.delete(id);
    else masteredSet.add(id);
    updateProgress();
    renderChart();
    renderDetail(id, false);
  };

  window.toggleStageDone = function (stageId) {
    if (completedStages.has(stageId)) completedStages.delete(stageId);
    else completedStages.add(stageId);
    updateProgress();
    renderRoadmap();
  };

  // ========================================================================
  // VIEW 1: 5-Stage Phonics Roadmap
  // ========================================================================
  window.selectStage = function (stageId) {
    activeStageId = stageId;
    renderRoadmap();
  };

  function renderRoadmap() {
    const tabsEl = document.getElementById("stage-tabs");
    tabsEl.innerHTML = PHONICS_STAGES.map(st => {
      const done = completedStages.has(st.id);
      return `
        <button class="stage-tab ${st.id === activeStageId ? "active" : ""}" onclick="selectStage('${st.id}')">
          <div class="stage-tab-num">
            <span>${st.num}</span>
            ${done ? `<span style="color:var(--success)">✓ 已学</span>` : ""}
          </div>
          <div class="stage-tab-title">${st.title}</div>
          <div class="stage-tab-sub">${st.shortSub}</div>
        </button>
      `;
    }).join("");

    const stage = PHONICS_STAGES.find(s => s.id === activeStageId) || PHONICS_STAGES[0];
    const isDone = completedStages.has(stage.id);
    const contentEl = document.getElementById("stage-content");

    let bodyHtml = "";
    if (stage.type === "alphabet") {
      bodyHtml = `
        <div class="info-panel" style="margin-top:12px;">
          ${stage.tips.map(t => `<div class="info-text">• ${t}</div>`).join("")}
        </div>
        <div class="alpha-grid">
          ${ALPHABET_SOUNDS.map(a => `
            <div class="alpha-tile ${a.vowel ? "vowel" : ""}">
              <button style="width:100%;display:flex;flex-direction:column;align-items:center;gap:2px;" onclick="playPhoneme('${a.kk}', null, this)" title="听纯音标 [${a.kk}]">
                <span class="alpha-letter">${a.letter}</span>
                <span class="alpha-kk mono">▶ [${a.kk}]</span>
              </button>
              <button class="alpha-word" onclick="speakText('${a.word}', null, this)" title="听例词 ${a.word}">
                ${a.word} · ${a.zh}
              </button>
            </div>
          `).join("")}
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="lesson-grid">
          ${stage.lessons.map(ls => `
            <div class="lesson-card">
              <div class="lesson-card-head">
                <span class="pattern-pill mono">${ls.pattern}</span>
                <div style="display:flex;gap:4px;flex-wrap:wrap;">
                  ${ls.phonemes.map(pid => `
                    <button class="btn btn-outline btn-sm mono" onclick="playPhoneme('${pid}', null, this)" title="听纯音标 [${pid}]">▶ [${pid}]</button>
                  `).join("")}
                </div>
              </div>
              <p class="lesson-rule">${ls.rule}</p>
              <div class="word-chips">
                ${ls.words.map(item => `
                  <button class="word-chip" onclick="speakText('${item.w}', null, this)">
                    <strong>${item.w}</strong>
                    <span class="kk mono">${item.kk}</span>
                    <span style="color:var(--text-muted)">${item.zh}</span>
                  </button>
                `).join("")}
              </div>
            </div>
          `).join("")}
        </div>
      `;
    }

    contentEl.innerHTML = `
      <div class="stage-banner">
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="badge badge-primary">${stage.num}</span>
            <h2 style="margin:0;font-size:17px;">${stage.title}</h2>
          </div>
          <p class="subtitle" style="margin-top:6px;">${stage.goal}</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-secondary btn-sm" onclick="switchView('blender')">去拼读工坊实操 →</button>
          <button class="btn btn-sm ${isDone ? "btn-success" : "btn-outline"}" onclick="toggleStageDone('${stage.id}')">
            ${isDone ? "✓ 本阶段已完成" : "标记本阶段完成"}
          </button>
        </div>
      </div>
      ${bodyHtml}
    `;
  }

  // ========================================================================
  // VIEW 2: 41 KK Phoneme Chart
  // ========================================================================
  const FILTERS = [
    { id: "all", label: "全部 (41)" },
    { id: "monophthong", label: "单元音 (12)" },
    { id: "r_vowel", label: "卷舌音 (2)" },
    { id: "diphthong", label: "双元音 (3)" },
    { id: "voiceless", label: "清辅音 (9)" },
    { id: "voiced", label: "浊辅音 (15)" },
    { id: "unmastered", label: "未掌握" }
  ];

  function renderFilters() {
    document.getElementById("filter-bar").innerHTML = FILTERS.map(f => `
      <button class="filter-pill ${activeFilter === f.id ? "active" : ""}" onclick="setFilter('${f.id}')">${f.label}</button>
    `).join("");
  }

  window.setFilter = function (f) {
    activeFilter = f;
    renderFilters();
    renderChart();
  };

  function renderChart() {
    const groups = [
      { key: "monophthong", title: "单元音 Monophthongs", desc: "12 个核心元音，区分松紧与口型开合" },
      { key: "r_vowel", title: "美式卷舌元音 R-colored Vowels", desc: "2 个美音标志性卷舌元音（重读 / 非重读）" },
      { key: "diphthong", title: "双元音 Diphthongs", desc: "3 个合口双元音，前重后轻自然滑动" },
      { key: "voiceless", title: "清辅音 Voiceless Consonants", desc: "9 个清辅音，发音时声带不振动" },
      { key: "voiced", title: "浊辅音 Voiced Consonants", desc: "15 个浊辅音，发音时声带明显振动" }
    ];
    let html = "";
    let shown = 0;

    groups.forEach(g => {
      if (activeFilter !== "all" && activeFilter !== "unmastered" && activeFilter !== g.key) return;
      let items = PHONEMES.filter(p => p.group === g.key);
      if (activeFilter === "unmastered") items = items.filter(p => !masteredSet.has(p.id));
      if (!items.length) return;
      shown += items.length;

      html += `
        <div class="card group-block">
          <div class="group-head">
            <h3 class="group-title">${g.title}</h3>
            <span class="group-desc">${g.desc}</span>
          </div>
          <div class="phoneme-grid">
            ${items.map(p => `
              <button class="phoneme-tile ${p.id === selectedPhonemeId ? "selected" : ""}" onclick="selectPhoneme('${p.id}', true)">
                <span class="tile-dot" style="background:var(${p.colorVar})"></span>
                ${masteredSet.has(p.id) ? `<span class="tile-check">✓</span>` : ""}
                <span class="tile-sym mono">[${p.symbol}]</span>
                <span class="tile-anchor">${p.anchor}</span>
              </button>
            `).join("")}
          </div>
        </div>
      `;
    });

    if (!shown) {
      html = `<div class="card card-pad" style="text-align:center;padding:32px;"><strong style="color:var(--success)">全部 41 个音标均已掌握！</strong><p class="subtitle">去「综合自测」试试听纯音标辨音吧。</p></div>`;
    }
    document.getElementById("chart-container").innerHTML = html;
  }

  function highlightWord(word, hl) {
    if (!hl) return word;
    const idx = word.toLowerCase().indexOf(hl.toLowerCase());
    if (idx === -1) return word;
    return `${word.slice(0, idx)}<span class="hl-letters">${word.slice(idx, idx + hl.length)}</span>${word.slice(idx + hl.length)}`;
  }

  function renderDetail(id, openSheetOnMobile) {
    const p = PHONEMES.find(x => x.id === id) || PHONEMES[0];
    const isMastered = masteredSet.has(p.id);
    const wordsArg = JSON.stringify(p.examples.map(e => e.word)).replace(/"/g, "&quot;");

    const html = `
      <div class="detail-box">
        <div class="detail-top">
          <div style="display:flex;gap:12px;align-items:center;">
            <button class="detail-play-btn" style="border-color:var(${p.colorVar})" onclick="playPhoneme('${p.id}', null, this)" title="播放纯音标发音">
              <span class="detail-play-sym mono">[${p.symbol}]</span>
              <span class="detail-play-hint">▶ 纯音</span>
            </button>
            <div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <span class="badge">${p.groupLabel}</span>
                <span class="badge">${p.voiced ? "声带振动" : "声带不振动"}</span>
              </div>
              <div style="font-size:14px;font-weight:800;margin-top:5px;">${p.tag}</div>
              <div style="font-size:12px;color:var(--text-muted);">${p.ipaNote} · 示范词 <strong>${p.anchor}</strong> ${p.anchorKk}</div>
            </div>
          </div>
          <button class="btn btn-sm ${isMastered ? "btn-success" : "btn-outline"}" onclick="toggleMastered('${p.id}')">
            ${isMastered ? "✓ 已掌握" : "标记掌握"}
          </button>
        </div>

        <div class="info-panel">
          <div class="info-section">
            <div class="info-label">口型与舌位</div>
            <p class="info-text">${p.mouth}</p>
          </div>
          <div class="info-section">
            <div class="info-label">美式发音诀窍</div>
            <p class="info-text">${p.tip}</p>
          </div>
          <div class="info-section">
            <div class="info-label">常见字母组合</div>
            <p class="info-text mono">${p.spelling}</p>
          </div>
        </div>

        <div class="recorder-box detail-recorder-slot">
          ${renderRecorderHTML(`playPhoneme('${p.id}')`, "再听原声")}
        </div>

        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <span style="font-size:12px;font-weight:700;">美式例词点读</span>
            <button style="font-size:12px;font-weight:600;color:var(--primary);" onclick="speakSequence(${wordsArg})">▶ 连读全部例词</button>
          </div>
          <div class="example-grid">
            ${p.examples.map(ex => `
              <button class="example-btn" onclick="speakText('${ex.word}', null, this)">
                <div>
                  <div style="font-size:14px;font-weight:700;">${highlightWord(ex.word, ex.hl)}</div>
                  <div class="mono" style="font-size:12px;color:var(--text-muted);">${ex.kk} · ${ex.meaning}</div>
                </div>
                <span style="color:var(--primary);font-size:12px;">▶</span>
              </button>
            `).join("")}
          </div>
        </div>

        ${p.confuseWith && p.confuseWith.length ? `
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;padding-top:8px;border-top:1px solid var(--border);">
            <span style="font-size:12px;color:var(--text-muted);">易混音快速切换：</span>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              ${p.confuseWith.map(cid => {
                const target = PHONEMES.find(x => x.id === cid);
                return target ? `<button class="btn btn-secondary btn-sm mono" onclick="selectPhoneme('${cid}', true)">[${target.symbol}] ${target.anchor}</button>` : "";
              }).join("")}
            </div>
          </div>
        ` : ""}
      </div>
    `;

    document.getElementById("detail-panel-desktop").innerHTML = html;
    document.getElementById("detail-panel-mobile").innerHTML = html;
    if (openSheetOnMobile && window.innerWidth < 1024) {
      document.getElementById("mobile-modal").classList.remove("hidden");
    }
  }

  window.closeMobileModal = function () {
    document.getElementById("mobile-modal").classList.add("hidden");
  };

  window.selectPhoneme = function (id, fromUser) {
    selectedPhonemeId = id;
    renderChart();
    renderDetail(id, fromUser);
    if (fromUser && document.getElementById("auto-speak-toggle").checked) {
      window.playPhoneme(id);
    }
  };

  // ========================================================================
  // VIEW 3: Phoneme Blender (逐音素拼读工坊)
  // ========================================================================
  function renderBlender() {
    const item = BLENDER_WORDS[blenderIndex] || BLENDER_WORDS[0];
    const stageEl = document.getElementById("blender-stage");

    stageEl.innerHTML = `
      <span class="badge badge-primary">${item.stage}</span>
      <div style="display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;justify-content:center;">
        <span style="font-size:32px;font-weight:800;letter-spacing:0.03em;">${item.word}</span>
        <span class="mono" style="font-size:16px;color:var(--text-muted);">${item.kk}</span>
        <span style="font-size:14px;color:var(--text-muted);">${item.zh}</span>
      </div>
      <div class="blender-tiles">
        ${item.chunks.map((c, idx) => `
          <button
            id="blend-tile-${idx}"
            class="blend-tile ${c.vowel ? "vowel-tile" : ""} ${c.silent ? "silent-tile" : ""}"
            onclick="${c.silent ? "" : `playPhoneme('${c.p}', null, this)`}"
            title="${c.silent ? "不发音字母" : `点击听纯音标 [${c.p}]`}"
          >
            <span class="blend-grapheme">${c.g}</span>
            <span class="blend-phoneme mono">${c.silent ? "不发音" : `[${c.p}]`}</span>
          </button>
        `).join("")}
      </div>
      <p style="margin:0;font-size:12px;color:var(--text-muted);">拼读规律：${item.rule}</p>
      <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;">
        <button class="btn btn-primary" onclick="runBlendAnimation()">▶ 逐音拼读 → 合读</button>
        <button class="btn btn-secondary" onclick="speakText('${item.word}', null, this)">▶ 直接听整词</button>
      </div>
    `;

    document.getElementById("blender-word-list").innerHTML = BLENDER_WORDS.map((w, i) => `
      <button class="btn btn-sm ${i === blenderIndex ? "btn-primary" : "btn-outline"}" onclick="pickBlenderWord(${i})">${w.word}</button>
    `).join("");

    refreshRecorders();
  }

  window.pickBlenderWord = function (idx) {
    blenderIndex = idx;
    renderBlender();
  };

  window.stepBlender = function (delta) {
    blenderIndex = (blenderIndex + delta + BLENDER_WORDS.length) % BLENDER_WORDS.length;
    renderBlender();
  };

  window.runBlendAnimation = function () {
    stopAllAudio();
    const item = BLENDER_WORDS[blenderIndex];
    if (!item) return;

    const activeChunks = item.chunks.map((c, idx) => ({ ...c, idx })).filter(c => !c.silent && c.p);
    let step = 0;

    function playNext() {
      document.querySelectorAll(".blend-tile").forEach(el => el.classList.remove("active-step"));
      if (step >= activeChunks.length) {
        const t = setTimeout(() => {
          document.querySelectorAll(".blend-tile").forEach(el => el.classList.add("active-step"));
          window.speakText(item.word);
          const t2 = setTimeout(() => {
            document.querySelectorAll(".blend-tile").forEach(el => el.classList.remove("active-step"));
          }, 900);
          sequenceTimers.push(t2);
        }, 260);
        sequenceTimers.push(t);
        return;
      }

      const cur = activeChunks[step];
      const tileEl = document.getElementById(`blend-tile-${cur.idx}`);
      if (tileEl) tileEl.classList.add("active-step");

      const src = PHONEME_AUDIO[cur.p];
      if (src) {
        const audio = new Audio(src);
        audio.playbackRate = speechRate < 0.9 ? 0.78 : 1.0;
        currentAudioEl = audio;
        const advance = () => {
          step += 1;
          const t = setTimeout(playNext, 140);
          sequenceTimers.push(t);
        };
        audio.addEventListener("ended", advance, { once: true });
        audio.addEventListener("error", advance, { once: true });
        audio.play().catch(advance);
      } else {
        step += 1;
        sequenceTimers.push(setTimeout(playNext, 350));
      }
    }
    playNext();
  };

  // ========================================================================
  // VIEW 4: Minimal Pairs
  // ========================================================================
  function renderPairs() {
    document.getElementById("pairs-container").innerHTML = MINIMAL_PAIRS.map((g, gi) => {
      const m = g.title.match(/\[([^\]]+)\]\s*vs\s*\[([^\]]+)\]/);
      const idA = m ? m[1] : "";
      const idB = m ? m[2] : "";
      return `
        <div class="card card-pad" style="display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
            <div>
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <strong class="mono" style="font-size:15px;">${g.title}</strong>
                ${idA && idB ? `
                  <button class="btn btn-outline btn-sm mono" onclick="playPhoneme('${idA}', null, this)">▶ [${idA}]</button>
                  <button class="btn btn-outline btn-sm mono" onclick="playPhoneme('${idB}', null, this)">▶ [${idB}]</button>
                  <button class="btn btn-primary btn-sm" onclick="playPhonemePair('${idA}', '${idB}')">纯音对比</button>
                ` : ""}
              </div>
              <div style="font-size:12px;color:var(--text-muted);margin-top:3px;">${g.subtitle}</div>
            </div>
            <button class="btn btn-secondary btn-sm" onclick="playPairGroup(${gi})">▶ 例词连读</button>
          </div>
          <div class="info-panel" style="padding:8px 10px;"><p class="info-text">${g.tip}</p></div>
          <div style="display:flex;flex-direction:column;gap:6px;">
            ${g.pairs.map(pr => `
              <div class="pair-row">
                <button class="example-btn" onclick="speakText('${pr.a.word}', null, this)">
                  <div>
                    <div style="font-weight:700;">${pr.a.word}</div>
                    <div class="mono" style="font-size:12px;color:var(--text-muted);">${pr.a.kk} ${pr.a.zh}</div>
                  </div>
                  <span style="color:var(--primary)">▶</span>
                </button>
                <button class="btn btn-secondary btn-sm" style="padding:0;" onclick="speakSequence(['${pr.a.word}', '${pr.b.word}'])" title="对比连读">⇄</button>
                <button class="example-btn" onclick="speakText('${pr.b.word}', null, this)">
                  <div>
                    <div style="font-weight:700;">${pr.b.word}</div>
                    <div class="mono" style="font-size:12px;color:var(--text-muted);">${pr.b.kk} ${pr.b.zh}</div>
                  </div>
                  <span style="color:var(--primary)">▶</span>
                </button>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }).join("");
  }

  window.playPairGroup = function (idx) {
    const g = MINIMAL_PAIRS[idx];
    if (!g) return;
    const words = [];
    g.pairs.forEach(p => words.push(p.a.word, p.b.word));
    window.speakSequence(words);
  };

  // ========================================================================
  // VIEW 5: Quiz (Pure Phoneme + Word + Spelling Dictation)
  // ========================================================================
  const CONFUSING_IDS = ["i", "ɪ", "e", "ɛ", "æ", "ɑ", "ɔ", "u", "ʊ", "ʌ", "ɝ", "ɚ", "θ", "ð", "v", "w", "n", "ŋ", "l", "r"];

  function getQuizPool() {
    const scope = document.getElementById("quiz-scope").value;
    if (scope === "vowels") return PHONEMES.filter(p => ["monophthong", "r_vowel", "diphthong"].includes(p.group));
    if (scope === "consonants") return PHONEMES.filter(p => ["voiceless", "voiced"].includes(p.group));
    if (scope === "confusing") return PHONEMES.filter(p => CONFUSING_IDS.includes(p.id));
    return PHONEMES;
  }

  window.nextQuizQuestion = function () {
    const mode = document.getElementById("quiz-mode").value;
    const scopeEl = document.getElementById("quiz-scope");
    scopeEl.classList.toggle("hidden", mode === "spell");

    const fb = document.getElementById("quiz-feedback");
    fb.classList.add("hidden");
    const optEl = document.getElementById("quiz-options");
    const spellForm = document.getElementById("spell-form");
    const hintBtn = document.getElementById("quiz-hint-btn");
    quizAnswered = false;

    if (mode === "spell") {
      const item = BLENDER_WORDS[Math.floor(Math.random() * BLENDER_WORDS.length)];
      quizCurrent = { mode: "spell", item, hintShown: false };
      document.getElementById("quiz-prompt-hint").textContent = "听美式发音，根据自然拼读规律拼写出这个单词";
      document.getElementById("quiz-word-display").innerHTML = `<span class="mono" style="color:var(--primary)">${"_ ".repeat(item.word.length).trim()}</span>`;
      document.getElementById("quiz-meaning-display").textContent = `中文释义：${item.zh}（${item.stage}）`;
      optEl.classList.add("hidden");
      spellForm.classList.remove("hidden");
      hintBtn.classList.remove("hidden");
      const inp = document.getElementById("spell-input");
      inp.value = "";
      inp.disabled = false;
      inp.focus();
      window.speakText(item.word, 1.0);
      return;
    }

    optEl.classList.remove("hidden");
    spellForm.classList.add("hidden");
    hintBtn.classList.add("hidden");

    const pool = getQuizPool();
    const target = pool[Math.floor(Math.random() * pool.length)];
    const ex = target.examples[Math.floor(Math.random() * target.examples.length)];
    const distractors = new Set();
    (target.confuseWith || []).forEach(cid => {
      if (cid !== target.id && PHONEMES.some(p => p.id === cid)) distractors.add(cid);
    });
    const others = pool.filter(p => p.id !== target.id);
    while (distractors.size < 3 && others.length > distractors.size) {
      const pick = others[Math.floor(Math.random() * others.length)];
      if (pick.id !== target.id) distractors.add(pick.id);
    }
    const options = [target, ...[...distractors].slice(0, 3).map(id => PHONEMES.find(p => p.id === id))];
    for (let i = options.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [options[i], options[j]] = [options[j], options[i]];
    }

    quizCurrent = { mode, target, ex, options };
    if (mode === "phoneme") {
      document.getElementById("quiz-prompt-hint").textContent = "仔细听这段纯音标独立发音，选出对应的 KK 音标";
      document.getElementById("quiz-word-display").innerHTML = `<span class="mono" style="color:var(--primary)">[ ? ]</span>`;
      document.getElementById("quiz-meaning-display").textContent = `提示：属于「${target.groupLabel}」`;
      window.playPhoneme(target.id, 1.0);
    } else {
      document.getElementById("quiz-prompt-hint").textContent = "听美式例词发音并观察高亮字母，选出对应的 KK 音标";
      document.getElementById("quiz-word-display").innerHTML = highlightWord(ex.word, ex.hl);
      document.getElementById("quiz-meaning-display").textContent = `中文释义：${ex.meaning}`;
      window.speakText(ex.word, 1.0);
    }

    optEl.innerHTML = options.map(opt => `
      <button id="qopt-${opt.id}" class="quiz-opt" onclick="answerQuiz('${opt.id}')">
        <div class="mono" style="font-size:20px;font-weight:800;">[${opt.symbol}]</div>
        <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${opt.groupLabel}</div>
      </button>
    `).join("");
  };

  window.replayQuizAudio = function (rate) {
    if (!quizCurrent) return;
    if (quizCurrent.mode === "phoneme") window.playPhoneme(quizCurrent.target.id, rate);
    else if (quizCurrent.mode === "spell") window.speakText(quizCurrent.item.word, rate);
    else window.speakText(quizCurrent.ex.word, rate);
  };

  window.toggleSpellHint = function () {
    if (!quizCurrent || quizCurrent.mode !== "spell") return;
    document.getElementById("quiz-meaning-display").textContent =
      `中文释义：${quizCurrent.item.zh} · 音标提示：${quizCurrent.item.kk}`;
  };

  function updateQuizScore(isCorrect) {
    quizTotal += 1;
    if (isCorrect) {
      quizCorrect += 1;
      quizStreak += 1;
    } else {
      quizStreak = 0;
    }
    document.getElementById("quiz-total").textContent = quizTotal;
    document.getElementById("quiz-acc").textContent = `${Math.round((quizCorrect / quizTotal) * 100)}%`;
    document.getElementById("quiz-streak").textContent = quizStreak;
  }

  window.submitSpelling = function (e) {
    e.preventDefault();
    if (quizAnswered || !quizCurrent || quizCurrent.mode !== "spell") return;
    const inp = document.getElementById("spell-input");
    const val = inp.value.trim().toLowerCase();
    if (!val) return;

    quizAnswered = true;
    inp.disabled = true;
    const item = quizCurrent.item;
    const isCorrect = val === item.word.toLowerCase();
    updateQuizScore(isCorrect);

    document.getElementById("quiz-word-display").textContent = item.word;
    const fb = document.getElementById("quiz-feedback");
    fb.className = `feedback-box ${isCorrect ? "ok" : "err"}`;
    fb.innerHTML = `
      <div style="font-weight:800;margin-bottom:4px;">
        ${isCorrect ? "✓ 拼写完全正确！" : `✕ 正确拼写是：${item.word}`}
        <span class="mono" style="font-weight:600;margin-left:6px;">${item.kk}</span>
      </div>
      <div style="margin-bottom:6px;">拼读拆解：${item.chunks.map(c => `<span class="badge mono" style="margin-right:4px;">${c.g} → ${c.silent ? "不发音" : `[${c.p}]`}</span>`).join("")}</div>
      <div style="color:var(--text-muted);">规律：${item.rule}</div>
    `;
  };

  window.answerQuiz = function (chosenId) {
    if (quizAnswered || !quizCurrent) return;
    quizAnswered = true;
    const isCorrect = chosenId === quizCurrent.target.id;
    updateQuizScore(isCorrect);

    quizCurrent.options.forEach(opt => {
      const btn = document.getElementById(`qopt-${opt.id}`);
      if (!btn) return;
      btn.disabled = true;
      if (opt.id === quizCurrent.target.id) btn.classList.add("correct");
      else if (opt.id === chosenId && !isCorrect) btn.classList.add("wrong");
      else btn.style.opacity = "0.5";
    });

    const fb = document.getElementById("quiz-feedback");
    fb.className = `feedback-box ${isCorrect ? "ok" : "err"}`;
    fb.innerHTML = `
      <div style="font-weight:800;margin-bottom:4px;">
        ${isCorrect ? "✓ 回答正确！" : `✕ 正确答案是 [${quizCurrent.target.symbol}]`}
        <span class="mono" style="font-weight:600;margin-left:6px;">${quizCurrent.ex.word} ${quizCurrent.ex.kk}</span>
      </div>
      <div style="color:var(--text-muted);margin-bottom:4px;">${quizCurrent.target.mouth}</div>
      <div style="color:var(--text-muted);"><strong>诀窍：</strong>${quizCurrent.target.tip}</div>
    `;
  };

  // ========================================================================
  // Boot
  // ========================================================================
  initPWA();
  initVoices();
  window.setSpeed(1.0);
  updateProgress();
  renderRoadmap();
  renderFilters();
  renderChart();
  renderDetail(selectedPhonemeId, false);
  renderPairs();
  window.switchView("roadmap");
})();
