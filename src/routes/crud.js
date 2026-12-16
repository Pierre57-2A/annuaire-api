const express = require('express');
const verifyAdmin = require('../middlewares/verifyAdmin');
const validate = require('../middlewares/validate');

// Les cinq routes communes : lecture publique, écriture réservée aux administrateurs
module.exports = (model, rules, nom) => {
  const router = express.Router();
  const introuvable = (res) => res.status(404).json({ message: `${nom} introuvable.` });

  router.get('/', async (req, res) => res.json(await model.findAll()));

  router.get('/:id', async (req, res) => {
    const row = await model.findById(req.params.id);
    return row ? res.json(row) : introuvable(res);
  });

  router.post('/', verifyAdmin, rules, validate, async (req, res) => {
    res.status(201).json({ message: `${nom} : ajout réussi.`, id: await model.create(req.body) });
  });

  router.put('/:id', verifyAdmin, rules, validate, async (req, res) => {
    return await model.update(req.params.id, req.body) ? res.json({ message: `${nom} : modification réussie.` }) : introuvable(res);
  });

  router.delete('/:id', verifyAdmin, async (req, res) => {
    return await model.remove(req.params.id) ? res.json({ message: `${nom} : suppression réussie.` }) : introuvable(res);
  });

  return router;
};
