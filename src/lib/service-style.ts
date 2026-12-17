/**
 * Couleur et motif de chaque service dans la refonte 2027 (cartes de la home et de la page
 * services, hero des pages service). Les maquettes ne donnent pas une couleur fixe par service :
 * ces choix les gardent distinctes et cohérentes d'une page à l'autre.
 */
export interface ServiceStyle {
  color: string;
  /** Cercles du motif « venn » : centres et rayon, dans un carré 200 × 200. */
  circles: { cx: number; cy: number; r: number }[];
}

const TRIANGLE = [
  { cx: 100, cy: 72, r: 46 },
  { cx: 74, cy: 118, r: 46 },
  { cx: 126, cy: 118, r: 46 },
];
const PAIR = [
  { cx: 78, cy: 100, r: 46 },
  { cx: 122, cy: 100, r: 46 },
];
const FLOWER = [
  { cx: 100, cy: 72, r: 32 },
  { cx: 128, cy: 100, r: 32 },
  { cx: 100, cy: 128, r: 32 },
  { cx: 72, cy: 100, r: 32 },
];
const GRID = [
  { cx: 76, cy: 76, r: 34 },
  { cx: 124, cy: 76, r: 34 },
  { cx: 76, cy: 124, r: 34 },
  { cx: 124, cy: 124, r: 34 },
];
const SINGLE = [{ cx: 100, cy: 100, r: 50 }];

export const SERVICE_STYLES: Record<string, ServiceStyle> = {
  'creation-mvp-saas': { color: '#2FC85A', circles: GRID },
  'refonte-site-web': { color: '#3D7BFF', circles: PAIR },
  'creation-landing-page': { color: '#FF4545', circles: TRIANGLE },
  'applications-evenementielles': { color: '#FF5FB0', circles: FLOWER },
  'creation-ecommerce': { color: '#FF9F43', circles: TRIANGLE },
  'optimisation-site-web': { color: '#E4C800', circles: PAIR },
  'audit-offert': { color: '#9B6BFF', circles: SINGLE },
};

export function getServiceStyle(slug: string): ServiceStyle {
  return SERVICE_STYLES[slug] ?? { color: '#8f8c95', circles: SINGLE };
}
