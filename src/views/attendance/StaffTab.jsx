import React from 'react';

export default function StaffTab({ records, onStatusChange, onRemarksChange }) {
  return (
    <div className="w-full overflow-x-auto animate-fadeIn">
      <table className="w-full min-w-[1000px] text-left border-collapse">
        <thead>
          <tr className="bg-slate-50 border-y border-slate-100 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            <th className="px-6 py-4">Staff Details</th>
            <th className="px-6 py-4">Employee ID</th>
            <th className="px-6 py-4">Departments</th>
            <th className="px-6 py-4">Role</th>
            <th className="px-6 py-4 text-center w-[340px]">Status</th>
            <th className="px-6 py-4">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-sm font-semibold text-slate-700 bg-white">
          {records.length > 0 ? (
            records.map((staff) => {
              const isAbsent = staff.status === 'Absent';
              return (
                <tr key={staff.id} className={`transition duration-150 ${isAbsent ? 'bg-rose-50/20 hover:bg-rose-50/40' : 'hover:bg-slate-50/40'}`}>
                  <td className="px-6 py-4 font-bold text-slate-900">{staff.name}</td>
                  <td className="px-6 py-4 font-mono text-xs text-slate-400 tracking-wide">{staff.rollNo}</td>
                  <td className="px-6 py-4 text-slate-500 font-medium">{staff.departmentClass}</td>
                  <td className="px-6 py-4 text-slate-500 font-medium">{staff.role}</td>
                  <td className="px-6 py-3 text-center">
                    <div className="inline-grid grid-cols-3 gap-1.5 p-1 bg-slate-100/60 rounded-xl border border-slate-200/20">
                      <StatusButton active={staff.status === 'Present'} onClick={() => onStatusChange(staff.id, 'Present')} activeStyle="bg-emerald-50 text-emerald-600 border-emerald-200" icon="bi-check-lg" label="Present" />
                      <StatusButton active={staff.status === 'Absent'} onClick={() => onStatusChange(staff.id, 'Absent')} activeStyle="bg-rose-50 text-rose-600 border-rose-200" icon="bi-x-lg" label="Absent" />
                      <StatusButton active={staff.status === 'Late'} onClick={() => onStatusChange(staff.id, 'Late')} activeStyle="bg-amber-50 text-amber-600 border-amber-200" icon="bi-clock" label="Late" />
                    </div>
                  </td>
                  <td className="px-6 py-3">
                    <input 
                      type="text" 
                      value={staff.remarks || ''}
                      onChange={(e) => onRemarksChange(staff.id, e.target.value)}
                      placeholder="Add remarks"
                      className="w-full max-w-[180px] px-3 py-1.5 border border-slate-200 rounded-xl bg-slate-50/40 text-xs font-medium text-slate-700 placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition"
                    />
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan="6" className="text-center py-12 text-slate-400 font-medium">No matching staff profiles found.</td>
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
