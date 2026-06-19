import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Student from './models/Student.js';

dotenv.config();

const sampleStudents = [
  { legacyId: '001', firstName: 'John', lastName: 'Doe', grade: 12, age: 18, contact: '(555) 123-4567', address: '12 Main St', dob: new Date('1986-05-12'), enrolled: true },
  { legacyId: '002', firstName: 'Jane', lastName: 'Smith', grade: 11, age: 17, contact: '(555) 234-5678', address: '45 Oak Ave', dob: new Date('1987-11-03'), enrolled: true },
  { legacyId: '003', firstName: 'Mike', lastName: 'Brown', grade: 12, age: 18, contact: '(555) 345-6789', address: '78 Pine Rd', dob: new Date('1986-02-20'), enrolled: true },
  { legacyId: '004', firstName: 'Emily', lastName: 'Davis', grade: 10, age: 16, contact: '(555) 456-7890', address: '10 Elm St', dob: new Date('1988-09-15'), enrolled: true },
  { legacyId: '005', firstName: 'Alex', lastName: 'Wilson', grade: 11, age: 17, contact: '(555) 567-8901', address: '23 Cedar Ln', dob: new Date('1987-07-01'), enrolled: true },
  { legacyId: '006', firstName: 'Sarah', lastName: 'Jones', grade: 12, age: 18, contact: '(555) 678-9012', address: '56 Maple St', dob: new Date('1986-01-10'), enrolled: true },
  { legacyId: '007', firstName: 'David', lastName: 'Miller', grade: 9, age: 15, contact: '(555) 789-0123', address: '89 Birch Blvd', dob: new Date('1989-04-22'), enrolled: true },
  { legacyId: '008', firstName: 'Laura', lastName: 'Taylor', grade: 10, age: 16, contact: '(555) 890-1234', address: '34 Spruce Way', dob: new Date('1988-12-05'), enrolled: true },
  { legacyId: '009', firstName: 'Robert', lastName: 'Anderson', grade: 11, age: 17, contact: '(555) 901-2345', address: '67 Walnut Dr', dob: new Date('1987-08-18'), enrolled: true },
  { legacyId: '010', firstName: 'Linda', lastName: 'Thomas', grade: 12, age: 18, contact: '(555) 012-3456', address: '90 Chestnut Ct', dob: new Date('1986-03-30'), enrolled: true },
  { legacyId: '011', firstName: 'James', lastName: 'Jackson', grade: 9, age: 14, contact: '(555) 111-2222', address: '11 Ash Pl', dob: new Date('1989-10-14'), enrolled: true },
  { legacyId: '012', firstName: 'Patricia', lastName: 'White', grade: 10, age: 16, contact: '(555) 333-4444', address: '22 Cherry Ln', dob: new Date('1988-06-25'), enrolled: true },
  { legacyId: '013', firstName: 'John', lastName: 'Harris', grade: 11, age: 17, contact: '(555) 555-6666', address: '33 Poplar Rd', dob: new Date('1987-02-11'), enrolled: true },
  { legacyId: '014', firstName: 'Jennifer', lastName: 'Martin', grade: 12, age: 18, contact: '(555) 777-8888', address: '44 Sycamore Dr', dob: new Date('1986-11-28'), enrolled: true },
  { legacyId: '015', firstName: 'Charles', lastName: 'Thompson', grade: 9, age: 15, contact: '(555) 999-0000', address: '55 Willow Ave', dob: new Date('1989-05-09'), enrolled: true },
  { legacyId: '016', firstName: 'Elizabeth', lastName: 'Garcia', grade: 10, age: 16, contact: '(555) 121-2121', address: '66 Dogwood St', dob: new Date('1988-08-03'), enrolled: true },
  { legacyId: '017', firstName: 'Christopher', lastName: 'Martinez', grade: 11, age: 17, contact: '(555) 343-4343', address: '77 Magnolia Cir', dob: new Date('1987-04-16'), enrolled: true },
  { legacyId: '018', firstName: 'Mary', lastName: 'Robinson', grade: 12, age: 18, contact: '(555) 565-6565', address: '88 Cypress Ct', dob: new Date('1986-12-19'), enrolled: true },
  { legacyId: '019', firstName: 'Daniel', lastName: 'Clark', grade: 9, age: 15, contact: '(555) 787-8787', address: '99 Beech Way', dob: new Date('1989-07-27'), enrolled: true },
  { legacyId: '020', firstName: 'Susan', lastName: 'Rodriguez', grade: 10, age: 16, contact: '(555) 909-0909', address: '100 Hickory Ln', dob: new Date('1988-01-08'), enrolled: true }
];

async function migrateData() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB.');

    console.log('Clearing existing students...');
    await Student.deleteMany({});

    console.log('Migrating legacy data...');
    const result = await Student.insertMany(sampleStudents);
    console.log(`Successfully migrated ${result.length} student records from legacy system.`);

    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
}

migrateData();
