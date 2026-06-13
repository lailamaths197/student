import React, { useState } from 'react';

export default function SubjectsTab({ subjectsList, searchQuery, onDeleteSubject }) {
  const [gradeFilter, setGradeFilter] = useState('all');

  const filtered = subjectsList.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.code.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGrade = gradeFilter === 'all' || s.grade === gradeFilter;
    return matchesSearch && matchesGrade;
  });

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-slate-100 gap-4">
        <div className="relative flex-1 max-w-xs">
          <i className="bi bi-search absolute left-3 top-2.5 text-slate-400 text-sm"></i>
          <input type="text" value={searchQuery} placeholder="Search by name or ID..." className="w-full pl-9 pr-4 py-1.5 border border-slate-200 rounded-xl text-sm bg-slate-50/50 focus:outline-none" readOnly />
        </div>
        <div className="flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5">
          <i className="bi bi-funnel text-slate-400 text-sm mr-2"></i>
          <select value={gradeFilter} onChange={(e) => setGradeFilter(e.target.value)} className="bg-transparent text-sm font-semibold text-slate-700 focus:outline-none cursor-pointer">
            <option value="all">All Grade</option>
            <option value="Grade 3">Grade 3</option>
            <option value="Grade 4">Grade 4</option>
            <option value="Grade 5">Grade 5</option>
            <option value="Grade 6">Grade 6</option>
            <option value="Grade 7">Grade 7</option>
            <option value="Grade 8">Grade 8</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="bg-slate-50 text-[11px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                <th className="px-6 py-3.5">Subject Name</th>
                <th className="px-6 py-3.5">Code</th>
                <th className="px-6 py-3.5">Teacher</th>
                <th className="px-6 py-3.5">Hrs/Wk</th>
                <th className="px-6 py-3.5">Grade</th>
                <th className="px-6 py-3.5 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 text-sm text-slate-700">
              {filtered.length > 0 ? (
                filtered.map((sub, i) => (
                  <tr key={i} className="hover:bg-slate-50/40 transition">
                    <td className="px-6 py-4 font-bold text-slate-900">{sub.name}</td>
                    <td className="px-6 py-4 font-mono text-xs text-slate-400">{sub.code}</td>
                    <td className="px-6 py-4 text-slate-500 font-medium">{sub.teacher}</td>
                    <td className="px-6 py-4"><span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-600 px-2.5 py-0.5 rounded-full text-xs font-bold"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>{sub.hours}</span></td>
                    <td className="px-6 py-4 text-slate-500 font-medium">{sub.grade}</td>
                    <td className="px-6 py-4 text-center space-x-3">
                      <button className="text-slate-400 hover:text-indigo-600"><i className="bi bi-pencil"></i></button>
                      <button onClick={() => onDeleteSubject(sub.code)} className="text-slate-400 hover:text-rose-600"><i className="bi bi-trash"></i></button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-12 text-slate-400 font-medium">No subjects found matching your filter rules.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
