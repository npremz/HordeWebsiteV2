/**
 * Arthur — rendu 3D délégué à un worker (./body.worker) : côté page, un <canvas> dont le dessin
 * est transféré au worker (OffscreenCanvas). La page n'envoie que la pose et le regard à chaque
 * image ; le worker dessine le visage et la scène. Rendu identique, thread principal libre.
 *
 * Contre-pression : une seule image en cours à la fois. Si le worker n'a pas fini la précédente
 * (rendu logiciel lent), la page n'en envoie pas d'autre ; le temps écoulé s'accumule et part avec
 * l'image suivante (les animations gardent leur vitesse, seule la cadence baisse).
 *
 * Navigateur sans OffscreenCanvas WebGL 2 ou worker en échec : createRemoteBody rejette, Arthur
 * dessine alors sur le thread principal comme avant.
 */
import type { BodyPose } from './body';
import type { ExpressionName } from './expressions';
import type { FaceOptions } from './face';

export interface RemoteBody {
  readonly canvas: HTMLCanvasElement;
  readonly software: boolean;
  /** Envoie une image (ou cumule son temps si le worker dessine encore la précédente). */
  frame(dt: number, pose: BodyPose, lookX: number, lookY: number): void;
  setExpression(name: ExpressionName, immediate?: boolean): void;
  setAutoBlink(enabled: boolean): void;
  resize(): void;
  dispose(): void;
}

/** OffscreenCanvas transférable avec WebGL 2 (Chrome 69+, Firefox 105+, Safari 17+). */
export function canRenderInWorker(): boolean {
  try {
    if (typeof Worker === 'undefined' || typeof OffscreenCanvas === 'undefined') return false;
    if (!('transferControlToOffscreen' in HTMLCanvasElement.prototype)) return false;
    const gl = new OffscreenCanvas(1, 1).getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return !!gl;
  } catch {
    return false;
  }
}

/** OffscreenCanvas 2D transférable (visage de repli dans un worker ; Safari 16.4+). */
export function canDrawFaceInWorker(): boolean {
  try {
    if (typeof Worker === 'undefined' || typeof OffscreenCanvas === 'undefined') return false;
    if (!('transferControlToOffscreen' in HTMLCanvasElement.prototype)) return false;
    return !!new OffscreenCanvas(1, 1).getContext('2d');
  } catch {
    return false;
  }
}

const READY_TIMEOUT_MS = 20000;

/**
 * Vignettes d'expressions (lab) dessinées dans un worker : chaque canvas lui est transféré.
 * Renvoie false si ce n'est pas possible (à dessiner alors sur la page).
 */
export function drawThumbnailsInWorker(items: { name: ExpressionName; canvas: HTMLCanvasElement }[]): boolean {
  if (!canDrawFaceInWorker()) return false;
  try {
    const transferred = items.map((item) => ({ name: item.name, canvas: item.canvas.transferControlToOffscreen() }));
    const worker = new Worker(new URL('./face.worker.ts', import.meta.url), { type: 'module' });
    worker.postMessage(
      { type: 'thumbnails', items: transferred },
      transferred.map((item) => item.canvas),
    );
    return true;
  } catch {
    return false;
  }
}

/**
 * kind « 3d » : robot complet (./body.worker, three.js). « 2d » : visage seul, repli sans WebGL
 * (./face.worker, quelques Ko).
 */
export function createRemoteBody(
  container: HTMLElement,
  face: FaceOptions | undefined,
  expression: ExpressionName,
  kind: '3d' | '2d' = '3d',
): Promise<RemoteBody> {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    let worker: Worker;
    let offscreen: OffscreenCanvas;
    try {
      // URL littérales (une par worker) : le bundler repère et compile chaque worker séparément.
      worker =
        kind === '3d'
          ? new Worker(new URL('./body.worker.ts', import.meta.url), { type: 'module' })
          : new Worker(new URL('./face.worker.ts', import.meta.url), { type: 'module' });
      offscreen = canvas.transferControlToOffscreen();
    } catch (error) {
      reject(error);
      return;
    }
    container.appendChild(canvas);

    const size = () => ({
      width: Math.max(container.clientWidth, 1),
      height: Math.max(container.clientHeight, 1),
      dpr: window.devicePixelRatio || 1,
    });

    let busy = false;
    let pendingDt = 0;
    let settled = false;
    let disposed = false;
    const fail = (error: unknown) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      worker.terminate();
      canvas.remove();
      reject(error);
    };
    const timer = setTimeout(() => fail(new Error('worker de rendu : délai dépassé')), READY_TIMEOUT_MS);

    worker.onerror = (event) => fail(event.message || 'worker de rendu en échec');
    worker.onmessage = (event: MessageEvent<{ type: string; software?: boolean; message?: string }>) => {
      const message = event.data;
      if (message.type === 'done') {
        busy = false;
        return;
      }
      if (message.type === 'error') {
        fail(new Error(message.message));
        return;
      }
      if (message.type !== 'ready' || settled) return;
      settled = true;
      clearTimeout(timer);
      resolve({
        canvas,
        software: !!message.software,
        frame(dt, pose, lookX, lookY) {
          if (disposed) return;
          pendingDt += dt;
          if (busy) return;
          busy = true;
          // Plafond : après une longue pause (onglet masqué…), pas de saut d'animation.
          worker.postMessage({ type: 'frame', dt: Math.min(pendingDt, 0.1), pose, look: [lookX, lookY] });
          pendingDt = 0;
        },
        setExpression(name, immediate = false) {
          if (!disposed) worker.postMessage({ type: 'expression', name, immediate });
        },
        setAutoBlink(enabled) {
          if (!disposed) worker.postMessage({ type: 'blink', enabled });
        },
        resize() {
          if (!disposed) worker.postMessage({ type: 'resize', ...size() });
        },
        dispose() {
          if (disposed) return;
          disposed = true;
          worker.postMessage({ type: 'dispose' });
          canvas.remove();
        },
      });
    };

    worker.postMessage({ type: 'init', canvas: offscreen, face, expression, ...size() }, [offscreen]);
  });
}
