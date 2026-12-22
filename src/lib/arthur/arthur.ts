/**
 * Arthur — contrôleur : humeur, expressions temporaires, gestes, regard.
 *
 * Ce module ne dépend pas de three.js : la scène 3D (./body) est chargée à la
 * demande, et le visage 2D sert de repli si WebGL ou le modèle échouent.
 */
import { isPagePaused } from '../page-pause';
import {
  EXPRESSIONS,
  EXPRESSION_BODY,
  REACTIONS,
  type ExpressionName,
  type GestureName,
  type Reaction,
  type ReactionName,
} from './expressions';
import { FaceRenderer, type FaceOptions } from './face';
import type { Body } from './body';
import { canDrawFaceInWorker, canRenderInWorker, createRemoteBody, type RemoteBody } from './remote-body';

export interface ArthurOptions {
  /** La tête et les yeux suivent le curseur. Défaut : true. */
  followPointer?: boolean;
  /** S'endort après ce délai sans activité (ms). 0 = jamais. Défaut : 0. */
  idleSleepMs?: number;
  /** Réagit au survol et au clic sur la bulle. Défaut : true. */
  interactive?: boolean;
  /** Réduit les mouvements. Défaut : préférence système. */
  reducedMotion?: boolean;
  /** Images par seconde maximum (petite bulle décorative : moins d'images = page plus fluide). Défaut : illimité. */
  maxFps?: number;
  /** Se fige pendant le défilement de la page et reprend 200 ms après. Défaut : false. */
  pauseOnScroll?: boolean;
  face?: FaceOptions;
}

export type ArthurEvent =
  | { type: 'ready'; webgl: boolean }
  | { type: 'expression'; name: ExpressionName }
  | { type: 'gesture'; name: GestureName }
  | { type: 'reaction'; name: ReactionName };

interface GesturePose {
  yaw: number;
  pitch: number;
  roll: number;
  lift: number;
}

const env = (p: number) => Math.sin(p * Math.PI);
const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(Math.max((x - a) / (b - a), 0), 1);
  return t * t * (3 - 2 * t);
};
const easeInOut = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);

const GESTURES: Record<GestureName, { duration: number; apply(p: number, out: GesturePose): void }> = {
  nod: {
    duration: 0.95,
    apply(p, o) {
      o.pitch += Math.sin(p * Math.PI * 5) * 0.2 * env(p);
    },
  },
  shake: {
    duration: 0.95,
    apply(p, o) {
      o.yaw += Math.sin(p * Math.PI * 6) * 0.3 * env(p);
    },
  },
  jump: {
    duration: 0.5,
    apply(p, o) {
      o.lift += env(p) * 22;
      o.pitch -= env(p) * 0.1;
    },
  },
  tilt: {
    duration: 1.5,
    apply(p, o) {
      o.roll += 0.2 * smooth(0, 0.25, p) * (1 - smooth(0.7, 1, p));
    },
  },
  dance: {
    duration: 2.6,
    apply(p, o) {
      o.roll += Math.sin(p * Math.PI * 10) * 0.19 * env(p);
      o.lift += Math.abs(Math.sin(p * Math.PI * 10)) * 12 * env(p);
      o.yaw += Math.sin(p * Math.PI * 5) * 0.22 * env(p);
    },
  },
  spin: {
    duration: 1,
    apply(p, o) {
      o.yaw += Math.PI * 2 * easeInOut(p);
      o.lift += env(p) * 10;
    },
  },
  wobble: {
    duration: 1.1,
    apply(p, o) {
      o.roll += Math.sin(p * Math.PI * 8) * 0.12 * env(p);
    },
  },
};

export class Arthur {
  readonly container: HTMLElement;
  /** Résolue quand le robot est affiché (3D ou repli 2D). */
  readonly ready: Promise<void>;

  /**
   * Visage dessiné sur le thread principal (rendu 3D local ou repli 2D). Créé à la demande : avec
   * le rendu dans un worker, c'est le worker qui a le sien, celui-ci n'existe jamais.
   */
  private faceImpl: FaceRenderer | null = null;
  private faceOptions: FaceOptions | undefined;
  private autoBlink = true;
  private get face(): FaceRenderer {
    if (!this.faceImpl) {
      this.faceImpl = new FaceRenderer(this.faceOptions);
      this.faceImpl.autoBlink = this.autoBlink;
    }
    return this.faceImpl;
  }
  /** Rendu : en chargement, dans un worker, sur le thread principal, ou visage 2D de repli. */
  private mode: 'loading' | 'remote' | 'local' | 'fallback' = 'loading';
  private remote: RemoteBody | null = null;

