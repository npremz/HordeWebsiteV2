# Retours sur les articles du blog

Journal des retours de Nicolas sur les propositions et les articles. À relire avant chaque nouvelle proposition.

## 2026-11-07 — « Comment reconnaître une bonne interface web ? » (pilier Expérience)

- Sujet accepté.
- Preuve : le Café Belga ne sert plus d’exemple, parce qu’il va bientôt disparaître de la page d’accueil. Il est remplacé par la landing de Café Loma, en cours de développement (loma.dev.nicolas-premont.be). On l’analyse dans l’article même, sans créer de fiche projet pour l’instant.
- Pas d’étude DataForSEO pour ce sujet.
- Le lien vers la page projet Café Belga a été retiré des liens internes prévus.
- Relecture : ne pas citer les défauts propres à une version de développement (fonctions pas encore branchées, mélange FR/EN, données provisoires). Les autres observations sont validées.
- Validé pour publication le 7 novembre 2026.

## 2026-11-09 — « Audit UX/UI d’un site web : méthode et grille de priorité » (Expérience)

- Proposition hebdomadaire acceptée telle quelle (« ok »), y compris la preuve sur hordeagence.com avec nos propres défauts.
- Pas d’étude DataForSEO pour ce sujet.
- Validé pour publication le 9 novembre 2026, sans modification : montrer nos propres défauts est assumé (« ça montre qu’on itère »).
- Suite proposée : corriger sur le site les frictions 1, 2, 4 et 6 (focus du formulaire, nom unique de l’audit, contraste du lien de langue, « Close » en français), dans une PR séparée.

## 2026-11-16 — Changement de stratégie et de rythme

- Proposition du 16/11 (« Animation web : UX et performance ») mise de côté : elle passe en bloc C (C3).
- Retour : la stratégie actuelle ne touche que des curieux. La cible, ce sont des gens au profil proche du nôtre, qui achètent du temps. Expertise à mettre en avant : utiliser et optimiser l'IA à son plein potentiel, l'UX des apps créées par IA.
- Préparer dès maintenant les requêtes « 2027 » pour être en place quand elles arriveront (dont « combien coûte un site web en 2027 »), sans abandonner les positionnements déjà mesurés.
- Rythme : trois articles par semaine, lundi, mercredi et vendredi, même horaire (10 h 30).

## 2026-11-16 — Tarifs publics

- Prix validés et consignés dans `docs/tarifs-2026-11.md`. Toujours HTVA.
- Ton : le site reste au « vous » ; le « tu » est réservé aux réseaux sociaux.
- Les pages services affichent « à partir de » + un plafond habituel ; la refonte varie selon vitrine, e-commerce ou SaaS.
- L'article sur le prix d'une refonte est actualisé avec une date de mise à jour.
- Une page « Prix » est en discussion avec le designer : ne pas la construire avant son retour.
- Ne jamais avancer sur des choix par défaut quand une question reste sans réponse : attendre la réponse.

## 2026-11-16 — Publication des prix (pages services + article refonte)

