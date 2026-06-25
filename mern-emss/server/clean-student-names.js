import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Student from './models/Student.js';

dotenv.config();

const firstNames = [
  'Zain', 'Sara', 'Amina', 'Yousuf', 'Ayesha', 'Bilal', 'Fatima', 
  'Mustafa', 'Hania', 'Rayyan', 'Daniya', 'Saad', 'Eshaal', 'Haris', 
  'Zoya', 'Taha', 'Hiba', 'Ibrahim', 'Eman', 'Ali', 'Zarrar', 
  'Fiza', 'Hadi', 'Mariam', 'Yasmin', 'Kamil', 'Nadia', 'Farhan'
];

const lastNames = [
  'Khan', 'Ahmed', 'Ali', 'Siddiqui', 'Shah', 'Rahman', 'Farooq', 
  'Qureshi', 'Iqbal', 'Malik', 'Hassan', 'Raza', 'Sheikh', 'Bukhari', 'Zaidi'
];

async function cleanStudentNames() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Find all students with 'GPAStudent' in their first name
    const students = await Student.find({ firstName: { $regex: 'GPAStudent', $options: 'i' } });
    console.log(`Found ${students.length} students with test placeholder names.`);

    if (students.length === 0) {
      console.log('No placeholder students found.');
      process.exit(0);
    }

    let updatedCount = 0;
    for (let i = 0; i < students.length; i++) {
      const student = students[i];
      
      // Select a name deterministically or semi-randomly using index/hash to prevent identical duplicates
      const firstIdx = (i + student.legacyId.charCodeAt(student.legacyId.length - 1)) % firstNames.length;
      const lastIdx = (i + student.legacyId.charCodeAt(0)) % lastNames.length;

      const newFirstName = firstNames[firstIdx];
      const newLastName = lastNames[lastIdx];

      console.log(`Updating student ID ${student._id} (${student.firstName} ${student.lastName}) -> (${newFirstName} ${newLastName})`);

      student.firstName = newFirstName;
      student.lastName = newLastName;
      await student.save();
      updatedCount++;
    }

    console.log(`Successfully cleaned and updated ${updatedCount} student records with professional names.`);
    process.exit(0);
  } catch (error) {
    console.error('Error cleaning student names:', error);
    process.exit(1);
  }
}

cleanStudentNames();
