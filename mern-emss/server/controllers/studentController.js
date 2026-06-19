import Student from '../models/Student.js';
import Parent from '../models/Parent.js';

export const getStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createStudent = async (req, res) => {
  try {
    let parentId = req.body.parentId;
    
    // If we receive new parent data, create the parent first
    if (req.body.parentData) {
      const parent = new Parent(req.body.parentData);
      const savedParent = await parent.save();
      parentId = savedParent._id;
    }

    const studentData = { ...req.body };
    if (parentId) studentData.parentId = parentId;

    const student = new Student(studentData);
    const newStudent = await student.save();
    res.status(201).json(newStudent);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const updateStudent = async (req, res) => {
  try {
    let parentId = req.body.parentId;
    
    if (req.body.parentData) {
      const parent = new Parent(req.body.parentData);
      const savedParent = await parent.save();
      parentId = savedParent._id;
    }

    const updateData = { ...req.body };
    if (parentId) updateData.parentId = parentId;

    const updatedStudent = await Student.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!updatedStudent) return res.status(404).json({ message: 'Student not found' });
    res.json(updatedStudent);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json({ message: 'Student deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
