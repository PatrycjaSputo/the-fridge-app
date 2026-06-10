import FoodItem from '../models/FoodItem.js';
import History from '../models/History.js'; // Dodajemy import Historii!

// gets food from logged user
export const getFood = async (req, res) => {
  try {
    const foods = await FoodItem.find({ userId: req.userId });
    res.status(200).json(foods);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching food' });
  }
};

export const addFood = async (req, res) => {
  try {
    const newFood = new FoodItem({ ...req.body, userId: req.userId });
    await newFood.save();
    
    // Save changes to history
    await History.create({
      userId: req.userId,
      actionType: 'Bought',
      itemName: newFood.name,
      amount: newFood.amount,
      unit: newFood.unit
    });

    res.status(201).json(newFood);
  } catch (error) {
    res.status(500).json({ message: 'Error adding food' });
  }
};

export const updateAmount = async (req, res) => {
  try {
    const { id } = req.params;
    const { newAmount, logAmount, actionType } = req.body; // Pobieramy dane z okienka dialogowego

    const food = await FoodItem.findOne({ _id: id, userId: req.userId });
    if (!food) return res.status(404).json({ message: 'Food not found' });

    food.amount = newAmount;
    await food.save();

    // Dodaj wpis do historii jeśli podano akcję
    if (actionType && logAmount > 0) {
      await History.create({
        userId: req.userId,
        actionType: actionType,
        itemName: food.name,
        amount: logAmount,
        unit: food.unit
      });
    }

    res.status(200).json(food);
  } catch (error) {
    res.status(500).json({ message: 'Error updating food' });
  }
};