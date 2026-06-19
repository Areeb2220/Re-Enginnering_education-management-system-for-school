import React, { useState, useEffect } from 'react';
import { X, Calendar } from 'lucide-react';

interface TeacherFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (payload: any) => Promise<void>;
  initialData?: any;
}

export default function TeacherFormModal({ isOpen, onClose, onSubmit, initialData }: TeacherFormModalProps) {
  const [formData, setFormData] = useState({
    legacyId: '',
    firstName: '',
    lastName: '',
    dob: '',
    gender: '',
    religion: '',
    bloodGroup: '',
    username: '',
    email: '',
    password: '',
    emergencyName: '',
    emergencyRelationship: '',
    emergencyPhone: '',
    primaryAddress: '',
    secondaryAddress: '',
    contact: '', // For legacy table display
    teachingSubject: 'General' // For legacy table display
  });

  const [degrees, setDegrees] = useState<string[]>([]);
  const [qualifications, setQualifications] = useState<string[]>([]);
  const [skills, setSkills] = useState<string[]>([]);

  const [degreeInput, setDegreeInput] = useState('');
  const [qualificationInput, setQualificationInput] = useState('');
  const [skillInput, setSkillInput] = useState('');

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setFormData({
          legacyId: initialData.legacyId || '',
          firstName: initialData.firstName || '',
          lastName: initialData.lastName || '',
          dob: initialData.dob ? new Date(initialData.dob).toISOString().split('T')[0] : '',
          gender: initialData.gender || '',
          religion: initialData.religion || '',
          bloodGroup: initialData.bloodGroup || '',
          username: initialData.username || '',
          email: initialData.email || '',
          password: initialData.password || '',
          emergencyName: initialData.emergencyContact?.name || '',
          emergencyRelationship: initialData.emergencyContact?.relationship || '',
          emergencyPhone: initialData.emergencyContact?.phone || '',
          primaryAddress: initialData.primaryAddress || '',
          secondaryAddress: initialData.secondaryAddress || '',
          contact: initialData.contact || '',
          teachingSubject: initialData.teachingSubject || 'General'
        });
        setDegrees(initialData.degrees || []);
        setQualifications(initialData.qualifications || []);
        setSkills(initialData.skills || []);
      } else {
        // Generate random EMP ID
        const empId = `EMP-${Math.floor(Math.random() * 900) + 100}`;
        setFormData({
          legacyId: empId,
          firstName: '', lastName: '', dob: '', gender: '', religion: '', bloodGroup: '',
          username: '', email: '', password: '',
          emergencyName: '', emergencyRelationship: '', emergencyPhone: '',
          primaryAddress: '', secondaryAddress: '', contact: '', teachingSubject: 'General'
        });
        setDegrees([]);
        setQualifications([]);
        setSkills([]);
      }
      setDegreeInput('');
      setQualificationInput('');
      setSkillInput('');
    }
  }, [isOpen, initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddDegree = () => {
    if (degreeInput.trim()) {
      setDegrees([...degrees, degreeInput.trim()]);
      setDegreeInput('');
    }
  };

  const handleAddQualification = () => {
    if (qualificationInput.trim()) {
      setQualifications([...qualifications, qualificationInput.trim()]);
      setQualificationInput('');
    }
  };

  const handleAddSkill = () => {
    if (skillInput.trim()) {
      setSkills([...skills, skillInput.trim()]);
      setSkillInput('');
    }
  };

  const removeItem = (setter: React.Dispatch<React.SetStateAction<string[]>>, items: string[], index: number) => {
    setter(items.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Auto-add any pending inputs before submitting
    const finalDegrees = degreeInput.trim() ? [...degrees, degreeInput.trim()] : degrees;
    const finalQualifications = qualificationInput.trim() ? [...qualifications, qualificationInput.trim()] : qualifications;
    const finalSkills = skillInput.trim() ? [...skills, skillInput.trim()] : skills;

    // Construct the payload for the API
    const payload = {
      ...formData,
      contact: formData.emergencyPhone, // Keep synced for table
      degrees: finalDegrees,
      qualifications: finalQualifications,
      skills: finalSkills,
      emergencyContact: {
        name: formData.emergencyName,
        relationship: formData.emergencyRelationship,
        phone: formData.emergencyPhone
      }
    };

    await onSubmit(payload);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-[#0f172a]/60 backdrop-blur-sm flex items-start justify-center z-50 overflow-y-auto pt-10 pb-10">
      <div className="bg-white rounded-[24px] w-full max-w-[900px] shadow-2xl my-auto overflow-hidden">
        
        {/* Header */}
        <div className="px-8 py-6 flex justify-between items-start border-b border-slate-100">
          <div>
            <h2 className="text-[22px] font-bold text-[#1e293b] leading-tight">
              {initialData ? 'Edit Teacher' : 'Add New Teacher'}
            </h2>
            <p className="text-[13px] text-slate-500 mt-1 font-medium">
              Auto-generated ID: {formData.legacyId}
            </p>
          </div>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-700 transition-colors p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-10">
          
          {/* 1. Basic Information */}
          <section>
            <h3 className="text-[15px] font-semibold text-[#1e293b] mb-5">Basic Information</h3>
            <div className="grid grid-cols-3 gap-6">
              <div>
                <label className="block text-[13px] font-semibold text-slate-600 mb-2">First Name *</label>
                <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} required
                  className="w-full px-4 py-3 bg-[#f8fafc] border border-[#e2e8f0] rounded-xl focus:ring-2 focus:ring-[#3b82f6] focus:border-[#3b82f6] outline-none transition-all placeholder:text-slate-400 text-[14px]" placeholder="e.g. Owais" />
              </div>
              <div>
                <label className="block text-[13px] font-semibold text-slate-600 mb-2">Last Name *</label>
                <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} required
                  className="w-full px-4 py-3 bg-[#f8fafc] border border-[#e2e8f0] rounded-xl focus:ring-2 focus:ring-[#3b82f6] focus:border-[#3b82f6] outline-none transition-all placeholder:text-slate-400 text-[14px]" placeholder="e.g. Zakir" />
              </div>
              <div>
                <label className="block text-[13px] font-semibold text-slate-600 mb-2">Date of Birth *</label>
                <div className="relative">
                  <input type="date" name="dob" value={formData.dob} onChange={handleChange} required
                    className="w-full px-4 py-3 bg-[#f8fafc] border border-[#e2e8f0] rounded-xl focus:ring-2 focus:ring-[#3b82f6] focus:border-[#3b82f6] outline-none transition-all text-slate-700 appearance-none text-[14px]" />
                </div>
              </div>
              <div>
                <label className="block text-[13px] font-semibold text-slate-600 mb-2">Gender</label>
                <select name="gender" value={formData.gender} onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#f8fafc] border border-[#e2e8f0] rounded-xl focus:ring-2 focus:ring-[#3b82f6] focus:border-[#3b82f6] outline-none transition-all text-slate-700 text-[14px]">
                  <option value="">Select...</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-[13px] font-semibold text-slate-600 mb-2">Religion</label>
                <select name="religion" value={formData.religion} onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#f8fafc] border border-[#e2e8f0] rounded-xl focus:ring-2 focus:ring-[#3b82f6] focus:border-[#3b82f6] outline-none transition-all text-slate-700 text-[14px]">
                  <option value="">Select...</option>
                  <option value="Islam">Islam</option>
                  <option value="Christianity">Christianity</option>
                  <option value="Hinduism">Hinduism</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-[13px] font-semibold text-slate-600 mb-2">Blood Group</label>
                <select name="bloodGroup" value={formData.bloodGroup} onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#f8fafc] border border-[#e2e8f0] rounded-xl focus:ring-2 focus:ring-[#3b82f6] focus:border-[#3b82f6] outline-none transition-all text-slate-700 text-[14px]">
                  <option value="">Select...</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                </select>
              </div>
              <div className="col-span-3 sm:col-span-1">
                <label className="block text-[13px] font-semibold text-slate-600 mb-2">Teaching Subject</label>
                <input type="text" name="teachingSubject" value={formData.teachingSubject} onChange={handleChange} required
                  className="w-full px-4 py-3 bg-[#f8fafc] border border-[#e2e8f0] rounded-xl focus:ring-2 focus:ring-[#3b82f6] focus:border-[#3b82f6] outline-none transition-all placeholder:text-slate-400 text-[14px]" placeholder="e.g. Mathematics" />
              </div>
            </div>
          </section>

          {/* 2. User Account */}
          <section>
            <h3 className="text-[15px] font-semibold text-[#1e293b] mb-5">User Account</h3>
            <div className="grid grid-cols-3 gap-6">
              <div>
                <label className="block text-[13px] font-semibold text-slate-600 mb-2">Username *</label>
                <input type="text" name="username" value={formData.username} onChange={handleChange} required
                  className="w-full px-4 py-3 bg-[#f8fafc] border border-[#e2e8f0] rounded-xl focus:ring-2 focus:ring-[#3b82f6] focus:border-[#3b82f6] outline-none transition-all placeholder:text-slate-400 text-[14px]" placeholder="teacher.username" />
              </div>
              <div>
                <label className="block text-[13px] font-semibold text-slate-600 mb-2">Email *</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} required
                  className="w-full px-4 py-3 bg-[#f8fafc] border border-[#e2e8f0] rounded-xl focus:ring-2 focus:ring-[#3b82f6] focus:border-[#3b82f6] outline-none transition-all placeholder:text-slate-400 text-[14px]" placeholder="teacher@school.com" />
              </div>
              <div>
                <label className="block text-[13px] font-semibold text-slate-600 mb-2">Password *</label>
                <input type="password" name="password" value={formData.password} onChange={handleChange} required
                  className="w-full px-4 py-3 bg-[#f8fafc] border border-[#e2e8f0] rounded-xl focus:ring-2 focus:ring-[#3b82f6] focus:border-[#3b82f6] outline-none transition-all placeholder:text-slate-400 text-[14px]" placeholder="••••••••" />
              </div>
            </div>
          </section>

          {/* 3. Academic Details */}
          <section>
            <h3 className="text-[15px] font-semibold text-[#1e293b] mb-5">Academic Details</h3>
            
            <div className="space-y-6">
              {/* Degrees */}
              <div>
                <label className="block text-[13px] font-semibold text-slate-600 mb-2">Degree/Qualification</label>
                <div className="flex gap-3">
                  <input type="text" value={degreeInput} onChange={(e) => setDegreeInput(e.target.value)}
                    className="flex-1 px-4 py-3 bg-[#f8fafc] border border-[#e2e8f0] rounded-xl focus:ring-2 focus:ring-[#3b82f6] focus:border-[#3b82f6] outline-none transition-all placeholder:text-slate-400 text-[14px]" placeholder="e.g. B.Sc. Mathematics or type to search" />
                  <button type="button" onClick={handleAddDegree} className="px-6 py-3 bg-[#202c45] text-white text-[14px] font-medium rounded-xl hover:bg-[#1a2339] transition-all">
                    Add Detail
                  </button>
                </div>
                {degrees.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {degrees.map((d, i) => (
                      <span key={i} className="bg-blue-50 text-blue-700 px-3 py-1.5 rounded-lg text-sm flex items-center gap-2 border border-blue-100">
                        {d} <button type="button" onClick={() => removeItem(setDegrees, degrees, i)}><X className="w-3.5 h-3.5" /></button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Qualifications Dropdown */}
              <div>
                <label className="block text-[13px] font-semibold text-slate-600 mb-2">Qualifications</label>
                <div className="flex gap-3">
                  <select value={qualificationInput} onChange={(e) => setQualificationInput(e.target.value)}
                    className="flex-1 px-4 py-3 bg-[#f8fafc] border border-[#e2e8f0] rounded-xl focus:ring-2 focus:ring-[#3b82f6] focus:border-[#3b82f6] outline-none transition-all text-slate-700 text-[14px]">
                    <option value="">Select qualification...</option>
                    <option value="B.Ed">B.Ed</option>
                    <option value="M.Ed">M.Ed</option>
                    <option value="Ph.D">Ph.D</option>
                    <option value="PGCE">PGCE</option>
                  </select>
                  <button type="button" onClick={handleAddQualification} className="px-6 py-3 bg-[#202c45] text-white text-[14px] font-medium rounded-xl hover:bg-[#1a2339] transition-all">
                    Add
                  </button>
                </div>
                {qualifications.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {qualifications.map((q, i) => (
                      <span key={i} className="bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-lg text-sm flex items-center gap-2 border border-indigo-100">
                        {q} <button type="button" onClick={() => removeItem(setQualifications, qualifications, i)}><X className="w-3.5 h-3.5" /></button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Skills Dropdown */}
              <div>
                <label className="block text-[13px] font-semibold text-slate-600 mb-2">Skills</label>
                <div className="flex gap-3">
                  <select value={skillInput} onChange={(e) => setSkillInput(e.target.value)}
                    className="flex-1 px-4 py-3 bg-[#f8fafc] border border-[#e2e8f0] rounded-xl focus:ring-2 focus:ring-[#3b82f6] focus:border-[#3b82f6] outline-none transition-all text-slate-700 text-[14px]">
                    <option value="">Select skill...</option>
                    <option value="Mathematics">Mathematics</option>
                    <option value="Physics">Physics</option>
                    <option value="English Literature">English Literature</option>
                    <option value="Computer Science">Computer Science</option>
                    <option value="History">History</option>
                  </select>
                  <button type="button" onClick={handleAddSkill} className="px-6 py-3 bg-[#202c45] text-white text-[14px] font-medium rounded-xl hover:bg-[#1a2339] transition-all">
                    Add
                  </button>
                </div>
                {skills.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {skills.map((s, i) => (
                      <span key={i} className="bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-lg text-sm flex items-center gap-2 border border-emerald-100">
                        {s} <button type="button" onClick={() => removeItem(setSkills, skills, i)}><X className="w-3.5 h-3.5" /></button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* 4. Emergency Contact */}
          <section>
            <h3 className="text-[15px] font-semibold text-[#1e293b] mb-5">Emergency Contact</h3>
            <div className="grid grid-cols-3 gap-6">
              <div>
                <label className="block text-[13px] font-semibold text-slate-600 mb-2">Emergency Contact Name *</label>
                <input type="text" name="emergencyName" value={formData.emergencyName} onChange={handleChange} required
                  className="w-full px-4 py-3 bg-[#f8fafc] border border-[#e2e8f0] rounded-xl focus:ring-2 focus:ring-[#3b82f6] focus:border-[#3b82f6] outline-none transition-all placeholder:text-slate-400 text-[14px]" placeholder="Full name" />
              </div>
              <div>
                <label className="block text-[13px] font-semibold text-slate-600 mb-2">Relationship</label>
                <select name="emergencyRelationship" value={formData.emergencyRelationship} onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#f8fafc] border border-[#e2e8f0] rounded-xl focus:ring-2 focus:ring-[#3b82f6] focus:border-[#3b82f6] outline-none transition-all text-slate-700 text-[14px]">
                  <option value="">Select...</option>
                  <option value="Spouse">Spouse</option>
                  <option value="Parent">Parent</option>
                  <option value="Sibling">Sibling</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-[13px] font-semibold text-slate-600 mb-2">Emergency Phone Number *</label>
                <input type="text" name="emergencyPhone" value={formData.emergencyPhone} onChange={handleChange} required
                  className="w-full px-4 py-3 bg-[#f8fafc] border border-[#e2e8f0] rounded-xl focus:ring-2 focus:ring-[#3b82f6] focus:border-[#3b82f6] outline-none transition-all placeholder:text-slate-400 text-[14px]" placeholder="+92 ..." />
              </div>
            </div>
          </section>

          {/* 5. Addresses */}
          <section>
            <h3 className="text-[15px] font-semibold text-[#1e293b] mb-5">Addresses</h3>
            <div className="space-y-6">
              <div>
                <label className="block text-[13px] font-semibold text-slate-600 mb-2">Primary Address *</label>
                <textarea name="primaryAddress" value={formData.primaryAddress} onChange={handleChange} rows={3} required
                  className="w-full px-4 py-3 bg-[#f8fafc] border border-[#e2e8f0] rounded-xl focus:ring-2 focus:ring-[#3b82f6] focus:border-[#3b82f6] outline-none transition-all placeholder:text-slate-400 resize-none text-[14px]" placeholder="Street address, city, postal code, country"></textarea>
              </div>
              <div>
                <label className="block text-[13px] font-semibold text-slate-600 mb-2">Secondary Address (Optional)</label>
                <textarea name="secondaryAddress" value={formData.secondaryAddress} onChange={handleChange} rows={3}
                  className="w-full px-4 py-3 bg-[#f8fafc] border border-[#e2e8f0] rounded-xl focus:ring-2 focus:ring-[#3b82f6] focus:border-[#3b82f6] outline-none transition-all placeholder:text-slate-400 resize-none text-[14px]" placeholder="Alternative address (optional)"></textarea>
              </div>
            </div>
          </section>

          {/* Actions */}
          <div className="border-t border-slate-100 pt-6 flex justify-end space-x-4">
            <button type="button" onClick={onClose} className="px-6 py-2.5 text-slate-600 font-semibold hover:bg-slate-50 rounded-xl transition-colors">
              Cancel
            </button>
            <button type="submit" className="px-6 py-2.5 bg-[#202c45] text-white font-semibold rounded-xl hover:bg-[#1a2339] transition-all shadow-md shadow-slate-900/10">
              {initialData ? 'Update Teacher' : 'Add Teacher'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
