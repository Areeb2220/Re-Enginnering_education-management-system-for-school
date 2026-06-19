import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Student from './models/Student.js';
import Teacher from './models/Teacher.js';

dotenv.config();

const students = [
  { legacyId: 'GR-2026-7234', firstName: 'Maryam', lastName: 'Ahmed', dob: '2010-05-12', gender: 'Female', religion: 'Islam', bloodGroup: 'O+', className: 'Grade 7', section: 'A', community: 'Memon', shift: 'Morning', grade: 'Grade 7' },
  { legacyId: 'GR-2026-8521', firstName: 'Ali', lastName: 'Hassan', dob: '2011-08-22', gender: 'Male', religion: 'Islam', bloodGroup: 'B+', className: 'Grade 6', section: 'B', community: 'Other', shift: 'Morning', grade: 'Grade 6' },
  { legacyId: 'GR-2026-9063', firstName: 'Hanzla', lastName: 'Bawani', dob: '2013-02-15', gender: 'Male', religion: 'Islam', bloodGroup: 'A+', className: 'Grade 4', section: 'A', community: 'Memon', shift: 'Afternoon', grade: 'Grade 4' },
  { legacyId: 'GR-2025-0089', firstName: 'Fatima', lastName: 'Khan', dob: '2009-11-05', gender: 'Female', religion: 'Islam', bloodGroup: 'AB+', className: 'Grade 8', section: 'C', community: 'Other', shift: 'Morning', grade: 'Grade 8' },
  { legacyId: 'GR-2025-0142', firstName: 'Owais', lastName: 'Zakir', dob: '2012-04-18', gender: 'Male', religion: 'Islam', bloodGroup: 'O-', className: 'Grade 5', section: 'A', community: 'Memon', shift: 'Afternoon', grade: 'Grade 5' },
  { legacyId: 'GR-2026-1122', firstName: 'Ayesha', lastName: 'Tariq', dob: '2010-09-30', gender: 'Female', religion: 'Islam', bloodGroup: 'B-', className: 'Grade 7', section: 'B', community: 'Memon', shift: 'Morning', grade: 'Grade 7' },
  { legacyId: 'GR-2026-3344', firstName: 'Zainab', lastName: 'Raza', dob: '2008-01-20', gender: 'Female', religion: 'Islam', bloodGroup: 'A-', className: 'Grade 9', section: 'A', community: 'Other', shift: 'Afternoon', grade: 'Grade 9' },
  { legacyId: 'GR-2026-5566', firstName: 'Omar', lastName: 'Farooq', dob: '2009-07-11', gender: 'Male', religion: 'Islam', bloodGroup: 'O+', className: 'Grade 8', section: 'B', community: 'Memon', shift: 'Morning', grade: 'Grade 8' },
  { legacyId: 'GR-2026-7788', firstName: 'Sara', lastName: 'Imran', dob: '2014-03-25', gender: 'Female', religion: 'Islam', bloodGroup: 'B+', className: 'Grade 3', section: 'A', community: 'Other', shift: 'Morning', grade: 'Grade 3' },
  { legacyId: 'GR-2026-9900', firstName: 'Bilal', lastName: 'Saeed', dob: '2013-12-10', gender: 'Male', religion: 'Islam', bloodGroup: 'AB-', className: 'Grade 4', section: 'C', community: 'Memon', shift: 'Afternoon', grade: 'Grade 4' }
];

