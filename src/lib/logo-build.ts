/**
 * Animation de construction du logo « X—X » (HordeLogoAnimated) : la barre, puis les branches
 * des deux croix qui glissent en s'allongeant, précédées d'une traînée au dégradé de marque,
 * puis les arrondis des croisements (et le ©). Utilisée par l'intro de la landing (SiteIntro)
 * et par le logo du hero en mobile.
 *
 * Chaque ligne a 4 points (tête colorée, tête pleine, queue pleine, queue colorée), menés chacun
 * par un ressort à amortissement critique, donc sans rebond. unbuild() joue le même mouvement à
 * l'envers : les arrondis rentrent, puis les lignes repartent d'où elles sont venues.
 */

type Point = { x: number; v: number; target: number; k: number; c: number; lag: number };
type Line = {
  axis: 'x' | 'y';
  a: number;
  L: number;
  dir: 1 | -1;
  D: number;
  t0: number;
  trail: SVGRectElement;
  solid: SVGRectElement;
};

// Croix de gauche : branches du haut. Croix de droite : du bas, de plus loin, 0,15 s après,
// dans l'ordre inverse. a : début de la ligne sur son axe local ; L : longueur ;
// dir : sens d'avancée ; D : distance parcourue ; t0 : départ (s).
const LINES = {
  bar: { axis: 'x', a: 0, L: 149, dir: 1, D: 170, t0: 0 },
  d1: { axis: 'y', a: 0, L: 60.2854, dir: 1, D: 100, t0: 0.12 },
  d2: { axis: 'y', a: 42.6289, L: 60.2854, dir: -1, D: 100, t0: 0.2 },
  d3: { axis: 'y', a: 0, L: 60.2854, dir: -1, D: 125, t0: 0.37 },
  d4: { axis: 'y', a: 42.6328, L: 60.2854, dir: 1, D: 125, t0: 0.29 },
} as const;

const SPRINGS = {
  cHead: { k: 420, lag: 0 },
  wHead: { k: 340, lag: 0.05 },
  wTail: { k: 230, lag: 0.07 },
  cTail: { k: 180, lag: 0.09 },
};
const FILLET_T0 = 0.7; // s : les arrondis poussent une fois les croix presque posées
const FK = 320;
// À l'envers : les queues repartent d'abord, les têtes suivent (ordre inverse de l'arrivée).
const REVERSE_LAG: Record<string, number> = { cTail: 0, wTail: 0.02, wHead: 0.04, cHead: 0.06 };
const REVERSE_FILLETS = 0.1; // s : les arrondis rentrent avant que les lignes repartent

