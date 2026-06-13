import React from 'react';

const MOCK_OUTSTANDING = [
  { id: 'STD-10245', name: 'John Smith', class: 'Grade 6- B', type: 'Transport', amount: '$6,200', overdueDays: '-', date: '2026-04-15', status: 'Pending' },
  { id: 'STD-10258', name: 'Michael Chang', class: 'Grade 4 - C', type: 'Exam', amount: '$5,400', overdueDays: '44D', date: '2026-03-15', status: 'Overdue' },
  { id: 'STD-10262', name: 'Ethan jones', class: 'Grade 6 - A', type: 'Tuition', amount: '$5,800', overdueDays: '38D', date: '2026-03-15', status: 'Overdue' },
  { id: 'STD-10274', name: 'Omar Hassan', class: 'Grade 12 - B', type: 'Lab Fee', amount: '$1,200', overdueDays: '$320', date: '2026-04-20', status: 'Pending' } // Synced data error parameter replica from prototype screenshot ($320 mapped inside column)
];

export default function PendingDuesTab() {
  return (
    <div className="space-y-4 animate-fadeIn">
      <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
        <h3 className="text-base font-black text-slate-900">Pending Dues</h3>
        <p className="text-xs text-slate-400 mt-1 font-semibold">5 outstanding records: Total Due <span className="text-indigo-600 font-bold">$18,500</span></p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[950px] text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-y border-slate-100 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4">Grade & Section</th>
                <th className="px-6 py-4">Fee Type</th>
                <th className="px-6 py-4">Due Amount</th>
                <th className="px-6 py-4">Days Overdue</th>
                <th className="px-6 py-4">Due Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs font-semibold text-slate-700">
              {MOCK_OUTSTANDING.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50/40 transition">
                  <td className="px-6 py-4">
                    <h4 className="font-bold text-slate-900 leading-tight">{item.name}</h4>
                    <p className="text-[10px] text-slate-400 font-medium font-mono mt-0.5">{item.id}</p>
                  </td>
                  <td className="px-6 py-4 text-slate-500 font-medium">{item.class}</td>
                  <td className="px-6 py-4 text-slate-500 font-medium">{item.type}</td>
                  <td className="px-6 py-4 font-bold text-slate-900">{item.amount}</td>
                  <td className="px-6 py-4 font-bold font-mono text-rose-600">{item.overdueDays}</td>
                  <td className="px-6 py-4 font-medium text-slate-500 font-mono">{item.date}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${item.status === 'Pending' ? 'bg-orange-50 text-orange-600' : 'bg-rose-100 text-rose-600'}`}>{item.status}</span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button onClick={() => alert(`Reminder alert dispatched to guardian contact for ${item.name}`)} className="px-3 py-1.5 border border-slate-200 rounded-xl text-[11px] font-bold text-slate-600 hover:bg-slate-50 transition cursor-pointer flex items-center gap-1.5 mx-auto">
                      <i className="bi bi-bell text-xs"></i> Remainder
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
