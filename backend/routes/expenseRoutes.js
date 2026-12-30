import { Router } from 'express';
import mongoose from 'mongoose';
import protect from '../middleware/authMiddleware.js';
import Expense from '../models/Expense.js';
const router = Router();
router.use(protect);

const input = ({ category, amount, comments = '' } = {}) => {
  const value = Number(amount);
  if (!category || !Number.isFinite(value) || value < 0.01 || typeof comments !== 'string')
    throw Object.assign(new Error('Choose a category and enter a positive amount'), { status: 400 });
  return { category, amount: Math.round(value * 100) / 100, comments };
};
const newest = user => Expense.find({ user }).sort({ createdAt: -1, _id: -1 });
// Matching on owner as well as id stops access to other users' records.
const owned = req => mongoose.isValidObjectId(req.params.id) ? { _id: req.params.id, user: req.userId } : { _id: null };
const found = (res, doc, body = doc) => doc ? res.json(body) : res.status(404).json({ message: 'Expense not found' });

router.get('/summary', async (req, res) => {
  const all = await newest(req.userId).lean();
  const sums = {};
  let paise = 0;
  for (const e of all) {
    const p = Math.round(e.amount * 100);
    paise += p;
    sums[e.category] = (sums[e.category] || 0) + p;
  }
  res.json({
    total: paise / 100, count: all.length, highest: all.reduce((m, e) => Math.max(m, e.amount), 0),
    recent: all.slice(0, 5), byCategory: Object.entries(sums).map(([name, p]) => ({ name, value: p / 100 }))
  });
});
router.get('/', async (req, res) => res.json(await newest(req.userId)));
router.post('/', async (req, res) => res.status(201).json(await Expense.create({ ...input(req.body), user: req.userId })));
router.put('/:id', async (req, res) => found(res, await Expense.findOneAndUpdate(owned(req), input(req.body), { new: true, runValidators: true })));
router.delete('/:id', async (req, res) => found(res, await Expense.findOneAndDelete(owned(req)), { message: 'Deleted' }));
export default router;
