import React from 'react';

export default function PendingRequestsTab({ requests, searchQuery, setSearchQuery, onAction }) {
  // Secondary Filter: Keep only items where status is 'Pending'
  const pendingItems = requests.filter(item => item.status === 'Pending');

  return (
    <div>
      <div className="mb-4">
        <input 
          type="text" 
          placeholder="Search Student or roll no......" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="px-4 py-2 text-xs border border-gray-200 rounded-lg w-64 focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
        />
      </div>

      <div className="bg-white rounded-xl border border-gray-100 divide-y divide-gray-100 overflow-hidden">
        {pendingItems.length === 0 ? (
          <div className="p-8 text-center text-gray-400 text-xs">No pending requests found.</div>
        ) : (
          pendingItems.map(item => (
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
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onAction(item.id, 'Approved')}
                    className="bg-[#059669] hover:bg-emerald-700 text-white font-medium px-3 py-1.5 rounded-lg text-[11px] transition-colors"
                  >
                    ✓ Approve
                  </button>
                  <button
                    onClick={() => onAction(item.id, 'Rejected')}
                    className="border border-rose-200 text-rose-600 hover:bg-rose-50 font-medium px-3 py-1.5 rounded-lg text-[11px] transition-colors"
                  >
                    ✕ Reject
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
