import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import studentRoutes from './routes/studentRoutes.js';
import teacherRoutes from './routes/teacherRoutes.js';
import resultRoutes from './routes/resultRoutes.js';
import parentRoutes from './routes/parentRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-memory store fallback when MongoDB is offline
const memStore = {
  Student: [
    { _id: 's1', firstName: 'Areeb', lastName: 'Khan', email: 'areeb@example.com', community: 'General', shift: 'Morning', status: 'Active', createdAt: new Date() }
  ],
  Teacher: [
    { _id: 't1', firstName: 'Jane', lastName: 'Smith', email: 'jane.smith@example.com', subject: 'Mathematics', phone: '123-456-7890', createdAt: new Date() }
  ],
  Parent: [],
  Result: []
};

function setupMemoryDbFallback() {
  console.log('Registering Mongoose model memory fallbacks...');

  mongoose.Model.find = function() {
    const modelName = this.modelName;
    if (!memStore[modelName]) memStore[modelName] = [];
    const query = {
      sort: () => query,
      exec: async () => memStore[modelName]
    };
    query.then = (onResolve) => query.exec().then(onResolve);
    return query;
  };
  
  mongoose.Model.findById = function(id) {
    const modelName = this.modelName;
    if (!memStore[modelName]) memStore[modelName] = [];
    const item = memStore[modelName].find(i => String(i._id) === String(id));
    const query = {
      exec: async () => item
    };
    query.then = (onResolve) => query.exec().then(onResolve);
    return query;
  };

  mongoose.Model.findByIdAndUpdate = function(id, update, options) {
    const modelName = this.modelName;
    if (!memStore[modelName]) memStore[modelName] = [];
    const index = memStore[modelName].findIndex(i => String(i._id) === String(id));
    let item = null;
    if (index !== -1) {
      memStore[modelName][index] = { ...memStore[modelName][index], ...update };
      item = memStore[modelName][index];
    }
    const query = {
      exec: async () => item
    };
    query.then = (onResolve) => query.exec().then(onResolve);
    return query;
  };

  mongoose.Model.findByIdAndDelete = function(id) {
    const modelName = this.modelName;
    if (!memStore[modelName]) memStore[modelName] = [];
    const index = memStore[modelName].findIndex(i => String(i._id) === String(id));
    let item = null;
    if (index !== -1) {
      item = memStore[modelName][index];
      memStore[modelName].splice(index, 1);
    }
    const query = {
      exec: async () => item
    };
    query.then = (onResolve) => query.exec().then(onResolve);
    return query;
  };

  mongoose.Model.prototype.save = async function() {
    const modelName = this.constructor.modelName;
    if (!memStore[modelName]) memStore[modelName] = [];
    if (!this._id) this._id = 'mock_' + Math.random().toString(36).substr(2, 9);
    
    const obj = this.toObject ? this.toObject() : this;
    if (!obj._id) obj._id = this._id;
    memStore[modelName].push(obj);
    return obj;
  };
}

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => {
    console.error('MongoDB connection error. Enabling In-Memory Fallback DB:', err.message);
    setupMemoryDbFallback();
  });

// Routes
app.use('/api/students', studentRoutes);
app.use('/api/teachers', teacherRoutes);
app.use('/api/results', resultRoutes);
app.use('/api/parents', parentRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'School Management System API is running' });
});

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

export default app;
