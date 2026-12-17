/**
 * Animations en boucle hors de l'écran mises en pause.
 *
 * Une animation infinie continue de tourner (style, layout, repaint selon ce qu'elle anime) même
 * quand personne ne la voit. Sur un appareil sans carte graphique, les décors du site (ondes,
 * anneaux, dégradés qui défilent, pulsations…) étaient l'essentiel du travail de la page au repos.
 *
 * Deux entrées :
 * - `pauseOffscreen()` : blocs marqués `[data-pause-offscreen]` (classe `.is-offscreen`, home.css) ;
 * - `scanLoopingAnimations()` : automatique, toutes les animations CSS infinies de la page. On
 *   observe leur élément (la racine <svg> pour un élément SVG) et on pose `data-offscreen` quand il
 *   sort de l'écran : `[data-offscreen], [data-offscreen] * { animation-play-state: paused }`
 *   (global.css). Les éléments masqués par un conteneur qui défile (rangées horizontales) comptent
 *   comme hors de l'écran.
 * Une animation en pause garde son image courante et repart d'où elle était : rien ne change à
 * l'écran.
 */
const MARGIN = "200px 0px";

let observer: IntersectionObserver | null = null;
let autoObserver: IntersectionObserver | null = null;
let autoObserved = new WeakSet<Element>();
let bound = false;

function bindSwap() {
  if (bound) return;
  bound = true;
  // Les blocs de l'ancienne page disparaissent avec la transition : on repart d'observers neufs.
  document.addEventListener("astro:before-swap", () => {
    observer?.disconnect();
    observer = null;
    autoObserver?.disconnect();
    autoObserver = null;
    autoObserved = new WeakSet();
  });
}

export function pauseOffscreen(root: ParentNode = document): void {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) entry.target.classList.toggle("is-offscreen", !entry.isIntersecting);
    },
    { rootMargin: MARGIN },
  );

  root.querySelectorAll<HTMLElement>("[data-pause-offscreen]").forEach((el) => {
    if (el.dataset.pauseOffscreenBound === "true") return;
    el.dataset.pauseOffscreenBound = "true";
    observer!.observe(el);
  });
  bindSwap();
}

export function scanLoopingAnimations(): void {
  if (typeof document.getAnimations !== "function" || typeof CSSAnimation === "undefined") return;
  autoObserver ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) entry.target.toggleAttribute("data-offscreen", !entry.isIntersecting);
    },
    { rootMargin: MARGIN },
  );
  for (const animation of document.getAnimations()) {
    if (!(animation instanceof CSSAnimation)) continue;
    // Animations liées au défilement : pas de boucle dans le temps.
    if (animation.timeline && !(animation.timeline instanceof DocumentTimeline)) continue;
    const effect = animation.effect as KeyframeEffect | null;
    if (!effect || effect.getTiming().iterations !== Infinity) continue;
    let target = effect.target as Element | null;
    if (!target) continue;
    // Blocs déjà suivis par pauseOffscreen() (boîte réelle) : pas d'observation de l'élément
    // lui-même. Un élément de taille nulle ou coupé par un parent (anneau des étoiles de L'agence,
    // centré sous le hero) passerait pour hors écran alors que ce qu'il anime est visible.
    if (target.closest("[data-pause-offscreen]")) continue;
    target = target.closest("svg") ?? target;
    if (autoObserved.has(target)) continue;
    autoObserved.add(target);
    autoObserver.observe(target);
  }
  bindSwap();
}

/**
 * Scan automatique au chargement (hors du chemin critique), puis à nouveau un peu plus tard pour
 * les décors démarrés après coup (révélations, rangées insérées à l'approche de l'écran).
 */
export function initPauseOffscreen(): void {
  const run = () => {
    scanLoopingAnimations();
    globalThis.setTimeout(scanLoopingAnimations, 3000);
  };
  // Après le chargement, quand le navigateur est au repos : le scan (getAnimations) ne s'ajoute
  // pas au travail du démarrage.
  const schedule = () => {
    if (typeof requestIdleCallback === "function") requestIdleCallback(run, { timeout: 2000 });
    else globalThis.setTimeout(run, 300);
  };
  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule, { once: true });
}
