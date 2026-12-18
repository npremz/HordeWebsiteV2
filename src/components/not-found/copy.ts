import type { Locale } from '../../i18n';

const fr = {
  title: 'Page introuvable',
  description: 'Cette page n’existe pas ou a été déplacée.',
  eyebrow: 'Erreur 404',
  heading: 'Cette page s’est perdue.',
  text: 'Le lien est peut-être ancien, ou l’adresse contient une faute de frappe. Voici de quoi retrouver votre chemin.',
  backHome: 'Retour à l’accueil',
  linksLabel: 'Ou directement',
};

const en: typeof fr = {
  title: 'Page not found',
  description: 'This page does not exist or has been moved.',
  eyebrow: 'Error 404',
  heading: 'This page got lost.',
  text: 'The link may be old, or the address contains a typo. Here is how to find your way.',
  backHome: 'Back to home',
  linksLabel: 'Or go straight to',
};

const COPY: Record<Locale, typeof fr> = { fr, en };

export function getNotFoundCopy(lang: Locale) {
  return COPY[lang] ?? fr;
}