const teachers = [
  { legacyId: 'EMP-101', firstName: 'Ahmed', lastName: 'Alam', dob: '1985-02-09', gender: 'Male', religion: 'Islam', bloodGroup: 'A+', username: 'ahmed.alam', email: 'ahmed@gmail.com', password: 'password123', teachingSubject: 'Mathematics', qualifications: ['M.Sc'], skills: ['Problem Solving'], primaryAddress: 'Karachi, Pakistan', emergencyContact: { name: 'Alam (Father)', phone: '03213345678' } },
  { legacyId: 'EMP-102', firstName: 'Owais', lastName: 'Zakir', dob: '1988-10-02', gender: 'Male', religion: 'Islam', bloodGroup: 'O+', username: 'owais.zakir', email: 'owaisZakir88@gmail.com', password: 'password123', teachingSubject: 'Physics', qualifications: ['M.A.'], skills: ['Problem Solving'], primaryAddress: 'Lahore, Pakistan', emergencyContact: { name: 'cc (Other)', phone: '3411153627' } },
  { legacyId: 'EMP-103', firstName: 'Umair', lastName: 'Aslam', dob: '1990-03-10', gender: 'Male', religion: 'Islam', bloodGroup: 'A+', username: 'umair.aslam', email: 'umair1@gmail.com', password: 'password123', teachingSubject: 'Chemistry', qualifications: ['B.Sc'], skills: ['Laboratory Management'], primaryAddress: 'Islamabad, Pakistan', emergencyContact: { name: 'Aslam (Father)', phone: '03001234567' } },
  { legacyId: 'EMP-104', firstName: 'Sana', lastName: 'Rizvi', dob: '1992-06-15', gender: 'Female', religion: 'Islam', bloodGroup: 'B+', username: 'sana.rizvi', email: 'sana.rizvi@gmail.com', password: 'password123', teachingSubject: 'English Literature', qualifications: ['M.A. English'], skills: ['Creative Writing'], primaryAddress: 'Karachi, Pakistan', emergencyContact: { name: 'Rizvi (Brother)', phone: '03339876543' } },
  { legacyId: 'EMP-105', firstName: 'Zahra', lastName: 'Batool', dob: '1987-11-20', gender: 'Female', religion: 'Islam', bloodGroup: 'O-', username: 'zahra.batool', email: 'zahra.b@gmail.com', password: 'password123', teachingSubject: 'Biology', qualifications: ['Ph.D Biology'], skills: ['Research'], primaryAddress: 'Lahore, Pakistan', emergencyContact: { name: 'Hussain (Spouse)', phone: '03115556667' } },
  { legacyId: 'EMP-106', firstName: 'Usman', lastName: 'Sheikh', dob: '1984-08-05', gender: 'Male', religion: 'Islam', bloodGroup: 'AB+', username: 'usman.sheikh', email: 'usman.s@gmail.com', password: 'password123', teachingSubject: 'Computer Science', qualifications: ['MS CS'], skills: ['Programming', 'Database Management'], primaryAddress: 'Karachi, Pakistan', emergencyContact: { name: 'Sheikh (Father)', phone: '03451122334' } },
  { legacyId: 'EMP-107', firstName: 'Nida', lastName: 'Yasir', dob: '1995-01-25', gender: 'Female', religion: 'Islam', bloodGroup: 'A-', username: 'nida.yasir', email: 'nida.y@gmail.com', password: 'password123', teachingSubject: 'History', qualifications: ['B.A. History'], skills: ['Public Speaking'], primaryAddress: 'Islamabad, Pakistan', emergencyContact: { name: 'Yasir (Spouse)', phone: '03224445556' } },
  { legacyId: 'EMP-108', firstName: 'Kamran', lastName: 'Akmal', dob: '1982-12-12', gender: 'Male', religion: 'Islam', bloodGroup: 'B-', username: 'kamran.akmal', email: 'kamran.a@gmail.com', password: 'password123', teachingSubject: 'Physical Education', qualifications: ['B.P.Ed'], skills: ['Coaching', 'First Aid'], primaryAddress: 'Lahore, Pakistan', emergencyContact: { name: 'Akmal (Brother)', phone: '03009998887' } },
  { legacyId: 'EMP-109', firstName: 'Maliha', lastName: 'Lodhi', dob: '1989-05-18', gender: 'Female', religion: 'Islam', bloodGroup: 'O+', username: 'maliha.lodhi', email: 'maliha.l@gmail.com', password: 'password123', teachingSubject: 'Geography', qualifications: ['M.Sc Geography'], skills: ['Cartography'], primaryAddress: 'Karachi, Pakistan', emergencyContact: { name: 'Lodhi (Father)', phone: '03337776665' } },
  { legacyId: 'EMP-110', firstName: 'Fahad', lastName: 'Mustafa', dob: '1991-09-08', gender: 'Male', religion: 'Islam', bloodGroup: 'A+', username: 'fahad.mustafa', email: 'fahad.m@gmail.com', password: 'password123', teachingSubject: 'Art', qualifications: ['B.F.A'], skills: ['Painting', 'Sculpture'], primaryAddress: 'Islamabad, Pakistan', emergencyContact: { name: 'Mustafa (Father)', phone: '03458889990' } }
];

async function seedDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data to avoid duplicates if run multiple times
    await Student.deleteMany({});
    await Teacher.deleteMany({});
    console.log('Cleared existing students and teachers');

    await Student.insertMany(students);
    console.log(`Inserted ${students.length} students`);

    await Teacher.insertMany(teachers);
    console.log(`Inserted ${teachers.length} teachers`);

    console.log('Database seeding complete!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDB();
