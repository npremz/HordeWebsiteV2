import type { Locale } from '../../../i18n';
import type { ServicePage2027Copy } from '../v2/types';

/**
 * Page « Audit UX/UI offert » : même gabarit que les autres pages service (ServicePage2027),
 * avec le formulaire d'envoi dans le hero.
 * Angle (Nicolas, 27/11/2026) : audit UX/UI d'abord, Google/RGPD vérifiés, sécurité sur demande,
 * angle reprise de sites faits avec l'IA, retour humain sous 24 h en vidéo ou en appel.
 * Correspondance avec l'ancienne page : « À quoi ressemble un retour ? » → promesse et blocs,
 * « En 3 temps » → planification, FAQ → FAQ, CTA final → « Encore des questions ».
 */
export interface AuditFormCopy {
  urlLabel: string;
  urlPlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  formatLabel: string;
  formatVideo: string;
  formatCall: string;
  submit: string;
  submitting: string;
  /** Texte à gauche du bouton, une ligne par entrée. */
  reassurance: string[];
  errorRequiredUrl: string;
  errorInvalidUrl: string;
  errorRequiredEmail: string;
  errorInvalidEmail: string;
  errorGeneric: string;
  successTitle: string;
  successTextVideo: string;
  successTextCall: string;
  successBookingCta: string;
  successReset: string;
}

export interface AuditPageCopy extends ServicePage2027Copy {
  /** Titre du hero. */
  name: string;
  /** Mention après le titre, en dégradé fluide. */
  nameTag: string;
  /** Titre au-dessus du formulaire. */
  formTitle: string;
  form: AuditFormCopy;
  /** Titre et étiquettes du cadran de la planification. */
  planning: { title: string; labels: [string, string] };
}

const fr: AuditPageCopy = {
  name: 'Audit',
  nameTag: '(Gratuit)',
  formTitle: 'Mes informations',
  hero: {
    eyebrow: 'Audit UX/UI · Bruxelles',
    titleLines: ['À quoi ressemble un retour ?'],
    lead:
      'Envoyez-nous votre site. On le parcourt à la main et on vous présente ce qui bloque lors d’un appel de 20 min, ou en vidéo si vous préférez.',
    facts: [],
  },
  form: {
    urlLabel: 'Adresse du site',
    urlPlaceholder: 'Adresse du site (votresite.be)',
    emailLabel: 'Votre email',
    emailPlaceholder: 'Votre email (vous@entreprise.be)',
    formatLabel: 'Format du retour',
    formatVideo: 'Recevoir par email',
    formatCall: 'Appel de 20 min',
    submit: 'Recevoir mon audit',
    submitting: 'Envoi en cours…',
    reassurance: ['Retour sous 24 h,', 'sans engagement'],
    errorRequiredUrl: 'Indiquez l’adresse du site à auditer.',
    errorInvalidUrl: 'Vérifiez l’adresse du site (ex. votresite.be).',
    errorRequiredEmail: 'Indiquez votre email pour recevoir l’audit.',
    errorInvalidEmail: 'Cette adresse email semble invalide.',
    errorGeneric: 'Impossible d’envoyer la demande pour le moment. Écrivez-nous directement par email.',
    successTitle: 'C’est bien reçu.',
    successTextVideo:
      'On passe votre site en revue et on vous envoie la vidéo sous 24 h, avec les points classés par priorité.',
    successTextCall:
      'On passe votre site en revue et on revient vers vous sous 24 h. Vous pouvez aussi bloquer un créneau tout de suite.',
    successBookingCta: 'Choisir un créneau d’appel',
    successReset: 'Envoyer un autre site',
  },
  formats: {
    title: 'Ce qu’on relève',
    items: [
      { title: 'Message', text: 'Des textes génériques qui ne disent pas en cinq secondes ce que vous proposez ni à qui.' },
      { title: 'Parcours', text: 'Un formulaire qui ne confirme rien, un bouton difficile à trouver ou trop d’étapes avant de vous contacter.' },
      { title: 'Mobile', text: 'Des textes trop peu contrastés, des boutons trop petits au pouce ou une mise en page cassée sur téléphone.' },
      { title: 'RGPD', text: 'Bannière cookies absente ou mal réglée, politique de confidentialité manquante ou collecte sans consentement.' },
      { title: 'Technique', text: 'Des pages mal lues par Google, des liens cassés ou des formulaires exposés au spam.' },
    ],
    link: { label: 'Notre méthode d’audit UX/UI', href: '/fr/blog/audit-ux-ui-site-web/' },
  },
  planning: { title: 'En 3 temps', labels: ['L’envoi', 'Le retour'] },
  process: {
    title: 'En 3 temps',
    steps: [
      {
        when: '01',
        title: 'Vous envoyez l’URL',
        text: 'L’adresse du site, votre email et le format qui vous arrange (vidéo ou appel).',
      },
      {
        when: '02',
        title: 'On le parcourt en 24 h',
        text: 'On teste votre site sur téléphone et sur ordinateur, puis on classe ce qui freine vos visiteurs.',
      },
      {
        when: '03',
        title: 'Vous décidez librement',
        text: 'Corriger vous-même, nous confier une [optimisation](/fr/services/optimisation-site-web/) ou une [refonte](/fr/services/refonte-site-web-bruxelles/), ou ne rien faire.',
      },
    ],
    note: 'Pas un [PDF généré en un clic](/fr/blog/audit-ux-ui-site-web/) : on parcourt votre site comme un vrai visiteur et on classe ce qui freine vos demandes par priorité.',
  },
  faq: {
    title: 'Questions fréquentes',
    items: [
      {
        q: 'Pourquoi c’est gratuit ?',
        a: 'Parce que c’est notre façon de commencer : on ne propose jamais une solution avant d’avoir vu le problème. Si votre site n’a pas besoin de nous, on vous le dit aussi.',
      },
      {
        q: 'C’est un outil automatique qui génère le rapport ?',
        a: 'Non. Un outil automatique vérifie des balises, mais il ne voit pas si votre offre est claire ou pourquoi vos visiteurs quittent la page. On parcourt votre site à la main.',
      },
      {
        q: 'Mon site a été fait avec l’IA. Vous l’auditez ?',
        a: 'Oui, c’est même un cas fréquent. L’IA produit des [écrans qui ont l’air corrects](/fr/blog/ia-interfaces-experiences-utilisateur/). On relève ce qu’elle oublie : parcours, mobile, RGPD, sécurité et vrais utilisateurs.',
      },
      {
        q: 'Je suis obligé de travailler avec vous ensuite ?',
        a: 'Non. L’audit vous appartient. Si vous voulez qu’on corrige ensuite, une [optimisation](/fr/services/optimisation-site-web/) commence à 200 € HTVA/jour et une [refonte](/fr/services/refonte-site-web-bruxelles/) à 1 000 € HTVA, sans aucune obligation.',
      },
    ],
  },
};

