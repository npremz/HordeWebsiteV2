# Plan éditorial SEO — septembre 2026 à mars 2027

> Le nom historique du fichier est conservé pour compatibilité avec le workflow
> Horde. Le plan de février 2026 est intégralement remplacé.

Dernière révision : 14 septembre 2026.

> **Novembre 2026 :** le calendrier daté est remplacé par une liste ordonnée
> sans dates (section 5), établie à partir de `docs/editorial/donnees-2026-11.md`.
> **Révision du 16 novembre 2026 :** rythme passé à trois propositions par
> semaine (lundi, mercredi, vendredi) et nouveau territoire prioritaire
> « Construire avec l'IA » (section 5). Publication dès validation. Le
> fonctionnement est décrit dans `docs/strategie-editoriale-blog.md`, section
> « Production semi-automatique ». Les sections 1, 7 et 11 ci-dessous décrivent
> l'ancien mode en lots et ne s'appliquent plus.

## 1. Résultat attendu

Produire et valider en batch sept mois de contenu, puis laisser le système publier
les créations au bon jour :

- 4 nouveaux articles bilingues par mois, normalement le mardi ;
- 2 mises à jour substantielles par mois, normalement le jeudi des semaines 1 et 3 ;
- 28 créations, 14 mises à jour et 42 actions éditoriales ;
- 14 créations sur l'expérience et les interfaces, 8 sur la technologie qui les
  rend possibles et 6 sur un numérique durable et maîtrisé ;
- une grande validation sur staging avant programmation ;
- un rebuild quotidien de la production pour révéler automatiquement les
  articles dont la date est atteinte.

Septembre est un mois de lancement compressé : le cycle commence le 15 septembre
et ajoute exceptionnellement une création le vendredi 18. Aucune publication
n'est antidatée.

La ligne directrice n'est plus « répondre à toutes les questions d'une agence
web ». Elle devient : **montrer ce qui rend une expérience numérique vraiment
bonne et comment Horde la fabrique**.

Le référencement met cette expertise en face d'une demande existante. Il ne
justifie jamais à lui seul un sujet sans point de vue, sans preuve ou sans lien
avec l'offre.

## 2. Comment un sujet entre dans le calendrier

Le choix suit cet ordre :

1. **Alignement de marque :** le sujet aide-t-il Horde à devenir identifiable
   pour la qualité de ses expériences et interfaces ?
2. **Demande :** une question ou une intention est-elle observable dans Search
   Console, les résultats de recherche ou les conversations commerciales ?
3. **Point de vue :** Horde peut-elle défendre une réponse qui ne soit pas
   interchangeable avec celle de n'importe quelle agence ?
4. **Preuve :** peut-on montrer un projet, une interface annotée, un prototype,
   une mesure, un arbitrage ou une méthode originale ?
5. **Proximité d'offre :** quelle décision utile le lecteur peut-il prendre
   ensuite ?

Le barème détaillé se trouve dans `BRAND.md`. Seuls les sujets à 7/10 ou plus
sont conservés, sans zéro en alignement ou en preuve.

### Double titre obligatoire

Le mot-clé n'a pas à dicter la personnalité du H1 :

- `seoTitle_fr` formule clairement la question recherchée ;
- `title_fr` porte la thèse éditoriale ;
- le chapô répond immédiatement et relie les deux.

Exemple :

- **SEO :** UI et UX : quelle différence pour un site web ?
- **H1 :** Une interface se regarde. Une expérience se traverse.

Les formulations SEO de ce plan sont des hypothèses d'entrée. Elles doivent être
confirmées dans Search Console et dans les résultats de recherche au moment du
brief. Aucun volume de recherche n'est inventé dans ce document.

## 3. Architecture en trois territoires

### E — Expériences et interfaces de qualité — 14 créations

Question : qu'est-ce qui rend une interface claire, singulière et agréable à
utiliser ?

Sujets : UX/UI, direction artistique, hiérarchie, navigation, typographie,
formulaires, e-commerce, accessibilité, micro-interactions et tests.

Page pilier : le nouvel article « Comment reconnaître une bonne interface web ? ».

### T — Technologie au service de l'expérience — 8 créations

Question : comment le code, la performance et l'IA permettent-ils de tenir la
promesse de l'interface dans des conditions réelles ?

Sujets : mouvement, performance perçue, prototypage assisté, qualité du code,
mesure respectueuse et expériences interactives.

Page pilier : l'article existant « C'est quoi, un site vraiment rapide ? ».

### M — Numérique durable et maîtrisé — 6 créations

Question : comment préserver la qualité, l'autonomie et la valeur de
l'expérience dans le temps ?

Sujets : sur-mesure justifié, propriété, CMS, projets associatifs et maintenance.

Page pilier : le nouvel article « Template ou design sur mesure ».

Aucun quatrième territoire ne sera ouvert avant le bilan de mars 2027.

## 4. Rôle des huit articles existants

