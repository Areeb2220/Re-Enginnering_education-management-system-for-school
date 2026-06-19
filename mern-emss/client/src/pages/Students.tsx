import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit2, Trash2, Search, X } from 'lucide-react';
import StudentFormModal from '../components/StudentFormModal';

export default function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [selectedStudent, setSelectedStudent] = useState<any>(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await axios.get('http://localhost:5001/api/students');
      setStudents(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this student?')) return;
    try {
      await axios.delete(`http://localhost:5001/api/students/${id}`);
      fetchStudents();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (student: any) => {
    setEditingId(student._id);
    setSelectedStudent(student);
    setShowModal(true);
  };

  const handleSubmit = async (payload: any) => {
    try {
      if (editingId) {
        await axios.put(`http://localhost:5001/api/students/${editingId}`, payload);
      } else {
        await axios.post('http://localhost:5001/api/students', payload);
      }
      
      setShowModal(false);
      setEditingId(null);
      setSelectedStudent(null);
      fetchStudents();
    } catch (err: any) {
      alert(`Error: ${err.response?.data?.message || err.message}`);
      console.error(err);
    }
  };

  return (
    <div className="p-8 h-full flex flex-col relative">
      <header className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Student Directory</h1>
          <p className="text-slate-500 mt-1">Manage enrollments and student information.</p>
        </div>
        <button 
          onClick={() => {
            setEditingId(null);
            setSelectedStudent(null);
            setShowModal(true);
          }}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-medium flex items-center space-x-2 transition-all shadow-sm shadow-indigo-600/30">
          <Plus className="w-5 h-5" />
          <span>Add Student</span>
        </button>
      </header>

      <div className="bg-white flex-1 rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="py-4 px-6 font-semibold text-slate-600 text-sm uppercase tracking-wider">ID</th>
                <th className="py-4 px-6 font-semibold text-slate-600 text-sm uppercase tracking-wider">Name</th>
                <th className="py-4 px-6 font-semibold text-slate-600 text-sm uppercase tracking-wider">Grade</th>
                <th className="py-4 px-6 font-semibold text-slate-600 text-sm uppercase tracking-wider">Contact</th>
                <th className="py-4 px-6 font-semibold text-slate-600 text-sm uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr><td colSpan={5} className="py-8 text-center text-slate-500">Loading records...</td></tr>
              ) : students.length === 0 ? (
                <tr><td colSpan={5} className="py-12 text-center text-slate-500 italic">No students found.</td></tr>
              ) : students.map((student: any) => (
                <tr key={student._id} className="hover:bg-indigo-50/30 transition-colors group">
                  <td className="py-4 px-6 text-sm text-slate-500 font-mono">{student.legacyId}</td>
                  <td className="py-4 px-6 text-sm font-medium text-slate-900">{student.firstName} {student.lastName}</td>
                  <td className="py-4 px-6 text-sm text-slate-600">
                    <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-medium">Class {student.grade}</span>
                  </td>
                  <td className="py-4 px-6 text-sm text-slate-600">
                    {student.parentId ? 'Linked' : 'No Parent'}
                  </td>
                  <td className="py-4 px-6 text-sm text-right space-x-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => handleEdit(student)} className="text-indigo-600 hover:text-indigo-900 p-2 hover:bg-indigo-50 rounded-lg transition-colors"><Edit2 className="w-4 h-4" /></button>
                    <button onClick={() => handleDelete(student._id)} className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <StudentFormModal 
        isOpen={showModal} 
        onClose={() => { setShowModal(false); setEditingId(null); setSelectedStudent(null); }} 
        onSubmit={handleSubmit} 
        initialData={selectedStudent} 
      />
    </div>
  );
}
