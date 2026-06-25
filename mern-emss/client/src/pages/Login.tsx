import React, { useState } from 'react';
import { User, Lock, AlertCircle, School } from 'lucide-react';

interface LoginProps {
  onLoginSuccess: () => void;
}

export default function Login({ onLoginSuccess }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() === 'admin123@gmail.com' && password === 'areeb@123') {
      setError('');
      onLoginSuccess();
    } else {
      setError('Invalid username or password. Please try again.');
    }
  };

  return (
    <div className="relative flex min-h-screen w-screen items-center justify-center bg-[#f1f5f9] text-[#0f172a] overflow-hidden font-sans p-4 sm:p-6 md:p-8">
      {/* Soft background glow circles */}
      <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-blue-200/30 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-teal-100/30 blur-[130px] pointer-events-none" />

      {/* Professional Card with rounded edges and soft shadow */}
      <div className="relative z-10 flex flex-col md:flex-row w-full max-w-[1000px] min-h-[600px] rounded-[24px] bg-white shadow-[0_20px_50px_rgba(15,23,42,0.06)] border border-slate-200/50 overflow-hidden">
        
        {/* Left Column: Form Section */}
        <div className="w-full md:w-[50%] flex flex-col justify-between p-8 sm:p-12 lg:p-16 bg-white">
          
          {/* Logo Section */}
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-tr from-blue-600 to-indigo-600 text-white p-2.5 rounded-xl shadow-sm">
              <School className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-[20px] font-extrabold tracking-wider uppercase bg-gradient-to-r from-blue-900 to-indigo-900 bg-clip-text text-transparent leading-none">Academia</h1>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">School Management System</p>
            </div>
          </div>

          {/* Form container */}
          <div className="w-full py-8">
            <h2 className="text-[24px] font-bold text-slate-800 mb-1 tracking-tight">Login to your account</h2>
            <p className="text-[14px] text-slate-500 mb-8 font-medium">Please enter your institutional credentials to log in.</p>

            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="bg-red-50 text-red-600 p-4 rounded-xl text-[13px] font-semibold flex items-center gap-3 border border-red-100 shadow-sm animate-shake">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Username/Email Input */}
              <div className="space-y-1.5">
                <label className="text-[12px] font-bold text-slate-600 uppercase tracking-wider">Username or Email</label>
                <div className="relative flex items-center">
                  <div className="absolute left-4 text-slate-400">
                    <User className="w-5 h-5" />
                  </div>
                  <input
                    type="email"
                    placeholder="e.g. admin@school.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 text-[#0f172a] pl-12 pr-4 py-3.5 rounded-xl border border-slate-200 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100 text-[14px] font-medium placeholder:text-slate-400 transition-all"
                    required
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-1.5">
                <label className="text-[12px] font-bold text-slate-600 uppercase tracking-wider">Password</label>
                <div className="relative flex items-center">
                  <div className="absolute left-4 text-slate-400">
                    <Lock className="w-5 h-5" />
                  </div>
                  <input
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-50 text-[#0f172a] pl-12 pr-4 py-3.5 rounded-xl border border-slate-200 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100 text-[14px] font-medium placeholder:text-slate-400 transition-all"
                    required
                  />
                </div>
              </div>

              {/* Forgot password */}
              <div className="flex justify-between items-center text-[13px] pt-1">
                <a href="#forgot" className="font-semibold text-blue-600 hover:text-blue-800 transition-colors">
                  Forget password?
                </a>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3.5 rounded-xl text-[14px] font-bold hover:from-blue-700 hover:to-indigo-700 transition-all shadow-md hover:shadow-lg active:scale-[0.99] mt-2"
              >
                Log In
              </button>
            </form>
          </div>

          {/* Footer rights */}
          <div className="text-[11px] text-slate-400 font-medium">
            © {new Date().getFullYear()} Academia EMS. All rights reserved.
          </div>
        </div>

        {/* Right Column: Colorful, Modern Gradient Panel with School Illustration */}
        <div className="hidden md:flex w-[50%] bg-gradient-to-br from-blue-600 via-indigo-600 to-teal-500 p-12 relative flex-col justify-between overflow-hidden">
          {/* Subtle light/overlay graphics to give depth */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent z-0" />
          
          <div className="relative z-10 text-left">
            <span className="bg-white/15 text-white border border-white/20 px-3 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase">
              Management Portal
            </span>
          </div>

          {/* Illustration container */}
          <div className="relative z-10 flex-1 flex items-center justify-center p-4">
            <img
              src="/login_illustration.png"
              alt="School Illustration"
              className="w-full max-w-[340px] object-contain drop-shadow-[0_15px_30px_rgba(15,23,42,0.25)] animate-float"
            />
          </div>

          {/* Educational slogan overlay */}
          <div className="relative z-10 text-center text-white">
            <h3 className="text-[16px] font-bold mb-1">Empowering Education</h3>
            <p className="text-[12px] text-white/80 font-medium leading-relaxed max-w-[290px] mx-auto">
              Simplifying campus operations and administrative management.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
