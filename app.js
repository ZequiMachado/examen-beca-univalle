/**
 * Lógica principal del Examen Virtual de Optación a Beca Académica
 * Facultad de Ingeniería — Universidad Privada del Valle (UNIVALLE)
 */

(function () {
  "use strict";

  const CONFIG = window.EXAM_CONFIG;
  const QUESTIONS = window.EXAM_QUESTIONS;

  // Permite personalizar el nombre del postulante por URL (?postulante=Nombre+Apellido)
  // manteniendo "Santiago Machado Lague" como valor predeterminado.
  function resolveApplicantName() {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = (params.get("postulante") || "").trim();
    return fromUrl.length >= 3 ? fromUrl : CONFIG.defaultApplicantName;
  }

  // Estado de la aplicación
  const state = {
    applicantName: resolveApplicantName(),
    gmail: "",
    career: "Facultad de Ingeniería (Cualquier Ingeniería)",
    cameraReady: false,
    micReady: false,
    simulatedMedia: false,
    rulesAccepted: false,
    videoStream: null,
    audioStream: null,
    audioCtx: null,
    micAnimFrame: null,

    examActive: false,
    examFinished: false,
    disqualified: false,
    disqualifiedReason: "",
    startTime: null,
    endTime: null,
    remainingSeconds: CONFIG.durationSeconds,
    timerInterval: null,
    screenCheckInterval: null,

    currentIndex: 0,
    answers: {}, // { [questionId]: "A"|"B"|"C"|"D"|"E" }
    flagged: new Set(),

    strikes: 0,
    lastStrikeAt: 0,
    incidents: [],
    lastResult: null
  };

  // Referencias DOM
  const $ = (id) => document.getElementById(id);

  const screens = {
    login: $("screen-login"),
    security: $("screen-security"),
    exam: $("screen-exam"),
    results: $("screen-results")
  };

  // ==================== INICIALIZACIÓN ====================
  function init() {
    populateCareerSelect();
    bindLoginEvents();
    bindSecurityEvents();
    bindExamEvents();
    bindResultEvents();
    checkMultiScreen(false);
  }

  function populateCareerSelect() {
    const sel = $("career-select");
    CONFIG.careers.forEach((c) => {
      const opt = document.createElement("option");
      opt.value = c;
      opt.textContent = c;
      sel.appendChild(opt);
    });
  }

  function showScreen(name) {
    Object.values(screens).forEach((el) => el.classList.remove("active"));
    screens[name].classList.add("active");
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // ==================== PANTALLA 1: LOGIN GMAIL ====================
  function bindLoginEvents() {
    const form = $("login-form");
    const gmailInput = $("gmail-input");
    const gmailError = $("gmail-error");

    gmailInput.addEventListener("input", () => {
      gmailError.textContent = "";
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const rawEmail = gmailInput.value.trim().toLowerCase();
      const gmailRegex = /^[a-z0-9._%+-]+@gmail\.com$/;

      if (!rawEmail) {
        gmailError.textContent = "Por favor, ingresa tu cuenta de correo Gmail para continuar.";
        gmailInput.focus();
        return;
      }

      if (!gmailRegex.test(rawEmail)) {
        gmailError.textContent = "Debes ingresar una cuenta válida terminada en @gmail.com (ej. santiago.machado@gmail.com).";
        gmailInput.focus();
        return;
      }

      state.gmail = rawEmail;
      state.career = $("career-select").value;
      enterSecurityScreen();
    });
  }

  // ==================== PANTALLA 2: BIENVENIDA Y SEGURIDAD ====================
  function enterSecurityScreen() {
    $("welcome-applicant-title").textContent = `¡Bienvenido: ${state.applicantName}!`;
    $("applicant-gmail-pill").textContent = state.gmail;
    $("applicant-career-pill").textContent = state.career;
    $("agreement-name").textContent = state.applicantName;
    updateStartButtonState();
    checkMultiScreen(false);
    showScreen("security");
  }

  function bindSecurityEvents() {
    $("btn-back-login").addEventListener("click", () => {
      stopAllMedia();
      showScreen("login");
    });

    $("btn-enable-camera").addEventListener("click", enableCamera);
    $("btn-enable-mic").addEventListener("click", enableMicrophone);

    $("accept-rules-checkbox").addEventListener("change", (e) => {
      state.rulesAccepted = e.target.checked;
      updateStartButtonState();
    });

    $("btn-enable-sim-mode").addEventListener("click", () => {
      state.simulatedMedia = true;
      state.cameraReady = true;
      state.micReady = true;

      $("camera-placeholder").textContent = "Cámara verificada (Modo Prueba Técnica)";
      $("camera-status-badge").textContent = "Modo Prueba";
      $("camera-status-badge").className = "status-badge status-ok";
      $("check-camera-card").classList.add("verified");
      $("camera-error").textContent = "";

      $("mic-hint").textContent = "Micrófono verificado (Modo Prueba Técnica)";
      $("mic-status-badge").textContent = "Modo Prueba";
      $("mic-status-badge").className = "status-badge status-ok";
      $("check-mic-card").classList.add("verified");
      $("mic-error").textContent = "";

      updateStartButtonState();
    });

    $("btn-start-exam").addEventListener("click", startExam);
  }

  async function enableCamera() {
    const errEl = $("camera-error");
    const btn = $("btn-enable-camera");
    errEl.textContent = "";

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      errEl.textContent = "Tu navegador no permite acceso a la cámara en este contexto (usa http://localhost o HTTPS).";
      $("simulation-fallback").classList.remove("hidden");
      return;
    }

    btn.disabled = true;
    btn.textContent = "Solicitando permiso de cámara...";

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: "user" },
        audio: false
      });

      if (state.videoStream) {
        state.videoStream.getTracks().forEach((t) => t.stop());
      }
      state.videoStream = stream;
      state.cameraReady = true;

      const setupVideo = $("setup-video");
      setupVideo.srcObject = stream;
      $("camera-placeholder").classList.add("hidden");
      $("camera-status-badge").textContent = "Cámara activa";
      $("camera-status-badge").className = "status-badge status-ok";
      $("check-camera-card").classList.add("verified");
      btn.textContent = "Cámara habilitada correctamente";
    } catch (err) {
      btn.disabled = false;
      btn.textContent = "Reintentar habilitar cámara";
      errEl.textContent = mapMediaError(err, "cámara");
      $("simulation-fallback").classList.remove("hidden");
    }

    updateStartButtonState();
  }

  async function enableMicrophone() {
    const errEl = $("mic-error");
    const btn = $("btn-enable-mic");
    errEl.textContent = "";

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      errEl.textContent = "Tu navegador no permite acceso al micrófono en este contexto (usa http://localhost o HTTPS).";
      $("simulation-fallback").classList.remove("hidden");
      return;
    }

    btn.disabled = true;
    btn.textContent = "Solicitando permiso de micrófono...";

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });

      if (state.audioStream) {
        state.audioStream.getTracks().forEach((t) => t.stop());
      }
      state.audioStream = stream;
      state.micReady = true;

      startMicVisualizer(stream);

      $("mic-status-badge").textContent = "Micrófono activo";
      $("mic-status-badge").className = "status-badge status-ok";
      $("mic-hint").textContent = "Audio detectado — Micrófono listo para la supervisión";
      $("check-mic-card").classList.add("verified");
      btn.textContent = "Micrófono habilitado correctamente";
    } catch (err) {
      btn.disabled = false;
      btn.textContent = "Reintentar habilitar micrófono";
      errEl.textContent = mapMediaError(err, "micrófono");
      $("simulation-fallback").classList.remove("hidden");
    }

    updateStartButtonState();
  }

  function startMicVisualizer(stream) {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      state.audioCtx = new AudioCtx();
      const source = state.audioCtx.createMediaStreamSource(stream);
      const analyser = state.audioCtx.createAnalyser();
      analyser.fftSize = 64;
      source.connect(analyser);

      const data = new Uint8Array(analyser.frequencyBinCount);
      const barsContainer = $("mic-bars");
      const bars = Array.from(barsContainer.querySelectorAll("span"));
      barsContainer.classList.add("active");

      const tick = () => {
        if (!state.audioStream) return;
        analyser.getByteFrequencyData(data);
        bars.forEach((bar, i) => {
          const val = data[i + 1] || 0;
          const height = Math.max(8, Math.min(52, Math.round((val / 255) * 52) + 8));
          bar.style.height = `${height}px`;
        });
        state.micAnimFrame = requestAnimationFrame(tick);
      };
      tick();
    } catch (_) {
      // Visualizador opcional; el micrófono ya está habilitado.
    }
  }

  function mapMediaError(err, deviceLabel) {
    if (!err) return `No se pudo acceder a tu ${deviceLabel}.`;
    if (err.name === "NotAllowedError" || err.name === "PermissionDeniedError") {
      return `Permiso denegado para ${deviceLabel}. Autorízalo desde el ícono de candado/cámara en la barra de direcciones.`;
    }
    if (err.name === "NotFoundError" || err.name === "DevicesNotFoundError") {
      return `No se detectó ningún dispositivo de ${deviceLabel} conectado en este equipo.`;
    }
    if (err.name === "NotReadableError") {
      return `Tu ${deviceLabel} está siendo utilizado por otra aplicación. Ciérrala e intenta nuevamente.`;
    }
    return `No se pudo activar tu ${deviceLabel} (${err.name || "Error"}).`;
  }

  function checkMultiScreen(triggerStrikeIfExtended) {
    const isExtended = typeof window.screen !== "undefined" && window.screen.isExtended === true;
    const badge = $("screen-status-badge");
    const warn = $("multiscreen-warning");
    const monScreen = $("mon-screen");

    if (isExtended) {
      if (badge) {
        badge.textContent = "Pantalla adicional detectada";
        badge.className = "status-badge status-warn";
      }
      if (warn) warn.classList.remove("hidden");
      if (monScreen) {
        monScreen.textContent = "DETECTADA";
        monScreen.className = "text-danger";
      }
      if (triggerStrikeIfExtended && state.examActive && !state.examFinished) {
        registerSecurityStrike(
          "Se detectó una pantalla adicional o monitor extendido conectado durante la evaluación."
        );
      }
    } else {
      if (badge) {
        badge.textContent = "Pantalla única verificada";
        badge.className = "status-badge status-ok";
      }
      if (warn) warn.classList.add("hidden");
      if (monScreen) {
        monScreen.textContent = "No detectadas";
        monScreen.className = "text-ok";
      }
    }
  }

  function updateStartButtonState() {
    const ready = state.cameraReady && state.micReady && state.rulesAccepted;
    $("btn-start-exam").disabled = !ready;
  }

  // ==================== PANTALLA 3: EXAMEN EN CURSO ====================
  function startExam() {
    state.examActive = true;
    state.examFinished = false;
    state.disqualified = false;
    state.disqualifiedReason = "";
    state.startTime = new Date();
    state.endTime = null;
    state.remainingSeconds = CONFIG.durationSeconds;
    state.currentIndex = 0;
    state.answers = {};
    state.flagged = new Set();
    state.strikes = 0;
    state.lastStrikeAt = 0;
    state.incidents = [];

    $("exam-candidate-label").textContent = `${state.applicantName} • ${state.gmail}`;

    // Conectar video al monitor PiP del examen
    const examVideo = $("exam-video");
    const simBadge = $("exam-video-sim");
    if (state.videoStream) {
      examVideo.srcObject = state.videoStream;
      examVideo.classList.remove("hidden");
      simBadge.classList.add("hidden");
    } else {
      examVideo.classList.add("hidden");
      simBadge.classList.remove("hidden");
    }

    updateProctoringHud();
    buildNavGrid();
    renderQuestion(0);
    showScreen("exam");

    // Intentar modo pantalla completa para reforzar la supervisión
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    }

    // Iniciar temporizador de 2 horas
    updateTimerDisplay();
    state.timerInterval = setInterval(() => {
      state.remainingSeconds -= 1;
      updateTimerDisplay();
      if (state.remainingSeconds <= 0) {
        finishExam(false, "El tiempo límite de 2 horas ha concluido.");
      }
    }, 1000);

    // Activar listeners antifraude (con breve periodo de gracia de 1.5s por el cambio a fullscreen)
    setTimeout(() => {
      if (state.examActive) {
        attachAntiCheatListeners();
        state.screenCheckInterval = setInterval(() => checkMultiScreen(true), 8000);
      }
    }, 1500);
  }

  function bindExamEvents() {
    $("btn-prev").addEventListener("click", () => {
      if (state.currentIndex > 0) renderQuestion(state.currentIndex - 1);
    });

    $("btn-next").addEventListener("click", () => {
      if (state.currentIndex < QUESTIONS.length - 1) {
        renderQuestion(state.currentIndex + 1);
      } else {
        openFinishModal();
      }
    });

    $("btn-clear-choice").addEventListener("click", () => {
      const q = QUESTIONS[state.currentIndex];
      delete state.answers[q.id];
      renderQuestion(state.currentIndex);
    });

    $("btn-flag-question").addEventListener("click", () => {
      const q = QUESTIONS[state.currentIndex];
      if (state.flagged.has(q.id)) {
        state.flagged.delete(q.id);
      } else {
        state.flagged.add(q.id);
      }
      renderQuestion(state.currentIndex);
    });

    $("btn-open-finish").addEventListener("click", openFinishModal);
    $("btn-cancel-finish").addEventListener("click", () => {
      $("modal-finish").classList.add("hidden");
    });
    $("btn-confirm-finish").addEventListener("click", () => {
      $("modal-finish").classList.add("hidden");
      finishExam(false, "");
    });

    $("btn-ack-warning").addEventListener("click", () => {
      $("modal-security-warning").classList.add("hidden");
      $("mon-tab").textContent = "Enfocada";
      $("mon-tab").className = "text-ok";
    });

    // Atajos de teclado durante el examen
    document.addEventListener("keydown", (e) => {
      if (!state.examActive || state.examFinished) return;
      if (!$("modal-finish").classList.contains("hidden")) return;
      if (!$("modal-security-warning").classList.contains("hidden")) return;

      const key = e.key.toUpperCase();
      if (["A", "B", "C", "D", "E"].includes(key)) {
        selectOption(QUESTIONS[state.currentIndex].id, key);
      } else if (e.key === "ArrowRight" && state.currentIndex < QUESTIONS.length - 1) {
        renderQuestion(state.currentIndex + 1);
      } else if (e.key === "ArrowLeft" && state.currentIndex > 0) {
        renderQuestion(state.currentIndex - 1);
      }
    });
  }

  function buildNavGrid() {
    const grid = $("question-nav-grid");
    grid.innerHTML = "";
    QUESTIONS.forEach((q, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nav-btn";
      btn.textContent = q.id;
      btn.title = `Pregunta ${q.id} — ${q.category}`;
      btn.addEventListener("click", () => renderQuestion(idx));
      grid.appendChild(btn);
    });
  }

  function renderQuestion(index) {
    state.currentIndex = index;
    const q = QUESTIONS[index];
    const selected = state.answers[q.id] || null;
    const catMeta = CONFIG.categories.find((c) => c.id === q.categoryId);

    const catBadge = $("q-category-badge");
    catBadge.textContent = q.category;
    if (catMeta) catBadge.style.background = catMeta.color;

    $("q-topic-label").textContent = q.topic;
    $("q-counter-label").textContent = `Pregunta ${index + 1} de ${QUESTIONS.length}`;
    $("q-stem").innerHTML = q.questionHtml;

    const flagBtn = $("btn-flag-question");
    if (state.flagged.has(q.id)) {
      flagBtn.classList.add("flagged");
      flagBtn.innerHTML = "&#9873; Marcada";
    } else {
      flagBtn.classList.remove("flagged");
      flagBtn.innerHTML = "&#9873; Revisar luego";
    }

    const optionsList = $("q-options");
    optionsList.innerHTML = "";
    q.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-item" + (selected === opt.key ? " selected" : "");
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", selected === opt.key ? "true" : "false");
      btn.innerHTML = `
        <span class="option-letter">${opt.key}</span>
        <span class="option-text">${opt.html}</span>
      `;
      btn.addEventListener("click", () => selectOption(q.id, opt.key));
      optionsList.appendChild(btn);
    });

    $("btn-prev").disabled = index === 0;
    $("btn-next").textContent =
      index === QUESTIONS.length - 1 ? "Revisar y Finalizar →" : "Siguiente →";

    updateNavGridState();
  }

  function selectOption(questionId, optionKey) {
    state.answers[questionId] = optionKey;
    renderQuestion(state.currentIndex);
  }

  function updateNavGridState() {
    const buttons = $("question-nav-grid").querySelectorAll(".nav-btn");
    const answeredCount = Object.keys(state.answers).length;
    const pct = Math.round((answeredCount / QUESTIONS.length) * 100);

    $("progress-text").textContent = `${answeredCount} / ${QUESTIONS.length}`;
    $("progress-fill").style.width = `${pct}%`;

    buttons.forEach((btn, idx) => {
      const q = QUESTIONS[idx];
      btn.classList.toggle("current", idx === state.currentIndex);
      btn.classList.toggle("answered", Boolean(state.answers[q.id]));
      btn.classList.toggle("flagged", state.flagged.has(q.id));
    });
  }

  function updateTimerDisplay() {
    const sec = Math.max(0, state.remainingSeconds);
    const h = String(Math.floor(sec / 3600)).padStart(2, "0");
    const m = String(Math.floor((sec % 3600) / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    $("timer-display").textContent = `${h}:${m}:${s}`;

    const box = $("timer-box");
    box.classList.remove("timer-warn", "timer-critical");
    if (sec <= 300) {
      box.classList.add("timer-critical");
    } else if (sec <= 900) {
      box.classList.add("timer-warn");
    }
  }

  function openFinishModal() {
    const answered = Object.keys(state.answers).length;
    const unanswered = QUESTIONS.length - answered;
    const flagged = state.flagged.size;

    let msg = `Has respondido <strong>${answered} de ${QUESTIONS.length}</strong> preguntas.`;
    if (unanswered > 0) {
      msg += ` Te quedan <strong>${unanswered}</strong> pregunta(s) sin responder.`;
    }
    if (flagged > 0) {
      msg += ` Tienes <strong>${flagged}</strong> pregunta(s) marcada(s) para revisión.`;
    }
    msg += " Una vez entregado, verás tu calificación y podrás descargar el desarrollo completo en PDF.";

    $("modal-finish-summary").innerHTML = msg;
    $("modal-finish").classList.remove("hidden");
  }

  // ==================== SISTEMA ANTIFRAUDE / SUPERVISIÓN ====================
  function onVisibilityChange() {
    if (!state.examActive || state.examFinished) return;
    if (document.hidden) {
      registerSecurityStrike("Saliste de la pestaña del examen o minimizaste la ventana.");
    }
  }

  function onWindowBlur() {
    if (!state.examActive || state.examFinished) return;
    registerSecurityStrike("Se perdió el foco de la ventana del examen (cambio de ventana o pantalla adicional).");
  }

  function onContextMenu(e) {
    if (state.examActive && !state.examFinished) {
      e.preventDefault();
    }
  }

  function onCopyCut(e) {
    if (state.examActive && !state.examFinished) {
      e.preventDefault();
    }
  }

  function attachAntiCheatListeners() {
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("blur", onWindowBlur);
    document.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("copy", onCopyCut);
    document.addEventListener("cut", onCopyCut);
  }

  function detachAntiCheatListeners() {
    document.removeEventListener("visibilitychange", onVisibilityChange);
    window.removeEventListener("blur", onWindowBlur);
    document.removeEventListener("contextmenu", onContextMenu);
    document.removeEventListener("copy", onCopyCut);
    document.removeEventListener("cut", onCopyCut);
  }

  function registerSecurityStrike(reason) {
    const now = Date.now();
    // Evitar doble conteo cuando blur y visibilitychange disparan en simultáneo
    if (now - state.lastStrikeAt < 1800) return;
    state.lastStrikeAt = now;
    state.strikes += 1;

    const timeStamp = new Date().toLocaleTimeString("es-BO", { hour12: false });
    state.incidents.push(`[${timeStamp}] Infracción ${state.strikes}: ${reason}`);

    $("mon-tab").textContent = "Infracción detectada";
    $("mon-tab").className = "text-danger";
    updateProctoringHud();

    if (state.strikes >= CONFIG.maxSecurityStrikes) {
      $("modal-security-warning").classList.add("hidden");
      finishExam(
        true,
        `Se registraron ${state.strikes} infracciones de seguridad (${reason}). Conforme al reglamento, el examen ha sido descalificado automáticamente.`
      );
      return;
    }

    const remaining = CONFIG.maxSecurityStrikes - state.strikes;
    $("sec-warn-message").textContent =
      `${reason} Recuerda: «No salgas de esta pestaña, ni coloques pantallas adicionales o serás descalificado».`;
    $("sec-warn-counter").textContent =
      `Advertencia ${state.strikes} de ${CONFIG.maxSecurityStrikes} — Te queda${remaining === 1 ? "" : "n"} ${remaining} oportunidad${remaining === 1 ? "" : "es"} antes de la descalificación automática.`;
    $("modal-security-warning").classList.remove("hidden");
  }

  function updateProctoringHud() {
    const camPill = $("hud-cam-pill");
    const micPill = $("hud-mic-pill");
    const strikePill = $("hud-strikes-pill");
    const monCam = $("mon-cam");
    const monMic = $("mon-mic");
    const monStrikes = $("mon-strikes");

    camPill.textContent = state.simulatedMedia ? "CAM SIM" : "CAM ON";
    micPill.textContent = state.simulatedMedia ? "MIC SIM" : "MIC ON";
    monCam.textContent = state.simulatedMedia ? "Simulada (Prueba)" : "Activa";
    monMic.textContent = state.simulatedMedia ? "Simulado (Prueba)" : "Activo";

    strikePill.textContent = `Alertas: ${state.strikes}/${CONFIG.maxSecurityStrikes}`;
    monStrikes.textContent = `${state.strikes} / ${CONFIG.maxSecurityStrikes}`;

    strikePill.className = "hud-pill " + (state.strikes === 0 ? "hud-ok" : state.strikes === 1 ? "hud-warn" : "hud-danger");
    monStrikes.className = state.strikes === 0 ? "text-ok" : state.strikes === 1 ? "text-warn" : "text-danger";
  }

  // ==================== FINALIZACIÓN Y RESULTADOS ====================
  function finishExam(disqualified, reasonText) {
    if (state.examFinished) return;
    state.examActive = false;
    state.examFinished = true;
    state.disqualified = disqualified;
    state.disqualifiedReason = reasonText || "";
    state.endTime = new Date();

    clearInterval(state.timerInterval);
    clearInterval(state.screenCheckInterval);
    detachAntiCheatListeners();
    stopAllMedia();

    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }

    const evaluation = evaluateExam();
    state.lastResult = evaluation;
    renderResults(evaluation);
    showScreen("results");
  }

  function evaluateExam() {
    const pointsPerQuestion = 100 / QUESTIONS.length; // 4 puntos c/u
    let correct = 0;
    let wrong = 0;
    let blank = 0;

    const byCategory = {};
    CONFIG.categories.forEach((cat) => {
      byCategory[cat.id] = {
        id: cat.id,
        name: cat.name,
        color: cat.color,
        total: 0,
        correct: 0
      };
    });

    const details = QUESTIONS.map((q) => {
      const userKey = state.answers[q.id] || null;
      const isBlank = userKey === null;
      const isCorrect = !isBlank && userKey === q.correct;

      if (isBlank) blank += 1;
      else if (isCorrect) correct += 1;
      else wrong += 1;

      byCategory[q.categoryId].total += 1;
      if (isCorrect) byCategory[q.categoryId].correct += 1;

      const userOpt = q.options.find((o) => o.key === userKey) || null;
      const correctOpt = q.options.find((o) => o.key === q.correct);

      return {
        question: q,
        userKey,
        userOpt,
        correctOpt,
        isBlank,
        isCorrect
      };
    });

    const rawScore = Math.round(correct * pointsPerQuestion);
    const officialScore = state.disqualified ? 0 : rawScore;
    const elapsedSec = Math.max(
      1,
      Math.min(CONFIG.durationSeconds, Math.round((state.endTime - state.startTime) / 1000))
    );

    const band = state.disqualified
      ? { label: "DESCALIFICADO — Evaluación anulada por infracción de seguridad", badge: "disqualified" }
      : CONFIG.scholarshipBands.find((b) => officialScore >= b.min) || CONFIG.scholarshipBands[CONFIG.scholarshipBands.length - 1];

    return {
      applicantName: state.applicantName,
      gmail: state.gmail,
      career: state.career,
      dateFormatted: formatDateTime(state.endTime),
      elapsedFormatted: formatElapsed(elapsedSec),
      disqualified: state.disqualified,
      disqualifiedReason: state.disqualifiedReason,
      strikes: state.strikes,
      incidents: [...state.incidents],
      totalQuestions: QUESTIONS.length,
      correct,
      wrong,
      blank,
      rawScore,
      officialScore,
      bandLabel: band.label,
      byCategory: Object.values(byCategory),
      details
    };
  }

  function renderResults(res) {
    const dqBanner = $("disqualified-banner");
    if (res.disqualified) {
      dqBanner.classList.remove("hidden");
      $("disqualified-reason").textContent =
        `${res.disqualifiedReason} (Puntaje académico registrado antes de la anulación: ${res.rawScore}/100 pts).`;
    } else {
      dqBanner.classList.add("hidden");
    }

    $("res-name").textContent = res.applicantName;
    $("res-gmail").textContent = res.gmail;
    $("res-career").textContent = res.career;
    $("res-time").textContent = res.elapsedFormatted;
    $("res-date").textContent = res.dateFormatted;
    $("res-security").textContent = res.disqualified
      ? `Descalificado (${res.strikes}/${CONFIG.maxSecurityStrikes} infracciones)`
      : `Verificado (${res.strikes}/${CONFIG.maxSecurityStrikes} alertas)`;

    $("res-band-badge").textContent = res.bandLabel;
    $("res-score-value").textContent = res.officialScore;
    $("res-correct").textContent = res.correct;
    $("res-wrong").textContent = res.wrong;
    $("res-blank").textContent = res.blank;

    const ring = $("score-ring");
    ring.style.setProperty("--pct", `${res.officialScore}%`);
    const ringColor = res.disqualified
      ? "#ef4444"
      : res.officialScore >= 75
        ? "#22c55e"
        : res.officialScore >= 60
          ? "#f59e0b"
          : "#ef4444";
    ring.style.background = `conic-gradient(${ringColor} ${res.officialScore}%, rgba(255,255,255,0.2) 0)`;

    // Desglose por área
    const catGrid = $("category-breakdown");
    catGrid.innerHTML = "";
    res.byCategory.forEach((cat) => {
      const pct = Math.round((cat.correct / cat.total) * 100);
      const box = document.createElement("div");
      box.className = "cat-stat-box";
      box.innerHTML = `
        <div class="cat-stat-top">
          <span>${cat.name}</span>
          <span>${cat.correct} / ${cat.total}</span>
        </div>
        <div class="cat-bar">
          <div class="cat-bar-fill" style="width:${pct}%; background:${cat.color}"></div>
        </div>
        <div class="cat-stat-sub">${pct}% de acierto (${cat.correct * 4} / ${cat.total * 4} pts)</div>
      `;
      catGrid.appendChild(box);
    });

    renderSolutionsList(res.details, "all");
  }

  function renderSolutionsList(details, filter) {
    const list = $("solutions-list");
    list.innerHTML = "";

    const filtered = details.filter((item) => {
      if (filter === "correct") return item.isCorrect;
      if (filter === "wrong") return !item.isCorrect;
      return true;
    });

    if (filtered.length === 0) {
      list.innerHTML = `<p style="color: var(--ink-muted); padding: 12px 0;">No hay preguntas en esta categoría de filtro.</p>`;
      return;
    }

    filtered.forEach((item) => {
      const q = item.question;
      const cls = item.isCorrect ? "is-correct" : item.isBlank ? "is-blank" : "is-wrong";
      const verdictCls = item.isCorrect ? "verdict-ok" : item.isBlank ? "verdict-blank" : "verdict-bad";
      const verdictText = item.isCorrect ? "Correcta (+4 pts)" : item.isBlank ? "Sin responder (0 pts)" : "Incorrecta (0 pts)";

      const userAnswerHtml = item.userOpt
        ? `<strong>${item.userOpt.key})</strong> ${item.userOpt.html}`
        : "<em>Sin respuesta</em>";
      const correctAnswerHtml = `<strong>${item.correctOpt.key})</strong> ${item.correctOpt.html}`;

      const stepsHtml = q.solutionSteps.map((s) => `<li>${escapeHtml(s)}</li>`).join("");

      const card = document.createElement("article");
      card.className = `sol-item ${cls}`;
      card.innerHTML = `
        <div class="sol-item-head">
          <div class="sol-title">Pregunta ${q.id} — ${q.category} · <span style="font-weight:500;color:var(--ink-muted)">${q.topic}</span></div>
          <span class="sol-verdict ${verdictCls}">${verdictText}</span>
        </div>
        <div class="sol-question">${q.questionHtml}</div>
        <div class="sol-answers-row">
          <div>Tu respuesta: ${userAnswerHtml}</div>
          <div>Respuesta correcta: ${correctAnswerHtml}</div>
        </div>
        <div class="sol-steps-box">
          <h4>Desarrollo paso a paso</h4>
          <ol>${stepsHtml}</ol>
        </div>
      `;
      list.appendChild(card);
    });
  }

  function bindResultEvents() {
    $("btn-download-pdf").addEventListener("click", () => {
      if (!state.lastResult) return;
      window.ExamPdfGenerator.downloadResultsPdf(state.lastResult);
    });

    $("btn-print-report").addEventListener("click", () => {
      window.print();
    });

    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        if (state.lastResult) {
          renderSolutionsList(state.lastResult.details, btn.dataset.filter);
        }
      });
    });

    $("btn-restart-demo").addEventListener("click", () => {
      stopAllMedia();
      state.cameraReady = false;
      state.micReady = false;
      state.simulatedMedia = false;
      state.rulesAccepted = false;

      $("accept-rules-checkbox").checked = false;
      $("camera-placeholder").classList.remove("hidden");
      $("camera-placeholder").textContent = "Vista previa de cámara desactivada";
      $("camera-status-badge").textContent = "Pendiente";
      $("camera-status-badge").className = "status-badge status-pending";
      $("check-camera-card").classList.remove("verified");
      $("btn-enable-camera").disabled = false;
      $("btn-enable-camera").textContent = "Habilitar cámara ahora";
      $("camera-error").textContent = "";

      $("mic-status-badge").textContent = "Pendiente";
      $("mic-status-badge").className = "status-badge status-pending";
      $("mic-hint").textContent = "Haz clic abajo para autorizar el micrófono";
      $("mic-bars").classList.remove("active");
      $("check-mic-card").classList.remove("verified");
      $("btn-enable-mic").disabled = false;
      $("btn-enable-mic").textContent = "Habilitar micrófono ahora";
      $("mic-error").textContent = "";
      $("simulation-fallback").classList.add("hidden");

      showScreen("login");
    });
  }

  // ==================== UTILIDADES ====================
  function stopAllMedia() {
    if (state.micAnimFrame) {
      cancelAnimationFrame(state.micAnimFrame);
      state.micAnimFrame = null;
    }
    if (state.audioCtx) {
      state.audioCtx.close().catch(() => {});
      state.audioCtx = null;
    }
    if (state.videoStream) {
      state.videoStream.getTracks().forEach((t) => t.stop());
      state.videoStream = null;
    }
    if (state.audioStream) {
      state.audioStream.getTracks().forEach((t) => t.stop());
      state.audioStream = null;
    }
    const setupVid = $("setup-video");
    const examVid = $("exam-video");
    if (setupVid) setupVid.srcObject = null;
    if (examVid) examVid.srcObject = null;
  }

  function formatElapsed(totalSeconds) {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    if (h > 0) return `${h}h ${String(m).padStart(2, "0")}m ${String(s).padStart(2, "0")}s`;
    return `${m} min ${String(s).padStart(2, "0")} s`;
  }

  function formatDateTime(date) {
    return date.toLocaleString("es-BO", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  document.addEventListener("DOMContentLoaded", init);
})();
