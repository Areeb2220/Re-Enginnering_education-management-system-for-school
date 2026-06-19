import mongoose from 'mongoose';

const teacherSchema = new mongoose.Schema({
  legacyId: { type: String, required: true, unique: true }, // Auto-generated EMP ID
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  dob: { type: Date, required: true },
  gender: { type: String },
  religion: { type: String },
  bloodGroup: { type: String },
  
  // User Account
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // Plaintext for demo, hash in real app

  // Academic Details & Skills
  degrees: [{ type: String }],
  qualifications: [{ type: String }],
  skills: [{ type: String }],

  // Emergency Contact
  emergencyContact: {
    name: { type: String, required: true },
    relationship: { type: String },
    phone: { type: String, required: true }
  },

  // Addresses
  primaryAddress: { type: String, required: true },
  secondaryAddress: { type: String },
  
  // Keep legacy fields optional to avoid breaking existing data
  contact: { type: String },
  teachingSubject: { type: String }

}, { timestamps: true });

export default mongoose.model('Teacher', teacherSchema);
