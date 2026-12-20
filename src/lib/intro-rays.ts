/**
 * Les 6 lignes de fond de l'intro de la landing (SiteIntro), dessinées dans un canvas.
 *
 * Elles se croisent au centre du globe 3D du hero (GlobeSpin) et sont parcourues par le dégradé
 * de marque qui défile. Au départ de l'intro, le globe est figé pôle face à l'observateur : ses
 * 6 méridiens y sont des droites qui partent du pôle, tous les 30°, exactement comme ces lignes.
 * D'où l'enchaînement, sans coupure :
 *  1. build : les lignes poussent depuis le centre jusqu'aux bords de l'écran ;
 *  2. leave (fondu du noir) : elles se raccourcissent jusqu'au bord de la sphère, où elles
 *     recouvrent pile les méridiens du globe ;
 *  3. follow (fin de l'intro, le globe se remet à tourner) : elles sont dessinées comme ces
 *     méridiens, avec l'angle du globe à chaque image, donc elles tournent avec lui ; la couleur
 *     se retire le long des méridiens, du pôle vers le bord, et laisse le globe seul.
 */

const TILT = (20 * Math.PI) / 180; // même inclinaison que src/lib/globe-draw.ts
const LINES = 6; // tous les 30° (= MERIDIANS du globe)
const PALETTE = ['#6f2cff', '#1f5bff', '#0e9f3a', '#b38f00', '#f06a00', '#e2207f', '#6f2cff'];
const SEGMENTS = 64; // segments par demi-ligne (une couleur par segment)
const BUILD_MS = 900;
const BUILD_STAGGER = 60;
const LEAVE_MS = 700;
const FOLLOW_MS = 1400;

const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp01 = (t: number) => Math.max(0, Math.min(1, t));

const rgb = PALETTE.map((hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)));
// Couleur du dégradé de marque à la position u (boucle sur [0, 1)).
function brand(u: number): string {
  const f = (((u % 1) + 1) % 1) * (rgb.length - 1);
  const i = Math.floor(f);
  const t = f - i;
  const a = rgb[i];
  const b = rgb[i + 1];
  return `rgb(${a.map((v, k) => Math.round(v + (b[k] - v) * t)).join(',')})`;
}

declare global {
  interface Window {
    /** Angle courant du globe du hero (GlobeSpin avec introAngle). */
    __hordeGlobeAngle?: () => number;
  }
}

