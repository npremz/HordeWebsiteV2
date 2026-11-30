import type { Locale } from '../../i18n';

/**
 * Textes de la page contact conversationnelle.
 * `{name}` est remplacé par le prénom saisi.
 */
const fr = {
  srTitle: 'Contacter Horde Agence',
  arthurName: 'A.R.T.H.U.R',
  arthurLabel: 'Arthur, le robot de Horde',
  sideTagline: ['Human-first,', 'IA secondly.'],
  sideSince: 'Depuis 2026',
  agent: 'Agent : A.R.T.H.U.R',
  greeting: 'En quoi pourrais-je t’être utile ?',
  intents: {
    project: 'Démarrer un projet',
    team: 'Rejoindre l’équipe',
    culture: 'Découvrir l’agence',
    word: 'Laisser un petit mot',
    write: 'Écris-nous :',
  },
  intentLabels: {
    project: 'Nouveau projet',
    team: 'Rejoindre l’équipe',
    word: 'Petit mot',
  },
  /** Ajouté en tête du message envoyé, pour trier les demandes hors projet. */
  intentTags: {
    team: '[Rejoindre l’équipe]',
    word: '[Petit mot]',
  },
  /** Intitulé du message additionnel saisi à la confirmation, dans l'e-mail envoyé. */
  extraHeading: 'Message additionnel :',
  questions: {
    intent: 'Choisis une piste, je m’occupe du reste.',
    besoin: 'Beau programme. De quoi as-tu besoin, précisément ?',
    objectifProject: 'Raconte-moi l’objectif : qu’est-ce que tu as en tête ?',
    objectifTeam: 'Bonne idée. Parle-moi de toi, et d’un lien vers ton travail.',
    objectifWord: 'Je t’écoute. Quel est ton message ?',
    nom: 'C’est noté. Et toi, comment t’appelles-tu ?',
    societe: 'Enchanté, {name}. Tu représentes une société ?',
    email: 'À quelle adresse la Horde peut te répondre ?',
    confirm: 'Tout est là. Je transmets à la Horde ?',
    sending: 'Je transmets…',
    done: 'C’est transmis, {name}. Un humain prend le relais.',
    failed: 'Aïe, l’envoi a échoué. Réessaie, ou écris-nous directement.',
  },
  /** Discours adapté selon le service ou la page d'origine. */
  contexts: {
    services: {
      'applications-evenementielles': {
        greeting: 'Tu viens de la page événements.',
        question: 'Raconte-moi ton événement : le format, le nombre de participants et la date ?',
      },
      'creation-mvp-saas': {
        greeting: 'Un MVP dans les cartons ?',
        question: 'Raconte-moi ton idée : c’est pour qui et qu’est-ce que tu veux tester ?',
      },
      'creation-landing-page': {
        greeting: 'Une landing page à lancer ?',
        question: 'C’est pour quel produit ou quelle offre, et pour quand ?',
      },
      'creation-ecommerce': {
        greeting: 'Une boutique en ligne en vue ?',
        question: 'Parle-moi de ta marque, de ton catalogue et de ta boutique actuelle si tu en as une.',
      },
      'refonte-site-web': {
        greeting: 'Un site existant à reprendre ?',
        question: 'Donne-moi l’adresse de ton site et ce qui te gêne aujourd’hui.',
      },
      'optimisation-site-web': {
        greeting: 'Quelques détails qui coincent ?',
        question: 'Envoie-moi l’adresse de ton site et ce qui bloque.',
      },
      'audit-offert': {
        greeting: 'Envie d’un regard neuf sur ton site ?',
        question: 'Donne-moi l’adresse de ton site et ce qui t’inquiète.',
      },
    },
    pages: {
      servicesHub: {
        greeting: 'Tu viens de nos services.',
        question: 'Pas sûr de l’offre qu’il te faut ? Choisis une piste ou écris-moi ta situation.',
      },
      pricing: {
        greeting: 'Les tarifs t’ont donné une idée ?',
        question: 'Choisis une piste, on affine ensemble selon ton contexte.',
      },
      projects: {
        greeting: 'Nos projets t’ont parlé ?',
        question: 'Choisis une piste, on regarde ce qu’on peut construire ensemble.',
      },
      blog: {
        greeting: 'Merci pour la lecture.',
        question: 'Un sujet t’a fait tilt ? Choisis une piste ou écris-moi directement.',
      },
      about: {
        greeting: 'Maintenant tu connais la Horde.',
        question: 'On travaille ensemble, ou tu veux juste nous laisser un mot ?',
      },
    },
  },
  fields: {
    intent: 'Demande',
    besoin: 'Besoin',
    objectif: 'Objectif',
    message: 'Message',
    nom: 'Nom',
    societe: 'Société',
    email: 'Email',
  },
  prompt: {
    label: 'Ta réponse',
    choose: 'Choisis une option ci-dessus',
    review: 'Un clic sur une ligne pour la corriger. Un dernier mot ? Ajoute-le ci-dessous (facultatif).',
    freeLabel: 'Message libre',
    freeChoose: 'Ou écris-moi directement ce que tu veux.',
    freeExtra: 'Autre chose à ajouter ? Facultatif, ça partira avec ton message.',
    done: 'Conversation terminée',
    placeholders: {
      idle: 'Que veux-tu d’autre, homo sapiens ?',
      objectif: 'Ce que tu as en tête…',
      nom: 'Un autographe, s’il te plaît',
      societe: 'Nom de société (facultatif)',
      email: 'toi@exemple.be',
    },
    hintMultiline: 'Maj + Entrée pour aller à la ligne',
    optional: 'Facultatif',
    enter: '(Entrée)',
    stepLabel: 'Étape',
  },
  actions: {
    next: 'Suivant',
    skip: 'Passer',
    send: 'Envoyer',
    sending: 'Envoi…',
    back: 'Retour',
    again: 'Nouveau message',
    edit: 'Modifier',
    bookCall: 'Réserver un appel',
    copyEmail: 'Copier l’adresse e-mail',
    copied: 'Copié',
  },
  asides: {
    copied: 'Adresse copiée. À toi de jouer.',
    skipped: 'Pas de société, pas de problème.',
    extraKept: 'C’est noté, ça partira avec ton message.',
  },
  noscript: 'Ce formulaire a besoin de JavaScript. Écrivez-nous à',
  /** Sous la console, aligné sur « Suivant ». */
  replyNote: 'Réponse sous 24h',
  /** Formulaire classique, sous la console. */
  classic: {
    tag: '(Plan B)',
    title: 'Technophobe\u00a0? Voici un formulaire classique.',
  },
};

