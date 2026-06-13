import React, { useState } from 'react';
import AcademicReportsTab from './reports/AcademicReportsTab';
import FinancialReportsTab from './reports/FinancialReportsTab';
import AttendanceAnalysisTab from './reports/AttendanceAnalysisTab';

export default function ReportsPage() {
  const [activeSubTab, setActiveSubTab] = useState('academic');

  return (
    <div className="bg-slate-50 min-h-screen">
      
      {/* HEADER BANNER ROW */}
      <section className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Report & Analysis</h1>
          <p className="text-sm text-slate-500 mt-0.5">Comprehensive school performance insights and export tools</p>
        </div>
        <button onClick={() => alert('Excel export triggered...')} className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 text-slate-700 font-semibold text-sm rounded-xl hover:bg-slate-50 shadow-sm transition cursor-pointer">
          <i className="bi bi-box-arrow-up text-sm"></i> Export Excel
        </button>
      </section>

      {/* STRIP SUB-TAB STRIP BAR CONTROLS */}
      <section className="flex flex-wrap gap-2 mb-6">
        <button onClick={() => setActiveSubTab('academic')} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition border cursor-pointer ${activeSubTab === 'academic' ? 'bg-blue-50 text-blue-700 border-blue-200 shadow-sm font-extrabold' : 'bg-white text-slate-600 border-slate-200'}`}><i className="bi bi-book"></i> Academic Reports</button>
        <button onClick={() => setActiveSubTab('financial')} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition border cursor-pointer ${activeSubTab === 'financial' ? 'bg-blue-50 text-blue-700 border-blue-200 shadow-sm font-extrabold' : 'bg-white text-slate-600 border-slate-200'}`}><i className="bi bi-currency-dollar"></i> Financial Reports</button>
        <button onClick={() => setActiveSubTab('attendance')} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition border cursor-pointer ${activeSubTab === 'attendance' ? 'bg-blue-50 text-blue-700 border-blue-200 shadow-sm font-extrabold' : 'bg-white text-slate-600 border-slate-200'}`}><i className="bi bi-people"></i> Attendance Analysis</button>
      </section>

      {/* RENDER ACTIVE TAB DATA LAYOUTS */}
      <main className="mt-4">
        {activeSubTab === 'academic' && <AcademicReportsTab />}
        {activeSubTab === 'financial' && <FinancialReportsTab />}
        {activeSubTab === 'attendance' && <AttendanceAnalysisTab />}
      </main>

    </div>
  );
}
