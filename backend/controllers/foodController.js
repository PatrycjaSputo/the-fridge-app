import FoodItem from '../models/FoodItem.js';

// gets food from logged user
export const getFood = async (req, res) => {
  try {
    const foods = await FoodItem.find({ userId: req.userId });
    res.status(200).json(foods);
  } catch (error) {
    res.status(500).json({ message: 'Błąd pobierania danych.' });
  }
};

// adds new food
export const addFood = async (req, res) => {
  try {
    const { name, category, amount, unit } = req.body;

    const newFood = new FoodItem({
      userId: req.userId, // Bierzemy ID z naszego "Bramkarza"
      name,
      category,
      amount,
      unit
    });

    const savedFood = await newFood.save();
    res.status(201).json(savedFood);
  } catch (error) {
    res.status(500).json({ message: 'Błąd dodawania jedzenia.' });
  }
};

export const updateAmount = async (req, res) => {
  try {
    const { id } = req.params;
    const { amount } = req.body;
    const updated = await FoodItem.findOneAndUpdate(
      { _id: id, userId: req.userId }, 
      { amount }, 
      { new: true }
    );
    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: 'Błąd aktualizacji' });
  }
};