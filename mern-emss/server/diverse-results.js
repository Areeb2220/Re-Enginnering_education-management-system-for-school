import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Result from './models/Result.js';

dotenv.config();

// Pre-defined subject score profiles to distribute A+, B+, C+, F+, and F grades.
const scoreProfiles = [
  { english1: 90, math: 90, science: 90, gpa: 'A+', passed: true }, // 90%
  { english1: 78, math: 75, science: 75, gpa: 'B+', passed: true }, // 76%
  { english1: 65, math: 60, science: 60, gpa: 'C+', passed: true }, // 62%
  { english1: 35, math: 33, science: 34, gpa: 'F+', passed: false }, // 34%
  { english1: 20, math: 20, science: 20, gpa: 'F', passed: false }   // 20%
];

async function updateDbResults() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const results = await Result.find();
    console.log(`Found ${results.length} result records to update.`);

    if (results.length === 0) {
      console.log('No results records found in the database.');
      process.exit(0);
    }

    let updatedCount = 0;
    for (let i = 0; i < results.length; i++) {
      const record = results[i];
      const profile = scoreProfiles[i % scoreProfiles.length];

      record.english1 = profile.english1;
      record.math = profile.math;
      record.science = profile.science;
      record.total = profile.english1 + profile.math + profile.science;
      record.gpa = profile.gpa;
      record.passed = profile.passed;

      console.log(`Updating record ${record._id}: Total=${record.total} (${Math.round(record.total / 3)}%), GPA=${record.gpa}, Passed=${record.passed}`);
      await record.save();
      updatedCount++;
    }

    console.log(`Successfully updated ${updatedCount} results records with diverse grades (A+, B+, C+, F+).`);
    process.exit(0);
  } catch (error) {
    console.error('Error updating results database:', error);
    process.exit(1);
  }
}

updateDbResults();
