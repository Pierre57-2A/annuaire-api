const { body } = require('express-validator');
const Service = require('../models/service');
const crud = require('./crud');

module.exports = crud(Service, [body('nom_service').trim().notEmpty().withMessage('Le nom du service est requis.')], 'Service');
