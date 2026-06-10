
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors'); // Dodajemy CORS
const authRoutes = require('./routes/authRoutes'); // Importujemy ścieżki
const foodRoutes = require('./routes/foodRoutes');

const app = express();

// middlewares
app.use(cors()); // Pozwala na strzały z Reacta
app.use(express.json());

// connection with db
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Połączono z MongoDB!'))
  .catch(err => console.error('❌ Błąd bazy:', err));

// REST API
app.use('/api/auth', authRoutes); // everything that starts with /api/auth goes to authRoutes
app.use('/api/food', foodRoutes);

app.get('/', (req, res) => {
  res.send('Siemano, API The Fridge działa!');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Serwer działa na porcie ${PORT}`);
});