- Plafonds formulés « selon le périmètre, peut monter jusqu'à » : ne jamais écrire « généralement jusqu'à », le bas de la fourchette est le cas le plus fréquent.
- Accroches gardées, avec les mots qui ont des impressions dans Search Console : « MVP » et « investisseurs », « landing page », « Shopify ».
- Refonte e-commerce dès 999 € (jusqu'à 3 999 €) et refonte SaaS au prix d'un MVP (3 999 € à 8 000 €) : validés.
- Mise à jour de l'article refonte poussée directement sur master à la demande de Nicolas (pas de PR programmée).

## 2026-11-16 — « Meilleure IA pour coder en 2027 » (A1, territoire IA)

- Sujet accepté, rédigé ici plutôt que via le cron (le run du 16/11 avait proposé l'ancien sujet « animation »).
- Pas de banc d'essai chronométré : la preuve est le test terrain de Nicolas (Gemini, Claude Code, DeepSeek, Codex). Ne pas inventer de chiffres de vitesse.
- Angle corrigé par Nicolas : la vitesse est un argument majeur (pas l'inverse). Ce qui compte : l'écosystème, le harnais et le rapport qualité/vitesse.
- Positions de Nicolas : Claude Code = écosystème le plus complet, clé en main, « +/- safe » en entreprise ; Codex (OpenAI) pas pratique car lent dans l'état actuel ; DeepSeek excellent pour tests et itérations rapides, mais attention RGPD (données en Chine) ; le choix d'un modèle rapide est situationnel.
- À dire clairement : le code est « good enough » avec les modèles frontier, mais l'IA n'est pas au niveau d'un pro en UX : beaucoup de bruit sans but sur les pages, ça fait illusion pour un novice.
- Miniature : utiliser les logos des IA comparées.
- Article à mettre à jour à chaque grosse sortie (veille automatique hebdomadaire, voir cron « Veille IA — article meilleure IA pour coder »).
- 16/11, retours : citation attribuée à Alexandre Potakowski (co-fondateur, designer UX), rendue comme vraie citation (le parseur maison ne gérait pas `>` ; ajout de `figure.article-quote` + légende mono). Gemini : offre trop complexe, modèles frontière liés à AI Studio, Carbon réservé à AI Ultra (99,99 €/219,99 € en BE, vérifié le 16/11) ou à l'API, Argon dès AI Pro 21,99 € ; Antigravity = harnais le moins convaincant testé ; modèles 4 accessibles ≈ niveau Sonnet. Formulé comme avis Horde, chiffres sourcés.

## 2026-11-18 — « Combien coûte un site internet en 2027 ? Les prix en Belgique » (A2, M)

- Proposition du mercredi acceptée (« ok c’est bon, go répartir ») : l’article répond à « combien et pourquoi » et renvoie à la page Prix pour la grille ; il ne cite que les prix « à partir de », jamais les plafonds.
- Pas de fourchette « marché » pour les freelances (aucune donnée sourcée) : dit explicitement dans l’article.
- Abonnements comparés sur 24 mois en facturation annuelle, prix normaux (pas la remise Wix de première période), hors taxes.
- Validé pour publication le 18 novembre 2026 sans modification (« parfait »), y compris les deux textes européens de la section 2027 et le calcul au prix Wix normal.
- À faire : ajouter le lien vers A2 dans `combien-coute-refonte-site-web` (article publié, modification séparée).

## 2026-11-20 — « Créer son site en 2027 : IA, builder ou agence ? » (A3, IA)

- Proposition du vendredi acceptée. Nicolas a fourni lui-même les trois générations (Lovable, Framer, Wix) et le prompt, et demandé la comparaison avec notre landing Loma en développement.
- Thèse de Nicolas : le prompt vient de notre travail en amont, les outils avaient toutes les clés ; Lovable correct, Framer et Wix médiocres. Mesures cohérentes, avec une nuance écrite : Framer est fidèle visuellement sur ordinateur, médiocre par le contenu (aucun prix, adresse ni horaire, carte vide, pas de H1, photo sur le titre en mobile).
- Constat ajouté : Lovable invente adresse, horaires, prix, équipe et provenance des verres.
- Notre version Loma : présentée comme en développement, sans défaut cité (règle du 7/11).
- Les blocs de code `prompt` passent à la ligne (CSS `.language-prompt`), pour citer des prompts sans défilement horizontal.
- Validé pour publication le 20 novembre 2026 (« tout est nickel »), formulation Framer « fidèle en surface, vide en dessous » gardée.
- Les trois sites générés sont cités en sources : un contrôle quotidien (cron Hermes « Veille liens — sites générés A3 ») prévient Nicolas s'ils ne répondent plus.

## 2026-11-23 — mise à jour best-ai-for-coding (GPT-6.2, Gemini 4 Neon)
- Retour Nicolas après la veille 968df6c2b49a : Neon très fort, harnais Antigravity/agy toujours faible, attente de l’ouverture des abonnements Google aux harnais libres (ex. Hermes). GPT-6.2 décevant à l’usage dans l’abonnement, non utilisé.
- Poussé directement sur master à la demande de Nicolas (« go prod »), sans PR programmée.
- Vérifié : Neon inclus dans Google AI Pro ; Artificial Analysis Index Fable 5.2 = 65, GPT-6.2 Astra = 62, Neon = 61 (23/11). Citation signée Nicolas (« lourd » rendu par « vraiment fort »).

## 2026-11-24 — « Lovable avis 2027 » (A4, IA)

- Proposition du lundi acceptée. Nicolas a repris le projet Lovable de A3 (pas de remix) et l’a transformé en app avec le prompt fourni ; l’URL citée en A3 affiche donc désormais l’app.
- Audit sécurité délégué (« j’ai pas le temps d’audit la secu ») : propre, aucune fuite ; écrit comme tel, avec le contexte CVE-2025-48757. Le H1 « 80 % » est abandonné (non mesurable).
- Verdict de Nicolas cité et signé : code qui fonctionne, aucune stratégie (UX reprise d’une DA existante, SEO sans mot-clé, aucune vraie info), bon prototype ; Lovable oui pour un premier jet ou un site pas cher, pas pour scaler ; l’IA donne la même stratégie au concurrent.
- Nouveau constat : numéro de téléphone inventé, aussi dans le JSON-LD BarOrPub ; aucune notification de réservation.
- Nicolas a demandé le logo Lovable sur la couverture, puis une couverture qui tienne en carré (vignettes).
- Validé pour publication le 24 novembre 2026 (« parfait go prod ») ; numéro inventé laissé en clair, faute de demande de masquage.

## 2026-11-25 — « Vibe coding en 2027 » (A5, IA)

- Nicolas a remplacé le petit projet prévu par une vraie app vibe-codée sans ouvrir l'éditeur : Rocket Mission (rocket.42belgium.be, 42 Belgium nommable, dépôt privé), workshop du 20/10, 2 × 20 personnes, tous les cas particuliers prévus survenus au moins une fois.
- Angle imposé : l'IA est good enough pour le code (surtout le front) ; entre les mains d'un expert, UX de pointe grâce à l'itération rapide ; un non-formé croit son interface suffisante ; le test utilisateur est essentiel ; « une UX impeccable ne se remarque pas, c'est l'inverse qui fait tache ».
- Citation signée Nicolas (dev) : il n'écrit plus de code, il relit, contrôle, maintient et déploie ; le reste c'est du chipotage.
- Son avis sur les modèles (régression de GPT-6.1, Opus 5.5 meilleur) gardé hors article : seuls les outils réellement utilisés sont cités, d'après les commits.
- Validé pour publication le 25 novembre 2026 (« go prod »), sans réponse aux trois questions : date du test laissée à « en septembre », outils d'après les commits.
- rocket.42belgium.be ajouté à la veille des liens (cron 7be8b1192435).

## 2026-11-30 — « Lovable, Bolt, v0 ou Figma Make » (A6, IA)

- Nicolas a lancé le prompt dans Bolt, v0 et Figma Make et donné ses verdicts (Bolt nul, v0 vraiment bien, Figma Make pas terrible, code inaccessible). A7 (tendances UX) écarté : il s'en charge quand la landing Loma sera en ligne.
- Citation signée Nicolas ; « nul à chier » adouci en « très faible » / « nul ».
- Constat majeur : Bolt fixe l'admin sur patrick@loma.club (domaine réel d'un tiers) avec inscriptions ouvertes et sans confirmation d'email. Aucun compte créé pendant le test ; signalé à Nicolas avant publication.
- v0 : compte admin pas encore créé au moment du test ; adresse réelle (chaussée d'Ixelles 48) dans le JSON-LD ; 13,3 Mo sur mobile.
- Nicolas a « fixé » Bolt en remplaçant l'email admin par le sien (migration change_admin_email) ; inscriptions toujours ouvertes sans confirmation au moment du push. Phrase ajoutée à l'article (adresse remplacée, correction de fond = fermer les inscriptions).
- Validé pour publication le 30 novembre 2026 (« tu peux push »), citation adoucie acceptée. Bolt, v0 et Figma Make ajoutés à la veille des liens.

## 2026-12-02 — mise à jour « Comment créer un site web qui se démarque en 2027 » (A-maj)

- Proposition du mercredi acceptée après reconnexion de la Search Console (« fait tes checks puis redis moi tout », puis « tu peux y aller »).
- Signal faible assumé : 20 impressions FR / 47 EN sur 16 mois, aucune requête visible ; pari sur les requêtes « … 2027 » (déjà visibles sur best-ai-for-coding fin novembre).
- Preuve : la landing Loma est en ligne (loma.hordeagence.com), la règle du 7/11 ne bloque plus ; planche du site livré face aux six générations (Lovable, Framer, Wix, Bolt, v0, Figma Make). Aucun défaut de notre version cité.
- Phrase de Nicolas sur Loma reprise en narration Horde (« direction artistique forte… côté premium des cocktails… ambiance funk des concerts »), sans citation signée.
- Nuance écrite : la ressemblance des six vient aussi du brief (DA détaillée) ; ce qui distingue le site livré n'était pas dans le brief (vraie photo, concert, signature, infos réelles). Constat terrain, pas une mesure du Web (Web Almanac 2025 conservé).
- Slug `…-2026` conservé ; WebAIM février 2026 gardé avec sa date.
- Validé le 2 décembre 2026 (« tu peux push ») : poussé directement sur master, sans PR programmée (mécanisme non actif). Date dépassée du concert sur loma.hordeagence.com signalée à Nicolas, hors article.

## 2026-12-02 — slugs sans année pour « se démarque »

- Question de Nicolas (« on garde 2026 dans le slug ? ») : non. Nouveaux slugs `comment-creer-site-web-qui-se-demarque` / `how-to-make-your-website-stand-out`, redirections 301 depuis les anciennes URL (`astro.config.mjs`), liens internes, llms.txt et style-check mis à jour. Coût jugé négligeable : 20 impressions FR en 16 mois, EN non indexé.
- Au passage : les liens vers l'audit offert pointaient vers l'ancienne URL (`audit-seo-technique-bruxelles`, redirigée) ; remplacés par `audit-ux-ui-bruxelles` / `ux-ui-audit-brussels`.
- Poussé directement sur master (« oui puis push »).

## 2026-12-07 — révision du plan après le relevé de demande

- Proposition B1 (UX d'une app générée par IA) du 4/12 restée sans réponse. Question de Nicolas : y a-t-il du trafic FR sur la reprise d'une app IA / vibe-codée ? Réponse : non (Search Console et relevé DataForSEO du 7/12, accepté par Nicolas).
- Nouvel ordre validé : D1 Claude Code (prix, avis, usage réel), D2 Bolt avis (« pk pas »), D3 design system, puis mise à jour K de `vibe-coding` pour « vibe coder » (« oui »).
- Claude Code : ne pas parler de Cursor, Nicolas ne l'utilise pas ; Claude Code se suffit à lui-même. Mention de Grok à clarifier avec lui.
- Design system : Nicolas a une grosse preuve client, un design system utilisé sur une dizaine d'apps métier ; reste à savoir ce qui est citable.
- Grok : Nicolas ne l'a pas et ne le testera pas ; hors article, comme Cursor.
- Design system : client non nommable (travail interne). On peut décrire la structure ; gain important en tokens et en temps (« gros gain de tokens et de temps »), à chiffrer seulement si Nicolas donne des ordres de grandeur.
- Après les tendances mensuelles (Claude Code pique de janvier à avril, design system stable, Bolt en baisse), ordre revu et validé (« oui ») : D1 Claude Code, D2 design system, D3 Bolt avis.
- Gemini : relevé de demande accepté puis article voulu par Nicolas (« Gemini a fort la cote en ce moment »). Ajouté en D2, avant le design system (D3) et Bolt (D4), parce que la demande prix/abonnement culmine de décembre à février et que « gemini 4 » est au pic de sortie. Mise à jour L de `meilleure-ia-pour-coder` (Gemini 4, Claude vs Gemini) après sa publication. Gemini vs ChatGPT écarté (grand public).
- Gemini CLI et Antigravity : Nicolas travaille avec les deux (« oui je travaille avec ») ; pas de mention « non testé », son verdict sur chacun est à recueillir à la rédaction.

## 2026-12-07 — D1 Claude Code (`claude-code-avis` / `claude-code-review`)

- Proposition du lundi acceptée implicitement : Nicolas a répondu aux six questions (Pro, limites 5 h rarement, hebdo jamais ; implémentation front depuis une capture Figma « pratiquement pixel perfect » ; relit toutes les PR, teste sur tous les appareils, audits sur données réelles ; défaut principal = « slop », trop d'éléments et surexplication, « less is more » ; Opus 5.5 en medium, xhigh pour la correspondance de maquette ; verdict signé).
- Preuve supplémentaire fournie : dépôt privé `npremz/LomaClaude`, le brief Loma (+ dossier de photos) dans Claude Code, une génération le 3/12. Verdict de Nicolas : « okish », design générique, réplicable par un concurrent avec 20 € et un prompt. Mesures confirmées (Fraunces comme Lovable, fond et arrondis hors brief, 5 pages au lieu d'une, 594 mots vs 312 sur l'accueil) et nuances écrites : technique propre (≈550 Ko, 4 erreurs axe), adresse laissée « à compléter » au lieu d'être inventée, mais horaires et concerts fictifs affichés comme réels.
- Prix vérifiés le 7/12 sur claude.com/fr/pricing (fr-BE, TVAC 21 %) ; « 20 euros » de Nicolas = 21,78 € TVAC / 18 € HTVA en mensuel, gardé tel quel dans sa citation.
- Commits cosignés Claude (Rocket Mission 6/39) non utilisés : le dépôt montre surtout Codex pour Rocket Mission.
- Lien retour ajouté depuis `meilleure-ia-pour-coder` (FR/EN, une phrase ; modifiedDate inchangée).
- Validé le 2026-12-07 (« good. go prod ») : H1 et figures acceptés, poussé directement sur master.

## 2026-12-09 — D2 Gemini pour coder (`gemini-pour-coder` / `gemini-for-coding`)

- Proposition du mercredi acceptée implicitement : Nicolas a répondu aux questions. Usage : Gemini dans agy (CLI d'Antigravity), mêmes tâches que Claude « selon l'humeur », va plus loin avec moins de garde-fous ; Pro, limites atteintes après 1 h à 1 h 30 ; Neon en high pour l'optimisation extrême et les nouvelles idées de design (« regard neuf ») ; abonnement seul, pas de clé API. Antigravity : « harnais vraiment louche, le moins abouti du big 3 » ; reproche principal = l'acharnement de Google contre l'usage de l'abonnement dans les harnais tiers ; « ils viennent d'ouvrir Ultra ».
- Vérifié : Gemini CLI ne sert plus Pro/Ultra depuis le 18/06/2026 ; conditions Antigravity réécrites début décembre (agy tel quel autorisé comme outil/sous-agent ou via ACP, jetons OAuth interdits ailleurs) ; pilote Ultra (OpenClaw 2026.12.1, accès limité aux testeurs, OpenCode derrière un drapeau), Pro exclu. Écrit comme « Ultra commence à s'ouvrir ».
- Correction factuelle par rapport à `meilleure-ia-pour-coder` : dans Antigravity, Pro inclut Gemini 4 Carbon (et Claude Opus/Sonnet 5.5) ; Carbon n'est réservé à Ultra que dans l'app Gemini et AI Studio. À corriger dans la mise à jour L.
- Hors article : la remarque de Nicolas sur un « scandale » de sabotage de projets ML par Claude (contesté, démenti par Anthropic, non vérifiable proprement) ; le vocabulaire « autisme » reformulé en « va plus loin, avec moins de garde-fous ».
- Preuve : dépôt privé `npremz/LomaGoogle` (commit du 05/12), brief Loma + photos dans Antigravity. Verdict de Nicolas : même critique que Claude, bugs mobile, DA générique, « ok pour une solution lowcost ». Mesures : 4 pages, 923 mots sur l'accueil (vs 312), ≈580 Ko, 26 éléments en erreur axe (vs 4 pour Claude Code), ni JSON-LD ni og ; Cormorant ; même photo de hero que la version Horde ; adresse inventée « Rue du Bailli 42 » (même rue que Lovable) signalée « indicatifs, à confirmer » à l'écran ; bug mobile mesuré : photo des fiches à 351 px sur 390.
- Citation signée reconstruite à partir de ses phrases (regard neuf, high, 1 h–1 h 30) : à valider.
- Validé le 9 décembre 2026 (« tu peux push »), citation reconstruite acceptée. Poussé directement sur master avec deux corrections demandées :
  - `meilleure-ia-pour-coder` (FR/EN, modifiedDate 09/12) : Carbon compris dans Pro dans Antigravity, réservé à Ultra seulement dans l'app Gemini et AI Studio (« tout de suite »).
  - `claude-code-avis` (modifiedDate 09/12) : prompt exact de LomaClaude/LomaGoogle indisponible (« je l'ai pas sous la main »), donc les comparaisons au brief (« absent du brief », « aucun arrondi », « typographie demandée », « page unique demandée ») sont retirées du texte et de la figure, remplacées par des constats ; sources D1/D2 : « dans la version utilisée par Nicolas ».

## 2026-12-11 — D3 Design system (`design-system`)

- Proposition du vendredi acceptée implicitement : Nicolas a donné le dépôt `npremz/42DS` puis répondu aux questions.
- Client nommable (« c'est que du front, je contrôlerai avant de publier ») : 42 Belgium, Hub. Projet de Nicolas (pas d'Alexandre) : il signe. Pas de Figma, le code est la seule source.
- Stack réelle : package Django (balises de gabarit, htmx), ni React ni shadcn ni Tailwind ; l'angle shadcn du plan est abandonné.
- Chiffres du dépôt (v0.59.1, 79 commits depuis le 28/09) : 105 tokens de fondation, 38 balises, 45 icônes, 19 règles (16 must) dans le skill hub-front, guidance.py imposé par un test E2E.
- Gain dicté par Nicolas : 6 apps migrées ; « avant, la team explosait les quotas » ; migrer une app < moitié d'un quota 5 h Claude Pro ; coût d'un front divisé par 4 ; « tout en permettant la rigidité du design ». Citation signée reconstruite : à valider.
- Preuve : catalogue servi en local (Django runserver, tests.settings), captures avec ses données fictives (Camille Martin, logins génériques), schéma des quatre couches.
- Validé le 11 décembre 2026 (« c'est good tu peux push ») avec la section skill (création d'écran et migration) ajoutée à sa demande ; citation et présentation 42 Belgium acceptées.

## 2026-12-15 — D4 Bolt avis (`bolt-avis` / `bolt-review`)

- Proposition du lundi acceptée implicitement (réponses aux 3 questions). Inscriptions : « Non et je m'en fous » (toujours ouvertes, démo sans vraies données). Offre gratuite, génération sous la limite quotidienne. Verdict : « j'en ai testé des builders, et c'est le deuxième pire derrière Wix ».
- Nouveau constat en relisant le dépôt : `.bolt/memory.md` contient l'email et le mot de passe (8 caractères) du compte admin que Bolt dit avoir créé, en clair, depuis le premier commit. Masqué dans la figure, jamais publié. Adresse admin actuelle lisible dans le bundle JS (non publiée).
- Point à vérifier par Nicolas (Bolt Database → User management) : si le compte patrick@loma.club existe, la phrase de `outils-ia-prototyper-application` « la première personne qui crée un compte avec cette adresse devient administrateur » décrit mal le mécanisme (le risque réel était la réinitialisation par le propriétaire du domaine, ou le mot de passe du dépôt).
- Mesures du 15/12 : 106 Ko, 60 éléments axe (33 aria-prohibited-attr, 27 contrastes), HTML 1,7 Ko, pas de JSON-LD, og:image par défaut de Bolt, soft 200 sur toute URL, pas de CSP ni X-Frame-Options, robots.txt géré par Cloudflare.
- Prix Bolt (USD HT, TVA ajoutée par Link depuis le 01/11/2026) : Free 1M tokens/mois, 300K/jour ; Pro 25 $/mois ou 18 $/mois annuel (216 $/an) ; Teams 30 $ ou 27 $/siège. Claim de la base dans son propre Supabase = Pro/Teams.
- Citation signée reconstruite (verdict A6 + « deuxième pire derrière Wix ») : à valider.

### Notes de Nicolas pour la mise à jour L de `meilleure-ia-pour-coder` (15/12, à vérifier avant écriture)

- GPT 6.3 Astra : résultats marketing impressionnants, visuels 3D « presque choquants pour une IA » ; qualité de code moyenne : respecte mal une codebase existante, change les specs. Bon pour des one-shots, pas pour un usage quotidien en prod.
- Opus 5.5 reste le modèle le plus fiable et constant.
- Gemini 4 Neon : de plus en plus utilisé pour la réflexion pure et le brainstorming sur des problèmes complexes ; « pas fainéant », propositions très intéressantes, « un vent frais dans le monde des LLM ».
- DeepSeek : nouveau modèle annoncé, réputé très rapide et bon marché, présenté comme dominant l'open source ; non testé par Nicolas (à écrire « non testé » ou à laisser de côté).
- Validé le 15 décembre 2026 (« tu peux push »), citation acceptée. Question sur l'existence du compte patrick@loma.club restée sans réponse : phrase du comparatif inchangée.

## 2026-12-15 — Mise à jour L de `meilleure-ia-pour-coder` (Gemini 4, Claude vs Gemini, GPT-6.3)

- Demandée par Nicolas après le push de D4 (« et sinon l'update de l'autre article meilleur ia ? »), à partir de ses notes du 14/12.
- Vérifié : GPT-6.3 Astra sorti le 11/12 (annonce OpenAI ; la section sécurité reconnaît un modèle « plus enclin à aller au-delà de ce que l'utilisateur avait demandé », cité pour corroborer son constat « change les specs ») ; DeepSeek V4.1 Flash 1214 le 14/12 (MIT, même prix API). « A enterré tout l'open source » non repris (non testé, non vérifiable) : écrit « non testé ».
- Ajouts : H2 « Claude ou Gemini pour coder ? », H3 Codex réécrit, Opus 5.5 « le plus fiable et constant », Neon pour la réflexion et le brainstorming. Titre SEO et extrait avec « Gemini 4 » et GPT-6.3. Classement Artificial Analysis retiré (chiffres du 23/11 périmés).
- Citation signée sur GPT-6.3 Astra reconstruite à partir de ses phrases : à valider.
- Validé le 15 décembre 2026 (« oui c'est good »), citation Astra acceptée, phrase sur la lenteur de Codex gardée.

## 2026-12-17 — C2 Accessibilité (`accessibilite-design-web` / `accessibility-in-web-design`)

- Proposition du mercredi 16/12 acceptée le 17/12 (« On part là-dessus, mais repull, il y a eu une huge update design »). Master repris à `b4c971a` (merge refonte-2027) : gabarit d'article quasi inchangé (couleur noire #111212, trait des polices mono), covers du blog toujours au style ivoire/cobalt/lime.
- Preuve : les 4 apps Loma en ligne revérifiées le 17/12 (axe identique au 30/11 : v0 1, Lovable 10, Figma Make 10, Bolt 60) + passage manuel : focus absent sur le champ newsletter Lovable, focus corail 2,3:1 (1 px chez Bolt), carte v0 qui déborde à 320 px, titre Figma coupé, badges Lovable/Bolt dans le parcours. Figure avant/après avec corrections injectées dans le navigateur (apps non modifiées).
- Nuance EAA : la réservation sans paiement est exclue par le SPF Économie (lignes directrices du 07/10/2026), donc Loma n'est pas visé. Micro-entreprises : 28/06/2030. EN 301 549 v4.1.1 pas encore citée au JO à la date d'écriture (dates annoncées glissantes) : non datée dans l'article.
- Constats sur hordeagence.com (refonte), signalés à Nicolas, hors article : sur l'accueil, Entrée/Espace sur un onglet services renvoie le focus sur body (le Tab suivant reprend dans le panneau) ; axe label-content-name-mismatch sur le lien logo (aria-label « Horde Agence — Accueil ») ; bouton de fermeture du menu mobile nommé « Close » en FR.
- Validé le 17 décembre 2026 (« ouais, push l'article avec »), après le push des correctifs a11y de l'accueil et de l'orbite de L'agence (6058fc1). Les défauts du site signalés dans cette entrée sont corrigés, sauf le lien logo (voulu).

## 2026-12-18 — Mise à jour K vibe-coding (« vibe coder »)
- Validée par Nicolas sur le cron du 18/12. Nouveau rôle : un relecteur Mistral (mistral-5-flash) a le dernier mot sur le texte FR ; l'agent fait recherche, angle, faits et brouillon. Script : skill site-blog-pipeline, scripts/mistral_fr_editor.py ; briefs dans docs/editorial/2026-12/relecture-mistral/.
- Passe 2 limitée à deux contraintes SEO (H2 et titre « c'est quoi »).
- Comparatif HTML des changements Mistral envoyé ; Nicolas : « c'est pas mal du tout », puis « l'article est good tu peux push ». Le relecteur devient le profil Hermes `redacteur` (SOUL.md = source unique).

## 2026-12-21 — C3 Animation web (publié)
- Cron du 21/12 accepté. Réponses de Nicolas : il teste le site sur un PC sans carte graphique (« ça va revenir à la mode »), le site était inutilisable sans CG avant les correctifs, il reste quelques ralentissements, « une marge qu'on accepte de céder » ; « oui c'est good » pour citer les chiffres. Citation signée Nicolas (partie technique), validée avec « go prod ».
- Preuves : fps sans GPU et Lighthouse avant/après la passe perf (8c8f102 vs aa741f9), fondu au défilement des 4 apps Loma (seul Lovable cache du contenu), comptage des animations avec reduced-motion.
- FR retravaillé par le relecteur Mistral (profil redacteur), une passe, aucune réversion.

## 2026-12-22 — Mise à jour de `meilleure-ia-pour-coder` (Opus 5.6, Sonnet 5.6, Gemini Helium)

- Demandée par Nicolas. Verdict : 5.6 pour le travail générique, Neon de plus en plus pour le technique et le sensible ; confiance en baisse après les derniers choix d'Anthropic sur les garde-fous (UX donc peu d'impact, mais codebases plus surveillées qu'avec 5.5) ; Helium très agréable et peu cher, mais toujours dans agy ; Astra 6.3 en fait à sa tête, difficile à croire en prod.
- Vérifié : 5.6 sorti le 21/12, même prix ; garde-fous et limites d'entraînement (annonces Anthropic des 18 et 21/12) ; Opus 5.6 hors ZDR par défaut ; Helium sorti le 18/12, 1,50/7,50 $ ; pilote Ultra dans les harnais tiers jusqu'au 09/01/2027, Pro exclu.
- « Sensible » écrit « code où une erreur coûte cher » : les conditions d'Antigravity déconseillent les informations confidentielles sur un compte personnel.
- « Opus 5.5 le plus fiable et constant » retiré du texte et de la citation Astra. Citation signée sur 5.6 reconstruite.
- Relecteur Mistral : une passe ; intertitre 5.6, phrase Astra et précision sur agy repris par l'agent.
- Validé le 22 décembre 2026 (« push 2. oui »), citation acceptée. `claude-code-avis` mis à jour dans le même push (Opus 5.6, effort medium toujours par défaut).

## 2026-12-23 — Mise à jour `prix-site-internet` (publiée)
- Cron du 23/12 accepté (« je valide »). Projets donnés par Nicolas : Rocket Mission facturé 3 000 € (petits groupes, pas de grosse responsabilité, événement FTI festival) ; marque de mode (appel d'offres, non nommée, pas abouti faute de financement) devisée 5 000 €. Montants supposés HTVA, à confirmer.
- Ajouts : relevé du 23/12 de huit agences belges (prix publics), section e-commerce (Shopify, commissions Bancontact/cartes), coût annuel HTVA/TVAC (domaine .be, hébergement, maintenance), section projets Horde.
- Relecteur Mistral : une passe ; deux reprises par l'agent (« le bas de chaque fourchette est le cas le plus fréquent », raisons de Nicolas pour Rocket Mission).
- Fysu : e-commerce et landing dans le même devis, ce qui explique les 5 000 € (réponse de Nicolas). Montants HTVA confirmés, phrase « salle de mille personnes » validée. Poussé le 23/12.
