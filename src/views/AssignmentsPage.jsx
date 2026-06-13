import React, { useState } from 'react';

const INITIAL_ASSIGNMENTS = [
  { id: 1, title: 'Quadratic Equations Practice set', meta: '2 Files attached', isGroup: false, classSection: '10-A', dueDate: '2026-04-15', dateLabel: 'Apr 15 2026', submitted: 28, total: 30, suffix: 'Submitted', status: 'Active' },
  { id: 2, title: 'Algebraic Expressions', meta: '1 File attached', isGroup: false, classSection: '10-C', dueDate: '2026-04-13', dateLabel: 'Apr 13 2026', submitted: 30, total: 30, suffix: 'Submitted', status: 'Needs Grading' },
  { id: 3, title: 'Statistics chapter 4 problems', meta: '3 Files attached', isGroup: false, classSection: '10-D', dueDate: '2026-04-18', dateLabel: 'Apr 18 2026', submitted: 25, total: 25, suffix: 'Submitted', status: 'Completed' },
  { id: 4, title: 'Trigonometry Introduction Quiz', meta: '1 File attached', isGroup: false, classSection: '10-B', dueDate: '2026-04-10', dateLabel: 'Apr 10 2026', submitted: 12, total: 24, suffix: 'Submitted', status: 'Active' },
  { id: 5, title: 'Coordinate Geometry Final Project', meta: 'Group Project', isGroup: true, classSection: '10-A', dueDate: '2026-04-25', dateLabel: 'Apr 25 2026', submitted: 6, total: 8, suffix: 'Groups', status: 'Active' },
];