type ContactCopy = typeof fr;

const en: ContactCopy = {
  srTitle: 'Contact Horde Agence',
  arthurName: 'A.R.T.H.U.R',
  arthurLabel: 'Arthur, Horde’s robot',
  sideTagline: ['Human-first,', 'AI secondly.'],
  sideSince: 'Since 2026',
  agent: 'Agent: A.R.T.H.U.R',
  greeting: 'How can I help you?',
  intents: {
    project: 'Start a project',
    team: 'Join the team',
    culture: 'Discover the agency',
    word: 'Drop a quick word',
    write: 'Write us:',
  },
  intentLabels: {
    project: 'New project',
    team: 'Join the team',
    word: 'Quick word',
  },
  intentTags: {
    team: '[Join the team]',
    word: '[Quick word]',
  },
  extraHeading: 'Additional message:',
  questions: {
    intent: 'Pick a path, I’ll handle the rest.',
    besoin: 'Sounds good. What do you need, exactly?',
    objectifProject: 'Tell me about the goal: what do you have in mind?',
    objectifTeam: 'Good idea. Tell me about you, with a link to your work.',
    objectifWord: 'I’m listening. What’s your message?',
    nom: 'Noted. And you, what’s your name?',
    societe: 'Nice to meet you, {name}. Do you represent a company?',
    email: 'Where can the Horde write back to you?',
    confirm: 'It’s all there. Shall I pass it on to the Horde?',
    sending: 'Passing it on…',
    done: 'Delivered, {name}. A human takes it from here.',
    failed: 'Ouch, sending failed. Try again, or write to us directly.',
  },
  contexts: {
    services: {
      'applications-evenementielles': {
        greeting: 'Coming from the events page.',
        question: 'Tell me about your event: format, headcount and date?',
      },
      'creation-mvp-saas': {
        greeting: 'An MVP in the works?',
        question: 'Tell me about your idea: who is it for and what do you want to test?',
      },
      'creation-landing-page': {
        greeting: 'Launching a landing page?',
        question: 'What product or offer is it for, and when do you launch?',
      },
      'creation-ecommerce': {
        greeting: 'An online store in the works?',
        question: 'Tell me about your brand, your catalogue and your current store if you have one.',
      },
      'refonte-site-web': {
        greeting: 'Reworking an existing site?',
        question: 'Share your website address and what isn’t working today.',
      },
      'optimisation-site-web': {
        greeting: 'A few things getting in the way?',
        question: 'Send me your website address and what is getting stuck.',
      },
      'audit-offert': {
        greeting: 'Want fresh eyes on your site?',
        question: 'Share your website address and what worries you.',
      },
    },
    pages: {
      servicesHub: {
        greeting: 'Coming from our services.',
        question: 'Not sure which offer fits? Pick a path or just tell me where you’re at.',
      },
      pricing: {
        greeting: 'Did the pricing give you a rough idea?',
        question: 'Pick a path and we’ll narrow it down to your context.',
      },
      projects: {
        greeting: 'Liked what you saw in our projects?',
        question: 'Pick a path and let’s see what we can build together.',
      },
      blog: {
        greeting: 'Thanks for reading.',
        question: 'Something sparked an idea? Pick a path or write to me directly.',
      },
      about: {
        greeting: 'Now you know the Horde.',
        question: 'Shall we work together, or just drop us a quick word?',
      },
    },
  },
  fields: {
    intent: 'Request',
    besoin: 'Need',
    objectif: 'Goal',
    message: 'Message',
    nom: 'Name',
    societe: 'Company',
    email: 'Email',
  },
  prompt: {
    label: 'Your answer',
    choose: 'Pick an option above',
    review: 'Click a line to fix it. One last word? Add it below (optional).',
    freeLabel: 'Free message',
    freeChoose: 'Or just write me whatever you want.',
    freeExtra: 'Anything else to add? Optional, it’ll go with your message.',
    done: 'Conversation over',
    placeholders: {
      idle: 'What else do you want, homo sapiens?',
      objectif: 'What you have in mind…',
      nom: 'An autograph, please',
      societe: 'Company name (optional)',
      email: 'you@example.com',
    },
    hintMultiline: 'Shift + Enter for a new line',
    optional: 'Optional',
    enter: '(Enter)',
    stepLabel: 'Step',
  },
  actions: {
    next: 'Next',
    skip: 'Skip',
    send: 'Send',
    sending: 'Sending…',
    back: 'Back',
    again: 'New message',
    edit: 'Edit',
    bookCall: 'Book a call',
    copyEmail: 'Copy the email address',
    copied: 'Copied',
  },
  asides: {
    copied: 'Address copied. Your move.',
    skipped: 'No company, no problem.',
    extraKept: 'Noted, it’ll go with your message.',
  },
  noscript: 'This form needs JavaScript. Write to us at',
  replyNote: 'Reply within 24h',
  classic: {
    tag: '(Plan B)',
    title: 'Technophobe? Here’s a classic form.',
  },
};

const copies: Record<Locale, ContactCopy> = { fr, en };

export type { ContactCopy };

export function getContactCopy(lang: Locale): ContactCopy {
  return copies[lang] ?? fr;
}
