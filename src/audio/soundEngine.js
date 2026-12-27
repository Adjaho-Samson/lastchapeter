/**
 * Moteur sonore procédural Web Audio API pour THE LAST CHAPTER.
 * - Aucun fichier audio externe.
 * - Désactivé par défaut (activé uniquement sur action utilisateur).
 * - Effets synchronisés sur les événements narratifs clés.
 */

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.filter = null;
    this.enabled = false;
  }

  async enable(universe = '2026') {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;

      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.value = 0.0001;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = this._freqForUniverse(universe);

      const osc1 = ctx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.value = 110; // A2

      const osc2 = ctx.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.value = 164.81; // E3

      const osc3 = ctx.createOscillator();
      osc3.type = 'sine';
      osc3.frequency.value = 220; // A3

      const padGain = ctx.createGain();
      padGain.gain.value = 0.075;

      osc1.connect(filter);
      osc2.connect(filter);
      osc3.connect(filter);
      filter.connect(padGain);
      padGain.connect(master);
      master.connect(ctx.destination);

      osc1.start();
      osc2.start();
      osc3.start();

      this.ctx = ctx;
      this.master = master;
      this.filter = filter;
    }

    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
    this.master.gain.setTargetAtTime(0.32, this.ctx.currentTime, 0.35);
    this.enabled = true;
    return true;
  }

  disable() {
    if (this.ctx && this.master) {
      this.master.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.3);
    }
    this.enabled = false;
  }

  setUniverse(universe) {
    if (!this.ctx || !this.filter) return;
    this.filter.frequency.setTargetAtTime(
      this._freqForUniverse(universe),
      this.ctx.currentTime,
      0.85
    );
  }

  playImpact(pitch = 68, duration = 0.42) {
    if (!this.enabled || !this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(pitch * 1.8, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(32, pitch * 0.55), now + duration);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.28, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.master);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  playTransitionSwell() {
    if (!this.enabled || !this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(320, now + 1.8);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 1.0);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);

    osc.connect(gain);
    gain.connect(this.master);
    osc.start(now);
    osc.stop(now + 2.3);
  }

  playResolution() {
    if (!this.enabled || !this.ctx || !this.master) return;
    [220, 277.18, 329.63].forEach((freq, idx) => {
      const now = this.ctx.currentTime + idx * 0.08;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.1, now + 0.25);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);
      osc.connect(gain);
      gain.connect(this.master);
      osc.start(now);
      osc.stop(now + 2.5);
    });
  }

  dispose() {
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
      this.master = null;
      this.filter = null;
      this.enabled = false;
    }
  }

  _freqForUniverse(universe) {
    if (universe === '2027') return 720;
    if (universe === 'transition') return 480;
    return 290;
  }
}

export const soundEngine = new SoundEngine();
