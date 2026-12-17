/**
 * H1 complet des pages service 2027. Le hero n'affiche que le nom court (« Refonte ») ; ces
 * compléments sont rendus en sr-only autour de lui, pour que le H1 lu par Google et les lecteurs
 * d'écran soit « Refonte de site web à Bruxelles » sans changer le visuel.
 * `before` + nom + `after` + nameTag éventuel (« (Gratuit) ») + `tail`.
 * Les espaces font partie des chaînes.
 */
import type { Locale } from "../../../i18n";

export interface ServiceH1 {
  before?: string;
  after?: string;
  tail?: string;
}

const H1: Record<Locale, Record<string, ServiceH1>> = {
  fr: {
    "refonte-site-web": { after: " de site web à Bruxelles" },
    "creation-mvp-saas": { before: "Développement de ", after: " et application web à Bruxelles" },
    "creation-ecommerce": { before: "Création de site ", after: " à Bruxelles" },
    "creation-landing-page": { before: "Création de ", after: " à Bruxelles" },
    "optimisation-site-web": { after: " de site web à Bruxelles" },
    "applications-evenementielles": { after: " : applications événementielles à Bruxelles" },
    "audit-offert": { after: " UX/UI", tail: " à Bruxelles" },
  },
  en: {
    "refonte-site-web": { before: "Website ", after: " in Brussels" },
    "creation-mvp-saas": { after: " and web app development in Brussels" },
    "creation-ecommerce": { after: " website development in Brussels" },
    "creation-landing-page": { after: " design in Brussels" },
    "optimisation-site-web": { before: "Website ", after: " in Brussels" },
    "applications-evenementielles": { after: ": event web apps in Brussels" },
    "audit-offert": { before: "UX/UI ", tail: " in Brussels" },
  },
};

export function getServiceH1(slug: string, lang: Locale): ServiceH1 | undefined {
  return H1[lang]?.[slug];
}
