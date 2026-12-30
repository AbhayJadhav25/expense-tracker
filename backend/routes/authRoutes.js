import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
const router = Router();
const text = v => (typeof v === 'string' ? v.trim() : '');

router.post('/signup', async (req, res) => {
  const name = text(req.body?.name), email = text(req.body?.email).toLowerCase();
  const { password, confirmPassword } = req.body ?? {};
  let message;
  if (!name || !email || !password || !confirmPassword) message = 'All fields are required';
  else if (!/^\S+@\S+\.\S+$/.test(email)) message = 'Enter a valid email';
  else if (typeof password !== 'string' || password.length < 6) message = 'Password needs at least 6 characters';
  else if (password !== confirmPassword) message = 'Passwords do not match';
  if (message) return res.status(400).json({ message });
  if (await User.exists({ email })) return res.status(409).json({ message: 'Email is already registered' });
  await User.create({ name, email, password: await bcrypt.hash(password, 10) });
  res.status(201).json({ message: 'Account created' });
});

router.post('/login', async (req, res) => {
  const email = text(req.body?.email).toLowerCase(), password = req.body?.password;
  if (!email || typeof password !== 'string' || !password) return res.status(400).json({ message: 'Email and password are required' });
  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ message: 'Invalid email or password' });
  res.json({ token: jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1d' }), name: user.name });
});
export default router;