export function createLogoAnimator(svg: SVGSVGElement) {
  const lines: Line[] = [...svg.querySelectorAll<SVGGElement>('[data-line]')].map((g) => ({
    ...LINES[g.dataset.line as keyof typeof LINES],
    trail: g.querySelector('.trail') as SVGRectElement,
    solid: g.querySelector('.solid') as SVGRectElement,
  }));
  const fillets = [...svg.querySelectorAll<SVGGraphicsElement>('.fillet')].map((el) => ({
    el,
    o: el.dataset.o!.split(' ').map(Number),
    x: 0,
    v: 0,
    target: 1,
  }));

  const toAxis = (l: Line, q: number) => (l.dir > 0 ? l.a + q : l.a + l.L - q);
  const place = (rect: SVGRectElement, l: Line, q1: number, q2: number) => {
    const p1 = toAxis(l, q1);
    const p2 = toAxis(l, q2);
    rect.setAttribute(l.axis, String(Math.min(p1, p2)));
    rect.setAttribute(l.axis === 'x' ? 'width' : 'height', String(Math.max(0, Math.abs(p2 - p1))));
  };

  // Repliée : chaque ligne réduite à un point, loin derrière sa position finale.
  const state = lines.map((l) => {
    const pts: Record<string, Point> = {};
    for (const [name, s] of Object.entries(SPRINGS)) {
      pts[name] = { x: l.L - l.D, v: 0, target: 0, c: 2 * Math.sqrt(s.k), ...s };
    }
    return { l, pts, t: 0, delay: l.t0 };
  });

  let reversing = false;
  let clock = 0;
  let last = 0;
  let frame = 0;
  let done: (() => void) | null = null;

  const render = () => {
    for (const { l, pts, t } of state) {
      const vis = t >= l.t0 || reversing ? '' : 'hidden';
      l.trail.style.visibility = vis;
      l.solid.style.visibility = vis;
      place(l.trail, l, pts.cTail.x, pts.cHead.x);
      place(l.solid, l, pts.wTail.x, pts.wHead.x);
    }
    for (const f of fillets) {
      const [x, y] = f.o;
      const k = Math.max(0, f.x);
      f.el.setAttribute('transform', `translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`);
    }
  };

  const step = (now: number) => {
    const dt = Math.min(0.032, (now - last) / 1000);
    last = now;
    clock += dt;
    let moving = false;

    for (const st of state) {
      st.t += dt;
      for (const p of Object.values(st.pts)) {
        if (st.t < st.delay + p.lag) {
          moving = true;
          continue;
        }
        for (let i = 0; i < 4; i++) {
          const h = dt / 4;
          p.v += (-p.k * (p.x - p.target) - p.c * p.v) * h;
          p.x += p.v * h;
        }
        if (Math.abs(p.x - p.target) > 0.02 || Math.abs(p.v) > 0.05) moving = true;
      }
    }
    for (const f of fillets) {
      if (!reversing && clock < FILLET_T0) {
        moving = true;
        continue;
      }
      for (let i = 0; i < 4; i++) {
        const h = dt / 4;
        f.v += (-FK * (f.x - f.target) - 2 * Math.sqrt(FK) * f.v) * h;
        f.x += f.v * h;
      }
      if (Math.abs(f.x - f.target) > 0.002 || Math.abs(f.v) > 0.01) moving = true;
    }

    render();
    if (moving) {
      frame = requestAnimationFrame(step);
      return;
    }
    frame = 0;
    for (const st of state) for (const p of Object.values(st.pts)) p.x = p.target;
    for (const f of fillets) f.x = f.target;
    render();
    const resolve = done;
    done = null;
    resolve?.();
  };

  const run = () =>
    new Promise<void>((resolve) => {
      done = resolve;
      clock = 0;
      last = performance.now();
      if (!frame) frame = requestAnimationFrame(step);
    });

  return {
    /** Logo replié (invisible), prêt à se construire. */
    collapse() {
      cancelAnimationFrame(frame);
      frame = 0;
      reversing = false;
      for (const st of state) {
        st.t = 0;
        st.delay = st.l.t0;
        for (const [name, p] of Object.entries(st.pts)) {
          p.x = st.l.L - st.l.D;
          p.v = 0;
          p.lag = SPRINGS[name as keyof typeof SPRINGS].lag;
        }
      }
      for (const f of fillets) {
        f.x = 0;
        f.v = 0;
      }
      render();
    },
    /** Construit le logo ; la promesse se résout quand tout est posé. */
    build() {
      reversing = false;
      for (const st of state) {
        st.t = 0;
        st.delay = st.l.t0;
        for (const [name, p] of Object.entries(st.pts)) p.target = name.endsWith('Head') ? st.l.L : 0;
      }
      for (const f of fillets) f.target = 1;
      return run();
    },
    /** Défait le logo (le même mouvement à l'envers). */
    unbuild() {
      reversing = true;
      const maxT0 = Math.max(...state.map((st) => st.l.t0));
      for (const st of state) {
        st.t = 0;
        st.delay = REVERSE_FILLETS + (maxT0 - st.l.t0) * 0.4;
        for (const [name, p] of Object.entries(st.pts)) {
          p.target = st.l.L - st.l.D;
          p.lag = REVERSE_LAG[name];
          p.v = 0;
        }
      }
      for (const f of fillets) f.target = 0;
      return run();
    },
  };
}
