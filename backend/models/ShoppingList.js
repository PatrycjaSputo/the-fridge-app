import mongoose from 'mongoose';

// single element
const listItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  amount: { type: Number, required: true },
  unit: { type: String, required: true },
  done: { type: Boolean, default: false } // Checkbox
});

// whole list
const shoppingListSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, default: Date.now },
  items: [listItemSchema] // Tablica elementów
}, { timestamps: true });

export default mongoose.model('ShoppingList', shoppingListSchema);