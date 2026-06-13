import React, { useState } from 'react';

const MOCK_STUDENTS_DATA = [
  { id: 'STU-2023-001', name: 'Emma Watson', classSection: '10-A', attendance: 98, status: 'Excellent', grade: 'Grade A+', score: 92, avatar: 'https://unsplash.com' },
  { id: 'STU-2023-042', name: 'Marcus Johnson', classSection: '10-B', attendance: 82, status: 'Need Attention', grade: 'Grade B', score: 76, avatar: 'https://unsplash.com' },
  { id: 'STU-2023-118', name: 'Sophia Chen', classSection: '10-A', attendance: 100, status: 'Excellent', grade: 'Grade A', score: 88, avatar: 'https://unsplash.com' },
  { id: 'STU-2023-055', name: 'Lucas Garcia', classSection: '10-C', attendance: 68, status: 'At Risk', grade: 'Grade C', score: 58, avatar: 'https://unsplash.com' },
  { id: 'STU-2023-069', name: 'Olivia Smith', classSection: '10-B', attendance: 94, status: 'Good', grade: 'Grade A-', score: 84, avatar: 'https://unsplash.com' },
  { id: 'STU-2023-201', name: 'Ethan Nguyen', classSection: '10-A', attendance: 88, status: 'Need Attention', grade: 'Grade B+', score: 79, avatar: 'https://unsplash.com' },
  { id: 'STU-2023-227', name: 'Aarohi Patel', classSection: '10-A', attendance: 96, status: 'Excellent', grade: 'Grade A', score: 90, avatar: 'https://unsplash.com' },
  { id: 'STU-2023-238', name: 'Daniel Rivera', classSection: '10-B', attendance: 71, status: 'At Risk', grade: 'Grade C+', score: 64, avatar: 'https://unsplash.com' },
  { id: 'STU-2023-244', name: 'Layla Hassan', classSection: '10-A', attendance: 91, status: 'Good', grade: 'Grade B+', score: 81, avatar: 'https://unsplash.com' },
  { id: 'STU-2023-251', name: 'Noah Tan', classSection: '10-C', attendance: 84, status: 'Need Attention', grade: 'Grade B', score: 74, avatar: 'https://unsplash.com' },
  { id: 'STU-2023-263', name: 'Isabella Turner', classSection: '10-A', attendance: 97, status: 'Excellent', grade: 'Grade A+', score: 95, avatar: 'https://unsplash.com' },
  { id: 'STU-2023-271', name: 'Rohan Mehta', classSection: '10-B', attendance: 86, status: 'Need Attention', grade: 'Grade B+', score: 78, avatar: 'https://unsplash.com' },
  { id: 'STU-2023-284', name: 'Camila Torres', classSection: '10-B', attendance: 92, status: 'Good', grade: 'Grade A-', score: 85, avatar: 'https://unsplash.com' },
  { id: 'STU-2023-291', name: 'Jamal Brown', classSection: '10-C', attendance: 65, status: 'At Risk', grade: 'Grade C', score: 55, avatar: 'https://unsplash.com' },
  { id: 'STU-2023-304', name: 'Mia Park', classSection: '10-D', attendance: 95, status: 'Excellent', grade: 'Grade A', score: 89, avatar: 'https://unsplash.com' },
  { id: 'STU-2023-319', name: 'Omar Khalid', classSection: '10-B', attendance: 80, status: 'Need Attention', grade: 'Grade B+', score: 70, avatar: 'https://unsplash.com' },
];

