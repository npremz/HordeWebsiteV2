# Données éditoriales — novembre 2026

Relevé du 7 novembre 2026. Sert de référence au cron de proposition hebdomadaire
jusqu'au prochain relevé (à refaire au plus tôt en février 2027, avec accord).

## Sources et coût

| Source | Périmètre | Coût |
| --- | --- | --- |
| DataForSEO (OpenSEO `get_keyword_metrics`) | 125 requêtes couvrant les 24 sujets du calendrier, Belgique/fr et France/fr | ~0,05–0,10 $ |
| OpenSEO AI visibility, check manuel | 10 questions FR × ChatGPT, Gemini, Perplexity, Google AI Overviews, depuis la Belgique (run `25a24ddf`) | 0,52 $ |
| Search Console (OpenSEO) | 3 derniers mois | gratuit |
| Plausible (`stats.hordeagence.com`, API v2, clé `PLAUSIBLE_API_KEY`) | 30 jours / 6 mois | gratuit |

Le tracker IA est enregistré dans OpenSEO mais **en pause** : aucune collecte
payante récurrente n'est active. Le réactiver coûte ~0,44 $/mois en mensuel.

## Ce que disent les chiffres

- **La Belgique seule ne mesure presque rien.** 84 requêtes sur 125 n'ont aucun
  volume en BE. Les volumes France servent à comparer la demande entre sujets,
  pas à prévoir du trafic belge.
- **Trafic réel (Plausible, 30 jours) :** 137 visiteurs, 579 pages vues.
  Sources : direct 108, Google 19, Instagram 4, chatgpt.com 2, LinkedIn 1.
  Aucun objectif (goal) configuré : les contacts ne sont pas mesurés.
- **Search Console (3 mois) :** environ 45 impressions par jour sur tout le site ;
  le blog cumule ~1 300 impressions et 12 clics.
- **IA :** sur 40 réponses, Horde n'est jamais nommée et citée une seule fois :
  ChatGPT cite en **première source** `/fr/blog/combien-coute-refonte-site-web/`
  pour « Combien coûte une refonte de site web en Belgique ? ».
  Leçon : une réponse concrète, chiffrée et belge est reprise par les assistants.
- **Questions « quelle agence » :** les réponses citent des annuaires (Sortlist,
  Clutch, goodfit.be) et des concurrents (Typi, Akis Studio, Atelier Design,
  DexVille, Eazyclick). Le blog n'y changera rien seul ; ce sont les profils
  d'annuaires et la fiche Google qui comptent.
- **Questions informationnelles :** les réponses citent NN/g, W3C, blog-ux.com,
  HubSpot, un cabinet d'avocats (propriété du code). Aucune source belge
  francophone forte : c'est l'ouverture.

## Demande par sujet du calendrier

Volume mensuel France / Belgique pour la meilleure requête du sujet
(« — » = non mesurable). KD = difficulté (0–100) côté France.

