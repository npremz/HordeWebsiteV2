import type { Locale } from '../../i18n';

/**
 * Textes de la page contact : conversation avec Arthur (globe lilas) puis formulaire « Plan B ».
 * `{name}` est remplacé par le prénom saisi.
 */
const fr = {
  srTitle: 'Contacter Horde Agence',
  crumb: { home: 'Accueil', current: 'Let’s talk' },
  arthurName: 'AR.TH.UR.',
  arthurLabel: 'Arthur, l’assistant de Horde',
  /** Onglet noir en bas du globe. */
  tab: { left: 'Human-first,', center: 'Drag it', right: 'IA second' },
  greeting: 'Hello ! Je suis AR.TH.UR. L’Assistant Super Intelligent (sic) de la Horde.',
  /** Boutons blancs de la première étape, après les deux phrases d'accueil d'Arthur. */
  intents: {
    project: 'Commencer un projet',
    team: 'Rejoindre la Horde',
    culture: 'Découvrir l’agence',
    word: 'Nous dire un petit mot',
    write: 'Écris-nous : ',
  },
  intentLabels: {
    project: 'Nouveau projet',
    team: 'Rejoindre la Horde',
    word: 'Petit mot',
  },
  /** Ajouté en tête du message envoyé, pour trier les demandes hors projet. */
  intentTags: {
    team: '[Rejoindre la Horde]',
    word: '[Petit mot]',
  },
  /** Puces de la conversation (libellés courts) ; « autre » = besoin hors catalogue. */
  needs: {
    // Mêmes intitulés et même ordre que les services du menu (SiteHeader, MOBILE_SERVICE_LABELS).
    'audit-offert': 'Audit',
    'optimisation-site-web': 'Optimisation',
    'refonte-site-web': 'Refonte de Site Web',
    'creation-landing-page': 'Landing Page',
    'creation-ecommerce': 'E-Commerce',
    'creation-mvp-saas': 'Développement SaaS',
    'applications-evenementielles': 'Événements Interactifs',
    autre: 'J’ai des besoins spéciaux…',
  },
  /** Mention ajoutée à la puce Audit, en couleur. */
  free: '(Gratuit)',
  /** Phrase d'Arthur avant la première question, selon la piste choisie. */
  leads: {
    project: 'J’ai laissé trois projets de côté pour me concentrer sur ta demande. Allons-y ^^',
    special: 'Ohhh, ça devient intéressant tout ça.',
    company: 'Ohhh ! Je vois qu’on n’est pas contacté par n’importe qui ( ͡° ͜ʖ ͡°)',
    /** Après le message (projet), avant de demander l’email. */
    email: 'Ça m’a l’air excitant tout ça. J’ai hâte de voir le projet !',
    /** Après le choix d’un service : {service} = le service avec son article (serviceNames). */
    service: '{service} ? T’as de la chance d’être tombé sur nous, on est fort dans ce domaine.',
    /** Message bien envoyé, avant le mot de la fin (questions.done). */
    sent: 'OK ! Ton message a été envoyé avec succès !',
  },
  /** Services dans la phrase d’Arthur après le choix (leads.service). */
  serviceNames: {
    'audit-offert': 'Un audit',
    'optimisation-site-web': 'Une optimisation',
    'refonte-site-web': 'Une refonte de site web',
    'creation-landing-page': 'Une landing page',
    'creation-ecommerce': 'Un e-commerce',
    'creation-mvp-saas': 'Un développement SaaS',
    'applications-evenementielles': 'Des événements interactifs',
  },
  questions: {
    intent: 'Dis-moi tout ami l’humain, l’algorithme fera le reste.',
    besoin: 'Bon, on fait quoi ensemble ? Une app ? Un site ? Le logo de ta maman ?',
    special: 'Si tu avais la possibilité de faire tout ce que tu voulais, ce serait quoi ?',
    objectif: 'Qu’est-ce que tu as en tête exactement ?',
    objectifOther: 'Des besoins TRÈS spéciaux même, j’adore. Raconte-moi ce que t’as dans la tête.',
    objectifTeam: 'Bonne idée. Parle-moi de toi, avec un lien vers ton travail.',
    objectifWord: 'Je t’écoute. Quel est ton message ?',
    nomProject: 'Je suis tout à toi. Tout d’abord, il me faut ton joli nom.',
    nom: 'C’est noté. Et toi, comment t’appelles-tu ?',
    societe: 'Sympa comme nom pour un humain ! Et pour quelle compagnie travailles-tu ?',
    email: 'Où est-ce que la Horde pourrait te contacter ?',
    confirm: 'Tout est là. Je transmets à la Horde ?',
    sending: 'Je transmets…',
    /** Après « envoyé avec succès » (leads.sent). */
    done: 'Pfiouuu, c’est pas facile d’être une IA de nos jours… Mais ça reste un plaisir d’avoir discuté avec toi l’humain. :^)',
    failed: 'Aïe, l’envoi a échoué. Réessaie, ou écris-nous directement :',
  },
  /** Discours adapté selon le service ou la page d'origine. */
  contexts: {
    services: {
      'applications-evenementielles': {
        greeting: 'Tu viens de la page événements.',
        question: 'Raconte-moi ton événement : le format, le nombre de participants et la date ?',
      },
      'creation-mvp-saas': {
        greeting: 'Une application dans les cartons ?',
        question: 'Raconte-moi ton idée : c’est pour qui et qu’est-ce que tu veux tester ?',
      },
      'creation-landing-page': {
        greeting: 'Une landing page à lancer ?',
        question: 'C’est pour quel produit ou quelle offre, et pour quand ?',
      },
      'creation-ecommerce': {
        greeting: 'Une boutique en ligne en vue ?',
        question: 'Parle-moi de ta marque, de ton catalogue et de ta boutique actuelle si tu en as une.',
      },
      'refonte-site-web': {
        greeting: 'Un site existant à reprendre ?',
        question: 'Donne-moi l’adresse de ton site et ce qui te gêne aujourd’hui.',
      },
      'optimisation-site-web': {
        greeting: 'Quelques détails qui coincent ?',
        question: 'Envoie-moi l’adresse de ton site et ce qui bloque.',
      },
      'audit-offert': {
        greeting: 'Envie d’un regard neuf sur ton site ?',
        question: 'Donne-moi l’adresse de ton site et ce qui t’inquiète.',
      },
    },
    pages: {
      servicesHub: {
        greeting: 'Tu viens de nos services.',
        question: 'Pas sûr de l’offre qu’il te faut ? Choisis une piste, on affinera ensemble.',
      },
      pricing: {
        greeting: 'Les tarifs t’ont donné une idée ?',
        question: 'Choisis une piste, on affine ensemble selon ton contexte.',
      },
      projects: {
        greeting: 'Nos projets t’ont parlé ?',
        question: 'Choisis une piste, on regarde ce qu’on peut construire ensemble.',
      },
      blog: {
        greeting: 'Merci pour la lecture.',
        question: 'Un sujet t’a fait tilt ? Choisis une piste.',
      },
      about: {
        greeting: 'Maintenant tu connais la Horde.',
        question: 'Alors, on fait quoi ensemble ?',
      },
    },
  },
  fields: {
    intent: 'Demande',
    besoin: 'Besoin',
    special: 'Envies',
    objectif: 'Message',
    nom: 'Nom',
    societe: 'Société',
    email: 'Email',
  },
  prompt: {
    choose: 'Choisis une piste',
    optional: 'facultatif',
    hintMultiline: 'Maj + Entrée pour aller à la ligne',
    review: 'Un clic sur une ligne pour la corriger.',
    placeholders: {
      objectif: 'Qu’est-ce que tu as en tête…',
      nom: 'Ton nom',
      societe: 'Nom de la compagnie',
      email: '@',
    },
    stepLabel: 'Étape',
  },
  actions: {
    next: 'Next',
    skip: 'Passer',
    send: 'Transmettre',
    sending: 'Envoi…',
    back: 'Retour',
    again: 'Nouveau message',
    edit: 'Modifier',
    copyEmail: 'copier l’adresse e-mail',
    copied: 'Copié',
  },
  asides: {
    copied: 'Adresse copiée. À toi de jouer.',
    skipped: 'Pas de société, pas de problème.',
  },
  noscript: 'Arthur a besoin de JavaScript. Écris-nous directement à',
  /** Formulaire classique, sous la conversation. */
  classic: {
    tag: 'Plan B',
    title: ['Je ne suis pas ton genre ?', 'Voici un formulaire à la old school.'],
    sad: 'Snif',
    sadFace: '( ; – ; )',
    needLabel: 'J’ai besoin de',
    needs: {
      // Mêmes intitulés que les services du menu (SiteHeader, MOBILE_SERVICE_LABELS).
      'audit-offert': 'Audit',
      'creation-ecommerce': 'E-Commerce',
      'creation-landing-page': 'Landing Page',
      'creation-mvp-saas': 'Développement SaaS',
      'optimisation-site-web': 'Optimisation',
      'refonte-site-web': 'Refonte de Site Web',
      'applications-evenementielles': 'Événements Interactifs',
      autre: 'Autres',
    },
    messageLabel: 'Message',
    messagePlaceholder: 'Qu’est-ce que tu as en tête…',
    namePlaceholder: 'Un autographe, s’il vous plaît',
  },
};

