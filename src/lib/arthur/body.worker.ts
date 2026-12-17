/**
 * Arthur — worker de rendu : la scène three.js (./body) et le visage (./face) sont dessinés ici,
 * dans un OffscreenCanvas transféré par la page, hors du thread principal.
 *
 * Le thread principal ne fait plus que calculer la pose (quelques opérations) et l'envoyer : le
 * rendu 3D, même lent (appareil sans carte graphique, rendu logiciel), ne bloque plus ni le
 * défilement, ni la saisie, ni les animations de la page. Le rendu est identique.
 *
 * Messages reçus (voir ./remote-body) :
 *   init    { canvas, width, height, dpr, face, expression }
 *   frame   { dt, pose, look: [x, y] }       → répond « done » une fois l'image dessinée
 *   expression { name, immediate }  ·  blink { enabled }  ·  resize { width, height, dpr }  ·  dispose
 * Messages envoyés : ready { software } · error { message } · done
 */
import { createBody, type Body, type BodyPose, type BodySize } from './body';
import { FaceRenderer, type FaceOptions } from './face';
import type { ExpressionName } from './expressions';

type Incoming =
  | ({ type: 'init'; canvas: OffscreenCanvas; face?: FaceOptions; expression: ExpressionName } & BodySize)
  | { type: 'frame'; dt: number; pose: BodyPose; look: [number, number] }
  | { type: 'expression'; name: ExpressionName; immediate?: boolean }
  | { type: 'blink'; enabled: boolean }
  | ({ type: 'resize' } & BodySize)
  | { type: 'dispose' };

// Portée du worker (typée à la main : le projet compile avec la bibliothèque DOM).
const scope = self as unknown as {
  onmessage: ((event: MessageEvent<Incoming>) => void) | null;
  postMessage(message: unknown): void;
  close(): void;
};
let face: FaceRenderer | null = null;
let body: Body | null = null;
/** Taille reçue pendant le chargement du modèle : appliquée dès que la scène existe. */
let pendingSize: BodySize | null = null;
let disposed = false;

scope.onmessage = async (event: MessageEvent<Incoming>) => {
  const message = event.data;
  switch (message.type) {
    case 'init': {
      try {
        face = new FaceRenderer(message.face);
        face.setExpression(message.expression, true);
        const created = await createBody(
          { canvas: message.canvas, width: message.width, height: message.height, dpr: message.dpr },
          face.canvas,
        );
        if (disposed) {
          created.dispose();
          return;
        }
        body = created;
        if (pendingSize) body.resize(pendingSize);
        scope.postMessage({ type: 'ready', software: body.software });
      } catch (error) {
        scope.postMessage({ type: 'error', message: String(error) });
      }
      break;
    }
    case 'frame': {
      if (face && body) {
        face.setLook(message.look[0], message.look[1]);
        if (face.update(message.dt)) body.faceChanged();
        body.apply(message.pose);
        body.render();
      }
      scope.postMessage({ type: 'done' });
      break;
    }
    case 'expression':
      face?.setExpression(message.name, message.immediate);
      break;
    case 'blink':
      if (face) face.autoBlink = message.enabled;
      break;
    case 'resize': {
      const size = { width: message.width, height: message.height, dpr: message.dpr };
      if (body) body.resize(size);
      else pendingSize = size;
      break;
    }
    case 'dispose':
      disposed = true;
      body?.dispose();
      body = null;
      face = null;
      scope.close();
      break;
  }
};
