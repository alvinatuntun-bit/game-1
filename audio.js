/* ============================================================
   Efek Suara Web Audio API (tanpa file audio eksternal)
   ============================================================ */

const SoundFX = (() => {
  let ctx = null;
  let enabled = true;

  try {
    const saved = localStorage.getItem('bb_sound_enabled');
    if (saved !== null) enabled = saved === 'true';
  } catch {
    enabled = true;
  }

  function ensureContext() {
    if (!enabled) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, startOffset, duration, type = 'sine', volume = 0.14) {
    const audio = ensureContext();
    if (!audio) return;
    const now = audio.currentTime + startOffset;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    isEnabled() {
      return enabled;
    },
    toggle() {
      enabled = !enabled;
      try {
        localStorage.setItem('bb_sound_enabled', String(enabled));
      } catch {
        // abaikan jika storage diblokir
      }
      if (enabled) this.click();
      return enabled;
    },
    click() {
      tone(520, 0, 0.07, 'triangle', 0.1);
    },
    lifeline() {
      tone(660, 0, 0.08, 'sine', 0.12);
      tone(880, 0.07, 0.12, 'sine', 0.12);
    },
    correct(streak = 1) {
      const boost = Math.min((streak - 1) * 35, 140);
      tone(523.25 + boost, 0, 0.12, 'triangle', 0.16);
      tone(659.25 + boost, 0.08, 0.14, 'triangle', 0.16);
      tone(783.99 + boost, 0.16, 0.24, 'triangle', 0.18);
    },
    wrong() {
      tone(290, 0, 0.16, 'sawtooth', 0.08);
      tone(220, 0.12, 0.24, 'sawtooth', 0.07);
    },
    tick() {
      tone(880, 0, 0.04, 'sine', 0.05);
    },
    victory() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        tone(freq, idx * 0.11, idx === notes.length - 1 ? 0.42 : 0.14, 'triangle', 0.16);
      });
    }
  };
})();
