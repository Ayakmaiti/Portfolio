# Aya Kmaiti — Portfolio V3

Portfolio bilingue React 18 + TypeScript + Vite, compatible Netlify.
Mode clair/sombre, 15 projets filtrables, détails accessibles, CV FR/EN, cinq certificats originaux, galerie existante et formulaire Netlify.

Identité V3 : carnet éditorial, palette crème / marine / lavande / rose poudré, portrait original, polaroid NXP, lettre interactive à la Aya de 2022 et typographies locales.

## Démarrage local

```powershell
npm ci
npm run dev
npm run build
npm run preview
```

## Actualiser le dépôt GitHub existant

1. Extraire cette archive dans un dossier temporaire distinct. Le contenu de l'archive est directement à la racine.
2. Dans le dépôt existant, vérifier que `git status` est propre. Sauvegarder les changements non commités avant de continuer.
3. Créer une branche de travail depuis main : 

```powershell
git switch main
git pull --ff-only origin main
git switch -c feature/portfolio-v2
```

4. Copier le contenu extrait dans le dépôt existant, en remplaçant les fichiers de même nom. **Ne pas supprimer le dossier caché .git.**
5. Installer, tester, puis publier la branche :

```powershell
npm ci
npm run dev
# Après vérification, Ctrl+C
npm run build
git add -A
git commit -m "Redesign portfolio V3 with personal editorial identity"
git push -u origin feature/portfolio-v2
```

6. Ouvrir une Pull Request de feature/portfolio-v2 vers main. Examiner le diff et, si Netlify Deploy Previews est activé, vérifier l'aperçu avant de fusionner.

## Netlify : garder l'adresse actuelle

Sur le **site existant**, vérifier le lien au dépôt Ayakmaiti/Portfolio, branche de production main, commande npm run build et répertoire dist. Ces réglages sont fournis par netlify.toml. Fusionner la PR uniquement après validation. Si le site a été déployé manuellement, construire avec npm run build puis déposer dist sur ce même site. Vérifier dans Netlify que la détection des formulaires est activée et configurer les notifications de formulaire.

## Mettre à jour le contenu

- src/data/portfolio.ts : projets, technologies, certifications et traductions.
- src/data/config.ts : coordonnées et galerie initiale.
- src/App.tsx : contenu et interactions bilingues.
- src/index.css : thème et responsive.
- public/documents/cv-fr.pdf et cv-en.pdf : fichiers de CV originaux.
- public/certificates : certificats originaux et aperçus.
- public/images/profile/avatar.webp : avatar conservé dans les ressources, généré à partir du portrait de CV. Prompt : portrait digital semi-réaliste, cheveux bruns ondulés, tenue d'origine, fond bleu marine studio. Outil ImageGen intégré.
- public/images : toutes les anciennes photos conservées.
- public/logos : logos de marques issus de Devicon et Simple Icons, licences incluses. Les outils dont le logo n'a pas pu être fourni restent identifiés par leur nom.

Les documents et photos dans public/ deviennent publics avec le déploiement ; vérifier le contenu avant fusion. Les factures et banques de données internes ne sont pas incluses. Les certificats contiennent leurs identifiants de vérification d'origine.

## Contrôles

La lettre et le texte de présentation sont des propositions éditoriales personnalisées, modifiables dans src/App.tsx.

Le formulaire nécessite un déploiement Netlify pour vérifier les notifications et l'envoi réel. Les liens vers les dépôts externes sont ceux déjà fournis. Les schémas textuels des projets sont descriptifs, et non des mesures de performance.

### Résultats des tests (16 décembre 2026)
- npm ci et npm run build : réussis, TypeScript et Vite.
- Playwright / Chromium : chargement desktop 1440px et mobile 390px, changement FR/EN et thème, affichage des 15 projets, recherche Stock AI Manager, ouverture/fermeture des détails, menu mobile, téléchargement des deux CV et accès HTTP aux cinq certificats : réussis.
- Envoi réel du formulaire : à vérifier sur Netlify après déploiement.
