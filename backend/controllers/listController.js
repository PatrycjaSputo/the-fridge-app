import ShoppingList from '../models/ShoppingList.js';

// Pobieranie wszystkich list zalogowanego użytkownika
export const getLists = async (req, res) => {
  try {
    const lists = await ShoppingList.find({ userId: req.userId }).sort({ date: -1 }); // Sortowanie: najnowsze na górze
    res.status(200).json(lists);
  } catch (error) {
    res.status(500).json({ message: 'Błąd pobierania list' });
  }
};

// Dodawanie nowej pustej listy
export const createList = async (req, res) => {
  try {
    const newList = new ShoppingList({ userId: req.userId });
    await newList.save();
    res.status(201).json(newList);
  } catch (error) {
    res.status(500).json({ message: 'Błąd tworzenia listy' });
  }
};

// Dodawanie produktu do konkretnej listy
export const addItemToList = async (req, res) => {
  try {
    const { listId } = req.params;
    const { name, amount, unit } = req.body;
    
    const list = await ShoppingList.findOne({ _id: listId, userId: req.userId });
    if (!list) return res.status(404).json({ message: 'Lista nie znaleziona' });

    list.items.push({ name, amount, unit });
    await list.save();
    res.status(200).json(list);
  } catch (error) {
    res.status(500).json({ message: 'Błąd dodawania przedmiotu' });
  }
};

// Odhaczanie produktu (Checkbox)
export const toggleItemStatus = async (req, res) => {
  try {
    const { listId, itemId } = req.params;
    
    const list = await ShoppingList.findOne({ _id: listId, userId: req.userId });
    if (!list) return res.status(404).json({ message: 'Lista nie znaleziona' });

    // Znajdź konkretny element i odwróć jego status (true/false)
    const item = list.items.id(itemId);
    item.done = !item.done;
    
    await list.save();
    res.status(200).json(list);
  } catch (error) {
    res.status(500).json({ message: 'Błąd aktualizacji przedmiotu' });
  }
};