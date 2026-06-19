import mongoose from 'mongoose';

const resultSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  term: { type: String, required: true },
  english1: { type: Number, default: 0 },
  english2: { type: Number, default: 0 },
  bengali1: { type: Number, default: 0 },
  bengali2: { type: Number, default: 0 },
  math: { type: Number, default: 0 },
  science: { type: Number, default: 0 },
  socialScience: { type: Number, default: 0 },
  total: { type: Number, required: true },
  gpa: { type: String, required: true },
  passed: { type: Boolean, required: true }
}, { timestamps: true });

export default mongoose.model('Result', resultSchema);
