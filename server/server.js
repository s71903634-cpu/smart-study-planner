import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import auth from './routes/auth.js';
import sessions from './routes/sessions.js';
import { fileURLToPath } from 'url';

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());
app.use('/api/auth', auth);
app.use('/api/sessions', sessions);

const dist = fileURLToPath(new URL('../client/dist', import.meta.url));
app.use(express.static(dist));
app.get(/^(?!\/api).*/, (req, res) => res.sendFile(dist + '/index.html'));

app.use((err, req, res, next) => {
  const bad = ['ValidationError', 'CastError'].includes(err.name);
  res.status(bad ? 400 : 500).json({ message: bad ? err.message : 'Server error' });
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => app.listen(process.env.PORT || 5000, () => console.log('Server running')))
  .catch(e => { console.error(e.message); process.exit(1); });
