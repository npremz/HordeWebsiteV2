/**
 * Pages légales (mentions légales, confidentialité, cookies) en FR et EN : textes, faits
 * (`facts` : libellé / valeur) et listes. Les coordonnées viennent de business-info.ts.
 */
import type { Locale } from '../../i18n';
import { BUSINESS } from '../../lib/business-info';

export type LegalPageKey = 'legalNotices' | 'privacy' | 'cookies';

export interface LegalFact {
  label: string;
  /** HTML autorisé (liens). */
  value: string;
}

export interface LegalSection {
  id: string;
  title: string;
  /** Paragraphes, HTML autorisé (liens, <strong>). */
  paragraphs?: string[];
  facts?: LegalFact[];
  items?: string[];
  /** Paragraphes affichés après les faits / la liste. */
  after?: string[];
}

export interface LegalPageCopy {
  title: string;
  description: string;
  /** Phrase d'introduction (« En bref »), en grand sous le hero. */
  summary: string;
  sections: LegalSection[];
}

export interface LegalCopy {
  eyebrow: string;
  updatedLabel: string;
  updatedAt: string;
  updatedIso: string;
  tocLabel: string;
  summaryLabel: string;
  tabsLabel: string;
  tabs: Record<LegalPageKey, string>;
  paths: Record<LegalPageKey, string>;
  pages: Record<LegalPageKey, LegalPageCopy>;
}

const { email, telephone, telephoneHref, address } = BUSINESS;
const mail = `<a href="mailto:${email}">${email}</a>`;
const phone = `<a href="${telephoneHref}">${telephone}</a>`;
const activityAddress = `${address.streetAddress}, ${address.postalCode} ${address.addressLocality}`;
const smart = {
  name: 'SMartCoop SC',
  address: 'Rue Coenraets 72, 1060 Saint-Gilles (Bruxelles)',
  addressEn: 'Rue Coenraets 72, 1060 Saint-Gilles (Brussels), Belgium',
  number: '0668.600.511',
  vat: 'BE 0668.600.511',
};
const hostinger = {
  name: 'Hostinger International Ltd',
  address: '61 Lordou Vironos Street, 6023 Larnaca, Chypre',
  addressEn: '61 Lordou Vironos Street, 6023 Larnaca, Cyprus',
  number: 'HE 301365',
  url: '<a href="https://www.hostinger.com" rel="noopener">hostinger.com</a>',
};
const cloudflare = 'Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107';
const apd = '<a href="https://www.autoriteprotectiondonnees.be" rel="noopener">autoriteprotectiondonnees.be</a>';
const apdEn = '<a href="https://www.dataprotectionauthority.be" rel="noopener">dataprotectionauthority.be</a>';