| Rang (demande) | Sujet (plan) | Requêtes porteuses FR / BE | Lecture |
| --- | --- | --- | --- |
| 1 | Audit UX/UI d'un site (E) | audit ux 320/20 · ux audit 320/20 · audit site web 260/20 · KD 0 | Demande + proche de l'Audit offert. Les IA citent NN/g, Clarity, GA : pas de méthode francophone appliquée. À avancer. |
| 2 | Accessibilité et design (E) | wcag 1 900/590 · accessibilité web 260/10 · design accessible 210/— | Plus forte demande BE après « ux ui design ». Contexte EAA (en vigueur depuis juin 2025) et EN 301 549 mis à jour en septembre 2026, cité par Perplexity. |
| 3 | Design system (E) | design system 2 400/210 · KD 0–48 | Forte demande, intention générale ; angle « site web » à tenir. |
| 4 | UI et UX : quelle différence (E) | ui vs ux 390/70 · ui et ux 110/10 · différence ui ux 70/— (« ux ui design » 5 400/2 400, intention formation) | Demande réelle ; concurrence de définitions génériques. |
| 5 | Animation web (T) | animation site web 1 600/— · animation web 320/70 | Absorbe « micro-interactions » (90/—) et `prefers-reduced-motion` (70/—) comme sections ou suites. |
| 6 | Maintenance évolutive (M) | maintenance site web 390/20 · maintenance site wordpress 260/10 · maintenance site internet 170/10 | Demande + proche de l'offre Optimisation. |
| 7 | Choisir un CMS (M) | cms headless 880/170 · meilleur cms 90/10 | Angle autonomie ; les IA citent HubSpot. |
| 8 | Mesurer l'UX sans tout collecter (T) | plausible analytics 480/110 · alternative google analytics 170/— | Preuve originale disponible : notre propre Plausible auto-hébergé. |
| 9 | Tester un site avec des utilisateurs (E) | user testing 1 300/210 (marque UserTesting probable) · test utilisateur 260/— | Demande ; preuve réelle nécessaire (test mené par Horde). |
| 10 | Template ou sur mesure (M) | site web sur mesure 110/10 · site internet sur mesure 90/10 | Faible volume mais commercial ; les IA citent des offres template à 69 €/mois. |
| 11 | Site web d'association (M) | site internet association 170/10 · site web association 70/10 | Moyen. |
| 12 | Site WebGL / 3D (T) | 3d website 320/140 · site web 3d 90/10 | 140 en BE, intention surtout inspiration. |
| — | Bonne interface web (pilier E) | ergonomie site web 70/10 ; le reste non mesurable | **Publié le 7 novembre 2026.** Sujet de conviction : ne pas en attendre de trafic. |
| — | Navigation mobile, typographie, fiche produit, prototypage IA, code généré par IA, propriété du site, mesurer après refonte | ≤ 50/— | Conviction seulement. « propriétaire nom de domaine » (260) = recherches WHOIS, hors sujet. « Performance perçue » chevauche l'article existant sur la vitesse : en faire une mise à jour. |

## Conséquences pour le cron

1. L'ordre de production qui découle de ce relevé est la section 5 de
   `docs/plan-mots-cles-seo-fev-2026.md` ; ce fichier n'en garde que les chiffres.
2. Écrire des réponses concrètes, chiffrées quand c'est vrai, ancrées en
   Belgique : c'est le format que ChatGPT reprend.
3. Signaler dans chaque proposition si la preuve peut être produite seul ou ce
   qu'il faut à l'équipe (notes, captures, résultats de projet).
4. Ne pas relancer DataForSEO pour ces 125 requêtes avant février 2027.

## Hors blog, à traiter

- Créer dans Plausible un objectif « Contact » (envoi du formulaire) pour
  mesurer ce que le blog apporte vraiment.
- Profils Sortlist, Clutch et goodfit.be : ce sont eux que les IA citent pour
  « quelle agence UX/UI en Belgique ».


## Construire avec l'IA (relevé du 16 novembre 2026)

Source : OpenSEO / DataForSEO, `get_keyword_metrics` (137 termes FR 2250/fr et
BE 2056/fr, 44 termes US 2840/en, 35 termes datés FR avec historique mensuel),
`research_keywords` (4 seeds FR) et 4 pages de résultats FR. Coût total
d'environ 0,6 $. Ne pas racheter avant février 2027.

### Demande mesurée (volume mensuel FR / BE)

| Requête | FR | BE | Note |
| --- | --- | --- | --- |
| claude code | 90 500 | 14 800 | KD 11 |
| lovable | 74 000 | — | KD 15 ; « lovable story » est un autre sens |
| cursor / cursor ai | 49 500 / 9 900 | 8 100 / 2 400 | |
| vibe coding | 18 100 | — | KD 31 |
| vibe coding c'est quoi (4 variantes) | ~2 300 | — | KD 0 ; page 1 = petits blogs, Reddit, Scribd |
| figma make | 4 400 | 720 | |
| bolt ai | 2 900 | 320 | |
| framer ai | 1 900 | 390 | |
| meilleur ia pour coder / meilleure ia pour coder | 1 000 / 880 | — | KD 4 |
| wix ai | 480 | 140 | |
| site internet ia / site web ia | 390 / 390 | 10 / 20 | |
| lovable pricing / prix / tarif | 590 / 110 / 110 | — | |
| lovable avis | 170 | — | page 1 = Trustpilot, Reddit, lovableagency.fr |
| créer un site avec l'ia (5 variantes) | ~500 | ~50 | page 1 = Wix, Figma, OpenAI, Squarespace |
| lovable alternative | 110 | — | CPC 20 $ |
| cursor vs copilot | 110 | 20 | |
| ia pour créer une application / créer une application avec l'ia | 140 / 110 | — | |
| lovable seo | 40 | — | US 170 |

