# Argent Bank

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Redux](https://img.shields.io/badge/Redux_Toolkit-2-764ABC?logo=redux&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)

Application web d'Argent Bank : authentification des utilisateurs et gestion
du profil (phase 1), et proposition d'API pour les transactions (phase 2).

## Structure du projet

| Dossier / fichier           | Description                                                  |
| --------------------------- | ------------------------------------------------------------ |
| `server/`                   | API backend fournie (Node, Express, MongoDB)                  |
| `frontend/`                 | Application React (Vite, Redux Toolkit, React Router)         |
| `designs/`                  | HTML/CSS statiques et wireframes fournis                      |
| `swagger.yaml`              | Documentation de l'API existante (phase 1)                    |
| `swagger-transactions.yaml` | **Livrable phase 2** : proposition d'API pour les transactions |

## Prérequis

- [Node.js](https://nodejs.org/fr) version 18 ou supérieure
- Une instance [MongoDB](https://www.mongodb.com/) locale (ou via Docker)

## Installation

### 1. Base de données

Avec Docker (recommandé) :

```bash
docker run -d --name argentbank-mongo -p 27017:27017 mongo:6
```

### 2. Backend (API)

```bash
# À la racine du projet
cp .env.example .env
npm install

# Peupler la base avec les deux utilisateurs de test
npm run populate-db

# Lancer l'API (port 3001)
npm run dev:server
```

La documentation Swagger de l'API est disponible sur
`http://localhost:3001/api-docs`.

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

L'application est alors disponible sur l'URL affichée dans le terminal
(par défaut `http://localhost:5173`).

### Comptes de test

| Email             | Mot de passe  |
| ----------------- | ------------- |
| `tony@stark.com`  | `password123` |
| `steve@rogers.com`| `password456` |

## Fonctionnalités (phase 1)

- Page d'accueil consultable par tous
- Connexion avec JWT (`/login`) et gestion des erreurs d'identifiants
- « Remember me » : session persistante (localStorage) ou de navigateur (sessionStorage)
- Page profil (`/profile`) protégée : accessible uniquement connecté,
  sinon redirection vers la page de connexion
- Édition du prénom et du nom, persistée en base via l'API
- Déconnexion : purge du token et retour à l'accueil
- State géré avec **Redux Toolkit** (slices `auth` et `user`, thunks asynchrones)

## Architecture du frontend

```
frontend/src/
├── app/          # Configuration du store Redux
├── assets/       # Images du design
├── components/   # Header, Footer, Account, EditNameForm, ProtectedRoute…
├── features/     # Slices Redux (auth, user) + tests
├── pages/        # Home, SignIn, Profile, NotFound
└── services/     # Appels HTTP (apiClient, authService, userService)
```

Les composants ne font jamais d'appel HTTP directement : ils dispatchent des
thunks Redux, qui délèguent aux services. Le token JWT vit dans le store
(slice `auth`) et est persisté selon le choix « Remember me ».

## Scripts utiles (frontend)

| Commande        | Description                 |
| --------------- | --------------------------- |
| `npm run dev`   | Serveur de développement    |
| `npm run build` | Build de production         |
| `npm run lint`  | Analyse ESLint              |
| `npm test`      | Tests unitaires (Vitest)    |

## Phase 2 — API Transactions

La proposition d'endpoints pour les transactions est décrite dans
[`swagger-transactions.yaml`](./swagger-transactions.yaml) (syntaxe Swagger,
visualisable sur [editor.swagger.io](https://editor.swagger.io)) :

| Méthode | Route                                              | Rôle                                        |
| ------- | -------------------------------------------------- | ------------------------------------------- |
| GET     | `/accounts`                                        | Comptes de l'utilisateur connecté           |
| GET     | `/accounts/{accountId}/transactions`               | Transactions d'un compte (mois courant par défaut, paramètre `month` optionnel) |
| GET     | `/accounts/{accountId}/transactions/{transactionId}` | Détails d'une transaction                 |
| PATCH   | `/accounts/{accountId}/transactions/{transactionId}` | Ajout / modification / suppression des informations éditables (catégorie, notes) |
| GET     | `/transactions/categories`                         | Liste des catégories disponibles            |

Choix principaux : routes imbriquées sous le compte (les transactions sont
consultées par compte, comme sur la maquette), `PATCH` partiel pour les seules
informations éditables par l'utilisateur — envoyer `null` supprime
l'information — et codes de réponse explicites (`400`, `401`, `403`, `404`).