| Article | Rôle dans la nouvelle architecture | Première évolution prévue |
| --- | --- | --- |
| `ia-interfaces-experiences-utilisateur` | Conviction : une interface générée n'est pas encore une expérience | Revue humaine en six dimensions et exemples annotés |
| `comment-creer-site-web-qui-se-demarque` | Différenciation et identité numérique | Diagnostic visuel fondé sur des choix observables |
| `c-est-quoi-un-site-vraiment-rapide` | Pilier performance | Vitesse perçue, états d'attente et ordre de diagnostic |
| `webapp-evenementielle-ia` | Cas de fabrication assistée | Captures, arbitrages, limites et résultats réellement disponibles |
| `pourquoi-avoir-un-site-web-reseaux-sociaux` | Propriété de la présence numérique | Portabilité des contenus, contacts et accès |
| `ia-associations-projets-interet-general` | Valeurs et partage des gains technologiques | Cadre de décision responsable pour les petites structures |
| `ce-que-votre-site-vous-coute-vraiment` | Coût de la non-qualité | Dette d'interface, maintenance et temps interne |
| `combien-coute-refonte-site-web` | Décision commerciale sur la refonte | Niveaux d'ambition de l'expérience et périmètres correspondants |

Une mise à jour ne consiste jamais à changer une date. Elle doit apporter un
nouveau module, une preuve, une correction factuelle ou une méthode qui modifie
réellement l'utilité de la page.

## 5. Liste des sujets (ordre de production)

Révisée le 16 novembre 2026. Remplace la liste du 7 novembre (conservée dans
l'historique Git : `git show 9be6d7e:docs/plan-mots-cles-seo-fev-2026.md`).
Données : `docs/editorial/donnees-2026-11.md`, sections « Novembre 2026 » et
« Construire avec l'IA (16/11) ».

**Pourquoi ce changement.** Les sujets d'interface pure (design system,
animation, WCAG) attirent surtout des étudiants, des designers et des curieux.
Horde vend du temps à des gens qui construisent : fondateurs, product managers,
développeurs, équipes qui ont lancé un prototype avec l'IA et doivent en faire
un produit. Ces gens cherchent les outils (Lovable, Cursor, Claude Code, vibe
coding) et leurs avis, prix et alternatives, pas « agence UX ». Le
positionnement devient : **Horde finit ce que l'IA a commencé**, du prototype
au produit en production (UX, design system, sécurité, performance, SEO).

**Rythme.** Trois runs par semaine, lundi, mercredi et vendredi à 10 h 30
(Europe/Brussels). Chaque run propose un sujet ; la publication suit la
validation. Si un article précédent attend encore la validation, le run le
rappelle en une ligne puis propose le suivant. Au maximum deux articles en
prévisualisation en même temps : au-delà, le run ne propose rien de nouveau et
rappelle seulement ce qui attend.

**Règles d'usage.** Le cron prend le premier sujet non publié du bloc en cours
(A, puis B et C en alternance). Il peut en sauter un si la preuve attend une
contribution de l'équipe ou si Search Console justifie mieux un autre sujet.
Légende : E = expérience/interface, T = technologie/expérience, M =
durable/maîtrisé, IA = construire avec l'IA. Demande = volume mensuel France /
Belgique (« — » = non mesurable). Preuve : **seul** = l'agent peut la produire ;
**équipe** = il faut des notes, captures, montants ou résultats de Horde.

**Règle « année ».** Les requêtes datées (« … 2027 ») apparaissent en décembre
de l'année précédente, culminent de janvier à avril, puis retombent de moitié
dès l'été (historique « meilleure ia 2026 » : 0 en novembre 2025, 480 en
janvier, 720 en mars-avril, 260 en septembre). Donc : l'année va dans le titre
SEO et le H1, **jamais dans le slug** ; chaque mois de décembre, l'article est
réellement mis à jour (pas seulement le chiffre) et passe à l'année suivante.
Le bloc A doit être en ligne avant le **5 décembre 2026** pour être indexé avant
le pic.

### Déjà publiés depuis le lancement du plan

`direction-artistique-interface-web` (E, 15/09), `design-developpement-web-ensemble`
(T, 18/09), `analyser-interface-web-sans-copier` (E, 22/09),
`brief-design-web-cadrer-experience` (M, 29/09), `bonne-interface-web` (E, pilier,
07/11, preuve : landing Café Loma), `audit-ux-ui-site-web` (E, 09/11,
preuve : auto-audit de hordeagence.com, 7 frictions ordonnées), `prix-site-internet` (A2, M, 18/11, preuve :
abonnements Wix, Framer, Webflow et Lovable relevés sur 24 mois), `creer-site-ia-builder-ou-agence` (A3, IA, 20/11,
preuve : même brief Loma généré par Lovable, Framer AI et Wix AI, audité), `lovable-avis` (A4, IA, 24/11,
preuve : l'app Loma Lovable auditée, sécurité testée de l'extérieur), `vibe-coding` (A5, IA, 25/11,
preuve : Rocket Mission, app vibe-codée en prod pour 42 Belgium), `outils-ia-prototyper-application` (A6, IA, 30/11,
preuve : même brief Loma dans Lovable, Bolt, v0 et Figma Make, audité).