  private followPointer: boolean;
  private idleSleepMs: number;
  private reducedMotion: boolean;

  private mood: ExpressionName = 'neutral';
  private override: { name: ExpressionName; until: number } | null = null;
  private asleep = false;
  private shown: ExpressionName = 'neutral';
  private gestures: { name: GestureName; t: number }[] = [];

  private pointer: { x: number; y: number } | null = null;
  private lookTarget: { el: Element; fx: number } | { x: number; y: number } | null = null;
  private yaw = 0;
  private pitch = 0;
  private roll = 0;
  private vYaw = 0;
  private vPitch = 0;
  private vRoll = 0;

  private body: Body | null = null;
  private listeners = new Set<(event: ArthurEvent) => void>();
  private cleanup: (() => void)[] = [];
  private raf = 0;
  private last = 0;
  private minFrameMs = 0;
  /** Plafond choisi par l'option maxFps (0 = aucun). */
  private optionFrameMs = 0;
  /** Coût moyen d'un rendu 3D (ms), mesuré pour adapter la cadence. */
  private renderCost = 0;
  private renderSamples = 0;
  private scrollPausedUntil = 0;
  private lookRect: DOMRect | null = null;
  private lookRectAt = 0;
  private clock = 0;
  private lastActivity = performance.now();
  private visible = true;
  private destroyed = false;
  private pokes: number[] = [];
  private lastHover = 0;

  constructor(container: HTMLElement, options: ArthurOptions = {}) {
    this.container = container;
    this.followPointer = options.followPointer ?? true;
    this.idleSleepMs = options.idleSleepMs ?? 0;
    this.minFrameMs = options.maxFps ? 1000 / options.maxFps : 0;
    this.optionFrameMs = this.minFrameMs;
    if (options.pauseOnScroll) {
      this.listen(window, 'scroll', () => {
        this.scrollPausedUntil = performance.now() + 200;
      });
    }
    this.reducedMotion = options.reducedMotion ?? window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.faceOptions = options.face;

    this.listen(window, 'pointermove', (event) => {
      const e = event as PointerEvent;
      this.pointer = { x: e.clientX, y: e.clientY };
      this.activity(true);
    });
    this.listen(window, 'pointerdown', (event) => {
      const e = event as PointerEvent;
      this.pointer = { x: e.clientX, y: e.clientY };
      this.activity(true);
    });
    this.listen(window, 'keydown', () => this.activity(true));
    this.listen(document, 'visibilitychange', () => this.schedule());

    if (options.interactive ?? true) {
      this.listen(container, 'pointerenter', () => {
        const now = performance.now();
        if (this.override || this.mood !== 'neutral' || now - this.lastHover < 5000) return;
        this.lastHover = now;
        this.react('wink');
      });
      this.listen(container, 'click', () => {
        const now = performance.now();
        this.pokes = this.pokes.filter((t) => now - t < 2500);
        this.pokes.push(now);
        if (this.pokes.length >= 3) {
          this.pokes = [];
          this.react('annoyed');
        } else {
          this.react('poke');
        }
      });
    }

    const observer = new IntersectionObserver((entries) => {
      this.visible = entries[entries.length - 1]?.isIntersecting ?? true;
      this.schedule();
    });
    observer.observe(container);
    const resizer = new ResizeObserver(() => {
      this.body?.resize();
      this.remote?.resize();
    });
    resizer.observe(container);
    this.cleanup.push(() => observer.disconnect(), () => resizer.disconnect());

    this.ready = this.loadBody();
    this.schedule();
  }

  /* ---------- API publique ---------- */

  /**
   * Humeur de fond : reste affichée tant qu'on ne la change pas.
   * Une expression temporaire en cours va à son terme, sauf si interrupt vaut true.
   */
  setMood(name: ExpressionName, interrupt = false): void {
    if (!(name in EXPRESSIONS)) return;
    this.activity(false);
    this.mood = name;
    if (interrupt) this.override = null;
    this.refreshExpression();
  }

