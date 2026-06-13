import React, { useState } from 'react';

export default function AllRequestsTab({ requests, searchQuery, setSearchQuery }) {
  const [dropdownFilter, setDropdownFilter] = useState('All Status');

  // Secondary Filter: Dropdown status filtering logic
  const finalDisplayData = requests.filter(item => {
    if (dropdownFilter === 'All Status') return true;
    return item.status === dropdownFilter;
  });

  const getStatusStyle = (status) => {
    if (status === 'Approved') return 'bg-emerald-50 text-emerald-600 border border-emerald-100';
    if (status === 'Rejected') return 'bg-purple-50 text-purple-600 border border-purple-100';
    return 'bg-amber-50 text-amber-600 border border-amber-100';
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <input 
          type="text" 
          placeholder="Search Student or roll no......" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="px-4 py-2 text-xs border border-gray-200 rounded-lg w-64 focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
        />
        <div className="relative">
          <select
            value={dropdownFilter}
            onChange={(e) => setDropdownFilter(e.target.value)}
            className="appearance-none bg-white border border-gray-200 rounded-lg px-4 py-2 pr-8 text-xs font-medium text-gray-700 focus:outline-none cursor-pointer"
          >
            <option value="All Status">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
          <span className="absolute right-3 top-2.5 text-[10px] text-gray-400 pointer-events-none">▼</span>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 divide-y divide-gray-100 overflow-hidden">
        {finalDisplayData.length === 0 ? (
          <div className="p-8 text-center text-gray-400 text-xs">No records found.</div>
        ) : (
          finalDisplayData.map(item => (
            <div key={item.id} className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs">👤</div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">{item.name} <span className="text-xs text-gray-400 font-normal">• {item.role}</span></p>
                  <p className="text-xs text-gray-500">{item.type}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6 text-xs text-gray-500">
                <div>🏃 {item.category}</div>
                <div>📅 {item.date}</div>
                <span className={`px-2.5 py-1 rounded-full font-semibold text-[11px] ${getStatusStyle(item.status)}`}>
                  {item.status}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
