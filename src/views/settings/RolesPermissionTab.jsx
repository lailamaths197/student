import React, { useState } from 'react';

const MODULES_ROSTER = [
  { key: 'dash', label: 'Dashboard', admin: true, teacher: true, staff: true, parent: true },
  { key: 'user', label: 'User Management', admin: true, teacher: false, staff: false, parent: false },
  { key: 'acad', label: 'Academic', admin: true, teacher: true, staff: false, parent: false },
  { key: 'attn', label: 'Attendance', admin: true, teacher: true, staff: true, parent: true },
  { key: 'fees', label: 'Fees', admin: true, teacher: false, staff: false, parent: true },
  { key: 'comm', label: 'Communication', admin: true, teacher: true, staff: false, parent: true },
  { key: 'docs', label: 'Documents', admin: true, teacher: false, staff: false, parent: false },
  { key: 'setts', label: 'Settings', admin: true, teacher: false, staff: false, parent: false }
];

export default function RolesPermissionTab() {
  const [matrix, setMatrix] = useState(MODULES_ROSTER);

  const togglePermission = (rowKey, roleField) => {
    setMatrix(prev => prev.map(row => 
      row.key === rowKey ? { ...row, [roleField]: !row[roleField] } : row
    ));
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden p-2 animate-fadeIn">
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[800px] text-left border-collapse">
          <thead>
            <tr className="text-[11px] font-bold text-slate-400 tracking-wider uppercase border-b border-slate-100">
              <th className="px-6 py-4 w-1/3">Modules</th>
              <th className="px-6 py-4 text-center">Admin</th>
              <th className="px-6 py-4 text-center">Teacher</th>
              <th className="px-6 py-4 text-center">Staff</th>
              <th className="px-6 py-4 text-center">Parent</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 text-sm font-semibold text-slate-700">
            {matrix.map((row) => (
              <tr key={row.key} className="hover:bg-slate-50/40 transition duration-100">
                <td className="px-6 py-4 text-slate-900 font-bold flex items-center gap-3">
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
                  <span>{row.label}</span>
                </td>
                
                {/* Admin Switch */}
                <td className="px-6 py-4 text-center">
                  <ToggleCheckbox checked={row.admin} onChange={() => togglePermission(row.key, 'admin')} />
                </td>
                
                {/* Teacher Switch */}
                <td className="px-6 py-4 text-center">
                  <ToggleCheckbox checked={row.teacher} onChange={() => togglePermission(row.key, 'teacher')} />
                </td>
                
                {/* Staff Switch */}
                <td className="px-6 py-4 text-center">
                  <ToggleCheckbox checked={row.staff} onChange={() => togglePermission(row.key, 'staff')} />
                </td>
                
                {/* Parent Switch */}
                <td className="px-6 py-4 text-center">
                  <ToggleCheckbox checked={row.parent} onChange={() => togglePermission(row.key, 'parent')} />
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// TOGGLE SLIDER STYLING HELPER
function ToggleCheckbox({ checked, onChange }) {
  return (
    <label className="relative inline-flex items-center cursor-pointer select-none mx-auto">
      <input type="checkbox" checked={checked} onChange={onChange} className="sr-only peer" />
      <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600" />
    </label>
  );
}
