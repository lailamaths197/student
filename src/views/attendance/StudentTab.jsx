import React from 'react';

export default function StudentTab({ records, onStatusChange, onRemarksChange }) {
  return (
    <div className="w-full overflow-x-auto animate-fadeIn">
      <table className="w-full min-w-[950px] text-left border-collapse">
        <thead>
          <tr className="bg-slate-50 border-y border-slate-100 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            <th className="px-6 py-4">Student</th>
            <th className="px-6 py-4">Roll No</th>
            <th className="px-6 py-4">Class</th>
            <th className="px-6 py-4 text-center w-[360px]">Attendance Status</th>
            <th className="px-6 py-4">Remarks</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-sm font-semibold text-slate-700 bg-white">
          {records.length > 0 ? (
            records.map((student) => {
              const isAbsent = student.status === 'Absent';
              return (
                <tr key={student.id} className={`transition duration-150 ${isAbsent ? 'bg-rose-50/20 hover:bg-rose-50/40' : 'hover:bg-slate-50/40'}`}>
                  <td className="px-6 py-3.5 font-bold text-slate-900">{student.name}</td>
                  <td className="px-6 py-3.5 font-mono text-xs text-slate-400 font-semibold tracking-wide">{student.rollNo}</td>
                  <td className="px-6 py-3.5">
                    <span className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-500 font-bold text-[11px] border border-slate-200/30">
                      {student.departmentClass}
                    </span>
                  </td>
                  <td className="px-6 py-3.5 text-center">
                    <div className="inline-grid grid-cols-3 gap-1.5 p-1 bg-slate-100/60 rounded-xl border border-slate-200/20">
                      <StatusButton active={student.status === 'Present'} onClick={() => onStatusChange(student.id, 'Present')} activeStyle="bg-emerald-50 text-emerald-600 border border-emerald-200" icon="bi-check-lg" label="Present" />
                      <StatusButton active={student.status === 'Absent'} onClick={() => onStatusChange(student.id, 'Absent')} activeStyle="bg-rose-50 text-rose-600 border-rose-200" icon="bi-x-lg" label="Absent" />
                      <StatusButton active={student.status === 'Late'} onClick={() => onStatusChange(student.id, 'Late')} activeStyle="bg-amber-50 text-amber-600 border-amber-200" icon="bi-clock" label="Late" />
                    </div>
                  </td>
                  <td className="px-6 py-3.5">
                    <input 
                      type="text" 
                      value={student.remarks || ''}
                      onChange={(e) => onRemarksChange(student.id, e.target.value)}
                      placeholder="Add remarks"
                      className="w-full max-w-[180px] px-3 py-1.5 border border-slate-200 rounded-xl bg-slate-50/40 text-xs font-medium text-slate-700 placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition"
                    />
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan="5" className="text-center py-12 text-slate-400 font-medium">No matching student attendance profiles found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function StatusButton({ active, onClick, activeStyle, icon, label }) {
  return (
    <button type="button" onClick={onClick} className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${active ? `${activeStyle} shadow-sm font-extrabold` : 'text-slate-400 hover:text-slate-700 bg-white border border-slate-200/40'}`}>
      <i className={`bi ${icon} text-sm`}></i>
      <span>{label}</span>
    </button>
  );
}