export default function AssignmentsPage() {
  const [assignments, setAssignments] = useState(INITIAL_ASSIGNMENTS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Filtering States
  const [searchQuery, setSearchQuery] = useState('');
  const [classFilter, setClassFilter] = useState('All Classes');
  const [statusFilter, setStatusFilter] = useState('All Status');

  // New Form Fields States
  const [title, setTitle] = useState('');
  const [maxScore, setMaxScore] = useState('');
  const [targetClass, setTargetClass] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [errors, setErrors] = useState({});

  // Summary Widgets Metrics Calculations
  const activeCount = assignments.filter(a => a.status === 'Active').length;
  const gradingCount = assignments.filter(a => a.status === 'Needs Grading').length;
  const completedCount = assignments.filter(a => a.status === 'Completed').length;

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTitle('');
    setMaxScore('');
    setTargetClass('');
    setDueDate('');
    setErrors({});
  };

  const handleCreateAssignment = (e) => {
    e.preventDefault();
    const validationErrors = {};

    if (!title.trim()) validationErrors.title = 'Assignment title is required';
    if (!maxScore.trim()) validationErrors.maxScore = 'Max score is required';
    if (!targetClass.trim()) validationErrors.targetClass = 'Class section designation is required';
    if (!dueDate.trim()) validationErrors.dueDate = 'Due date parameter is required';

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Format input date into structured layout label presentation
    const dateObj = new Date(dueDate);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const formattedLabel = `${months[dateObj.getMonth()]} ${dateObj.getDate()} ${dateObj.getFullYear()}`;

    const newRecord = {
      id: Date.now(),
      title: title.trim(),
      meta: '0 Files attached',
      isGroup: false,
      classSection: targetClass.trim().toUpperCase(),
      dueDate: dueDate,
      dateLabel: formattedLabel,
      submitted: 0,
      total: 30,
      suffix: 'Submitted',
      status: 'Active'
    };

    setAssignments(prev => [newRecord, ...prev]);
    handleCloseModal();
  };

  // Dual-Tier Search and Menu Dropdown Pipeline Filter
  const filteredData = assignments.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesClass = classFilter === 'All Classes' || item.classSection === classFilter;
    const matchesStatus = statusFilter === 'All Status' || item.status === statusFilter;
    return matchesSearch && matchesClass && matchesStatus;
  });

  const getStatusBadgeStyle = (status) => {
    switch (status) {
      case 'Active': return 'bg-emerald-50 text-emerald-600 border border-emerald-100';
      case 'Needs Grading': return 'bg-amber-50 text-amber-600 border border-amber-100';
      case 'Completed': return 'bg-purple-50 text-purple-600 border border-purple-100';
      default: return 'bg-slate-50 text-slate-500 border border-slate-100';
    }
  };

  return (
    <div className="w-full font-sans pb-24 relative min-h-[calc(100vh-140px)] text-slate-800">
      
      {/* HEADER SECTION AREA */}
      <section className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900 mb-1">Assignments</h1>
        </div>
        <button 
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-2.5 bg-[#4F39F6] text-white font-bold text-xs rounded-xl hover:bg-[#3b27db] shadow-md shadow-indigo-600/10 transition cursor-pointer"
        >
          ➕ Create Assignment
        </button>
      </section>

      {/* METRIC CARD MODULES DISPLAY HEADER ROW */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#EEECFF] text-[#4F39F6] text-xl flex items-center justify-center font-bold">📋</div>
          <div>
            <h2 className="text-2xl font-black text-slate-900">{activeCount + gradingCount}</h2>
            <p className="text-xs text-slate-400 font-bold mt-0.5">Active Assignments</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 text-xl flex items-center justify-center font-bold">📝</div>
          <div>
            <h2 className="text-2xl font-black text-slate-900">{gradingCount}</h2>
            <p className="text-xs text-slate-400 font-bold mt-0.5">Needs Grading</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 text-xl flex items-center justify-center font-bold">✓</div>
          <div>
            <h2 className="text-2xl font-black text-slate-900">{completedCount}</h2>
            <p className="text-xs text-slate-400 font-bold mt-0.5">Completed</p>
          </div>
        </div>
      </section>

      {/* FILTER CONTROLS BAR SECTION */}
      <section className="bg-white rounded-2xl border border-slate-100 p-4 mb-6 shadow-xs flex flex-col sm:flex-row justify-between items-center gap-4">
        
        {/* Search Input Bar Element */}
        <div className="relative w-full sm:w-80">
          <span className="absolute left-3.5 top-2.5 text-slate-400 text-xs">🔍</span>
          <input 
            type="text" 
            placeholder="Search assignments..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-xs font-semibold bg-slate-50/40 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#4F39F6] focus:bg-white transition-all"
          />
        </div>

        {/* Dropdown Select Controls Layer Wrapper */}
        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          
          {/* Class drop selector */}
          <div className="relative">
            <select
              value={classFilter}
              onChange={(e) => setClassFilter(e.target.value)}
              className="appearance-none pl-4 pr-10 py-2 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 bg-white focus:outline-none focus:ring-1 focus:ring-[#4F39F6] cursor-pointer"
            >
              <option value="All Classes">All Classes</option>
              <option value="10-A">Class 10-A</option>
              <option value="10-B">Class 10-B</option>
              <option value="10-C">Class 10-C</option>
              <option value="10-D">Class 10-D</option>
            </select>
            <span className="absolute right-3.5 top-3 text-[9px] text-slate-400 pointer-events-none">▼</span>
          </div>

          {/* Status drop selector */}
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="appearance-none pl-4 pr-10 py-2 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 bg-white focus:outline-none focus:ring-1 focus:ring-[#4F39F6] cursor-pointer"
            >
              <option value="All Status">All Status</option>
              <option value="Active">Active</option>
              <option value="Needs Grading">Needs Grading</option>
              <option value="Completed">Completed</option>
            </select>
            <span className="absolute right-3.5 top-3 text-[9px] text-slate-400 pointer-events-none">▼</span>
          </div>

        </div>
      </section>

      {/* CORE DATA LEDGER TABLE FRAMEVIEW */}
      <div className="bg-white rounded-[24px] border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
                        <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                <th className="py-4 px-6 min-w-[260px]">Assignment Title</th>
                <th className="py-4 px-4">Class</th>
                <th className="py-4 px-6">Due Date</th>
                <th className="py-4 px-6 min-w-[180px]">Submissions</th>
                <th className="py-4 px-4">Status</th>
                <th className="py-4 px-6 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="text-xs font-bold text-slate-700 divide-y divide-slate-100/70">
              {filteredData.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-slate-400 font-medium bg-white">
                    No assignment records match the selected parameters.
                  </td>
                </tr>
              ) : (
                filteredData.map((item) => {
                  const subPercentage = Math.round((item.submitted / item.total) * 100);
                  return (
                    <tr key={item.id} className="hover:bg-slate-50/30 transition-colors">
                      
                      {/* Title & Attachment metadata Cell */}
                      <td className="py-4 px-6">
                        <div>
                          <p className="font-extrabold text-slate-900 text-sm leading-tight mb-0.5">{item.title}</p>
                          <span className="text-[10px] text-slate-400 font-bold flex items-center gap-1">
                            {item.isGroup ? '👥 Group Project' : `📎 ${item.meta}`}
                          </span>
                        </div>
                      </td>

                      {/* Class section identifier pill cell */}
                      <td className="py-4 px-4">
                        <span className="inline-block px-3 py-1 bg-[#EEECFF] text-[#4F39F6] rounded-md font-extrabold text-[11px] min-w-[54px] text-center">
                          {item.classSection}
                        </span>
                      </td>

                      {/* Due Calendar Marker date output block cell */}
                      <td className="py-4 px-6 text-slate-500 font-medium">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-600">
                          <span className={item.status === 'Needs Grading' ? 'text-rose-500' : 'text-slate-400'}>📅</span>
                          <span>{item.dateLabel}</span>
                        </div>
                      </td>

                      {/* Progression status counter with visual slider cell */}
                      <td className="py-4 px-6">
                        <div className="max-w-[150px]">
                          <div className="flex justify-between items-center text-[11px] font-black text-slate-800 mb-1.5">
                            <span>{item.submitted} / {item.total} {item.suffix}</span>
                            <span className="font-mono text-slate-500">{subPercentage}%</span>
                          </div>
                          <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full transition-all duration-300 ${item.status === 'Completed' ? 'bg-purple-500' : 'bg-[#4F39F6]'}`}
                              style={{ width: `${subPercentage}%` }}
                            />
                          </div>
                        </div>
                      </td>

                      {/* Dynamic State Badging pill metric cell */}
                      <td className="py-4 px-4">
                        <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-black tracking-wide uppercase ${getStatusBadgeStyle(item.status)}`}>
                          {item.status}
                        </span>
                      </td>

                      {/* Action trigger interactive controls buttons cell */}
                      <td className="py-4 px-6 text-center">
                        <div className="flex items-center justify-center gap-2">
                          {item.status === 'Completed' ? (
                            <button type="button" className="px-3 py-1.5 border border-slate-200 text-[#4F39F6] hover:bg-slate-50 font-bold rounded-lg transition shadow-2xs cursor-pointer">
                              View
                            </button>
                          ) : (
                            <button type="button" className="px-3 py-1.5 bg-[#4F39F6] hover:bg-[#3b27db] text-white font-bold rounded-lg transition shadow-xs cursor-pointer">
                              Grade
                            </button>
                          )}
                          <button type="button" className="p-1.5 border border-slate-200 hover:bg-slate-50 text-slate-400 hover:text-slate-700 rounded-lg transition cursor-pointer">
                            📥
                          </button>
                        </div>
                      </td>

                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 🔳 POPUP PANEL MODAL SYSTEM DIALOG OVERLAY */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4" style={{ zIndex: 9999 }}>
          <div className="bg-white rounded-[28px] w-full max-w-xl p-8 shadow-2xl border border-slate-100 transform scale-100 transition-all">
            
            <h2 className="text-lg font-black text-slate-900 mb-6">Create New Assignment</h2>

            <form onSubmit={handleCreateAssignment} className="space-y-4">
              {/* Assignment Title input wrapper */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-700">Assignment Title</label>
                <input 
                  type="text" 
                  placeholder="eg midterm maths"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className={`w-full border px-4 py-2.5 rounded-xl text-xs font-medium focus:outline-none focus:ring-1 focus:ring-[#4F39F6] text-slate-800 bg-white ${errors.title ? 'border-rose-400 bg-rose-50/10' : 'border-slate-200'}`}
                />
                {errors.title && <span className="text-[10px] text-rose-500 font-bold">{errors.title}</span>}
              </div>

              {/* Grid Block splits entry options cells */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-700">Max Score</label>
                  <input 
                    type="number" 
                    placeholder="100"
                    value={maxScore}
                    onChange={(e) => setMaxScore(e.target.value)}
                    className={`w-full border px-4 py-2.5 rounded-xl text-xs font-medium focus:outline-none focus:ring-1 focus:ring-[#4F39F6] text-slate-800 bg-white ${errors.maxScore ? 'border-rose-400 bg-rose-50/10' : 'border-slate-200'}`}
                  />
                  {errors.maxScore && <span className="text-[10px] text-rose-500 font-bold">{errors.maxScore}</span>}
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-700">Class Target</label>
                  <input 
                    type="text" 
                    placeholder="eg 10-A"
                    value={targetClass}
                    onChange={(e) => setTargetClass(e.target.value)}
                    className={`w-full border px-4 py-2.5 rounded-xl text-xs font-medium focus:outline-none focus:ring-1 focus:ring-[#4F39F6] text-slate-800 bg-white ${errors.targetClass ? 'border-rose-400 bg-rose-50/10' : 'border-slate-200'}`}
                  />
                  {errors.targetClass && <span className="text-[10px] text-rose-500 font-bold">{errors.targetClass}</span>}
                </div>
              </div>

              {/* Interactive date selector box form line element */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-700">Due Date Timeline</label>
                <input 
                  type="date" 
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className={`w-full border px-4 py-2.5 rounded-xl text-xs font-bold text-slate-700 bg-white focus:outline-none focus:ring-1 focus:ring-[#4F39F6] ${errors.dueDate ? 'border-rose-400 bg-rose-50/10' : 'border-slate-200'}`}
                />
                {errors.dueDate && <span className="text-[10px] text-rose-500 font-bold">{errors.dueDate}</span>}
              </div>

              {/* FOOTER ACTIONS CANCEL SUBMIT BUTTON TRACK */}
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 mt-2">
                <button 
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2 border border-slate-200 text-slate-700 text-xs font-bold rounded-xl hover:bg-slate-50 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-[#4F39F6] hover:bg-[#3b27db] text-white text-xs font-bold rounded-xl transition cursor-pointer shadow-md"
                >
                  Create Assignment
                </button>
              </div>
            </form>

          </div>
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