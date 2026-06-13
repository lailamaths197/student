import React, { useState } from 'react';

const INITIAL_CALENDARS = [
  { id: 'cal-1', name: '2025-2026', start: '2025/08/01', end: '2026/06/30', status: 'Current', badgeStyle: 'bg-emerald-50 text-emerald-600 border-emerald-100' },
  { id: 'cal-2', name: '2024-2025', start: '2024/08/01', end: '2025/06/30', status: 'Past', badgeStyle: 'bg-slate-100 text-slate-500 border-slate-200' },
  { id: 'cal-3', name: '2023-2024', start: '2023/08/01', end: '2024/06/30', status: 'Past', badgeStyle: 'bg-slate-100 text-slate-500 border-slate-200' }
];

export default function AcademicYearTab() {
  const [years, setYears] = useState(INITIAL_CALENDARS);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const handleSaveYear = (e) => {
    e.preventDefault();
    if (!newName.trim() || !startDate || !endDate) {
      alert("Please specify a valid calendar name and date range configurations.");
      return;
    }

    const newYearItem = {
      id: `cal-${Date.now()}`,
      name: newName,
      start: startDate.replace(/-/g, '/'),
      end: endDate.replace(/-/g, '/'),
      status: 'Past',
      badgeStyle: 'bg-slate-100 text-slate-500 border-slate-200'
    };

    setYears([newYearItem, ...years]);
    setNewName(''); setStartDate(''); setEndDate('');
    setIsFormOpen(false);
  };

  return (
    <div className="space-y-4 animate-fadeIn">
      
      {/* TAB SUB-HEADER STRIP TITLE */}
      <div className="flex justify-between items-center bg-transparent pb-2">
        <div>
          <h2 className="text-xl font-bold text-slate-900 leading-tight">Academic Years</h2>
          <p className="text-xs font-semibold text-slate-400 mt-1">Manage school academic year calendar</p>
        </div>
        {!isFormOpen && (
          <button 
            onClick={() => setIsFormOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl shadow-md shadow-indigo-100 transition duration-200 cursor-pointer"
          >
            <i className="bi bi-plus-lg text-xs"></i> Add Year
          </button>
        )}
      </div>

      {/* NESTED ACCORDION ACTION DRAWER FORM BLOCK (FIGMA SCREEN REPLICA) */}
      {isFormOpen && (
        <form onSubmit={handleSaveYear} className="bg-[#F5F3FF]/40 rounded-3xl border border-indigo-100 p-6 shadow-xs space-y-5 animate-slideDown">
          <h3 className="text-sm font-black text-indigo-900 uppercase tracking-wider"><i className="bi bi-calendar-plus mr-2"></i>New Academic Year</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-600 uppercase">Year Name</label>
              <input type="text" placeholder="eg 2026-2027" value={newName} onChange={e => setNewName(e.target.value)} className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-600 uppercase">Start Date</label>
              <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none text-slate-400 uppercase font-semibold" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-600 uppercase">End Date</label>
              <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none text-slate-400 uppercase font-semibold" />
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="submit" className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-sm shadow-indigo-100 cursor-pointer"><i className="bi bi-check-lg text-sm"></i> Save Year</button>
            <button type="button" onClick={() => setIsFormOpen(false)} className="px-5 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold text-xs rounded-xl shadow-xs transition cursor-pointer"><i className="bi bi-x-lg text-sm"></i> Cancel</button>
          </div>
        </form>
      )}

      {/* CALENDAR TILES GRID CONTAINER */}
      <div className="space-y-3">
        {years.map((item) => (
          <div key={item.id} className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between transition hover:shadow-xs">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-indigo-600 text-lg shadow-xs"><i className="bi bi-calendar-event"></i></div>
              <div>
                <h4 className="text-lg font-black text-slate-900 leading-tight">{item.name}</h4>
                <p className="text-xs font-mono font-medium text-slate-400 mt-1">{item.start} - {item.end}</p>
              </div>
            </div>
            <span className={`px-4 py-1 rounded-full text-xs font-extrabold border tracking-wide ${item.badgeStyle}`}>
              {item.status}
            </span>
          </div>
        ))}
      </div>

    </div>
  );
}
