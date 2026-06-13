import React, { useState } from 'react';
import AllDocumentsTab from './documents/AllDocumentsTab';
import StudentRecordsTab from './documents/StudentRecordsTab';
import CertificatesTab from './documents/CertificatesTab';

// MASTER MOCK REPLICA DATASET PARSED DIRECTLY FROM YOUR FIGMA WORKSPACE SCROLLS
const MASTER_DOCUMENTS_ARRAY = [
  { id: 'doc-1', title: 'Enrollment Certificate - Liam Smith', student: 'Liam smith', date: '2026-03-01', size: '245KB', author: 'Admin Office', category: 'Certificates', tagColor: 'bg-emerald-50 text-emerald-600 border-emerald-100', icon: 'bi-file-earmark-check text-rose-500 bg-rose-50' },
  { id: 'doc-2', title: 'Grade 6 Report Card - Emily Brown', student: 'Emily Brown', date: '2026-02-28', size: '180KB', author: 'Robert Chen', category: 'Report Card', tagColor: 'bg-purple-50 text-purple-600 border-purple-100', icon: 'bi-file-earmark-text text-rose-500 bg-rose-50' },
  { id: 'doc-3', title: 'School Calendar 2026', student: 'General', date: '2026-01-10', size: '520KB', author: 'Principal', category: 'Other', tagColor: 'bg-slate-100 text-slate-600 border-slate-200', icon: 'bi-file-earmark-text text-rose-500 bg-rose-50' },
  { id: 'doc-4', title: 'Staff Handbook 2026', student: 'Staff', date: '2026-01-05', size: '1.2MB', author: 'HR Department', category: 'Other', tagColor: 'bg-slate-100 text-slate-600 border-slate-200', icon: 'bi-file-earmark-text text-rose-500 bg-rose-50' },
  { id: 'doc-5', title: 'Student ID - Noah Johnson', student: 'Noah Johnson', date: '2026-04-01', size: '85KB', author: 'Admin Office', category: 'ID Card', tagColor: 'bg-amber-50 text-amber-700 border-amber-100', icon: 'bi-file-earmark-person text-blue-500 bg-blue-50' },
  { id: 'doc-6', title: 'Merit Certificate - Emily Brown', student: 'Emily Brown', date: '2026-03-15', size: '210KB', author: 'Principal', category: 'Certificates', tagColor: 'bg-emerald-50 text-emerald-600 border-emerald-100', icon: 'bi-file-earmark-check text-rose-500 bg-rose-50' },
  { id: 'doc-7', title: 'Attendance Certificate - Noah Johnson', student: 'Noah Johnson', date: '2026-03-20', size: '195KB', author: 'Admin Office', category: 'Certificates', tagColor: 'bg-emerald-50 text-emerald-600 border-emerald-100', icon: 'bi-file-earmark-check text-rose-500 bg-rose-50' },
  { id: 'doc-8', title: 'Grade 5 Report Card - Ethan Jones', student: 'Ethan Jones', date: '2026-02-10', size: '165KB', author: 'Sarah Connor', category: 'Report Card', tagColor: 'bg-purple-50 text-purple-600 border-purple-100', icon: 'bi-file-earmark-text text-rose-500 bg-rose-50' },
  { id: 'doc-9', title: 'Staff Attendance Sheet - April', student: 'Staff', date: '2026-04-01', size: '88KB', author: 'HR Department', category: 'Other', tagColor: 'bg-slate-100 text-slate-600 border-slate-200', icon: 'bi-file-earmark-text text-emerald-500 bg-emerald-50' },
  { id: 'doc-10', title: 'Fee Receipt - Olivia Williams', student: 'Olivia Williams', date: '2026-04-05', size: '72KB', author: 'Accounts Office', category: 'Other', tagColor: 'bg-slate-100 text-slate-600 border-slate-200', icon: 'bi-file-earmark-text text-rose-500 bg-rose-50' },
  { id: 'doc-11', title: 'Student photo - Sophia Martinez', student: 'Olivia Williams', date: '2026-02-15', size: '312KB', author: 'Admin Office', category: 'ID Card', tagColor: 'bg-amber-50 text-amber-700 border-amber-100', icon: 'bi-file-earmark-person text-blue-500 bg-blue-50' }
];

