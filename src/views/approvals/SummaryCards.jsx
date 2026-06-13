import React from 'react';

export default function SummaryCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div className="bg-white p-4 rounded-xl border-l-4 border-emerald-500 shadow-sm flex items-center justify-between">
        <div>
          <span className="text-xl font-bold block text-gray-800">2</span>
          <span className="text-xs text-gray-400">Approve this week</span>
          <span className="text-[10px] text-emerald-500 block font-medium mt-1">+12% vs last week</span>
        </div>
      </div>
      <div className="bg-white p-4 rounded-xl border-l-4 border-amber-500 shadow-sm flex items-center justify-between">
        <div>
          <span className="text-xl font-bold block text-gray-800">3</span>
          <span className="text-xs text-gray-400">Pending review</span>
          <span className="text-[10px] text-amber-500 block font-medium mt-1">3 new today</span>
        </div>
      </div>
      <div className="bg-white p-4 rounded-xl border-l-4 border-rose-500 shadow-sm flex items-center justify-between">
        <div>
          <span className="text-xl font-bold block text-gray-800">1</span>
          <span className="text-xs text-gray-400">Rejected this week</span>
          <span className="text-[10px] text-rose-500 block font-medium mt-1">-5% vs last week</span>
        </div>
      </div>
    </div>
  );
}