export default function StudentsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [classFilter, setClassFilter] = useState('All Classes');

  // 1. Dual Filter Processing Pipeline
  const filteredStudents = MOCK_STUDENTS_DATA.filter((student) => {
    const matchesSearch = 
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.id.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesClass = classFilter === 'All Classes' || student.classSection === classFilter;
    
    return matchesSearch && matchesClass;
  });

  // 2. Conditional Styling: Status Text & Badges
  const getAttendanceStyle = (status) => {
    switch (status) {
      case 'Excellent': return 'text-emerald-500';
      case 'Good': return 'text-emerald-400';
      case 'Need Attention': return 'text-amber-500';
      case 'At Risk': return 'text-rose-500';
      default: return 'text-slate-500';
    }
  };

  // 3. Conditional Styling: Performance Progress Fill Colors
  const getPerformanceBarColor = (score) => {
    if (score >= 85) return 'bg-[#4F39F6]'; // High Performance Purple
    if (score >= 70) return 'bg-amber-600'; // Mid Attention Yellow/Orange
    return 'bg-rose-500'; // Low Range Red
  };

  return (
    <div className="w-full font-sans pb-24 relative min-h-[calc(100vh-140px)]">
      
      {/* HEADER SECTION */}
      <div className="mb-6">
        <h1 className="text-2xl font-black text-slate-900">Students</h1>
      </div>

      {/* FILTER CONTROL DECK BAR */}
      <div className="bg-white rounded-2xl border border-slate-100 p-4 mb-6 shadow-xs flex flex-col sm:flex-row justify-between items-center gap-4">
        
        {/* Input Text Box Field Wrapper */}
        <div className="relative w-full sm:w-80">
          <span className="absolute left-3.5 top-2.5 text-slate-400 text-xs">🔍</span>
          <input 
            type="text" 
            placeholder="Search by name or ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-xs font-semibold bg-slate-50/40 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#4F39F6] focus:bg-white transition-all"
          />
        </div>

        {/* Dropdown Filter Select Trigger Menu */}
        <div className="relative w-full sm:w-auto shrink-0">
          <span className="absolute left-3.5 top-2.5 text-slate-600 text-xs">⏳</span>
          <select
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            className="w-full sm:w-auto appearance-none pl-9 pr-10 py-2 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 bg-white focus:outline-none focus:ring-1 focus:ring-[#4F39F6] cursor-pointer"
          >
            <option value="All Classes">All Classes</option>
            <option value="10-A">Class 10-A</option>
            <option value="10-B">Class 10-B</option>
            <option value="10-C">Class 10-C</option>
            <option value="10-D">Class 10-D</option>
          </select>
          <span className="absolute right-3.5 top-3 text-[9px] text-slate-400 pointer-events-none">▼</span>
        </div>
      </div>

      {/* DIRECTORY ROSTER DATA TABLE CONTAINER */}
      <div className="bg-white rounded-[24px] border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                <th className="py-4 px-6 min-w-[240px]">Student</th>
                <th className="py-4 px-4">Class</th>
                <th className="py-4 px-6">Attendance %</th>
                <th className="py-4 px-6 min-w-[200px]">Performance</th>
              </tr>
            </thead>
            <tbody className="text-xs font-bold text-slate-700 divide-y divide-slate-100/70">
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan="4" className="py-12 text-center text-slate-400 font-medium bg-white">
                    No matching student profiles found inside records.
                  </td>
                </tr>
              ) : (
                filteredStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-slate-50/30 transition-colors">
                    
                    {/* Student Identity Identity Grouping Cell */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <img 
                          src={student.avatar} 
                          alt={student.name}
                          className="w-10 h-10 rounded-full object-cover border border-slate-100/60 shadow-xs shrink-0"
                        />
                        <div>
                          <p className="font-extrabold text-slate-900 text-sm leading-tight">{student.name}</p>
                          <p className="text-[10px] text-slate-400 font-bold mt-0.5 tracking-wide">{student.id}</p>
                        </div>
                      </div>
                    </td>

                    {/* Class Pill Tag Cell */}
                    <td className="py-4 px-4">
                      <span className="inline-block px-3 py-1 bg-[#EEECFF] text-[#4F39F6] rounded-md font-extrabold text-[11px] min-w-[54px] text-center">
                        {student.classSection}
                      </span>
                    </td>

                    {/* Attendance Score Metrics Cell */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <span className="text-slate-900 font-black text-sm">{student.attendance}%</span>
                        <span className={`text-[11px] font-extrabold ${getAttendanceStyle(student.status)}`}>
                          {student.status}
                        </span>
                      </div>
                    </td>

                                       {/* Performance Line Progression Cell */}
                    <td className="py-4 px-6">
                      <div className="max-w-[180px]">
                        <div className="flex justify-between items-center text-[11px] font-extrabold mb-1.5">
                          <span className="text-slate-900">{student.grade}</span>
                          <span className="text-slate-500 font-mono">{student.score}/100</span>
                        </div>
                        {/* Progress track element bar wrapper */}
                        <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all duration-300 ${getPerformanceBarColor(student.score)}`}
                            style={{ width: `${student.score}%` }}
                          />
                        </div>
                      </div>
                    </td>

                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* BOTTOM PAGINATION SUBFOOTER CONTROLS ROW */}
      {filteredStudents.length > 0 && (
        <div className="p-4 bg-white border-t border-slate-100 flex justify-center items-center gap-2 mt-4 rounded-xl border">
          <button type="button" className="p-1.5 rounded-lg border border-slate-200 text-slate-400 hover:bg-slate-50 disabled:opacity-40 transition-colors text-[10px]" disabled>
            ◀
          </button>
          <button type="button" className="p-1.5 rounded-lg border border-slate-200 text-slate-400 hover:bg-slate-50 disabled:opacity-40 transition-colors text-[10px]" disabled>
            ▶
          </button>
        </div>
      )}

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