export default function DocumentsPage() {
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'records' | 'certificates'
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [documents, setDocuments] = useState(MASTER_DOCUMENTS_ARRAY);

  // SHARED RECORD DELETION CALLBACK WIPER
  const handleDeleteDocument = (id) => {
    if (window.confirm("Are you sure you want to remove this document permanently from school logs?")) {
      setDocuments(prev => prev.filter(doc => doc.id !== id));
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      
      {/* HEADER ROW ELEMENT */}
      <section className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Documents</h1>
          <p className="text-sm text-slate-500 mt-0.5">Managr students records,certificates and uploaded files</p>
        </div>
        <button onClick={() => alert('Excel export pipeline initialization...')} className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 text-slate-700 font-bold text-sm rounded-xl hover:bg-slate-50 shadow-xs transition">
          <i className="bi bi-box-arrow-up text-sm"></i> Export Excel
        </button>
      </section>

      {/* METRIC CARD SLOTS ROW COUNTERS */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <MetricCard borderStyle="border-indigo-600" count="12" label="Total Documents" />
        <MetricCard borderStyle="border-blue-500" count="3" label="Total Certificates" />
        <MetricCard borderStyle="border-purple-600" count="9" label="Students Records" />
        <MetricCard borderStyle="border-indigo-400" count="4" label="Other files" />
      </section>

      {/* SEGMENT NAVIGATION STRIP SUBTABS HEADER */}
      <section className="flex gap-2 mb-6 border-b border-slate-200/40 pb-px">
        <button onClick={() => { setActiveTab('all'); setTypeFilter('all'); }} className={`flex items-center gap-2 pb-3 px-1 font-bold text-xs tracking-wide transition border-b-2 cursor-pointer ${activeTab === 'all' ? 'text-slate-900 border-indigo-600' : 'text-slate-400 border-transparent hover:text-slate-600'}`}><i className="bi bi-folder2-open text-sm"></i> All documents</button>
        <button onClick={() => { setActiveTab('records'); setTypeFilter('all'); }} className={`flex items-center gap-2 pb-3 px-1 font-bold text-xs tracking-wide transition border-b-2 cursor-pointer ${activeTab === 'records' ? 'text-slate-900 border-indigo-600' : 'text-slate-400 border-transparent hover:text-slate-600'}`}><i className="bi bi-person-workspace text-sm"></i> Student records</button>
        <button onClick={() => { setActiveTab('certificates'); setTypeFilter('all'); }} className={`flex items-center gap-2 pb-3 px-1 font-bold text-xs tracking-wide transition border-b-2 cursor-pointer ${activeTab === 'certificates' ? 'text-slate-900 border-indigo-600' : 'text-slate-400 border-transparent hover:text-slate-600'}`}><i className="bi bi-award text-sm"></i> Certificates</button>
      </section>

      {/* WORKSPACE OPERATIONAL TOOLBAR SEARCH FILTER LAYER CONTROLS */}
      <section className="flex flex-col sm:flex-row items-center gap-3 mb-5">
        <div className="relative w-full sm:w-80">
          <i className="bi bi-search absolute left-3.5 top-2.5 text-slate-400 text-sm"></i>
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Student or roll no......" 
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition shadow-xs"
          />
        </div>

        <div className="relative flex items-center bg-white border border-slate-200 rounded-xl px-3 py-1.5 shadow-xs w-full sm:w-auto">
          <i className="bi bi-filter text-slate-400 text-sm mr-2"></i>
          <select 
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="bg-transparent text-xs font-bold text-slate-700 focus:outline-none cursor-pointer pr-4 w-full"
          >
            <option value="all">All Types</option>
            <option value="certificates">Certificates</option>
            <option value="report card">Report Cards</option>
            <option value="id card">ID Cards</option>
            <option value="other">Other</option>
          </select>
        </div>
      </section>

      {/* DYNAMIC COMPONENT PANEL DISPLAY DISPATCH DESK RECEPTACLE */}
      <main className="mt-2">
        {activeTab === 'all' && (
          <AllDocumentsTab documentsList={documents} query={searchQuery} type={typeFilter} onDelete={handleDeleteDocument} />
        )}
        {activeTab === 'records' && (
          <StudentRecordsTab documentsList={documents} query={searchQuery} type={typeFilter} onDelete={handleDeleteDocument} />
        )}
        {activeTab === 'certificates' && (
          <CertificatesTab documentsList={documents} query={searchQuery} />
        )}
      </main>

    </div>
  );
}

function MetricCard({ borderStyle, count, label }) {
  return (
    <div className={`bg-white p-5 rounded-2xl border-l-4 ${borderStyle} border-y border-r border-slate-100 shadow-sm flex flex-col justify-center h-24`}>
      <h2 className="text-2xl font-black text-slate-900 leading-none">{count}</h2>
      <p className="text-xs font-bold text-slate-400 mt-2 leading-none">{label}</p>
    </div>
  );
}
