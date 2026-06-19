import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  legacyId: { type: String, required: true, unique: true }, // Roll Number
  firstName: { type: String, required: true },
  lastName: { type: String, required: true }, // Surname
  dob: { type: Date, required: true },
  gender: { type: String, required: true },
  grade: { type: String, required: true }, // Class
  section: { type: String, required: true },
  shift: { type: String, required: true },
  community: { type: String, required: true },
  discount: { type: Number, default: 0 },
  address: { type: String },
  
  // Link to Parent
  parentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Parent' },

  // Emergency Contact
  emergencyContact: {
    name: { type: String },
    relationship: { type: String },
    phone: { type: String }
  },

  enrolled: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model('Student', studentSchema);
