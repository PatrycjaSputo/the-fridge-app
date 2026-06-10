import User from '../models/User.js';

// Pobieranie ustawień usera
export const getSettings = async (req, res) => {
  try {
    // .select('-password') ukrywa hasło w odpowiedzi (bezpieczeństwo!)
    const user = await User.findById(req.userId).select('-password');
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: 'Błąd pobierania ustawień' });
  }
};

// Zapisywanie nowych ustawień
export const updateSettings = async (req, res) => {
  try {
    const { unitSystem } = req.body;
    const user = await User.findByIdAndUpdate(
      req.userId, 
      { unitSystem }, 
      { new: true }
    ).select('-password');
    
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: 'Błąd aktualizacji ustawień' });
  }
};