### Bloc A — Fenêtre 2027 (à publier avant le 5 décembre 2026)

Huit créneaux d'ici là (mer. 18/11, ven. 20, lun. 23, mer. 25, ven. 27,
lun. 30, mer. 2/12, ven. 4/12) : sept créations et une mise à jour.

| # | Terr. | Entrée SEO, H1 et slugs | Demande FR / BE | Preuve principale et suite utile |
| --- | --- | --- | --- | --- |
| A1 | IA | **Publié le 16/11 (slugs `meilleure-ia-pour-coder` / `best-ai-for-coding`, H1 « Une IA pour coder se choisit sur son écosystème, pas sur son classement »).** **SEO :** Meilleure IA pour coder en 2027 : notre comparatif terrain<br>**H1 :** L'IA qui code le mieux n'est pas celle qui écrit le plus vite.<br>**Slugs :** `meilleure-ia-pour-coder` / `best-ai-for-coding` | meilleur ia pour coder 1 000 + meilleure ia pour coder 880 / ia pour coder 40 · KD 4 · claude code 90 500 / 14 800 · cursor 49 500 / 8 100 · cursor vs copilot 110 / 20 · US : claude code vs cursor 6 600 (en hausse) | Même brief (un composant + une page) réalisé avec Claude Code, Cursor, Copilot et un générateur ; grille : temps, UX, accessibilité (axe), sécurité, dette. **Seul** pour le test ; **équipe** pour notre usage réel au quotidien. Lien vers MVP. |
| A2 | M | **Publié le 18/11 (slugs `prix-site-internet` / `website-cost`).** **Mise à jour du 23/12** : relevé de huit agences belges, section e-commerce, coût annuel HTVA/TVAC, deux projets Horde ; SEO « Prix d’un site internet en Belgique en 2027 : vitrine, e-commerce ». **SEO :** Combien coûte un site internet en 2027 ? Les prix en Belgique<br>**H1 :** Le prix d'un site dépend de ce qu'il doit faire à votre place.<br>**Slugs :** `prix-site-internet` / `website-cost` | prix site internet 880 / prix d'un site internet 70 · devis site internet 480 · site vitrine prix 390 · tarif site internet 210 · site internet pas cher 480 | Fourchettes réelles de Horde par niveau, comparées au coût réel d'une version IA ou builder (abonnements, temps, reprise). Montants validés le 16/11 : `docs/tarifs-2026-11.md` (tous HTVA). Lien vers la future page Prix dès qu'elle existe. **Seul.** Lien vers Landing page, Refonte, Audit. |
| A3 | IA | **Publié le 20/11 (slugs `creer-site-ia-builder-ou-agence` / `website-ai-builder-or-agency`).** **SEO :** Créer son site en 2027 : IA, builder ou agence ?<br>**H1 :** L'IA livre un site en dix minutes. Le reste prend toujours du temps.<br>**Slugs :** `creer-site-ia-builder-ou-agence` / `website-ai-builder-or-agency` | créer un site avec l'ia ~500 (5 variantes) / ~50 · site internet ia 390 / 10 · site web ia 390 / 20 · wix ai 480 / 140 · framer ai 1 900 / 390 · wix ou wordpress 110 / 10 | Le même brief produit avec Wix AI, Framer AI et Lovable, puis audité avec la grille de `audit-ux-ui-site-web`. Page 1 actuelle : Wix, Figma, OpenAI, Squarespace et des listes (Bitrix24, ClickUp) : on gagne par le test réel. **Seul.** **Absorbe** l'ancien n° 11 « Template ou design sur mesure ». Lien vers Audit offert. |
| A4 | IA | **Publié le 24/11 (slugs `lovable-avis` / `lovable-review`, H1 final : « Lovable en 2027 : un bon prototype. Pas encore un site qui fait venir des clients. »).** **SEO :** Lovable avis 2027 : ce qu'il fait bien, ce qu'il faut reprendre avant la production<br>**H1 :** Lovable vous amène à 80 %. Les 20 % restants décident si l'app tient.<br>**Slugs :** `lovable-avis` / `lovable-review` | lovable 74 000 / — · lovable avis 170 · lovable prix 110 + tarif 110 + pricing 590 · lovable alternative 110 (CPC 20 $) · lovable seo 40 · US : lovable review 720, lovable seo 170 | Une app Lovable réelle, auditée : UX, sécurité Supabase (RLS), SEO, performance, export du code. Page 1 : Trustpilot, Reddit, petits blogs, lovableagency.fr. **Seul** (app créée pour l'article) ou **équipe** si un projet client peut servir. Lien vers MVP. |
| A5 | IA | **Publié le 25/11 (slugs `vibe-coding` / `vibe-coding-explained`, preuve Rocket Mission au lieu du petit projet prévu).** **SEO :** Vibe coding : c'est quoi, et où ça casse en production<br>**H1 :** Le vibe coding fait d'excellents brouillons.<br>**Slugs :** `vibe-coding` / `vibe-coding-explained` | vibe coding 18 100 / — (KD 31) · vibe coding c'est quoi ~2 300 cumulé (KD 0) · formation vibe coding 170 · vibe coding en français 140 | Journal d'un petit projet vibe-codé : ce qui a marché, les défauts relevés, ce qu'on a corrigé à la main. Page 1 : infos-it, Reddit, LinkedIn, Scribd. **Seul.** Lien vers A4 et MVP. |
| A6 | IA | **Publié le 30/11 (slugs `outils-ia-prototyper-application` / `ai-app-prototyping-tools`).** **SEO :** Lovable, Bolt, v0 ou Figma Make : quel outil pour prototyper une app en 2027 ?<br>**H1 :** Le bon générateur dépend de ce que vous devrez garder.<br>**Slugs :** `outils-ia-prototyper-application` / `ai-app-prototyping-tools` | figma make 4 400 / 720 · bolt ai 2 900 / 320 · v0 590 + 480 · ia pour créer une application 140 · créer une application avec l'ia 110 · bolt new avis 70 | La même app prototypée dans les quatre outils ; comparaison de l'export, de la réversibilité et de la reprise du code. **Seul.** Distinct de A1 (assistants pour développeurs) et de A4 (un seul outil en profondeur). Lien vers MVP. |
| A7 | E | **SEO :** Tendances UX et web design 2027 : ce que l'IA change dans les interfaces<br>**H1 :** Quand tout le monde génère, la différence revient au détail.<br>**Slugs :** `tendances-ux-web-design` / `ux-web-design-trends` | tendance web design 2025 a culminé à 320 (janv. 2025) ; 2026 seulement 50 : demande en baisse, pari de conviction | Interfaces générées comparées à des interfaces dessinées, annotées. **Seul.** Lien vers Refonte. |
| A-maj | M | **Mise à jour D** de `combien-coute-refonte-site-web` : **publiée le 16/11** (titre 2027, nouveaux prix HTVA, `modifiedDate` 2026-11-16) ; ajouter le lien vers A2 quand A2 sera publié. **`comment-creer-site-web-qui-se-demarque` mise à jour le 02/12** (titre 2027, preuve : le même brief Loma dans six générateurs face au site livré, `modifiedDate` 2026-12-02). PR séparée (`docs/publication-programmee-blog.md`). Même traitement pour `comment-creer-site-web-qui-se-demarque` (titre 2027 ; slug sans année depuis le 02/12, 301 depuis `comment-creer-site-web-qui-se-demarque-2026`). | Première source citée par ChatGPT (07/11) | **Équipe** pour les montants. |