type ContactCopy = typeof fr;

const en: ContactCopy = {
  srTitle: 'Contact Horde Agence',
  crumb: { home: 'Home', current: 'Let’s talk' },
  arthurName: 'AR.TH.UR.',
  arthurLabel: 'Arthur, Horde’s assistant',
  tab: { left: 'Human-first,', center: 'Drag it', right: 'AI second' },
  greeting: 'Hello! I’m AR.TH.UR. The Super Intelligent (sic) Assistant of the Horde.',
  intents: {
    project: 'Start a project',
    team: 'Join the Horde',
    culture: 'Discover the agency',
    word: 'Send us a little message',
    write: 'Write to us: ',
  },
  intentLabels: {
    project: 'New project',
    team: 'Join the Horde',
    word: 'Little message',
  },
  intentTags: {
    team: '[Join the Horde]',
    word: '[Little message]',
  },
  needs: {
    // Same labels and order as the services in the menu (SiteHeader, MOBILE_SERVICE_LABELS).
    'audit-offert': 'Audit',
    'optimisation-site-web': 'Optimisation',
    'refonte-site-web': 'Website Redesign',
    'creation-landing-page': 'Landing Page',
    'creation-ecommerce': 'E-Commerce',
    'creation-mvp-saas': 'SaaS Development',
    'applications-evenementielles': 'Interactive Events',
    autre: 'I have special needs…',
  },
  free: '(Free)',
  leads: {
    project: 'I put three projects aside to focus on your request. Let’s go ^^',
    special: 'Ohhh, this is getting interesting.',
    company: 'Ohhh! I see we’re not being contacted by just anyone ( ͡° ͜ʖ ͡°)',
    email: 'That all sounds exciting. I can’t wait to see the project!',
    service: '{service}? Lucky you to have landed on us, we’re good at this.',
    sent: 'OK! Your message has been sent successfully!',
  },
  serviceNames: {
    'audit-offert': 'An audit',
    'optimisation-site-web': 'An optimisation',
    'refonte-site-web': 'A website redesign',
    'creation-landing-page': 'A landing page',
    'creation-ecommerce': 'An online store',
    'creation-mvp-saas': 'A SaaS build',
    'applications-evenementielles': 'Interactive events',
  },
  questions: {
    intent: 'Tell me everything human friend, the algorithm will do the rest.',
    besoin: 'Well, what are we doing together? An app? A website? Your mom’s logo?',
    special: 'If you had the chance to do anything you wanted, what would it be?',
    objectif: 'What exactly do you have in mind?',
    objectifOther: 'Special needs, I love it. Tell me everything.',
    objectifTeam: 'Good idea. Tell me about yourself, with a link to your work.',
    objectifWord: 'I’m listening. What’s your message?',
    nomProject: 'I’m all yours. First of all, I need your pretty name.',
    nom: 'Noted. And you, what’s your name?',
    societe: 'Nice name for a human! And which company do you work for?',
    email: 'Where could the Horde reach you?',
    confirm: 'It’s all there. Shall I pass it on to the Horde?',
    sending: 'Passing it on…',
    done: 'Phewww, it’s not easy being an AI these days… But it was a pleasure chatting with you, human. :^)',
    failed: 'Ouch, sending failed. Try again, or write to us directly:',
  },
  contexts: {
    services: {
      'applications-evenementielles': {
        greeting: 'Coming from the events page.',
        question: 'Tell me about your event: format, headcount and date?',
      },
      'creation-mvp-saas': {
        greeting: 'An app in the works?',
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
        question: 'Not sure which offer fits? Pick a path, we’ll narrow it down together.',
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
        question: 'Something sparked an idea? Pick a path.',
      },
      about: {
        greeting: 'Now you know the Horde.',
        question: 'So, what are we doing together?',
      },
    },
  },
  fields: {
    intent: 'Request',
    besoin: 'Need',
    special: 'Wishes',
    objectif: 'Message',
    nom: 'Name',
    societe: 'Company',
    email: 'Email',
  },
  prompt: {
    choose: 'Pick a path',
    optional: 'optional',
    hintMultiline: 'Shift + Enter for a new line',
    review: 'Click a line to fix it.',
    placeholders: {
      objectif: 'What do you have in mind…',
      nom: 'Your name',
      societe: 'Company name',
      email: '@',
    },
    stepLabel: 'Step',
  },
  actions: {
    next: 'Next',
    skip: 'Skip',
    send: 'Transmit',
    sending: 'Sending…',
    back: 'Back',
    again: 'New message',
    edit: 'Edit',
    copyEmail: 'copy the email address',
    copied: 'Copied',
  },
  asides: {
    copied: 'Address copied. Your turn.',
    skipped: 'No company, no problem.',
  },
  noscript: 'Arthur needs JavaScript. Write to us directly at',
  classic: {
    tag: 'Plan B',
    title: ['Not your type?', 'Here’s an old-school form.'],
    sad: 'Sniff',
    sadFace: '( ; – ; )',
    needLabel: 'I need',
    needs: {
      // Same labels as the services in the menu (SiteHeader, MOBILE_SERVICE_LABELS).
      'audit-offert': 'Audit',
      'creation-ecommerce': 'E-Commerce',
      'creation-landing-page': 'Landing Page',
      'creation-mvp-saas': 'SaaS Development',
      'optimisation-site-web': 'Optimisation',
      'refonte-site-web': 'Website Redesign',
      'applications-evenementielles': 'Interactive Events',
      autre: 'Other',
    },
    messageLabel: 'Message',
    messagePlaceholder: 'What do you have in mind…',
    namePlaceholder: 'An autograph, please',
  },
};

const copies: Record<Locale, ContactCopy> = { fr, en };

export type { ContactCopy };

export function getContactCopy(lang: Locale): ContactCopy {
  return copies[lang] ?? fr;
}
