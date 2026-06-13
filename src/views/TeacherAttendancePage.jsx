import React, { useState } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const INITIAL_ROSTER = [
  { id: '01', name: 'Alice Freeman', rollNo: '01', status: 'Present', avatar: 'https://unsplash.com' },
  { id: '02', name: 'David Martinez', rollNo: '02', status: 'Absent', avatar: 'https://unsplash.com' },
  { id: '03', name: 'Emma Chen', rollNo: '03', status: 'Present', avatar: 'https://unsplash.com' },
  { id: '04', name: 'James Wilson', rollNo: '04', status: 'Late', avatar: 'https://unsplash.com' },
  { id: '05', name: 'Priya Patel', rollNo: '05', status: 'Present', avatar: 'https://unsplash.com' },
  { id: '06', name: 'Mateo Garcia', rollNo: '06', status: 'Present', avatar: 'https://unsplash.com' },
];

const ANALYTICS_DATA = [
  { name: 'Jan', Present: 85, Absent: 10 },
  { name: 'Feb', Present: 80, Absent: 12 },
  { name: 'Mar', Present: 90, Absent: 8 },
  { name: 'Apr', Present: 88, Absent: 10 },
];

const CLASS_SUMMARIES = [
  { name: 'Class 10-A', rate: 92 },
  { name: 'Class 10-B', rate: 96 },
  { name: 'Class 10-C', rate: 85 },
  { name: 'Class 10-D', rate: 96 },
];

