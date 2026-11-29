# FIFA — TP9 du module M204

Application React 18 et Redux classique pour gérer les championnats, les clubs, les joueurs et les matchs. Les championnats sont importés depuis l’API, avec les entrées de référence de l’annexe pour compléter les données locales. Les modifications et les comptes sont conservés dans Redux pendant la session de l’onglet. Un rechargement réinitialise le store.

## Installation et lancement

Depuis la racine du projet, avec Node.js et npm installés, exécuter dans PowerShell.

```powershell
npm.cmd ci
$env:PORT = '3001'
npm.cmd start
```

Ouvrir [localhost:3001](http://localhost:3001/). Exécuter les commandes suivantes dans un autre terminal pour lancer les tests et créer le build.

```powershell
npm.cmd test -- --watchAll=false --runInBand
npm.cmd run build
```

## Parcours de démonstration

1. Depuis Connexion, créer un compte de démonstration avec le lien d’inscription, puis se connecter. Continuer dans le même onglet via le menu de l’application.
2. Sur l’accueil, vérifier les compteurs et la liste des prochains matchs. Dans **Championnats**, chercher « Botola » et ouvrir la fiche de Botola Pro.
3. Dans **Clubs**, choisir **Botola Pro** et saisir **0** dans **Nombre de joueurs**. **Raja CA** doit être la seule carte. Passer à **Z–A**, puis cliquer sur **Effacer les filtres**. Les sept clubs de départ réapparaissent.
4. Dans **Joueurs**, sélectionner **Manchester City**. Dans **Matchs**, filtrer sur **Terminé** et consulter un résultat. Pour tester une modification, programmer un match à une date future puis l’enregistrer avec un score et des buteurs. Vérifier l’accueil et les fiches du club et du joueur.
5. Se déconnecter et utiliser le bouton Retour du navigateur. Une page protégée doit rediriger vers Connexion. Le compte de démonstration permet de se reconnecter dans le même onglet.

## Captures d’écran

Ces captures montrent la version avant l’ajout des photos de section.

### Connexion

![Formulaire de connexion](docs/screenshots/connexion.png)

### Accueil

![Tableau de bord et prochains matchs](docs/screenshots/accueil.png)

### Championnats

![Liste des championnats et commandes de recherche et de tri](docs/screenshots/championnats.png)

### Clubs

Le filtre **Botola Pro** affiche **Raja CA** et **Wydad AC**.

![Clubs de Botola Pro, Raja CA et Wydad AC](docs/screenshots/clubs.png)

### Joueurs

![Liste des joueurs](docs/screenshots/joueurs.png)

### Matchs

![Liste des matchs avec les scores des rencontres terminées](docs/screenshots/matchs.png)
