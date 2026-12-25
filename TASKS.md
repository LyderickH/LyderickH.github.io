# Revue UX / design anti-« IA »

Critère de fin : pages clés affichées sans erreur dans Chromium (desktop 1366 + mobile 390), sans débordement horizontal, sans les patterns listés ; poussé sur `claude/festive-rubin-01j92h`.

## Fait
- [x] Étiquettes monospace en capitales espacées → sans-serif en casse normale (`.label`, méta du hero, footer, liens retour, légendes, styles en ligne de cv, explorateur, mémoire, projet9, projet10). Mono gardé pour le code uniquement.
- [x] Numérotation « 01 / 02 / 03 / 04 » → catégorie du projet (« Outil web · IA locale »…)
- [x] Tags, badges, filtres, liens de nav, sélecteur de vue, boutons du CV : plus de pilules (rayon 2–4 px)
- [x] Encadrés à bordure gauche colorée (`.callout`, `.p9-callout`) → cadre complet sur fond neutre
- [x] Icônes en pastilles rondes supprimées (cartes « Travaux complémentaires », contact)
- [x] Emojis des boutons de documents (projets 1 à 6) → format du fichier affiché à droite (PDF, PY, CSV…) ; emojis du projet 10 → « Étape 1/2/3 »
- [x] Inter → Archivo (titres) + Source Sans 3 (texte), y compris les graphiques Chart.js du mémoire
- [x] Nav : plus de flou « verre », page courante soulignée ; menu déroulant sous 900 px (les 6 pages accessibles sur mobile, Échap et clic extérieur ferment)
- [x] Cartes : plus de soulèvement ni de zoom d'image au survol, ombres retirées
- [x] Portrait : rectangle aux coins droits au lieu du rond
- [x] Projet 1 : l'iframe Power BI sous licence se charge au clic au lieu d'un grand cadre vide
- [x] Vérification : 16 pages, desktop + mobile, 0 erreur JS, 0 défilement horizontal ; mode sombre, menu mobile et chargement de l'iframe testés

## Reste / à décider
- [ ] Image de couverture du projet 9 (`projets/projet9/cover.svg`) : contient elle-même une étiquette monospace « DATA / IA AGENTIQUE » et un titre serif
- [ ] Ligne de contact du CV au style terminal (« email → … tel → … »)
- [ ] Projet 10 : l'iframe de démo affiche aussi un grand cadre vide si l'app ne charge pas (non modifié)

# Impeccable init

Critère de fin : `PRODUCT.md` écrit à la racine, relu, et reconnu par `impeccable context` ; poussé sur `claude/compassionate-clarke-yhag3q`.

