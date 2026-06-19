import mongoose from 'mongoose';

const parentSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  relationship: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  primaryAddress: { type: String, required: true },
  secondaryAddress: { type: String },
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true } // In a real app, we'd hash this
}, { timestamps: true });

export default mongoose.model('Parent', parentSchema);
