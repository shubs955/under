/**
 * 8-bit sound effects, synthesized with Web Audio: square and triangle waves
 * plus filtered noise, so there are no audio files to download. Sound starts
 * off on a first visit; the choice is remembered per browser.
 */

const KEY = "under:sound";

type Wave = OscillatorType;

class Sfx {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private noiseBuf: AudioBuffer | null = null;
  private lastTick = 0;
  on = false;

  constructor() {
    try {
      this.on = typeof localStorage !== "undefined" && localStorage.getItem(KEY) === "on";
    } catch {
      this.on = false;
    }
  }

  setOn(v: boolean) {
    this.on = v;
    try {
      localStorage.setItem(KEY, v ? "on" : "off");
    } catch {
      /* private mode: keep the choice for this visit only */
    }
    if (v) this.unlock();
  }

  /** Browsers only allow audio after a tap or key press; call from one. */
  unlock() {
    if (!this.on) return;
    if (!this.ctx) {
      const AC =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.22;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") void this.ctx.resume();
  }

  private ready() {
    if (!this.on) return null;
    this.unlock();
    return this.ctx && this.master && this.ctx.state === "running" ? this.ctx : null;
  }

  /** One note, optionally sliding to another pitch. */
  private tone(
    freq: number,
    dur: number,
    opts: { wave?: Wave; to?: number; vol?: number; at?: number } = {},
  ) {
    const ctx = this.ready();
    if (!ctx || !this.master) return;
    const t = ctx.currentTime + (opts.at ?? 0);
    const o = ctx.createOscillator(),
      g = ctx.createGain();
    o.type = opts.wave ?? "square";
    o.frequency.setValueAtTime(freq, t);
    if (opts.to) o.frequency.exponentialRampToValueAtTime(opts.to, t + dur);
    g.gain.setValueAtTime(opts.vol ?? 0.5, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(this.master);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  private noise(dur: number, opts: { freq?: number; vol?: number; at?: number; swell?: boolean } = {}) {
    const ctx = this.ready();
    if (!ctx || !this.master) return;
    if (!this.noiseBuf) {
      this.noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const d = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    const t = ctx.currentTime + (opts.at ?? 0);
    const src = ctx.createBufferSource(),
      f = ctx.createBiquadFilter(),
      g = ctx.createGain();
    src.buffer = this.noiseBuf;
    src.loop = true;
    f.type = "lowpass";
    f.frequency.value = opts.freq ?? 400;
    const v = opts.vol ?? 0.5;
    if (opts.swell) {
      g.gain.setValueAtTime(0.001, t);
      g.gain.exponentialRampToValueAtTime(v, t + dur * 0.85);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    } else {
      g.gain.setValueAtTime(v, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    }
    src.connect(f).connect(g).connect(this.master);
    src.start(t);
    src.stop(t + dur + 0.02);
  }

  key() {
    this.tone(1046, 0.04, { vol: 0.25 });
  }
  lock() {
    this.tone(523, 0.08, { vol: 0.4 });
    this.tone(784, 0.12, { vol: 0.4, at: 0.07 });
  }
  /** The ground starts to shake: a low swell, about a second. */
  rumble(seconds: number) {
    this.noise(seconds, { freq: 180, vol: 0.9, swell: true });
    this.tone(55, seconds, { wave: "triangle", vol: 0.35 });
  }
  /** The ground breaks away: a burst of crunches. */
  crumble(seconds: number) {
    const n = Math.max(4, Math.round(seconds * 7));
    for (let i = 0; i < n; i++)
      this.noise(0.12, { freq: 900 - i * 30, vol: 0.55 * (1 - i / (n + 2)), at: (i / n) * seconds });
  }
  fall() {
    this.tone(660, 0.7, { to: 70, vol: 0.4 });
  }
  safe() {
    [523, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.12, { vol: 0.35, at: i * 0.07 }));
  }
  bust() {
    [392, 311, 233].forEach((f, i) => this.tone(f, 0.18, { vol: 0.35, at: i * 0.12 }));
  }
  pop() {
    this.tone(880, 0.1, { to: 1760, vol: 0.35 });
  }
  /** One click of the score counting up; throttled so a fast count stays a ripple. */
  tick() {
    const now = performance.now();
    if (now - this.lastTick < 45) return;
    this.lastTick = now;
    this.tone(1568, 0.03, { vol: 0.18 });
  }
}

let sfx: Sfx | null = null;
/** The shared sound player (browser only). */
export function sound(): Sfx {
  return (sfx ??= new Sfx());
}
