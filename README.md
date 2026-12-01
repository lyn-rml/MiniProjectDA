# Momentum

Une application de citations en TypeScript natif, HTML et CSS, sans Angular ni backend. Elle reprend les écrans et le comportement de `front-eng` : six catégories, citations quotidiennes, citation suivante, thèmes clair/sombre et préférences locales.

## Développement

Node.js 24 et npm sont nécessaires (`nvm use` si nvm est installé).

```sh
npm ci
npm run dev
```

Ouvrir l’URL affichée par Vite, sous `/MiniProjectDA/`. Les routes `#/home` et `#/quote` fonctionnent aussi après rechargement sur un hébergement statique.

```sh
npm run typecheck
npm run lint
npm run format:check
npm test
npm run test:coverage
npm run build
npx playwright install chromium
npm run test:e2e
npm run preview
```

`npm run format` et `npm run lint:fix` appliquent les corrections. Playwright teste la compilation de production : exécuter `npm run build` avant les tests navigateur. Sur Linux, `npx playwright install --with-deps chromium` installe aussi les bibliothèques nécessaires. Les rapports sont dans `coverage/` et `playwright-report/`.

## Structure et comportement

- `src/preferences.ts` conserve au moins une catégorie et sauvegarde les préférences dans `momentum.categories` et `momentum.theme`. L’ancienne clé `momentum.category` reste lisible. Le stockage invalide ou inaccessible ne bloque pas l’application.
- `src/quotes.ts` sélectionne les citations selon le jour local et les catégories choisies. L’ordre de sélection ne change pas le résultat.
- `src/app.ts` gère les routes, les interactions et l’horloge de la page Quotes, libérée lorsqu’on quitte la page.
- `src/views.ts`, `src/icons.ts` et `src/styles.css` reprennent l’apparence de la référence Angular, sans dépendance de rendu.

Les préférences sont propres à l’origine du navigateur : celles d’un ancien site sur une autre adresse ne sont pas transférées automatiquement.

## GitHub Pages

Destination prévue : https://lyn-rml.github.io/MiniProjectDA/

Dans le dépôt GitHub `lyn-rml/MiniProjectDA`, sélectionner **Settings → Pages → Build and deployment → Source → GitHub Actions**. Le compte doit avoir les droits nécessaires et le dépôt doit être éligible à Pages.

Le workflow **CI and Pages** vérifie les pull requests et les changements de `main`. Après réussite du lint, du formatage, des tests Jest, de la compilation et des tests Playwright, il publie sur `main` le même dossier `dist` qui a été testé. Aucun secret Docker Hub ni serveur n’est nécessaire. Un lancement manuel sur `main` est également possible. L’environnement `github-pages` contient l’URL et l’historique des déploiements.

Après publication, vérifier l’accueil, `#/quote`, le rechargement direct, le thème et le chargement des ressources. Pour revenir à une version précédente, annuler le commit concerné et laisser le workflow republier. Si le dépôt est renommé, adapter `base` dans `vite.config.ts`.

Le workflow est prêt dans le dépôt ; la mise en ligne effective dépend de l’activation de Pages, de l’envoi des commits sur GitHub et de la réussite du workflow.