const fr: LegalCopy = {
  eyebrow: 'Légal',
  updatedLabel: 'Mise à jour',
  updatedAt: 'Décembre 2026',
  updatedIso: '2026-12',
  tocLabel: 'Sommaire',
  summaryLabel: 'En bref',
  tabsLabel: 'Pages légales',
  tabs: { legalNotices: 'Mentions légales', privacy: 'Confidentialité', cookies: 'Cookies' },
  paths: { legalNotices: '/fr/mentions-legales/', privacy: '/fr/confidentialite/', cookies: '/fr/cookies/' },
  pages: {
    legalNotices: {
      title: 'Mentions légales',
      description: 'Mentions légales de Horde Agence : éditeur du site (SMartCoop), numéro d’entreprise, hébergement et droit applicable.',
      summary:
        'Horde Agence est une agence web bruxelloise. Son activité est exercée au sein de la coopérative SMartCoop, qui en est l’entité juridique : c’est elle qui apparaît ci-dessous avec son numéro d’entreprise.',
      sections: [
        {
          id: 'editeur',
          title: 'Éditeur du site',
          facts: [
            { label: 'Nom commercial', value: 'Horde Agence' },
            { label: 'Entité juridique', value: `${smart.name}, société coopérative (Smart Belgique)` },
            { label: 'Siège social', value: smart.address },
            { label: 'Numéro d’entreprise (BCE)', value: smart.number },
            { label: 'Numéro de TVA', value: smart.vat },
            { label: 'Adresse de l’activité', value: activityAddress },
            { label: 'Téléphone', value: phone },
            { label: 'Email', value: mail },
          ],
        },
        {
          id: 'hebergement',
          title: 'Hébergement',
          facts: [
            { label: 'Hébergeur', value: hostinger.name },
            { label: 'Adresse', value: hostinger.address },
            { label: 'Enregistrement', value: hostinger.number },
            { label: 'Site', value: hostinger.url },
          ],
          after: [`Le site est diffusé et protégé par le réseau de ${cloudflare} (États-Unis).`],
        },
        {
          id: 'audience',
          title: 'Mesure d’audience',
          paragraphs: [
            'Nous comptons les visites avec Plausible Analytics, sur une instance gérée par Horde (<code>stats.hordeagence.com</code>). Pas de cookie, pas d’adresse IP conservée : seulement des statistiques globales (pages vues, provenance, type d’appareil).',
          ],
        },
        {
          id: 'propriete',
          title: 'Propriété intellectuelle',
          paragraphs: [
            'Les textes, visuels, photos, vidéos et le code de ce site sont protégés par le droit d’auteur belge et international. Toute reproduction, même partielle, requiert l’accord écrit de Horde Agence.',
            'Les marques et projets de nos clients restent leur propriété ; ils sont présentés avec leur accord.',
          ],
        },
        {
          id: 'donnees',
          title: 'Données personnelles',
          paragraphs: [
            'Pour savoir ce que nous faisons des données envoyées par le formulaire et quels sont vos droits, consultez la <a href="/fr/confidentialite/">politique de confidentialité</a>. Pour savoir ce qui est stocké sur votre appareil, consultez la <a href="/fr/cookies/">politique des cookies</a>.',
          ],
        },
        {
          id: 'droit',
          title: 'Droit applicable',
          paragraphs: ['Ces mentions sont soumises au droit belge. En cas de litige, les tribunaux de Bruxelles sont seuls compétents.'],
        },
      ],
    },
    privacy: {
      title: 'Politique de confidentialité',
      description: 'Quelles données Horde Agence collecte, pourquoi et combien de temps elle les conserve, avec qui elle les partage et comment exercer vos droits (RGPD).',
      summary:
        'Nous collectons le minimum : ce que vous écrivez dans nos formulaires, pour vous répondre. Pas de cookie de suivi, pas de publicité, aucune revente. Chaque demande est lue par un membre de l’équipe.',
      sections: [
        {
          id: 'responsable',
          title: 'Responsable du traitement',
          facts: [
            { label: 'Responsable', value: `Horde Agence, activité de ${smart.name} (BCE ${smart.number})` },
            { label: 'Adresse', value: activityAddress },
            { label: 'Contact', value: mail },
          ],
        },
        {
          id: 'formulaires',
          title: 'Formulaires de contact et demandes d’audit',
          facts: [
            {
              label: 'Données',
              value:
                'Email (obligatoire), nom, société, adresse du site à auditer, votre message, le format souhaité (vidéo ou appel) et la page depuis laquelle vous écrivez.',
            },
            { label: 'Pourquoi', value: 'Vous répondre, préparer l’audit ou le devis que vous demandez, puis échanger avec vous par email.' },
            { label: 'Base légale', value: 'Mesures précontractuelles prises à votre demande (art. 6.1.b RGPD).' },
          ],
          after: ['Sans email, nous ne pouvons pas vous répondre ; les autres champs sont facultatifs.'],
        },
        {
          id: 'audience',
          title: 'Mesure d’audience',
          facts: [
            { label: 'Outil', value: 'Plausible Analytics, instance gérée par Horde (<code>stats.hordeagence.com</code>).' },
            { label: 'Données', value: 'Page vue, site de provenance, pays, type d’appareil et de navigateur. Aucun cookie n’est déposé et aucune adresse IP n’est conservée.' },
            { label: 'Pourquoi', value: 'Savoir quelles pages sont utiles pour améliorer le site.' },
            { label: 'Base légale', value: 'Notre intérêt légitime (art. 6.1.f RGPD).' },
          ],
        },
        {
          id: 'technique',
          title: 'Fonctionnement et sécurité du site',
          paragraphs: [
            'Pour afficher les pages et protéger le site contre les attaques, notre serveur et Cloudflare traitent votre adresse IP ainsi que les informations techniques de votre navigateur au moment de la visite. Ce traitement repose sur notre intérêt légitime (art. 6.1.f RGPD). La météo de Bruxelles affichée sur le site est demandée par notre serveur : votre navigateur ne contacte pas de service météo.',
          ],
        },
        {
          id: 'durees',
          title: 'Durées de conservation',
          facts: [
            { label: 'Demandes sans suite', value: '3 ans après notre dernier échange, puis supprimées.' },
            { label: 'Clients', value: 'Le temps de la collaboration, puis la durée imposée par nos obligations comptables et légales.' },
            { label: 'Statistiques', value: 'Globales et anonymes, sans limite de durée.' },
          ],
        },
        {
          id: 'destinataires',
          title: 'Qui y a accès',
          paragraphs: ['Vos données ne sont ni vendues ni louées. Seule l’équipe de Horde les lit, avec l’aide de ces prestataires :'],
          facts: [
            { label: 'Hébergement', value: `${hostinger.name} (Chypre, UE)` },
            { label: 'Diffusion et sécurité', value: 'Cloudflare, Inc. (États-Unis)' },
            { label: 'Envoi des emails du formulaire', value: 'Resend, Plus Five Five, Inc. (États-Unis)' },
            { label: 'Préparation des audits (IA)', value: 'Anthropic, PBC (États-Unis), modèle Claude. Il nous aide à résumer votre demande et à préparer l’audit ; un membre de l’équipe valide chaque étape.' },
          ],
          after: [
            'Pour réserver un appel, vous passez par Calendly, sur son site et selon sa politique de confidentialité.',
          ],
        },
        {
          id: 'transferts',
          title: 'Transferts hors de l’Union européenne',
          paragraphs: [
            'Cloudflare, Resend et Anthropic sont établis aux États-Unis. Ces transferts sont encadrés par le Data Privacy Framework UE–États-Unis (Cloudflare) et par les clauses contractuelles types de la Commission européenne (Resend, Anthropic).',
          ],
        },
        {
          id: 'droits',
          title: 'Vos droits',
          items: [
            '<strong>Accès</strong> : savoir quelles données nous avons sur vous et en obtenir une copie.',
            '<strong>Rectification</strong> : corriger une donnée inexacte.',
            '<strong>Effacement</strong> : faire supprimer vos données.',
            '<strong>Limitation</strong> : geler un traitement le temps d’une vérification.',
            '<strong>Opposition</strong> : refuser un traitement fondé sur notre intérêt légitime, comme la mesure d’audience.',
            '<strong>Portabilité</strong> : recevoir vos données dans un format réutilisable.',
          ],
          after: [
            `Écrivez-nous à ${mail} : nous répondons dans un délai d’un mois. Si notre réponse ne vous satisfait pas, vous pouvez introduire une réclamation auprès de l’Autorité de protection des données, rue de la Presse 35, 1000 Bruxelles (${apd}).`,
            'Aucune décision vous concernant n’est prise de façon automatisée.',
          ],
        },
        {
          id: 'cookies',
          title: 'Cookies',
          paragraphs: ['Ce site ne dépose aucun cookie de suivi. Le détail de ce qui est stocké sur votre appareil est dans la <a href="/fr/cookies/">politique des cookies</a>.'],
        },
      ],
    },
    cookies: {
      title: 'Politique des cookies',
      description: 'Horde Agence ne dépose ni cookie de suivi ni cookie publicitaire. Voici ce qui est stocké sur votre appareil, et pourquoi.',
      summary:
        'Ce site ne dépose ni cookie de mesure d’audience ni cookie publicitaire. C’est pourquoi aucun bandeau cookies n’est affiché : il n’y a rien à accepter.',
      sections: [
        {
          id: 'stockage',
          title: 'Ce qui est stocké sur votre appareil',
          paragraphs: ['Trois petites informations techniques, jamais transmises à un tiers :'],
          facts: [
            {
              label: 'horde:prevPath',
              value: 'Stockage de session. Retient la page précédente pour adapter le message d’accueil de la page de contact. Effacé à la fermeture de l’onglet.',
            },
            {
              label: 'scrollToAnchor',
              value: 'Stockage de session. Fait défiler l’affichage jusqu’à la bonne section après un changement de page. Effacé à la fermeture de l’onglet.',
            },
            {
              label: 'horde-home-like',
              value: 'Stockage local. Retient votre « j’aime » sur la page d’accueil, seulement si vous cliquez dessus. Reste jusqu’à ce que vous vidiez les données du site.',
            },
          ],
        },
        {
          id: 'audience',
          title: 'Mesure d’audience sans cookie',
          paragraphs: [
            'Nous comptons les visites avec Plausible Analytics, sur une instance gérée par Horde. Plausible ne dépose aucun cookie et ne conserve pas votre adresse IP : il produit seulement des statistiques globales.',
          ],
        },
        {
          id: 'tiers',
          title: 'Services tiers',
          paragraphs: [
            'Aucun contenu tiers (vidéo, réseau social, publicité) n’est chargé sur nos pages. Les liens vers Calendly, LinkedIn ou d’autres sites ne s’ouvrent que si vous cliquez dessus ; ces sites appliquent alors leur propre politique.',
          ],
        },
        {
          id: 'gerer',
          title: 'Effacer ces données',
          paragraphs: [
            'Vous pouvez effacer à tout moment les données du site depuis les réglages de votre navigateur (« Effacer les données de navigation » ou « Cookies et données de site »). Le site continue de fonctionner normalement.',
            `Une question ? ${mail}.`,
          ],
        },
      ],
    },
  },
};

