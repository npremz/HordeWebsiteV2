import type { Locale } from '../../../i18n';

/**
 * Page CTA « Audit UX/UI offert » (format capture sans friction, dans la DA v2).
 * Angle (Nicolas, 27/11/2026) : audit UX/UI d'abord, Google/RGPD vérifiés, sécurité sur demande,
 * angle reprise de sites faits avec l'IA, retour humain sous 24 h en vidéo ou en appel.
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
  reassurance: string;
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

export interface AuditPageCopy {
  hero: {
    eyebrow: string;
    titleLines: string[];
    lead: string;
  };
  form: AuditFormCopy;
  sample: {
    label: string;
    title: string;
    intro: string;
    findings: { tag: string; text: string }[];
    links: { label: string; href: string }[];
  };
  steps: {
    title: string;
    items: { index: string; title: string; text: string }[];
  };
  faq: {
    title: string;
    items: { q: string; a: string }[];
  };
  closing: {
    label: string;
    titleLines: string[];
    primary: string;
    booking: string;
    newTab: string;
    reassurance: string;
  };
}

const fr: AuditPageCopy = {
  hero: {
    eyebrow: 'Audit UX/UI offert · Bruxelles',
    titleLines: ['Ce qui fait fuir', 'vos visiteurs,', 'en 24 h.'],
    lead:
      'Envoyez-nous votre site. On le parcourt à la main et on vous présente ce qui bloque lors d’un appel de 20 min, ou en vidéo si vous préférez.',
  },
  form: {
    urlLabel: 'Adresse du site',
    urlPlaceholder: 'votresite.be',
    emailLabel: 'Votre email',
    emailPlaceholder: 'vous@entreprise.be',
    formatLabel: 'Format du retour',
    formatVideo: 'Vidéo par email',
    formatCall: 'Appel de 20 min',
    submit: 'Recevoir mon audit',
    submitting: 'Envoi en cours…',
    reassurance: 'Offert · Retour sous 24 h · Sans engagement',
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
  sample: {
    label: 'Ce qu’on relève',
    title: 'À quoi ressemble un retour ?',
    intro:
      'Pas un PDF généré en un clic avec des scores abstraits. On parcourt votre site comme un vrai visiteur et on vous pointe concrètement ce qui freine vos demandes, classé par priorité.',
    findings: [
      { tag: 'Message', text: 'Des textes génériques qui ne disent pas en cinq secondes ce que vous proposez ni à qui.' },
      { tag: 'Parcours', text: 'Un formulaire qui ne confirme rien, un bouton difficile à trouver ou trop d’étapes avant de vous contacter.' },
      { tag: 'Mobile', text: 'Des textes trop peu contrastés, des boutons trop petits au pouce ou une mise en page cassée sur téléphone.' },
      { tag: 'RGPD', text: 'Bannière cookies absente ou mal réglée, politique de confidentialité manquante ou collecte sans consentement.' },
      { tag: 'Technique', text: 'Des pages mal lues par Google, des liens cassés ou des formulaires exposés au spam.' },
    ],
    links: [
      { label: 'Notre méthode d’audit UX/UI', href: '/fr/blog/audit-ux-ui-site-web/' },
    ],
  },
  steps: {
    title: 'En 3 temps',
    items: [
      {
        index: '01',
        title: 'Vous envoyez l’URL',
        text: 'L’adresse du site, votre email et le format qui vous arrange (vidéo ou appel).',
      },
      {
        index: '02',
        title: 'On le parcourt en 24 h',
        text: 'On teste votre site sur téléphone et sur ordinateur, puis on classe ce qui freine vos visiteurs.',
      },
      {
        index: '03',
        title: 'Vous décidez librement',
        text: 'Corriger vous-même, nous confier une optimisation ou une refonte, ou ne rien faire.',
      },
    ],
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
        a: 'Oui, c’est même un cas fréquent. L’IA produit des écrans qui ont l’air corrects. On relève ce qu’elle oublie : parcours, mobile, RGPD, sécurité et vrais utilisateurs.',
      },
      {
        q: 'Je suis obligé de travailler avec vous ensuite ?',
        a: 'Non. L’audit vous appartient. Si vous voulez qu’on corrige ensuite, une optimisation commence à 199 € HTVA/jour et une refonte à 999 € HTVA, sans aucune obligation.',
      },
    ],
  },
  closing: {
    label: 'Audit offert',
    titleLines: ['Envoyez votre site,', 'on s’en occupe sous 24 h.'],
    primary: 'Demander mon audit offert',
    booking: 'Réserver un appel de 30 min',
    newTab: '(nouvel onglet)',
    reassurance: 'Offert · Retour sous 24 h',
  },
};

const en: AuditPageCopy = {
  hero: {
    eyebrow: 'Free UX/UI audit · Brussels',
    titleLines: ['What drives', 'your visitors away,', 'in 24 hours.'],
    lead:
      'Send us your website. We review it by hand and walk you through what is holding it back on a 20-minute call, or by video if you prefer.',
  },
  form: {
    urlLabel: 'Website address',
    urlPlaceholder: 'yoursite.com',
    emailLabel: 'Your email',
    emailPlaceholder: 'you@company.com',
    formatLabel: 'Feedback format',
    formatVideo: 'Video by email',
    formatCall: '20-minute call',
    submit: 'Get my free audit',
    submitting: 'Sending…',
    reassurance: 'Free · Reply within 24 hours · No obligation',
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
  sample: {
    label: 'What we catch',
    title: 'What does an audit look like?',
    intro:
      'Not a one-click PDF full of abstract scores. We go through your site like a real visitor and point out concretely what is holding back enquiries, ranked by priority.',
    findings: [
      { tag: 'Message', text: 'Generic copy that doesn’t tell visitors in five seconds what you offer or who it is for.' },
      { tag: 'Journey', text: 'A form that confirms nothing, a button that is hard to spot, or too many steps before getting in touch.' },
      { tag: 'Mobile', text: 'Low-contrast text, buttons too small to tap comfortably, or broken layouts on phones.' },
      { tag: 'GDPR', text: 'Missing or misconfigured cookie banner, missing privacy policy, or forms collecting data without consent.' },
      { tag: 'Technical', text: 'Pages Google struggles to read, broken links, or forms left open to spam.' },
    ],
    links: [
      { label: 'Our UX/UI audit method', href: '/en/blog/website-ui-ux-audit/' },
    ],
  },
  steps: {
    title: 'In 3 steps',
    items: [
      {
        index: '01',
        title: 'You send your URL',
        text: 'Your website address, your email and the format you prefer (video or call).',
      },
      {
        index: '02',
        title: 'We review it within 24 h',
        text: 'We test your site on phone and desktop, and rank what slows your visitors down.',
      },
      {
        index: '03',
        title: 'You decide freely',
        text: 'Fix it yourself, ask us for an optimisation or a redesign, or do nothing.',
      },
    ],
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
        a: 'Yes, we see this more and more. AI produces screens that look fine. We spot what it misses: journeys, mobile, GDPR, security and real users.',
      },
      {
        q: 'Do I have to work with you afterwards?',
        a: 'No. The audit is yours to keep. If you want us to fix things afterwards, optimisation starts at €199 excl. VAT/day and a redesign from €999 excl. VAT, with zero obligation.',
      },
    ],
  },
  closing: {
    label: 'Free audit',
    titleLines: ['Send us your site,', 'we reply within 24 hours.'],
    primary: 'Request my free audit',
    booking: 'Book a 30-minute call',
    newTab: '(opens in a new tab)',
    reassurance: 'Free · Feedback within 24 hours',
  },
};

export function getAuditCopy(lang: Locale): AuditPageCopy {
  return lang === 'en' ? en : fr;
}