const en: AuditPageCopy = {
  name: 'Audit',
  nameTag: '(Free)',
  formTitle: 'My details',
  hero: {
    eyebrow: 'UX/UI audit · Brussels',
    titleLines: ['What does an audit look like?'],
    lead:
      'Send us your website. We review it by hand and walk you through what is holding it back on a 20-minute call, or by video if you prefer.',
    facts: [],
  },
  form: {
    urlLabel: 'Website address',
    urlPlaceholder: 'Website address (yoursite.com)',
    emailLabel: 'Your email',
    emailPlaceholder: 'Your email (you@company.com)',
    formatLabel: 'Feedback format',
    formatVideo: 'Get it by email',
    formatCall: '20-minute call',
    submit: 'Get my audit',
    submitting: 'Sending…',
    reassurance: ['Reply within 24 hours,', 'no obligation'],
    errorRequiredUrl: 'Enter the address of the site to audit.',
    errorInvalidUrl: 'Check the website address (e.g. yoursite.com).',
    errorRequiredEmail: 'Enter your email so we can send the audit.',
    errorInvalidEmail: 'This email address looks invalid.',
    errorGeneric: 'Could not send your request right now. Email us directly instead.',
    successTitle: 'We have your request.',
    successTextVideo:
      'We are reviewing your site and will send your video within 24 hours, with issues ordered by priority.',
    successTextCall:
      'We are reviewing your site and will get back to you within 24 hours. You can also pick a call slot right now.',
    successBookingCta: 'Pick a call slot',
    successReset: 'Send another site',
  },
  formats: {
    title: 'What we catch',
    items: [
      { title: 'Message', text: 'Generic copy that doesn’t tell visitors in five seconds what you offer or who it is for.' },
      { title: 'Journey', text: 'A form that confirms nothing, a button that is hard to spot, or too many steps before getting in touch.' },
      { title: 'Mobile', text: 'Low-contrast text, buttons too small to tap comfortably, or broken layouts on phones.' },
      { title: 'GDPR', text: 'Missing or misconfigured cookie banner, missing privacy policy, or forms collecting data without consent.' },
      { title: 'Technical', text: 'Pages Google struggles to read, broken links, or forms left open to spam.' },
    ],
    link: { label: 'Our UX/UI audit method', href: '/en/blog/website-ui-ux-audit/' },
  },
  planning: { title: 'In 3 steps', labels: ['Sending', 'Feedback'] },
  process: {
    title: 'In 3 steps',
    steps: [
      {
        when: '01',
        title: 'You send your URL',
        text: 'Your website address, your email and the format you prefer (video or call).',
      },
      {
        when: '02',
        title: 'We review it within 24 h',
        text: 'We test your site on phone and desktop, and rank what slows your visitors down.',
      },
      {
        when: '03',
        title: 'You decide freely',
        text: 'Fix it yourself, ask us for an [optimisation](/en/services/website-optimization-brussels/) or a [redesign](/en/services/website-redesign-brussels/), or do nothing.',
      },
    ],
    note: 'Not a [one-click PDF](/en/blog/website-ui-ux-audit/): we go through your site like a real visitor and rank what holds back enquiries by priority.',
  },
  faq: {
    title: 'Common questions',
    items: [
      {
        q: 'Why is it free?',
        a: 'Because that is how we start: we never pitch a solution before seeing the problem. If your site doesn’t need us, we will tell you that too.',
      },
      {
        q: 'Is the report generated by an automated tool?',
        a: 'No. An automated tool checks tags, but it can’t tell if your offer is clear or why visitors leave. We go through your site by hand.',
      },
      {
        q: 'My site was built with AI. Can you audit it?',
        a: 'Yes, we see this more and more. AI produces [screens that look fine](/en/blog/ai-can-create-interfaces-not-experiences/). We spot what it misses: journeys, mobile, GDPR, security and real users.',
      },
      {
        q: 'Do I have to work with you afterwards?',
        a: 'No. The audit is yours to keep. If you want us to fix things afterwards, [optimisation](/en/services/website-optimization-brussels/) starts at €200 excl. VAT/day and a [redesign](/en/services/website-redesign-brussels/) from €1,000 excl. VAT, with zero obligation.',
      },
    ],
  },
};

export function getAuditCopy(lang: Locale): AuditPageCopy {
  return lang === 'en' ? en : fr;
}
