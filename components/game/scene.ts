/**
 * The lake scene: the player's character on the shore; after lock-in the
 * ground rumbles and crumbles away from the right up to the answer, the
 * crowd's ghosts fade in, and everyone past the edge falls.
 *
 * Plain Canvas 2D, no React. The art is drawn exactly as supplied: the lake
 * sheet plays forward then backward, and falling chunks are cut from it.
 */

// Lake sheet: 12 frames of 256 x 166 in a 3 x 4 grid, 150 ms each.
const IW = 256,
  IH = 166,
  FEET = 112, // image row where the grass is solid
  FRAME_MS = 150,
  FRAMES = 12;
// Character: the side view in hero.png (x 62..77, y 2..46), facing right.
const HX = 62,
  HY = 2,
  HW = 16,
  HH = 45;
const T = 12; // size of a crumbling block, CSS px
const SPEED = 1.25;
const SOIL = "#1a0c02";
const MAX_ROWS = 14; // chunks per column; deeper ground just vanishes into the drop

export interface SceneAssets {
  lake: HTMLImageElement;
  hero: HTMLImageElement;
}

export interface RevealData {
  guess: number | null;
  answer: number;
  ghosts: number[];
  span: number;
  answerLabel: string;
}

interface Ghost {
  v: number;
  y: number;
  vy: number;
  rot: number;
  falling: boolean;
  dir: number;
  fadeAt: number;
  lift: number;
}
interface Bit {
  sx: number;
  sy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vr: number;
  delay: number;
}
interface Body {
  y: number;
  vy: number;
  rot: number;
  falling: boolean;
}
interface Sim {
  t: number;
  data: RevealData | null;
  /** Value at screen centre (the guess, or a stand-in after a timeout). */
  at: number;
  hs: number;
  edgeX: number;
  front: number;
  D: number;
  cols: { gone: boolean; trim: number | null }[];
  bits: Bit[];
  dust: { x: number; y: number; vx: number; vy: number; life: number }[];
  crowd: Ghost[];
  walker: Body;
  settled: boolean;
  settleT: number;
  done: boolean;
  rumbled: boolean;
  crumbled: boolean;
}

