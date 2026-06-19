import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit2, Trash2, Search, X, BookOpen, Check } from 'lucide-react';
import TeacherFormModal from '../components/TeacherFormModal';

export default function Teachers() {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [selectedTeacher, setSelectedTeacher] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchTeachers();
  }, []);

  const fetchTeachers = async () => {
    try {
      const res = await axios.get('http://localhost:5001/api/teachers');
      setTeachers(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this teacher?')) return;
    try {
      await axios.delete(`http://localhost:5001/api/teachers/${id}`);
      fetchTeachers();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (teacher: any) => {
    setEditingId(teacher._id);
    setSelectedTeacher(teacher);
    setShowModal(true);
  };

  const handleSubmit = async (payload: any) => {
    try {
      if (editingId) {
        await axios.put(`http://localhost:5001/api/teachers/${editingId}`, payload);
      } else {
        await axios.post('http://localhost:5001/api/teachers', payload);
      }
      setShowModal(false);
      setEditingId(null);
      setSelectedTeacher(null);
      fetchTeachers();
    } catch (err: any) {
      alert(`Error: ${err.response?.data?.message || err.message}`);
      console.error(err);
    }
  };

  const getInitials = (first: string, last: string) => {
    return `${first?.[0] || ''}${last?.[0] || ''}`.toLowerCase();
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A';
    const d = new Date(dateString);
    return `${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()}`;
  };

  const filteredTeachers = teachers.filter((t: any) => 
    `${t.firstName} ${t.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-8 h-full flex flex-col bg-[#f8fafc]">
      {/* Header */}
      <header className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-[28px] font-bold text-[#0f172a] leading-tight">Teachers</h1>
          <p className="text-[15px] text-slate-500 mt-1">Staff directory, qualifications, skills, and assignments.</p>
        </div>
        <button 
          onClick={() => {
            setEditingId(null);
            setSelectedTeacher(null);
            setShowModal(true);
          }}
          className="bg-[#202c45] hover:bg-[#1a2339] text-white px-5 py-2.5 rounded-xl text-[14px] font-medium flex items-center space-x-2 transition-all shadow-md">
          <Plus className="w-4 h-4" />
          <span>Add teacher</span>
        </button>
      </header>

      {/* Main Container */}
      <div className="bg-white rounded-[16px] shadow-sm border border-slate-200 overflow-hidden flex-1 flex flex-col">
        {/* Container Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-white">
          <h2 className="text-[16px] font-bold text-[#0f172a]">Faculty directory</h2>
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search teachers..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 bg-[#f8fafc] border border-slate-200 rounded-lg text-[13px] w-64 focus:outline-none focus:ring-2 focus:ring-[#3b82f6] transition-all"
            />
          </div>
        </div>

        {/* Cards Grid */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {loading ? (
            <div className="text-center text-slate-500 py-10">Loading teachers...</div>
          ) : filteredTeachers.length === 0 ? (
            <div className="text-center text-slate-500 py-10">No teachers found.</div>
          ) : (
            filteredTeachers.map((teacher: any) => (
              <div key={teacher._id} className="border border-slate-200 rounded-[12px] p-5 bg-white hover:border-slate-300 transition-colors">
                
                {/* Row 1: Header */}
                <div className="flex justify-between items-start mb-5">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-[#3b82f6] text-white flex items-center justify-center text-[18px] font-medium shrink-0 shadow-sm">
                      {getInitials(teacher.firstName, teacher.lastName)}
                    </div>
                    <div>
                      <h3 className="text-[16px] font-bold text-[#0f172a] leading-tight mb-1">
                        {teacher.firstName} {teacher.lastName}
                      </h3>
                      <p className="text-[13px] text-slate-500 leading-tight mb-1">
                        {teacher.email || 'No email provided'}
                      </p>
                      <p className="text-[12px] text-slate-500">
                        DOB: {formatDate(teacher.dob)} • {teacher.gender || 'Unknown'} • {teacher.bloodGroup || 'Unknown'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="flex space-x-2">
                      <span className="bg-emerald-100/80 text-emerald-700 px-2.5 py-1 rounded-full text-[12px] font-semibold flex items-center">
                        active
                      </span>
                      {teacher.username && (
                        <span className="bg-emerald-100/80 text-emerald-700 px-2.5 py-1 rounded-full text-[12px] font-semibold flex items-center space-x-1">
                          <Check className="w-3.5 h-3.5" /> <span>User Account</span>
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-2 text-slate-400">
                      <button onClick={() => handleEdit(teacher)} className="p-1.5 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"><Edit2 className="w-[18px] h-[18px]" /></button>
                      <button className="p-1.5 hover:text-slate-700 hover:bg-slate-50 rounded-lg transition-colors"><BookOpen className="w-[18px] h-[18px]" /></button>
                      <button onClick={() => handleDelete(teacher._id)} className="p-1.5 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 className="w-[18px] h-[18px]" /></button>
                    </div>
                  </div>
                </div>

                {/* Row 2: Grid Details */}
                <div className="grid grid-cols-2 gap-y-4 gap-x-8 mb-5">
                  <div>
                    <h4 className="text-[13px] font-semibold text-slate-600 mb-2">Subjects</h4>
                    <div className="text-[13px] text-slate-800">{teacher.teachingSubject || '-'}</div>
                  </div>
                  <div>
                    <h4 className="text-[13px] font-semibold text-slate-600 mb-2">Class Range</h4>
                    <div className="text-[13px] text-slate-800">Grade 1</div>
                  </div>
                  <div>
                    <h4 className="text-[13px] font-semibold text-slate-600 mb-2">Qualifications & Degrees</h4>
                    <div className="flex flex-wrap gap-2">
                      {[...(teacher.qualifications || []), ...(teacher.degrees || [])].length > 0 ? (
                        [...(teacher.qualifications || []), ...(teacher.degrees || [])].map((q: string, i: number) => (
                          <span key={i} className="bg-[#e0f2fe] text-[#0369a1] px-2.5 py-1 rounded-full text-[12px] font-medium">{q}</span>
                        ))
                      ) : (
                        <span className="text-[13px] text-slate-400">-</span>
                      )}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-[13px] font-semibold text-slate-600 mb-2">Skills</h4>
                    <div className="flex flex-wrap gap-2">
                      {teacher.skills && teacher.skills.length > 0 ? (
                        teacher.skills.map((s: string, i: number) => (
                          <span key={i} className="bg-[#dcfce7] text-[#15803d] px-2.5 py-1 rounded-full text-[12px] font-medium">{s}</span>
                        ))
                      ) : (
                        <span className="text-[13px] text-slate-400">-</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Row 3: Footer */}
                {teacher.emergencyContact && teacher.emergencyContact.name && (
                  <div className="border-t border-slate-100 pt-4">
                    <h4 className="text-[13px] font-semibold text-slate-600 mb-1">Emergency Contact</h4>
                    <p className="text-[13px] text-slate-800">
                      {teacher.emergencyContact.name} ({teacher.emergencyContact.relationship || 'Other'}) • {teacher.emergencyContact.phone}
                    </p>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      <TeacherFormModal 
        isOpen={showModal} 
        onClose={() => { setShowModal(false); setEditingId(null); setSelectedTeacher(null); }} 
        onSubmit={handleSubmit} 
        initialData={selectedTeacher} 
      />
    </div>
  );
}
