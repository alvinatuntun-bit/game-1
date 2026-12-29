/* ============================================================
   Engine Game Kuis Tematik — Petualangan Bermain Bersama
   ============================================================ */

(() => {
  'use strict';

  const STORAGE_KEY = 'bb_quiz_stats_v1';
  const TIME_PER_QUESTION = 25;
  const BASE_POINTS = 100;
  const LETTERS = ['A', 'B', 'C', 'D'];

  const VALUE_META = {
    Disiplin: { emoji: '⏰', tagClass: 'tag-disiplin', fillClass: 'fill-disiplin' },
    Sportif: { emoji: '🤝', tagClass: 'tag-sportif', fillClass: 'fill-sportif' },
    'Kerja Sama': { emoji: '🧩', tagClass: 'tag-kerjasama', fillClass: 'fill-kerjasama' }
  };

  const SUBJECT_META = {
    PPKn: { emoji: '🇮🇩', tagClass: 'tag-ppkn', fillClass: 'fill-ppkn' },
    PJOK: { emoji: '⚽', tagClass: 'tag-pjok', fillClass: 'fill-pjok' }
  };

  // -------------------- State --------------------
  const state = {
    playerName: '',
    mode: 'all', // 'all' | 'PPKn' | 'PJOK'
    count: 10,
    timerEnabled: true,
    questions: [],
    currentIndex: 0,
    score: 0,
    correctCount: 0,
    streak: 0,
    maxStreak: 0,
    lifelinesLeft: 2,
    answered: false,
    timeLeft: TIME_PER_QUESTION,
    timerId: null,
    history: [],
    stats: loadStats()
  };

  // -------------------- DOM --------------------
  const $ = (id) => document.getElementById(id);

  const screens = {
    start: $('screen-start'),
    quiz: $('screen-quiz'),
    result: $('screen-result')
  };

  const dom = {
    playerNameInput: $('player-name'),
    modeGroup: $('mode-group'),
    countGroup: $('count-group'),
    timerGroup: $('timer-group'),
    btnStart: $('btn-start'),
    btnHomeNav: $('btn-home-nav'),
    btnSound: $('btn-sound'),
    soundIcon: $('sound-icon'),
    soundLabel: $('sound-label'),
    hsScore: $('hs-score'),
    hsStreak: $('hs-streak'),
    hsPlayed: $('hs-played'),

    qCurrent: $('q-current'),
    qTotal: $('q-total'),
    hudScore: $('hud-score'),
    scorePop: $('score-pop'),
    streakWrap: $('streak-wrap'),
    hudStreak: $('hud-streak'),
    timerWrap: $('timer-wrap'),
    hudTimer: $('hud-timer'),
    progressWrap: $('progress-bar-wrap'),
    progressFill: $('progress-fill'),
    timerBarWrap: $('timer-bar-wrap'),
    timerBarFill: $('timer-bar-fill'),
    qSubject: $('q-subject'),
    qValue: $('q-value'),
    btnFifty: $('btn-fifty'),
    fiftyCount: $('fifty-count'),
    qIcon: $('q-icon'),
    qText: $('q-text'),
    optionsGrid: $('options-grid'),
    feedbackBox: $('feedback-box'),
    feedbackEmoji: $('feedback-emoji'),
    feedbackTitle: $('feedback-title'),
    feedbackPoints: $('feedback-points'),
    feedbackExplanation: $('feedback-explanation'),
    feedbackTip: $('feedback-tip'),
    btnNext: $('btn-next'),

    resultTrophy: $('result-trophy'),
    starsRow: $('stars-row'),
    resultTitle: $('result-title'),
    resultPlayerName: $('result-player-name'),
    resultPredicate: $('result-predicate'),
    resScore: $('res-score'),
    resCorrect: $('res-correct'),
    resTotal: $('res-total'),
    resAccuracy: $('res-accuracy'),
    resStreak: $('res-streak'),
    newRecordBanner: $('new-record-banner'),
    valueBreakdown: $('value-breakdown'),
    subjectBreakdown: $('subject-breakdown'),
    certDate: $('cert-date'),
    btnRetry: $('btn-retry'),
    btnChange: $('btn-change'),
    btnPrint: $('btn-print'),
    reviewFilters: $('review-filters'),
    reviewList: $('review-list'),

    studyModal: $('study-modal'),
    btnStudyOpen: $('btn-study-open'),
    btnStudyClose: $('btn-study-close'),
    btnStudyOk: $('btn-study-ok'),
    studyBackdrop: $('study-backdrop'),

    confettiCanvas: $('confetti-canvas')
  };

  // -------------------- Helpers --------------------
  function loadStats() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          highScore: Number(parsed.highScore) || 0,
          bestStreak: Number(parsed.bestStreak) || 0,
          gamesPlayed: Number(parsed.gamesPlayed) || 0,
          lastName: typeof parsed.lastName === 'string' ? parsed.lastName : ''
        };
      }
    } catch {
      // abaikan
    }
    return { highScore: 0, bestStreak: 0, gamesPlayed: 0, lastName: '' };
  }

  function saveStats() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.stats));
    } catch {
      // abaikan
    }
  }

  function shuffle(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function showScreen(name) {
    Object.entries(screens).forEach(([key, el]) => {
      el.classList.toggle('active', key === name);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function stopTimer() {
    if (state.timerId !== null) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function updateSoundUI() {
    const on = SoundFX.isEnabled();
    dom.btnSound.setAttribute('aria-pressed', String(on));
    dom.soundIcon.textContent = on ? '🔊' : '🔇';
    dom.soundLabel.textContent = on ? 'Suara' : 'Mati';
  }

  function updateHomeStats() {
    dom.hsScore.textContent = state.stats.highScore;
    dom.hsStreak.textContent = state.stats.bestStreak;
    dom.hsPlayed.textContent = state.stats.gamesPlayed;
  }

  function updateCountAvailability() {
    const poolSize = QUESTION_BANK.filter((q) => state.mode === 'all' || q.subject === state.mode).length;
    const buttons = dom.countGroup.querySelectorAll('.seg-btn');
    buttons.forEach((btn) => {
      const val = Number(btn.dataset.count);
      const disabled = val > poolSize;
      btn.disabled = disabled;
      btn.style.opacity = disabled ? '0.45' : '1';
      btn.style.cursor = disabled ? 'not-allowed' : 'pointer';
    });

    if (state.count > poolSize) {
      state.count = poolSize;
      buttons.forEach((btn) => {
        const active = Number(btn.dataset.count) === poolSize;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-checked', String(active));
      });
    }
  }

  function bindSegmentGroup(groupEl, onSelect) {
    groupEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.seg-btn');
      if (!btn || btn.disabled) return;
      SoundFX.click();
      groupEl.querySelectorAll('.seg-btn').forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-checked', String(isActive));
      });
      onSelect(btn);
    });
  }

  function prepareQuestions() {
    const filtered = QUESTION_BANK.filter((q) => state.mode === 'all' || q.subject === state.mode);
    const chosen = shuffle(filtered).slice(0, Math.min(state.count, filtered.length));

    return chosen.map((q) => {
      const taggedOptions = q.options.map((text, idx) => ({
        text,
        isCorrect: idx === q.correctIndex
      }));
      const shuffledOptions = shuffle(taggedOptions);
      return {
        ...q,
        options: shuffledOptions.map((o) => o.text),
        correctIndex: shuffledOptions.findIndex((o) => o.isCorrect)
      };
    });
  }

  // -------------------- Game Flow --------------------
  function startGame() {
    SoundFX.click();
    stopTimer();

    const cleanName = dom.playerNameInput.value.trim();
    state.playerName = cleanName || 'Sahabat Hebat';
    state.stats.lastName = cleanName;
    saveStats();

    state.questions = prepareQuestions();
    state.currentIndex = 0;
    state.score = 0;
    state.correctCount = 0;
    state.streak = 0;
    state.maxStreak = 0;
    state.lifelinesLeft = 2;
    state.answered = false;
    state.history = [];

    dom.qTotal.textContent = String(state.questions.length);
    dom.hudScore.textContent = '0';
    dom.hudStreak.textContent = '0';
    dom.streakWrap.classList.remove('hot');
    dom.timerWrap.classList.toggle('off', !state.timerEnabled);
    dom.timerBarWrap.classList.toggle('hidden', !state.timerEnabled);

    showScreen('quiz');
    renderQuestion();
  }

  function renderQuestion() {
    stopTimer();
    state.answered = false;

    const q = state.questions[state.currentIndex];
    const total = state.questions.length;
    const progressPct = Math.round((state.currentIndex / total) * 100);

    dom.qCurrent.textContent = String(state.currentIndex + 1);
    dom.progressFill.style.width = `${progressPct}%`;
    dom.progressWrap.setAttribute('aria-valuenow', String(progressPct));

    // Badges
    const sMeta = SUBJECT_META[q.subject] || SUBJECT_META.PPKn;
    dom.qSubject.className = `tag ${sMeta.tagClass}`;
    dom.qSubject.textContent = `${sMeta.emoji} ${q.subject}`;

    const vMeta = VALUE_META[q.value] || VALUE_META.Disiplin;
    dom.qValue.className = `tag ${vMeta.tagClass}`;
    dom.qValue.textContent = `${vMeta.emoji} ${q.value}`;

    // Lifeline
    dom.fiftyCount.textContent = String(state.lifelinesLeft);
    dom.btnFifty.disabled = state.lifelinesLeft <= 0;

    // Soal
    dom.qIcon.textContent = q.icon || '❓';
    dom.qText.textContent = q.question;

    // Pilihan
    dom.optionsGrid.innerHTML = '';
    q.options.forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.dataset.index = String(idx);

      const letter = document.createElement('span');
      letter.className = 'option-letter';
      letter.textContent = LETTERS[idx];

      const label = document.createElement('span');
      label.textContent = optText;

      btn.appendChild(letter);
      btn.appendChild(label);
      btn.addEventListener('click', () => handleAnswer(idx));
      dom.optionsGrid.appendChild(btn);
    });

    // Sembunyikan feedback
    dom.feedbackBox.classList.add('hidden');
    dom.feedbackBox.classList.remove('is-wrong');
    dom.btnNext.textContent =
      state.currentIndex === total - 1 ? 'Lihat Hasil Akhir 🏆' : 'Soal Berikutnya →';

    // Timer
    if (state.timerEnabled) {
      state.timeLeft = TIME_PER_QUESTION;
      updateTimerUI();
      state.timerId = setInterval(() => {
        state.timeLeft -= 1;
        updateTimerUI();
        if (state.timeLeft <= 5 && state.timeLeft > 0) {
          SoundFX.tick();
        }
        if (state.timeLeft <= 0) {
          stopTimer();
          handleAnswer(-1); // waktu habis
        }
      }, 1000);
    } else {
      dom.hudTimer.textContent = '∞';
      dom.timerWrap.classList.remove('warn', 'danger');
    }
  }

  function updateTimerUI() {
    dom.hudTimer.textContent = String(Math.max(0, state.timeLeft));
    const pct = Math.max(0, (state.timeLeft / TIME_PER_QUESTION) * 100);
    dom.timerBarFill.style.width = `${pct}%`;

    dom.timerWrap.classList.remove('warn', 'danger');
    if (state.timeLeft <= 5) {
      dom.timerWrap.classList.add('danger');
      dom.timerBarFill.style.backgroundColor = '#e11d48';
    } else if (state.timeLeft <= 10) {
      dom.timerWrap.classList.add('warn');
      dom.timerBarFill.style.backgroundColor = '#f59e0b';
    } else {
      dom.timerBarFill.style.backgroundColor = '#22c55e';
    }
  }

  function useLifelineFifty() {
    if (state.answered || state.lifelinesLeft <= 0) return;
    const q = state.questions[state.currentIndex];
    const buttons = Array.from(dom.optionsGrid.querySelectorAll('.option-btn'));
    const wrongButtons = buttons.filter(
      (btn) => Number(btn.dataset.index) !== q.correctIndex && !btn.disabled
    );

    if (wrongButtons.length < 2) return;

    SoundFX.lifeline();
    state.lifelinesLeft -= 1;
    dom.fiftyCount.textContent = String(state.lifelinesLeft);
    dom.btnFifty.disabled = true;

    shuffle(wrongButtons)
      .slice(0, 2)
      .forEach((btn) => {
        btn.disabled = true;
        btn.classList.add('eliminated');
      });
  }

  function triggerScorePop(text) {
    dom.scorePop.textContent = text;
    dom.scorePop.classList.remove('show');
    void dom.scorePop.offsetWidth;
    dom.scorePop.classList.add('show');
  }

  function handleAnswer(selectedIndex) {
    if (state.answered) return;
    state.answered = true;
    stopTimer();

    const q = state.questions[state.currentIndex];
    const isCorrect = selectedIndex === q.correctIndex;
    const isTimeout = selectedIndex === -1;
    const buttons = Array.from(dom.optionsGrid.querySelectorAll('.option-btn'));

    buttons.forEach((btn) => {
      const idx = Number(btn.dataset.index);
      btn.disabled = true;
      if (idx === q.correctIndex) {
        btn.classList.add('correct');
      } else if (idx === selectedIndex) {
        btn.classList.add('wrong');
      }
    });

    dom.btnFifty.disabled = true;

    let earnedPoints = 0;
    let bonusNote = '';

    if (isCorrect) {
      state.correctCount += 1;
      state.streak += 1;
      state.maxStreak = Math.max(state.maxStreak, state.streak);

      const streakBonus = state.streak >= 2 ? Math.min((state.streak - 1) * 15, 60) : 0;
      const speedBonus = state.timerEnabled ? Math.round((state.timeLeft / TIME_PER_QUESTION) * 30) : 0;
      earnedPoints = BASE_POINTS + streakBonus + speedBonus;
      state.score += earnedPoints;

      const parts = [`+${BASE_POINTS}`];
      if (streakBonus > 0) parts.push(`Streak +${streakBonus}`);
      if (speedBonus > 0) parts.push(`Cepat +${speedBonus}`);
      bonusNote = `${parts.join(' • ')} = +${earnedPoints} poin!`;

      SoundFX.correct(state.streak);
      triggerScorePop(`+${earnedPoints}`);
      launchConfetti(state.streak >= 3 ? 45 : 22);
    } else {
      state.streak = 0;
      SoundFX.wrong();
      bonusNote = isTimeout
        ? 'Waktu habis! Yuk pelajari jawabannya.'
        : 'Belum tepat, tidak apa-apa! Terus semangat belajar.';
    }

    // Update HUD
    dom.hudScore.textContent = String(state.score);
    dom.hudStreak.textContent = String(state.streak);
    dom.streakWrap.classList.toggle('hot', state.streak >= 2);

    // Simpan riwayat
    state.history.push({
      question: q.question,
      subject: q.subject,
      value: q.value,
      options: q.options,
      selectedIndex,
      correctIndex: q.correctIndex,
      isCorrect,
      isTimeout,
      explanation: q.explanation
    });

    // Tampilkan feedback
    dom.feedbackBox.classList.remove('hidden');
    dom.feedbackBox.classList.toggle('is-wrong', !isCorrect);
    dom.feedbackEmoji.textContent = isCorrect ? (state.streak >= 3 ? '🔥' : '🎉') : isTimeout ? '⏰' : '💡';
    dom.feedbackTitle.textContent = isCorrect
      ? state.streak >= 3
        ? `Hebat Sekali! Streak ${state.streak}x!`
        : 'Benar! Keren Sekali!'
      : isTimeout
        ? 'Waktu Sudah Habis'
        : `Jawaban yang Benar: ${LETTERS[q.correctIndex]}`;
    dom.feedbackPoints.textContent = bonusNote;
    dom.feedbackExplanation.textContent = q.explanation;
    dom.feedbackTip.textContent = `✨ ${q.tip}`;

    // Progress selesai
    const donePct = Math.round(((state.currentIndex + 1) / state.questions.length) * 100);
    dom.progressFill.style.width = `${donePct}%`;
    dom.progressWrap.setAttribute('aria-valuenow', String(donePct));

    // Scroll ringan jika di layar kecil
    if (window.innerWidth <= 720) {
      setTimeout(() => {
        dom.feedbackBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 100);
    }
  }

  function nextQuestion() {
    SoundFX.click();
    if (state.currentIndex + 1 < state.questions.length) {
      state.currentIndex += 1;
      renderQuestion();
    } else {
      finishGame();
    }
  }

  // -------------------- Result Screen --------------------
  function finishGame() {
    stopTimer();
    const total = state.questions.length;
    const accuracy = total > 0 ? Math.round((state.correctCount / total) * 100) : 0;

    // Update rekor
    const isNewRecord = state.score > state.stats.highScore && state.score > 0;
    if (isNewRecord) state.stats.highScore = state.score;
    if (state.maxStreak > state.stats.bestStreak) state.stats.bestStreak = state.maxStreak;
    state.stats.gamesPlayed += 1;
    saveStats();
    updateHomeStats();

    // Bintang & predikat
    let stars = 1;
    let trophy = '🌟';
    let title = 'Semangat Terus!';
    let predicate = 'Penjelajah Bermain Bersama';
    if (accuracy >= 85) {
      stars = 3;
      trophy = '🏆';
      title = 'Luar Biasa Hebat!';
      predicate = 'Juara Teladan Bermain Bersama';
    } else if (accuracy >= 65) {
      stars = 2;
      trophy = '🥈';
      title = 'Bagus Sekali!';
      predicate = 'Sahabat Sportif & Disiplin';
    } else if (accuracy >= 45) {
      stars = 2;
      trophy = '👏';
      title = 'Usaha yang Hebat!';
      predicate = 'Pemain Penuh Semangat';
    }

    dom.resultTrophy.textContent = trophy;
    dom.resultTitle.textContent = title;
    dom.resultPlayerName.textContent = state.playerName;
    dom.resultPredicate.textContent = predicate;
    dom.resScore.textContent = String(state.score);
    dom.resCorrect.textContent = String(state.correctCount);
    dom.resTotal.textContent = String(total);
    dom.resAccuracy.textContent = `${accuracy}%`;
    dom.resStreak.textContent = String(state.maxStreak);
    dom.newRecordBanner.classList.toggle('hidden', !isNewRecord);

    const starEls = dom.starsRow.querySelectorAll('.star');
    starEls.forEach((el, idx) => {
      el.classList.toggle('earned', idx < stars);
    });

    // Tanggal sertifikat
    try {
      const formatted = new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }).format(new Date());
      dom.certDate.textContent = `Diberikan pada ${formatted}`;
    } catch {
      dom.certDate.textContent = '';
    }

    // Breakdown per nilai & per mapel
    renderBreakdown(dom.valueBreakdown, 'value', ['Disiplin', 'Sportif', 'Kerja Sama'], VALUE_META);
    renderBreakdown(dom.subjectBreakdown, 'subject', ['PPKn', 'PJOK'], SUBJECT_META);

    // Reset filter review
    dom.reviewFilters.querySelectorAll('.filter-pill').forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.filter === 'all');
    });
    renderReview('all');

    showScreen('result');
    SoundFX.victory();
    if (stars >= 2) launchConfetti(90);
  }

  function renderBreakdown(container, field, keys, metaMap) {
    container.innerHTML = '';
    keys.forEach((key) => {
      const items = state.history.filter((h) => h[field] === key);
      if (items.length === 0) return;
      const right = items.filter((h) => h.isCorrect).length;
      const pct = Math.round((right / items.length) * 100);
      const meta = metaMap[key];

      const row = document.createElement('div');
      row.className = 'breakdown-row';

      const label = document.createElement('div');
      label.className = 'breakdown-label';
      const leftSpan = document.createElement('span');
      leftSpan.textContent = `${meta.emoji} ${key}`;
      const rightSpan = document.createElement('span');
      rightSpan.textContent = `${right}/${items.length} (${pct}%)`;
      label.appendChild(leftSpan);
      label.appendChild(rightSpan);

      const track = document.createElement('div');
      track.className = 'breakdown-track';
      const fill = document.createElement('div');
      fill.className = `breakdown-fill ${meta.fillClass}`;
      fill.style.width = `${pct}%`;
      track.appendChild(fill);

      row.appendChild(label);
      row.appendChild(track);
      container.appendChild(row);
    });
  }

  function renderReview(filter) {
    dom.reviewList.innerHTML = '';
    const filtered = state.history.filter((item) => {
      if (filter === 'correct') return item.isCorrect;
      if (filter === 'wrong') return !item.isCorrect;
      return true;
    });

    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'review-empty';
      empty.textContent =
        filter === 'wrong'
          ? 'Hebat! Tidak ada jawaban yang salah 🎉'
          : 'Belum ada soal pada filter ini.';
      dom.reviewList.appendChild(empty);
      return;
    }

    filtered.forEach((item, idx) => {
      const card = document.createElement('article');
      card.className = `review-item ${item.isCorrect ? 'is-correct' : 'is-wrong'}`;

      const top = document.createElement('div');
      top.className = 'review-top';
      const status = document.createElement('span');
      status.textContent = item.isCorrect ? '✅ Benar' : item.isTimeout ? '⏰ Waktu Habis' : '❌ Belum Tepat';
      const subj = document.createElement('span');
      subj.className = `tag ${SUBJECT_META[item.subject].tagClass}`;
      subj.textContent = item.subject;
      const val = document.createElement('span');
      val.className = `tag ${VALUE_META[item.value].tagClass}`;
      val.textContent = item.value;
      top.appendChild(status);
      top.appendChild(subj);
      top.appendChild(val);

      const qEl = document.createElement('p');
      qEl.className = 'review-q';
      qEl.textContent = `${idx + 1}. ${item.question}`;

      const ansUser = document.createElement('p');
      ansUser.className = 'review-ans';
      const userLabel = document.createElement('strong');
      userLabel.textContent = 'Jawabanmu: ';
      ansUser.appendChild(userLabel);
      ansUser.appendChild(
        document.createTextNode(
          item.selectedIndex >= 0 ? item.options[item.selectedIndex] : '(Tidak terjawab)'
        )
      );

      card.appendChild(top);
      card.appendChild(qEl);
      card.appendChild(ansUser);

      if (!item.isCorrect) {
        const ansRight = document.createElement('p');
        ansRight.className = 'review-ans';
        const rightLabel = document.createElement('strong');
        rightLabel.textContent = 'Jawaban benar: ';
        ansRight.appendChild(rightLabel);
        ansRight.appendChild(document.createTextNode(item.options[item.correctIndex]));
        card.appendChild(ansRight);
      }

      const exp = document.createElement('p');
      exp.className = 'review-exp';
      exp.textContent = `💡 ${item.explanation}`;
      card.appendChild(exp);

      dom.reviewList.appendChild(card);
    });
  }

  // -------------------- Confetti --------------------
  let confettiPieces = [];
  let confettiRaf = null;

  function launchConfetti(amount = 40) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = dom.confettiCanvas;
    const w = (canvas.width = window.innerWidth);
    const h = (canvas.height = window.innerHeight);
    const colors = ['#ffb703', '#0ea5e9', '#10b981', '#ef4444', '#8b5cf6', '#f472b6'];

    for (let i = 0; i < amount; i += 1) {
      confettiPieces.push({
        x: w * 0.5 + (Math.random() - 0.5) * w * 0.4,
        y: h * 0.25 + (Math.random() - 0.5) * 60,
        vx: (Math.random() - 0.5) * 9,
        vy: -Math.random() * 8 - 3,
        size: Math.random() * 8 + 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.25,
        life: 85 + Math.random() * 45
      });
    }

    if (!confettiRaf) animateConfetti();
  }

  function animateConfetti() {
    const canvas = dom.confettiCanvas;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    confettiPieces = confettiPieces.filter((p) => p.life > 0 && p.y < canvas.height + 30);
    confettiPieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.26;
      p.rotation += p.rotSpeed;
      p.life -= 1;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = Math.min(1, p.life / 30);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      ctx.restore();
    });

    if (confettiPieces.length > 0) {
      confettiRaf = requestAnimationFrame(animateConfetti);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      confettiRaf = null;
    }
  }

  // -------------------- Modal --------------------
  function openStudyModal() {
    SoundFX.click();
    dom.studyModal.classList.remove('hidden');
  }

  function closeStudyModal() {
    SoundFX.click();
    dom.studyModal.classList.add('hidden');
  }

  // -------------------- Init & Events --------------------
  function init() {
    if (state.stats.lastName) {
      dom.playerNameInput.value = state.stats.lastName;
    }
    updateSoundUI();
    updateHomeStats();
    updateCountAvailability();

    bindSegmentGroup(dom.modeGroup, (btn) => {
      state.mode = btn.dataset.mode;
      updateCountAvailability();
    });
    bindSegmentGroup(dom.countGroup, (btn) => {
      state.count = Number(btn.dataset.count);
    });
    bindSegmentGroup(dom.timerGroup, (btn) => {
      state.timerEnabled = btn.dataset.timer === 'on';
    });

    dom.btnStart.addEventListener('click', startGame);
    dom.btnNext.addEventListener('click', nextQuestion);
    dom.btnFifty.addEventListener('click', useLifelineFifty);
    dom.btnRetry.addEventListener('click', startGame);
    dom.btnChange.addEventListener('click', () => {
      SoundFX.click();
      stopTimer();
      showScreen('start');
    });
    dom.btnHomeNav.addEventListener('click', () => {
      SoundFX.click();
      stopTimer();
      showScreen('start');
    });
    dom.btnPrint.addEventListener('click', () => window.print());

    dom.btnSound.addEventListener('click', () => {
      SoundFX.toggle();
      updateSoundUI();
    });

    dom.btnStudyOpen.addEventListener('click', openStudyModal);
    dom.btnStudyClose.addEventListener('click', closeStudyModal);
    dom.btnStudyOk.addEventListener('click', closeStudyModal);
    dom.studyBackdrop.addEventListener('click', closeStudyModal);

    dom.reviewFilters.addEventListener('click', (e) => {
      const pill = e.target.closest('.filter-pill');
      if (!pill) return;
      SoundFX.click();
      dom.reviewFilters.querySelectorAll('.filter-pill').forEach((p) => {
        p.classList.toggle('active', p === pill);
      });
      renderReview(pill.dataset.filter);
    });

    // Shortcut keyboard
    document.addEventListener('keydown', (e) => {
      if (!dom.studyModal.classList.contains('hidden')) {
        if (e.key === 'Escape') closeStudyModal();
        return;
      }

      if (!screens.quiz.classList.contains('active')) return;
      const key = e.key.toLowerCase();

      if (!state.answered) {
        const keyMap = { '1': 0, a: 0, '2': 1, b: 1, '3': 2, c: 2, '4': 3, d: 3 };
        if (key in keyMap) {
          const idx = keyMap[key];
          const btn = dom.optionsGrid.querySelector(`.option-btn[data-index="${idx}"]`);
          if (btn && !btn.disabled) {
            e.preventDefault();
            handleAnswer(idx);
          }
        }
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        nextQuestion();
      }
    });

    // Responsif saat resize untuk kanvas konfeti
    window.addEventListener('resize', () => {
      dom.confettiCanvas.width = window.innerWidth;
      dom.confettiCanvas.height = window.innerHeight;
    });
  }

  init();
})();
