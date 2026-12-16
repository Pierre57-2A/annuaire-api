// Tests de bout en bout : lancer d'abord docker compose up -d --build
require('dotenv').config({ quiet: true });
const test = require('node:test');
const assert = require('node:assert/strict');

const BASE = `http://127.0.0.1:${process.env.PORT || 3000}`;

const appel = async (methode, route, { body, token } = {}) => {
  const res = await fetch(BASE + route, {
    method: methode,
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
    body: body && JSON.stringify(body)
  });
  return { status: res.status, json: await res.json() };
};

const connexion = async (email_employer, password_employer = 'demo1234') =>
  appel('POST', '/employer/login', { body: { email_employer, password_employer } });

const nouvelEmploye = (email) => ({
  nom_employer: 'Test', prenom_employer: 'Élodie', telephone_fixe_employer: '0102030400', telephone_port_employer: '0601020300',
  email_employer: email, password_employer: 'motdepasse-test', role_employer: 0, service_employer: 1, site_employer: 1
});

test('la liste est publique et ne contient aucun mot de passe', async () => {
  const { status, json } = await appel('GET', '/employer');
  assert.equal(status, 200);
  assert.ok(json.length >= 12);
  assert.ok(json.every((e) => !('password_employer' in e)));
});

test('les accents sont conservés', async () => {
  const { json } = await appel('GET', '/service/1');
  assert.equal(json.nom_service, 'Comptabilité');
});

test('un mauvais mot de passe est refusé', async () => {
  assert.equal((await connexion('admin@example.com', 'faux')).status, 401);
});

test("l'écriture est refusée sans jeton, et à un employé non administrateur", async () => {
  assert.equal((await appel('POST', '/service', { body: { nom_service: 'X' } })).status, 401);
  const { json } = await connexion('thomas.petit@example.com');
  assert.equal((await appel('POST', '/service', { body: { nom_service: 'X' }, token: json.token })).status, 403);
});

test("un administrateur crée un employé, qui peut ensuite se connecter", async () => {
  const { json: { token } } = await connexion('admin@example.com');
  const email = `test-${Date.now()}@example.com`;
  const cree = await appel('POST', '/employer', { body: nouvelEmploye(email), token });
  assert.equal(cree.status, 201);
  assert.equal((await connexion(email, 'motdepasse-test')).status, 200);
  assert.equal((await appel('POST', '/employer', { body: nouvelEmploye(email), token })).status, 409);
  assert.equal((await appel('DELETE', `/employer/${cree.json.id}`, { token })).status, 200);
  assert.equal((await appel('GET', `/employer/${cree.json.id}`)).status, 404);
});

test('un service se crée, se modifie et se supprime', async () => {
  const { json: { token } } = await connexion('admin@example.com');
  const { json: { id } } = await appel('POST', '/service', { body: { nom_service: 'Juridique' }, token });
  assert.equal((await appel('PUT', `/service/${id}`, { body: { nom_service: 'Achats' }, token })).status, 200);
  assert.equal((await appel('GET', `/service/${id}`)).json.nom_service, 'Achats');
  assert.equal((await appel('DELETE', `/service/${id}`, { token })).status, 200);
});

test('les données invalides et les suppressions impossibles sont expliquées', async () => {
  const { json: { token } } = await connexion('admin@example.com');
  assert.equal((await appel('PUT', '/employer/1', { body: {}, token })).status, 400);
  assert.equal((await appel('DELETE', '/service/1', { token })).status, 409);
});
