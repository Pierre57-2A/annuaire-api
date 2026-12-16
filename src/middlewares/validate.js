const { validationResult } = require('express-validator');

// Arrête la requête si une des règles de validation a échoué
module.exports = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  next();
};
