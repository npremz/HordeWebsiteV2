/**
 * Arthur — worker du visage 2D (repli sans WebGL : navigateur intégré, WebGL désactivé…) : le
 * visage est dessiné ici, puis copié tel quel dans l'OffscreenCanvas transféré par la page. Même
 * image qu'en le dessinant dans la page, mais le thread principal n'en porte plus le coût.
 *
 * Mêmes messages que ./body.worker (sans la pose, inutile en 2D).
 */
import { FACE_H, FACE_W, FaceRenderer, type FaceOptions } from './face';
import type { ExpressionName } from './expressions';

type Incoming =
  | { type: 'init'; canvas: OffscreenCanvas; face?: FaceOptions; expression: ExpressionName }
  | { type: 'frame'; dt: number; look: [number, number] }
  | { type: 'expression'; name: ExpressionName; immediate?: boolean }
  | { type: 'blink'; enabled: boolean }
  | { type: 'resize' }
  | { type: 'dispose' }
  | { type: 'thumbnails'; items: { name: ExpressionName; canvas: OffscreenCanvas }[] };

// Portée du worker (typée à la main : le projet compile avec la bibliothèque DOM).
const scope = self as unknown as {
  onmessage: ((event: MessageEvent<Incoming>) => void) | null;
  postMessage(message: unknown): void;
  close(): void;
};
let face: FaceRenderer | null = null;
let output: OffscreenCanvasRenderingContext2D | null = null;

const present = () => {
  if (!face || !output) return;
  output.clearRect(0, 0, FACE_W, FACE_H);
  output.drawImage(face.canvas as unknown as OffscreenCanvas, 0, 0);
};

scope.onmessage = (event: MessageEvent<Incoming>) => {
  const message = event.data;
  switch (message.type) {
    case 'init': {
      try {
        message.canvas.width = FACE_W;
        message.canvas.height = FACE_H;
        output = message.canvas.getContext('2d');
        if (!output) throw new Error('2D indisponible');
        face = new FaceRenderer(message.face);
        face.setExpression(message.expression, true);
        face.update(0);
        present();
        scope.postMessage({ type: 'ready', software: false });
      } catch (error) {
        scope.postMessage({ type: 'error', message: String(error) });
      }
      break;
    }
    case 'frame':
      if (face) {
        face.setLook(message.look[0], message.look[1]);
        if (face.update(message.dt)) present();
      }
      scope.postMessage({ type: 'done' });
      break;
    case 'expression':
      face?.setExpression(message.name, message.immediate);
      break;
    case 'blink':
      if (face) face.autoBlink = message.enabled;
      break;
    case 'dispose':
      face = null;
      output = null;
      scope.close();
      break;
    case 'thumbnails':
      // Vignettes du lab : dessinées ici, la page n'a rien à faire. Le worker s'arrête ensuite.
      for (const item of message.items) FaceRenderer.thumbnail(item.name, item.canvas as unknown as HTMLCanvasElement);
      scope.close();
      break;
  }
};