### Bloc D — Demande mesurée en décembre (prioritaire, révision du 7 décembre 2026)

Relevé DataForSEO du 7/12 (`docs/editorial/donnees-2026-11.md`, section
« Relevé du 7 décembre 2026 ») : les requêtes « reprendre / mettre en
production / agence » autour des apps IA restent **non mesurables** en France
comme en Belgique. B1 et B2 ne servent donc qu'à la conversion et attendent la
page d'offre « Votre app IA → production ». Le bloc D passe avant B et C : le
cron prend le premier sujet non publié de D, dans l'ordre, puis reprend
l'alternance B, C.

| # | Terr. | Entrée SEO, H1 et slugs | Demande FR / BE | Preuve principale et suite utile |
| --- | --- | --- | --- | --- |
| D1 | IA | (remplace B3) **Publié le 07/12 (slugs `claude-code-avis` / `claude-code-review`, H1 « En 2027, Claude Code accélère le travail. Il ne remplace pas la compétence. », preuve : workflow de Nicolas + brief Loma dans Claude Code).** **SEO :** Claude Code : prix, avis et usage réel en 2027<br>**H1 :** à fixer avec Nicolas<br>**Slugs :** `claude-code-avis` / `claude-code-review` | claude code prix 720 / 70 · claude code tarif 590 / 30 · utiliser claude code 140 · claude code tuto 110 · claude code avis 90 · KD 0 à 8 | Workflow réel de Nicolas (tâches confiées, relecture, erreurs typiques), formules et prix vérifiés sur claude.com/pricing en Belgique. **Ni Cursor ni Grok** : non utilisés chez Horde et pas testés (décision du 7/12), aucune comparaison avec d'autres assistants. **Équipe.** Distinct de `meilleure-ia-pour-coder` (choix d'écosystème, pas de prix Claude Code). |
| D2 | IA | **Publié le 09/12 (slugs `gemini-pour-coder` / `gemini-for-coding`, H1 « En 2027, Gemini est un excellent modèle. L'offre autour l'est moins. », preuve : usage de Nicolas + brief Loma dans Antigravity, dépôt LomaGoogle).** **SEO :** Gemini pour coder en 2027 : prix, abonnements et outils en Belgique<br>**H1 :** à fixer avec Nicolas (piste : « Gemini est un excellent modèle. L'offre autour l'est moins. »)<br>**Slugs :** `gemini-pour-coder` / `gemini-for-coding` | google ai pro 6 600 / 1 000 · gemini abonnement 1 600 · gemini prix 590 (1 600 en janv.) · gemini pro prix 480 · google ai ultra 1 000 / 170 · gemini 4 18 100 / 2 900 (pic de sortie, KD 3) · antigravity 27 100 · gemini cli 5 400 · claude vs gemini 390 + gemini vs claude 320 (pic janv.-mars) | Verdict terrain de Nicolas (A1 : excellent modèle, enfermé chez Google, offre trop complexe) ; formules et prix Google AI vérifiés en Belgique (`one.google.com/intl/ALL_be/about/feeds/pricing_<date>.json`, `gemini.google/be/subscriptions/`, modèles par formule sur `aistudio.google.com/docs/google-ai-plans`). Gemini CLI et Antigravity : Nicolas travaille avec les deux (confirmé le 7/12) ; son verdict sur chacun est la preuve principale. **Équipe.** Ajouté le 7/12 à la demande de Nicolas (« Gemini a fort la cote »). À distinguer de `meilleure-ia-pour-coder` (choix d'écosystème) : ici prix et outils Google en détail ; lien croisé dans les deux sens. Hors cible : gemini vs chatgpt / gemini ou chatgpt (grand public). |
| D3 | E | **Publié le 11/12 (slug `design-system`, H1 « Un design system ne sert pas à faire joli. Il évite de tout redécider à chaque écran. », preuve : design system du Hub de 42 Belgium, nommé avec l'accord de Nicolas, dépôt npremz/42DS, catalogue capturé en local).** (remplace C1) **SEO :** Design system : à quoi ça sert, exemple réel<br>**Slugs :** `design-system` / `design-system` | design system 2 900 / 320 (KD 5 / 48) · ui kit 590 / 90 · design system figma 210 / 20 · shadcn 12 100 (piste d'angle) | Design system interne réalisé pour un client et utilisé sur une dizaine d'apps métier. **Client anonyme** (travail interne : ni nom, ni captures identifiables) ; on décrit la structure (fondations, tokens, composants, règles) et le gain, fort en tokens IA et en temps. **Équipe** : ordres de grandeur du gain à confirmer par Nicolas, sinon formulation qualitative. |
| D4 | IA | **Publié le 15/12 (slugs `bolt-avis` / `bolt-review`, H1 « En 2027, Bolt va vite. Ce qu'il livre ne tient pas encore tout seul. », preuve : dépôt npremz/loma-bolt relu dont `.bolt/memory.md` avec mot de passe admin en clair, app revérifiée le 15/12, prix Bolt relevés depuis la Belgique).** **SEO :** Bolt avis 2027 : ce qu'il livre vraiment<br>**Slugs :** `bolt-avis` / `bolt-review` | bolt avis 390 / 20 · KD 0 · en baisse (590 → 320 en un an) · bolt new alternative 10 | Audit de l'app Loma Bolt de A6 (admin fixé sur l'email d'un tiers, inscriptions ouvertes sans confirmation), sur le modèle de `lovable-avis`. **Seul** ; verdict de Nicolas déjà donné le 30/11 (« nul »). |

### Bloc B — Le cœur de l'offre : finir ce que l'IA a commencé (dès décembre)

Peu ou pas de volume mesuré en France : ces articles servent la conversion, la
crédibilité et les citations par les assistants IA. Ils reçoivent les liens des
articles du bloc A.

| # | Terr. | Entrée SEO, H1 et slugs | Demande FR / BE | Preuve principale et suite utile |
| --- | --- | --- | --- | --- |
| B1 | IA | **SEO :** UX d'une app générée par IA : les défauts qu'on retrouve à chaque fois<br>**H1 :** Une app générée ressemble à une app. Elle ne se comporte pas encore comme une.<br>**Slugs :** `ux-application-generee-ia` / `ai-generated-app-ux` | ia ux design 40 / 10 · conviction (cœur d'expertise) | Audit de trois apps générées (Lovable, Bolt, v0), défauts classés par sévérité, avant/après. **Seul.** Lien vers l'offre « App IA → production » quand elle existe, sinon MVP. |
| B2 | IA | **SEO :** Mettre en production une app Lovable ou Bolt : la checklist<br>**H1 :** Un prototype qui marche n'est pas un produit qu'on peut ouvrir au public.<br>**Slugs :** `mettre-en-production-app-ia` / `ship-ai-built-app-to-production` | FR — · US : lovable supabase 140, vibe coding security 90 (CPC 26 $), vibe coding agency 30 (CPC 93 $) : petits volumes, acheteurs chers | Checklist appliquée à l'app de A4 : authentification, RLS, secrets, erreurs, accessibilité, SEO, monitoring. **Seul.** |
| B3 | IA | **→ D1 (7/12).** **SEO :** Claude Code avis : comment un studio web l'utilise en production<br>**H1 :** L'assistant écrit le code. L'équipe garde les décisions.<br>**Slugs :** `claude-code-avis` / `claude-code-review` | claude code 90 500 / 14 800 · claude code avis 90 | Notre workflow réel : tâches confiées, revues, erreurs typiques, temps gagné mesuré. **Équipe.** |
| B4 | T | (ancien n° 14) **SEO :** Code généré par IA : sécurité, qualité et maintenance<br>**H1 :** Le code arrive plus vite. La responsabilité, non.<br>**Slugs :** `code-genere-ia-qualite-maintenance` / `ai-generated-code-quality-maintenance` | ia développement web 50 / — · vibe coding sécurité — | Même composant avant et après revue humaine, audité. **Seul.** Lien vers MVP. |
| B5 | IA | (ancien n° 16) **SEO :** Prototypage UX avec l'IA : méthode et limites<br>**H1 :** L'IA raccourcit le chemin vers le test. Elle ne remplace pas le test.<br>**Slugs :** `prototypage-ux-avec-ia` / `ai-assisted-ux-prototyping` | prototype ia 10 · conviction | Journal réel de l'hypothèse aux variantes, puis à la sélection humaine. **Équipe.** Lien vers MVP. |

### Bloc C — Positionnements déjà mesurés (en alternance avec B)

Après le bloc A, les runs alternent B et C (B, C, B, C…). L'ordre de C suit la
demande France du 7 novembre.

| # | Terr. | Sujet (titres et slugs : voir `git show 9be6d7e:docs/plan-mots-cles-seo-fev-2026.md`, ancien numéro) | Demande FR / BE | Preuve |
| --- | --- | --- | --- | --- |
| C1 | E | **→ D3 (7/12).** Design system pour un site web (ancien n° 5) — angle : le design system qui rend un code généré cohérent | design system 2 400 / 210 | Mini-système Horde. **Seul.** |
| C2 | E | **Publié le 17/12 (slugs `accessibilite-design-web` / `accessibility-in-web-design`, H1 « L’accessibilité n’est pas une couche ajoutée avant la mise en ligne. », preuve : 4 apps Loma revérifiées au clavier/zoom le 17/12, figure avant/après, EAA belge via lignes directrices SPF Économie).** Accessibilité et design web (ancien n° 3) | wcag 1 900 / 590 · rgaa 8 100 (FR, page 1 = gouvernement et spécialistes certifiés) | Composants avant/après au clavier. **Seul.** |
| C3 | T | Animation web : UX et performance (ancien n° 2, proposé le 16/11) — **Publié le 21/12 (slugs `animation-web-ux-performance` / `web-animation-ux-performance`)** | animation site web 1 600 / — · animation web 320 / 70 | Trois versions manipulables. **Seul.** |
| C4 | M | Choisir un CMS pour rester autonome (ancien n° 8) | cms headless 880 / 170 | Scénarios d'édition. **Seul.** |
| C5 | T | Mesurer l'UX en respectant la vie privée (ancien n° 6) | plausible analytics 480 / 110 | Notre Plausible. **Seul** (objectif Contact d'abord). |
| C6 | E | UI et UX : quelle différence (ancien n° 7) | ui vs ux 390 / 70 | **Seul.** |
| C7 | M | Maintenance évolutive (ancien n° 4) | maintenance site web 390 / 20 | **Seul** / **équipe.** |
| C8 | E | Tester un site avec des utilisateurs (ancien n° 9) | test utilisateur 260 / — | **Équipe.** |
| C9 | T | Site WebGL ou 3D (ancien n° 10) | 3d website 320 / 140 | **Seul.** |
| C10+ | E/M | Sujets de conviction, dans l'ordre : formulaire (12), association (13), navigation mobile (15), typographie (17), propriété du site (18), page produit e-commerce (19), mesure après refonte (20) | faibles | Voir l'ancienne liste. |

**Hors cron (pages, pas articles) :** créer une page d'offre « Votre app IA →
production » (audit UX et sécurité à prix fixe), cible des liens des blocs A et
B ; les pages France « application web sur mesure » et « agence UX/UI »
restent dans `docs/plan-seo-francophone-2026-11.md`.

### Mises à jour en réserve

Une mise à jour est proposée environ un run sur six, quand Search Console
montre une page proche du top 5 ou une demande non couverte. Ordre indicatif :

| # | Article | Changement prévu | Signal / preuve |
| --- | --- | --- | --- |
| A | `brief-design-web-cadrer-experience` | Répondre à la question sur la génération d'une première version d'interface à partir d'un brief | Requête en position 5,7 (+4 → 18 impressions, oct.–nov.). **Seul.** |
| B | `c-est-quoi-un-site-vraiment-rapide` | Ajouter la performance perçue : séquence de chargement annotée, états d'attente, terrain/laboratoire | vitesse site web 170 / — ; absorbe l'ancien sujet T. **Seul.** |
| C | `pourquoi-avoir-un-site-web-reseaux-sociaux` | Exercice de portabilité : contenus, audience, formulaires, données, accès | La version EN cumule 343 impressions en position 27 : retravailler aussi le titre EN. **Seul.** |
| D | `combien-coute-refonte-site-web` | Niveaux d'ambition d'interface et limites des fourchettes ; vérifier que les montants restent justes | Première source citée par ChatGPT : garder la page exacte et à jour. **Équipe** pour valider les montants. |
| E | `ce-que-votre-site-vous-coute-vraiment` | Dette d'interface, contournements, support, temps interne | **Seul.** |
| F | `ia-associations-projets-interet-general` | Canevas utilité, risque, données, supervision, réversibilité | **Seul** ; exemple réel seulement s'il existe. |
| G | `webapp-evenementielle-ia` | Écrans, décisions, limites et résultats vérifiables du projet | **Équipe.** |
| H | `direction-artistique-interface-web` | Application complète à un projet Horde documenté | **Équipe.** |
| I | `design-developpement-web-ensemble` | Composant final en production, écarts avec la maquette, journal des arbitrages | **Équipe.** |
| J | `bonne-interface-web` | Auto-audit interactif et questions observées depuis la publication | Pas avant février 2027. |
| K | `vibe-coding` | Couvrir « vibe coder » (le verbe et le profil) : H2 dédié, titre SEO et excerpt | vibe coder 18 100 / — · KD 0 (relevé du 7/12). Validé par Nicolas le 7/12. **Seul.** |
| L | `meilleure-ia-pour-coder` | Ajouter « Gemini 4 » et « Claude vs Gemini » dans le titre SEO, un H2 et l'excerpt ; lien vers D2 | gemini 4 18 100 (KD 3), claude vs gemini 390 + gemini vs claude 320 (pic janv.-mars). À faire après la publication de D2. **Seul.** |

## 6. Règles anti-cannibalisation

- `bonne-interface-web` définit les critères généraux ;
  `audit-ux-ui-site-web` explique une méthode de diagnostic pondérée.
- `direction-artistique-interface-web` traite de l'expression de la marque ;
  `bonne-interface-web` évalue plus largement la qualité d'usage.
- `analyser-interface-web-sans-copier` apprend à lire des références externes ;
  `audit-ux-ui-site-web` diagnostique son propre parcours avec une grille.
- `brief-design-web-cadrer-experience` définit le problème avant les écrans ;
  `template-ou-design-sur-mesure` choisit ensuite un mode de production.
- `design-developpement-web-ensemble` suit la continuité d'une décision ;
  `design-system-site-web` traite le système qui la maintient à l'échelle.
- `difference-ui-ux-site-web` explique les disciplines ;
  `ia-interfaces-experiences-utilisateur` traite de la limite de la génération.
- `c-est-quoi-un-site-vraiment-rapide` reste le pilier Core Web Vitals et
  accueille la performance perçue (états, séquence, sensation d'attente) en
  mise à jour plutôt qu'en article séparé.
- `animation-web-ux-performance` décide quand et comment animer, y compris les
  micro-interactions et le contrôle utilisateur (`prefers-reduced-motion`).
- `comment-creer-site-web-qui-se-demarque` traite de différenciation ;
  `template-ou-design-sur-mesure` traite d'un choix de production.
- `combien-coute-refonte-site-web` reste la page de référence sur les budgets ;
  les autres articles ne publient pas de fourchettes non sourcées.
- Les intentions locales transactionnelles restent sur les pages services. Le
  blog ne multiplie pas les variantes « agence UX/UI Bruxelles ».

- `meilleure-ia-pour-coder` (A1) compare des assistants de code pour équipes
  qui développent ; `outils-ia-prototyper-application` (A6) compare des
  générateurs d'app pour non-développeurs ; `lovable-avis` (A4) teste un seul
  outil en profondeur ; `claude-code-avis` (B3) décrit notre usage réel.
- `prix-site-internet` (A2) couvre la création ; `combien-coute-refonte-site-web`
  reste la référence pour la refonte. Les deux se citent.
- `creer-site-ia-builder-ou-agence` (A3) remplace le sujet « template ou design
  sur mesure ». `comment-creer-site-web-qui-se-demarque` garde la
  différenciation.
- `ux-application-generee-ia` (B1) traite des défauts UX d'une app générée ;
  `ia-interfaces-experiences-utilisateur` reste la réflexion générale sur l'IA
  et l'interface ; `mettre-en-production-app-ia` (B2) est la checklist technique.

Avant chaque brief, comparer titre, requête principale, H2 et résultat attendu
avec tous les contenus publiés ou programmés.

## 7. Production en batch et validation

### Créations futures

1. Valider les 28 briefs, leur thèse, leur actif de preuve et leurs sources.
2. Produire par territoire pour construire le maillage en même temps que les
   articles.
3. Rédiger la version française, puis adapter l'anglais comme une version
   autonome.
4. Générer les couvertures sans texte et préparer les démonstrations visuelles.
5. Contrôler faits, voix, SEO, accessibilité, liens et rendu mobile/desktop.
6. Intégrer les articles avec `draft: false` et une `publishedDate` future sur la
   branche de batch visible en staging.
7. Après approbation globale, fusionner les créations vers `master`.

Le staging affiche les dates futures avec un badge et reste en `noindex`. La
production les exclut jusqu'au jour prévu. Le rebuild quotidien les publie sans
nouveau commit.

### Mises à jour d'articles déjà publics

Une `modifiedDate` future ne masque pas un nouveau texte sur un article déjà
public. Chaque mise à jour doit donc rester dans une PR dédiée jusqu'à sa date :

1. prévisualiser les 14 versions dans la branche d'intégration du batch ;
2. après validation, reporter chaque changement dans une PR autonome ;
3. programmer la fusion de la PR au jour prévu ;
4. laisser le déploiement puis le rebuild quotidien prendre le relais ;
5. conserver dans la PR une note précise de ce qui a changé.

Cette séparation permet une validation globale sans publier les mises à jour en
avance. Le guide technique est dans `docs/publication-programmee-blog.md`.

## 8. Contrat de qualité

Chaque paire FR/EN et chaque mise à jour doit :

- suivre `BRAND.md`, `VOICE.md` et la stratégie éditoriale ;
- annoncer la réponse ou la thèse dans les 120 premiers mots ;
- inclure un actif de preuve prévu dans ce calendrier ;
- utiliser des sources primaires près des affirmations importantes ;
- ne fabriquer aucune statistique, expérience client, citation ou fourchette ;
- expliquer les limites et les contextes où le conseil change ;
- contenir de 3 à 10 liens internes utiles selon la longueur ;
- recevoir au moins un lien depuis un article pertinent dans chaque langue ;
- proposer une seule CTA contextuelle ;
- avoir une couverture sans texte, recadrable au centre ;
- viser 90/100 au contrôle éditorial et n'avoir aucun défaut bloquant ;
- passer la validation du contenu, `npm run check`, le build production et
  `npm run check:seo`.

`modifiedDate` ne change qu'après une modification substantielle effectivement
publiée.

## 9. Distribution sans seconde usine à contenu

Chaque création fournit :

- un post LinkedIn le jour de publication : une thèse, une preuve visuelle et le
  lien ;
- un carrousel ou une courte vidéo uniquement lorsque l'actif de preuve se lit
  mieux en mouvement ;
- une entrée dans un récapitulatif email bimensuel ;
- un extrait réutilisable par l'auteur sur son profil personnel ;
- une relance à J+30 seulement si une question, une donnée ou un exemple nouveau
  apporte une vraie raison de revenir.

Les séries « Anatomie d'une interface », « Le détail qui change tout » et « Ce
qu'on a choisi d'enlever » fournissent un repère visuel récurrent sans imposer le
même format à chaque article.

## 10. Mesure et arbitrage

### Chaque mois

- Search Console : requêtes, pages, impressions, clics, position et CTR ;
- Plausible : entrées organiques et actions utiles ;
- liens internes et éventuelles pages orphelines ;
- partages, enregistrements et discussions sur les preuves visuelles ;
- questions et demandes commerciales qui reprennent une idée du blog.

### Règles de décision

- Impressions en hausse, CTR faible : tester le titre SEO et la description.
- Position moyenne et intention juste : renforcer preuve, réponse et maillage.
- Deux pages sur la même intention : consolider avant d'en créer une troisième.
- Aucun signal mais sujet central à la marque : garder comme contenu de
  conviction, puis améliorer la distribution plutôt que le dénaturer.
- Sujet performant mais éloigné de l'offre : ne pas en faire automatiquement un
  nouveau cluster.

Le bilan de mars décide du cycle suivant à partir des requêtes réelles. Sans
export Search Console, les mots-clés de ce plan restent des hypothèses
structurées, pas des prévisions de trafic.

## 11. Publication automatique

Configuration cible déjà documentée :

- staging : brouillons et dates futures visibles, site entier en `noindex` ;
- production : brouillons et dates futures absents des pages, catégories, RSS
  et sitemap ;
- Dokploy : déploiement automatique quotidien à `05:17`, fuseau
  `Europe/Brussels`, depuis `master` ;
- cache de l'étape Astro désactivé ou invalidé ;
- après déploiement : contrôle des deux RSS, du sitemap et des URLs attendues ;
- en cas d'échec : version précédente conservée et notification envoyée.

Le modèle programme un jour, pas une heure précise. Une date est considérée
publique au premier build de production exécuté après le début de cette journée
dans le fuseau éditorial.
