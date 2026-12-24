import { Router } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = Router();
const reply = user => ({
  token: jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' }),
  name: user.name
});

router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (typeof password !== 'string' || password.length < 6)
      return res.status(400).json({ message: 'Password needs 6 or more characters' });
    const user = await User.create({ name, email, password: await bcrypt.hash(password, 10) });
    res.status(201).json(reply(user));
  } catch (e) {
    if (e.code === 11000) return res.status(400).json({ message: 'Email already registered' });
    next(e);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: String(email).toLowerCase().trim() });
    if (!user || !(await bcrypt.compare(String(password), user.password)))
      return res.status(401).json({ message: 'Invalid email or password' });
    res.json(reply(user));
  } catch (e) { next(e); }
});

export default router;
