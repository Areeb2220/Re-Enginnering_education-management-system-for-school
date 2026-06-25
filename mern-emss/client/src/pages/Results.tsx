import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FileSignature, Calculator, Trash2, X, Edit2 } from 'lucide-react';

export default function Results() {
  const [results, setResults] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    studentId: '', term: 'First Term', english1: 0, math: 0, science: 0
  });

  useEffect(() => {
    fetchResults();
    fetchStudents();
  }, []);

  const fetchResults = async () => {
    try {
      const res = await axios.get('http://localhost:5001/api/results');
      setResults(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchStudents = async () => {
    try {
      const res = await axios.get('http://localhost:5001/api/students');
      setStudents(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this result?')) return;
    try {
      await axios.delete(`http://localhost:5001/api/results/${id}`);
      fetchResults();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (resData: any) => {
    setFormData({
      studentId: resData.studentId?._id || '',
      term: resData.term,
      english1: resData.english1 || 0,
      math: resData.math || 0,
      science: resData.science || 0
    });
    setEditingId(resData._id);
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Replicate legacy VB6 GPA Logic
    const total = Number(formData.english1) + Number(formData.math) + Number(formData.science);
    const avg = total / 3;
    let gpa = 'F';
    let passed = false;

    if (avg >= 85) { gpa = 'A+'; passed = true; }
    else if (avg >= 75) { gpa = 'B+'; passed = true; }
    else if (avg >= 60) { gpa = 'C+'; passed = true; }
    else if (avg >= 33) { gpa = 'F+'; passed = false; }
    else { gpa = 'F'; passed = false; }

    try {
      const payload = { ...formData, total, gpa, passed };
      if (editingId) {
        await axios.put(`http://localhost:5001/api/results/${editingId}`, payload);
      } else {
        await axios.post('http://localhost:5001/api/results', payload);
      }
      setShowModal(false);
      setEditingId(null);
      fetchResults();
    } catch (err: any) {
      alert(`Error: ${err.response?.data?.message || err.message}`);
      console.error(err);
    }
  };

  return (
    <div className="p-8 h-full flex flex-col relative">
      <header className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Results Manager</h1>
          <p className="text-slate-500 mt-1">Calculate and manage term results for Five/Six formats.</p>
        </div>
        <button 
          onClick={() => {
            setFormData({ studentId: '', term: 'First Term', english1: 0, math: 0, science: 0 });
            setEditingId(null);
            setShowModal(true);
          }}
          className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-xl font-medium flex items-center space-x-2 transition-all shadow-sm shadow-purple-600/30">
          <Calculator className="w-5 h-5" />
          <span>New GPA Calculation</span>
        </button>
      </header>

      <div className="bg-white flex-1 rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="py-4 px-6 font-semibold text-slate-600 text-sm uppercase tracking-wider">Student</th>
                <th className="py-4 px-6 font-semibold text-slate-600 text-sm uppercase tracking-wider">Term</th>
                <th className="py-4 px-6 font-semibold text-slate-600 text-sm uppercase tracking-wider text-center">Percentage</th>
                <th className="py-4 px-6 font-semibold text-slate-600 text-sm uppercase tracking-wider text-center">GPA</th>
                <th className="py-4 px-6 font-semibold text-slate-600 text-sm uppercase tracking-wider text-center">Status</th>
                <th className="py-4 px-6 font-semibold text-slate-600 text-sm uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr><td colSpan={6} className="py-8 text-center text-slate-500">Loading records...</td></tr>
              ) : results.length === 0 ? (
                <tr><td colSpan={6} className="py-12 text-center text-slate-500 italic">No results calculated yet.</td></tr>
              ) : results.map((res: any) => (
                <tr key={res._id} className="hover:bg-purple-50/30 transition-colors">
                  <td className="py-4 px-6 text-sm font-medium text-slate-900">{res.studentId?.firstName} {res.studentId?.lastName}</td>
                  <td className="py-4 px-6 text-sm text-slate-600">{res.term}</td>
                  <td className="py-4 px-6 text-sm text-slate-600 text-center font-mono">{Math.round(res.total / 3)}%</td>
                  <td className="py-4 px-6 text-sm font-bold text-slate-800 text-center">{res.gpa}</td>
                  <td className="py-4 px-6 text-sm text-center">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${res.passed ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                      {res.passed ? 'Pass' : 'Fail'}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-sm text-right opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => handleEdit(res)} className="text-indigo-600 hover:text-indigo-900 p-2 hover:bg-indigo-50 rounded-lg transition-colors"><Edit2 className="w-4 h-4" /></button>
                    <button onClick={() => handleDelete(res._id)} className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h2 className="text-xl font-bold text-slate-800">{editingId ? 'Edit Result' : 'Calculate Results'}</h2>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600"><X className="w-6 h-6" /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6">
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Select Student</label>
                  <select required value={formData.studentId} onChange={e => setFormData({...formData, studentId: e.target.value})} className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500">
                    <option value="">-- Choose a Student --</option>
                    {students.map((s: any) => (
                      <option key={s._id} value={s._id}>{s.firstName} {s.lastName} (ID: {s.legacyId})</option>
                    ))}
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Term</label>
                  <select value={formData.term} onChange={e => setFormData({...formData, term: e.target.value})} className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500">
                    <option value="First Term">First Term</option>
                    <option value="Mid Term">Mid Term</option>
                    <option value="Final Term">Final Term</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">English Score</label>
                  <input required type="number" max="100" min="0" value={formData.english1} onChange={e => setFormData({...formData, english1: Number(e.target.value)})} className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Math Score</label>
                  <input required type="number" max="100" min="0" value={formData.math} onChange={e => setFormData({...formData, math: Number(e.target.value)})} className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Science Score</label>
                  <input required type="number" max="100" min="0" value={formData.science} onChange={e => setFormData({...formData, science: Number(e.target.value)})} className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                </div>
              </div>
              <div className="flex justify-end space-x-3 mt-8">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center space-x-2">
                  <Calculator className="w-4 h-4" />
                  <span>{editingId ? 'Update GPA' : 'Calculate GPA'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
