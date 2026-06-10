import mongoose from 'mongoose';

const historySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  actionType: { 
    type: String, 
    enum: ['Eaten', 'Bought', 'Wasted'], // Pozwala tylko na te 3 wartości
    required: true 
  },
  itemName: { type: String, required: true },
  amount: { type: Number, required: true },
  unit: { type: String, required: true }
}, { timestamps: true }); // Zapewni nam datę dodania

export default mongoose.model('History', historySchema);