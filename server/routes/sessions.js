import { Router } from 'express';
import jwt from 'jsonwebtoken';
import Session from '../models/StudySession.js';

const router = Router();

router.use((req, res, next) => {
  try {
    const token = req.headers.authorization.split(' ')[1];
    req.userId = jwt.verify(token, process.env.JWT_SECRET).id;
    next();
  } catch { res.status(401).json({ message: 'Please login' }); }
});

const pick = body => Object.fromEntries(
  ['subject', 'topic', 'studyDate', 'duration', 'reminderTime', 'status']
    .filter(k => body[k] !== undefined).map(k => [k, body[k]]));
const wrap = fn => (req, res, next) => fn(req, res).catch(next);
const mine = req => ({ _id: req.params.id, user: req.userId });
const send = (res, doc) => doc ? res.json(doc) : res.status(404).json({ message: 'Not found' });

router.get('/', wrap(async (req, res) =>
  res.json(await Session.find({ user: req.userId }).sort({ studyDate: 1, reminderTime: 1 }))));
router.get('/:id', wrap(async (req, res) => send(res, await Session.findOne(mine(req)))));
router.post('/', wrap(async (req, res) =>
  res.status(201).json(await Session.create({ ...pick(req.body), user: req.userId }))));
router.put('/:id', wrap(async (req, res) =>
  send(res, await Session.findOneAndUpdate(mine(req), pick(req.body), { new: true, runValidators: true }))));
router.delete('/:id', wrap(async (req, res) => send(res, await Session.findOneAndDelete(mine(req)))));

export default router;
