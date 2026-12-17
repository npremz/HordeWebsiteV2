/**
 * Worker d'animation du globe (GlobeSpin) : dessine chaque image dans l'OffscreenCanvas transféré
 * par la page. La page ne calcule que l'angle (quelques opérations) ; le tracé des courbes et
 * l'envoi de l'image à l'écran se font ici, hors du thread principal (sans carte graphique, c'était
 * l'essentiel du travail de la page au repos). Même code de dessin que la page : même image.
 *
 * Messages : init { canvas, params, angle, clock } · params { params } · frame { angle, clock }.
 * Réponse : drawn (après chaque image).
 */
import { drawGlobe, type GlobeParams } from "./globe-draw";

type Incoming =
  | { type: "init"; canvas: OffscreenCanvas; params: GlobeParams; angle: number; clock: number }
  | { type: "params"; params: GlobeParams }
  | { type: "frame"; angle: number; clock: number };

const scope = self as unknown as {
  onmessage: ((event: MessageEvent<Incoming>) => void) | null;
  postMessage(message: unknown): void;
};
let canvas: OffscreenCanvas | null = null;
let ctx: OffscreenCanvasRenderingContext2D | null = null;
let params: GlobeParams | null = null;
let angle = 0;
let clock = 0;

const render = () => {
  if (!ctx || !params) return;
  drawGlobe(ctx, params, angle, clock);
};

const applyParams = (next: GlobeParams) => {
  params = next;
  if (!canvas) return;
  // Redimensionner remet le contexte à zéro : seulement si la taille change.
  if (canvas.width !== next.width) canvas.width = next.width;
  if (canvas.height !== next.height) canvas.height = next.height;
};

scope.onmessage = (event: MessageEvent<Incoming>) => {
  const message = event.data;
  if (message.type === "init") {
    canvas = message.canvas;
    ctx = canvas.getContext("2d");
    angle = message.angle;
    clock = message.clock;
    applyParams(message.params);
  } else if (message.type === "params") {
    applyParams(message.params);
  } else {
    angle = message.angle;
    clock = message.clock;
  }
  render();
  scope.postMessage({ type: "drawn" });
};
