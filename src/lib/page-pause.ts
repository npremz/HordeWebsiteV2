/**
 * Page en pause tant que le menu mobile la recouvre : les décors (canvas et animations CSS en
 * boucle) tournaient derrière lui et prenaient le temps de calcul de son ouverture.
 * Les boucles canvas lisent `isPagePaused()` et sautent leur dessin ; les boucles CSS reçoivent
 * `data-offscreen` (global.css). Tout reprend à l'image où ça s'était arrêté.
 */
let paused = false;
let frozen: Element[] = [];
let freezeFrame = 0;

export const isPagePaused = () => paused;

/** `except` : bloc qui continue de tourner (le menu). */
export function pausePage(except: Element): void {
  if (paused) return;
  paused = true;
  // Boucles CSS à l'image suivante : la première, celle du toucher, a déjà le menu à afficher.
  freezeFrame = requestAnimationFrame(() => {
    freezeFrame = requestAnimationFrame(() => freezeLoops(except));
  });
}

function freezeLoops(except: Element): void {
  if (typeof document.getAnimations !== "function") return;
  const targets = new Set<Element>();
  for (const animation of document.getAnimations()) {
    const effect = animation.effect as KeyframeEffect | null;
    if (!effect?.target || effect.getTiming().iterations !== Infinity || except.contains(effect.target)) continue;
    const target = effect.target.closest("svg") ?? effect.target;
    // Déjà en pause hors écran : pause-offscreen.ts s'en occupe.
    if (!target.closest("[data-offscreen]")) targets.add(target);
  }
  frozen = [...targets];
  frozen.forEach((el) => el.setAttribute("data-offscreen", ""));
}

export function resumePage(): void {
  if (!paused) return;
  paused = false;
  cancelAnimationFrame(freezeFrame);
  frozen.forEach((el) => el.removeAttribute("data-offscreen"));
  frozen = [];
}
