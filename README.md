# Annuaire API

API REST d'annuaire d'entreprise : les employés, leur service et leur site. Tout le monde peut consulter, seuls les administrateurs connectés peuvent modifier.

**Node.js · Express · MariaDB · JWT · Docker**

> Projet de formation (CESI, mars 2024), remis en ordre en décembre 2026.

## Lancer

Il faut [Docker](https://www.docker.com).

```bash
git clone https://github.com/Pierre57-2A/annuaire-api.git
cd annuaire-api
cp .env.example .env        # puis changer les mots de passe et JWT_SECRET_KEY
docker compose up -d --build
```

L'API répond sur `http://localhost:3000`, avec douze employés de démonstration. Pour voir la base dans phpMyAdmin : `docker compose --profile outils up -d`, puis `http://localhost:8080`.

## Se connecter

```bash
curl -X POST http://localhost:3000/employer/login \
  -H "Content-Type: application/json" \
  -d '{"email_employer":"admin@example.com","password_employer":"demo1234"}'
```

La réponse contient un jeton valable 10 minutes, à envoyer ensuite dans l'en-tête `Authorization: Bearer <jeton>`.

## Routes

Les trois ressources `/employer`, `/service` et `/site` ont les mêmes routes.

| Méthode | Route | Accès |
|:--|:--|:--|
| `GET` | `/employer` | Public |
| `GET` | `/employer/:id` | Public |
| `POST` | `/employer` | Administrateur |
| `PUT` | `/employer/:id` | Administrateur |
| `DELETE` | `/employer/:id` | Administrateur |
| `POST` | `/employer/login` | Public, employés seulement |

## Organisation

```text
src/
├── server.js        démarrage
├── app.js           routes et gestion des erreurs
├── config/          connexion à la base
├── middlewares/     contrôle administrateur, validation
├── models/          requêtes SQL
└── routes/          une par ressource, sur un socle commun (crud.js)
database/init.sql    tables et données de démonstration
test/                tests de bout en bout
```

## Tester

```bash
npm install
npm test             # l'API doit tourner
```

## Ce qui a changé depuis 2024

- Un employé créé par l'API peut se connecter : son mot de passe était haché deux fois.
- Les mots de passe hachés ne sortent plus dans les réponses.
- Les identifiants de la base sont dans `.env`, plus dans le code.
- L'API tourne elle aussi dans Docker, et des tests couvrent la connexion, les droits et les écritures.