export function createIntroRays(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  const globe = document.querySelector<HTMLElement>('[data-globe-spin]');
  const area = globe?.parentElement ?? null; // le hero : il coupe le globe
  let phase: 'idle' | 'build' | 'leave' | 'follow' = 'idle';
  let t0 = 0;
  let followAt = 0; // début du retrait de la couleur (fin de l'intro)
  let frame = 0;
  let dpr = 1;

  // Géométrie du globe dans le repère du canvas (px CSS).
  const geometry = () => {
    const c = canvas.getBoundingClientRect();
    const g = globe?.getBoundingClientRect();
    const h = area?.getBoundingClientRect();
    const cx = g ? g.left + g.width / 2 - c.left : c.width / 2;
    const cy = g ? g.top + g.height / 2 - c.top : c.height / 2;
    // Rayon de la sphère : mêmes proportions que globe-draw (r = côté × 718 / 1472).
    const r = g ? (g.width * 718) / 1472 : Math.min(c.width, c.height) / 2;
    const far = Math.max(
      Math.hypot(cx, cy),
      Math.hypot(c.width - cx, cy),
      Math.hypot(cx, c.height - cy),
      Math.hypot(c.width - cx, c.height - cy),
    );
    const clipBottom = h ? h.bottom - c.top : c.height;
    return { w: c.width, h: c.height, cx, cy, r, far, clipBottom };
  };

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const box = canvas.getBoundingClientRect();
    canvas.width = Math.round(box.width * dpr);
    canvas.height = Math.round(box.height * dpr);
  };

  // Une demi-ligne : points le long du paramètre s (0 = centre/pôle), couleurs qui défilent.
  const stroke = (pts: { x: number; y: number; s: number; on: boolean }[], flow: number, period: number) => {
    if (!ctx) return;
    for (let j = 0; j < pts.length - 1; j++) {
      const a = pts[j];
      const b = pts[j + 1];
      if (!a.on || !b.on) continue;
      ctx.strokeStyle = brand((a.s + b.s) / 2 / period + flow);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
  };

  const draw = (now: number) => {
    if (!ctx) return;
    const { w, h, cx, cy, r, far, clipBottom } = geometry();
    const elapsed = now - t0;
    const period = Math.max(w, h) * 0.4; // longueur d'un tour du dégradé (≈ 40vmax)
    const time = now / 1600; // un tour du dégradé en 1,6 s

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 1;
    ctx.save();

    // Coupe : rien (intro) → le hero, comme le globe, au fil du fondu.
    let cut = h;
    if (phase === 'leave') cut = h + (clipBottom - h) * easeInOut(clamp01(elapsed / LEAVE_MS));
    else if (phase === 'follow') cut = clipBottom;
    ctx.beginPath();
    ctx.rect(0, 0, w, cut);
    ctx.clip();

    if (phase === 'build' || phase === 'leave') {
      // Droites qui partent du centre, tous les 30° (12 demi-lignes).
      for (let k = 0; k < LINES * 2; k++) {
        const line = k % LINES;
        let len: number;
        if (phase === 'build') len = far * easeOut(clamp01((elapsed - line * BUILD_STAGGER) / BUILD_MS));
        else len = far + (r - far) * easeInOut(clamp01(elapsed / LEAVE_MS));
        if (len <= 0) continue;
        const th = (k * Math.PI) / LINES;
        const dx = Math.cos(th);
        const dy = -Math.sin(th);
        const pts = [];
        for (let j = 0; j <= SEGMENTS; j++) {
          const s = (j / SEGMENTS) * len;
          pts.push({ x: cx + dx * s, y: cy + dy * s, s, on: true });
        }
        stroke(pts, (line % 2 ? 1 : -1) * time, period);
      }
    } else if (phase === 'follow') {
      // Méridiens du globe, avec son angle : même projection que globe-draw. Au départ (pôle
      // face à nous), chaque demi-méridien est la demi-ligne de même direction, et s = r·cos(lat)
      // y est la distance au centre : couleurs et positions se raccordent exactement.
      const angle = window.__hordeGlobeAngle?.() ?? (-110 * Math.PI) / 180;
      const a = TILT + angle;
      // Pôle face à nous : sud (lat -90°) si sin(a) > 0, sinon nord (+90°). Vu par le nord, la
      // demi-ligne de direction k·30° à l'écran est le méridien de longitude -k·30° : on reprend
      // ses couleurs (même sens de défilement) pour que le raccord soit exact.
      const pole = Math.sin(a) >= 0 ? -1 : 1;
      const q = followAt ? easeInOut(clamp01((now - followAt) / FOLLOW_MS)) : 0;
      if (q >= 1) return stop();
      // Partie encore colorée : du bord (lat 0) jusqu'à lat0, qui part du pôle vers le bord.
      const lat0 = pole * (Math.PI / 2) * (1 - q);
      for (let k = 0; k < LINES * 2; k++) {
        const line = (pole < 0 ? k : (LINES * 2 - k) % (LINES * 2)) % LINES;
        const lon = (k * Math.PI) / LINES;
        const pts = [];
        for (let j = 0; j <= SEGMENTS; j++) {
          const lat = lat0 + (j / SEGMENTS) * (0 - lat0);
          const x0 = Math.cos(lat) * Math.cos(lon);
          const y0 = Math.sin(lat);
          const z0 = Math.cos(lat) * Math.sin(lon);
          const y = y0 * Math.cos(a) + z0 * Math.sin(a);
          const z = -y0 * Math.sin(a) + z0 * Math.cos(a);
          pts.push({ x: cx + x0 * r, y: cy - y * r, s: r * Math.cos(lat), on: z >= 0 });
        }
        stroke(pts, (line % 2 ? 1 : -1) * time, period);
      }
    }
    ctx.restore();
  };

  const loop = (now: number) => {
    draw(now);
    if (phase !== 'idle') frame = requestAnimationFrame(loop);
  };

  const stop = () => {
    phase = 'idle';
    cancelAnimationFrame(frame);
    canvas.remove();
  };

  return {
    /** Les lignes poussent depuis le centre (une fois le logo posé). Renvoie la durée (ms). */
    build(): number {
      resize();
      window.addEventListener('resize', resize);
      phase = 'build';
      t0 = performance.now();
      frame = requestAnimationFrame(loop);
      return BUILD_MS + (LINES - 1) * BUILD_STAGGER;
    },
    /** Fondu du noir : les lignes se raccourcissent jusqu'au bord de la sphère. */
    leave() {
      phase = 'leave';
      t0 = performance.now();
      window.setTimeout(() => {
        if (phase === 'leave') phase = 'follow';
      }, LEAVE_MS);
    },
    /**
     * Fin de l'intro : l'overlay va être retiré. Le canvas passe dans la page (même place, mais
     * accroché au document pour suivre un éventuel défilement) et la couleur se retire pendant
     * que le globe se remet à tourner.
     */
    detach() {
      const box = canvas.getBoundingClientRect();
      Object.assign(canvas.style, {
        position: 'absolute',
        left: `${box.left + window.scrollX}px`,
        top: `${box.top + window.scrollY}px`,
        width: `${box.width}px`,
        height: `${box.height}px`,
        zIndex: '1',
        pointerEvents: 'none',
      });
      document.body.append(canvas);
      phase = 'follow';
      followAt = performance.now();
      window.removeEventListener('resize', resize);
      // Filet : retiré quoi qu'il arrive.
      window.setTimeout(stop, FOLLOW_MS + 1500);
    },
    stop,
  };
}
