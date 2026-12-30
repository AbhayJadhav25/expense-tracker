import mongoose from 'mongoose';
export const categories = ['Food', 'Travel', 'Shopping', 'Bills', 'Healthcare', 'Entertainment', 'Others'];
export default mongoose.model('Expense', new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  category: { type: String, required: true, enum: categories },
  amount: { type: Number, required: true, min: [0.01, 'Amount must be positive'] },
  comments: { type: String, trim: true, maxlength: 200, default: '' }
}, { timestamps: true }));
