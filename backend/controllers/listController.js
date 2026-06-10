import ShoppingList from '../models/ShoppingList.js';
import FoodItem from '../models/FoodItem.js';
import History from '../models/History.js';

// Pobieranie wszystkich list zalogowanego użytkownika
export const getLists = async (req, res) => {
  try {
    const lists = await ShoppingList.find({ userId: req.userId }).sort({ date: -1 });
    res.status(200).json(lists);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching lists' });
  }
};

export const createList = async (req, res) => {
  try {
    const newList = new ShoppingList({ userId: req.userId });
    await newList.save();
    res.status(201).json(newList);
  } catch (error) {
    res.status(500).json({ message: 'Error creating list' });
  }
};

export const addItemToList = async (req, res) => {
  try {
    const { listId } = req.params;
    const { name, amount, unit } = req.body;
    const list = await ShoppingList.findOne({ _id: listId, userId: req.userId });
    if (!list) return res.status(404).json({ message: 'List not found' });

    list.items.push({ name, amount, unit });
    await list.save();
    res.status(200).json(list);
  } catch (error) {
    res.status(500).json({ message: 'Error adding item' });
  }
};

export const toggleItemStatus = async (req, res) => {
  try {
    const { listId, itemId } = req.params;
    const list = await ShoppingList.findOne({ _id: listId, userId: req.userId });
    
    const item = list.items.id(itemId);
    const wasDone = item.done;
    item.done = !item.done; // Zmiana statusu
    
    await list.save();

    // LOGIKA BIZNESOWA:
    if (!wasDone) { 
      // Zaznaczono jako kupione -> Dodaj do Lodówki i Historii
      let food = await FoodItem.findOne({ userId: req.userId, name: item.name });
      if (food) {
        food.amount += item.amount;
        await food.save();
      } else {
        await FoodItem.create({ userId: req.userId, name: item.name, category: 'Other', amount: item.amount, unit: item.unit });
      }
      await History.create({ userId: req.userId, actionType: 'Bought', itemName: item.name, amount: item.amount, unit: item.unit });
      
    } else {
      // Odznaczono -> Odejmij z lodówki i usuń ostatni wpis z historii
      let food = await FoodItem.findOne({ userId: req.userId, name: item.name });
      if (food && food.amount >= item.amount) {
        food.amount -= item.amount;
        await food.save();
      }
      await History.findOneAndDelete({ userId: req.userId, actionType: 'Bought', itemName: item.name }).sort({createdAt: -1});
    }

    res.status(200).json(list);
  } catch (error) {
    res.status(500).json({ message: 'Error updating item status' });
  }
};