import React, { useState } from 'react';
import FeeStructureTab from './fees/FeeStructureTab';
import PaymentsTab from './fees/PaymentsTab';
import PendingDuesTab from './fees/PendingDuesTab';

export default function FeesPage() {
  const [activeSubTab, setActiveSubTab] = useState('structure'); // 'structure' | 'payments' | 'dues'
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="bg-slate-50 min-h-screen">
      
      {/* HEADER BANNER LAYOUT */}
      <section className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Fee Management</h1>
          <p className="text-sm text-slate-500 mt-0.5">Track fees structure, payments and pending.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 text-slate-700 font-semibold text-sm rounded-xl hover:bg-slate-50 shadow-sm transition cursor-pointer">
          <i className="bi bi-box-arrow-up-right text-sm"></i> Export Excel
        </button>
      </section>

      {/* METRIC SUM BLOCKS ROW */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
        <div className="bg-white p-4 rounded-2xl border-l-4 border-emerald-500 border-y border-r border-slate-100 shadow-sm flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 text-lg"><i className="bi bi-check-circle"></i></div>
          <div><h3 className="text-xl font-black text-slate-900">$25,200</h3><p className="text-xs font-semibold text-slate-400 mt-0.5">Total collected</p></div>
        </div>
        <div className="bg-white p-4 rounded-2xl border-l-4 border-amber-500 border-y border-r border-slate-100 shadow-sm flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 text-lg"><i className="bi bi-currency-dollar"></i></div>
          <div><h3 className="text-xl font-black text-slate-900">$11,800</h3><p className="text-xs font-semibold text-slate-400 mt-0.5">Pending/Partial</p></div>
        </div>
        <div className="bg-white p-4 rounded-2xl border-l-4 border-rose-500 border-y border-r border-slate-100 shadow-sm flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-rose-50 flex items-center justify-center text-rose-600 text-lg"><i className="bi bi-house-lock"></i></div>
          <div><h3 className="text-xl font-black text-slate-900">$6,6000</h3><p className="text-xs font-semibold text-slate-400 mt-0.5">Total overdue</p></div>
        </div>
      </section>

      {/* SUB TAB BAR CONTROLS STRIP */}
      <section className="flex flex-wrap gap-2 mb-6">
        <button onClick={() => { setActiveSubTab('structure'); setSearchQuery(''); }} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${activeSubTab === 'structure' ? 'bg-slate-800 text-white shadow-sm' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}><i className="bi bi-card-list"></i> Fee Structure</button>
        <button onClick={() => { setActiveSubTab('payments'); setSearchQuery(''); }} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${activeSubTab === 'payments' ? 'bg-slate-800 text-white shadow-sm' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}><i className="bi bi-credit-card"></i> Payments</button>
        <button onClick={() => { setActiveSubTab('dues'); setSearchQuery(''); }} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${activeSubTab === 'dues' ? 'bg-slate-800 text-white shadow-sm' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}><i className="bi bi-exclamation-octagon"></i> Pending dues</button>
      </section>

      {/* SUB WORKSPACE DISPLAY DESK ROUTER */}
      <main className="mt-4">
        {activeSubTab === 'structure' && <FeeStructureTab />}
        {activeSubTab === 'payments' && <PaymentsTab searchQuery={searchQuery} />}
        {activeSubTab === 'dues' && <PendingDuesTab />}
      </main>

    </div>
  );
}
