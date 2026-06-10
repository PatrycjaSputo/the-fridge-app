import History from '../models/History.js';

export const getHistory = async (req, res) => {
  try {
    // Pobieramy historię i sortujemy od najnowszych
    const history = await History.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.status(200).json(history);
  } catch (error) {
    res.status(500).json({ message: 'Błąd pobierania historii' });
  }
};

export const addHistory = async (req, res) => {
  try {
    const newLog = new History({ ...req.body, userId: req.userId });
    await newLog.save();
    res.status(201).json(newLog);
  } catch (error) {
    res.status(500).json({ message: 'Błąd dodawania do historii' });
  }
};