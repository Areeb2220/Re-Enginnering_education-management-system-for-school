import React, { useState, useEffect } from 'react';
import { X, Calendar } from 'lucide-react';
import axios from 'axios';

interface StudentFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (payload: any) => Promise<void>;
  initialData?: any;
}

export default function StudentFormModal({ isOpen, onClose, onSubmit, initialData }: StudentFormModalProps) {
  const [parentMode, setParentMode] = useState<'existing' | 'new'>('existing');
  const [parents, setParents] = useState<any[]>([]);
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    legacyId: '',
    dob: '',
    gender: '',
    grade: '',
    section: '',
    shift: 'Morning (7:00 AM - 1:00 PM)',
    community: '',
    discount: 0,
    address: '', // mapped to primary address temporarily if needed, but we'll use primaryAddress explicitly below
    primaryAddress: '',
    secondaryAddress: '',
    emergencyName: '',
    emergencyRelationship: 'Mother',
    emergencyPhone: '',
    // Existing parent selection
    parentId: '',
    // New parent creation
    parentFirstName: '',
    parentLastName: '',
    parentRelationship: 'Father',
    parentPhone: '',
    parentEmail: '',
    parentUsername: '',
    parentPassword: ''
  });

  useEffect(() => {
    if (isOpen) {
      fetchParents();
      if (initialData) {
        setFormData({
          ...formData,
          firstName: initialData.firstName || '',
          lastName: initialData.lastName || '',
          legacyId: initialData.legacyId || '',
          dob: initialData.dob ? new Date(initialData.dob).toISOString().split('T')[0] : '',
          gender: initialData.gender || '',
          grade: initialData.grade?.toString() || '',
          section: initialData.section || '',
          shift: initialData.shift || 'Morning (7:00 AM - 1:00 PM)',
          community: initialData.community || '',
          discount: initialData.discount || 0,
          primaryAddress: initialData.address || '', // Keep mapping for backward compatibility if needed
          emergencyName: initialData.emergencyContact?.name || '',
          emergencyRelationship: initialData.emergencyContact?.relationship || 'Mother',
          emergencyPhone: initialData.emergencyContact?.phone || '',
          parentId: initialData.parentId || ''
        });
        if (initialData.parentId) setParentMode('existing');
      } else {
        // Reset form
        setFormData({
          firstName: '', lastName: '', legacyId: '', dob: '', gender: '', grade: '', section: '',
          shift: 'Morning (7:00 AM - 1:00 PM)', community: '', discount: 0, address: '', primaryAddress: '', secondaryAddress: '',
          emergencyName: '', emergencyRelationship: 'Mother', emergencyPhone: '',
          parentId: '', parentFirstName: '', parentLastName: '', parentRelationship: 'Father',
          parentPhone: '', parentEmail: '', parentUsername: '', parentPassword: ''
        });
        setParentMode('existing');
      }
    }
  }, [isOpen, initialData]);

  const fetchParents = async () => {
    try {
      const res = await axios.get('http://localhost:5001/api/parents');
      setParents(res.data);
    } catch (err) {
      console.error('Failed to fetch parents', err);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct the payload for the API
    const payload: any = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      legacyId: formData.legacyId,
      dob: formData.dob,
      gender: formData.gender,
      grade: formData.grade,
      section: formData.section,
      shift: formData.shift,
      community: formData.community,
      discount: Number(formData.discount),
      address: formData.primaryAddress, // Stored as primary address string on student schema
      emergencyContact: {
        name: formData.emergencyName,
        relationship: formData.emergencyRelationship,
        phone: formData.emergencyPhone
      }
    };

    if (parentMode === 'existing') {
      payload.parentId = formData.parentId;
    } else {
      payload.parentData = {
        firstName: formData.parentFirstName,
        lastName: formData.parentLastName,
        relationship: formData.parentRelationship,
        phone: formData.parentPhone,
        email: formData.parentEmail,
        primaryAddress: formData.primaryAddress,
        secondaryAddress: formData.secondaryAddress,
        username: formData.parentUsername,
        password: formData.parentPassword
      };
    }

    await onSubmit(payload);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-start justify-center z-50 overflow-y-auto pt-10 pb-10">
      <div className="bg-white rounded-2xl w-full max-w-4xl shadow-2xl my-auto">
        <div className="px-8 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50 sticky top-0 z-10 rounded-t-2xl">
          <h2 className="text-2xl font-bold text-slate-800">{initialData ? 'Edit Student' : 'Add New Student'}</h2>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors bg-white p-2 rounded-full shadow-sm">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-10">
          {/* 1. Student Information */}
          <section>
            <h3 className="text-lg font-semibold text-slate-800 mb-6">Student Information</h3>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">First Name *</label>
                <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} required
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-400" placeholder="e.g. Owais" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Surname *</label>
                <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} required
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-400" placeholder="e.g. Zakir" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Roll Number</label>
                <input type="text" name="legacyId" value={formData.legacyId} onChange={handleChange} required
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-400" placeholder="e.g. 001" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Date of Birth *</label>
                <div className="relative">
                  <input type="date" name="dob" value={formData.dob} onChange={handleChange} required
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-slate-700 appearance-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Gender *</label>
                <select name="gender" value={formData.gender} onChange={handleChange} required
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-slate-700">
                  <option value="">Select...</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Class *</label>
                <select name="grade" value={formData.grade} onChange={handleChange} required
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-slate-700">
                  <option value="">Select...</option>
                  <option value="9">Class 9</option>
                  <option value="10">Class 10</option>
                  <option value="11">Class 11</option>
                  <option value="12">Class 12</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Section *</label>
                <select name="section" value={formData.section} onChange={handleChange} required
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-slate-700">
                  <option value="">Select section...</option>
                  <option value="A">A</option>
                  <option value="B">B</option>
                  <option value="C">C</option>
                </select>
              </div>
            </div>
          </section>

          {/* 2. Shift & Community */}
          <section>
            <h3 className="text-lg font-semibold text-slate-800 mb-6">Shift & Community</h3>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Shift *</label>
                <select name="shift" value={formData.shift} onChange={handleChange} required
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-slate-700">
                  <option value="Morning (7:00 AM - 1:00 PM)">Morning (7:00 AM - 1:00 PM)</option>
                  <option value="Afternoon (1:00 PM - 6:00 PM)">Afternoon (1:00 PM - 6:00 PM)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Community *</label>
                <select name="community" value={formData.community} onChange={handleChange} required
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-slate-700">
                  <option value="">Select...</option>
                  <option value="General">General</option>
                  <option value="Minority">Minority</option>
                  <option value="Special">Special</option>
                </select>
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-2">Student Discount (%)</label>
                <input type="number" name="discount" value={formData.discount} onChange={handleChange} min="0" max="100"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" />
              </div>
            </div>
          </section>

          {/* 3. Parent/Guardian Information */}
          <section>
            <h3 className="text-lg font-semibold text-slate-800 mb-6">Parent/Guardian Information</h3>
            
            <div className="flex bg-slate-100 p-1 rounded-xl mb-6">
              <button type="button" onClick={() => setParentMode('existing')} className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${parentMode === 'existing' ? 'bg-[#0f172a] text-white shadow-md' : 'text-slate-600 hover:text-slate-900'}`}>
                Select Existing Parent
              </button>
              <button type="button" onClick={() => setParentMode('new')} className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${parentMode === 'new' ? 'bg-[#0f172a] text-white shadow-md' : 'text-slate-600 hover:text-slate-900'}`}>
                Create New Parent
              </button>
            </div>

            {parentMode === 'existing' ? (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Parent Name *</label>
                <select name="parentId" value={formData.parentId} onChange={handleChange} required={parentMode === 'existing'}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-slate-700">
                  <option value="">Search or select parent name...</option>
                  {parents.map(p => (
                    <option key={p._id} value={p._id}>{p.firstName} {p.lastName} - {p.phone}</option>
                  ))}
                </select>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">First Name *</label>
                  <input type="text" name="parentFirstName" value={formData.parentFirstName} onChange={handleChange} required={parentMode === 'new'}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-400" placeholder="e.g. Ahmed" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Last Name *</label>
                  <input type="text" name="parentLastName" value={formData.parentLastName} onChange={handleChange} required={parentMode === 'new'}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-400" placeholder="e.g. Zakir" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Relationship</label>
                  <select name="parentRelationship" value={formData.parentRelationship} onChange={handleChange}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-slate-700">
                    <option value="Father">Father</option>
                    <option value="Mother">Mother</option>
                    <option value="Guardian">Guardian</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number *</label>
                  <input type="text" name="parentPhone" value={formData.parentPhone} onChange={handleChange} required={parentMode === 'new'}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-400" placeholder="+92 ..." />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Email *</label>
                  <input type="email" name="parentEmail" value={formData.parentEmail} onChange={handleChange} required={parentMode === 'new'}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-400" placeholder="parent@example.com" />
                </div>
                <div></div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Username (for login) *</label>
                  <input type="text" name="parentUsername" value={formData.parentUsername} onChange={handleChange} required={parentMode === 'new'}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-400" placeholder="e.g. ahmed.zakir" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Password *</label>
                  <input type="password" name="parentPassword" value={formData.parentPassword} onChange={handleChange} required={parentMode === 'new'}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-400" placeholder="••••••••" />
                </div>
              </div>
            )}
          </section>

          {/* 4. Addresses */}
          <section>
            <h3 className="text-lg font-semibold text-slate-800 mb-6">Addresses</h3>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Primary Address</label>
                <textarea name="primaryAddress" value={formData.primaryAddress} onChange={handleChange} rows={3} required
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-400 resize-none" placeholder="Street, city, postal code"></textarea>
              </div>
              {parentMode === 'new' && (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Secondary Address</label>
                  <textarea name="secondaryAddress" value={formData.secondaryAddress} onChange={handleChange} rows={3}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-400 resize-none" placeholder="Street, city, postal code (optional)"></textarea>
                </div>
              )}
            </div>
          </section>

          {/* 5. Emergency Contact */}
          <section>
            <h3 className="text-lg font-semibold text-slate-800 mb-6">Emergency Contact</h3>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Emergency Contact Name</label>
                <input type="text" name="emergencyName" value={formData.emergencyName} onChange={handleChange} required
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-400" placeholder="Full name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Relationship</label>
                <select name="emergencyRelationship" value={formData.emergencyRelationship} onChange={handleChange} required
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-slate-700">
                  <option value="Father">Father</option>
                  <option value="Mother">Mother</option>
                  <option value="Guardian">Guardian</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Emergency Phone Number</label>
                <input type="text" name="emergencyPhone" value={formData.emergencyPhone} onChange={handleChange} required
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-400" placeholder="+92 ..." />
              </div>
            </div>
          </section>

          <div className="border-t border-slate-200 pt-6 flex justify-end space-x-4">
            <button type="button" onClick={onClose} className="px-6 py-2.5 text-slate-600 font-medium hover:bg-slate-100 rounded-xl transition-colors">
              Cancel
            </button>
            <button type="submit" className="px-6 py-2.5 bg-[#202c45] text-white font-medium rounded-xl hover:bg-[#1a2339] transition-all shadow-md shadow-slate-900/10">
              {initialData ? 'Update Admission' : 'Save Admission'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