- [x] Contexte chargé (`impeccable context`) : pas de PRODUCT.md, implémentation visuelle existante
- [x] Exploration du dépôt (pages, textes, i18n, CV, dépendances externes)
- [x] Entretien : lecteur principal, positionnement, contraintes
- [x] `PRODUCT.md` écrit
- [ ] Mode live non configuré dans cette session cloud (à lancer sur le PC avec `/impeccable live`)
- [ ] À décider : mise à jour du statut affiché (M2 et alternance « jusqu'en août 2026 »)
- [x] À décider : le bouton « Télécharger le CV A4 (PDF) » pointe vers une page HTML (`projets/CV à jour.html`), pas un PDF

# Critique + polish de tout le site, mise à jour du statut et du CV

Critère de fin : les 17 pages et le CV A4 s'affichent dans Chromium (1366 et 390 px) sans erreur JS ni défilement horizontal ; statut à jour partout en FR et EN ; bouton d'impression fonctionnel sur le CV A4 ; poussé sur `claude/compassionate-clarke-yhag3q`.

Source des faits : profil LinkedIn fourni (PDF) — consultant FAAS chez EY à Lille depuis octobre 2026, Forvis Mazars sept. 2025 – août 2026, Master CGAO obtenu en août 2026.

- [x] Critique : revue design A1 (accueil, à propos, projets, contact, CV web, CV A4)
- [x] Critique : revue design A2 (projets 1 à 5)
- [x] Critique : revue design A3 (projets 6 à 10, mémoire, explorateur)
- [x] Critique : passe détecteur + navigateur B (18 pages) — 18 signalements, 11 confirmés, 6 faux positifs
- [x] Décision utilisateur : « en poste chez EY, ouvert aux échanges » ; gel de style sur le CV A4 seulement
- [x] Synthèse de la critique : 361/604 (60 %), rapport rendu dans la conversation
- [x] Statut à jour : accueil, à propos, contact, descriptions de page, traductions EN
- [x] CV web : EY ajouté, bug anglais réparé (employeurs et dates), `<main>`, deux colonnes rétablies
- [x] CV A4 : EY ajouté, contenu condensé sur une page, style inchangé, bouton d'impression masqué à l'impression
- [x] Pages projet : lien « ← Projets », chapô repris des cartes, bloc de fin (contact, CV, projet suivant)
- [x] Projet 8 : mention « commande fictive », six légendes réécrites d'après les images
- [x] Diaporama : hauteur stable, texte alternatif tiré des légendes, lien « taille réelle »
- [x] Démos intégrées (projets 1 et 10, explorateur) : chargement à la demande
- [x] Page projets : recherche « Audit », « SQL », « finance » fonctionnelle, hiérarchie des titres
- [x] À propos : numérotation 01/02/03 retirée, traduction anglaise fidèle
- [x] Styles : contraste du badge (5,2:1), cibles tactiles 44 px, mesure de texte 68ch, code en fonte mono
- [x] Couverture du projet 9 : plus d'étiquette monospace ni de titre serif
- [x] PRODUCT.md aligné sur la nouvelle situation
- [x] Mémoire : résultats de l'enquête sourcés dans la thèse, sept points d'échelle affichés, radar remplacé par des barres 0–100, repli texte sans Chart.js
- [x] Vérification finale Chromium : 72 chargements (18 pages × 2 tailles × 2 langues), 0 erreur JS, 0 fichier local manquant, seul débordement = CV A4 sur mobile (style figé)

## Non traité, à décider
- [x] Titres des projets « outil d'abord » (« Power BI - … ») : les reformuler par la question métier
- [ ] Ordre des diapositives : les projets 1, 2 et 4 s'ouvrent sur une page de navigation, pas sur l'analyse
- [ ] Cartes « chiffres clés » qui ne sont pas des mesures (« OPML », « .docx », « Étoile ») sur les projets 1, 3, 4, 5, 7, 10
- [ ] Projet 8 : remplacer les trois détails flous (575×450) par des pages entières du PDF
- [ ] Projets 1 et 2 : le fichier de code M s'ouvre mal ; étiquette « DAX » sur les cartes sans mesure DAX montrée
- [x] CV A4 : âge « 22 ans » et adresse postale complète publiés
- [ ] `projets/projet10/cover.svg` : fichier non utilisé qui enfreint les règles visuelles (à supprimer ?)
- [ ] Ligne de contact du CV web au style terminal (« email → … »)
- [ ] Mode sombre : les captures claires forment un bloc blanc dans le diaporama
- [ ] Préférence système « sombre » ignorée au premier chargement
- [ ] Aperçu de partage (Open Graph) absent ; site non indexé (`robots.txt`)

# Critique de l'accueil + identité « sobre, mais affirmée »

Critère de fin : accueil et pages types vérifiés dans Chromium (1366, 1024, 390 px ; FR, EN ; clair, sombre), sans erreur ni débordement, contrastes AA ; poussé sur la branche.

- [x] Critique de l'accueil : 25/32 (78 %), retours d'une amie intégrés (trop neutre, une couleur, paragraphes longs)
- [x] Décisions : caractère visuel d'abord ; ton sobre mais affirmé ; projet phare gardé, couverture changée ; identité appliquée à tout le site
- [x] Haut de page : poste chez EY en ligne sous le nom, mot-clé souligné à l'orange, étiquette « Data et Finance » retirée
- [x] Projet phare : couverture = page « Profil de risque croisé » du dashboard, titre par la question métier
- [x] Sélection : Power BI × Claude (réel contre budget), SIG/CAF, suivi bancaire à la place de Regex et GCP
- [x] Texte : descriptions de deux lignes, étiquettes redondantes retirées
- [x] Bloc de fin bleu sur l'accueil (contact, CV)
- [x] Tout le site : titres Archivo 700 et plus grands, catégorie des projets en orange sous le titre, page courante en orange, encadrés bleutés à étiquette orange, fin de page en aplat bleu
- [x] Description de page traduite en anglais (6 pages)
- [x] Vérification : 72 chargements sans défaut ; contrastes 4,6:1 au minimum (étiquette d'encadré, clair)

# Distill : alléger le texte sans changer le propos

Critère de fin : À propos, page projets et projets 1 à 10 allégés (mots avant/après mesurés), mêmes faits et même voix, FR et EN alignés ; 0 erreur JS, 0 débordement dans Chromium ; poussé sur la branche.
Hors périmètre : accueil (déjà fait), CV web et CV A4, mémoire (résultats sourcés), contact et explorateur (déjà courts).

- [x] Lot 1 : À propos, page projets (descriptions des cartes), projets 1, 2, 3
- [x] Lot 2 : projets 4, 5, 6, 7, 8
- [x] Lot 3 : projets 9, 10 (tableau d'outils du projet 9 replié dans un bloc « Les outils et leur rôle »)
- [x] Relecture des coupes : 6 rétablissements (première personne projet 1, multi-colonnes et exports Regex, PWA et « l'atout idéal » projet 10, .docx projet 4, analyse « Profils de risque » projet 8)
- [x] Vérification Chromium : 72 chargements sans défaut ; 4 266 → 3 541 mots (−17 %) sur le périmètre ; faux positif cramped-padding du projet 9 ignoré (.impeccable/config.json)

# Accueil allégé, détails repliés, tirets

Critère de fin : 72 chargements Chromium sans défaut, 0 tiret cadratin, blocs repliés au chargement et dépliables au clavier, FR et EN ; poussé sur la branche.

- [x] Ancienne phrase d'intro rétablie, « la comptabilité à la data » souligné
- [x] Accueil : une seule ligne sous le nom, plus de rangées d'étiquettes, projets en rangées sans cadre (26 → 11 cadres)
- [x] Vignettes des projets 8 et 9 : vraies captures (profil de risque croisé, matrice Réel vs Budget)
- [x] Tirets cadratins « — » supprimés partout (6 visibles + traductions)
- [x] Pages projet : contexte, chiffres, captures et « L'essentiel » visibles ; détails repliés dans « Le détail »-type (11 blocs sur 10 pages)
- [x] Boutons sous la présentation : « Me contacter » retiré (doublon avec le bloc de fin et le menu) ; blocs repliables plus aérés

# Projet TruKoda (Vibe Coding Arena II, 3e place) et ligne de CV

Critère de fin : projet11, projets, CV web et CV A4 affichés dans Chromium (1366 et 390 px) sans erreur JS ni nouveau défilement horizontal ; compteur à 11 ; CV A4 toujours sur une page ; poussé sur `claude/affectionate-ritchie-9c8h8o`.

Sources : dépôts `vca2-hub` (CLAUDE.md, TASKS.md, PITCH-TRUKODA.md, notes-jury.md) et `vca2-mvp` (README, diapositives de finale).

- [x] `projet11.html` : TruKoda, chapô, chiffres clés, diaporama de 6 diapositives de la finale, rôle, technique repliée, enseignements, FR et EN
- [x] Images `projets/projet11/` (diapositives 1, 2, 3, 5, 6, 8 en WebP ; couverture 16:10). Diapositive 7 (photos de l'équipe) non reprise
- [x] Carte en tête de `projets.html`, compteur et chapô à 11, recherche « hackathon »
- [x] Fin de page et projet suivant (`js/site-nav.js`), `index.html` (« Voir les 11 projets »), `js/i18n.js`, `sync-nav.js`, `PRODUCT.md`
- [x] CV web : section « Certifications et prix », ligne 3e place
- [x] CV A4 : « CERTIFICATIONS ET PRIX », une ligne, style inchangé, toujours une page
- [ ] À confirmer : 3e place de la finale ou de l'arène « Shield the Business »
- [ ] À confirmer : 100/100 Regis vient de l'audit d'entraînement (10h24) ; le score officiel n'est pas noté dans le hub
- [ ] Liens trukoda.vercel.app non testés depuis le conteneur (403 du proxy)
- [x] Préexistant : le CV A4 déborde de 404 px à 390 px (page A4 fixe, style figé)

# TruKoda en avant (accueil et À propos)

Critère de fin : accueil et À propos affichés dans Chromium (1366 et 390 px, FR et EN) sans erreur JS ni défilement horizontal ; en ligne après fusion.

- [x] Accueil : TruKoda en projet phare (badge « Hackathon · 3e place »)
- [x] Accueil : projet 8 en tête des « Autres projets », Suivi bancaire (projet 2) retiré de l'accueil (reste dans la liste)
- [x] À propos : paragraphe sur la 3e place et TruKoda dans « Mon parcours », lien vers le projet

# Projet 12 : Lumina 2026 Planner (Battle of the Frames, Pigment)

Critère de fin : `projet12.html`, `projets.html`, `index.html` affichés dans Chromium (1366 et 390 px, FR et EN) sans erreur JS, sans fichier manquant ni défilement horizontal ; compteur à 12 ; poussé sur `claude/eager-sagan-oxtev1`.

- [x] `projet12.html` : chapô, vidéo de démo (1 min 22, chargée au clic), chiffres clés, constat « le prix, pas le volume », diaporama de 6 vues, ce que j'ai construit, méthode repliée, enseignements, FR et EN
- [x] Images `projets/projet12/` tirées de la vidéo (WebP, barre de sous-titre retirée) + capture What-if fournie ; couverture 1280 px ; `demo.mp4` (8,8 Mo)
- [x] `projets.html` (carte en tête, « Douze réalisations », 12 projets), `index.html` (« Voir les 12 projets »), `js/i18n.js`, `js/site-nav.js` (projet suivant), `sync-nav.js`, `PRODUCT.md`
- [x] Vérification Chromium : 16 chargements, 0 erreur JS, 0 fichier manquant, 0 débordement

## À décider
- [ ] Résultat du concours annoncé le 10 décembre 2026 : mettre à jour le chapô, la carte et éventuellement le CV et l'accueil (projet phare)
- [ ] Ajouter le lien du post LinkedIn #BattleOfTheFrames sur la page projet
- [ ] Filtre « Python et IA » utilisé faute de famille EPM / Pigment sur la page projets

# Refonte « Journal » (tout le site)

Critère de fin : 19 pages dans Chromium (1440 et 390 px, clair et sombre) sans erreur JS ni défilement horizontal ; textes et liens identiques en FR et EN ; fusionné dans `main`.

- [x] Maquettes de l'accueil, direction « Journal » retenue par Lydérick, nuances du mode sombre retravaillées
- [x] Jetons (`css/tokens.css`) : Source Serif 4, vert bouteille, trois paliers de fond en sombre, laiton pour les catégories
- [x] Accueil : nom en titre de journal, projet phare en article principal, profil en colonne
- [x] À propos, CV, Contact, Projets, pages projet, mémoire et explorateur
- [x] Portrait détouré `portrait-detoure.webp` (À propos, CV, accueil)
- [x] Comparaison automatique des textes et liens avant / après
- [x] Avis de deux juges (recruteur, métier) sur l'UX, l'UI et la lisibilité

Points faibles relevés, à corriger après accord de Lydérick :

- [x] Atelier mémoire sur téléphone : libellés des graphiques à une lettre par ligne ; filtres hors clavier ; « ton sélection », « Associe »
- [x] projet12 : scénario modifié à 507,5 M affiché sous le nom « Baseline » (486,6 M ailleurs), sans explication
- [x] projet12 : « Les lauréats sont annoncés le 10 décembre 2026 », date passée
- [x] CV : pas de vrai PDF, bouton en bas de page, CV A4 non adapté au téléphone et en français seulement
- [x] Accueil sur ordinateur : TruKoda passe avant la personne, boutons coupés à 900 px de haut
- [x] « FAAS » non expliqué et « ouvert aux échanges » ambigu
- [x] Projets : pas de filtre par métier ; « ITGC », « reporting » et « controle » sans résultat
- [x] projet8 : la question de l'accueil ne reçoit pas de réponse chiffrée
- [x] Projets 1, 2, 4, 5, 6, 7 : contexte, rôle et conclusion absents
- [x] Diaporamas sur téléphone : captures à 20 % de leur taille, flèches posées dessus
- [x] projet9 : alerte sur un écart de 45 €
- [x] projet3 : étiquette « VBA » sans macro sur la page ni dans le fichier
- [x] CV A4 : adresse complète et âge publics, doré peu lisible, couleurs différentes du site
- [x] `projets/memoire/explorateur_donnees_67_2.html` garde sa propre palette sombre (seule la barre suit le Journal)
- [ ] Photo source en 400 × 400 px : une version plus grande serait plus nette

## Corrections après l'avis des juges : restes
- [ ] Projets 1, 2, 4, 6, 7 : préciser le rôle (seul ou en groupe), information absente du site
- [ ] projet9 : seuil d'alerte expliqué sur la page, mais non modifié dans le .pbix
- [ ] projet8 : matrice peu contrastée dans la capture (nouvelle capture Power BI nécessaire)
- [ ] Accueil en anglais : la diapositive TruKoda reste en français
- [ ] Adresse et âge retirés du CV, mais toujours lisibles dans l'historique git public
- [ ] Relancer `node generer-cv-pdf.js` après chaque modification du CV A4

# CV : missions EY et Prix IFACI (25 déc. 2026)

- [x] Expérience EY réécrite (projets data, workflows Alteryx, contrôles ITAC / IPE) : CV web, CV A4, PDF FR et EN
- [x] Prix Étudiant IFACI 2027 (finaliste) et Microsoft Fabric ajoutés au CV
- [x] « À propos » : phrase EY mise à jour
- [ ] Après la soutenance du 12 janvier 2027 : mettre à jour la ligne du prix (CV, accueil, mémoire)