### Requêtes de douleur : non mesurables en France

« mettre en production application lovable », « déployer application lovable »,
« vibe coding limites », « vibe coding sécurité », « agence vibe coding »,
« audit ux application », « optimiser ux » : aucune donnée en FR ni en BE.
Aux États-Unis : vibe coding security 90 (CPC 26 $), vibe coding agency 30
(CPC 93 $), lovable agency 70, vibe coding cleanup 40 (CPC 54 $), lovable
security 90. Des acheteurs chers, mais encore peu nombreux.

### Requêtes datées : quand elles apparaissent

| Requête | Nov. N-1 | Déc. N-1 | Janv. | Pic | Sept. |
| --- | --- | --- | --- | --- | --- |
| meilleure ia 2026 | 0 | 30 | 480 | 720 (mars-avril) | 260 |
| ia 2026 | 50 | 210 | 480 | janvier | 110 |
| meilleure ia 2025 | — | 0 | 210 | 390 (fév.-avril) | 210 |
| tendance web design 2025 | 140 | 170 | 320 | janvier | 90 |
| seo 2026 | 30 | 40 | 140 | 170 (fév.-mars) | 30 |

« ia 2027 » existe déjà (320, pic à 720 en septembre 2026) : probablement le
scénario « AI 2027 », hors cible. « tendances web design 2026 » ne fait que 50 :
les tendances de design sont en baisse. « prix site internet 2026 » : non
mesurable (on met quand même l'année dans le titre, pour la fraîcheur).

## Relevé du 7 décembre 2026

Deux appels `get_keyword_metrics` (France 2250/fr, Belgique 2056/fr), 106
requêtes, sans tendances mensuelles ; quelques centimes. Volume mensuel
FR / BE, KD entre parenthèses.

**Reprendre ou mettre en production une app IA : pas de demande mesurable.**
Aucune donnée, même en France : développeur / freelance / expert / consultant /
agence lovable, reprendre application lovable, améliorer application lovable,
mettre en production lovable, déployer lovable, lovable sécurité, quitter /
migrer lovable, agence vibe coding, développeur / freelance vibe coding, vibe
coding sécurité / limites / production, code généré par ia, audit ux
application, refonte application web, reprendre une application web, sortir de
bubble, no code vers code. Restes mesurés : lovable supabase 50, lovable bug
20, lovable export code 20, lovable github 40, audit de code 50, refonte
application 20 / 10. Search Console (3 mois) confirme : « lovable ou agence » 5
impressions, « optimisation application existante agence » 1.

**Ce qui a du volume :**

| Requête | FR / BE | KD FR |
| --- | --- | --- |
| vibe coder | 18 100 / — | 0 |
| windsurf | 18 100 / 2 400 | 13 |
| shadcn / shadcn ui | 12 100 / — · 4 400 / — | 29 / 91 |
| cursor ai | 9 900 / 2 400 | 27 |
| figma make | 4 400 / 720 | 18 |
| design system | 2 900 / 320 | 5 (BE 48) |
| claude code prix / tarif | 720 / 70 · 590 / 30 | 0 |
| ui kit | 590 / 90 | 19 |
| v0 vercel | 480 / — | 21 |
| bolt avis | 390 / 20 | 0 |
| claude code vs cursor | 390 / 110 | 3 |
| design system figma | 210 / 20 | 41 |
| formation vibe coding | 210 / — | 0 |
| utiliser claude code / claude code tuto | 140 · 110 | 0 · 8 |
| application web sur mesure / développement application web | 140 / 10 | 0 (CPC 26 $ / 12 $) |
| claude code avis / cursor prix / lovable alternative | 90 · 110 · 110 | 0–6 |

Conséquence : bloc D du plan (section 5), avant B et C.

### Tendances mensuelles (relevé du 7 décembre 2026, données jusqu'à octobre 2026)

Deux appels `get_keyword_metrics` avec tendances (30 requêtes, FR et BE).
Google Trends n'est pas accessible en automatique depuis cette machine (429).
Volume mensuel FR, sept. 2025 → déc. 2025 → pic → oct. 2026.

| Requête | Sept. 25 | Déc. 25 | Pic | Oct. 26 | Lecture |
| --- | --- | --- | --- | --- | --- |
| claude code | 33 100 | 40 500 | 165 000 (mars-avril) | 110 000 | ×3 en janvier, creux l'été, remonte |
| claude code prix | 140 | 210 | 1 000 (mars-mai) | 1 000 | même saison, déjà au pic en octobre |
| claude code tarif | 40 | 110 | 1 300 (avril) | 590 | idem |
| utiliser claude code / tuto | 10 / 20 | 20 / 40 | 260 / 260 (mars) | 170 / 90 | idem |
| claude code vs cursor | 390 | 480 | 1 000 (janv.) | 110 | s'effondre : ne pas viser |
| design system | 2 900 | 2 400 | 3 600 (mars-juin) | 2 900 | stable, intemporel |
| bolt avis | 590 | 480 | 590 | 320 | baisse lente (bolt new 5 400 → 2 900) |
| vibe coding | 12 100 | 22 200 | 22 200 | 18 100 | stable haut |
| lovable | 49 500 | 60 500 | 90 500 | 90 500 | stable haut |
| formation vibe coding | 50 | 70 | 390 (févr.) | 210 | en hausse, petit |
| windsurf / cursor ai / figma make / v0 vercel / shadcn | | | | | tous en baisse depuis le printemps 2026 |

Belgique : même forme pour claude code (5 400 → 33 100 en mars → 18 100) et
claude code prix (10 → 140 en avril → 110). Conséquence : D1 doit être en
ligne et indexé avant janvier ; design system peut attendre ; Bolt perd de la
demande.

### Gemini (relevé du 7 décembre 2026, données jusqu'à octobre 2026)

Deux appels `get_keyword_metrics` avec tendances (25 requêtes, FR et BE).
Volume FR, sept. 2025 → pic → oct. 2026 ; BE entre parenthèses quand mesurable.

| Requête | Sept. 25 | Pic | Oct. 26 | KD |
| --- | --- | --- | --- | --- |
| google ai pro | 4 400 | 12 100 (oct. 25) | 6 600 (BE 1 300) | 21 |
| gemini abonnement | 480 | 1 900 (déc.-mars) | 1 600 | 17 |
| gemini prix / gemini pro prix | 390 / 260 | 1 600 (janv.) / 1 300 (déc.) | 590 / 480 | 2 / 0 |
| google ai ultra | 480 | 1 600 (févr.) | 1 000 (BE 210) | 22 |
| gemini 4 | 170 | 18 100 (oct. 26, sortie) | 18 100 (BE 2 900) | 3 |
| gemini 3 | 1 600 | 165 000 (nov. 25, sortie) | 14 800 | 43 |
| antigravity / google antigravity | 880 / 10 | 40 500 / 27 100 (nov. 25) | 27 100 / 6 600 | 24 / 41 |
| gemini cli | 6 600 | 12 100 (mai) | 5 400 | 39 |
| gemini code / code assist | 880 / 1 300 | 1 900 / 2 400 | 1 600 / 880 | 44 / 27 |
| jules google | 1 000 | 1 600 | 590 (BE 90) | 43 |
| claude vs gemini / gemini vs claude | 50 / 70 | 1 000 / 590 (mars) | 390 / 320 | 0 |
| gemini ou chatgpt / gemini vs chatgpt | 1 300 / 1 300 | 2 900 (déc.-janv.) | 1 000 / 590 | 0 |
| gemini avis | 320 | 480 | 210 | 0 |
| gemini gratuit | 22 200 | 74 000 | 60 500 | 23 |
| gemini pour coder | 20 | 40 | 30 | 44 |

« gemini » seul (11 M, mélangé avec l'astrologie) est inutilisable. Une sortie
de modèle fait exploser la requête versionnée puis elle retombe en quelques
mois (gemini 3 : ×100 puis ÷11). Les requêtes prix et abonnement culminent de
décembre à février. Conséquence : article D2 (prix, abonnements, outils de
code), mise à jour L de `meilleure-ia-pour-coder` ensuite.

