/**
 * Icônes des services (refonte 2027) : un grand cercle et 0 à 6 barres autour, une icône par
 * service. En noir sur les onglets de l'accueil (insérées depuis ces fichiers), en clair avec les
 * barres en couleur sur fond noir dans le hero des pages service (public/images/services/icons).
 *
 * Taille du fichier et centre du grand cercle (r ≈ 98) : pour que tous les cercles tombent au
 * même endroit, à la même taille, quel que soit le nombre de barres.
 */
// Sources embarquées au build : le container de prod ne contient que `dist/` (pas `public/`),
// une lecture disque au rendu faisait planter toutes les pages rendues à la volée (404).
const ICON_SOURCES = import.meta.glob<string>('../../public/images/services/icons/bars-*.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
});

function readIconSource(file: string): string {
  const source = ICON_SOURCES[`../../public/images/services/icons/${file}.svg`];
  if (!source) throw new Error(`Icône de service introuvable : ${file}.svg`);
  return source;
}

export interface ServiceIcon {
  file: string;
  w: number;
  h: number;
  cx: number;
  cy: number;
}

const BARS: ServiceIcon[] = [
  { file: 'bars-0', w: 197, h: 197, cx: 98, cy: 98 },
  { file: 'bars-1', w: 280, h: 298, cx: 139.7, cy: 158.2 },
  { file: 'bars-2', w: 280, h: 316, cx: 139.7, cy: 158.2 },
  { file: 'bars-3', w: 270, h: 270, cx: 134.9, cy: 134.9 },
  { file: 'bars-4', w: 324, h: 342, cx: 169.6, cy: 170 },
  { file: 'bars-5', w: 270, h: 270, cx: 135, cy: 135 },
  { file: 'bars-6', w: 255, h: 241, cx: 126.1, cy: 120 },
];

/** Nombre de barres de chaque service. */
const SERVICE_BARS: Record<string, number> = {
  'audit-offert': 0,
  'optimisation-site-web': 1,
  'refonte-site-web': 2,
  'creation-landing-page': 3,
  'creation-ecommerce': 4,
  'creation-mvp-saas': 5,
  'applications-evenementielles': 6,
};

export function getServiceIcon(slug: string): ServiceIcon {
  return BARS[SERVICE_BARS[slug] ?? 0];
}

const COLOR_BARS = /#(EAE890|B8806F|BFA4EA|E07E5D|92B8EB|639E82)/i;

/**
 * SVG de l'icône à insérer tel quel (onglets de l'accueil), tout en noir, chaque barre (et son
 * repère carré) dans un `<g class="svc-bar" style="--i: n">` pour pouvoir l'animer.
 * Les épaisseurs suivent l'échelle de l'icône, sauf le grand cercle (et l'anneau pointillé), en
 * traits de 1 px à toutes les tailles. `thin` : petite icône (onglet fermé), l'anneau pointillé
 * dessiné est remplacé par un cercle en pointillés de 1 px, avec à peu près les mêmes tirets
 * que les fichiers, quelle que soit la taille.
 * `idSuffix` rend uniques les identifiants des masques quand l'icône est répétée dans la page.
 */