  /** Expression temporaire, puis retour à l'humeur de fond. */
  express(name: ExpressionName, holdMs = 1600): void {
    if (!(name in EXPRESSIONS)) return;
    this.activity(false);
    this.override = { name, until: performance.now() + holdMs };
    this.refreshExpression();
  }

  /** Mouvement de tête ponctuel. */
  gesture(name: GestureName): void {
    if (!(name in GESTURES)) return;
    this.activity(false);
    this.emit({ type: 'gesture', name });
    if (this.reducedMotion) return;
    this.gestures = this.gestures.filter((g) => g.name !== name);
    this.gestures.push({ name, t: 0 });
  }

  /** Scénario nommé (voir REACTIONS) ou combinaison libre expression + geste. */
  react(reaction: ReactionName | Reaction): void {
    const preset: Reaction | undefined = typeof reaction === 'string' ? REACTIONS[reaction] : reaction;
    if (!preset) return;
    if (typeof reaction === 'string') this.emit({ type: 'reaction', name: reaction });
    if (preset.face) {
      if (preset.hold === undefined) this.setMood(preset.face);
      else this.express(preset.face, preset.hold);
    }
    if (preset.gesture) this.gesture(preset.gesture);
  }

  /** Regarde un point de l'écran (coordonnées client) jusqu'à releaseLook(). */
  lookAt(x: number, y: number): void {
    this.lookTarget = { x, y };
  }

  /** Regarde un élément ; fx = position horizontale dans l'élément (0 = bord gauche, 1 = bord droit). */
  lookAtElement(el: Element, fx = 0.5): void {
    this.lookTarget = { el, fx };
  }

  /** Rend le regard au curseur. */
  releaseLook(): void {
    this.lookTarget = null;
  }

  setFollowPointer(enabled: boolean): void {
    this.followPointer = enabled;
  }

  setIdleSleep(ms: number): void {
    this.idleSleepMs = ms;
    this.lastActivity = performance.now();
  }

  setAutoBlink(enabled: boolean): void {
    this.autoBlink = enabled;
    if (this.faceImpl) this.faceImpl.autoBlink = enabled;
    this.remote?.setAutoBlink(enabled);
  }

  setReducedMotion(enabled: boolean): void {
    this.reducedMotion = enabled;
    if (enabled) this.gestures = [];
  }

  get expression(): ExpressionName {
    return this.shown;
  }

