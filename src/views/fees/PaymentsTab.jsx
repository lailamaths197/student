import React, { useState } from 'react';

const MOCK_PAYMENTS = [
  { id: 'STD-10231', name: 'Liam smith', avatar: 'https://unsplash.com', class: 'Grade 5 - A', type: 'Tuition', receipt: 'REC-8821', amount: '$2,500', date: '15 Oct 2024', status: 'Paid', method: 'Online' },
  { id: 'STD-10245', name: 'John Smith', avatar: 'https://unsplash.com', class: 'Grade 6- B', type: 'Transport', receipt: '-', amount: '$450', date: '-', status: 'Pending', method: '-' },
  { id: 'STD-10258', name: 'Michael Chang', avatar: 'https://unsplash.com', class: 'Grade 4 - C', type: 'Exam', receipt: '-', amount: '$200', date: '-', status: 'Overdue', method: '-' },
  { id: 'STD-10262a', name: 'Sophia Patel', avatar: 'https://unsplash.com', class: 'Grade 7 - C', type: 'Tuition', receipt: 'REC-8841', amount: '$2,200', date: '07 Oct 2024', status: 'Paid', method: 'Online' },
  { id: 'STD-10262b', name: 'Sophia martinez', avatar: 'https://unsplash.com', class: 'Grade 5 - A', type: 'Library', receipt: 'REC-8841', amount: '$2,200', date: '07 Oct 2024', status: 'Paid', method: 'Cash' },
  { id: 'STD-10262c', name: 'Ethan jones', avatar: 'https://unsplash.com', class: 'Grade 6 - A', type: 'Tuition', receipt: '-', amount: '$2,200', date: '-', status: 'Overdue', method: '-' },
  { id: 'STD-10262d', name: 'Ava davis', avatar: 'https://unsplash.com', class: 'Grade 8 - A', type: 'Activity', receipt: 'REC-8841', amount: '$2,200', date: '07 Oct 2024', status: 'Paid', method: 'Bank transfer' },
  { id: 'STD-10262e', name: 'Mason Garcia', avatar: 'https://unsplash.com', class: 'Grade 8 - A', type: 'Tuition', receipt: 'REC-8841', amount: '$2,200', date: '07 Oct 2024', status: 'Paid', method: 'Online' },
  { id: 'STD-10262f', name: 'Emily brown', avatar: 'https://unsplash.com', class: 'Grade 8 - A', type: 'Library', receipt: 'REC-8841', amount: '$2,200', date: '07 Oct 2024', status: 'Paid', method: 'Cash' },
  { id: 'STD-10274', name: 'Omar Hassan', avatar: 'https://unsplash.com', class: 'Grade 12 - B', type: 'Tuition', receipt: 'REC-8844', amount: '$320', date: '12 Nov 2024', status: 'Pending', method: '-' }
];

export default function PaymentsTab({ searchQuery }) {
  // ✅ 1. ADD STATE HOOK TO TRACK SELECTED MONTH
  const [selectedMonth, setSelectedMonth] = useState('all');

  // ✅ 2. INTEGRATE THE DYNAMIC FILTER CALCULATION ENGINE
  const filtered = MOCK_PAYMENTS.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.id.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Checks if the record date string contains the short text value of the chosen month (e.g., 'Oct' or 'Nov')
    const matchesMonth = selectedMonth === 'all' || 
                         (p.date !== '-' && p.date.toLowerCase().includes(selectedMonth.toLowerCase()));

    return matchesSearch && matchesMonth;
  });

  return (
    <div className="space-y-4 animate-fadeIn">
      {/* FILTER SEARCH WORKSPACE TOOLBAR CONTROLS */}
      <div className="bg-white p-4 rounded-t-2xl border border-slate-100 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-xs">
          <i className="bi bi-search absolute left-3.5 top-2.5 text-slate-400 text-sm"></i>
          <input 
            type="text" 
            placeholder="Search Student or roll no......" 
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl bg-slate-50/50 text-sm focus:outline-none focus:bg-white transition"
            readOnly 
          />
        </div>

        {/* ✅ 3. DYNAMIC WORKING MONTHS DROPDOWN ELEMENT */}
        <div className="relative flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 shadow-sm">
          <i className="bi bi-calendar-range text-slate-400 text-sm mr-2"></i>
          <select 
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="bg-transparent text-sm font-semibold text-slate-700 focus:outline-none cursor-pointer pr-4"
          >
            <option value="all">All Months</option>
            <option value="Jan">January</option>
            <option value="Feb">February</option>
            <option value="Mar">March</option>
            <option value="Apr">April</option>
            <option value="May">May</option>
            <option value="Jun">June</option>
            <option value="Jul">July</option>
            <option value="Aug">August</option>
            <option value="Sep">September</option>
            <option value="Oct">October</option>
            <option value="Nov">November</option>
            <option value="Dec">December</option>
          </select>
        </div>
      </div>

      {/* DATATABLE COMPONENT GRID WRAPPER */}
      <div className="bg-white rounded-b-2xl border-x border-b border-slate-100 shadow-sm overflow-hidden">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/70 border-y border-slate-100 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4">Grade & Section</th>
                <th className="px-6 py-4">Fee Type</th>
                <th className="px-6 py-4">Receipt No.</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Paid Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Method</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs font-semibold text-slate-700">
              {filtered.length > 0 ? (
                filtered.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/40 transition">
                    <td className="px-6 py-3.5 flex items-center gap-3">
                      <img src={item.avatar} alt={item.name} className="w-8 h-8 rounded-full object-cover ring-1 ring-slate-100" />
                      <div>
                        <h4 className="font-bold text-slate-900 leading-tight capitalize">{item.name}</h4>
                        <p className="text-[10px] text-slate-400 font-medium font-mono mt-0.5">{item.id}</p>
                      </div>
                    </td>
                    <td className="px-6 py-3.5 text-slate-500 font-medium">{item.class}</td>
                    <td className="px-6 py-3.5 text-slate-500 font-medium">{item.type}</td>
                    <td className="px-6 py-3.5 font-mono font-medium text-slate-400">{item.receipt}</td>
                    <td className="px-6 py-3.5 font-bold text-slate-900">{item.amount}</td>
                    <td className="px-6 py-3.5 font-medium text-slate-500">{item.date}</td>
                    <td className="px-6 py-3.5">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wide ${
                        item.status === 'Paid' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                        item.status === 'Pending' ? 'bg-orange-50 text-orange-600 border border-orange-100' : 'bg-rose-50 text-rose-600 border-rose-100'
                      }`}>{item.status}</span>
                    </td>
                    <td className="px-6 py-3.5 font-medium text-slate-400">{item.method}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="text-center py-12 text-slate-400 font-medium">
                    <i className="bi bi-folder-x text-3xl block mb-2 text-slate-300"></i>
                    No ledger payments matched this month's filter selection.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
