const { body } = require('express-validator');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Employer = require('../models/employer');
const crud = require('./crud');

const requis = (champ, message) => body(champ).trim().notEmpty().withMessage(message);

const rules = [
  requis('nom_employer', 'Le nom est requis.'),
  requis('prenom_employer', 'Le prénom est requis.'),
  requis('telephone_fixe_employer', 'Le téléphone fixe est requis.'),
  requis('telephone_port_employer', 'Le téléphone portable est requis.'),
  body('email_employer').isEmail().withMessage('Un e-mail valide est requis.'),
  requis('password_employer', 'Le mot de passe est requis.'),
  body('role_employer').isInt({ min: 0, max: 1 }).withMessage('Le rôle est invalide.'),
  body('service_employer').isInt().withMessage("L'identifiant du service est requis."),
  body('site_employer').isInt().withMessage("L'identifiant du site est requis.")
];

const router = crud(Employer, rules, 'Employé');

// Renvoie un jeton valable 10 minutes
router.post('/login', async (req, res) => {
  const { email_employer = '', password_employer = '' } = req.body || {};
  const employer = await Employer.findByEmail(String(email_employer));
  const valide = employer && await bcrypt.compare(String(password_employer), employer.password_employer);
  if (!valide) return res.status(401).json({ message: 'E-mail ou mot de passe incorrect.' });
  res.json({ token: jwt.sign({ id_employer: employer.id_employer }, process.env.JWT_SECRET_KEY, { expiresIn: '10m' }) });
});

module.exports = router;
