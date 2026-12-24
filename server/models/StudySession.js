import mongoose from 'mongoose';

export default mongoose.model('StudySession', new mongoose.Schema({
  subject: { type: String, required: true, trim: true },
  topic: { type: String, required: true, trim: true },
  studyDate: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ },
  duration: { type: Number, required: true, min: 1 },
  reminderTime: { type: String, required: true, match: /^\d{2}:\d{2}$/ },
  status: { type: String, enum: ['Pending', 'Completed'], default: 'Pending' },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true }));
