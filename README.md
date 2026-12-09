# Portfolio — Aya Kmaiti
Dev : `npm install && npm run dev` · Build : `npm run build` (sortie `dist/`)
Infos/liens/photos : `src/data/config.ts` · CV : `public/documents/cv-fr.pdf` et `cv-en.pdf`

## Déploiement Netlify (via GitHub)
1. Crée un dépôt GitHub (ex. `portfolio`) et pousse le projet : `git init && git add . && git commit -m "init" && git branch -M main && git remote add origin <url> && git push -u origin main`
2. app.netlify.com → Add new site → Import an existing project → GitHub → choisis le dépôt.
3. Build command `npm run build` · Publish directory `dist` (déjà dans netlify.toml) → Deploy.
4. Formulaire : Netlify le détecte au premier déploiement (Site configuration → Forms). Active les notifications e-mail dans Forms → Notifications.
5. Domaine : Domain management → Add domain (ou renomme le sous-domaine netlify.app).
