/**
 * 8-bit sound effects and a looping chiptune track, synthesized with Web
 * Audio: square and triangle waves plus filtered noise, so there are no audio
 * files to download. Sound is on unless the player turns it off (remembered
 * per browser); browsers still hold it until the first tap or key press.
 */

const KEY = "under:sound";

type Wave = OscillatorType;

class Sfx {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private noiseBuf: AudioBuffer | null = null;
  private rumbleBuf: AudioBuffer | null = null;
  private lastTick = 0;
  private musicBus: GainNode | null = null;
  private musicTimer: ReturnType<typeof setInterval> | null = null;
  private nextStep = 0;
  private stepIndex = 0;
  private wantMusic = false;
  on = true;

  constructor() {
    try {
      this.on = typeof localStorage === "undefined" || localStorage.getItem(KEY) !== "off";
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
    else this.stopMusic();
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
    if (this.wantMusic) this.startMusic();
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

  /** Start the background loop (once audio is allowed). */
  music() {
    this.wantMusic = true;
    this.startMusic();
  }

  private startMusic() {
    // No ready()/unlock() here: unlock() calls this, so it must not call back.
    const ctx = this.ctx;
    if (!this.on || !ctx || !this.master || this.musicTimer) return;
    if (!this.musicBus) {
      this.musicBus = ctx.createGain();
      this.musicBus.gain.value = 0.5;
      this.musicBus.connect(this.master);
    }
    this.nextStep = ctx.currentTime + 0.1;
    // Schedule a little ahead on a timer, so notes land exactly on the beat.
    this.musicTimer = setInterval(() => {
      const c = this.ctx;
      if (!c || !this.on) return;
      while (this.nextStep < c.currentTime + 0.15) {
        this.playStep(this.stepIndex, this.nextStep);
        this.stepIndex = (this.stepIndex + 1) % LEAD.length;
        this.nextStep += STEP;
      }
    }, 30);
  }

  stopMusic() {
    this.wantMusic = false;
    if (this.musicTimer) clearInterval(this.musicTimer);
    this.musicTimer = null;
  }

  /** Lower the music for a moment (the reveal), then bring it back. */
  duck(level: number, seconds: number) {
    const ctx = this.ctx,
      bus = this.musicBus;
    if (!ctx || !bus) return;
    const t = ctx.currentTime;
    bus.gain.cancelScheduledValues(t);
    bus.gain.setValueAtTime(bus.gain.value, t);
    bus.gain.linearRampToValueAtTime(0.5 * level, t + 0.15);
    bus.gain.setValueAtTime(0.5 * level, t + seconds);
    bus.gain.linearRampToValueAtTime(0.5, t + seconds + 0.8);
  }

  private playStep(i: number, at: number) {
    const ctx = this.ctx,
      bus = this.musicBus;
    if (!ctx || !bus) return;
    const note = (freq: number, dur: number, wave: OscillatorType, vol: number) => {
      const o = ctx.createOscillator(),
        g = ctx.createGain();
      o.type = wave;
      o.frequency.setValueAtTime(freq, at);
      g.gain.setValueAtTime(vol, at);
      g.gain.setValueAtTime(vol, at + dur * 0.7);
      g.gain.exponentialRampToValueAtTime(0.001, at + dur);
      o.connect(g).connect(bus);
      o.start(at);
      o.stop(at + dur + 0.02);
    };
    const lead = LEAD[i];
    if (lead != null) note(midi(lead), STEP * 0.9, "square", 0.12);
    const bar = Math.floor(i / 8),
      beat = i % 8;
    const root = ROOTS[bar % ROOTS.length]!;
    note(midi(beat % 2 ? root + 12 : root), STEP * 0.95, "triangle", 0.5);
    // drums: kick on 1 and 3, snare on 2 and 4, a soft hat on every eighth
    if (!this.noiseBuf) return;
    const hit = (freq: number, dur: number, vol: number, type: BiquadFilterType) => {
      const s = ctx.createBufferSource(),
        f = ctx.createBiquadFilter(),
        g = ctx.createGain();
      s.buffer = this.noiseBuf;
      f.type = type;
      f.frequency.value = freq;
      g.gain.setValueAtTime(vol, at);
      g.gain.exponentialRampToValueAtTime(0.001, at + dur);
      s.connect(f).connect(g).connect(bus);
      s.start(at, Math.random() * 0.5);
      s.stop(at + dur + 0.02);
    };
    if (beat === 0 || beat === 4) {
      // kick: a quick downward square blip, audible on small speakers
      const o = ctx.createOscillator(),
        g = ctx.createGain();
      o.type = "square";
      o.frequency.setValueAtTime(180, at);
      o.frequency.exponentialRampToValueAtTime(45, at + 0.1);
      g.gain.setValueAtTime(0.35, at);
      g.gain.exponentialRampToValueAtTime(0.001, at + 0.12);
      o.connect(g).connect(bus);
      o.start(at);
      o.stop(at + 0.14);
    }
    if (beat === 2 || beat === 6) hit(1800, 0.1, 0.35, "bandpass");
    hit(7000, 0.03, 0.08, "highpass");
  }

  key() {
    this.tone(1046, 0.04, { vol: 0.25 });
  }
  lock() {
    this.tone(523, 0.08, { vol: 0.4 });
    this.tone(784, 0.12, { vol: 0.4, at: 0.07 });
  }
  /**
   * The ground starts to shake. A rumble is a sustained low roar that swells
   * with no sharp attack. Old consoles made it from their noise channel run
   * slow ("low-period" noise: each random value held for many samples), which
   * gives a grainy, crunchy roar. Small laptop and phone speakers can't play
   * deep bass, so the grit and a scatter of rattles carry it there, with a
   * soft low layer underneath for headphones.
   */
  rumble(seconds: number) {
    const ctx = this.ready();
    if (!ctx || !this.master) return;
    const t = ctx.currentTime,
      end = t + seconds + 0.4,
      rate = ctx.sampleRate;
    if (!this.rumbleBuf) {
      // Low-period noise, mixed with brown noise for body. Two seconds, looped.
      const b = ctx.createBuffer(1, rate * 2, rate),
        d = b.getChannelData(0);
      let held = 0,
        brown = 0;
      for (let i = 0; i < d.length; i++) {
        if (i % 36 === 0) held = Math.random() * 2 - 1; // ~1.2 kHz steps: the 8-bit grain
        brown = (brown + 0.02 * (Math.random() * 2 - 1)) / 1.02;
        d[i] = 0.55 * held + 2.2 * brown;
      }
      this.rumbleBuf = b;
    }
    const out = ctx.createGain();
    // swell in, hold, then let go when the ground breaks
    out.gain.setValueAtTime(0.0001, t);
    out.gain.exponentialRampToValueAtTime(1.8, t + seconds * 0.85);
    out.gain.setValueAtTime(1.8, t + seconds);
    out.gain.exponentialRampToValueAtTime(0.0001, end);
    out.connect(this.master);

    const src = ctx.createBufferSource(),
      tone = ctx.createBiquadFilter();
    src.buffer = this.rumbleBuf;
    src.loop = true;
    src.playbackRate.setValueAtTime(0.8, t);
    src.playbackRate.linearRampToValueAtTime(1.15, t + seconds); // grows angrier as it builds
    tone.type = "lowpass";
    tone.frequency.setValueAtTime(700, t);
    tone.frequency.linearRampToValueAtTime(1400, t + seconds);
    src.connect(tone).connect(out);

    // an uneven wobble in loudness, the ground lurching rather than buzzing
    const wob = ctx.createOscillator(),
      wobDepth = ctx.createGain(),
      wobGain = ctx.createGain();
    wob.type = "sine";
    wob.frequency.value = 7;
    wobDepth.gain.value = 0.25;
    wobGain.gain.value = 0.75;
    wob.connect(wobDepth).connect(wobGain.gain);
    tone.disconnect();
    tone.connect(wobGain).connect(out);

    // rattles: short dry clicks scattered through it, thicker toward the break
    const clicks = Math.round(seconds * 14);
    for (let k = 0; k < clicks; k++) {
      const at = t + seconds * Math.pow(Math.random(), 0.6);
      this.noise(0.03, { freq: 2500 + Math.random() * 2000, vol: 0.18 + Math.random() * 0.2, at: at - t });
    }

    src.start(t);
    src.stop(end);
    wob.start(t);
    wob.stop(end);
    this.duck(0.75, seconds + 1.5); // the music dips a little, never out
  }
  /** The ground breaks away: a burst of crunches. */
  crumble(seconds: number) {
    const n = Math.max(4, Math.round(seconds * 7));
    for (let i = 0; i < n; i++)
      this.noise(0.12, { freq: 900 - i * 30, vol: 0.55 * (1 - i / (n + 2)), at: (i / n) * seconds });
  }
  /** Going over the edge: a cartoon slide whistle falling away, then a soft thud. */
  fall() {
    const ctx = this.ready();
    if (!ctx || !this.master) return;
    const t = ctx.currentTime,
      dur = 1.1;
    const o = ctx.createOscillator(),
      g = ctx.createGain(),
      vib = ctx.createOscillator(),
      vibDepth = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(1800, t);
    o.frequency.exponentialRampToValueAtTime(240, t + dur);
    vib.frequency.value = 7; // the wobble that makes it a whistle
    vibDepth.gain.value = 18;
    vib.connect(vibDepth).connect(o.frequency);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.38, t + 0.06);
    g.gain.setValueAtTime(0.38, t + dur * 0.75);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.master);
    o.start(t);
    vib.start(t);
    o.stop(t + dur + 0.05);
    vib.stop(t + dur + 0.05);
    this.noise(0.18, { freq: 300, vol: 0.6, at: dur + 0.05 });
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

// ---- music: an original looping chiptune (A minor, Am-F-C-G, 132 bpm) ----

const BPM = 132;
const STEP = 60 / BPM / 2; // eighth notes
// prettier-ignore
const LEAD: (number | null)[] = [
  69, 72, 76, 72, 74, 72, 69, null,   65, 69, 72, 69, 74, 72, 69, 67,
  67, 72, 76, 79, 76, 74, 72, null,   71, 74, 79, 74, 71, null, 74, 76,
  76, null, 76, 74, 72, 74, 76, 79,   77, 76, 74, 72, 69, null, 72, 74,
  76, 79, 84, 79, 76, 74, 72, 76,     74, null, 71, 74, 79, null, 74, 71,
];
const ROOTS = [45, 41, 48, 43, 45, 41, 48, 43]; // A F C G, twice
const midi = (n: number) => 440 * Math.pow(2, (n - 69) / 12);

let sfx: Sfx | null = null;
/** The shared sound player (browser only). */
export function sound(): Sfx {
  return (sfx ??= new Sfx());
}
