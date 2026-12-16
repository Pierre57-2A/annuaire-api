const express = require('express');

const app = express();
app.use(express.json());

app.use('/employer', require('./routes/employer'));
app.use('/service', require('./routes/service'));
app.use('/site', require('./routes/site'));

app.get('/', (req, res) => res.json({ message: 'API Annuaire', routes: ['/employer', '/service', '/site'] }));

// Une référence vers un service ou un site inexistant est une erreur du client, le reste est une erreur serveur
app.use((error, req, res, next) => {
  if (error.code === 'ER_NO_REFERENCED_ROW_2') return res.status(400).json({ message: 'Service ou site inconnu.' });
  if (error.code === 'ER_ROW_IS_REFERENCED_2') return res.status(409).json({ message: 'Suppression impossible : encore utilisé par un employé.' });
  if (error.code === 'ER_DUP_ENTRY') return res.status(409).json({ message: 'Cet e-mail est déjà utilisé.' });
  if (error.type === 'entity.parse.failed') return res.status(400).json({ message: 'JSON invalide.' });
  console.error(error);
  res.status(500).json({ message: 'Erreur interne du serveur.' });
});

module.exports = app;
