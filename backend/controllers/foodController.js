const FoodItem = require('../models/FoodItem');

// gets food from logged user
exports.getFood = async (req, res) => {
  try {
    const foods = await FoodItem.find({ userId: req.userId });
    res.status(200).json(foods);
  } catch (error) {
    res.status(500).json({ message: 'Błąd pobierania danych.' });
  }
};

// adds new food
exports.addFood = async (req, res) => {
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