  on(listener: (event: ArthurEvent) => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  destroy(): void {
    this.destroyed = true;
    cancelAnimationFrame(this.raf);
    this.cleanup.forEach((fn) => fn());
    this.cleanup = [];
    this.listeners.clear();
    this.body?.dispose();
    this.body = null;
    this.remote?.dispose();
    this.remote = null;
    this.faceImpl?.canvas.remove();
  }

  /* ---------- Interne ---------- */

  private async loadBody(): Promise<void> {
    let webgl = false;
    // Rendu dans un worker (OffscreenCanvas) : même image, mais le thread principal reste libre,
    // même sans carte graphique. Sinon, rendu sur le thread principal comme avant.
    if (canRenderInWorker()) {
      try {
        const remote = await createRemoteBody(this.container, this.faceOptions, this.shown);
        if (this.destroyed) {
          remote.dispose();
          return;
        }
        this.remote = remote;
        this.mode = 'remote';
        // Expression et clignement à jour (ils ont pu changer pendant le chargement).
        remote.setExpression(this.shown, true);
        if (!this.autoBlink) remote.setAutoBlink(false);
        // Rendu logiciel : 30 images/s au plus, pour ménager le processeur.
        if (remote.software) this.minFrameMs = Math.max(this.optionFrameMs, 33.3);
        this.container.dataset.arthurState = 'ready';
        this.emit({ type: 'ready', webgl: true });
        return;
      } catch {
        if (this.destroyed) return;
        // Worker indisponible : on passe au rendu sur le thread principal.
      }
    }
    try {
      // Navigateur sans WebGL 2 (désactivé, navigateur intégré, pas de pilote) : repli direct sur
      // le visage 2D, sans télécharger three.js ni laisser three.js écrire une erreur en console.
      if (!hasWebGL2()) throw new Error('WebGL 2 indisponible');
      const { createBody } = await import('./body');
      const body = await createBody({ container: this.container }, this.face.canvas);
      if (this.destroyed) {
        body.dispose();
        return;
      }
      this.body = body;
      this.mode = 'local';
      this.face.setExpression(this.shown, true);
      webgl = true;
    } catch (error) {
      if (this.destroyed) return;
      console.warn('[arthur] rendu 3D indisponible, repli sur le visage 2D.', error);
      // Visage 2D dessiné dans un worker si possible (même image, page libre), sinon ici.
      if (canDrawFaceInWorker()) {
        try {
          const remote = await createRemoteBody(this.container, this.faceOptions, this.shown, '2d');
          if (this.destroyed) {
            remote.dispose();
            return;
          }
          this.remote = remote;
          this.mode = 'remote';
          remote.setExpression(this.shown, true);
          if (!this.autoBlink) remote.setAutoBlink(false);
          this.container.dataset.arthurState = 'fallback';
          this.emit({ type: 'ready', webgl: false });
          return;
        } catch {
          if (this.destroyed) return;
        }
      }
      this.mode = 'fallback';
      this.face.setExpression(this.shown, true);
      this.face.canvas.setAttribute('aria-hidden', 'true');
      this.container.appendChild(this.face.canvas);
    }
    this.container.dataset.arthurState = webgl ? 'ready' : 'fallback';
    this.emit({ type: 'ready', webgl });
  }

  private listen(target: EventTarget, type: string, handler: (event: Event) => void): void {
    target.addEventListener(type, handler, { passive: true });
    this.cleanup.push(() => target.removeEventListener(type, handler));
  }

  private emit(event: ArthurEvent): void {
    this.listeners.forEach((listener) => listener(event));
  }

  private activity(fromUser: boolean): void {
    this.lastActivity = performance.now();
    if (!this.asleep) return;
    this.asleep = false;
    if (fromUser) this.react('wake');
    else this.refreshExpression();
  }

  private refreshExpression(): void {
    const name = this.asleep ? 'sleepy' : (this.override?.name ?? this.mood);
    if (name === this.shown) return;
    this.shown = name;
    // En chargement : rien à dessiner, l'expression est appliquée à l'arrivée du rendu.
    if (this.mode === 'remote') this.remote?.setExpression(name);
    else if (this.mode !== 'loading') this.face.setExpression(name);
    this.emit({ type: 'expression', name });
  }

  private schedule(): void {
    cancelAnimationFrame(this.raf);
    if (this.destroyed || !this.visible || document.hidden) return;
    this.last = 0;
    this.raf = requestAnimationFrame(this.frame);
  }

  private frame = (now: number): void => {
    this.raf = requestAnimationFrame(this.frame);
    // Défilement en cours (option pauseOnScroll) ou menu mobile ouvert : rien à dessiner.
    if (now < this.scrollPausedUntil || isPagePaused()) {
      this.last = 0;
      return;
    }
    // Cadence plafonnée (option maxFps) : on saute les images en trop.
    if (this.minFrameMs && this.last && now - this.last < this.minFrameMs - 1) return;
    const dt = this.last ? Math.min((now - this.last) / 1000, this.minFrameMs ? 0.1 : 0.05) : 1 / 60;
    this.last = now;
    this.clock += dt;

    if (this.override && now >= this.override.until) {
      this.override = null;
      this.refreshExpression();
    }
    if (this.idleSleepMs > 0 && !this.asleep && !this.override && now - this.lastActivity > this.idleSleepMs) {
      this.asleep = true;
      this.refreshExpression();
    }

    // Regard : cible explicite, sinon curseur.
    let nx = 0;
    let ny = 0;
    const point = this.resolveLook();
    if (point) {
      // Position de la bulle relue au plus toutes les 150 ms : la lire à chaque image forçait un
      // recalcul de mise en page pendant le défilement.
      if (!this.lookRect || now - this.lookRectAt > 150) {
        this.lookRect = this.container.getBoundingClientRect();
        this.lookRectAt = now;
      }
      const rect = this.lookRect;
      const reach = Math.max(rect.width * 1.8, 420);
      nx = Math.tanh((point.x - (rect.left + rect.width / 2)) / reach);
      ny = Math.tanh((point.y - (rect.top + rect.height / 2)) / reach);
    }
    const bodyHint = EXPRESSION_BODY[this.shown];
    const attention = bodyHint?.attention ?? 1;
    nx *= attention;
    ny *= attention;

    const amount = this.reducedMotion ? 0.3 : 1;
    const targetYaw = nx * 0.44 * amount + (bodyHint?.yaw ?? 0) * amount;
    const targetPitch = ny * 0.3 * amount + (bodyHint?.pitch ?? 0) * amount;
    const targetRoll = -nx * 0.07 * amount + (bodyHint?.roll ?? 0) * amount;
    const k = 70;
    const c = 13;
    this.vYaw += (k * (targetYaw - this.yaw) - c * this.vYaw) * dt;
    this.vPitch += (k * (targetPitch - this.pitch) - c * this.vPitch) * dt;
    this.vRoll += (k * (targetRoll - this.roll) - c * this.vRoll) * dt;
    this.yaw += this.vYaw * dt;
    this.pitch += this.vPitch * dt;
    this.roll += this.vRoll * dt;

    const pose: GesturePose = { yaw: this.yaw, pitch: this.pitch, roll: this.roll, lift: 0 };
    if (!this.reducedMotion) {
      const breath = this.shown === 'sleepy' ? 0.9 : 1.7;
      pose.lift += Math.sin(this.clock * breath) * 2.2;
      pose.roll += Math.sin(this.clock * 0.9) * 0.012;
      if (this.shown === 'sleepy') pose.pitch += Math.sin(this.clock * 0.9) * 0.035;
    }
    for (const g of this.gestures) {
      const def = GESTURES[g.name];
      g.t += dt / def.duration;
      if (g.t < 1) def.apply(g.t, pose);
    }
    this.gestures = this.gestures.filter((g) => g.t < 1);

    if (this.mode === 'remote') {
      this.remote?.frame(dt, pose, nx, ny);
      return;
    }
    if (this.mode === 'loading') return;
    this.face.setLook(nx, ny);
    const faceChanged = this.face.update(dt);
    if (this.body) {
      if (faceChanged) this.body.faceChanged();
      this.body.apply(pose);
      const before = performance.now();
      const rendered = this.body.render();
      if (rendered) this.adaptCadence(performance.now() - before);
    }
  };

  /**
   * Cadence adaptative : sans carte graphique (rendu WebGL logiciel), une image 3D peut coûter
   * plusieurs dizaines de ms et figer toute la page (défilement, saisie). On mesure le coût moyen
   * des rendus et on espace les images en conséquence (30 puis 20 images/s) ; chaque image reste
   * identique, seule la cadence baisse. Sur une machine avec carte graphique, rien ne change.
   */
  private adaptCadence(cost: number): void {
    this.renderSamples++;
    this.renderCost += (cost - this.renderCost) * (this.renderSamples < 10 ? 0.3 : 0.08);
    // Rendu logiciel : la relecture de chaque image par le navigateur n'apparaît pas dans le coût
    // mesuré ici (elle a lieu à l'affichage), d'où une cadence fixée d'emblée à 30 images/s.
    const software = this.body?.software ? 33.3 : 0;
    if (this.renderSamples < 5) {
      this.minFrameMs = Math.max(this.optionFrameMs, software);
      return;
    }
    const auto = this.renderCost > 24 ? 50 : this.renderCost > 10 ? 33.3 : 0;
    this.minFrameMs = Math.max(this.optionFrameMs, auto, software);
  }

  private resolveLook(): { x: number; y: number } | null {
    const target = this.lookTarget;
    if (target) {
      if ('el' in target) {
        if (!target.el.isConnected) {
          this.lookTarget = null;
          return this.followPointer ? this.pointer : null;
        }
        const rect = target.el.getBoundingClientRect();
        return { x: rect.left + rect.width * target.fx, y: rect.top + rect.height / 2 };
      }
      return target;
    }
    return this.followPointer ? this.pointer : null;
  }
}

function hasWebGL2(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return !!gl;
  } catch {
    return false;
  }
}

export function createArthur(container: HTMLElement, options?: ArthurOptions): Arthur {
  return new Arthur(container, options);
}
