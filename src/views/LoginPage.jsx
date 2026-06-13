import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const navigate = useNavigate();
  const [activeRole, setActiveRole] = useState('admin'); // State to toggle 'admin' | 'teacher'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    
    // Basic structural validation
    if (!email.trim() || !password.trim()) {
      setError("Please fill out all credential fields.");
      return;
    }

    if (email.includes('@') && password.length >= 6) {
      setError('');
      
      // Save the active role state to local storage before navigating
      localStorage.setItem('userRole', activeRole);
      
      // Route back to the home layout which handles role-based views
      navigate('/'); 
    } else {
      setError("Invalid parameters. Password must contain at least 6 characters.");
    }
  };

  return (
    <div className="min-h-screen w-full flex bg-slate-900 antialiased font-sans relative overflow-hidden items-center justify-center">
      
      {/* FULL BACKGROUND WALLPAPER BLUR MOCK PANEL */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://unsplash.com" 
          alt="Careerwave Background" 
          className="w-full h-full object-cover blur-xs brightness-[0.35]"
        />
      </div>

      {/* CENTERED CREAM CARD STRUCTURE */}
      <div className="bg-[#FFF8EE] rounded-[32px] p-8 md:p-12 w-full max-w-2xl shadow-2xl relative z-10 mx-4 transition-all duration-300">
        
        {/* HEADER TITLES */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Welcome Back</h1>
          <p className="text-sm font-semibold text-slate-400 mt-1">Sign into your careerwave account</p>
        </div>

        {/* ROLE PICKER TOGGLE MATRIX */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <button
            type="button"
            onClick={() => { setActiveRole('admin'); setError(''); }}
            className={`py-3 px-6 rounded-full font-bold text-sm transition-all duration-200 cursor-pointer ${
              activeRole === 'admin'
                ? 'bg-[#7C5CFC] text-white shadow-lg shadow-indigo-600/20'
                : 'bg-transparent text-slate-800 border border-slate-300 hover:bg-slate-100/50'
            }`}
          >
            Admin
          </button>
          <button
            type="button"
            onClick={() => { setActiveRole('teacher'); setError(''); }}
            className={`py-3 px-6 rounded-full font-bold text-sm transition-all duration-200 cursor-pointer ${
              activeRole === 'teacher'
                ? 'bg-[#7C5CFC] text-white shadow-lg shadow-indigo-600/20'
                : 'bg-transparent text-slate-800 border border-slate-300 hover:bg-slate-100/50'
            }`}
          >
            Teacher
          </button>
        </div>

        {/* SUBMIT FORM WRAPPER */}
        <form onSubmit={handleLoginSubmit} className="space-y-6">
          
          {/* Error Feed feedback row view */}
          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs font-bold text-rose-600 flex items-center gap-2">
              <span>⚠️ {error}</span>
            </div>
          )}

          {/* EMAIL INPUT CONTROLS */}
          <div className="flex flex-col gap-2">
            <label className="text-base font-bold text-slate-900">Email</label>
            <div className="relative w-full">
              <span className="absolute left-4 top-3.5 text-slate-400 text-sm">✉️</span>
              <input 
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(''); }}
                placeholder="Enter your Email"
                className="w-full pl-12 pr-4 py-3.5 border border-slate-300 rounded-2xl text-sm bg-transparent text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#7C5CFC] focus:border-transparent transition-all"
              />
            </div>
          </div>

          {/* PASSWORD INPUT CONTROLS */}
          <div className="flex flex-col gap-2">
            <label className="text-base font-bold text-slate-900">Password</label>
            <div className="relative w-full">
              <span className="absolute left-4 top-3.5 text-slate-400 text-sm">🔒</span>
              <input 
                type="password"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(''); }}
                placeholder="Enter your password"
                className="w-full pl-12 pr-4 py-3.5 border border-slate-300 rounded-2xl text-sm bg-transparent text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#7C5CFC] focus:border-transparent transition-all"
              />
            </div>
          </div>

          {/* SUBMIT BUTTON CONTROL */}
          <div className="pt-2">
            <button 
              type="submit"
              className="w-full py-4 bg-[#7C5CFC] hover:bg-[#6846E5] text-white font-bold text-sm rounded-full transition duration-200 shadow-xl shadow-indigo-600/10 cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Sign in</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
