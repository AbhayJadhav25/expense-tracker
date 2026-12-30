import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import auth from './routes/authRoutes.js';
import expenses from './routes/expenseRoutes.js';

const { PORT = 5000, MONGO_URI, JWT_SECRET } = process.env;
if (!MONGO_URI || !JWT_SECRET) { console.error('Set MONGO_URI and JWT_SECRET in backend/.env'); process.exit(1); }
const app = express();
app.use(express.json({ limit: '20kb' }));
app.use('/api/auth', auth);
app.use('/api/expenses', expenses);
app.use('/api', (req, res) => res.status(404).json({ message: 'Route not found' }));
app.use((err, req, res, next) => {
  const status = err.name === 'ValidationError' ? 400 : err.code === 11000 ? 409 : err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({ message: status === 409 ? 'Email is already registered' : status === 500 ? 'Server error' : err.message });
});
try { await mongoose.connect(MONGO_URI); app.listen(PORT, () => console.log(`API on http://localhost:${PORT}`)); }
catch (e) { console.error('MongoDB connection failed:', e.message); process.exit(1); }
