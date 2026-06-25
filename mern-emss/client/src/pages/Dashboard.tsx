import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { GraduationCap, Users, ClipboardList, AlertCircle, ChevronRight, TrendingUp, Calendar, User, Activity, Megaphone, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const [students, setStudents] = useState<any[]>([]);
  const [teachers, setTeachers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [studentsRes, teachersRes] = await Promise.all([
          axios.get('http://localhost:5001/api/students'),
          axios.get('http://localhost:5001/api/teachers')
        ]);
        setStudents(studentsRes.data);
        setTeachers(teachersRes.data);
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  // Calculate Metrics
  const totalStudents = students.length;
  const totalTeachers = teachers.length;

  // Grade Distribution
  const gradeCount: { [key: string]: number } = {};
  students.forEach(s => {
    const grade = s.grade || 'Undefined';
    gradeCount[grade] = (gradeCount[grade] || 0) + 1;
  });

  const sortedGrades = Object.entries(gradeCount).sort((a, b) => {
    if (a[0] === 'Undefined') return 1;
    if (b[0] === 'Undefined') return -1;
    return a[0].localeCompare(b[0]);
  });

  // Recent Students (last 5 based on createdAt or just taking the last 5 in the array since get routes sort by -createdAt usually)
  const recentStudents = students.slice(0, 5);

  const currentDate = new Date().toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  }).toUpperCase();

  if (loading) {
    return (
      <div className="p-8 h-full flex items-center justify-center bg-[#f8fafc]">
        <div className="text-slate-500 font-medium">Loading Dashboard Mission Control...</div>
      </div>
    );
  }

  return (
    <div className="p-8 bg-[#f8fafc] min-h-full">

      {/* Header */}
      <header className="flex justify-between items-start mb-8">
        <div>
          <p className="text-[11px] font-bold text-blue-600 tracking-wider mb-1">{currentDate}</p>
          <h1 className="text-[32px] font-extrabold text-[#0f172a] tracking-tight leading-tight mb-1">Welcome back, admin</h1>
          <p className="text-[14px] text-slate-500">Real-time overview of school operations · Legacy System</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-[#202c45] text-white px-5 py-2.5 rounded-xl text-[14px] font-medium hover:bg-[#1a2339] transition-colors shadow-md flex items-center gap-2">
            <span className="text-lg leading-none">+</span> Quick Action
          </button>
          <button 
            onClick={() => {
              if (window.confirm('Are you sure you want to log out?')) {
                localStorage.removeItem('isLoggedIn');
                window.location.reload();
              }
            }}
            className="bg-red-50 text-red-600 hover:bg-red-100 border border-red-200 px-5 py-2.5 rounded-xl text-[14px] font-medium transition-colors shadow-sm flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </header>

      {/* Top 4 Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
        {/* Total Students */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex justify-between items-start">
          <div>
            <p className="text-[13px] font-medium text-slate-500 mb-2">Total Students</p>
            <h2 className="text-[36px] font-bold text-[#0f172a] leading-none mb-2">{totalStudents}</h2>
            <p className="text-[13px] text-slate-500">0 average per class</p>
          </div>
          <div className="bg-blue-50 text-blue-600 p-3 rounded-full">
            <GraduationCap className="w-6 h-6" />
          </div>
        </div>

        {/* Active Teachers */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex justify-between items-start">
          <div>
            <p className="text-[13px] font-medium text-slate-500 mb-2">Active Teachers</p>
            <h2 className="text-[36px] font-bold text-[#0f172a] leading-none mb-2">{totalTeachers}</h2>
            <p className="text-[13px] text-slate-500">All available</p>
          </div>
          <div className="bg-emerald-50 text-emerald-600 p-3 rounded-full">
            <Users className="w-6 h-6" />
          </div>
        </div>

        {/* Attendance Today */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex justify-between items-start">
          <div>
            <p className="text-[13px] font-medium text-slate-500 mb-2">Attendance Today</p>
            <h2 className="text-[36px] font-bold text-[#0f172a] leading-none mb-2">0%</h2>
            <p className="text-[13px] text-slate-500">0 of {totalStudents} students present</p>
          </div>
          <div className="bg-amber-50 text-amber-600 p-3 rounded-full">
            <ClipboardList className="w-6 h-6" />
          </div>
        </div>

        {/* Active Substitutions */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex justify-between items-start">
          <div>
            <p className="text-[13px] font-medium text-slate-500 mb-2">Active Substitutions</p>
            <h2 className="text-[36px] font-bold text-[#0f172a] leading-none mb-2">0</h2>
            <p className="text-[13px] text-slate-500">No active assignments</p>
          </div>
          <div className="bg-blue-50 text-blue-600 p-3 rounded-full">
            <AlertCircle className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Warning Banner */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 mb-8 flex items-start gap-4">
        <div className="mt-1 bg-red-50 text-red-600 p-1.5 rounded-full">
          <AlertCircle className="w-5 h-5" />
        </div>
        <div className="flex-1">
          <h3 className="text-[15px] font-bold text-[#0f172a] mb-1">Teachers Not Present Today</h3>
          <p className="text-[14px] text-slate-600 mb-3">
            {totalTeachers} active teachers have not checked in. Assign substitutes to manage class schedules.
          </p>
          <button className="text-[13px] font-semibold text-[#0f172a] flex items-center gap-2 hover:text-blue-600 transition-colors">
            <Users className="w-4 h-4" /> View Missing Teachers
          </button>
        </div>
      </div>

      {/* Middle Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">

        {/* Left: Student Distribution */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h3 className="text-[16px] font-bold text-[#0f172a]">Student Distribution by Grade</h3>
            <button className="text-[13px] font-semibold text-[#0f172a] hover:text-blue-600 transition-colors">View classes</button>
          </div>
          <div className="p-6 flex-1 space-y-6 overflow-y-auto max-h-[300px]">
            {sortedGrades.length === 0 ? (
              <p className="text-slate-500 text-sm">No students enrolled yet.</p>
            ) : (
              sortedGrades.map(([grade, count], i) => (
                <div key={i}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[14px] font-semibold text-[#0f172a]">{grade}</span>
                    <span className="text-[13px] font-medium text-slate-500">{count} students</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-[#3b82f6] h-full rounded-full transition-all duration-500"
                      style={{ width: `${(count / totalStudents) * 100}%` }}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right: School Overview */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col">
          <div className="p-6 border-b border-slate-100">
            <h3 className="text-[16px] font-bold text-[#0f172a]">School Overview</h3>
          </div>
          <div className="p-6 space-y-4">

            <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-[#f8fafc]">
              <div>
                <p className="text-[12px] font-medium text-slate-500 mb-0.5">Classes</p>
                <p className="text-[15px] font-bold text-[#0f172a]">{sortedGrades.length} Active</p>
              </div>
              <div className="text-slate-400"><GraduationCap className="w-5 h-5" /></div>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-[#f8fafc]">
              <div>
                <p className="text-[12px] font-medium text-slate-500 mb-0.5">Staff</p>
                <p className="text-[15px] font-bold text-[#0f172a]">{totalTeachers} Total</p>
              </div>
              <div className="text-slate-400"><Users className="w-5 h-5" /></div>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-[#f8fafc]">
              <div>
                <p className="text-[12px] font-medium text-slate-500 mb-0.5">Enrollment</p>
                <p className="text-[15px] font-bold text-[#0f172a]">{totalStudents} Students</p>
              </div>
              <div className="text-slate-400"><ClipboardList className="w-5 h-5" /></div>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-[#dcfce7] border border-[#bbf7d0]">
              <div>
                <p className="text-[12px] font-medium text-emerald-700 mb-0.5">Today's Rate</p>
                <p className="text-[15px] font-bold text-emerald-800">0% Present</p>
              </div>
              <div className="text-emerald-600"><TrendingUp className="w-5 h-5" /></div>
            </div>

          </div>
        </div>

      </div>

      {/* Bottom Section: Recent Admissions */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white">
          <div>
            <h3 className="text-[16px] font-bold text-[#0f172a]">Recent Student Admissions</h3>
            <p className="text-[13px] text-slate-500 mt-1">Latest enrollments</p>
          </div>
          <Link to="/students" className="text-[13px] font-semibold text-[#0f172a] hover:text-blue-600 transition-colors">
            View all
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white border-b border-slate-100">
                <th className="py-4 px-6 font-semibold text-slate-500 text-[12px] uppercase tracking-wider">GR NUMBER</th>
                <th className="py-4 px-6 font-semibold text-slate-500 text-[12px] uppercase tracking-wider">STUDENT NAME</th>
                <th className="py-4 px-6 font-semibold text-slate-500 text-[12px] uppercase tracking-wider">CLASS</th>
                <th className="py-4 px-6 font-semibold text-slate-500 text-[12px] uppercase tracking-wider">STATUS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {recentStudents.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-slate-500 text-sm">No recent enrollments.</td>
                </tr>
              ) : (
                recentStudents.map((student) => (
                  <tr key={student._id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 px-6 text-[14px] font-bold text-[#0f172a] font-mono">{student.legacyId}</td>
                    <td className="py-4 px-6 text-[14px] font-semibold text-[#0f172a]">
                      {student.firstName} {student.lastName}
                    </td>
                    <td className="py-4 px-6 text-[14px] text-slate-600">
                      {student.grade || 'Undefined'}
                    </td>
                    <td className="py-4 px-6">
                      <span className="bg-[#dcfce7] text-[#15803d] px-2.5 py-1 rounded-full text-[12px] font-bold tracking-wide">
                        Active
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom Grid: Teacher Status & Upcoming Events */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        
        {/* Left: Teacher Status */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <div className="mb-6">
            <h3 className="text-[16px] font-bold text-[#0f172a]">Teacher Status</h3>
            <p className="text-[13px] text-slate-500 mt-1">Current availability</p>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl border border-[#bbf7d0] bg-[#ecfdf5]">
              <div>
                <p className="text-[14px] font-bold text-[#0f172a] mb-0.5">Active Teachers</p>
                <p className="text-[13px] text-slate-600">{totalTeachers} available today</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-[#bbf7d0] text-[#166534] flex items-center justify-center text-[13px] font-bold">
                {totalTeachers}
              </div>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl border border-[#fef3c7] bg-[#fffbeb]">
              <div>
                <p className="text-[14px] font-bold text-[#0f172a] mb-0.5">On Leave</p>
                <p className="text-[13px] text-slate-600">0 unavailable</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-[#fef3c7] text-[#92400e] flex items-center justify-center text-[13px] font-bold">
                0
              </div>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl border border-[#f1f5f9] bg-[#f8fafc]">
              <div>
                <p className="text-[14px] font-bold text-[#0f172a] mb-0.5">Substitutions</p>
                <p className="text-[13px] text-slate-600">0 active assignments</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-[#f1f5f9] text-[#475569] flex items-center justify-center text-[13px] font-bold">
                0
              </div>
            </div>
          </div>
        </div>

        {/* Right: Upcoming Events */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <div className="mb-6">
            <h3 className="text-[16px] font-bold text-[#0f172a]">Upcoming Events</h3>
            <p className="text-[13px] text-slate-500 mt-1">This week</p>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 rounded-xl border border-slate-200 bg-white">
              <div className="mt-0.5 text-[#334155]">
                <User className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[14px] font-bold text-[#0f172a] mb-1">Parent-Teacher Meeting</p>
                <div className="flex items-center gap-1.5 text-[13px] text-slate-500">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Friday 2:00 PM</span>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl border border-slate-200 bg-white">
              <div className="mt-0.5 text-[#334155]">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[14px] font-bold text-[#0f172a] mb-1">Sports Day Registrations</p>
                <div className="flex items-center gap-1.5 text-[13px] text-slate-500">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Tomorrow 9:00 AM</span>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl border border-slate-200 bg-white">
              <div className="mt-0.5 text-[#334155]">
                <Megaphone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[14px] font-bold text-[#0f172a] mb-1">School Assembly</p>
                <div className="flex items-center gap-1.5 text-[13px] text-slate-500">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Monday 8:00 AM</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
