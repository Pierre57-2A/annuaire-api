const jwt = require('jsonwebtoken');
const Employer = require('../models/employer');

// Laisse passer uniquement un employé connecté dont le rôle est administrateur
module.exports = async (req, res, next) => {
  const token = (req.headers.authorization || '').replace(/^Bearer /, '');
  if (!token) return res.status(401).json({ message: "Un jeton est requis pour s'authentifier." });

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
  } catch {
    return res.status(401).json({ message: 'Jeton invalide ou expiré.' });
  }

  const employer = await Employer.findById(decoded.id_employer);
  if (!employer || !employer.role_employer) return res.status(403).json({ message: 'Accès réservé aux administrateurs.' });
  next();
};