const en: LegalCopy = {
  eyebrow: 'Legal',
  updatedLabel: 'Updated',
  updatedAt: 'December 2026',
  updatedIso: '2026-12',
  tocLabel: 'Contents',
  summaryLabel: 'In short',
  tabsLabel: 'Legal pages',
  tabs: { legalNotices: 'Legal notice', privacy: 'Privacy', cookies: 'Cookies' },
  paths: { legalNotices: '/en/mentions-legales/', privacy: '/en/confidentialite/', cookies: '/en/cookies/' },
  pages: {
    legalNotices: {
      title: 'Legal notice',
      description: 'Legal notice of Horde Agence: site publisher (SMartCoop), company number, hosting and governing law.',
      summary:
        'Horde Agence is a Brussels web agency. Its activity is carried out within the SMartCoop cooperative, which is its legal entity: that is the company listed below with its company number.',
      sections: [
        {
          id: 'editeur',
          title: 'Site publisher',
          facts: [
            { label: 'Trading name', value: 'Horde Agence' },
            { label: 'Legal entity', value: `${smart.name}, cooperative company (Smart Belgium)` },
            { label: 'Registered office', value: smart.addressEn },
            { label: 'Company number (BCE/KBO)', value: smart.number },
            { label: 'VAT number', value: smart.vat },
            { label: 'Business address', value: `${address.streetAddress}, ${address.postalCode} Brussels` },
            { label: 'Phone', value: phone },
            { label: 'Email', value: mail },
          ],
        },
        {
          id: 'hebergement',
          title: 'Hosting',
          facts: [
            { label: 'Host', value: hostinger.name },
            { label: 'Address', value: hostinger.addressEn },
            { label: 'Registration', value: hostinger.number },
            { label: 'Website', value: hostinger.url },
          ],
          after: [`The site is delivered and protected by the network of ${cloudflare}, United States.`],
        },
        {
          id: 'audience',
          title: 'Audience measurement',
          paragraphs: [
            'We count visits with Plausible Analytics, on an instance run by Horde (<code>stats.hordeagence.com</code>). No cookies, no IP address stored: only aggregate statistics (page views, referrers, device type).',
          ],
        },
        {
          id: 'propriete',
          title: 'Intellectual property',
          paragraphs: [
            'The texts, visuals, photos, videos and code of this site are protected by Belgian and international copyright law. Any reproduction, even partial, requires the written consent of Horde Agence.',
            'Our clients’ brands and projects remain their property; they are shown with their consent.',
          ],
        },
        {
          id: 'donnees',
          title: 'Personal data',
          paragraphs: [
            'What we do with the data sent through our forms, and your rights: see the <a href="/en/confidentialite/">privacy policy</a>. What is stored on your device: see the <a href="/en/cookies/">cookie policy</a>.',
          ],
        },
        {
          id: 'droit',
          title: 'Governing law',
          paragraphs: ['This notice is governed by Belgian law. Any dispute falls under the exclusive jurisdiction of the courts of Brussels.'],
        },
      ],
    },
    privacy: {
      title: 'Privacy policy',
      description: 'What data Horde Agence collects, why, for how long, who it is shared with and how to exercise your rights (GDPR).',
      summary:
        'We collect the minimum: what you write in our forms, so we can reply. No tracking cookies, no advertising, no data sold. Every request is read by a member of the team.',
      sections: [
        {
          id: 'responsable',
          title: 'Data controller',
          facts: [
            { label: 'Controller', value: `Horde Agence, an activity of ${smart.name} (company no. ${smart.number})` },
            { label: 'Address', value: `${address.streetAddress}, ${address.postalCode} Brussels` },
            { label: 'Contact', value: mail },
          ],
        },
        {
          id: 'formulaires',
          title: 'Contact forms and audit requests',
          facts: [
            {
              label: 'Data',
              value:
                'Email (required), name, company, address of the site to audit, your message, the format you prefer (video or call) and the page you write from.',
            },
            { label: 'Why', value: 'To reply, prepare the audit or quote you ask for, then exchange with you by email.' },
            { label: 'Legal basis', value: 'Pre-contractual steps taken at your request (Art. 6(1)(b) GDPR).' },
          ],
          after: ['Without an email address we cannot reply; the other fields are optional.'],
        },
        {
          id: 'audience',
          title: 'Audience measurement',
          facts: [
            { label: 'Tool', value: 'Plausible Analytics, instance run by Horde (<code>stats.hordeagence.com</code>).' },
            { label: 'Data', value: 'Page viewed, referring site, country, device and browser type. No cookies, no IP address stored.' },
            { label: 'Why', value: 'To know which pages are useful and improve the site.' },
            { label: 'Legal basis', value: 'Our legitimate interest (Art. 6(1)(f) GDPR).' },
          ],
        },
        {
          id: 'technique',
          title: 'Running and securing the site',
          paragraphs: [
            'To serve pages and protect the site against attacks, our server and Cloudflare process your IP address and your browser’s technical information during the visit (legitimate interest, Art. 6(1)(f) GDPR). The Brussels weather shown on the site is fetched by our server: your browser does not contact any weather service.',
          ],
        },
        {
          id: 'durees',
          title: 'Retention periods',
          facts: [
            { label: 'Requests with no follow-up', value: '3 years after our last exchange, then deleted.' },
            { label: 'Clients', value: 'For the duration of the collaboration, then as long as our accounting and legal obligations require.' },
            { label: 'Statistics', value: 'Aggregate and anonymous, kept without time limit.' },
          ],
        },
        {
          id: 'destinataires',
          title: 'Who has access',
          paragraphs: ['Your data is never sold or rented. Only the Horde team reads it, with the help of these providers:'],
          facts: [
            { label: 'Hosting', value: `${hostinger.name} (Cyprus, EU)` },
            { label: 'Delivery and security', value: 'Cloudflare, Inc. (United States)' },
            { label: 'Sending form emails', value: 'Resend, Plus Five Five, Inc. (United States)' },
            { label: 'Audit preparation (AI)', value: 'Anthropic, PBC (United States), Claude model. It helps us summarise your request and prepare the audit; a team member approves every step.' },
          ],
          after: ['If you book a call, booking goes through Calendly, on its own site and under its own privacy policy.'],
        },
        {
          id: 'transferts',
          title: 'Transfers outside the European Union',
          paragraphs: [
            'Cloudflare, Resend and Anthropic are based in the United States. These transfers rely on the EU–US Data Privacy Framework (Cloudflare) and on the European Commission’s standard contractual clauses (Resend, Anthropic).',
          ],
        },
        {
          id: 'droits',
          title: 'Your rights',
          items: [
            '<strong>Access</strong>: know what data we hold about you and get a copy.',
            '<strong>Rectification</strong>: correct inaccurate data.',
            '<strong>Erasure</strong>: have your data deleted.',
            '<strong>Restriction</strong>: freeze processing while something is checked.',
            '<strong>Objection</strong>: refuse processing based on our legitimate interest, such as audience measurement.',
            '<strong>Portability</strong>: receive your data in a reusable format.',
          ],
          after: [
            `Write to ${mail}: we reply within one month. If our answer does not satisfy you, you can lodge a complaint with the Belgian Data Protection Authority, rue de la Presse 35, 1000 Brussels (${apdEn}).`,
            'No decision about you is made by automated means.',
          ],
        },
        {
          id: 'cookies',
          title: 'Cookies',
          paragraphs: ['This site sets no tracking cookies. What is stored on your device is detailed in the <a href="/en/cookies/">cookie policy</a>.'],
        },
      ],
    },
    cookies: {
      title: 'Cookie policy',
      description: 'Horde Agence sets no tracking or advertising cookies. Here is the little that is stored on your device, and why.',
      summary:
        'This site sets no analytics or advertising cookies. That is why there is no cookie banner: there is nothing to accept.',
      sections: [
        {
          id: 'stockage',
          title: 'What is stored on your device',
          paragraphs: ['Three small technical values, never sent to a third party:'],
          facts: [
            {
              label: 'horde:prevPath',
              value: 'Session storage. Remembers the previous page to adapt the greeting on the contact page. Cleared when you close the tab.',
            },
            {
              label: 'scrollToAnchor',
              value: 'Session storage. Scrolls to the right section after a page change. Cleared when you close the tab.',
            },
            {
              label: 'horde-home-like',
              value: 'Local storage. Remembers your “like” on the home page, only if you click it. Kept until you clear the site’s data.',
            },
          ],
        },
        {
          id: 'audience',
          title: 'Cookieless audience measurement',
          paragraphs: [
            'We count visits with Plausible Analytics, on an instance run by Horde. Plausible sets no cookies and does not store your IP address: it only produces aggregate statistics.',
          ],
        },
        {
          id: 'tiers',
          title: 'Third-party services',
          paragraphs: [
            'No third-party content (video, social network, advertising) is loaded on our pages. Links to Calendly, LinkedIn or other sites only open if you click them; those sites then apply their own policy.',
          ],
        },
        {
          id: 'gerer',
          title: 'Clearing this data',
          paragraphs: [
            'You can clear the site’s data at any time in your browser settings (“Clear browsing data” or “Cookies and site data”). The site keeps working normally.',
            `Any question? ${mail}.`,
          ],
        },
      ],
    },
  },
};

const COPY: Record<Locale, LegalCopy> = { fr, en };

export function getLegalCopy(lang: Locale): LegalCopy {
  return COPY[lang] ?? fr;
}
