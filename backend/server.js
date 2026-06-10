import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import foodRoutes from './routes/foodRoutes.js'
import listRoutes from './routes/listRoutes.js';
import historyRoutes from './routes/historyRoutes.js';
import userRoutes from './routes/userRoutes.js';

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// connection with db
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Połączono z MongoDB!'))
  .catch(err => console.error('❌ Błąd bazy:', err));

// REST API
app.use('/api/auth', authRoutes); // everything that starts with /api/auth goes to authRoutes
app.use('/api/food', foodRoutes);
app.use('/api/lists', listRoutes);
app.use('/api/history', historyRoutes);
app.use('/api/user', userRoutes);

app.get('/', (req, res) => {
  res.send('Siemano, API The Fridge działa!');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Serwer działa na porcie ${PORT}`);
});