export default function TeacherAttendancePage() {
  const [roster, setRoster] = useState(INITIAL_ROSTER);
  const [selectedClass, setSelectedClass] = useState('Class 10-A Mathematics');
  // Initializes automatically to today's short ISO date standard (YYYY-MM-DD)
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  // 1. Live State Counter Tracking Engine
  const presentCount = roster.filter(s => s.status === 'Present').length;
  const absentCount = roster.filter(s => s.status === 'Absent').length;
  const lateCount = roster.filter(s => s.status === 'Late').length;

  const handleStatusChange = (studentId, newStatus) => {
    setRoster(prev => prev.map(student => 
      student.id === studentId ? { ...student, status: newStatus } : student
    ));
  };

  const handleSaveAttendance = () => {
    alert(`Attendance data saved successfully for ${selectedClass} on date: ${selectedDate}!`);
  };

  return (
    <div className="w-full font-sans pb-24 relative min-h-[calc(100vh-140px)] text-slate-800">
      
      {/* HEADER HERO AREA */}
      <section className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Attendance Marking</h1>
        </div>
        <button 
          type="button"
          onClick={handleSaveAttendance}
          className="px-5 py-2.5 bg-[#4F39F6] text-white font-bold text-xs rounded-xl hover:bg-[#3b27db] shadow-md shadow-indigo-600/10 transition cursor-pointer"
        >
          💾 Save Attendance
        </button>
      </section>

      {/* TOP ANALYTICS METRIC COUNTER BOXES */}
      <section className="grid grid-cols-3 gap-4 mb-6 max-w-3xl">
        <div className="bg-[#EBF7F2] border border-emerald-100 rounded-2xl p-4 text-center">
          <span className="text-2xl font-black text-emerald-600 block">{presentCount}</span>
          <span className="text-xs font-bold text-emerald-600 mt-0.5 block">Present</span>
        </div>
        <div className="bg-[#FDF2F2] border border-rose-100 rounded-2xl p-4 text-center">
          <span className="text-2xl font-black text-rose-600 block">{absentCount}</span>
          <span className="text-xs font-bold text-rose-600 mt-0.5 block">Absent</span>
        </div>
        <div className="bg-[#FFF9EE] border border-amber-100 rounded-2xl p-4 text-center">
          <span className="text-2xl font-black text-amber-600 block">{lateCount}</span>
          <span className="text-xs font-bold text-amber-600 mt-0.5 block">Late</span>
        </div>
      </section>

      {/* TWO COLUMN MASTER GRAPHICS ROW */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
        
        {/* LEFT COLUMN WORKSPACE: CONTROLS & STUDENT LIST */}
        <div className="xl:col-span-2 space-y-4">
          
          {/* FILTER CONTROL MENU BLOCK */}
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex flex-wrap gap-4 items-center">
            
            <div className="relative">
              <select 
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="appearance-none pl-4 pr-10 py-2 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 bg-white focus:outline-none focus:ring-1 focus:ring-[#4F39F6] cursor-pointer"
              >
                <option value="Class 10-A Mathematics">Class 10-A Mathematics</option>
                <option value="Class 10-B Mathematics">Class 10-B Mathematics</option>
                <option value="Class 10-C Advanced Algebra">Class 10-C Advanced Algebra</option>
                <option value="Class 10-D Statistics">Class 10-D Statistics</option>
              </select>
              <span className="absolute right-3.5 top-3 text-[9px] text-slate-400 pointer-events-none">▼</span>
            </div>

            {/* 📅 INTERACTIVE CALENDAR SELECTION CONTROL */}
            <div className="relative flex items-center bg-white border border-slate-200 rounded-xl px-3 py-1.5 shadow-2xs hover:border-slate-300 transition-colors group">
              <span className="text-slate-400 text-xs mr-2 transition-colors group-hover:text-[#4F39F6]">
                📅
              </span>
              <input 
                type="date" 
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="bg-transparent text-xs font-bold text-slate-700 focus:outline-none cursor-pointer tracking-wide uppercase"
              />
            </div>

            <span className="text-xs font-extrabold text-slate-400 ml-auto">
              {roster.length} Students
            </span>
          </div>

          {/* ROSTER ROW LIST CONTAINER */}
          <div className="space-y-2.5">
            {roster.map((student) => (
              <div key={student.id} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between gap-4">
                
                {/* Profile Detail Block */}
                <div className="flex items-center gap-3">
                  <img 
                    src={student.avatar} 
                    alt={student.name} 
                    className="w-10 h-10 rounded-full object-cover border border-slate-100 shrink-0"
                  />
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-sm leading-tight">{student.name}</h3>
                    <p className="text-[10px] text-slate-400 font-bold mt-0.5">Roll No: {student.rollNo}</p>
                  </div>
                </div>

                {/* Right Interactive Action Grid */}
                <div className="flex items-center gap-2">
                  
                  {/* Present Button */}
                  <button
                    type="button"
                    onClick={() => handleStatusChange(student.id, 'Present')}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all flex items-center gap-1 cursor-pointer ${
                      student.status === 'Present'
                        ? 'bg-[#EBF7F2] text-[#059669] border border-emerald-200 font-black'
                        : 'bg-white text-slate-400 border border-slate-200/80 hover:bg-slate-50'
                    }`}
                  >
                    <span>✓ Present</span>
                  </button>

                  {/* Absent Button */}
                  <button
                    type="button"
                    onClick={() => handleStatusChange(student.id, 'Absent')}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all flex items-center gap-1 cursor-pointer ${
                      student.status === 'Absent'
                        ? 'bg-[#FDF2F2] text-[#DC2626] border border-rose-200 font-black'
                        : 'bg-white text-slate-400 border border-slate-200/80 hover:bg-slate-50'
                    }`}
                  >
                    <span>✕ Absent</span>
                  </button>

                  {/* Late Button */}
                  <button
                    type="button"
                    onClick={() => handleStatusChange(student.id, 'Late')}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all flex items-center gap-1 cursor-pointer ${
                      student.status === 'Late'
                        ? 'bg-[#FFF9EE] text-[#D97706] border border-amber-200 font-black'
                        : 'bg-white text-slate-400 border border-slate-200/80 hover:bg-slate-50'
                    }`}
                  >
                    <span>🕒 Late</span>
                  </button>

                </div>

              </div>
            ))}
          </div>

        </div>

        {/* RIGHT COLUMN WORKSPACE: MONTHLY ANALYTICS CARD PANEL */}
        <div className="bg-white p-6 rounded-[28px] border border-slate-100 shadow-sm space-y-6">
          <div>
            <h3 className="text-base font-black text-slate-900">Monthly Analytics</h3>
          </div>

          {/* Bar Chart Visual Node Rendering */}
          <div className="h-44 text-[10px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ANALYTICS_DATA} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" tickLine={false} />
                <YAxis stroke="#94a3b8" tickLine={false} />
                <Tooltip />
                <Bar dataKey="Present" fill="#6366f1" maxBarSize={12} />
                <Bar dataKey="Absent" fill="#fca5a5" maxBarSize={12} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Class Summary Metrics Progress Lists */}
          <div className="space-y-3.5 pt-2 border-t border-slate-50">
            {CLASS_SUMMARIES.map((item) => (
              <div key={item.name} className="flex flex-col gap-1">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-slate-800">{item.name}</span>
                  <span className="text-slate-900 font-black">{item.rate}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-[#6366f1] rounded-full" 
                    style={{ width: `${item.rate}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* FLOATING ACTION TOOL: FIXED AI ASSISTANT POSITION BOX */}
      <div className="fixed bottom-6 right-8 z-40">
        <button 
          type="button"
          className="flex items-center gap-2 px-5 py-3 bg-[#4F39F6] text-white font-bold text-sm rounded-full hover:bg-[#3b27db] shadow-xl shadow-indigo-600/30 transition transform hover:scale-105 cursor-pointer"
        >
          <span>✨ AI Assistant</span>
        </button>
      </div>

    </div>
  );
}
