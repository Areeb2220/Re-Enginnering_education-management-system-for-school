import Result from '../models/Result.js';

export const getResults = async (req, res) => {
  try {
    const results = await Result.find().populate('studentId').sort({ createdAt: -1 });
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createResult = async (req, res) => {
  const result = new Result(req.body);
  try {
    const newResult = await result.save();
    res.status(201).json(newResult);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const updateResult = async (req, res) => {
  try {
    const updatedResult = await Result.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedResult) return res.status(404).json({ message: 'Result not found' });
    res.json(updatedResult);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const deleteResult = async (req, res) => {
  try {
    const result = await Result.findByIdAndDelete(req.params.id);
    if (!result) return res.status(404).json({ message: 'Result not found' });
    res.json({ message: 'Result deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
