const { body } = require('express-validator');
const Site = require('../models/site');
const crud = require('./crud');

const rules = ['ville_site', 'service_site'].map((champ) => body(champ).trim().notEmpty().withMessage(`${champ} est requis.`));

module.exports = crud(Site, rules, 'Site');
