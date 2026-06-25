import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { LayoutDashboard, Users, BookOpen, GraduationCap, Settings } from 'lucide-react';

export default function Sidebar() {
  const links = [
    { name: 'Main Menu', path: '/', icon: LayoutDashboard },
    { name: 'Students', path: '/students', icon: Users },
    { name: 'Teachers', path: '/teachers', icon: BookOpen },
    { name: 'Results', path: '/results', icon: GraduationCap },
  ];

  return (
    <div className="w-64 bg-slate-900 text-white flex flex-col h-full shadow-2xl">
      <Link to="/" className="p-6 flex items-center space-x-3 mb-6 hover:opacity-90 transition-opacity">
        <div className="bg-indigo-500 p-2 rounded-lg">
          <BookOpen className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-xl font-bold tracking-wider text-slate-100">EduManage</h1>
      </Link>
      
      <nav className="flex-1 px-4 space-y-2">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive 
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900/50' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{link.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 mt-auto">
        <button className="flex items-center space-x-3 px-4 py-3 w-full rounded-xl text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition-colors">
          <Settings className="w-5 h-5" />
          <span className="font-medium">Settings</span>
        </button>
      </div>
    </div>
  );
}
