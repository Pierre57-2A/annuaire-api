require('dotenv').config();

if (!process.env.JWT_SECRET_KEY) {
  console.error('JWT_SECRET_KEY est absente : copier .env.example en .env et la renseigner.');
  process.exit(1);
}

const app = require('./app');
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log(`Serveur démarré sur le port ${PORT}`));