const RUMBLE = 2.5,
  CRUMBLE = 3.5,
  WAIT_AT = 1.8; // if the answer hasn't arrived by here, hold the clock

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class LakeScene {
  private ctx: CanvasRenderingContext2D;
  private W = 390;
  private H = 844;
  private GY = 466;
  private narrow = true;
  private dpr = 1;
  private sim: Sim | null = null;
  private cuts: number[] | null = null;
  private silhouettes: { base: HTMLCanvasElement; ghost: HTMLCanvasElement; glow: HTMLCanvasElement } | null =
    null;
  private r = rng(7);
  private reduceMotion = false;
  /** Called once when the reveal has played out. */
  onSettled: (() => void) | null = null;
  /** Moments in the reveal, for sound. Durations are in real seconds. */
  onEvent: ((e: { kind: "rumble" | "crumble"; seconds: number } | { kind: "fall" }) => void) | null = null;

  constructor(
    private canvas: HTMLCanvasElement,
    private art: SceneAssets,
    /** CSS font-family for the pixel font (next/font renames families). */
    private pixelFont: string,
  ) {
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas 2D is not available");
    this.ctx = ctx;
    this.reduceMotion =
      typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  /** groundY: where the character stands, in CSS px from the top. */
  resize(W: number, H: number, groundY: number, narrow: boolean) {
    this.W = W;
    this.H = H;
    this.GY = groundY;
    this.narrow = narrow;
    this.dpr = Math.min(2, window.devicePixelRatio || 1);
    this.canvas.width = Math.round(W * this.dpr);
    this.canvas.height = Math.round(H * this.dpr);
    const s = this.sim;
    if (s?.data) {
      this.frame(s.data);
      s.cols = this.freshCols(s.t >= CRUMBLE ? s.edgeX : null);
      s.bits = [];
      s.front = s.t >= CRUMBLE ? s.edgeX : W;
    }
  }

  // ----- geometry -----

  private get CX() {
    return this.W / 2;
  }
  /** Screen px per unit of `hs` (the value distance shown either side of centre). */
  private get K() {
    return this.W * 0.37;
  }
  private geo() {
    const sc = Math.max(this.GY / FEET, this.W / IW, this.narrow ? (5 * this.H) / 844 : 0);
    const focus = this.narrow ? 0.38 : 0.5;
    const left = Math.round(this.W / 2 - IW * sc * focus);
    const top = this.GY - FEET * sc;
    return { sc, left, top, bottom: top + IH * sc };
  }
  /** Character size, CSS px per sprite pixel. */
  private heroScale() {
    return this.geo().sc * (this.narrow ? 0.45 : 0.6);
  }
  private map(v: number) {
    const s = this.sim!;
    return this.CX + ((v - s.at) * this.K) / s.hs;
  }

  // ----- art helpers -----

  private ready() {
    return (
      this.art.lake.complete &&
      this.art.lake.naturalWidth > 0 &&
      this.art.hero.complete &&
      this.art.hero.naturalWidth > 0
    );
  }

  /** Per image column, the row where solid ground starts (below water or sky). */
  private groundRows(): number[] {
    if (this.cuts) return this.cuts;
    const c = document.createElement("canvas");
    c.width = IW;
    c.height = IH;
    const g = c.getContext("2d")!;
    g.drawImage(this.art.lake, 0, 0, IW, IH, 0, 0, IW, IH);
    const d = g.getImageData(0, 0, IW, IH).data;
    const cuts = new Array<number>(IW);
    for (let x = 0; x < IW; x++) {
      let r0 = 126;
      for (let y = 125; y >= 86; y--) {
        const i = (y * IW + x) * 4;
        const waterOrSky = d[i + 2]! > d[i]! + 30 && d[i + 2]! > 110;
        if (waterOrSky) break;
        r0 = y;
      }
      cuts[x] = r0;
    }
    return (this.cuts = cuts);
  }

  private heroArt() {
    if (this.silhouettes) return this.silhouettes;
    const mk = (fill: string | null) => {
      const c = document.createElement("canvas");
      c.width = HW;
      c.height = HH;
      const g = c.getContext("2d")!;
      g.drawImage(this.art.hero, HX, HY, HW, HH, 0, 0, HW, HH);
      if (fill) {
        g.globalCompositeOperation = "source-in";
        g.fillStyle = fill;
        g.fillRect(0, 0, HW, HH);
      }
      return c;
    };
    return (this.silhouettes = { base: mk(null), ghost: mk("#dfe8ff"), glow: mk("#f8d800") });
  }

  private lakeFrame(time: number) {
    const k = Math.floor((time * 1000) / FRAME_MS) % (2 * FRAMES - 2);
    const f = k < FRAMES ? k : 2 * FRAMES - 2 - k;
    return { sx: (f % 3) * IW, sy: Math.floor(f / 3) * IH };
  }

  // ----- the reveal -----

  /** Lock-in: the reveal starts at once; the answer can arrive a moment later. */
  lock() {
    this.sim = {
      t: 0,
      data: null,
      at: 0,
      hs: 1,
      edgeX: this.W,
      front: this.W,
      D: 2,
      cols: this.freshCols(null),
      bits: [],
      dust: [],
      crowd: [],
      walker: { y: 0, vy: 0, rot: 0, falling: false },
      settled: false,
      settleT: 0,
      done: false,
      rumbled: false,
      crumbled: false,
    };
  }

  /** The server's answer. Call after lock(). */
  reveal(data: RevealData) {
    if (!this.sim) this.lock();
    const s = this.sim!;
    s.data = data;
    this.frame(data);
    const r = rng(Math.round(Math.abs(data.answer) * 7) + 1);
    s.crowd = data.ghosts
      .map((v) => ({
        v,
        y: 0,
        vy: 0,
        rot: 0,
        falling: false,
        dir: r() < 0.5 ? -1 : 1,
        fadeAt: 1.85 + r() * 0.5,
        lift: Math.floor(r() * 3) * 4,
      }))
      .sort((a, b) => a.lift - b.lift);
  }

  /** Frame the view: the player stays centred and the answer fits on screen. */
  private frame(d: RevealData) {
    const s = this.sim!;
    // After a timeout there's no guess: stand just past the edge.
    s.at = d.guess ?? d.answer + d.span * 0.3;
    s.hs = Math.max(Math.abs(d.answer - s.at) * 1.25, d.span);
    s.edgeX = this.CX + ((d.answer - s.at) * this.K) / s.hs;
    s.D = 1.2 + 2.2 * Math.max(0, (this.W - s.edgeX) / this.W);
  }

  private freshCols(goneFrom: number | null) {
    return Array.from({ length: Math.ceil(this.W / T) }, (_, i) => {
      const x = i * T;
      if (goneFrom === null) return { gone: false, trim: null as number | null };
      if (x >= goneFrom) return { gone: true, trim: null };
      if (x + T > goneFrom) return { gone: false, trim: goneFrom - x };
      return { gone: false, trim: null };
    });
  }

  step(dtRaw: number) {
    const s = this.sim;
    if (!s) return;
    const { W, H, GY } = this;
    const dt = dtRaw * SPEED;
    // Hold before the ghosts appear until the answer is in.
    s.t = s.data ? s.t + dt : Math.min(WAIT_AT, s.t + dt);
    const t = s.t;
    if (!s.data) return;

    if (t >= RUMBLE && !s.rumbled) {
      s.rumbled = true;
      this.onEvent?.({ kind: "rumble", seconds: (CRUMBLE - RUMBLE) / SPEED });
    }
    if (t >= CRUMBLE && !s.crumbled) {
      s.crumbled = true;
      this.onEvent?.({ kind: "crumble", seconds: s.D / SPEED });
    }
    if (t >= RUMBLE && t < CRUMBLE + 0.3 && this.r() < 0.6)
      s.dust.push({
        x: this.r() * W,
        y: GY - 2,
        vx: (this.r() - 0.5) * 20,
        vy: -20 - this.r() * 30,
        life: 0.6 + this.r() * 0.4,
      });
    s.dust = s.dust.filter((d) => {
      d.life -= dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      return d.life > 0;
    });

    let u = 0;
    if (t >= CRUMBLE) {
      u = Math.min(1, (t - CRUMBLE) / s.D);
      s.front = W + (s.edgeX - W) * (1 - Math.pow(1 - u, 4));
      const g = this.geo(),
        rows = this.groundRows();
      s.cols.forEach((c, i) => {
        const x = i * T;
        if (!c.gone && x >= s.edgeX && s.front <= x + T * 0.5) {
          c.gone = true;
          const ix = Math.max(0, Math.min(IW - 1, Math.floor((x + T / 2 - g.left) / g.sc)));
          for (let y = g.top + rows[ix]! * g.sc, row = 0; y < H && row < MAX_ROWS; y += T, row++)
            s.bits.push({
              sx: (x + T / 2 - g.left) / g.sc,
              sy: (y + T / 2 - g.top) / g.sc,
              x: x + T / 2,
              y: y + T / 2,
              vx: (this.r() - 0.5) * 60,
              vy: -this.r() * 80,
              rot: 0,
              vr: (this.r() - 0.5) * 5,
              delay: row * 0.012 + this.r() * 0.06,
            });
        }
        if (x < s.edgeX && x + T > s.edgeX && s.front <= x + T) c.trim = s.edgeX - x;
      });
      if (s.at > s.data.answer && !s.walker.falling && s.front <= this.CX + 4) {
        s.walker.falling = true;
        this.onEvent?.({ kind: "fall" });
        s.walker.vy = -120;
      }
      for (const c of s.crowd)
        if (c.v > s.data.answer && !c.falling && s.front <= this.map(c.v) + 2) {
          c.falling = true;
          c.vy = -50 - this.r() * 60;
        }
    }
    const fall = (o: Body & { dir?: number }) => {
      if (!o.falling) return;
      o.vy += 650 * dt;
      o.y += o.vy * dt;
      o.rot += dt * 3 * (o.dir ?? 1);
    };
    fall(s.walker);
    s.crowd.forEach(fall);
    s.bits = s.bits.filter((p) => {
      if ((p.delay -= dt) > 0) return true;
      p.vy += 750 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.vr * dt;
      return p.y < H + 40;
    });
    if (u >= 1 && !s.settled) {
      s.settled = true;
      s.settleT = t;
    }
    if (s.settled && !s.done && t > s.settleT + 1.7) {
      s.done = true;
      this.onSettled?.();
    }
  }

  /** Back to the idle shore for the next question. */
  reset() {
    this.sim = null;
  }

  // ----- drawing -----

  draw(time: number) {
    const ctx = this.ctx;
    const { W, H, GY } = this;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.imageSmoothingEnabled = false;
    if (!this.ready()) {
      ctx.fillStyle = "#7fc3ec";
      ctx.fillRect(0, 0, W, H);
      return;
    }
    const s = this.sim;
    const g = this.geo();
    const fr = this.lakeFrame(time);

    ctx.save();
    if (s && s.t >= RUMBLE && !s.settled && !this.reduceMotion) {
      const amp = s.t < CRUMBLE ? (3 * (s.t - RUMBLE)) / (CRUMBLE - RUMBLE) : 2;
      ctx.translate(Math.round(Math.sin(time * 70) * amp), Math.round(Math.cos(time * 53) * amp * 0.6));
    }
    ctx.fillStyle = "#7fc3ec";
    ctx.fillRect(-8, -8, W + 16, Math.max(0, g.top) + 8);
    ctx.drawImage(this.art.lake, fr.sx, fr.sy, IW, IH, g.left, g.top, IW * g.sc, IH * g.sc);
    if (g.bottom < H + 8) {
      ctx.fillStyle = SOIL;
      ctx.fillRect(-8, g.bottom, W + 16, H - g.bottom + 8);
    }

    // where the ground has gone, the drop shows through
    if (s) {
      const grad = ctx.createLinearGradient(0, g.top + 104 * g.sc, 0, H);
      grad.addColorStop(0, "#3c7882");
      grad.addColorStop(1, "#0a1428");
      ctx.fillStyle = grad;
      s.cols.forEach((c, i) => {
        const x = i * T;
        if (c.gone) this.drop(x, x + T, g);
        else if (c.trim !== null && c.trim < T) this.drop(x + Math.max(0, c.trim), x + T, g);
      });
      // dust
      for (const d of s.dust) {
        ctx.globalAlpha = Math.min(1, d.life) * 0.8;
        ctx.fillStyle = "#e8d8b8";
        ctx.fillRect(Math.round(d.x / 2) * 2, Math.round(d.y / 2) * 2, 4, 4);
      }
      ctx.globalAlpha = 1;
      // falling chunks, cut from the art
      const bs = T / g.sc;
      for (const p of s.bits) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        if (p.sy < IH)
          ctx.drawImage(
            this.art.lake,
            fr.sx + p.sx - bs / 2,
            fr.sy + p.sy - bs / 2,
            bs,
            bs,
            -T / 2,
            -T / 2,
            T,
            T,
          );
        else {
          ctx.fillStyle = SOIL;
          ctx.fillRect(-T / 2, -T / 2, T, T);
        }
        ctx.restore();
      }
      // ghosts
      const gs = this.heroScale() * 0.65;
      for (const c of s.crowd) {
        const x = this.map(c.v);
        if (x > W + 20 || x < -20) continue;
        const a = Math.min(1, Math.max(0, (s.t - c.fadeAt) / 0.25));
        if (a <= 0) continue;
        ctx.globalAlpha = a * (c.falling ? 0.55 : 0.42);
        this.hero(x, GY - c.lift + c.y, gs, "ghost", c.rot);
      }
      ctx.globalAlpha = 1;
    }

    // you
    const hsc = this.heroScale();
    let hop = 0;
    if (s?.settled && !s.walker.falling) {
      const k = s.t - s.settleT;
      if (k < 0.9) hop = -Math.abs(Math.sin(k * 10)) * 18;
    }
    if (!s) hop = Math.sin(time * 4) > 0.95 ? -2 : 0;
    const wy = GY + (s ? s.walker.y : 0) + hop;
    this.hero(this.CX, wy, hsc, "you", s ? s.walker.rot : 0);
    if (!s || !s.walker.falling || s.walker.y < 120)
      this.youMarker(this.CX, wy - Math.round(HH * hsc + 24) + Math.round(Math.sin(time * 5) * 2));

    // the edge flag
    if (s?.settled && s.data) this.flag(Math.round(s.edgeX), s.data.answerLabel);
    ctx.restore();
  }

  private drop(xa: number, xb: number, g: ReturnType<LakeScene["geo"]>) {
    const ctx = this.ctx,
      rows = this.groundRows();
    for (let px = xa; px < xb;) {
      const ix = Math.floor((px - g.left) / g.sc + 1e-6);
      // Always move forward: with a fractional scale, rounding could otherwise stall the loop.
      const nx = Math.min(xb, Math.max(px + 0.5, g.left + (ix + 1) * g.sc));
      const row = ix >= 0 && ix < IW ? rows[ix]! : 104;
      const y0 = g.top + row * g.sc;
      ctx.fillRect(px, y0, nx - px, this.H - y0 + 8);
      px = nx;
    }
  }

  private hero(x: number, y: number, scale: number, kind: "you" | "ghost", rot: number) {
    const ctx = this.ctx,
      h = this.heroArt();
    ctx.save();
    ctx.translate(x, y);
    if (rot) ctx.rotate(rot);
    const w = HW * scale,
      ht = HH * scale,
      x0 = -w / 2,
      y0 = -ht;
    if (kind === "you") {
      for (const [dx, dy] of [
        [-3, 0],
        [3, 0],
        [0, -3],
        [0, 3],
        [-2, -2],
        [2, -2],
        [-2, 2],
        [2, 2],
      ] as const)
        ctx.drawImage(h.glow, x0 + dx, y0 + dy, w, ht);
      ctx.drawImage(h.base, x0, y0, w, ht);
    } else ctx.drawImage(h.ghost, x0, y0, w, ht);
    ctx.restore();
  }

  private youMarker(x: number, my: number) {
    const ctx = this.ctx;
    ctx.font = `8px ${this.pixelFont}`;
    ctx.textAlign = "center";
    ctx.fillStyle = "#1a1a2e";
    ctx.fillRect(x - 16, my - 10, 32, 14);
    ctx.fillStyle = "#f8d800";
    ctx.fillText("YOU", x, my + 1);
    ctx.fillRect(x - 4, my + 4, 8, 4);
    ctx.fillRect(x - 2, my + 8, 4, 4);
    ctx.textAlign = "left";
  }

  private flag(ex: number, label: string) {
    const ctx = this.ctx,
      GY = this.GY,
      W = this.W;
    ctx.fillStyle = "#fcfcfc";
    ctx.fillRect(ex - 2, GY - 96, 4, 96);
    ctx.fillStyle = "#e40058";
    ctx.fillRect(ex + 2, GY - 96, 28, 8);
    ctx.fillRect(ex + 2, GY - 88, 18, 8);
    ctx.fillRect(ex + 2, GY - 80, 8, 8);
    ctx.font = `20px ${this.pixelFont}`;
    const tw = ctx.measureText(label).width + 24;
    const lx = Math.min(W - tw - 6, Math.max(6, ex - tw / 2));
    ctx.fillStyle = "#1a1a2e";
    ctx.fillRect(lx, GY - 146, tw, 40);
    ctx.fillStyle = "#fcfcfc";
    ctx.fillText(label, lx + 12, GY - 116);
  }
}
