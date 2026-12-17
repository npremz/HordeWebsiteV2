/**
 * Dessin du globe filaire (GlobeSpin) : partagé entre la page (première image, mouvements
 * réduits, navigateurs sans OffscreenCanvas) et le worker qui l'anime (./globe.worker). Le même
 * code produit la même image des deux côtés.
 */
const TILT = (20 * Math.PI) / 180; // inclinaison vers l'observateur
const MERIDIANS = 6; // grands cercles passant par les pôles
const PARALLELS = [-60, -30, 0, 30, 60]; // latitudes, en degrés
const STEPS = 96;
// Surlignements en couleurs : celles des services du site (vert MVP, bleu refonte, rouge landing,
// rose événementiel, orange e-commerce, jaune optimisation, violet audit), une par méridien.
// Versions plus soutenues que celles des cartes, pour bien ressortir sur le fond lilas.
const HIGHLIGHT_COLORS = ["#0E9F3A", "#1F5BFF", "#EE1F1F", "#E2207F", "#F06A00", "#B38F00", "#6F2CFF"];
const HIGHLIGHT_LEN = 0.25; // longueur, en radians de latitude
const HIGHLIGHT_SPEED = 0.176; // parcours pôle à pôle par seconde (≈ 5,7 s), avec easeInOut
// easeInOutCubic : départ et arrivée en douceur, accélération au milieu.
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Géométrie et couleurs du dessin (changent au redimensionnement seulement). */
export interface GlobeParams {
  /** Côté du globe entier, en pixels du canvas. */
  full: number;
  /** Décalage de la partie visible dans le globe entier (px du canvas). */
  offsetX: number;
  offsetY: number;
  /** Taille du canvas de dessin (partie visible). */
  width: number;
  height: number;
  dpr: number;
  color: string;
  fillColor: string;
  highlights: boolean;
  vertical: boolean;
}

type Context = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;
type Point = { x: number; y: number; z: number };

// Point de la sphère (rayon 1) → écran. La sphère tourne autour de l'axe horizontal : la face
// avant monte (de bas en haut). TILT décale la position de départ des pôles.
// Axe vertical : la sphère tourne sur elle-même (face avant vers la gauche), vue de face :
// pôles en haut et en bas, équateur à l'horizontale.
function project(lat: number, lon: number, angle: number, vertical: boolean): Point {
  if (vertical) {
    return {
      x: Math.cos(lat) * Math.cos(lon + angle),
      y: Math.sin(lat),
      z: Math.cos(lat) * Math.sin(lon + angle),
    };
  }
  const x0 = Math.cos(lat) * Math.cos(lon);
  const y0 = Math.sin(lat);
  const z0 = Math.cos(lat) * Math.sin(lon);
  const a = TILT + angle;
  const y = y0 * Math.cos(a) + z0 * Math.sin(a);
  const z = -y0 * Math.sin(a) + z0 * Math.cos(a);
  return { x: x0, y, z };
}

// Trace la partie visible (face avant) d'une courbe de la sphère.
function curve(ctx: Context, points: Point[], cx: number, cy: number, r: number) {
  // Globe opaque : seule la face avant est tracée (la face arrière est cachée).
  ctx.globalAlpha = 1;
  ctx.beginPath();
  let drawing = false;
  for (const p of points) {
    if (p.z >= 0) {
      const sx = cx + p.x * r;
      const sy = cy - p.y * r;
      if (drawing) ctx.lineTo(sx, sy);
      else ctx.moveTo(sx, sy);
      drawing = true;
    } else drawing = false;
  }
  ctx.stroke();
}

export function drawGlobe(ctx: Context, params: GlobeParams, angle: number, clock: number): void {
  const { full: w, offsetX, offsetY, width, height, dpr, color, fillColor, vertical } = params;
  if (!w || !width || !height) return;
  // Coordonnées du globe entier (côté w), décalées sur la partie visible.
  const cx = w / 2 - offsetX;
  const cy = w / 2 - offsetY;
  // Proportions du SVG d'origine (1472 de large) : sphère r 718, anneau épais r 733.
  const r = (w * 718) / 1472;
  ctx.clearRect(0, 0, width, height);
  // Remplissage optionnel (sphère opaque).
  if (fillColor) {
    ctx.fillStyle = fillColor;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = dpr;
  ctx.globalAlpha = 1;

  // Contour fixe : trait fin + anneau épais.
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = (w * 6) / 1472;
  ctx.beginPath();
  ctx.arc(cx, cy, (w * 733) / 1472, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = dpr;

  // Méridiens.
  for (let m = 0; m < MERIDIANS; m++) {
    const lon = (m * Math.PI) / MERIDIANS;
    const pts: Point[] = [];
    for (let i = 0; i <= STEPS * 2; i++) {
      const lat = -Math.PI / 2 + (i / (STEPS * 2)) * Math.PI * 2;
      // Grand cercle complet : on fait le tour par l'autre face (lon + π).
      pts.push(lat <= Math.PI / 2 ? project(lat, lon, angle, vertical) : project(Math.PI - lat, lon + Math.PI, angle, vertical));
    }
    curve(ctx, pts, cx, cy, r);
  }

  // Parallèles.
  for (const deg of PARALLELS) {
    const lat = (deg * Math.PI) / 180;
    const pts: Point[] = [];
    for (let i = 0; i <= STEPS; i++) pts.push(project(lat, (i / STEPS) * Math.PI * 2, angle, vertical));
    curve(ctx, pts, cx, cy, r);
  }

  if (!params.highlights) return;
  // Surlignements : un trait plus foncé glisse le long de chaque demi-méridien, d'un pôle à
  // l'autre (du haut vers le bas), avec des extrémités qui s'estompent. Face avant seulement.
  const halves = MERIDIANS * 2;
  ctx.lineWidth = 1.6 * dpr;
  ctx.lineCap = "round";
  for (let k = 0; k < halves; k++) {
    const lon = (k * Math.PI) / MERIDIANS;
    ctx.strokeStyle = HIGHLIGHT_COLORS[k % HIGHLIGHT_COLORS.length];
    const t = easeInOut((clock * HIGHLIGHT_SPEED + k * 0.37) % 1);
    const head = Math.PI / 2 + HIGHLIGHT_LEN - t * (Math.PI + 2 * HIGHLIGHT_LEN);
    const parts = 8;
    for (let j = 0; j < parts; j++) {
      const a0 = head - (j / parts) * HIGHLIGHT_LEN;
      const a1 = head - ((j + 1) / parts) * HIGHLIGHT_LEN;
      if (a0 > Math.PI / 2 && a1 > Math.PI / 2) continue;
      if (a0 < -Math.PI / 2 && a1 < -Math.PI / 2) continue;
      const p0 = project(Math.max(-Math.PI / 2, Math.min(Math.PI / 2, a0)), lon, angle, vertical);
      const p1 = project(Math.max(-Math.PI / 2, Math.min(Math.PI / 2, a1)), lon, angle, vertical);
      if (p0.z < 0 || p1.z < 0) continue;
      // Plus opaque à la tête, transparent à la queue.
      ctx.globalAlpha = 1 - j / parts;
      ctx.beginPath();
      ctx.moveTo(cx + p0.x * r, cy - p0.y * r);
      ctx.lineTo(cx + p1.x * r, cy - p1.y * r);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
  ctx.lineCap = "butt";
  ctx.strokeStyle = color;
}