export function getServiceIconMarkup(slug: string, idSuffix: string, thin = false): string {
  const icon = getServiceIcon(slug);
  const source = readIconSource(icon.file);
  const hairline = 'style="vector-effect: non-scaling-stroke"';
  let index = 0;
  let svg = source
    .replace(/<svg[^>]*>/, (tag) => tag.replace(/ width="[^"]*"| height="[^"]*"/g, '').replace('<svg', '<svg aria-hidden="true"'))
    .replace(/<(path|rect)\b[^>]*\/>/g, (element) =>
      COLOR_BARS.test(element) ? `<g class="svc-bar" style="--i: ${index++}">${element}</g>` : element,
    )
    .replace(/#(F4F1F8|EAE890|B8806F|BFA4EA|E07E5D|92B8EB|639E82)/gi, '#111212')
    .replace(/id="([^"]+)"/g, `id="$1-${idSuffix}"`)
    .replace(/url\(#([^)]+)\)/g, `url(#$1-${idSuffix})`)
    // Traits fins (cercles à 40 %) : 1 px ; le reste suit l'échelle (la règle globale du site
    // met tous les traits en « non-scaling »).
    .replace(/<(circle|ellipse|path|rect)\b([^>]*?)(\/?)>/g, (element, tag, attrs, close) =>
      /stroke-opacity="0.4"/.test(attrs)
        ? `<${tag}${attrs} ${hairline}${close}>`
        : `<${tag}${attrs} style="vector-effect: none"${close}>`,
    );
  if (!thin) {
    // Grande icône : les cercles (hors barres) dans un `<g class="svc-ring" style="--r: n">` pour
    // l'animation d'ouverture, du centre vers l'extérieur : 0 point central, 1 anneau pointillé,
    // 2 grand cercle.
    svg = svg.replace(/<g class="svc-bar"[\s\S]*?<\/g>|<(?:circle|ellipse|path)\b[^>]*\/>/g, (element) => {
      // Barres déjà groupées ; formes des masques (sans couleur) laissées telles quelles.
      if (element.startsWith('<g') || !/ (fill|stroke)="/.test(element)) return element;
      const ring = /stroke-dasharray|fill-opacity="0.4"/.test(element)
        ? 1
        : /stroke-opacity="0.4"/.test(element)
          ? 2
          : 0;
      return `<g class="svc-ring" style="--r: ${ring}">${element}</g>`;
    });
  }
  if (thin) {
    let removed = false;
    // Anneau pointillé : forme pleine (fichiers fournis) ou cercle pointillé (5 barres).
    svg = svg.replace(/<path\b[^>]*fill-opacity="0.4"[^>]*\/>|<circle\b[^>]*stroke-dasharray[^>]*\/>/g, () => {
      removed = true;
      return '';
    });
    if (removed) {
      svg = svg.replace(
        '</svg>',
        `<circle cx="${icon.cx}" cy="${icon.cy}" r="23.43" stroke="#111212" stroke-opacity="0.4" pathLength="64" stroke-dasharray="1 1" ${hairline}/></svg>`,
      );
    }
  }
  if (thin) return svg;
  // Grande icône : point central à 32 px comme l'anneau du cadran (rayon 13, trait de 6).
  svg = svg.replace(/(<circle\b[^>]*) r="8.92"/, '$1 r="13"');
  // Grande icône : ondes au centre, comme le cadran de la section (un point qui grandit jusqu'à
  // 32 px de diamètre, trois fois décalé, en boucle, trait de 1 px ; animation dans HomeServiceTabs).
  const pulse = (n: number) =>
    `<circle class="svc-pulse" style="--p: ${n}; vector-effect: non-scaling-stroke" cx="${icon.cx}" cy="${icon.cy}" r="15.5" stroke="#111212" stroke-width="1" fill="none"/>`;
  return svg.replace('</svg>', `${pulse(0)}${pulse(1)}${pulse(2)}</svg>`);
}

/** Numéro du service, dans l'ordre des icônes : (01) audit (aucune barre) … (07) événementiel. */
export function getServiceNumber(slug: string): string {
  return `(${String((SERVICE_BARS[slug] ?? 0) + 1).padStart(2, '0')})`;
}

/** Couleur de chaque service : fond de son onglet (accueil), barres de son icône (page service). */
export const SERVICE_COLORS: Record<string, string> = {
  'creation-mvp-saas': '#BFA4EA',
  'refonte-site-web': '#E07E5D',
  'creation-landing-page': '#EEC0E1',
  'applications-evenementielles': '#639E82',
  'creation-ecommerce': '#92B8EB',
  'optimisation-site-web': '#B8806F',
  'audit-offert': '#F4F1F8',
};

/**
 * SVG en couleur (hero des pages service) à insérer tel quel : barres dans la couleur du service
 * (celle de son onglet), repérées par la classe `svc-color` ; identifiants des masques suffixés
 * pour rester uniques.
 */
export function getServiceIconColorMarkup(slug: string): string {
  const color = SERVICE_COLORS[slug];
  const icon = getServiceIcon(slug);
  const source = readIconSource(icon.file);
  return source
    .replace(/<svg[^>]*>/, (tag) => tag.replace(/ width="[^"]*"| height="[^"]*"/g, '').replace('<svg', '<svg aria-hidden="true"'))
    .replace(/<(path|rect)\b([^>]*?)\/>/g, (element, tag, attrs) =>
      COLOR_BARS.test(attrs)
        ? `<${tag}${color ? attrs.replace(/#(EAE890|B8806F|BFA4EA|E07E5D|92B8EB|639E82)/i, color) : attrs} class="svc-color"/>`
        : element,
    )
    // Anneau pointillé repéré (classe `svc-dash`) : il tourne sur lui-même comme dans les onglets.
    .replace(/<circle\b([^>]*stroke-dasharray[^>]*)\/>/g, '<circle class="svc-dash"$1/>')
    .replace(/id="([^"]+)"/g, 'id="$1-hero"')
    .replace(/url\(#([^)]+)\)/g, 'url(#$1-hero)');
}
